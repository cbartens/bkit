# Brief: group 1 — Find the design in Git, and say when there is none

Plan: Plan runs without its design when local dev is behind origin/dev Implementation Plan

## Why and what

### Context

`/bkit-design` lands its document on `origin/dev`, but the design lookup reads only the files on disk, so `/bkit-plan` in a checkout whose local `dev` is behind or split plans without the design, and says nothing. Issue [#1009](https://github.com/cbartens/bkit/issues/1009), as made smaller on 1 January 2027.

This branch starts from `feat/1004-workflows-one-start` at `c8c819a52`, where `bkit workflows start` finds the design through `resolvePlanInputs`. The changes of #1009 are only those after `c8c819a52`.

### Narrative

`/bkit-design #N` lands a design document on `origin/dev`. When `/bkit-plan #N` then starts while local `dev` is behind or split from `origin/dev`, the plan still takes the design, read from Git. When there is no design at all, Step 1 says so in one line.

### Success Criteria

- With local `dev` behind or split from `origin/dev` and the design only on `origin/dev`, `bkit fids design` returns it with exit `0`, for the feature's own design and for a `**Parent design:**` link or a named audit report.
  - `bkit workflows start --workflow=plan` takes the same design.
- When no design exists on disk or on that ref, it still exits `1`. It still exits `7` when a named path exists in neither place or is not a file.
- Step 1 of `bkit-plan.md` prints one line when no design was found.
  - `workflows start` puts the line in `advisories`, which Step 1 already emits. [check this first]
- `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, the rendered `bkit-plan.*` snapshots, `dist/` and the installed copies match, within `scripts/gate/bkit-text-ceiling.json`.
  - No workflow or prompt word is added.

### Out of Scope

- The landing mode and its refs: [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936).
- How Step 2 passes `--design` to `bkit workflows input`.

## Where it fits

- Group 1: Find the design in Git, and say when there is none — this group
  - TASK 1: Fall back to Git in the design lookup — open
  - TASK 2: Print one line when no design was found, and refresh the installed copies — open

### Skills to read

- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Fall back to Git in the design lookup
  - **UPDATE:** `loggedOnDev` in `.bkit/core/engine/commands/workflow/fids.ts`: one helper picks the ref (`origin/dev`, else `dev`), and `loggedOnDev` uses it too
  - **UPDATE:** `designDoc` in `.bkit/core/engine/commands/workflow/fids.ts`: when no design is on disk, list `docs/plans` on that ref with `git ls-tree` and pick as on disk: promoted before draft, `--month` first, else the newest folder
  - **UPDATE:** `resolvePlanInputs` in `.bkit/core/engine/commands/workflow/fids.ts`: check each linked design and named audit path on disk first, then on that ref with `git cat-file -t` (`blob`), and exit `7` only when both miss
  - **UPDATE:** `fidsCommand` in `.bkit/core/engine/commands/workflow/fids.ts`: the `design` verb's summary and exit `7` help name the fallback ref
  - **UPDATE:** `highestVersion` in `.bkit/core/engine/commands/workflow/plan-versions.ts`: split out the pick over file names, for the disk and the ref
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync`, never edited by hand
  - **READ:** `docs/security.md`: § Input validation and § Shell Injection: a path from issue text reaches `git` only as one argv entry
  - **READ:** `docs/testing.md`: § Tiers this project has: real Git in a temporary checkout, with no mock of Git
  - **READ:** `startRepo` in `vitest.workflows-start-fixture.ts`: `advanceDev` moves `origin/dev` and leaves local `dev` behind
  - **DONE WHEN:** the four planned tests pass; `fids.test.ts`, `plan-versions.test.ts` and `tools/cli-doc.test.ts` pass; `pnpm build` has rebuilt `dist/` for the same commit
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design returns its own design from origin/dev when local dev is behind` fails on exit 1 for a design only `origin/dev` holds (also asserts the disk copy winning, `--month` then newest on the ref, and a draft on the ref)
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design returns a linked design and a named audit path from origin/dev` fails on exit 7 for files only `origin/dev` holds
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design keeps exit 1 and exit 7 when the file is nowhere, and reads dev without origin/dev` fails on exit 1 for a design only local `dev` holds, with no `origin/dev` (also asserts exit 1 with no design anywhere, and exit 7 for an absent linked design and for a folder)
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan takes the design from origin/dev when local dev is behind` fails on an empty `parentFid`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Print one line when no design was found, and refresh the installed copies
  - **UPDATE:** `startFromPrompt` in `.bkit/core/engine/commands/workflow/workflows.ts`: in the plan block, `advise` the line `[bkit-plan] no parent design found: this plan is written without one` when `inputs.parent` is null
  - **READ:** `.bkit/core/workflows/bkit-plan.md`: Step 1 already emits each `advisories` line, so the file is not edited
  - **READ:** `docs/architecture.md`: § Package boundaries: the routing fact stays in `commands/`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a plan start with no design prints the line once and one with a design does not; `workflows.test.ts` passes; `pnpm build` has rebuilt `dist/`; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered the installed copies and `bkit check` reports no drift; `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md` and the `bkit-plan.*` snapshots need no change; `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan prints one line only when no design was found` fails on `advisories` holding no line about the missing design

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Find a design or audit report on `origin/dev`, else `dev` | `.bkit/core/engine/commands/workflow/fids.ts` | `git grep -n -e designDoc -e resolvePlanInputs -e loggedOnDev -- .bkit/core/engine`; `git grep -n -e ls-tree -e cat-file -- .bkit/core/engine/commands`; `docs/capabilities.md` (lists `fids` only as a code-graph node) | `loggedOnDev` picks the ref and lists `docs/plans` on it; `designDoc` and `resolvePlanInputs` read the disk only; `git ls-tree` and `git cat-file -t` are built in | EXTEND | One ref helper shared with `loggedOnDev`; the two lookups fall back to it |
| Pick the newest design draft from the file names on a ref | `.bkit/core/engine/commands/workflow/plan-versions.ts` | `git grep -n highestVersion -- .bkit/core/engine` | `highestVersion` holds the pick rule but reads a folder on disk | EXTEND | The name pick is split out, so disk and ref use one rule |
| Say that no design was found | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n -e advisories -e parentFid -- .bkit/core/engine .bkit/core/workflows` | `advise` in `startFromPrompt`; Step 1 of `bkit-plan.md` already says `Emit each advisories line.` | EXTEND | One `advise` call in the plan block |

## Deviations

Instructions from the manager of this run (managed run #1147):

- `designDoc` returns early when the checkout has no `docs/plans` folder. The fallback to Git must work there too. Cover it inside one of the planned tests.
- The line in `advisories` is right, and so is leaving `bkit-plan.md` alone. Its test belongs in `workflows.test.ts`.
- The branch starts on purpose from the branch of #1004 at `c8c819a52`. Everything between `origin/dev` and `c8c819a52` belongs to #1004: do not change, review or repair it. The changes of #1009 are those after `c8c819a52`.
- Another build is changing `namedFid` in `fids.ts` and the branch words in `workflows.ts` right now. Leave both alone.
- Allowed files: those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason.
- Do not change `.husky/pre-push`.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.
- This machine runs as `root` and has no `direnv`. Put no prefix in front of the repo's own test commands. Auto mode may refuse `pnpm bkit:generate`: then report it. Report any refusal word for word, and never try the refused thing another way.
- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.
- Never run `git stash`, `git reset --hard`, `git clean`, `git rebase`, a push or a commit.
- Start each test run once. If a check is red only from timeouts, rerun it once.
- Read every doc sentence you added or changed once more against the code, whole.
