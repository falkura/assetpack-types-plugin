import { defineConfig } from "@rslib/core";

export default defineConfig({
  lib: [
    {
      format: "esm",
      syntax: "esnext",
      dts: true,
      output: {
        distPath: "./dist",
      },
    },
  ],
  output: {
    cleanDistPath: true,
    target: "web",
    minify: false,
    sourceMap: false,
  },
});
