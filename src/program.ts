import { Command, Option } from "commander";
import type { CommandVariantCatalogEntry } from "./shared/catalog";
import { addCatalogCommands } from "./shared/catalog_runtime";
import { type CliContext, createContextFromProgram } from "./shared/context";
import {
  getConfiguredCreditLimit,
  isOptionWithinCreditLimit,
  isVariantWithinCreditLimit,
  parseCreditLimit,
} from "./shared/credits";
import {
  getCliCommandForCommandHelp,
  getCliCommandOverride,
} from "./shared/cli_command";

type QuickStartExample = {
  command: string;
  creditCost: number;
};

type HelpAwareCommand = Command & {
  __scrapesocial_variants?: readonly CommandVariantCatalogEntry[];
};

export type CreateProgramDependencies = {
  createContext?: (program: Command) => CliContext;
};

const CORE_GLOBAL_OPTIONS = new Set([
  "version",
  "format",
  "pretty",
  "creditLimit",
  "help",
  "helpFull",
]);

const QUICK_START_EXAMPLES: QuickStartExample[] = [
  {
    command: "tiktok users audience --user-handle shakira",
    creditCost: 26,
  },
  {
    command: 'pinterest search --query "Italian Pot Roast" --format jsonl',
    creditCost: 1,
  },
  {
    command: "youtube channels videos --handle MrBeast",
    creditCost: 1,
  },
];

export function createProgram(deps: CreateProgramDependencies = {}): Command {
  const program = new Command();

  program
    .name("scrapesocial")
    .description("Non-interactive CLI for scrapecreators.com")
    .showHelpAfterError()
    .helpOption("-h, --help", "Display help (use --help-full for all options)")
    .version(readPackageVersion());

  program.addOption(
    new Option("--help-full", "Display full help with all options").hideHelp()
  );
  program.addOption(
    new Option("--format <json|jsonl>", "Output format (default: json)")
      .choices(["json", "jsonl"])
      .default("json")
  );

  const defaultPretty = process.stdout.isTTY ?? false;
  program.addOption(
    new Option("--pretty", "Pretty-print JSON output (default: auto-detect TTY)")
      .default(defaultPretty)
  );
  program.addOption(new Option("--no-pretty", "Disable pretty-printing").hideHelp());
  program.addOption(
    new Option(
      "--credit-limit <credits>",
      "Block requests above this credit cost and hide them from help (or set CREDIT_LIMIT)"
    )
      .argParser((value) => parseCreditLimit(value, "--credit-limit"))
      .default(process.env.CREDIT_LIMIT)
  );
  program.addOption(
    new Option(
      "--api-endpoint <host[:port]|https://host[:port]>",
      "Override API endpoint (or use API_ENDPOINT)"
    )
      .default(process.env.API_ENDPOINT)
      .hideHelp()
  );
  program.addOption(
    new Option(
      "--api-key <key>",
      "Override API key (or use SCRAPECREATORS_API_KEY)"
    )
      .default(process.env.SCRAPECREATORS_API_KEY)
      .hideHelp()
  );
  program.addOption(
    new Option("--skip-auth", "Do not require an API key (or set SKIP_AUTH=1)")
      .default(process.env.SKIP_AUTH === "1")
      .hideHelp()
  );

  const headerOption = new Option(
    "--header <headerLine>",
    'Repeatable. Attach headers to ALL API requests (e.g. "K: V")'
  ).hideHelp();
  headerOption.argParser((value, previous: string[] | undefined) => [
    ...(previous ?? []),
    value,
  ]);
  program.addOption(headerOption);

  program.addOption(
    new Option("--debug", "Print request URL + effective headers (redacts secrets)")
      .default(false)
      .hideHelp()
  );

  addCatalogCommands(program);

  program.action(() => {
    program.outputHelp();
  });

  const createContext = deps.createContext ?? createContextFromProgram;
  program.hook("preAction", (thisCommand) => {
    if (
      process.argv.includes("--help") ||
      process.argv.includes("-h") ||
      process.argv.includes("--help-full") ||
      process.argv.includes("--version") ||
      process.argv.includes("-V")
    ) {
      return;
    }

    const ctx = createContext(thisCommand);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (thisCommand as any).__scrapesocial_ctx = ctx;
  });

  program.configureHelp({
    visibleCommands: (cmd) => {
      const creditLimit = getConfiguredCreditLimit(cmd);
      return [...cmd.commands].filter((child) => isHelpCommandVisible(child, creditLimit));
    },
    visibleGlobalOptions: (cmd) => {
      const isFullHelp = process.argv.includes("--help-full");
      if (isFullHelp) {
        return [...cmd.options].filter((option) => option.attributeName() !== "helpFull");
      }
      return [...cmd.options].filter((option) =>
        CORE_GLOBAL_OPTIONS.has(option.attributeName())
      );
    },
    visibleOptions: (cmd) => {
      const isFullHelp = process.argv.includes("--help-full");
      const options = isFullHelp
        ? [...cmd.options].filter((option) => option.attributeName() !== "helpFull")
        : !cmd.parent
          ? [...cmd.options].filter((option) =>
              CORE_GLOBAL_OPTIONS.has(option.attributeName())
            )
          : [...cmd.options].filter((option) => !option.hidden);

      if (!cmd.parent) return options;
      return filterVisibleOptions(cmd as HelpAwareCommand, options);
    },
  });

  program.addHelpText("after", () => {
    const cli = getCliCommandForCommandHelp(program);
    const creditLimit = getConfiguredCreditLimit(program);
    const override = getCliCommandOverride();
    const quickStartLines = QUICK_START_EXAMPLES.filter(
      (example) => creditLimit === undefined || example.creditCost <= creditLimit
    ).map((example) => `  ${cli} ${example.command}`);

    const quickStart = quickStartLines.length
      ? `
Quick start:
${quickStartLines.join("\n")}
`
      : "";

    const invocationBlock = override
      ? `
Invocation:
  ${cli} <command> [options]
`
      : `
Invocation:
  - Current:        ${cli} <command> [options]
  - Run via npx:    npx scrapesocial-cli <command> [options]
  - Run globally:   scrapesocial <command> [options]
  - Also:           scrapesocial-cli <command> [options]
`;

    const fullHelp = `${invocationBlock}

Auth:
  Default: uses SCRAPECREATORS_API_KEY (or --api-key).
  If SKIP_AUTH=1 (or --skip-auth), API key is optional.
  Custom auth/header injection:
    ${cli} ... --header "x-api-key: <key>"

Endpoint override:
  ${cli} ... --api-endpoint https://api.scrapecreators.com
  ${cli} ... --api-endpoint http://localhost:8787

Output formats:
  --format json   Single JSON value
  --format jsonl  Meta first, then newline-delimited records for top-level collections
  --pretty        Pretty-print JSON output (default: auto-detect TTY)
  --no-pretty     Disable pretty-printing

Credits:
  Default request cost is 1 credit unless a command or flag says otherwise.
  CREDIT_LIMIT or --credit-limit blocks requests above the configured limit.
  Help output also hides commands and flags above the configured limit.
`;

    return process.argv.includes("--help-full") ? quickStart + fullHelp : quickStart;
  });

  return program;
}

