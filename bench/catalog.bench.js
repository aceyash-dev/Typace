import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "vitest";

import { normalize, matchesTerms } from "../src/lib/fonts.js";
import { describeFont } from "../scripts/lib/sfnt.mjs";
import { FONTS_DIR, FONT_EXTENSIONS } from "../scripts/lib/config.mjs";

// Files are read once, outside the measured code.
const files = readdirSync(FONTS_DIR)
    .filter((name) => FONT_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .sort();
const buffers = files.map((name) => readFileSync(path.join(FONTS_DIR, name)));
const records = files.map((file) => {
    const extension = path.extname(file);
    const type = extension.slice(1).toLowerCase();
    return { name: file.slice(0, -extension.length), file, type, format: type };
});

function filterCatalog(query) {
    const terms = normalize(query).split("-").filter(Boolean);
    return records.filter((font) => matchesTerms(font, terms));
}

// The /browse page filters the whole catalogue on each keystroke.
test("browse filter", async ({ bench }) => {
    await bench("single term", () => {
        filterCatalog("sans");
    }).run();

    await bench("multi-term query", () => {
        filterCatalog("Bold Script.otf");
    }).run();
});

// scripts/font-style-index.mjs reads every font's sfnt tables.
test("sfnt", async ({ bench }) => {
    await bench("describeFont over the catalogue", () => {
        for (const buffer of buffers) describeFont(buffer);
    }).run();
});
