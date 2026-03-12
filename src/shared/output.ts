export type CliOutputFormat = "json" | "jsonl";

export type OutputWriter = {
  stdout?: NodeJS.WritableStream;
};

export function writeOutput(
  opts: { format: CliOutputFormat; pretty: boolean },
  value: unknown,
  writer: OutputWriter = {}
): void {
  const stdout = writer.stdout ?? process.stdout;
  if (opts.format === "json") {
    const json = JSON.stringify(value, null, opts.pretty ? 2 : undefined);
    stdout.write(json + "\n");
    return;
  }

  writeJsonl(value, stdout);
}

function writeJsonl(value: unknown, stdout: NodeJS.WritableStream): void {
  if (Array.isArray(value)) {
    for (const item of value) stdout.write(JSON.stringify(item) + "\n");
    return;
  }

  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const mainArrayKey = pickMainArrayKey(obj);
    if (mainArrayKey) {
      const items = obj[mainArrayKey] as unknown[];
      const meta = pickJsonlMeta(obj, mainArrayKey);
      if (Object.keys(meta).length > 0) {
        stdout.write(JSON.stringify(meta) + "\n");
      }
      const itemType = singularize(mainArrayKey);
      for (const item of items) {
        stdout.write(JSON.stringify(addJsonlType(item, itemType)) + "\n");
      }
      return;
    }
  }

  stdout.write(JSON.stringify(value) + "\n");
}

function pickMainArrayKey(obj: Record<string, unknown>): string | undefined {
  for (const key of [
    "tweets",
    "users",
    "posts",
    "pins",
    "boards",
    "videos",
    "comments",
    "ads",
    "results",
    "data",
  ]) {
    if (Array.isArray(obj[key])) return key;
  }
  // If the response has exactly one array-valued key, treat that as the main stream.
  const arrayKeys = Object.keys(obj).filter((k) => Array.isArray(obj[k]));
  if (arrayKeys.length === 1) return arrayKeys[0];
  return undefined;
}

function pickJsonlMeta(
  obj: Record<string, unknown>,
  mainArrayKey: string
): Record<string, unknown> {
  const meta: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (key === mainArrayKey) continue;
    meta[key] = value;
  }
  return meta;
}

function isScalar(value: unknown): value is string | number | boolean | null {
  return (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  );
}

function isSmallScalarObject(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj);
  if (keys.length === 0 || keys.length > 12) return false;
  return keys.every((k) => isScalar(obj[k]));
}

function addJsonlType(item: unknown, itemType: string): unknown {
  if (!item || typeof item !== "object" || Array.isArray(item)) return item;
  const obj = item as Record<string, unknown>;
  if (typeof obj.__type === "string") return obj;
  return { __type: itemType, ...obj };
}

function singularize(value: string): string {
  if (value.endsWith("ies")) return `${value.slice(0, -3)}y`;
  if (value.endsWith("s") && !value.endsWith("ss")) return value.slice(0, -1);
  return value;
}
