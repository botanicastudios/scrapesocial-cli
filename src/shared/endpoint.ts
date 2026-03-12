const DEFAULT_API_ORIGIN = "https://api.scrapecreators.com";

export function parseApiOrigin(input: unknown): string {
  if (!input || typeof input !== "string") return DEFAULT_API_ORIGIN;
  const trimmed = input.trim();
  if (!trimmed) return DEFAULT_API_ORIGIN;

  if (/^https?:\/\//i.test(trimmed)) {
    const url = new URL(trimmed);
    return url.origin;
  }

  // host[:port]
  const match = /^(?<host>[^:/\s]+)(?::(?<port>\d+))?$/.exec(trimmed);
  if (!match?.groups?.host) {
    throw new Error(
      `Invalid --api-endpoint/API_ENDPOINT: ${JSON.stringify(
        trimmed
      )}. Expected "host[:port]" or "https://host[:port]".`
    );
  }
  const host = match.groups.host;
  const port = match.groups.port;
  return port ? `https://${host}:${port}` : `https://${host}`;
}
