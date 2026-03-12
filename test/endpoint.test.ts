import { describe, expect, it } from "vitest";
import { parseApiOrigin } from "../src/shared/endpoint";

describe("parseApiOrigin", () => {
  it("defaults to api.scrapecreators.com", () => {
    expect(parseApiOrigin(undefined)).toBe("https://api.scrapecreators.com");
  });

  it("accepts full URL and returns origin", () => {
    expect(parseApiOrigin("https://api.scrapecreators.com/some/path")).toBe(
      "https://api.scrapecreators.com"
    );
  });

  it("accepts host:port and assumes https", () => {
    expect(parseApiOrigin("localhost:8787")).toBe("https://localhost:8787");
  });
});
