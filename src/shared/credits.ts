import type { Command } from "commander";
import type {
  CommandOptionCatalogEntry,
  CommandVariantCatalogEntry,
} from "./catalog";

const DEFAULT_CREDIT_COST = 1;

function getRootProgram(command: Command): Command {
  let current: Command = command;
  while (current.parent) current = current.parent;
  return current;
}

function normalizeCreditCost(value: number | null | undefined): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

export function parseCreditLimit(
  value: unknown,
  source = "--credit-limit/CREDIT_LIMIT"
): number | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "string" && value.trim().length === 0) return undefined;

  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) {
    throw new Error(
      `Invalid ${source}: ${JSON.stringify(
        value
      )}. Expected a non-negative number.`
    );
  }

  return parsed;
}

export function getCreditLimitOverride(
  argv: string[] = process.argv
): string | undefined {
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--credit-limit") {
      return argv[index + 1];
    }
    if (arg.startsWith("--credit-limit=")) {
      return arg.slice("--credit-limit=".length);
    }
  }

  return undefined;
}

export function getConfiguredCreditLimit(
  command?: Command,
  argv: string[] = process.argv,
  env: NodeJS.ProcessEnv = process.env
): number | undefined {
  if (command) {
    const root = getRootProgram(command);
    const opts = root.opts?.() as { creditLimit?: unknown } | undefined;
    const parsed = parseCreditLimit(opts?.creditLimit);
    if (parsed !== undefined) return parsed;
  }

  const override = getCreditLimitOverride(argv);
  if (override !== undefined) {
    return parseCreditLimit(override, "--credit-limit");
  }

  return parseCreditLimit(env.CREDIT_LIMIT, "CREDIT_LIMIT");
}

export function getVariantCreditCost(
  variant: CommandVariantCatalogEntry
): number {
  return normalizeCreditCost(variant.creditCost) ?? DEFAULT_CREDIT_COST;
}

export function getOptionCreditCost(
  variant: CommandVariantCatalogEntry,
  option: CommandOptionCatalogEntry
): number {
  return Math.max(
    getVariantCreditCost(variant),
    normalizeCreditCost(option.creditCost) ?? 0
  );
}

export function isVariantWithinCreditLimit(
  variant: CommandVariantCatalogEntry,
  creditLimit: number | undefined
): boolean {
  return creditLimit === undefined || getVariantCreditCost(variant) <= creditLimit;
}

export function isOptionWithinCreditLimit(
  variant: CommandVariantCatalogEntry,
  option: CommandOptionCatalogEntry,
  creditLimit: number | undefined
): boolean {
  return creditLimit === undefined || getOptionCreditCost(variant, option) <= creditLimit;
}

export function getRequestCreditCost(
  variant: CommandVariantCatalogEntry,
  opts: Record<string, unknown>
): number {
  let creditCost = getVariantCreditCost(variant);

  for (const option of variant.options) {
    const optionCost = normalizeCreditCost(option.creditCost);
    if (optionCost === undefined) continue;

    const value = opts[toCamelCase(option.name)];
    if (!isPresent(value)) continue;
    creditCost = Math.max(creditCost, optionCost);
  }

  return creditCost;
}

function isPresent(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  return value !== undefined && value !== null && value !== false;
}

function toCamelCase(value: string): string {
  return value.replace(/-([a-z])/g, (_, char: string) => char.toUpperCase());
}
