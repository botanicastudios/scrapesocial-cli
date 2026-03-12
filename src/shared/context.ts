import { Command } from "commander";
import { getConfiguredCreditLimit } from "./credits";
import { parseApiOrigin } from "./endpoint";
import { hasHeader, parseHeaders } from "./headers";

export type CliContext = {
  apiOrigin: string;
  apiKey?: string;
  skipAuth: boolean;
  full: boolean;
  headers: Record<string, string>;
  format: "json" | "jsonl";
  pretty: boolean;
  debug: boolean;
  creditLimit?: number;
};

function getRootProgram(command: Command): Command {
  let current: Command = command;
  while (current.parent) current = current.parent;
  return current;
}

export function getContext(command: Command): CliContext {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const existing = (command as any).__scrapesocial_ctx as CliContext | undefined;
  if (existing) return existing;
  const ctx = createContextFromProgram(command);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (command as any).__scrapesocial_ctx = ctx;
  return ctx;
}

export function createContextFromProgram(command: Command): CliContext {
  const root = getRootProgram(command);
  const opts = root.opts();

  const apiOrigin = parseApiOrigin(opts.apiEndpoint);
  const headers = parseHeaders(opts.header ?? []);
  const skipAuth = Boolean(opts.skipAuth);

  const apiKey =
    typeof opts.apiKey === "string" && opts.apiKey.trim().length > 0
      ? opts.apiKey.trim()
      : undefined;

  const hasApiKeyHeader =
    hasHeader(headers, "x-api-key") || hasHeader(headers, "x-api_key");

  if (!skipAuth && !apiKey && !hasApiKeyHeader) {
    throw new Error(
      "Missing API key. Set SCRAPECREATORS_API_KEY, pass --api-key, provide --header \"x-api-key: ...\", or set SKIP_AUTH=1 / pass --skip-auth."
    );
  }

  return {
    apiOrigin,
    apiKey,
    skipAuth,
    full: Boolean(opts.full),
    headers,
    format: opts.format,
    pretty: Boolean(opts.pretty),
    debug: Boolean(opts.debug),
    creditLimit: getConfiguredCreditLimit(root),
  };
}
