"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const cli_command_1 = require("../src/shared/cli_command");
(0, vitest_1.describe)("detectCliCommandForHelp", () => {
    (0, vitest_1.it)("uses XAPI_CLI_COMMAND override", () => {
        const det = (0, cli_command_1.detectCliCommandForHelp)(["node", "dist/cli.js"], {
            XAPI_CLI_COMMAND: "my-wrapper xapi",
        });
        (0, vitest_1.expect)(det.command).toBe("my-wrapper xapi");
        (0, vitest_1.expect)(det.source).toBe("env");
    });
});
