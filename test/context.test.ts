import { Command } from "commander";
import { describe, expect, it } from "vitest";
import { createContextFromProgram } from "../src/shared/context";

function programWithOpts(opts: Record<string, unknown>): Command {
  const program = new Command();
  for (const [key, value] of Object.entries(opts)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (program as any)[key] = value;
  }
  // commander stores opts() results internally; easiest is to mock opts() directly.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (program as any).opts = () => opts;
  return program;
}

describe("createContextFromProgram", () => {
  it("errors when missing API key unless skipAuth", () => {
    const program = programWithOpts({
      apiEndpoint: undefined,
      apiKey: undefined,
      skipAuth: false,
      header: [],
      format: "json",
      pretty: false,
      debug: false,
    });
    expect(() => createContextFromProgram(program)).toThrow(
      /SCRAPECREATORS_API_KEY/
    );
  });

  it("allows missing key when skipAuth", () => {
    const program = programWithOpts({
      apiEndpoint: undefined,
      apiKey: undefined,
      skipAuth: true,
      header: [],
      format: "json",
      pretty: false,
      debug: false,
    });
    expect(() => createContextFromProgram(program)).not.toThrow();
  });

  it("parses credit limit from program options", () => {
    const program = programWithOpts({
      apiEndpoint: undefined,
      apiKey: "test-key",
      skipAuth: false,
      header: [],
      format: "json",
      pretty: false,
      debug: false,
      creditLimit: "10",
    });

    expect(createContextFromProgram(program).creditLimit).toBe(10);
  });
});
