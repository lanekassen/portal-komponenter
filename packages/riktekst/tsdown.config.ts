import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.tsx", "src/web.ts"],
  dts: true,
  tsconfig: "tsconfig.lib.json",
  sourcemap: true,
});
