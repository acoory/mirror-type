import { DatabaseSchema, Table, Column, SchemaDiff } from "../types";

export class SchemaDiffer {
  calculateDiff(
    oldSchema: DatabaseSchema | null,
    newSchema: DatabaseSchema
  ): SchemaDiff {
    if (!oldSchema) {
      return {
        tablesAdded: newSchema.tables.map((t) => t.name),
        tablesRemoved: [],
        tablesModified: [],
      };
    }

    const diff: SchemaDiff = {
      tablesAdded: [],
      tablesRemoved: [],
      tablesModified: [],
    };

    const oldTableMap = new Map(oldSchema.tables.map((t) => [t.name, t]));
    const newTableMap = new Map(newSchema.tables.map((t) => [t.name, t]));

    // Find added tables
    for (const newTable of newSchema.tables) {
      if (!oldTableMap.has(newTable.name)) {
        diff.tablesAdded.push(newTable.name);
      }
    }

    // Find removed tables
    for (const oldTable of oldSchema.tables) {
      if (!newTableMap.has(oldTable.name)) {
        diff.tablesRemoved.push(oldTable.name);
      }
    }

    // Find modified tables
    for (const newTable of newSchema.tables) {
      const oldTable = oldTableMap.get(newTable.name);
      if (oldTable) {
        const tableDiff = this.compareTable(oldTable, newTable);
        if (
          tableDiff.columnsAdded.length > 0 ||
          tableDiff.columnsRemoved.length > 0 ||
          tableDiff.columnsModified.length > 0
        ) {
          diff.tablesModified.push(tableDiff);
        }
      }
    }

    return diff;
  }

  private compareTable(
    oldTable: Table,
    newTable: Table
  ): {
    tableName: string;
    columnsAdded: string[];
    columnsRemoved: string[];
    columnsModified: Array<{
      columnName: string;
      oldType: string;
      newType: string;
    }>;
  } {
    const tableDiff = {
      tableName: newTable.name,
      columnsAdded: [] as string[],
      columnsRemoved: [] as string[],
      columnsModified: [] as Array<{
        columnName: string;
        oldType: string;
        newType: string;
      }>,
    };

    const oldColumnMap = new Map(oldTable.columns.map((c) => [c.name, c]));
    const newColumnMap = new Map(newTable.columns.map((c) => [c.name, c]));

    // Find added columns
    for (const newColumn of newTable.columns) {
      if (!oldColumnMap.has(newColumn.name)) {
        tableDiff.columnsAdded.push(newColumn.name);
      }
    }

    // Find removed columns
    for (const oldColumn of oldTable.columns) {
      if (!newColumnMap.has(oldColumn.name)) {
        tableDiff.columnsRemoved.push(oldColumn.name);
      }
    }

    // Find modified columns
    for (const newColumn of newTable.columns) {
      const oldColumn = oldColumnMap.get(newColumn.name);
      if (oldColumn && !this.columnsEqual(oldColumn, newColumn)) {
        tableDiff.columnsModified.push({
          columnName: newColumn.name,
          oldType: this.getColumnSignature(oldColumn),
          newType: this.getColumnSignature(newColumn),
        });
      }
    }

    return tableDiff;
  }

  private columnsEqual(col1: Column, col2: Column): boolean {
    return (
      col1.type === col2.type &&
      col1.nullable === col2.nullable &&
      col1.isPrimaryKey === col2.isPrimaryKey &&
      col1.isForeignKey === col2.isForeignKey
    );
  }

  private getColumnSignature(column: Column): string {
    let sig = column.type;
    if (column.nullable) sig += " | null";
    if (column.isPrimaryKey) sig += " [PK]";
    if (column.isForeignKey) sig += " [FK]";
    return sig;
  }

  formatDiff(diff: SchemaDiff): string {
    let output = "";

    if (diff.tablesAdded.length === 0 &&
        diff.tablesRemoved.length === 0 &&
        diff.tablesModified.length === 0) {
      return "No schema changes detected.";
    }

    if (diff.tablesAdded.length > 0) {
      output += "Tables Added:\n";
      for (const table of diff.tablesAdded) {
        output += `  + ${table}\n`;
      }
      output += "\n";
    }

    if (diff.tablesRemoved.length > 0) {
      output += "Tables Removed:\n";
      for (const table of diff.tablesRemoved) {
        output += `  - ${table}\n`;
      }
      output += "\n";
    }

    if (diff.tablesModified.length > 0) {
      output += "Tables Modified:\n";
      for (const table of diff.tablesModified) {
        output += `  ~ ${table.tableName}\n`;

        for (const col of table.columnsAdded) {
          output += `      + Column: ${col}\n`;
        }

        for (const col of table.columnsRemoved) {
          output += `      - Column: ${col}\n`;
        }

        for (const col of table.columnsModified) {
          output += `      ~ Column: ${col.columnName}\n`;
          output += `        Old: ${col.oldType}\n`;
          output += `        New: ${col.newType}\n`;
        }
      }
    }

    return output;
  }

  hasChanges(diff: SchemaDiff): boolean {
    return (
      diff.tablesAdded.length > 0 ||
      diff.tablesRemoved.length > 0 ||
      diff.tablesModified.length > 0
    );
  }
}
