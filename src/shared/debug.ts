import { redactHeadersForDebug } from "./headers";
import type { CliContext } from "./context";

export function logDebug(ctx: CliContext, info: Record<string, unknown>): void {
  if (!ctx.debug) return;
  // eslint-disable-next-line no-console
  console.error(
    JSON.stringify(
      {
        apiOrigin: ctx.apiOrigin,
        skipAuth: ctx.skipAuth,
        headers: redactHeadersForDebug(ctx.headers),
        ...info,
      },
      null,
      2
    )
  );
}

