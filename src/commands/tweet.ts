import { Command, Option } from "commander";
import { getCliCommandForCommandHelp } from "../shared/cli_command";
import { getContext } from "../shared/context";
import { compactObjectArrayKey, compactTweet, compactUser } from "../shared/compact";
import { logDebug } from "../shared/debug";
import { writeOutput } from "../shared/output";
import { twitterApiGet } from "../twitterapi/client";

export function addTweetCommands(program: Command): void {
  program
    .command("get-tweets")
    .description("Get tweet details by tweet_id or tweet_ids (comma-separated)")
    .option("--tweet-id <id>", "Tweet ID")
    .option("--tweet-ids <csv>", "Comma-separated tweet IDs")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-tweets --tweet-id 1854009587165833282
  ${cli} get-tweets --tweet-ids 1854009587165833282,1854009587165833283
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = pickOneOf(
        { tweet_id: opts.tweetId, tweet_ids: opts.tweetIds },
        ["tweet_id", "tweet_ids"],
        "Provide exactly one of --tweet-id or --tweet-ids."
      );
      logDebug(ctx, { command: "get-tweets", path: "/twitter/tweets", query });
      const result = await twitterApiGet(ctx, "/twitter/tweets", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactTweet)
          : compactObjectArrayKey(result, "tweets", compactTweet);
      writeOutput(ctx, output);
    });

  program
    .command("get-tweet-replies")
    .description("Get replies for a tweet")
    .requiredOption("--tweet-id <id>", "Tweet ID")
    .option("--since-time <iso8601>", "Only include replies after this time (ISO 8601)")
    .option("--until-time <iso8601>", "Only include replies before this time (ISO 8601)")
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-tweet-replies --tweet-id 1854009587165833282
  ${cli} get-tweet-replies --tweet-id 1854009587165833282 --cursor <cursor>
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = {
        tweetId: opts.tweetId,
        sinceTime: opts.sinceTime,
        untilTime: opts.untilTime,
        cursor: opts.cursor,
      };
      logDebug(ctx, { command: "get-tweet-replies", path: "/twitter/tweet/replies", query });
      const result = await twitterApiGet(ctx, "/twitter/tweet/replies", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactTweet)
          : compactObjectArrayKey(result, "tweets", compactTweet);
      writeOutput(ctx, output);
    });

  program
    .command("get-tweet-replies-v2")
    .description("Get replies for a tweet (v2)")
    .requiredOption("--tweet-id <id>", "Tweet ID")
    .option("--since-time <iso8601>", "Only include replies after this time (ISO 8601)")
    .option("--until-time <iso8601>", "Only include replies before this time (ISO 8601)")
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-tweet-replies-v2 --tweet-id 1854009587165833282
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = {
        tweetId: opts.tweetId,
        sinceTime: opts.sinceTime,
        untilTime: opts.untilTime,
        cursor: opts.cursor,
      };
      logDebug(ctx, {
        command: "get-tweet-replies-v2",
        path: "/twitter/tweet/replies/v2",
        query,
      });
      const result = await twitterApiGet(ctx, "/twitter/tweet/replies/v2", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactTweet)
          : compactObjectArrayKey(result, "tweets", compactTweet);
      writeOutput(ctx, output);
    });

  program
    .command("get-tweet-quotes")
    .description("Get quote tweets for a tweet")
    .requiredOption("--tweet-id <id>", "Tweet ID")
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-tweet-quotes --tweet-id 1854009587165833282
  ${cli} get-tweet-quotes --tweet-id 1854009587165833282 --cursor <cursor>
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = { tweetId: opts.tweetId, cursor: opts.cursor };
      logDebug(ctx, { command: "get-tweet-quotes", path: "/twitter/tweet/quotes", query });
      const result = await twitterApiGet(ctx, "/twitter/tweet/quotes", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactTweet)
          : compactObjectArrayKey(result, "tweets", compactTweet);
      writeOutput(ctx, output);
    });

  program
    .command("get-tweet-retweeters")
    .description("Get retweeters for a tweet")
    .requiredOption("--tweet-id <id>", "Tweet ID")
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-tweet-retweeters --tweet-id 1854009587165833282
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = { tweetId: opts.tweetId, cursor: opts.cursor };
      logDebug(ctx, {
        command: "get-tweet-retweeters",
        path: "/twitter/tweet/retweeters",
        query,
      });
      const result = await twitterApiGet(ctx, "/twitter/tweet/retweeters", query);
      const output = ctx.full
        ? result
        : Array.isArray(result)
          ? result.map(compactUser)
          : compactObjectArrayKey(result, "users", compactUser);
      writeOutput(ctx, output);
    });

  program
    .command("get-tweet-thread-context")
    .description("Get thread context (ancestors/descendants) for a tweet")
    .requiredOption("--tweet-id <id>", "Tweet ID")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-tweet-thread-context --tweet-id 1854009587165833282
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = { tweetId: opts.tweetId };
      logDebug(ctx, {
        command: "get-tweet-thread-context",
        path: "/twitter/tweet/thread_context",
        query,
      });
      const result = await twitterApiGet(ctx, "/twitter/tweet/thread_context", query);
      if (ctx.full) {
        writeOutput(ctx, result);
        return;
      }
      // Common shapes: { ancestors: [...], descendants: [...] }
      let output: unknown = result;
      output = compactObjectArrayKey(output, "ancestors", compactTweet);
      output = compactObjectArrayKey(output, "descendants", compactTweet);
      writeOutput(ctx, output);
    });

  program
    .command("get-tweet-article")
    .description("Get article content linked to a tweet (if available)")
    .requiredOption("--tweet-id <id>", "Tweet ID")
    .addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      return `
Examples:
  ${cli} get-tweet-article --tweet-id 1854009587165833282
`;
    })
    .action(async (opts, command) => {
      const ctx = getContext(command);
      const query = { tweet_id: opts.tweetId };
      logDebug(ctx, { command: "get-tweet-article", path: "/twitter/tweet/article", query });
      const result = await twitterApiGet(ctx, "/twitter/tweet/article", query);
      writeOutput(ctx, result);
    });

  const searchTweetsCmd = program
    .command("search-tweets")
    .description("Search tweets (supports advanced operators: from:, since:, filter:, etc.)")
    .option("--query <text>", "Search query (required unless using --help-full)")
    .option("--cursor <cursor>", "Pagination cursor (from previous response)")
    .addOption(new Option("--help-full", "Display full help with all operators").hideHelp());

  // Intercept --help-full before option validation
  searchTweetsCmd.hook("preAction", (thisCommand) => {
    if (process.argv.includes("--help-full")) {
      thisCommand.outputHelp();
      process.exit(0);
    }
  });

  searchTweetsCmd.addHelpText("after", ({ command }) => {
      const cli = getCliCommandForCommandHelp(command);
      const isFullHelp = process.argv.includes("--help-full");

      const basicExamples = `
Examples:
  # Search by user
  ${cli} search-tweets --query "from:nasa"

  # Search by date range
  ${cli} search-tweets --query "from:elonmusk since:2025-01-01 until:2025-02-01"

  # Popular tweets with media
  ${cli} search-tweets --query "AI filter:images min_faves:1000"

  # Exclude retweets
  ${cli} search-tweets --query "from:nasa -filter:retweets"

  # Combine terms
  ${cli} search-tweets --query "(puppy OR kitten) filter:images min_faves:100"

Run with --help-full for complete operator reference.
`;

      const fullExamples = `
Examples:
  # Search by user
  ${cli} search-tweets --query "from:nasa"

  # Search by date range
  ${cli} search-tweets --query "from:elonmusk since:2025-01-01 until:2025-02-01"

  # Popular tweets with media
  ${cli} search-tweets --query "AI filter:images min_faves:1000"

  # Exclude retweets
  ${cli} search-tweets --query "from:nasa -filter:retweets"

  # Combine terms with OR
  ${cli} search-tweets --query "(puppy OR kitten) filter:images min_faves:100"

Advanced Search Operators:
  Reference: https://github.com/igorbrigadir/twitter-advanced-search

  CONTENT
    keyword             Contains keyword (AND is implicit between words)
    "exact phrase"      Exact phrase match
    word1 OR word2      Either term matches
    -word               Exclude term
    #hashtag            Search hashtag
    $AAPL               Search cashtag (stock symbol)
    url:example.com     Contains URL from domain

  USERS
    from:user           Tweets from @user
    to:user             Replies to @user
    @user               Mentions @user
    filter:verified     From verified accounts
    filter:follows      From accounts you follow
    list:user/slug      From members of a public list

  TIME
    since:2025-01-01              On or after date (UTC)
    until:2025-01-31              Before date (UTC)
    since:2025-01-01_14:30:00_UTC Full timestamp
    within_time:2d                Last 2 days (also: h, m, s)

  ENGAGEMENT
    min_retweets:100    Minimum retweets
    min_faves:500       Minimum likes
    min_replies:50      Minimum replies
    -min_faves:10000    Exclude highly-liked (max filter)

  MEDIA
    filter:media        Any media
    filter:images       Images only
    filter:videos       Videos only
    filter:links        Contains links
    filter:native_video Native Twitter video

  TWEET TYPES
    filter:replies          Only replies
    filter:nativeretweets   Only retweets
    -filter:retweets        Exclude retweets
    -filter:replies         Exclude replies
    filter:quote            Quote tweets
    filter:self_threads     Self-reply threads
    conversation_id:123     Tweets in thread

  GEO
    near:city           Geotagged near city
    within:10km         Radius from location
    geocode:lat,lon,r   Lat/lon with radius

  CARDS & SOURCE
    source:tweetdeck          From specific app
    card_name:animated_gif    Contains GIF
    card_name:poll2choice_text_only  2-choice poll

Complex Examples:
  # NASA tweets with images, excluding retweets, min 100 likes
  ${cli} search-tweets --query "from:nasa filter:images -filter:retweets min_faves:100"

  # Tech news from verified accounts in the last week
  ${cli} search-tweets --query "(AI OR \"machine learning\") filter:verified filter:links within_time:7d"

  # Conversation thread for a specific tweet
  ${cli} search-tweets --query "conversation_id:1234567890"

  # Replies to a user
  ${cli} search-tweets --query "to:elonmusk filter:replies since:2025-01-01"

  # Tweets near San Francisco with images
  ${cli} search-tweets --query "filter:images near:\"San Francisco\" within:25km"
`;

      return isFullHelp ? fullExamples : basicExamples;
    });

  searchTweetsCmd.action(async (opts, command) => {
    // Require --query unless showing help
    if (!opts.query) {
      console.error("error: required option '--query <text>' not specified\n");
      command.outputHelp();
      process.exit(1);
    }
    const ctx = getContext(command);
    const query = { query: opts.query, cursor: opts.cursor };
    logDebug(ctx, {
      command: "search-tweets",
      path: "/twitter/tweet/advanced_search",
      query,
    });
    const result = await twitterApiGet(ctx, "/twitter/tweet/advanced_search", query);
    const output = ctx.full
      ? result
      : Array.isArray(result)
        ? result.map(compactTweet)
        : compactObjectArrayKey(result, "tweets", compactTweet);
    writeOutput(ctx, output);
  });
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
