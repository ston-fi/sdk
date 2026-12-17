import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    index: "./src/index.ts",
    "dex/v1": "./src/contracts/dex/v1/index.ts",
    "dex/v2_1": "./src/contracts/dex/v2_1/index.ts",
    "dex/v2_2": "./src/contracts/dex/v2_2/index.ts",
    "farm/v1": "./src/contracts/farm/v1/index.ts",
    "farm/v2": "./src/contracts/farm/v2/index.ts",
    "farm/v3": "./src/contracts/farm/v3/index.ts",
  },
  unbundle: true,
  platform: "neutral",
  target: "es2022",
  format: ["cjs", "esm"],
  outputOptions: {
    esModule: true,
  },
  sourcemap: true,
  dts: true,
  exports: {
    customExports(exports) {
      for (const entry of Object.values(exports)) {
        if (typeof entry === "object" && entry !== null && entry.require) {
          entry.default = entry.require;
        }
      }
      return exports;
    },
  },
  publint: true,
  attw: {
    profile: "node16",
    level: "error",
  },
});
