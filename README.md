# Github Code Quality

A LangGraph agent that pulls every file from a GitHub repo and scores its
code quality, using the repo itself as the loop's iteration state rather
than a fixed list of files.

## How it works

1. `GithubRepoLoader` loads every file from a target repo (lock files, markdown, `.turbo`, `dist/`, and Prisma migrations are excluded up front).
2. A `StateGraph` walks the loaded files one at a time: an `analyze` node prompts an LLM (`gpt-5-nano`) to review each file for type safety and best practices, appending its written report to `reports` and advancing `currentIndex`.
3. A conditional edge (`shouldContinue`) loops `analyze` back on itself until every file has been processed, then routes to a `codeQ` node.
4. `codeQ` takes the accumulated reports and asks the model for a single structured score (`FileOutput`, a Zod schema capping the result at 10) via `withStructuredOutput` — turning free-text reviews into one comparable number.

## Stack

LangChain + LangGraph + LangChain Community's GitHub repo loader, `zod` for
the structured-output schema, OpenAI as the model provider.

## Running it

```bash
bun install
bun run index.ts
```

Requires `OPENAPIKEY` (OpenAI) and `GITHUB_ACESS_TOKEN` in the environment.
The target repo is currently hardcoded in `src/agent.ts` — swap the URL
there to point it at a different repo.

## Status

The analyze → score pipeline runs end to end against a hardcoded target
repo. Not yet done: making the target repo a parameter instead of a
constant, and surfacing per-file reports rather than just the final
aggregate score.
