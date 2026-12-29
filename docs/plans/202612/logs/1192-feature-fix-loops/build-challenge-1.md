Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `counters progress --loop=holistic` still leaks pre-clean `build-holistic-gate` `repeatTests` across a clean holistic PASS after a red-gate rerun
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1025` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/counters.ts:974-994`, `:1020-1052`; `.bkit/core/workflows/bkit-build.md:1060-1075`; `.bkit/core/engine/commands/workflow/decisions.ts:2313-2316`; `.bkit/core/engine/commands/workflow/counters.test.ts:913-950`; `.bkit/core/.bkit/workflows.md` § Ask points (Fix-loop tier raising and trend recording) · **Prior:** C1-3
  - **DONE WHEN:** In `loopTier` (`.bkit/core/engine/commands/workflow/counters.ts`), when `sinceClean` is true and `lastClean` is found, `repeatRows` slices past both `lastClean`'s `step-done` row and any `test-run` / `step-done` rows of `testStep` carrying `attempt === lastClean.attempt` (which real Step 10 writes after `build-plan-verify-holistic` finishes, including a pre-rerun FAIL `test-run` row followed by a `gateRerun` PASS `test-run` row), so a reopened `build.holistic` closing round does not falsely match pre-clean failures and raise to `tier: "raised"`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress resets repeatTests after a clean holistic PASS that followed a red-gate rerun` fails on `loopTier` slicing at `build-plan-verify-holistic` before `lastClean.attempt`'s `build-holistic-gate` FAIL→PASS rerun `test-run` rows, returning non-empty `repeatTests` and `tier: "raised"` on a reopened closing holistic round

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `steps finish --step=build-plan-tasks` without `--plan` still reads an uncontained or symlinked `runPlanPath` target at the code-step test-lock check, and Task 18's fallback test is a no-op
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2403` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:2115-2125`, `:2399-2406`, `:2439-2446`; `.bkit/core/engine/commands/workflow/open-decision.ts:1001-1004`; `.bkit/core/engine/commands/workflow/steps.test.ts:242-269`; `docs/security.md` § Input validation · **Prior:** C1-10
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/steps.ts` guards the `runPlanPath(statusAbs)` fallback at line 2404 with `containedPlanInput(ctx.cwd, ...)` (skipping `fs.readFileSync` and `addTakeoverTasks` when the derived fallback path escapes `cwd`, traverses `.git/`, or symlinks outside `cwd`, matching lines 2118-2124), and `.bkit/core/engine/commands/workflow/steps.test.ts` exercises a real `runPlanPath` target (`docs/plans/{YYYYMM}/{FID}-plan.md` symlinked outside `cwd` beside `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`) rather than an unread `workflow-started.plan` field.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target` fails on `steps.ts:2406` calling `fs.readFileSync` on a symlinked `docs/plans/202612/fid-plan.md` pointing outside `cwd` when `--plan` is omitted

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `counters progress --loop=verify` accepts missing `--group` and ungrouped `--loop` values accept extraneous `--group`, silently mixing groups or dropping all rounds
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1591` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/counters.ts:1591-1610`; `.bkit/core/engine/commands/workflow/loops.ts:66-67`; `.bkit/core/.bkit/cli.md` § `counters` · **Prior:** C1-9
  - **DONE WHEN:** `countersCommand.verbs.progress` in `.bkit/core/engine/commands/workflow/counters.ts` rejects `(loop.grouped === true) !== (group !== undefined)` with `EXIT.USAGE` (exit 2, matching `loops.ts:66`) whenever `--loop` is supplied.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress rejects --loop=verify without --group and ungrouped loops with --group` fails on `counters progress --loop=verify` without `--group` and `--loop=tests --group=1` exiting `0` with corrupted counts instead of exit `2`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `steps finish` on `build-plan-tests` / `build-plan-tasks` crashes with uncaught `EISDIR` when `--plan` names a directory and leaks `--tier`/`--trend` when the plan path is absent or uncontained
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2126` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1537-1547`, `:2109-2161`, `:2289`, `:2405`; `.bkit/core/engine/commands/lib.ts:1017-1026`; `docs/observability.md` § `[bkit-steps]` prefix; `docs/data-schema.md` § Checkout records
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/steps.ts:2126` verifies `fs.statSync(planAbs, { throwIfNoEntry: false })?.isFile() === true` before reading `planAbs` (letting `requirePlanFile` reject directory `--plan` arguments with `EXIT.USAGE` exit 2 instead of uncaught `EISDIR`) and clears `rowTier` and `rowTrend` whenever `build-plan-tests` or `build-plan-tasks` cannot confirm a `Challenge round R findings` group from a readable contained plan file.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tasks and build-plan-tests return exit 2 on a directory --plan and strip challenge flags when no plan proves a challenge group` fails on `steps.ts:2127` throwing uncaught `EISDIR` when `--plan` is a directory and keeping `--tier`/`--trend` on `build-plan-tasks` when no contained plan file exists

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `rewritePromptFrontmatter` uses `\s*` instead of `[ \t]*` on `name:`, `model:`, and `effort:` regexes, consuming the following frontmatter line when a key has an empty value
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/render/hosts.ts:285` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/render/hosts.ts:285-305`, `:515`; `.bkit/core/.bkit/prompts.md` § Frontmatter Conventions
  - **DONE WHEN:** `rewritePromptFrontmatter` in `.bkit/core/engine/render/hosts.ts` replaces `\s*` with `[ \t]*` on the `name:`, `model:`, and `effort:` regexes (matching `parseFrontmatter` at line 515) so empty-valued frontmatter keys never match across a newline and delete the next frontmatter field.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `rewritePromptFrontmatter preserves adjacent frontmatter keys when name, model, or effort has an empty value` fails on `rewritePromptFrontmatter` deleting the line immediately after an empty `model:` or `effort:` key

<!-- bkit:task 5 end -->
