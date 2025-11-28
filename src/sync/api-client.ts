import { SyncResponse, SyncConfig } from "../types";

export interface FetchTypesConfig {
  publicKey: string;
  apiUrl?: string;
}

export interface FetchTypesResponse {
  types: string;
  version: string;
}

export class ApiClient {
  private apiUrl: string = "https://mirror-type.dev/api";

  constructor() {}

  async syncSchema(payload: any, config: SyncConfig): Promise<SyncResponse> {
    try {
      // real fetch implementation would look like this:
      const response = await fetch(`${this.apiUrl}/project/verify-types`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Private-Key": config.privateKey,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as SyncResponse;

      return data;
    } catch (error) {
      console.error("[API Client] Sync failed:", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async fetchTypes(config: FetchTypesConfig): Promise<FetchTypesResponse | null> {
    try {
      console.log(`[API Client] Fetching types from ${this.apiUrl}`);

      const response = await fetch(`${this.apiUrl}/front/get-types`, {
        method: "POST",
        headers: {
          "X-Public-Key": config.publicKey,
        },
      });

      if (response.status === 404) {
        console.log("[API Client] No types found for this project");
        return null;
      }

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as FetchTypesResponse;
      return data;
    } catch (error) {
      console.error("[API Client] Failed to fetch types:", error);
      return null;
    }
  }
}
