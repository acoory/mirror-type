import { DatabaseSchema, Table, Column } from "../types";
import fs from "fs";
import path from "path";

type OperationType = "Select" | "Insert" | "InsertUnchecked" | "Update" | "UpdateUnchecked";

export class TypeScriptGenerator {
  generateTypes(schema: DatabaseSchema): string {
    let output = "/**\n * Auto-generated TypeScript types from database schema\n";
    // output += ` * Generated at: ${new Date().toISOString()}\n`;
    // output += ` * Schema version: ${schema.version}\n`;
    output += " *\n";
    output += " * Type suffixes:\n";
    output += " * - (no suffix) / Select: Data as stored in database\n";
    output += " * - Insert: Data required for INSERT operations\n";
    output += " * - InsertUnchecked: Flexible INSERT (all fields optional)\n";
    output += " * - Update: Data for UPDATE operations (all fields optional)\n";
    output += " * - UpdateUnchecked: Flexible UPDATE (bypass relations)\n";
    output += " */\n\n";

    for (const table of schema.tables) {
      // Generate all operation types for each table
      output += this.generateSelectType(table);
      output += "\n";
      output += this.generateInsertType(table);
      output += "\n";
      output += this.generateInsertUncheckedType(table);
      output += "\n";
      output += this.generateUpdateType(table);
      output += "\n";
      output += this.generateUpdateUncheckedType(table);
      output += "\n";
    }

    return output;
  }

  private generateSelectType(table: Table): string {
    const interfaceName = this.toPascalCase(table.name);
    let output = `export interface ${interfaceName} {\n`;

    for (const column of table.columns) {
      const propertyName = column.name;
      const propertyType = column.type;
      const isNullable = column.nullable;

      const nullableModifier = isNullable ? " | null" : "";

      output += `  ${propertyName}: ${propertyType}${nullableModifier};`;

      if (column.isPrimaryKey) {
        output += " // Primary Key";
      } else if (column.isForeignKey && column.referencedTable) {
        output += ` // Foreign Key -> ${column.referencedTable}.${column.referencedColumn}`;
      }

      output += "\n";
    }

    output += "}\n";
    return output;
  }

  private generateInsertType(table: Table): string {
    const interfaceName = this.toPascalCase(table.name);
    let output = `export interface ${interfaceName}Insert {\n`;

    for (const column of table.columns) {
      const propertyName = column.name;
      const propertyType = column.type;
      const hasDefault = column.defaultValue !== null && column.defaultValue !== undefined;
      const isNullable = column.nullable;
      const isPrimaryKey = column.isPrimaryKey;

      // For Insert:
      // - Columns with DEFAULT or auto-increment (PK) → optional
      // - Nullable columns → optional
      // - NOT NULL columns without default → required
      const isOptional = hasDefault || isPrimaryKey || isNullable;
      const optionalModifier = isOptional ? "?" : "";
      const nullableModifier = isNullable ? " | null" : "";

      output += `  ${propertyName}${optionalModifier}: ${propertyType}${nullableModifier};`;

      if (column.isPrimaryKey) {
        output += " // Primary Key";
      } else if (column.isForeignKey && column.referencedTable) {
        output += ` // Foreign Key -> ${column.referencedTable}.${column.referencedColumn}`;
      }

      output += "\n";
    }

    output += "}\n";
    return output;
  }

  private generateInsertUncheckedType(table: Table): string {
    const interfaceName = this.toPascalCase(table.name);
    let output = `export interface ${interfaceName}InsertUnchecked {\n`;

    for (const column of table.columns) {
      const propertyName = column.name;
      const propertyType = column.type;
      const isNullable = column.nullable;

      // All fields are optional in InsertUnchecked
      const nullableModifier = isNullable ? " | null" : "";

      output += `  ${propertyName}?: ${propertyType}${nullableModifier};`;

      if (column.isPrimaryKey) {
        output += " // Primary Key";
      } else if (column.isForeignKey && column.referencedTable) {
        output += ` // Foreign Key -> ${column.referencedTable}.${column.referencedColumn}`;
      }

      output += "\n";
    }

    output += "}\n";
    return output;
  }

  private generateUpdateType(table: Table): string {
    const interfaceName = this.toPascalCase(table.name);
    let output = `export interface ${interfaceName}Update {\n`;

    for (const column of table.columns) {
      const propertyName = column.name;
      const propertyType = column.type;
      const isNullable = column.nullable;

      // All fields are optional in Update
      const nullableModifier = isNullable ? " | null" : "";

      output += `  ${propertyName}?: ${propertyType}${nullableModifier};`;

      if (column.isPrimaryKey) {
        output += " // Primary Key";
      } else if (column.isForeignKey && column.referencedTable) {
        output += ` // Foreign Key -> ${column.referencedTable}.${column.referencedColumn}`;
      }

      output += "\n";
    }

    output += "}\n";
    return output;
  }

  private generateUpdateUncheckedType(table: Table): string {
    const interfaceName = this.toPascalCase(table.name);
    let output = `export interface ${interfaceName}UpdateUnchecked {\n`;

    for (const column of table.columns) {
      const propertyName = column.name;
      const propertyType = column.type;
      const isNullable = column.nullable;

      // All fields are optional in UpdateUnchecked
      const nullableModifier = isNullable ? " | null" : "";

      output += `  ${propertyName}?: ${propertyType}${nullableModifier};`;

      if (column.isPrimaryKey) {
        output += " // Primary Key";
      } else if (column.isForeignKey && column.referencedTable) {
        output += ` // Foreign Key -> ${column.referencedTable}.${column.referencedColumn}`;
      }

      output += "\n";
    }

    output += "}\n";
    return output;
  }

  private toPascalCase(str: string): string {
    return str
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join("");
  }

  async writeToFile(types: string, outputPath: string): Promise<void> {
    const dir = path.dirname(outputPath);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(outputPath, types, "utf-8");
  }

  readFromFile(filePath: string): string | null {
    if (!fs.existsSync(filePath)) {
      return null;
    }
    return fs.readFileSync(filePath, "utf-8");
  }
}
