import { vi } from "vitest";

// Freeze the clock. listFonts() keeps its catalog for 30 s and isNew depends on
// the current date: a frozen clock keeps the catalog cached for the whole run
// (no filesystem rescan inside a measured iteration) and makes results stable
// from one day to the next.
export function freezeClock() {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-01T00:00:00Z"));
}

/** A minimal Vercel-style request. */
export function request(query = {}, method = "GET") {
    return { method, query, headers: { "user-agent": "codspeed-bench" } };
}

/** A minimal Vercel-style response that records what the handler sends. */
export function response() {
    return {
        statusCode: 200,
        headers: {},
        body: undefined,
        setHeader(name, value) {
            this.headers[name.toLowerCase()] = value;
            return this;
        },
        status(code) {
            this.statusCode = code;
            return this;
        },
        json(data) {
            this.body = JSON.stringify(data);
            return this;
        },
        send(data) {
            this.body = data;
            return this;
        },
        end() {
            return this;
        },
    };
}
