export function parseHeaders(headerLines: string[]): Record<string, string> {
  const headers: Record<string, string> = {};
  for (const line of headerLines) {
    const parsed = parseHeaderLine(line);
    if (!parsed) {
      throw new Error(
        `Invalid --header value: ${JSON.stringify(
          line
        )}. Expected format: "Key: Value".`
      );
    }
    headers[parsed.key] = parsed.value;
  }
  return headers;
}

function parseHeaderLine(
  line: string
): { key: string; value: string } | undefined {
  const idx = line.indexOf(":");
  if (idx <= 0) return undefined;
  const key = line.slice(0, idx).trim();
  const value = line.slice(idx + 1).trim();
  if (!key || !value) return undefined;
  return { key, value };
}

export function hasHeader(
  headers: Record<string, string>,
  headerName: string
): boolean {
  const needle = headerName.toLowerCase();
  return Object.keys(headers).some((k) => k.toLowerCase() === needle);
}

export function redactHeadersForDebug(
  headers: Record<string, string>
): Record<string, string> {
  const redacted: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    const lower = key.toLowerCase();
    if (lower === "authorization" || lower === "x-api-key" || lower === "x-api_key") {
      redacted[key] = "<redacted>";
    } else {
      redacted[key] = value;
    }
  }
  return redacted;
}

