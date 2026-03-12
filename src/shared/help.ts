import { Command } from "commander";

/**
 * Core commands shown in basic --help.
 * All others are shown only in --help-full.
 */
export const CORE_COMMANDS = new Set([
  "get-user-info",
  "get-user-last-tweets",
  "get-tweets",
  "get-tweet-replies",
  "search-tweets",
]);

/**
 * Options shown in basic --help at the root.
 */
export const CORE_GLOBAL_OPTIONS = new Set([
  "version",
  "format",
  "pretty",
  "help",
  "help-full",
]);

export function getHiddenCommandNames(program: Command): string[] {
  return program.commands
    .filter((cmd) => !CORE_COMMANDS.has(cmd.name()))
    .map((cmd) => cmd.name());
}

