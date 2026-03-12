import { Command, Option } from "commander";
import { COMMAND_VARIANTS, type CommandOptionCatalogEntry } from "./catalog";
import { getCliCommandForCommandHelp } from "./cli_command";
import { getContext } from "./context";
import {
  getConfiguredCreditLimit,
  getRequestCreditCost,
  isOptionWithinCreditLimit,
  isVariantWithinCreditLimit,
} from "./credits";
import { logDebug } from "./debug";
import { writeOutput } from "./output";
import { scrapeCreatorsGet } from "../scrapecreators/client";

type Variant = (typeof COMMAND_VARIANTS)[number];

type CommandNode = {
  name: string;
  children: Map<string, CommandNode>;
  variants: Variant[];
};

export function addCatalogCommands(program: Command): void {
  const tree = buildCommandTree();
  for (const child of tree.children.values()) {
    attachNode(program, child);
  }
}

function buildCommandTree(): CommandNode {
  const root: CommandNode = { name: "", children: new Map(), variants: [] };

  for (const variant of COMMAND_VARIANTS) {
    let current = root;
    for (const segment of variant.commandPath) {
      const existing = current.children.get(segment);
      if (existing) {
        current = existing;
        continue;
      }

      const created: CommandNode = { name: segment, children: new Map(), variants: [] };
      current.children.set(segment, created);
      current = created;
    }
    current.variants = [...current.variants, variant];
  }

  return root;
}

function attachNode(parent: Command, node: CommandNode): void {
  const command = parent.command(node.name);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (command as any).__scrapesocial_variants = node.variants;
  command.configureHelp({
    visibleCommands: (cmd) => {
      const creditLimit = getConfiguredCreditLimit(cmd);
      return [...cmd.commands].filter((child) => isHelpCommandVisible(child, creditLimit));
    },
    visibleOptions: (cmd) => filterVisibleOptions(cmd),
  });
  const variant = node.variants[0];

  command.description(
    node.variants.length > 1
      ? titleCase(node.name)
      : variant?.title ?? `${titleCase(node.name)} commands`
  );

  const isMultiVariant = node.variants.length > 1;
  const hasChildren = node.children.size > 0;
  const mergedOptions = mergeOptions(node.variants);
  for (const optionDef of mergedOptions) {
    command.addOption(
      createOption(optionDef, !isMultiVariant && !hasChildren && optionDef.required)
    );
  }

  if (node.variants.length > 0) {
    command.addHelpText("after", () =>
      buildExamplesHelp(
        node.variants,
        getCliCommandForCommandHelp(command),
        getConfiguredCreditLimit(command)
      )
    );
    command.action(async (opts, thisCommand) => {
      const activeVariant = selectVariant(node.variants, opts);
      const ctx = getContext(thisCommand);
      const requestCreditCost = getRequestCreditCost(activeVariant, opts);
      if (ctx.creditLimit !== undefined && requestCreditCost > ctx.creditLimit) {
        throw new Error(
          `Request blocked by credit limit. "${activeVariant.id}" costs ${requestCreditCost} credits, which exceeds the configured limit of ${ctx.creditLimit}.`
        );
      }
      const query = buildQuery(activeVariant, opts);

      logDebug(ctx, {
        command: activeVariant.commandPath.join(" "),
        path: activeVariant.endpoint,
        query,
      });

      const result = await scrapeCreatorsGet(ctx, activeVariant.endpoint, query);
      writeOutput(ctx, result);
    });
  } else {
    command.action(() => {
      command.outputHelp();
    });
  }

  for (const child of node.children.values()) {
    attachNode(command, child);
  }
}

function mergeOptions(variants: readonly Variant[]): CommandOptionCatalogEntry[] {
  const merged = new Map<string, CommandOptionCatalogEntry>();

  for (const variant of variants) {
    for (const option of variant.options) {
      if (!merged.has(option.name)) {
        merged.set(option.name, option);
      }
    }
  }

  return [...merged.values()];
}

function createOption(
  optionDef: CommandOptionCatalogEntry,
  required: boolean
): Option {
  const flags = optionDef.takesValue
    ? `--${optionDef.name} <${optionDef.placeholder ?? "value"}>`
    : `--${optionDef.name}`;
  const description = optionDef.description ?? `Set ${optionDef.name}`;
  const option = new Option(flags, description);
  if (required) option.makeOptionMandatory(true);
  return option;
}

