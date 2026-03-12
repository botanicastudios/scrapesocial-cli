import { runCli } from "./cli";

runCli(process.argv).catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error?.stack || String(error));
  process.exitCode = 1;
});

