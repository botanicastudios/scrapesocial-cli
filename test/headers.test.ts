import { describe, expect, it } from "vitest";
import { parseHeaders, redactHeadersForDebug } from "../src/shared/headers";

describe("parseHeaders", () => {
  it("parses repeated headers", () => {
    expect(parseHeaders(["A: 1", "B: 2"])).toEqual({ A: "1", B: "2" });
  });

  it("rejects invalid header line", () => {
    expect(() => parseHeaders(["NoColonHere"])).toThrow(/Invalid --header/);
  });
});

describe("redactHeadersForDebug", () => {
  it("redacts x-api-key and authorization", () => {
    const out = redactHeadersForDebug({
      "x-api-key": "secret",
      Authorization: "Bearer secret",
      "X-Other": "ok",
    });
    expect(out["x-api-key"]).toBe("<redacted>");
    expect(out.Authorization).toBe("<redacted>");
    expect(out["X-Other"]).toBe("ok");
  });
});

