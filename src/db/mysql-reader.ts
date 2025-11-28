import mysql from "mysql2/promise";
import { MySQLDatabaseConfig, Table, Column, DatabaseSchema } from "../types";
import crypto from "crypto";

export class MySQLReader {
  private connection: mysql.Connection | null = null;
  private config: MySQLDatabaseConfig;

  constructor(config: MySQLDatabaseConfig) {
    this.config = config;
  }

  private async getConnection(): Promise<mysql.Connection> {
    if (!this.connection) {
      this.connection = await mysql.createConnection({
        host: this.config.host,
        port: this.config.port || 3306,
        user: this.config.user,
        password: this.config.password,
        database: this.config.database,
      });
    }
    return this.connection;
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
    const connection = await this.getConnection();
    const query = `
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = ?
        AND table_type = 'BASE TABLE'
      ORDER BY table_name;
    `;

    const [rows] = await connection.query(query, [this.config.database]);
    const tableNames = (rows as any[]).map((row) => row.table_name);

    const tables: Table[] = [];
    for (const tableName of tableNames) {
      const columns = await this.getColumns(tableName);
      tables.push({ name: tableName, columns });
    }

    return tables;
  }

  private async getColumns(tableName: string): Promise<Column[]> {
    const connection = await this.getConnection();
    const query = `
      SELECT
        c.column_name,
        c.data_type,
        c.is_nullable,
        c.column_default,
        c.column_key,
        kcu.referenced_table_name,
        kcu.referenced_column_name
      FROM information_schema.columns c
      LEFT JOIN information_schema.key_column_usage kcu
        ON c.table_schema = kcu.table_schema
        AND c.table_name = kcu.table_name
        AND c.column_name = kcu.column_name
        AND kcu.referenced_table_name IS NOT NULL
      WHERE c.table_schema = ?
        AND c.table_name = ?
      ORDER BY c.ordinal_position;
    `;

    const [rows] = await connection.query(query, [
      this.config.database,
      tableName,
    ]);

    return (rows as any[]).map((row) => ({
      name: row.column_name,
      type: this.mapMySQLType(row.data_type),
      nullable: row.is_nullable === "YES",
      defaultValue: row.column_default,
      isPrimaryKey: row.column_key === "PRI",
      isForeignKey: row.referenced_table_name !== null,
      referencedTable: row.referenced_table_name,
      referencedColumn: row.referenced_column_name,
    }));
  }

  private mapMySQLType(mysqlType: string): string {
    const typeMap: Record<string, string> = {
      int: "number",
      integer: "number",
      tinyint: "number",
      smallint: "number",
      mediumint: "number",
      bigint: "number",
      decimal: "number",
      numeric: "number",
      float: "number",
      double: "number",
      varchar: "string",
      char: "string",
      text: "string",
      tinytext: "string",
      mediumtext: "string",
      longtext: "string",
      boolean: "boolean",
      bool: "boolean",
      date: "Date",
      datetime: "Date",
      timestamp: "Date",
      time: "Date",
      year: "number",
      json: "any",
      enum: "string",
      set: "string",
    };

    return typeMap[mysqlType.toLowerCase()] || "any";
  }

  private generateSchemaHash(tables: Table[]): string {
    const schemaString = JSON.stringify(tables, null, 0);
    return crypto.createHash("md5").update(schemaString).digest("hex");
  }

  async close(): Promise<void> {
    if (this.connection) {
      await this.connection.end();
      this.connection = null;
    }
  }
}
