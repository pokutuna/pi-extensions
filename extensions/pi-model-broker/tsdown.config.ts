import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/server.ts", "src/contract.ts", "src/extension.ts", "src/cli.ts"],
  format: "esm",
  dts: true,
  deps: { neverBundle: ["@earendil-works/pi-coding-agent"] },
});
