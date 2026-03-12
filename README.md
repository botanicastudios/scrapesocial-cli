# scrapesocial-cli

Non-interactive CLI for the published `scrapecreators.com` endpoints.

## Install

```bash
pnpm install
pnpm --filter scrapesocial-cli build
```

Examples below assume you're running commands from `packages/cli`.

## Auth

- Default: reads `SCRAPECREATORS_API_KEY`
- Override: `--api-key <key>`
- Skip requirement: `SKIP_AUTH=1` or `--skip-auth`
- Credit guardrail: `CREDIT_LIMIT=<credits>` or `--credit-limit <credits>`
- Custom headers: `--header "x-api-key: <key>"`

## Usage

```bash
# Basic help
./bin/scrapesocial --help

# Full help
./bin/scrapesocial --help-full

# Hide requests above 1 credit and block them at runtime
CREDIT_LIMIT=1 ./bin/scrapesocial --help

# TikTok audience
SCRAPECREATORS_API_KEY=... ./bin/scrapesocial tiktok users audience --user-handle shakira

# Pinterest search as JSONL
SCRAPECREATORS_API_KEY=... ./bin/scrapesocial pinterest search --query "Italian Pot Roast" --format jsonl

# YouTube channel videos
SCRAPECREATORS_API_KEY=... ./bin/scrapesocial youtube channels videos --handle MrBeast
```

## Endpoint override

Use `API_ENDPOINT` or `--api-endpoint` to point at a proxy or alternative host:

```bash
API_ENDPOINT=http://localhost:8787 ./bin/scrapesocial tiktok users profile --user-handle shakira
```

## Agent-friendly invocation names

Set `SCRAPESOCIAL_CLI_COMMAND` to control the command shown in help examples:

```bash
SCRAPESOCIAL_CLI_COMMAND="my-runner scrapesocial" ./bin/scrapesocial --help
```
