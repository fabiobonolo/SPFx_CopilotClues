import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Baut die Spiel-App als EINE JavaScript- und EINE CSS-Datei. Der SharePoint-Webpart
// lädt beide aus dem App-Katalog (ClientSideAssets) in ein eigenes iFrame.
// Bilder und Schriften werden eingebettet, damit keine weiteren Dateien nötig sind.
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    sourcemap: false,
    rollupOptions: {
      input: command === "build" ? path.resolve(__dirname, "src/main.tsx") : undefined,
      output: {
        format: "iife",
        inlineDynamicImports: true,
        entryFileNames: "copilot-clues-app.js",
        assetFileNames: "copilot-clues-app[extname]",
      },
    },
  },
}));
