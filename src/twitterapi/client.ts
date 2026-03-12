import type { CliContext } from "../shared/context";

export type QueryValue =
  | string
  | number
  | boolean
  | undefined
  | null
  | (string | number | boolean)[];

export async function twitterApiGet(
  ctx: CliContext,
  path: string,
  query: Record<string, QueryValue>
): Promise<unknown> {
  const url = new URL(path, ctx.apiOrigin);
  for (const [key, value] of Object.entries(query)) {
    appendQueryValue(url, key, value);
  }

  const headers: Record<string, string> = {
    accept: "application/json",
    ...ctx.headers,
  };

  const hasApiKeyHeader = Object.keys(headers).some(
    (k) => k.toLowerCase() === "x-api-key" || k.toLowerCase() === "x-api_key"
  );
  if (!hasApiKeyHeader && ctx.apiKey) {
    headers["x-api-key"] = ctx.apiKey;
  }

  const res = await fetch(url.toString(), { method: "GET", headers });
  const contentType = res.headers.get("content-type") ?? "";
  const isJson = contentType.toLowerCase().includes("application/json");
  const bodyText = await res.text();

  const body = isJson && bodyText.trim().length > 0 ? safeJsonParse(bodyText) : bodyText;

  if (!res.ok) {
    const details =
      body && typeof body === "object"
        ? safeJsonStringify(body)
        : String(bodyText || res.statusText);
    throw new Error(
      `HTTP ${res.status} ${res.statusText} for ${url.pathname}: ${details}`
    );
  }

  return body;
}

function appendQueryValue(url: URL, key: string, value: QueryValue): void {
  if (value === undefined || value === null) return;
  if (Array.isArray(value)) {
    const items = value
      .map((v) => normalizeScalar(v))
      .filter((v): v is string => v !== undefined);
    if (items.length === 0) return;
    url.searchParams.set(key, items.join(","));
    return;
  }
  const normalized = normalizeScalar(value);
  if (normalized === undefined) return;
  url.searchParams.set(key, normalized);
}

function normalizeScalar(value: string | number | boolean): string | undefined {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return undefined;
    return String(value);
  }
  if (typeof value === "boolean") {
    return value ? "true" : "false";
  }
  return undefined;
}

function safeJsonParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function safeJsonStringify(value: unknown): string {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

