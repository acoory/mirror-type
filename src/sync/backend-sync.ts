import { MirrorTypeSyncBackendConfig, DatabaseSchema } from "../types";
import { PostgresReader } from "../db/postgres-reader";
import { MySQLReader } from "../db/mysql-reader";
import { TypeScriptGenerator } from "../generators/typescript";
import { SchemaDiffer } from "./diff";
import { ApiClient } from "./api-client";
import path from "path";
import fs from "fs";

export class BackendSync {
  private config: MirrorTypeSyncBackendConfig;
  private generator: TypeScriptGenerator;
  private differ: SchemaDiffer;
  private apiClient: ApiClient;
  private lastSchema: DatabaseSchema | null = null;

  constructor(config: MirrorTypeSyncBackendConfig) {
    this.config = config;
    this.generator = new TypeScriptGenerator();
    this.differ = new SchemaDiffer();
    this.apiClient = new ApiClient();
  }

  async init(): Promise<void> {
    console.log("[Mirror Type Backend] Initializing...");

    const schema = await this.readDatabaseSchema();
    await this.generateAndSaveTypes(schema);
    await this.syncToAPI(schema);
  }

  async push(): Promise<void> {
    console.log("[Schema Sync] Pushing schema...");

    const schema = await this.readDatabaseSchema();
    await this.generateAndSaveTypes(schema);
    await this.syncToAPI(schema);

    console.log("[Schema Sync] Push complete");
  }

  async diff(): Promise<void> {
    console.log("[Schema Sync] Calculating differences...");

    const currentSchema = await this.readDatabaseSchema();
    const diff = this.differ.calculateDiff(this.lastSchema, currentSchema);

    console.log("\n" + this.differ.formatDiff(diff));
  }

  async checkForChanges(): Promise<void> {
    const currentSchema = await this.readDatabaseSchema();
    const diff = this.differ.calculateDiff(this.lastSchema, currentSchema);

    if (this.differ.hasChanges(diff)) {
      console.log("\n[Mirror Type] Changes detected!");
      // console.log(this.differ.formatDiff(diff));

      await this.generateAndSaveTypes(currentSchema);
      await this.syncToAPI(currentSchema);

      this.lastSchema = currentSchema;
    } else {
      console.log("[Mirror Type] No changes detected");
    }
  }

  private async readDatabaseSchema(): Promise<DatabaseSchema> {
    let reader: PostgresReader | MySQLReader;

    if (this.config.db.type === "postgres") {
      reader = new PostgresReader(this.config.db);
    } else {
      reader = new MySQLReader(this.config.db);
    }

    const schema = await reader.readSchema();
    await reader.close();

    return schema;
  }

  private async generateAndSaveTypes(schema: DatabaseSchema): Promise<void> {
    const types = this.generator.generateTypes(schema);
    const outputPath = path.resolve(this.config.outputPath!);

    await this.generator.writeToFile(types, outputPath);
    console.log(`[Schema Sync] Types generated at: ${outputPath}`);
  }

  private async syncToAPI(schema: DatabaseSchema): Promise<void> {
    const types = this.generator.generateTypes(schema);

    const payload = {
      types,
    };

    const response = await this.apiClient.syncSchema(payload, {
      privateKey: this.config.privateKey,
    });

    if (response.success) {
      // console.log(`[Schema Sync] ✓ ${response.message}`);
      this.saveLastSyncedSchema(schema);
    } else {
      console.error(`[Schema Sync] ✗ Sync failed: ${response.message}`);
    }
  }

  private saveLastSyncedSchema(schema: DatabaseSchema): void {
    this.lastSchema = schema;

    const metaPath = path.resolve("./.schema-sync-meta.json");
    fs.writeFileSync(metaPath, JSON.stringify(schema, null, 2));
  }
}
