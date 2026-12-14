import { test } from "vitest";

import { dispatch } from "../api/_lib/mcp/dispatch.js";
import { listFonts } from "../api/_lib/fonts.js";
import { freezeClock } from "./helpers.js";

freezeClock();
const fonts = await listFonts();
if (fonts.length === 0) throw new Error("the catalog is empty: run the benchmarks from the repository root");
const slug = fonts[Math.floor(fonts.length / 2)].name;

function toolCall(name, args) {
    return { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } };
}

async function run(message) {
    const reply = await dispatch(message);
    if (reply.error || reply.result?.isError) throw new Error(JSON.stringify(reply));
    return reply;
}

test("MCP tools/call", async ({ bench }) => {
    await bench("search_fonts", async () => {
        await run(toolCall("search_fonts", { query: "sans", limit: 50 }));
    }).run();

    await bench("list_fonts with style filter", async () => {
        await run(toolCall("list_fonts", { weight: "regular", limit: 50 }));
    }).run();

    await bench("get_font_css", async () => {
        await run(toolCall("get_font_css", { slug }));
    }).run();
});
