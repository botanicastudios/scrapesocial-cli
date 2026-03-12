"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const headers_1 = require("../src/shared/headers");
(0, vitest_1.describe)("parseHeaders", () => {
    (0, vitest_1.it)("parses repeated headers", () => {
        (0, vitest_1.expect)((0, headers_1.parseHeaders)(["A: 1", "B: 2"])).toEqual({ A: "1", B: "2" });
    });
    (0, vitest_1.it)("rejects invalid header line", () => {
        (0, vitest_1.expect)(() => (0, headers_1.parseHeaders)(["NoColonHere"])).toThrow(/Invalid --header/);
    });
});
(0, vitest_1.describe)("redactHeadersForDebug", () => {
    (0, vitest_1.it)("redacts x-api-key and authorization", () => {
        const out = (0, headers_1.redactHeadersForDebug)({
            "x-api-key": "secret",
            Authorization: "Bearer secret",
            "X-Other": "ok",
        });
        (0, vitest_1.expect)(out["x-api-key"]).toBe("<redacted>");
        (0, vitest_1.expect)(out.Authorization).toBe("<redacted>");
        (0, vitest_1.expect)(out["X-Other"]).toBe("ok");
    });
});
