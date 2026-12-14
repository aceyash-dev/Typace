import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vitest/config";

// Benchmarks only (`npm run bench`): the regression tests run with `node --test`.
export default defineConfig({
    plugins: [codspeedPlugin()],
    test: {
        include: ["bench/**/*.bench.js"],
        experimental: {
            // The API runs as native ESM on Vercel. Vite's module runner would
            // wrap every cross-module call in a getter and measure that too.
            viteModuleRunner: false,
        },
    },
});
