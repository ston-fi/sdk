import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/index.ts"],
  platform: "neutral",
  target: "es2022",
  format: ["esm"],
  sourcemap: true,
  dts: true,
  exports: {
    legacy: true,
  },
  publint: true,
  attw: {
    level: "error",
  },
});
