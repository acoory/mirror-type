/**
 * Example: Frontend usage - Fetch types from platform
 */

import { initMirrorTypeSync } from "mirror-type";

async function setupFrontend() {
  // Only run in development mode
  if (process.env.NODE_ENV !== "development") {
    console.log("Mirror Type: Skipping in production");
    return;
  }

  const sync = await initMirrorTypeSync({
    mode: "frontend",
    publicKey: process.env.MIRROR_TYPE_PUBLIC_KEY || "your-public-key",
    outputPath: "./src/types/schema.d.ts",
    watch: true, // Watch for updates from platform
    watchInterval: 120000, // Check every 2 minutes
  });

  console.log("✓ Frontend types synchronized");
}

// In your React/Vue/Angular app (e.g., src/index.tsx or src/main.ts)
if (process.env.NODE_ENV === "development") {
  setupFrontend().catch(console.error);
}

// Your app code continues...
export default setupFrontend;
