import { CommanderError } from "commander";
import { createProgram } from "./program";
import { getCliCommandForHelp } from "./shared/cli_command";
import { toErrorMessage } from "./shared/errors";

// Allow direct invocation: node dist/cli.js
if (require.main === module) {
  runCli(process.argv);
}

export async function runCli(argv: string[]): Promise<void> {
  // Avoid noisy stack traces when piping output to a closed consumer.
  // (Example: `xapi --help | head` or a pipeline step exiting early.)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  process.stdout.on("error", (err: any) => {
    if (err?.code === "EPIPE") process.exit(0);
  });

  const program = createProgram();
  program.name(getCliCommandForHelp(argv));
  program.exitOverride();
  const debug = argv.includes("--debug");

  try {
    await program.parseAsync(argv);
  } catch (error) {
    if (error instanceof CommanderError) {
      // Help/version are signaled as errors when exitOverride() is enabled.
      if (
        error.code === "commander.helpDisplayed" ||
        error.code === "commander.version"
      ) {
        return;
      }
      process.stderr.write(error.message + "\n");
      if (debug && error.stack) process.stderr.write(error.stack + "\n");
      process.exitCode = error.exitCode ?? 1;
      return;
    }
    process.stderr.write(toErrorMessage(error) + "\n");
    if (debug && error instanceof Error && error.stack) {
      process.stderr.write(error.stack + "\n");
    }
    process.exitCode = 1;
  }
}
