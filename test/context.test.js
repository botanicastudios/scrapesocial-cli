"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const vitest_1 = require("vitest");
const context_1 = require("../src/shared/context");
function programWithOpts(opts) {
    const program = new commander_1.Command();
    for (const [key, value] of Object.entries(opts)) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        program[key] = value;
    }
    // commander stores opts() results internally; easiest is to mock opts() directly.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    program.opts = () => opts;
    return program;
}
(0, vitest_1.describe)("createContextFromProgram", () => {
    (0, vitest_1.it)("errors when missing API key unless skipAuth", () => {
        const program = programWithOpts({
            apiEndpoint: undefined,
            apiKey: undefined,
            skipAuth: false,
            header: [],
            format: "json",
            pretty: false,
            debug: false,
        });
        (0, vitest_1.expect)(() => (0, context_1.createContextFromProgram)(program)).toThrow(/Missing API key/);
    });
    (0, vitest_1.it)("allows missing key when skipAuth", () => {
        const program = programWithOpts({
            apiEndpoint: undefined,
            apiKey: undefined,
            skipAuth: true,
            header: [],
            format: "json",
            pretty: false,
            debug: false,
        });
        (0, vitest_1.expect)(() => (0, context_1.createContextFromProgram)(program)).not.toThrow();
    });
});