function buildExamplesHelp(
  variants: readonly Variant[],
  cliCommand: string,
  creditLimit: number | undefined
): string {
  const lines = variants
    .filter((variant) => isVariantWithinCreditLimit(variant, creditLimit))
    .map((variant) => formatVariantExample(variant, cliCommand, creditLimit))
    .filter((line): line is string => Boolean(line))
    .map((line) => `  ${line}`);
  if (lines.length === 0) return "";
  return `\nExamples:\n${lines.join("\n")}\n`;
}

function selectVariant(variants: readonly Variant[], opts: Record<string, unknown>): Variant {
  const matches = variants.filter((variant) =>
    variant.options
      .filter((option) => option.required)
      .every((option) => isPresent(getOptionValue(opts, option.name)))
  );

  if (matches.length === 0) {
    const variantsHelp = variants
      .map((variant) => formatVariantExample(variant))
      .join("\n");
    throw new Error(`Arguments did not match any command variant.\n${variantsHelp}`);
  }

  const bestScore = Math.max(
    ...matches.map(
      (variant) => variant.options.filter((option) => option.required).length
    )
  );
  const bestMatches = matches.filter(
    (variant) => variant.options.filter((option) => option.required).length === bestScore
  );

  if (bestMatches.length > 1) {
    const variantsHelp = bestMatches
      .map((variant) => formatVariantExample(variant))
      .join("\n");
    throw new Error(`Arguments are ambiguous. Use one of:\n${variantsHelp}`);
  }

  return bestMatches[0];
}

function buildQuery(
  variant: Variant,
  opts: Record<string, unknown>
): Record<string, string | boolean> {
  const query: Record<string, string | boolean> = {};

  for (const option of variant.options) {
    if (!option.queryName) continue;
    const value = getOptionValue(opts, option.name);
    if (!isPresent(value)) continue;
    query[option.queryName] = option.takesValue ? String(value) : true;
  }

  return query;
}

function getOptionValue(opts: Record<string, unknown>, name: string): unknown {
  return opts[toCamelCase(name)];
}

function isPresent(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  return value !== undefined && value !== null && value !== false;
}

function toCamelCase(value: string): string {
  return value.replace(/-([a-z])/g, (_, char: string) => char.toUpperCase());
}

function titleCase(value: string): string {
  return value
    .split(/[-_]/)
    .filter(Boolean)
    .map((segment) => segment[0].toUpperCase() + segment.slice(1))
    .join(" ");
}

function formatVariantExample(
  variant: Variant,
  cliCommand = "scrapesocial",
  creditLimit?: number
): string | undefined {
  if (!isVariantWithinCreditLimit(variant, creditLimit)) return undefined;

  let example = variant.example.replace(/^scrapesocial\b/, cliCommand);
  for (const option of variant.options) {
    if (isOptionWithinCreditLimit(variant, option, creditLimit)) continue;
    if (option.required) return undefined;

    const escapedName = escapeRegExp(option.name);
    const optionalSegment = new RegExp(
      `\\s*\\[--${escapedName}(?:\\s+<[^\\]]+>)?\\]`,
      "g"
    );
    example = example.replace(optionalSegment, "");
  }

  return example.replace(/\s+/g, " ").trim();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function filterVisibleOptions(command: Command): Option[] {
  const isFullHelp = process.argv.includes("--help-full");
  const options = isFullHelp
    ? [...command.options].filter((option) => option.attributeName() !== "helpFull")
    : [...command.options].filter((option) => !option.hidden);
  const creditLimit = getConfiguredCreditLimit(command);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const variants = ((command as any).__scrapesocial_variants ?? []) as readonly Variant[];
  if (variants.length === 0) return options;

  const visibleVariants = variants.filter((variant) =>
    isVariantWithinCreditLimit(variant, creditLimit)
  );
  const visibleOptionNames = new Set<string>();
  for (const variant of visibleVariants) {
    for (const option of variant.options) {
      if (isOptionWithinCreditLimit(variant, option, creditLimit)) {
        visibleOptionNames.add(toCamelCase(option.name));
      }
    }
  }

  return options.filter(
    (option) =>
      option.attributeName() === "help" ||
      visibleOptionNames.has(option.attributeName())
  );
}

function isHelpCommandVisible(
  command: Command,
  creditLimit: number | undefined
): boolean {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const variants = ((command as any).__scrapesocial_variants ?? []) as readonly Variant[];
  if (variants.some((variant) => isVariantWithinCreditLimit(variant, creditLimit))) {
    return true;
  }

  return command.commands.some((child) => isHelpCommandVisible(child, creditLimit));
}
