import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// App.tsx imports its images from the internal preview path
// "container:///mnt/data/src/assets/...?width=900".
// This adapter maps those exact imports to this project's src/assets
// folder, so App.tsx itself stays completely unchanged.
function containerAssetAdapter() {
  const prefix = "container:///mnt/data/src/assets/";
  return {
    name: "jeff-worldwide-container-asset-adapter",
    enforce: "pre",
    resolveId(source) {
      if (!source.startsWith(prefix)) return null;
      const filename = path.basename(source.slice(prefix.length).split("?")[0]);
      return path.join(rootDir, "src", "assets", filename);
    },
  };
}

export default defineConfig({
  plugins: [containerAssetAdapter(), react()],
});
