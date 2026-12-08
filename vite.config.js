import { defineConfig } from "vite";
export default defineConfig({ base: "/physical-knowledge-atlas/", server: { host: "127.0.0.1", port: 8783 }, build: { outDir: "dist" } });
