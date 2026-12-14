import { test, vi } from "vitest";

import fontsHandler from "../api/fonts.js";
import searchHandler from "../api/search.js";
import pagesHandler from "../api/pages.js";
import { listFonts } from "../api/_lib/fonts.js";
import { freezeClock, request, response } from "./helpers.js";

// The per-IP limiter would start answering 429 after a few iterations and keeps
// a timestamp per request, so it is replaced: these benchmarks measure the
// request handling itself.
vi.mock("../api/_lib/rate-limit.js", () => ({
    enforceRateLimit: async () => true,
}));

freezeClock();
const fonts = await listFonts();
if (fonts.length === 0) throw new Error("the catalog is empty: run the benchmarks from the repository root");

const slugs = fonts.slice(0, 25).map((font) => font.name).join(",");
const pageSlug = fonts[Math.floor(fonts.length / 2)].name;

async function call(handler, query) {
    const res = response();
    await handler(request(query), res);
    if (res.statusCode !== 200) throw new Error(`unexpected status ${res.statusCode}`);
    return res;
}

test("GET /api/fonts", async ({ bench }) => {
    await bench("full catalog", async () => {
        await call(fontsHandler, {});
    }).run();

    await bench("fields=name,url", async () => {
        await call(fontsHandler, { fields: "name,url" });
    }).run();

    await bench("style filters", async () => {
        await call(fontsHandler, { weight: "regular", italic: "false" });
    }).run();

    await bench("batch lookup of 25 slugs", async () => {
        await call(fontsHandler, { slugs });
    }).run();
});

test("GET /api/search", async ({ bench }) => {
    await bench("q=sans", async () => {
        await call(searchHandler, { q: "sans" });
    }).run();

    await bench("q=bold script otf", async () => {
        await call(searchHandler, { q: "bold script otf" });
    }).run();
});

test("GET /font/:slug", async ({ bench }) => {
    await bench("font page HTML", async () => {
        await call(pagesHandler, { page: "font", slug: pageSlug });
    }).run();
});
