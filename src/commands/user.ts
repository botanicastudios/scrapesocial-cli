import { Command } from "commander";
import { getCliCommandForCommandHelp } from "../shared/cli_command";
import { getContext } from "../shared/context";
import {
  compactObjectArrayKey,
  compactTweet,
  compactUser,
  compactUsersArray,
} from "../shared/compact";
import { logDebug } from "../shared/debug";
import { writeOutput } from "../shared/output";
import { twitterApiGet } from "../twitterapi/client";

export function addUserCommands(program: Command): void {
  program
    .command("get-user-info")
    .description(
      "Get a user object by username/userId, or batch fetch by userIds (comma-separated)"
    )
    .option("--user-name <username>", "Username (without @)")
    .option("--user-id <id>", "User ID")
    .option(
      "--user-ids <csv>",
      "Batch fetch user info by user IDs (comma-separated)"
    )
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-user-info --user-name nasa
  ${cli} get-user-info --user-id <user-id>
  ${cli} get-user-info --user-ids <id1>,<id2>
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = pickOneOf(
        { userName: opts.userName, userId: opts.userId, userIds: opts.userIds },
        ["userName", "userId", "userIds"],
        "Provide exactly one of --user-name, --user-id, or --user-ids."
      );
      logDebug(ctx, { command: "get-user-info", path: "/twitter/user/info", query });
      const result = await twitterApiGet(ctx, "/twitter/user/info", query);
      if (ctx.full) {
        writeOutput(ctx, result);
        return;
      }
      if (Array.isArray(result)) {
        writeOutput(ctx, compactUsersArray(result));
        return;
      }
      if (result && typeof result === "object" && !Array.isArray(result)) {
        const obj = result as Record<string, unknown>;
        if (Object.prototype.hasOwnProperty.call(obj, "user")) {
          writeOutput(ctx, { ...obj, user: compactUser(obj.user) });
          return;
        }
      }
      writeOutput(ctx, compactUser(result));
    });

  program
    .command("get-user-last-tweets")
    .description("Get a user's recent tweets")
    .option("--user-name <username>", "Username (without @)")
    .option("--user-id <id>", "User ID")
    .option("--include-replies", "Include replies")
    .option("--include-retweets", "Include retweets")
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-user-last-tweets --user-name nasa
  ${cli} get-user-last-tweets --user-name nasa --include-replies

  # Paginate (use next_cursor from previous response)
  ${cli} get-user-last-tweets --user-name nasa --cursor <cursor>
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const identity = pickOneOf(
        { userName: opts.userName, userId: opts.userId },
        ["userName", "userId"],
        "Provide exactly one of --user-name or --user-id."
      );
      const query = {
        ...identity,
        includeReplies: Boolean(opts.includeReplies) ? true : undefined,
        includeRetweets: Boolean(opts.includeRetweets) ? true : undefined,
        cursor: opts.cursor,
      };
      logDebug(ctx, {
        command: "get-user-last-tweets",
        path: "/twitter/user/last_tweets",
        query,
      });
      const result = await twitterApiGet(ctx, "/twitter/user/last_tweets", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactTweet)
          : compactObjectArrayKey(result, "tweets", compactTweet);
      writeOutput(ctx, output);
    });

  program
    .command("get-user-followers")
    .description("Get a user's followers")
    .option("--user-name <username>", "Username (without @)")
    .option("--user-id <id>", "User ID")
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .option("--page-size <n>", "Max results per page")
    .option("--filter-verified", "Only include verified users")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-user-followers --user-name nasa
  ${cli} get-user-followers --user-name nasa --page-size 100
  ${cli} get-user-followers --user-name nasa --filter-verified
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const identity = pickOneOf(
        { userName: opts.userName, userId: opts.userId },
        ["userName", "userId"],
        "Provide exactly one of --user-name or --user-id."
      );
      const query = {
        ...identity,
        cursor: opts.cursor,
        pageSize: parseOptionalInt(opts.pageSize),
        filterVerified: Boolean(opts.filterVerified) ? true : undefined,
      };
      logDebug(ctx, {
        command: "get-user-followers",
        path: "/twitter/user/followers",
        query,
      });
      const result = await twitterApiGet(ctx, "/twitter/user/followers", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactUser)
          : compactObjectArrayKey(result, "users", compactUser);
      writeOutput(ctx, output);
    });

  program
    .command("get-user-followings")
    .description("Get accounts a user is following")
    .option("--user-name <username>", "Username (without @)")
    .option("--user-id <id>", "User ID")
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .option("--page-size <n>", "Max results per page")
    .option("--filter-verified", "Only include verified users")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-user-followings --user-name nasa
  ${cli} get-user-followings --user-name nasa --page-size 100
  ${cli} get-user-followings --user-name nasa --filter-verified
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const identity = pickOneOf(
        { userName: opts.userName, userId: opts.userId },
        ["userName", "userId"],
        "Provide exactly one of --user-name or --user-id."
      );
      const query = {
        ...identity,
        cursor: opts.cursor,
        pageSize: parseOptionalInt(opts.pageSize),
        filterVerified: Boolean(opts.filterVerified) ? true : undefined,
      };
      logDebug(ctx, {
        command: "get-user-followings",
        path: "/twitter/user/followings",
        query,
      });
      const result = await twitterApiGet(ctx, "/twitter/user/followings", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactUser)
          : compactObjectArrayKey(result, "users", compactUser);
      writeOutput(ctx, output);
    });

  program
    .command("get-user-mentions")
    .description("Get tweets mentioning a user")
    .option("--user-name <username>", "Username (without @)")
    .option("--user-id <id>", "User ID")
    .option(
      "--since-time <iso8601>",
      "Only include tweets after this time (ISO 8601)"
    )
    .option(
      "--until-time <iso8601>",
      "Only include tweets before this time (ISO 8601)"
    )
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-user-mentions --user-name nasa
  ${cli} get-user-mentions --user-name nasa --since-time 2025-01-01T00:00:00Z
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const identity = pickOneOf(
        { userName: opts.userName, userId: opts.userId },
        ["userName", "userId"],
        "Provide exactly one of --user-name or --user-id."
      );
      const query = {
        ...identity,
        sinceTime: opts.sinceTime,
        untilTime: opts.untilTime,
        cursor: opts.cursor,
      };
      logDebug(ctx, {
        command: "get-user-mentions",
        path: "/twitter/user/mention",
        query,
      });
      const result = await twitterApiGet(ctx, "/twitter/user/mention", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactTweet)
          : compactObjectArrayKey(result, "tweets", compactTweet);
      writeOutput(ctx, output);
    });

  program
    .command("check-follow-relationship")
    .description("Check whether a user follows another user")
    .requiredOption("--source-user-name <username>", "Source username (without @)")
    .requiredOption("--target-user-name <username>", "Target username (without @)")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} check-follow-relationship --source-user-name nasa --target-user-name spacex
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = {
        source_user_name: opts.sourceUserName,
        target_user_name: opts.targetUserName,
      };
      logDebug(ctx, {
        command: "check-follow-relationship",
        path: "/twitter/user/check_follow_relationship",
        query,
      });
      const result = await twitterApiGet(
        ctx,
        "/twitter/user/check_follow_relationship",
        query
      );
      writeOutput(ctx, result);
    });

  program
    .command("search-users")
    .description("Search for users by keyword")
    .requiredOption("--query <text>", "Search keyword")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} search-users --query nasa
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = { query: opts.query };
      logDebug(ctx, { command: "search-users", path: "/twitter/user/search", query });
      const result = await twitterApiGet(ctx, "/twitter/user/search", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactUser)
          : compactObjectArrayKey(result, "users", compactUser);
      writeOutput(ctx, output);
    });

  program
    .command("get-user-verified-followers")
    .description("Get verified followers for a user (requires user ID)")
    .requiredOption("--user-id <id>", "User ID")
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .option("--page-size <n>", "Max results per page")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-user-info --user-name nasa
  ${cli} get-user-verified-followers --user-id <user-id>
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = {
        user_id: opts.userId,
        cursor: opts.cursor,
        pageSize: parseOptionalInt(opts.pageSize),
      };
      logDebug(ctx, {
        command: "get-user-verified-followers",
        path: "/twitter/user/verified_followers",
        query,
      });
      const result = await twitterApiGet(ctx, "/twitter/user/verified_followers", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactUser)
          : compactObjectArrayKey(result, "users", compactUser);
      writeOutput(ctx, output);
    });

  program
    .command("get-user-profile-about")
    .description("Get a user's profile 'about' details")
    .requiredOption("--user-name <username>", "Username (without @)")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-user-profile-about --user-name nasa
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = { userName: opts.userName };
      logDebug(ctx, {
        command: "get-user-profile-about",
        path: "/twitter/user/profile_about",
        query,
      });
      const result = await twitterApiGet(ctx, "/twitter/user/profile_about", query);
      if (ctx.full) {
        writeOutput(ctx, result);
        return;
      }
      // Some responses may include a `user` field; compact it if present.
      if (result && typeof result === "object" && !Array.isArray(result)) {
        const obj = result as Record<string, unknown>;
        if (Object.prototype.hasOwnProperty.call(obj, "user")) {
          writeOutput(ctx, { ...obj, user: compactUser(obj.user) });
          return;
        }
      }
      writeOutput(ctx, result);
    });
}

function parseOptionalInt(value: unknown): number | undefined {
  if (value === undefined || value === null) return undefined;
  const n = typeof value === "number" ? value : Number(String(value));
  if (!Number.isFinite(n)) return undefined;
  return Math.trunc(n);
}

function pickOneOf<T extends Record<string, unknown>>(
  input: T,
  keys: (keyof T)[],
  errorMessage: string
): Partial<T> {
  const present = keys.filter((k) => {
    const v = input[k];
    return typeof v === "string" ? v.trim().length > 0 : v !== undefined;
  });
  if (present.length !== 1) {
    throw new Error(errorMessage);
  }
  const key = present[0];
  return { [key]: input[key] } as Partial<T>;
}
