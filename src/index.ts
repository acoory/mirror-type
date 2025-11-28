import { MirrorTypeSyncConfig, MirrorTypeSyncBackendConfig, MirrorTypeSyncFrontendConfig } from "./types";
import { BackendSync } from "./sync/backend-sync";
import { FrontendSync } from "./sync/frontend-sync";

export class MirrorTypeSync {
  private config: MirrorTypeSyncConfig;
  private backendSync?: BackendSync;
  private frontendSync?: FrontendSync;
  private watchIntervalId: NodeJS.Timeout | null = null;

  constructor(config: MirrorTypeSyncConfig) {
    // console.log(config);
    // console.log("process.env.NODE_ENV:", process.env.NODE_ENV);

    // Set default output path based on mode
    const defaultOutputPath = config.mode === "backend" ? "./generated/schema.d.ts" : "./src/types/schema.d.ts";

    // Enforce minimum watch interval of 3 minutes (180000ms) to prevent flooding
    const MIN_WATCH_INTERVAL = 180000; // 3 minutes
    let watchInterval = config.watchInterval || 60000;

    if (watchInterval < MIN_WATCH_INTERVAL) {
      console.warn(`[Mirror Type] Watch interval must be at least 3 minutes (180000ms). Setting to minimum value.`);
      watchInterval = MIN_WATCH_INTERVAL;
    }

    this.config = {
      watchInterval,
      outputPath: defaultOutputPath,
      ...config,
    };

    // Initialize the appropriate sync handler based on mode
    if (this.config.mode === "backend") {
      this.backendSync = new BackendSync(this.config as MirrorTypeSyncBackendConfig);
    } else if (this.config.mode === "frontend") {
      this.frontendSync = new FrontendSync(this.config as MirrorTypeSyncFrontendConfig);
    }
  }

  async init(): Promise<void> {
    // in development mode only
    // if (process.env.NODE_ENV !== "development") {
    //   return;
    // }

    // console.log(`[Mirror Type] Initializing in ${this.config.mode} mode...`);

    if (this.config.mode === "backend") {
      await this.backendSync!.init();
    } else {
      console.log(this.config);
      console.log("[Mirror Type Frontend] Initializing...");
      await this.frontendSync!.init();
    }

    // console.log("[Mirror Type] Initialization complete");

    if (this.config.watch) {
      this.startWatching();
    }
  }

  async push(): Promise<void> {
    if (this.config.mode !== "backend") {
      throw new Error("push() is only available in backend mode");
    }
    await this.backendSync!.push();
  }

  async diff(): Promise<void> {
    if (this.config.mode !== "backend") {
      throw new Error("diff() is only available in backend mode");
    }
    await this.backendSync!.diff();
  }

  private startWatching(): void {
    console.log(`[Schema Sync] Starting watch mode (interval: ${this.config.watchInterval}ms)`);

    this.watchIntervalId = setInterval(async () => {
      try {
        await this.checkForChanges();
      } catch (error) {
        console.error("[Schema Sync] Error during watch:", error);
      }
    }, this.config.watchInterval);
  }

  private async checkForChanges(): Promise<void> {
    if (this.config.mode === "backend") {
      await this.backendSync!.checkForChanges();
    } else {
      await this.frontendSync!.checkForChanges();
    }
  }

  stopWatching(): void {
    if (this.watchIntervalId) {
      clearInterval(this.watchIntervalId);
      this.watchIntervalId = null;
      console.log("[Schema Sync] Watch mode stopped");
    }
  }
}

export async function initMirrorTypeSync(config: MirrorTypeSyncConfig): Promise<MirrorTypeSync> {
  console.log("Initializing MirrorTypeSync with config:", config);
  const sync = new MirrorTypeSync(config);
  await sync.init();
  return sync;
}

// Export types
export * from "./types";
