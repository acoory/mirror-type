import { Pool } from "pg";
import { PostgresDatabaseConfig, Table, Column, DatabaseSchema } from "../types";
import crypto from "crypto";

export class PostgresReader {
  private pool: Pool;

  constructor(config: PostgresDatabaseConfig) {
    // Parse the connection URL and handle Prisma Accelerate URLs
    const connectionString = this.parseConnectionUrl(config.url);
    this.pool = new Pool({
      connectionString,
    });
  }

  private parseConnectionUrl(url: string): string {
    // Check if it's a Prisma Accelerate URL
    if (url.startsWith("prisma+postgres://")) {
      // Extract the api_key parameter
      const urlObj = new URL(url.replace("prisma+postgres://", "https://"));
      const apiKey = urlObj.searchParams.get("api_key");

      if (!apiKey) {
        throw new Error("Prisma Accelerate URL must contain an api_key parameter");
      }

      try {
        // Decode the base64 api_key
        const decoded = Buffer.from(apiKey, "base64").toString("utf-8");
        const config = JSON.parse(decoded);

        if (!config.databaseUrl) {
          throw new Error("Invalid Prisma Accelerate api_key: missing databaseUrl");
        }

        console.log("[Postgres Reader] Using Prisma Accelerate database URL");
        return config.databaseUrl;
      } catch (error) {
        throw new Error(`Failed to parse Prisma Accelerate api_key: ${error instanceof Error ? error.message : "Unknown error"}`);
      }
    }

    // Return the URL as-is for standard PostgreSQL URLs
    return url;
  }

  async readSchema(): Promise<DatabaseSchema> {
    const tables = await this.getTables();
    const schema: DatabaseSchema = {
      tables,
      version: this.generateSchemaHash(tables),
    };
    return schema;
  }

  private async getTables(): Promise<Table[]> {
    const query = `
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_type = 'BASE TABLE'
      ORDER BY table_name;
    `;

    const result = await this.pool.query(query);
    const tableNames = result.rows.map((row) => row.table_name);

    const tables: Table[] = [];
    for (const tableName of tableNames) {
      const columns = await this.getColumns(tableName);
      tables.push({ name: tableName, columns });
    }

    return tables;
  }

  private async getColumns(tableName: string): Promise<Column[]> {
    const query = `
      SELECT
        c.column_name,
        c.data_type,
        c.is_nullable,
        c.column_default,
        CASE WHEN pk.column_name IS NOT NULL THEN true ELSE false END as is_primary_key,
        CASE WHEN fk.column_name IS NOT NULL THEN true ELSE false END as is_foreign_key,
        fk.referenced_table_name,
        fk.referenced_column_name
      FROM information_schema.columns c
      LEFT JOIN (
        SELECT ku.column_name
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage ku
          ON tc.constraint_name = ku.constraint_name
          AND tc.table_schema = ku.table_schema
        WHERE tc.constraint_type = 'PRIMARY KEY'
          AND tc.table_schema = 'public'
          AND tc.table_name = $1
      ) pk ON c.column_name = pk.column_name
      LEFT JOIN (
        SELECT
          kcu.column_name,
          ccu.table_name AS referenced_table_name,
          ccu.column_name AS referenced_column_name
        FROM information_schema.table_constraints AS tc
        JOIN information_schema.key_column_usage AS kcu
          ON tc.constraint_name = kcu.constraint_name
          AND tc.table_schema = kcu.table_schema
        JOIN information_schema.constraint_column_usage AS ccu
          ON ccu.constraint_name = tc.constraint_name
          AND ccu.table_schema = tc.table_schema
        WHERE tc.constraint_type = 'FOREIGN KEY'
          AND tc.table_schema = 'public'
          AND tc.table_name = $1
      ) fk ON c.column_name = fk.column_name
      WHERE c.table_schema = 'public'
        AND c.table_name = $1
      ORDER BY c.ordinal_position;
    `;

    const result = await this.pool.query(query, [tableName]);

    return result.rows.map((row) => ({
      name: row.column_name,
      type: this.mapPostgresType(row.data_type),
      nullable: row.is_nullable === "YES",
      defaultValue: row.column_default,
      isPrimaryKey: row.is_primary_key,
      isForeignKey: row.is_foreign_key,
      referencedTable: row.referenced_table_name,
      referencedColumn: row.referenced_column_name,
    }));
  }

  private mapPostgresType(pgType: string): string {
    const typeMap: Record<string, string> = {
      integer: "number",
      bigint: "number",
      smallint: "number",
      numeric: "number",
      decimal: "number",
      real: "number",
      "double precision": "number",
      serial: "number",
      bigserial: "number",
      "character varying": "string",
      varchar: "string",
      character: "string",
      char: "string",
      text: "string",
      boolean: "boolean",
      bool: "boolean",
      date: "Date",
      timestamp: "Date",
      "timestamp without time zone": "Date",
      "timestamp with time zone": "Date",
      time: "Date",
      json: "any",
      jsonb: "any",
      uuid: "string",
    };

    return typeMap[pgType.toLowerCase()] || "any";
  }

  private generateSchemaHash(tables: Table[]): string {
    const schemaString = JSON.stringify(tables, null, 0);
    return crypto.createHash("md5").update(schemaString).digest("hex");
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}
