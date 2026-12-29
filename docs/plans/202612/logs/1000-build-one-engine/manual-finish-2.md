# Manual repair 2 — Task 15, part 1 (red evidence)

This is manual repair 2 under Q78 A, part 1: red evidence only. No source, workflow, gate, ceiling, plan-checkbox or `status.jsonl` file changed. The only edits are the seven Task 15 failing examples in two test files. Nothing here claims the gate passes; a targeted pass cannot clear it.

Branch state: includes local `dev` `843bd4b3f` (merge `b6cde334b`). Environment: `TMPDIR=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/`. No run exited 81 or 75.

## Re-measured failing set (before adding any test)

Command: `pnpm exec vitest run` on the four audit files plus `loops.test.ts`; log `tmp/manual2-remeasure.log`. Result: 4 files failed, 1 passed; 30 failed, 574 passed, 3 skipped (607). The set is the same 30 as in the gate log.

<!-- prettier-ignore -->
| File | Failing |
| --- | --- |
| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 10 |
| `.bkit/core/engine/checks/status-holes.test.ts` | 2 |
| `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 1 |
| `.bkit/core/engine/commands/workflow/loops.test.ts` | 0 |

Names:

- `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: 10 failing
  - bkit-local-gate-audit (#437) > a build close push retry does not repeat workflow close or lose its outputs
  - bkit-local-gate-audit (#437) > a tests run command a workflow hands a subagent in Context is re-run on exit 81 by that subagent's prompt
  - bkit-local-gate-audit (#437) > bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block
  - bkit-local-gate-audit (#437) > every branches push call site routes exit 81 to a re-run of its block
  - bkit-local-gate-audit (#437) > every tests run call site routes exit 81 to a re-run of its block
  - group gate scope > both group-gate sites re-derive GROUP_BASE before the changed-since gate
  - group gate scope > the remediate Group gate command writes a build-group-gate fix row from the same passing runs
  - group gate scope > the remediate group gate runs the changed-files scope from GROUP_BASE
  - holistic gate scope > Step 10 runs the holistic gate from the newest passing holistic run on every round
  - holistic gate scope > the Holistic gate command writes a build-holistic-gate fix row from the same passing runs
- `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: 1 failing
  - the Sensitive files rule after challenge round 1, group 5 > an owner's sensitive-file approval stays readable by the build subagents after a later Decision Pause
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: 17 failing
  - Decision Pause routing and Debug loop questions live in the engine > bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed
  - Decision Pause routing and Debug loop questions live in the engine > bkit-build Limits line names decisions route as the allowance grant
  - build > a green re-run gate continues without asking
  - build > a holistic pause with a red gate asks the loop question and never routes continue
  - build > a no-progress round after a red gate pauses with the loop question
  - build > a re-run gate that is still red reaches the Decision Pause through the round count
  - build > a red holistic gate routes to the holistic fix round with a Holistic gate Context line
  - build > build's comment numbers match the step table
  - build gaps-fix source checks > bkit-build gaps-fix source checks measure from the previous step, never HEAD~1
  - build gaps-fix source checks > build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0
  - build gaps-fix source checks > build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0
  - fix loops ask only when the last round made no progress > build takes a further test round without asking unless the trend is stuck or worse
  - fix loops drop strategy labels > workflows pass Repeat tests without Strategy, --strategy, or --require=strategy
  - rendered build planned-test lock > build exit 11 re-asks pass the engine problem without the planned-test escape
  - resume facts > a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route
  - status route repeatTests > every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context
  - status route repeatTests > status route is used at all four fix-loop repeatTests sites without --require=strategy
- `.bkit/core/engine/checks/status-holes.test.ts`: 2 failing
  - check — hole classes > never reports the rows build writes outside its numbered steps as unexpected
  - check — hole classes > reports an untaken route arm as unexercised

## The seven Task 15 TEST FIRST tests (red)

All run with `TMPDIR=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/ pnpm exec vitest run <file> -t "<name>"`; each exited 1 with one failed test. Full logs sit in `tmp/manual2-red-*.log`. A loop test stops at its first failing combination; later combinations are asserted too and must pass after the fix.

### 1. loops.test.ts `latest matching repair supersedes a gate rerun in both build loops`
Matrix: loop (verify, holistic) x answer path (`rerun`, `owner`) x rerun gate result and repair outcome; plus a rerun decided for another group (`Group: 2`) that must not count for group 1.
```
AssertionError: verify rerun rerun FAIL Fixed 1 changed true: expected 'fix' to be 'continue' // Object.is equality
Expected: "continue"
Received: "fix"
 ❯ .bkit/core/engine/commands/workflow/loops.test.ts:447:55
```
Reason: a stale gate rerun decides over the later repair. Not covered: a foreign attempt (only a foreign group).

### 2. loops.test.ts `post-fix progress includes intermediate commits since the preceding step`
Work (source, plan, logs-only) is committed between the check row's commit and the repair row, whose `parentSha` is HEAD.
```
AssertionError: verify source Fixed 1: expected 'pause' to be 'continue' // Object.is equality
Expected: "continue"
Received: "pause"
 ❯ .bkit/core/engine/commands/workflow/loops.test.ts:481:68
```
Reason: the router measures from the repair parent, so earlier source or plan work is lost.

### 3. loops.test.ts `post-fix comparison errors survive an empty diff and Fixed 0`
The preceding check row is `uncommitted` with a bad parent (`f` x 40) or an empty parent (no baseline resolvable); the repair parent is valid and the diff empty; `Fixed` is 0, 1 or absent.
```
AssertionError: verify Fixed 0 bad baseline: expected +0 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 0
 ❯ .bkit/core/engine/commands/workflow/loops.test.ts:505:36
```
Reason: the baseline from the preceding step is never consulted, so a failed or missing comparison is reported as a normal round. The test expects exit 2, and the text `[bkit-loops] post-fix git diff failed` for the git failure.

### 4. loops.test.ts `only tests pause early on stuck or worse progress`
Two failing rounds with allowance 5, counts 1 to 1 (stuck) and 1 to 2 (worse), both `ask` settings, all three loops. Verify and holistic must `fix`; tests must `pause`.
```
AssertionError: verify ask true failures 1 -> 1: expected 'pause' to be 'fix' // Object.is equality
Expected: "fix"
Received: "pause"
 ❯ .bkit/core/engine/commands/workflow/loops.test.ts:528:80
```
Reason: the stop trend pauses verify early. The tests-pause half of the matrix is expected to pass today and must keep passing.

### 5. loops.test.ts `repeatLine preserves the Repeat tests prefix and ordered names across resume`
Two gate or test attempts sharing two failing names (latest order); first round must give an empty line; after a `retry` decision resume the line is unchanged. All three loops.
```
AssertionError: verify round: expected 'Repeated failing tests: b.test.ts > s…' to be 'Repeat tests: b.test.ts > second, a.t…' // Object.is equality
Expected: "Repeat tests: b.test.ts > second, a.test.ts > first"
Received: "Repeated failing tests: b.test.ts > second, a.test.ts > first"
 ❯ .bkit/core/engine/commands/workflow/loops.test.ts:569:55
```
Reason: the prefix is `Repeated failing tests: `, not `Repeat tests: `. The test pins the exact form `Repeat tests: a, b` (names joined by `, `); the prior workflow text used `Repeat tests`.

### 6. workflow-shape.test.ts `plan review clears a stale loop before entering Decision Pause`
```
AssertionError: expected '   - **If** `PLAN_REVIEWED` = false →…' to match /clear `PAUSE_LOOP`[^\n]*`PAUSE_QUESTION` = `PLAN_REVIEW`[^\n]*\*\*Decision Pause\*\*/
Received: "   - **If** `PLAN_REVIEWED` = false → `PAUSE_STEP` = 4, `PAUSE_POINT` = `build.plan`, `PAUSE_QUESTION` = `PLAN_REVIEW` → **Decision Pause**."
 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4010:19
```
Reason: Step 4 (`bkit-build.md` line 635) does not clear `PAUSE_LOOP`. Same pattern as lines 1106, 1116 and 1247.

### 7. workflow-shape.test.ts `bkit-build Limits line names decisions route as the allowance grant` (existing, unchanged)
```
AssertionError: expected '- **Limits:** `bkit loops next` reads…' to contain '`bkit decisions route`'
Expected: "`bkit decisions route`"
 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4002:20
```
Reason: the Limits line (`bkit-build.md` line 112) lacks the grant command.

## Planned fixes

<!-- prettier-ignore -->
| Failing case | Fix | Protected file and entry that allows it |
| --- | --- | --- |
| 1 latest repair supersedes rerun | Evaluate the matching repair before the rerun rule; restrict a rerun to its own group | `loops.ts`: "prioritize the latest matching repair" |
| 2 intermediate commits | Use `stepBase({cwd, file, step: loop.fix})` as the diff baseline; keep takeover and uncommitted handling | `loops.ts`: "measure from the preceding step" |
| 3 comparison errors | Validate the repair parent separately, then error on a missing or failed baseline comparison before any routing, even with `Fixed: 0` | `loops.ts`: "propagate comparison errors" |
| 4 early pauses | Apply the stuck or worse stop only for the tests loop | `loops.ts`: "restrict early trend pauses to tests" |
| 5 repeat line | Emit `Repeat tests: a, b` | `loops.ts`: "emit `Repeat tests:`" |
| 6 Step 4 reset | Add "clear `PAUSE_LOOP`" to the Step 4 plan-review pause line | `bkit-build.md`: "clear `PAUSE_LOOP` before Step 4 plan review"; then `.bkit/instructions.md` Build entries, regenerated copies, snapshot, `.bkit/version` |
| 7 Limits grant | Name `bkit decisions route` in the Limits line | `bkit-build.md`: "name `bkit decisions route` in Limits"; same synchronized outputs |
| Other 28 failures | Test-side reconciliation of obsolete assertions, keeping names and coverage | the four audit test files, "reconcile" entries |

`dist/commands/workflow/loops.js` is compiled only if the router changes need it.

## Flags for the owner

- Not stopped by anything found so far: cases 1 to 7 fit inside the 16 files, and none needs a locked-test change or a ceiling change.
- Risk for part 2: the entries for `bkit-build.md` allow only the Limits and Step 4 edits. Most of the other 28 failures read workflow prose that is absent (for example `` `GATE_VERDICT` != FAIL `` lines, per-site `exit 81` routing, Step 8/9 route text). Where the assertion matches behavior the engine now handles (`bkit loops next`), reconcile the test. Where the assertion guards a behavior with no workflow text behind it, fixing it would mean more `bkit-build.md` prose than the list allows, and would stop for the owner. This was not sorted case by case in part 1.
- Failure 1 covers a foreign group but not a foreign attempt; case 3 covers "missing baseline" by an unresolvable preceding row, which the router reports with its own message ("cannot resolve fix baseline").
- The red tests' matrices have not been run green, since no fix exists yet; a mistake in a later combination of a test would show up only in part 2.
- Two tests in the plan, `gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests` and `holistic Step 9 replay accounts for both remediation branches`, are not written here, per the brief.

## Part 2 — the fixes

A targeted pass does not clear the gate. No gate command ran. `status.jsonl`, plan checkboxes and gate checklists are untouched. Nothing is committed. `TMPDIR=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/`. Logs: `tmp/manual2-*.log`.

### Fixes

<!-- prettier-ignore -->
| Case | Outcome | Change |
| --- | --- | --- |
| 1 latest repair over stale rerun | fixed | `loops.ts`: the post-fix branch is checked before the gate-rerun branch; a rerun decision for another group (`Group:` header differs) no longer counts |
| 2 intermediate commits | fixed | `loops.ts`: the diff is measured from `stepBase({ cwd: root, file, step: loop.fix })`, and also from the repair row's `parentSha` when that differs |
| 3 comparison errors | fixed | `loops.ts`: an unresolvable preceding baseline or a failed diff throws (exit 2) before any `Fixed` routing |
| 4 early pauses | fixed | `loops.ts`: `progress.recommend === "stop"` pauses only the tests loop |
| 5 repeat line | fixed | `loops.ts`: prefix is `Repeat tests: ` |
| 6 Step 4 reset | fixed | `bkit-build.md` Step 4: `clear \`PAUSE_LOOP\`` before the plan-review pause; matching `.bkit/instructions.md` entry |
| 7 Limits grant | fixed | `bkit-build.md` Limits: `bkit decisions route` grants its loop another allowance and keeps counts; matching entry |

Word ceiling: the two edits first measured 57433 (11 over). The Limits entry was rewritten to net zero (the owner-answer sentence moved into line 1 naming the command, "over the run" became "per run", "there" dropped), so `pnpm bkit:text:ceiling check` prints `ok — workflows 57422`. `scripts/gate/bkit-text-ceiling.json` is unchanged. "Without resetting counts" became "keeps counts"; the reset rule is also stated in Decision Pause step 6.

### The other 28 failures (all obsolete audits, reconciled in test files only)

Every one asserted per-step prose that Task 4 replaced with `bkit loops next` (routing, trend, repeat line, gate command, post-fix diff are now engine-owned and covered by `loops.test.ts` and the fixture-driven audit test already in `local-gate-audit.test.ts`). No workflow prose was added. Names, permissions and behaviours kept; where a prose check had no text left to check, the assertion now checks the engine output or the new prose.

- `workflow-shape.test.ts` (17 → 0): jump lines after `decisions route` (`gateRerun`/`rerunFrom` instead of verdict holds); shared step numbers (5 groups); still-red, green re-run, red holistic gate, holistic pause, no-progress (all via `LOOP_NEXT` routes and `pauseLoop`); status route and repeat sites (debug keeps `repeatTests`; build holds `repeatLine` as `REPEAT_LINE`); stuck-or-worse test round (one `loops next`, no `counters progress`); exit 11 re-asks (3 sites: tests, execution, shared remediation); three gaps-fix source-check tests (no `branches scan-diff --since-step`, router uses `stepBase`; the Step 9/10 routing fence runs under `sh -c` and `sh -ec` with a fake bkit; last route is `Else -> Failure Path`); Decision Pause delegation; Repeat tests without strategy.
- `local-gate-audit.test.ts` (10 → 0): the exit 81 helpers accept the single Commands-bullet rule (already pinned once, with none at the nine sites, by the first test in the file); the subagent-Context test also matches `{GATE_COMMAND}`; the Holistic and Group gate command tests read the command from `loops next` through `loopFixture`; the GROUP_BASE test re-derives from a moved group-start row; holistic gate order uses `loops next`.
- `status-holes.test.ts` (2 → 0): the untaken-arm example is Step 8's gate `tests run` (Step 12 has no arm now); the Decision Pause rows are inserted after Step 12's routing call.
- `sensitive-files.test.ts` (1 → 0): one shared gaps-remediate read serves both branches (reads >= 2, and Step 9 holds both `For verify:` and `For holistic:`).

Residual risk for the owner (not a stop): exit 81 at a build site with its own `Route:` and an `Else -> Failure Path` is covered only by the Commands bullet ("exit 81 -> end turn, re-run block"). The workflow text does not say the bullet wins over a local `Else`. The audit now accepts that reading, as Task 4 intended.

### Counts (failed, before → after)

<!-- prettier-ignore -->
| File | Before | After | Output |
| --- | --- | --- | --- |
| `workflow-shape.test.ts` | 17 failed | 0 (422 passed) | `tmp/manual2-after-workflow-shape.log` |
| `local-gate-audit.test.ts` | 10 failed | 0 (52 passed, 3 skipped) | `tmp/manual2-after-local-gate-audit.log` |
| `status-holes.test.ts` | 2 failed | 0 (81 passed) | `tmp/manual2-after-status-holes.log` |
| `sensitive-files.test.ts` | 1 failed | 0 (27 passed) | `tmp/manual2-after-sensitive-files.log` |
| `loops.test.ts` | 5 red examples (0 failed in the part 1 re-measure) | 0 (28 passed) | `tmp/manual2-loops-after.log` |

Final joint run of the five files: `Test Files 5 passed (5)`, `Tests 610 passed | 3 skipped (613)` (`tmp/manual2-after-five.log`). Clause tests (`instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`): `Tests 216 passed (216)`, exit 0 (`tmp/manual2-after-clauses.log`). `pnpm typecheck` exit 0 (`tmp/manual2-typecheck2.log`). `pnpm bkit:text:ceiling check`: `ok — rules 5751, prompts 86042, workflows 57422`. oxlint on the changed TS files: clean. `pnpm instructions:sync` check: clean.

### The seven Task 15 tests, green

1. `loops.test.ts` latest matching repair supersedes a gate rerun in both build loops: passed
2. `loops.test.ts` post-fix progress includes intermediate commits since the preceding step: passed
3. `loops.test.ts` post-fix comparison errors survive an empty diff and Fixed 0: passed
4. `loops.test.ts` only tests pause early on stuck or worse progress: passed
5. `loops.test.ts` repeatLine preserves the Repeat tests prefix and ordered names across resume: passed
6. `workflow-shape.test.ts` plan review clears a stale loop before entering Decision Pause: passed
7. `workflow-shape.test.ts` bkit-build Limits line names decisions route as the allowance grant: passed

### Files changed (15, none outside the 16)

Source: `.bkit/core/workflows/bkit-build.md`, `.bkit/instructions.md`, `.bkit/core/engine/commands/workflow/loops.ts`, `dist/commands/workflow/loops.js` (`pnpm build`). Tests: `workflow-shape.test.ts`, `local-gate-audit.test.ts`, `status-holes.test.ts`, `sensitive-files.test.ts`. Generated by `pnpm bkit:generate` (exit 0, `tmp/manual2-generate3.log`): `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `.bkit/version`. The loops test file is unchanged in part 2. `docs/capabilities.md` was not changed by the graph refresh.

### Stopped cases

None.

### Outstanding checks

- The full Group 3 gate (separate owner decision).
- Group 4's normal test-first checks, including the verify and holistic two-branch replay.
- Task 16's complete validation.

A targeted pass does not clear the gate.

PART 2 COMPLETE

## Part 3 — word trims undone (manager direction)

The manager directed undoing the word-neutral trims in the `bkit-build.md` Limits entry, because genuine new wording goes to the owner's ceiling `update` and the trims were not in the Q78 inventory. The Limits entry's two lines are restored word for word ("fix rounds over the run", "takes recommendations there", and the second line's "An owner answer grants only its loop another allowance without resetting counts."). The only new wording left is:

- Limits line 1: `` `bkit decisions route` grants each extra allowance. ``
- Step 4: `` clear `PAUSE_LOOP` → `` before the plan-review pause.

The matching `.bkit/instructions.md` local entry was updated by hand. The no-flag `instructions.ts` check exits 0, and two `pnpm instructions:sync` runs are clean. `pnpm bkit:generate` regenerated only Build copies inside the 16 protected files.

Ceiling, on the staged text: `pnpm bkit:text:ceiling check` FAIL, `workflows: 57432 words is above the ceiling of 57422, over the ceiling by 10 words`, all from `.bkit/core/workflows/bkit-build.md` (+10). `scripts/gate/bkit-text-ceiling.json` is unchanged. Only the owner raises it.

Affected tests after the undo (unit tier, `TMPDIR=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/`, `tmp/1000-undo-tests.log`), run together:

- `workflow-shape.test.ts`, `local-gate-audit.test.ts`, `status-holes.test.ts`, `sensitive-files.test.ts`, `loops.test.ts`
- the clause tests `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`
- the render snapshots under `.bkit/core/engine/render`

Result: `Test Files 12 passed (12)`, `Tests 1135 passed | 3 skipped (1138)`. The Limits grant test passes.

A targeted pass does not clear the gate.

## Part 4 — Q136 lint fix (owner Q136 A)

Changed only `.bkit/core/engine/commands/workflow/step-table.test.ts`. The `it.each` case "a decision after %s with route %s resumes at %s" now carries the expected step number in each row (9, 9, 10) instead of computing it with a ternary. Rows are objects (`prior`, `route`, `step`, `number`) and the title uses `$prior`, `$route`, `$step`, because an extra array column would be appended to the generated name.

- oxlint before: `step-table.test.ts:477:15: error vitest(no-conditional-in-test): Avoid having conditionals in tests.`
- oxlint after: exit 0, no error.
- Test names (verbose run, before and after, diffed): identical for all 58 tests, including:
  - `a decision after build-plan-verify-holistic with route retry resumes at build-plan-gaps-remediate-holistic`
  - `a decision after build-plan-gaps-remediate-holistic with route retry resumes at build-plan-gaps-remediate-holistic`
  - `a decision after build-plan-verify-holistic with route holistic resumes at build-plan-verify-holistic`
- vitest: `step-table.test.ts` 58 passed (58), exit 0.
- prettier --check: passes.

A targeted pass does not clear the gate. The group gate still has to run and exit 0.

## Part 5 — Q143 lint fix in loops.test.ts (owner Q143 A)

Changed only `.bkit/core/engine/commands/workflow/loops.test.ts`. The test bodies keep their loops, so test names and count stay the same. Each conditional moved out of the test bodies into module-level data or one helper:

- `commitChange(f, changed)` helper holds the `if (changed)` write-and-commit (was 430).
- `postFixWork` lookup replaces `work === "logs" ? "none" : work` (was 468).
- `diffFailureText` lookup replaces `if (baseline === "bad") expect(...)`. The `expect` now always runs: `bad` expects the diff-failure text, `missing` expects `""` (was 495 and 496).
- `verifyGroup` lookup replaces `loop === "verify" ? { group: 1 } : {}` in two tests (was 514 and 546).

- oxlint before: six errors, all in `loops.test.ts`: `430:9 no-conditional-in-test`, `468:36 no-conditional-in-test`, `495:9 no-conditional-in-test`, `496:11 no-conditional-expect`, `514:50 no-conditional-in-test`, `546:46 no-conditional-in-test`.
- oxlint after: exit 0, no error.
- Test names (verbose run, before and after, diffed): 28 before, 28 after, identical: yes.
- vitest: `loops.test.ts` 28 passed (28), exit 0.
- prettier --check: passes.

A targeted pass does not clear the gate. The group gate still has to run and exit 0.
