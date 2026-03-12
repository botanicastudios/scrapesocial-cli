import { afterEach, describe, expect, it, vi } from "vitest";
import { createProgram } from "../src/program";

afterEach(() => {
  vi.restoreAllMocks();
});

function captureHelp(command: { configureOutput: Function; outputHelp: Function }): string {
  let help = "";
  command.configureOutput({
    writeOut: (str: string) => {
      help += str;
    },
    writeErr: (str: string) => {
      help += str;
    },
  });
  command.outputHelp();
  return help;
}

describe("catalog command tree", () => {
  it("registers nested catalog commands", () => {
    const program = createProgram();
    const tiktok = program.commands.find((command) => command.name() === "tiktok");
    const users = tiktok?.commands.find((command) => command.name() === "users");
    const audience = users?.commands.find((command) => command.name() === "audience");

    expect(tiktok).toBeDefined();
    expect(users).toBeDefined();
    expect(audience?.description()).toBe("User's Audience Demographics");
  });

  it("registers pluralized resource commands", () => {
    const program = createProgram();
    const instagram = program.commands.find((command) => command.name() === "instagram");
    const profiles = instagram?.commands.find((command) => command.name() === "profiles");
    const get = profiles?.commands.find((command) => command.name() === "get");
    const facebook = program.commands.find((command) => command.name() === "facebook");
    const ads = facebook?.commands.find((command) => command.name() === "ads");
    const companies = ads?.commands.find((command) => command.name() === "companies");
    const companyGet = companies?.commands.find((command) => command.name() === "get");

    expect(profiles).toBeDefined();
    expect(get?.description()).toBe("Profile");
    expect(companies).toBeDefined();
    expect(companyGet?.description()).toBe("Company Ads");
  });

  it("merges options for multi-variant commands", () => {
    const program = createProgram();
    const tiktok = program.commands.find((command) => command.name() === "tiktok");
    const videos = tiktok?.commands.find((command) => command.name() === "videos");
    const search = videos?.commands.find((command) => command.name() === "search");
    const optionNames = search?.options.map((option) => option.long);

    expect(search?.description()).toBe("Search");
    expect(optionNames).toContain("--hashtag");
    expect(optionNames).toContain("--query");
    expect(optionNames).toContain("--top");
  });

  it("uses SCRAPESOCIAL_CLI_COMMAND in generated catalog examples", () => {
    const previous = process.env.SCRAPESOCIAL_CLI_COMMAND;
    process.env.SCRAPESOCIAL_CLI_COMMAND = "my-wrapper scrapesocial";

    try {
      const program = createProgram();
      const tiktok = program.commands.find((command) => command.name() === "tiktok");
      const users = tiktok?.commands.find((command) => command.name() === "users");
      const audience = users?.commands.find((command) => command.name() === "audience");

      let help = "";
      audience?.configureOutput({
        writeOut: (str) => {
          help += str;
        },
        writeErr: (str) => {
          help += str;
        },
      });
      audience?.outputHelp();

      expect(help).toContain(
        "\nExamples:\n  my-wrapper scrapesocial tiktok users audience --user-handle <handle>\n"
      );
      expect(help).not.toContain(
        "\nExamples:\n  scrapesocial tiktok users audience --user-handle <handle>\n"
      );
    } finally {
      if (previous === undefined) {
        delete process.env.SCRAPESOCIAL_CLI_COMMAND;
      } else {
        process.env.SCRAPESOCIAL_CLI_COMMAND = previous;
      }
    }
  });

  it("includes AI fallback flag for TikTok video transcripts", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ transcript: "ok" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      })
    );
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);

    const program = createProgram();

    await program.parseAsync([
      "node",
      "scrapesocial",
      "--api-key",
      "test-key",
      "tiktok",
      "videos",
      "transcript",
      "--video-url",
      "https://www.tiktok.com/@creator/video/123",
      "--language",
      "en",
      "--use-ai-as-fallback",
    ]);

    const transcript = program.commands
      .find((command) => command.name() === "tiktok")
      ?.commands.find((command) => command.name() === "videos")
      ?.commands.find((command) => command.name() === "transcript");
    const optionNames = transcript?.options.map((option) => option.long);

    expect(optionNames).toContain("--use-ai-as-fallback");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      "https://api.scrapecreators.com/v1/tiktok/video/transcript?url=https%3A%2F%2Fwww.tiktok.com%2F%40creator%2Fvideo%2F123&language=en&use_ai_as_fallback=true"
    );
  });

  it("hides commands and flags above the configured credit limit from help", () => {
    const previousLimit = process.env.CREDIT_LIMIT;
    process.env.CREDIT_LIMIT = "1";

    try {
      const program = createProgram();
      const tiktok = program.commands.find((command) => command.name() === "tiktok");
      const users = tiktok?.commands.find((command) => command.name() === "users");
      const videos = tiktok?.commands.find((command) => command.name() === "videos");
      const transcript = videos?.commands.find(
        (command) => command.name() === "transcript"
      );
      const google = program.commands.find((command) => command.name() === "google");
      const ads = google?.commands.find((command) => command.name() === "ads");
      const advertisers = ads?.commands.find(
        (command) => command.name() === "advertisers"
      );
      const advertiserGet = advertisers?.commands.find(
        (command) => command.name() === "get"
      );

      const rootHelp = captureHelp(program);
      const usersHelp = users ? captureHelp(users) : "";
      const transcriptHelp = transcript ? captureHelp(transcript) : "";
      const advertiserHelp = advertiserGet ? captureHelp(advertiserGet) : "";

      expect(rootHelp).not.toContain("tiktok users audience --user-handle shakira");
      expect(usersHelp).not.toContain("audience");
      expect(transcriptHelp).not.toContain("--use-ai-as-fallback");
      expect(advertiserHelp).not.toContain("--get-ad-details");
    } finally {
      if (previousLimit === undefined) {
        delete process.env.CREDIT_LIMIT;
      } else {
        process.env.CREDIT_LIMIT = previousLimit;
      }
    }
  });

  it("blocks requests above the configured credit limit", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const program = createProgram();

    await expect(
      program.parseAsync([
        "node",
        "scrapesocial",
        "--api-key",
        "test-key",
        "--credit-limit",
        "1",
        "tiktok",
        "users",
        "audience",
        "--user-handle",
        "shakira",
      ])
    ).rejects.toThrow(/Request blocked by credit limit/);

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("supports nested get commands under a collection command", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "content-type": "application/json" },
      })
    );
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);

    const program = createProgram();

    await program.parseAsync([
      "node",
      "scrapesocial",
      "--api-key",
      "test-key",
      "instagram",
      "posts",
      "get",
      "--url",
      "https://www.instagram.com/p/abc123/",
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      "https://api.scrapecreators.com/v1/instagram/post?url=https%3A%2F%2Fwww.instagram.com%2Fp%2Fabc123%2F"
    );
  });

  it("exposes x post commands while keeping twitter endpoints", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "content-type": "application/json" },
      })
    );
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);

    const program = createProgram();
    const x = program.commands.find((command) => command.name() === "x");
    const posts = x?.commands.find((command) => command.name() === "posts");
    const get = posts?.commands.find((command) => command.name() === "get");
    const twitter = program.commands.find((command) => command.name() === "twitter");

    expect(x).toBeDefined();
    expect(posts?.description()).toBe("User Posts");
    expect(get?.description()).toBe("Post Details");
    expect(twitter).toBeUndefined();

    await program.parseAsync([
      "node",
      "scrapesocial",
      "--api-key",
      "test-key",
      "x",
      "posts",
      "--handle",
      "nasa",
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      "https://api.scrapecreators.com/v1/twitter/user-tweets?handle=nasa"
    );
  });
});
