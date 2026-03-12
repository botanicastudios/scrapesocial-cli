import { describe, expect, it } from "vitest";
import { detectCliCommandForHelp } from "../src/shared/cli_command";

describe("detectCliCommandForHelp", () => {
  it("uses SCRAPESOCIAL_CLI_COMMAND override", () => {
    const det = detectCliCommandForHelp(["node", "dist/cli.js"], {
      SCRAPESOCIAL_CLI_COMMAND: "my-wrapper scrapesocial",
    });
    expect(det.command).toBe("my-wrapper scrapesocial");
    expect(det.source).toBe("env");
  });
});
