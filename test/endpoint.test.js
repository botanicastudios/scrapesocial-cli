"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const endpoint_1 = require("../src/shared/endpoint");
(0, vitest_1.describe)("parseApiOrigin", () => {
    (0, vitest_1.it)("defaults to api.twitterapi.io", () => {
        (0, vitest_1.expect)((0, endpoint_1.parseApiOrigin)(undefined)).toBe("https://api.twitterapi.io");
    });
    (0, vitest_1.it)("accepts full URL and returns origin", () => {
        (0, vitest_1.expect)((0, endpoint_1.parseApiOrigin)("https://api.twitterapi.io/some/path")).toBe("https://api.twitterapi.io");
    });
    (0, vitest_1.it)("accepts host:port and assumes https", () => {
        (0, vitest_1.expect)((0, endpoint_1.parseApiOrigin)("localhost:8787")).toBe("https://localhost:8787");
    });
});
