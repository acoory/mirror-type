/**
 * Shared types for mirror-type package
 */

export type DatabaseType = "postgres" | "mysql";

export interface PostgresDatabaseConfig {
  url: string;
  type: "postgres";
}

export interface MySQLDatabaseConfig {
  host: string;
  port?: number;
  user: string;
  password: string;
  database: string;
  type: "mysql";
}

export type DatabaseConfig = PostgresDatabaseConfig | MySQLDatabaseConfig;

export type MirrorTypeSyncMode = "backend" | "frontend";

export interface MirrorTypeSyncBackendConfig {
  mode: "backend";
  privateKey: string;
  db: DatabaseConfig;
  watch?: boolean;
  watchInterval?: number; // in milliseconds, default 60000 (1 minute)
  outputPath?: string; // default: ./generated/schema.d.ts
}

export interface MirrorTypeSyncFrontendConfig {
  mode: "frontend";
  publicKey: string;
  apiUrl?: string; // API endpoint for platform
  outputPath?: string; // default: ./src/types/schema.d.ts
  watch?: boolean;
  watchInterval?: number; // in milliseconds, default 60000 (1 minute)
}

export type MirrorTypeSyncConfig = MirrorTypeSyncBackendConfig | MirrorTypeSyncFrontendConfig;

export interface Column {
  name: string;
  type: string;
  nullable: boolean;
  defaultValue?: string;
  isPrimaryKey: boolean;
  isForeignKey: boolean;
  referencedTable?: string;
  referencedColumn?: string;
}

export interface Table {
  name: string;
  columns: Column[];
}

export interface DatabaseSchema {
  tables: Table[];
  version: string; // hash of the schema
}

export interface SyncPayload {
  projectId: string;
  schema: DatabaseSchema;
  types: string;
  timestamp: number;
}

export interface SyncResponse {
  success: boolean;
  message: string;
  version?: string;
}

export interface SchemaDiff {
  tablesAdded: string[];
  tablesRemoved: string[];
  tablesModified: {
    tableName: string;
    columnsAdded: string[];
    columnsRemoved: string[];
    columnsModified: Array<{
      columnName: string;
      oldType: string;
      newType: string;
    }>;
  }[];
}

export interface SyncConfig {
  privateKey: string;
}
