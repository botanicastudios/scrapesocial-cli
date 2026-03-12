import path from "node:path";
import type { Command } from "commander";

export type CliCommandDetectionSource = "env" | "npx" | "argv" | "default";

export type CliCommandDetection = {
  command: string;
  source: CliCommandDetectionSource;
};

export function getCliCommandOverride(
  env: NodeJS.ProcessEnv = process.env
): string | undefined {
  const raw = env.SCRAPESOCIAL_CLI_COMMAND;
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  return trimmed.length > 0 ? trimmed : undefined;
}

function isLikelyNpxInvocation(
  argv: string[],
  env: NodeJS.ProcessEnv = process.env
): boolean {
  const scriptPath = argv[1] ?? "";
  if (scriptPath.includes(`${path.sep}_npx${path.sep}`)) return true;
  if (scriptPath.includes("\\_npx\\")) return true;

  const npmExecPath = env.npm_execpath ?? "";
  if (npmExecPath.toLowerCase().includes("npx")) return true;

  const npmConfigArgv = env.npm_config_argv;
  if (
    typeof npmConfigArgv === "string" &&
    npmConfigArgv.trim().startsWith("{")
  ) {
    try {
      const parsed = JSON.parse(npmConfigArgv) as { original?: unknown };
      const original = parsed?.original;
      if (Array.isArray(original)) {
        const first = String(original[0] ?? "").toLowerCase();
        if (first === "npx" || first === "exec") return true;
      }
    } catch {
      // ignore
    }
  }

  return false;
}

export function detectCliCommandForHelp(
  argv: string[] = process.argv,
  env: NodeJS.ProcessEnv = process.env
): CliCommandDetection {
  const override = getCliCommandOverride(env);
  if (override) return { command: override, source: "env" };

  if (isLikelyNpxInvocation(argv, env)) {
    return { command: "npx scrapesocial-cli", source: "npx" };
  }

  const invokedAs = argv[1] ? path.basename(argv[1]) : "";
  if (invokedAs === "scrapesocial" || invokedAs === "scrapesocial-cli") {
    return { command: invokedAs, source: "argv" };
  }

  return { command: "scrapesocial", source: "default" };
}

export function getCliCommandForHelp(
  argv: string[] = process.argv,
  env: NodeJS.ProcessEnv = process.env
): string {
  return detectCliCommandForHelp(argv, env).command;
}

function getRootCommand(command: Command): Command {
  let current: Command = command;
  while (current.parent) current = current.parent;
  return current;
}

export function getCliCommandForCommandHelp(
  command: Command,
  env: NodeJS.ProcessEnv = process.env
): string {
  return getCliCommandOverride(env) ?? getRootCommand(command).name();
}