function readPackageVersion(): string {
  try {
    // dist/program.js resolves ../package.json correctly after compilation.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const pkg = require("../package.json") as { version?: string };
    return pkg.version ?? "0.0.0";
  } catch {
    return "0.0.0";
  }
}

function getCommandVariants(command: HelpAwareCommand): readonly CommandVariantCatalogEntry[] {
  return command.__scrapesocial_variants ?? [];
}

function filterVisibleOptions(
  command: HelpAwareCommand,
  options: readonly Option[]
): Option[] {
  const creditLimit = getConfiguredCreditLimit(command);
  const visibleVariants = getCommandVariants(command).filter((variant) =>
    isVariantWithinCreditLimit(variant, creditLimit)
  );
  if (visibleVariants.length === 0) return [];

  const visibleOptionNames = new Set<string>();
  for (const variant of visibleVariants) {
    for (const option of variant.options) {
      if (isOptionWithinCreditLimit(variant, option, creditLimit)) {
        visibleOptionNames.add(toCamelCase(option.name));
      }
    }
  }

  return options.filter((option) => visibleOptionNames.has(option.attributeName()));
}

function isHelpCommandVisible(
  command: Command,
  creditLimit: number | undefined
): boolean {
  const variants = getCommandVariants(command as HelpAwareCommand);
  if (variants.some((variant) => isVariantWithinCreditLimit(variant, creditLimit))) {
    return true;
  }

  return command.commands.some((child) => isHelpCommandVisible(child, creditLimit));
}

function toCamelCase(value: string): string {
  return value.replace(/-([a-z])/g, (_, char: string) => char.toUpperCase());
}
