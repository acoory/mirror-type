import { MirrorTypeSyncFrontendConfig } from "../types";
import { ApiClient } from "./api-client";
import path from "path";
import fs from "fs";

/**
 * FrontendSync class
 * This class handles fetching types from the platform for frontend applications
 */
export class FrontendSync {
  private config: MirrorTypeSyncFrontendConfig;
  private apiClient: ApiClient;
  private lastVersion: string | null = null;

  constructor(config: MirrorTypeSyncFrontendConfig) {
    this.config = config;
    this.apiClient = new ApiClient();
  }

  async init(): Promise<void> {
    console.log("[Mirror Type Frontend] Initializing...");
    await this.fetchAndSaveTypes();
    console.log("[Mirror Type Frontend] Initialization complete");
  }

  async checkForChanges(): Promise<void> {
    console.log("[Mirror Type Frontend] Checking for updates...");
    await this.fetchAndSaveTypes();
  }

  private async fetchAndSaveTypes(): Promise<void> {
    try {
      const result = await this.apiClient.fetchTypes({
        publicKey: this.config.publicKey,
        apiUrl: this.config.apiUrl,
      });

      if (!result) {
        console.error("[Mirror Type Frontend] Failed to fetch types from platform");
        return;
      }

      // Check if version has changed
      if (this.lastVersion && this.lastVersion === result.version) {
        console.log("[Mirror Type Frontend] Types are up to date (version: " + result.version + ")");
        return;
      }

      // Save types to file
      const outputPath = path.resolve(this.config.outputPath!);
      const outputDir = path.dirname(outputPath);

      // Create directory if it doesn't exist
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      fs.writeFileSync(outputPath, result.types, "utf-8");

      console.log(`[Mirror Type Frontend] Types fetched and saved to: ${outputPath}`);
      console.log(`[Mirror Type Frontend] Version: ${result.version}`);

      this.lastVersion = result.version;
    } catch (error) {
      console.error("[Mirror Type Frontend] Error fetching types:", error);
    }
  }
}
