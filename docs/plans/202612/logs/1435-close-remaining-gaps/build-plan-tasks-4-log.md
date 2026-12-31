Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 14: Load a real .bkit/.env, or a link straight to the one of another checkout of this repo — approved code patch applied; 50 of 50 in launch.test.ts and 73 of 73 in launch.integration.test.ts pass; build, upgrade, bkit:generate, lint:prose and text:ceiling exit 0 (.bkit/core/engine/commands/launch.ts, docs/security.md, .bkit/core/.bkit/providers.md)
DONE — TASK 15: One warning for every link that bkit does not follow — its 9 planned tests pass (.bkit/core/engine/commands/launch.ts)
DONE — TASK 16: Links to other places are ignored, and advice names the right folder — its 8 planned tests pass (.bkit/core/engine/commands/launch.ts)
BLOCKED — TASK 15: test `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder` — pnpm typecheck fails with TS6133 at line 390 (vendored is declared but never read); the rewrite needed is to call addEmbeddedSubmodule without the const
BLOCKED — TASK 15: test `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder` — pnpm typecheck fails with TS6133 at line 401 (inner is declared but never read); the rewrite needed is to call addEmbeddedSubmodule without the const
