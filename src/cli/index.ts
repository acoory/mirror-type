#!/usr/bin/env node

import { Command } from "commander";
import { MirrorTypeSync } from "../index";
import { MirrorTypeSyncConfig, MirrorTypeSyncBackendConfig } from "../types";
import * as dotenv from "dotenv";
import fs from "fs";
import path from "path";
import chalk from "chalk";

dotenv.config();

const program = new Command();

program.name("mirror-type").description("Automatically sync database schema to TypeScript types and central platform").version("0.0.1");

program
  .command("init")
  .description("Initialize Mirror Type and generate types")
  .option("-c, --config <path>", "Path to config file", "./mirror-type.config.json")
  .action(async (options) => {
    try {
      const config = loadConfig(options.config);
      const sync = new MirrorTypeSync(config);
      await sync.init();
      console.log(chalk.green("✓ Mirror type initialized successfully"));
    } catch (error) {
      console.error(chalk.red("✗ Error:"), error);
      process.exit(1);
    }
  });

program
  .command("push")
  .description("Push current schema to the platform")
  .option("-c, --config <path>", "Path to config file", "./mirror-type.config.json")
  .action(async (options) => {
    try {
      const config = loadConfig(options.config);
      const sync = new MirrorTypeSync(config);
      await sync.push();
      console.log(chalk.green("✓ Schema pushed successfully"));
    } catch (error) {
      console.error(chalk.red("✗ Error:"), error);
      process.exit(1);
    }
  });

program
  .command("diff")
  .description("Show differences between current and last synced schema")
  .option("-c, --config <path>", "Path to config file", "./mirror-type.config.json")
  .action(async (options) => {
    try {
      const config = loadConfig(options.config);
      const sync = new MirrorTypeSync(config);
      await sync.diff();
    } catch (error) {
      console.error(chalk.red("✗ Error:"), error);
      process.exit(1);
    }
  });

program
  .command("watch")
  .description("Watch for schema changes and auto-sync")
  .option("-c, --config <path>", "Path to config file", "./mirror-type.config.json")
  .option("-i, --interval <ms>", "Watch interval in milliseconds", "60000")
  .action(async (options) => {
    try {
      const config = loadConfig(options.config);
      config.watch = true;
      config.watchInterval = parseInt(options.interval);

      const sync = new MirrorTypeSync(config);
      await sync.init();

      console.log(chalk.blue("Watching for schema changes... (Press Ctrl+C to stop)"));

      // Handle graceful shutdown
      process.on("SIGINT", () => {
        console.log(chalk.yellow("\nStopping watch mode..."));
        sync.stopWatching();
        process.exit(0);
      });
    } catch (error) {
      console.error(chalk.red("✗ Error:"), error);
      process.exit(1);
    }
  });

program
  .command("generate-config")
  .description("Generate a sample configuration file")
  .option("-o, --output <path>", "Output path", "./mirror-type.config.json")
  .action((options) => {
    const sampleConfig: MirrorTypeSyncBackendConfig = {
      mode: "backend",
      db: {
        url: "postgresql://user:password@localhost:5432/mydb",
        type: "postgres",
      },
      privateKey: "your-private-key",
      watch: false,
      watchInterval: 60000,
      outputPath: "./generated/schema.d.ts",
    };

    fs.writeFileSync(options.output, JSON.stringify(sampleConfig, null, 2), "utf-8");

    console.log(chalk.green(`✓ Configuration file created at: ${options.output}`));
    console.log(chalk.yellow("Remember to update the database credentials and private key!"));
  });

function loadConfig(configPath: string): MirrorTypeSyncConfig {
  const fullPath = path.resolve(configPath);

  if (!fs.existsSync(fullPath)) {
    console.error(chalk.red(`Config file not found: ${fullPath}`));
    console.log(chalk.yellow("Run 'mirror-type generate-config' to create one"));
    process.exit(1);
  }

  try {
    const content = fs.readFileSync(fullPath, "utf-8");
    const config = JSON.parse(content) as MirrorTypeSyncConfig;

    // Override with environment variables if available (only for backend mode)
    if (config.mode === "backend") {
      if (config.db.type === "postgres") {
        if (process.env.DATABASE_URL) config.db.url = process.env.DATABASE_URL;
      } else {
        if (process.env.DB_HOST) config.db.host = process.env.DB_HOST;
        if (process.env.DB_PORT) config.db.port = parseInt(process.env.DB_PORT);
        if (process.env.DB_USER) config.db.user = process.env.DB_USER;
        if (process.env.DB_PASSWORD) config.db.password = process.env.DB_PASSWORD;
        if (process.env.DB_NAME) config.db.database = process.env.DB_NAME;
      }
      if (process.env.MIRROR_TYPE_PRIVATE_KEY) config.privateKey = process.env.MIRROR_TYPE_PRIVATE_KEY;
    } else {
      // Frontend mode
      if (process.env.MIRROR_TYPE_PUBLIC_KEY) config.publicKey = process.env.MIRROR_TYPE_PUBLIC_KEY;
      if (process.env.MIRROR_TYPE_API_URL) config.apiUrl = process.env.MIRROR_TYPE_API_URL;
    }

    return config;
  } catch (error) {
    console.error(chalk.red("Failed to parse config file:"), error);
    process.exit(1);
  }
}

program.parse();
