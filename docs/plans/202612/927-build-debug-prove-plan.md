<!-- bkit:anchor
baseSha: 42df5887dfdc59b080dea2e14cc1482880b8efdc
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Build and Debug: Prove a Passing Planned Test Red on Older Code Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Today, when a planned test in `/bkit-build` already passes on `HEAD` before `@bkit-build-plan-tasks` runs, `bkit tests red` either accepts the test writer's word (`PASSES — TASK N: ...`, recorded as `passed-accepted` and listed under `## Already landed` in `bkit tests green`) or marks the test `vacuous` (`unproven`, sent to the owner at Step 15 with no evidence whether the test can fail). `/bkit-debug` has the parallel gap: when `@bkit-debug-failure-reproduce` writes a reproducing test that passes on `HEAD` because an earlier commit already fixed the bug, the agent deletes the test and reports `Reproduced: NO`, leaving `debug-summary.md` at `CONCERNS` with no record of the fixing commit and no regression test kept.

Goals:

- Extract a shared older-commit test-execution helper in `.bkit/core/engine/commands/workflow/tests-base.ts` so `bkit tests base`, `bkit tests red` and `bkit tests prove` share one throwaway detached-worktree, dependency-install and `bkit:test:file` JUnit path without touching the branch's own files.
- Allow `@bkit-build-plan-tests` to append `— landed in {sha}` to a `PASSES` line, and run the copied test file in `bkit tests red` against `{sha}^1` so an assertion failure records `red-at-parent`, a load-only failure stays `passed-accepted`, and a pass at `{sha}^1` demotes the test to `vacuous` (`unproven`) with older-commit evidence surfaced in `bkit tests green` and Step 15's `UNPROVEN` Decision Pause.
- Allow `@bkit-debug-failure-reproduce` to report `Reproduced: ALREADY_FIXED` with `Fixed in: {sha}` and keep the candidate test file for an engine check (`bkit tests prove`) before `bkit steps finish`, keeping the regression test and reporting the fixing commit when `{sha}^1` fails on an assertion, or cleaning up the candidate test edits and reporting the older-commit check outcome under `Reproduced: NO` when `{sha}^1` does not fail on an assertion.
- Keep `bkit tests red` interfaces clean alongside `#1062` (code-step re-entry guard at `tests red` entry) by running the older-commit check inside `tests red`'s `PASSES` evaluation during Step 7's tests phase.

**Related Issues:**

- #796 — Run the test writer first and verify each failing test (CLOSED) — https://github.com/cbartens/bkit/issues/796
- #926 — Build: code step refused for a planned test the plan no longer names (CLOSED) — https://github.com/cbartens/bkit/issues/926
- #891 — Build: gate stuck on tests already red on dev, owner accept ignored (CLOSED) — https://github.com/cbartens/bkit/issues/891
- #843 — Friction triage (OPEN) — https://github.com/cbartens/bkit/issues/843
- #1082 — Area: Workflow reviews, gates and checks (OPEN) — https://github.com/cbartens/bkit/issues/1082
- #1080 — How to organise work in the tracker (OPEN) — https://github.com/cbartens/bkit/issues/1080

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a planned or reproducing test passes on the current code, and there is an older commit from before the code it checks existed, the engine runs that test against that older commit:

- **It fails there** → the test is proven: it catches the missing behaviour. Build records it as proven red, not `passed-accepted` or unproven. Debug reports the bug as already fixed in that commit, not as "not reproduced".
- **It passes there too** → the test proves nothing. It stays unproven, and the Step 15 question (or the debug report) says the older-commit check found no failure, so the owner answers knowing that.

### Success Criteria

- A `PASSES` line can name the commit that brought in the code the test checks, and the engine runs the test file (copied from the branch) in a throwaway checkout of that commit's parent.
- A test that fails on an assertion there is recorded as proven red, and `bkit tests green` no longer lists it as `passed-accepted` or unproven.
- A test that only fails to load there (the module it imports did not exist yet) does not count as proof: it stays `passed-accepted` / unproven, the way `red` and `red-not-loaded` are told apart today.
- A test that still passes there stays unproven, and the Step 15 `UNPROVEN` item says the older-commit check ran and found no failure.
- Standard Build recovers evidence for rewritten tests before Step 15 in both ordinary and managed runs. A current pass alone cannot settle a missing proof. Only the owner can waive proof.
- Debug's reproduce step reports an already-fixed bug with the fixing commit, instead of `Reproduced: NO`.

### Process Sketch

- **WHEN** `@bkit-build-plan-tests` writes a planned test that passes on `HEAD`, finds the ancestor commit `{sha}` that introduced the behaviour, and logs ``PASSES — TASK N: `{file}` `{name}`: {reason} — landed in {sha}`` **→ THEN** `bkit tests red` checks out `{sha}^1` in a throwaway worktree, copies `{file}` from the branch without touching the branch checkout, runs `bkit:test:file`, and records `red-at-parent` when the named test fails on an assertion there, so `bkit tests green` treats the test as proven red rather than `passed-accepted` or `unproven`.
- **IF** the copied test file at `{sha}^1` fails only to load (no named `<testcase>` ran because an imported module did not exist yet) or `{sha}^1` cannot execute tests (root or shallow boundary commit, `worktreeInstall` disabled, or `bkit:test:file` absent at `{sha}^1`) **→ THEN** the engine does not count the run as proof: a build test with a `PASSES` reason stays `passed-accepted` with the older-commit detail recorded, and a debug candidate is cleaned up and reported `Reproduced: NO` with that detail.
- **IF** the named test still passes at `{sha}^1` (or `{sha}` is missing or not an ancestor of `HEAD`) **→ THEN** `bkit tests red` records the test `vacuous` (unproven, never `passed-accepted`) so Step 7 retries once on attempt 1 and `bkit tests green` / Step 15's `UNPROVEN` item state that the older-commit check ran and found no failure.
- **WHEN** `@bkit-debug-failure-reproduce` writes a reproducing test that passes on `HEAD`, identifies the fixing ancestor commit `{sha}`, leaves the test on disk and writes `Reproduced: ALREADY_FIXED` with `Fixed in: {sha}` **→ THEN** `bkit tests prove` confirms the test passes on `HEAD` and fails on an assertion at `{sha}^1`, records the proof in `status.jsonl`, keeps the regression test for `bkit steps finish`, and `bkit workflows summary` reports the bug as already fixed in `{sha}` (`PASS`) instead of `Reproduced: NO`.
- **IF** `bkit tests prove` finds that the candidate debug test passes at `{sha}^1` too (or fails only to load) **→ THEN** it removes only the candidate test edits from the working tree, rewrites the reproduce artifact to `Verdict: FAIL` and `Reproduced: NO` with the older-commit check outcome, and `bkit workflows summary` states that the older-commit check ran and found no failure.

#### Recovery for a rewritten planned test

Apply these rules in order when a later task takes over a test and the replacement passes. They take precedence over the ordinary `PASSES` fallback for that test.

1. Preserve the original failure, the test identity and both revisions. Have the Build verifier compare the failed assertion, fixtures and replacement expectations against the same requirement. For example, a typing fix may preserve an assertion that rejected an unwanted side effect. A missing database column can prevent that assertion from running.
2. Reuse recorded evidence only when the original failure demonstrated the intended defect, independent verification confirms equal or stronger coverage of the same behaviour and the replacement passes on the candidate. The engine links the evidence and review to those exact revisions. A changed test invalidates that review.
3. When the earlier evidence is insufficient, use the isolated older-commit check on the replacement and verify it passes on the candidate. Require the intended assertion to fail on the older code. A setup error, unrelated failure, missing case or inconclusive run leaves the proof unresolved. Never rewrite history or backdate a run.
4. Send weakened coverage back for correction and refer changed requirements to the owner. Keep unresolved proof visible at Step 15 even when the test is marked `taken-over`. Reuse verified evidence at ship. A real `TEST EXCEPTION` still needs the owner's reason.
5. In a managed run, use the existing bounded recovery handoff only if the standard workflow cannot proceed. Recovering evidence in Build consumes no manager attempt. A request for a waiver goes to the owner.

### Concrete Example

**Setup:** On one repository where `dev` already carries commit `a1b2c3d` (adding a negative-input guard to `src/clamp.ts` before `clamp.ts` gained its test) and commit `f4e5d6a` (fixing an empty-header bug in `src/parser.ts`), an operator runs `/bkit-build #927` on branch `feat/927-example` (Steps 1-4) and then `/bkit-debug #928 [repro]` for the already-fixed parser report (Step 5).

**Steps:**

1. **Build — passing test logged with commit:** `@bkit-build-plan-tests` writes `clamps negative input to zero` in `src/clamp.test.ts` for Task 2, runs `pnpm bkit:test:file src/clamp.test.ts`, sees it pass on `HEAD`, checks `git log` to find `a1b2c3d`, and appends ``PASSES — TASK 2: `src/clamp.test.ts` `clamps negative input to zero`: negative guard already exists in clamp() — landed in a1b2c3d`` → `bkit steps finish` commits `src/clamp.test.ts`.
2. **Build — parent checkout proves red:** Step 7 runs `bkit tests red` → the engine sees the test pass on `HEAD`, resolves `a1b2c3d` as an ancestor of `HEAD` with parent `9f8e7d6`, creates a detached throwaway worktree at `9f8e7d6`, installs dependencies, copies `src/clamp.test.ts` from `HEAD` into the throwaway worktree, runs `bkit:test:file`, observes `<testcase name="clamps negative input to zero"><failure message="expected -3 to be 0"/></testcase>`, drops the throwaway worktree, and writes `state: "red-at-parent"` (`commit: "a1b2c3d..."`, `parent: "9f8e7d6..."`) on the `build-tests-red` status row, exiting `0`.
3. **Build — audit omits proven test from prompts:** Step 8 and Step 15 run `bkit tests green` → the audit report shows ``red-at-parent (`9f8e7d6`)`` in the `Red` column and `passed` in `Green`, with `clamps negative input to zero` absent from both `## Already landed` and `## Unproven` (`UNPROVEN_TESTS` is empty, so Step 15 pauses for nothing).
4. **Build — hollow test passes at parent too:** Suppose instead `clamps negative input to zero` had asserted `expect(typeof clamp(-3)).toBe("number")`, which passes at `9f8e7d6` too → `bkit tests red` records `state: "vacuous"` with `parentOutcome: "passed"` and exits `1` for Step 7's retry; if still passing at `9f8e7d6` at Step 15, `bkit tests green` lists it in `UNPROVEN_TESTS` with detail stating the older-commit check at `9f8e7d6` (parent of `a1b2c3d`) ran and found no failure, and Step 15's `UNPROVEN` question shows that finding to the owner.
5. **Debug — already-fixed bug proven at parent:** In `/bkit-debug #928 [repro]`, `@bkit-debug-failure-reproduce` writes `src/parser.test.ts` (`parses empty header`), sees it pass on `HEAD`, finds fixing commit `f4e5d6a`, leaves `src/parser.test.ts` on disk, and writes `Reproduced: ALREADY_FIXED`, `Fixed in: f4e5d6a`, ``Tests: `src/parser.test.ts :: parses empty header` `` → `bkit tests prove` runs `src/parser.test.ts` on `HEAD` (pass) and in a throwaway checkout of `f4e5d6a^1` (assertion failure), records the `older-commit-check` row in `status.jsonl`, keeps `src/parser.test.ts`, `bkit steps finish` commits it, Step 3 executes the local gate (confirming pass even when CI evidence was selected), and Step 10's `debug-summary.md` reports `Verdict: PASS` with ``Already fixed in `f4e5d6a` `` instead of `Reproduced: NO`.

**Outcome:** Passing tests backed by an older pre-code or pre-fix commit are mechanically proven by assertion failure on that commit's parent in a throwaway checkout; load-only failures never count as proof; hollow tests that pass on the parent too are exposed to the owner with exact older-commit evidence; and debug runs on already-fixed bugs keep the regression test and report the fixing commit.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The copied test file fails to load at `{sha}^1` because the module it imports was created in `{sha}` (`judgeRed` returns `red-not-loaded`, zero named `<testcase>` entries) | Does not count as proof: in build, a `PASSES` test stays `passed-accepted` (or `unproven` if no `PASSES` reason applies) with detail noting `{sha}^1` failed to load; in debug, `bkit tests prove` cleans up the candidate test edits and sets `Reproduced: NO` noting `{sha}^1` failed to load. |
| The named test still passes at `{sha}^1` (`judgeRed` returns `vacuous`) | Proof fails and refutes the `PASSES` / `Fixed in` claim: build records `state: "vacuous"` (`parentOutcome: "passed"`, never `passed-accepted`), exits `1` for Step 7's retry, and if still unproven at Step 15 surfaces in `UNPROVEN` that the older-commit check ran and found no failure; debug cleans up candidate test edits and reports in `debug-failure-reproduce-*.md` and `debug-summary.md` that the older-commit check ran and found no failure. |
| Step 7 retries `@bkit-build-plan-tests` on an append-only `build-plan-tests-{GROUP}-log.md` after attempt 1's `PASSES ... — landed in {sha}` was demoted to `vacuous` | `@bkit-build-plan-tests` rewrites tests named in the supplied red report even when the log already holds an earlier `PASSES` or `WROTE` line, and `bkit tests red` evaluates the latest `PASSES` / `WROTE` entry in log order rather than the stale attempt-1 `PASSES` line. |
| `{sha}` does not exist in git or is not an ancestor of `HEAD` (`git merge-base --is-ancestor {sha} HEAD` fails) | Refused as an invalid commit target without creating a worktree: build records `state: "vacuous"` (`parentOutcome: "invalid"`) with detail naming the non-ancestor or missing SHA so Step 7 retries or Step 15 asks the owner; debug cleans up candidate test edits and sets `Reproduced: NO` with the invalid-SHA reason. |
| `{sha}` is an ancestor of `HEAD` but `{sha}^1` is unreachable (root commit or shallow clone boundary) | Treated as inconclusive rather than a refutation: build keeps `state: "passed-accepted"` with detail noting `{sha}` has no reachable parent in this checkout; debug cleans up candidate test edits and sets `Reproduced: NO` noting `{sha}^1` is unreachable. |
| `worktreeInstall` is `false` in `package.json`, `install()` fails at `{sha}^1`, or `bkit:test:file` is undeclared in `{sha}^1`'s `package.json` | Treated as inconclusive (`"inconclusive"`): the throwaway worktree is cleaned up via `withCleanup` / `dropLandTree`, build keeps `passed-accepted` with the reason recorded, and debug cleans up candidate test edits and sets `Reproduced: NO` with the reason recorded. |
| Multiple passing planned tests in one group name the same `{sha}` (including short vs full SHA forms of one commit) | `proveAtParent` resolves each `{sha}` to its 40-char commit and groups by resolved `{sha}^1`, checking out and installing each parent commit at most once and copying/running each distinct test file once in that throwaway tree. |
| A `PASSES` line omits `— landed in {sha}` (behaviour has always existed, no older commit to check) | Engine runs no older-commit checkout (never guesses a commit and never breaks code on purpose); `bkit tests red` records `passed-accepted` as today, while a passing test with no `PASSES` line stays `vacuous` (`unproven`) for the owner at Step 15. |
| `@bkit-debug-failure-reproduce` writes `Reproduced: ALREADY_FIXED` with `Tests: none` or malformed `Tests:` entries, or a named candidate test fails on `HEAD`, fails `bkit:lint:file`, or `bkit:test:file` is undeclared on `HEAD` | `bkit tests prove` skips the parent worktree when `HEAD` validation or script resolution fails, appends an `older-commit-check` row (`outcome: "invalid"` or `"inconclusive"`), cleans up uncommitted candidate test edits, and rewrites the artifact to `Verdict: FAIL`, `Reproduced: NO`, `Fixed in: none`, `Tests: none` with the failure detail. |
| `@bkit-debug-failure-reproduce` edits a tracked test file or creates a new untracked test file (kept self-contained in paths listed under `Tests:`) before `bkit tests prove` finds `{sha}^1` passes | `bkit tests prove` reads raw untrimmed `git status --porcelain=v1 -z` bytes on the `safeRelative`-validated `Tests:` paths (checking both index and working-tree status bytes and respecting `SharedCheckoutRecord` ownership on shared branches), restoring unstaged tracked test edits via `git checkout --` and unlinking newly created untracked candidate test files while leaving pre-Step-5 branch state untouched. |
| `bkit steps finish --step=debug-failure-reproduce` receives an artifact with `Reproduced: ALREADY_FIXED` when no matching proven `older-commit-check` status row exists (or an agent runs `bkit status row --type=older-commit-check`) | `ENGINE_ROW_TYPES` refuses `bkit status row --type=older-commit-check` (naming `tests prove`), and `steps finish` requires an active-run `older-commit-check` row matching the artifact path, resolved `Fixed in:` commit SHA and `outcome === "red"` (`EXIT_INVALID` refusal otherwise). |
| A proven `red-at-parent` test's file is later re-checked by `bkit tests red` (after a handover or another test edit in the same file) with the test's own block unchanged | `standing()` recognises `red-at-parent` in `RED_PROVEN` by matching `blockHash`, skipping a redundant throwaway worktree run and preserving `red-at-parent` in `redEntries()`. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `proveAtParent` rejects a missing or non-ancestor commit SHA (`invalid`) without creating a worktree and marks an ancestor root/shallow commit with no parent `inconclusive` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 1 |
| `proveAtParent` checks out `{sha}^1` once for multiple tests sharing a commit, copies branch test files without modifying the branch checkout, and classifies JUnit assertion failure as `red`, load-only failure as `not-loaded`, and pass as `passed` | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 1 |
| `proveAtParent` returns `inconclusive` and cleans up the throwaway worktree when `worktreeInstall` is `false` or `bkit:test:file` is absent at `{sha}^1` | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 1 |
| `passesLines` parses `PASSES` lines both with and without `— landed in {sha}` while preserving colons and dashes inside the reason text | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `bkit tests red` records `red-at-parent` and exits `0` when a `PASSES ... — landed in {sha}` test fails on an assertion at `{sha}^1`, and `standing()` skips re-running it when its block hash is unchanged | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `bkit tests red` keeps `passed-accepted` when `{sha}^1` fails only to load (`red-not-loaded`) or is `inconclusive` (root commit / no parent) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `bkit tests red` demotes a `PASSES ... — landed in {sha}` test to `vacuous` (exiting `1`, never `passed-accepted`) when the test still passes at `{sha}^1` or `{sha}` is not an ancestor of `HEAD` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `bkit tests red` evaluates the latest `PASSES` or `WROTE` entry on an append-only writer log when Step 7 retries after a refuted `PASSES ... — landed in {sha}` line | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `bkit tests green` omits `red-at-parent` tests from both `alreadyLanded` (`## Already landed`) and `unproven` (`## Unproven`), showing `red-at-parent` in the audit table, and lists a pass-at-parent test in `unproven` stating the older-commit check ran and found no failure | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| Recover a rewritten test from independently verified evidence and invalidate that review when its assertions change. | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| In one audit, distinguish the intended failure from a setup error. Replay the latter test on older code and keep inconclusive evidence unproven. | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `bkit tests prove` is a clean exit-`0` no-op when the reproduce artifact has `Reproduced: YES`, `Reproduced: NO` without `Fixed in:`, or an unfinished or incomplete stub header | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `bkit tests prove` proves `Reproduced: ALREADY_FIXED` when the named test passes on `HEAD` and fails on an assertion at `{sha}^1`, writing the `older-commit-check` status row and keeping the regression test file on disk | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `bkit tests prove` cleans up uncommitted candidate test edits (both new untracked files and unstaged tracked-file edits, preserving leading porcelain spaces) and rewrites the artifact to `Verdict: FAIL` / `Reproduced: NO` with the older-commit check outcome when `{sha}^1` passes or fails only to load | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `bkit tests prove` cleans up candidate test edits and rewrites `Reproduced: ALREADY_FIXED` to `Verdict: FAIL` / `Reproduced: NO` when `Tests:` is `none` or malformed, a named test fails on `HEAD` or `bkit:lint:file`, or `bkit:test:file` is undeclared | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `bkit tests run --ci-run` executes the local gate instead of re-importing the stale CI failure after `debug-failure-reproduce` records `reproduced: "ALREADY_FIXED"` in the active CI generation | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `bkit steps finish --step=debug-failure-reproduce` records `reproduced: "ALREADY_FIXED"` and `fixedIn` only when backed by an active-run `older-commit-check` row matching the artifact and commit, and `status route` treats `ALREADY_FIXED` as reproduced and fix-done for CI selection | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `bkit status row --type=older-commit-check` is refused via `ENGINE_ROW_TYPES` naming `tests prove`, `MARK_ROWS` includes `"older-commit-check"`, and `resumePoint` routes an interrupted Debug run after `ALREADY_FIXED` to `debug-run-tests` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `bkit workflows summary --workflow=debug` reports `Verdict: PASS` naming the fixing commit on `Reproduced: ALREADY_FIXED` instead of `Reproduced: NO`, and includes the older-commit check outcome when `Reproduced: NO` ran an older-commit check that found no failure | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| `bkit-build.md` Step 15 `UNPROVEN` Decision Pause item includes the `UNPROVEN_TESTS` entry's `detail` (surfacing older-commit check results) and `bkit-debug.md` Step 5 runs `tests prove` before `steps finish` and routes `ALREADY_FIXED` cleanly | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Build runs the same evidence checks before escalation in both modes and retains owner authority over waivers. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| `bkit-build-plan-tests.md` and `bkit-debug-failure-reproduce.md` document the `— landed in {sha}` (including red-report retry re-logging) and `ALREADY_FIXED` / `Fixed in: {sha}` contracts while keeping shared instruction clauses in sync | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Item | Kind | Detail |
| --- | --- | --- |
| `PASSES — TASK {N}: \`{file}\` \`{name}\`: {reason} — landed in {sha}` | Extended log-line syntax | Optional `— landed in {sha}` suffix (7–40 hex characters) on `build-plan-tests-{GROUP}-log.md` `PASSES` lines; lines without the suffix stay valid and record `passed-accepted` as before. |
| `"red-at-parent"` (`RedState`) | New status-row enum value | Added to `RedState` and `RED_PROVEN` in `.bkit/core/engine/commands/workflow/tests.ts`, with optional `commit`, `parent`, `parentOutcome` and `parentDetail` fields on `RedTest` entries in `build-tests-red` rows and `red-at-parent (\`{parent7}\`)` in `build-tests-green-*.md`. |
| `bkit tests prove` | New workflow CLI verb | Workflow-only sub-verb on `bkit tests` (`--file`, `--workflow`, `--artifact`), run unconditionally before `bkit steps finish` in Debug Step 5; exits `0` as a no-op (`checked: false`) when no `Fixed in:` commit is claimed or the artifact header is incomplete, and writes an engine-only `older-commit-check` status row (`ENGINE_ROW_TYPES`, `MARK_ROWS`) when it checks `{sha}^1`. |
| `Reproduced: ALREADY_FIXED` and `Fixed in` | Extended Debug reproduce header | Added to `debug-failure-reproduce-{N}.md` (`Reproduced: YES \| NO \| ALREADY_FIXED`, `Fixed in: {sha} \| none`) and `debug-failure-reproduce` `step-done` row `extras` (`reproduced`, `fixedIn`), validated by `bkit steps finish` against the `older-commit-check` status row (Step 5 writes and finishes `debug-failure-reproduce-{N}.md` in one turn, so requiring `Fixed in` causes no in-flight upgrade drift). |
| `proveAtParent` | New internal engine export | Exported from `.bkit/core/engine/commands/workflow/tests-base.ts` for `tests.ts` (`tests red` and `tests prove`); not a public consumer API. |

No existing CLI flags, exit codes or consumer `package.json` scripts break, and no consumer install migration is required (`bkit upgrade` delivers the updated engine, workflows and prompts).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** The five owner decisions from 2026-11-12 in the issue body remain fixed constraints: the engine runs the older-commit check reusing the throwaway-worktree runner; the test-writing or bug-reproducing agent names the commit; only a failed assertion on the named test counts as proof while a load error does not; breaking code on purpose is out of scope; and only Build and Debug need this check because Design, Plan and Ship have no test-first step → if another workflow later adds a test-first step, it must call the same engine helper.
- **Assumption:** Copying only the named branch test files into the parent commit's throwaway checkout suffices for tests whose task did not create a brand-new shared test helper file in the same step → if a passing test imports a newly created test helper file that did not exist at the parent commit, the parent run will fail to load (`not-loaded`) and fall back to `passed-accepted` (build) or `Reproduced: NO` (debug) rather than producing a false red proof.
- **Assumption:** Keeping a proven already-fixed reproducing test committed on the branch in Debug (and routing through Step 3's local gate to Step 10 Summary) is desired so the already-fixed bug gains regression coverage alongside the report naming the fixing commit → if the owner prefers Debug never to commit a test when no code fix is needed, `bkit tests prove` would instead delete the test after proving it and route straight to Step 10.
- **Q1 — Commit log format and ancestry check:** How should the test-writing agent record the commit that introduced the existing behaviour, and what should the engine verify about that commit before checking out its parent? → Owner confirms at plan review, or the plan uses the default below.
  - A) Append a commit suffix at the end of the existing passing-test log line, and verify in the engine that the commit exists and is an ancestor of the current branch without requiring the commit to touch a file listed on the plan task — keeps one atomic log line per test and catches commits from helper modules the plan task did not list, while rejecting fabricated or off-branch commits.
  - B) Append a commit suffix on the same log line, and also require the commit to touch at least one file named on the plan task — rejects unrelated ancestor commits up front, but falsely rejects valid commits when the existing guard lives in a shared helper file the task did not list.
  - C) Write a separate commit log line paired with the passing-test log line — leaves existing log-line parsing untouched, but introduces pairing and ordering mismatches across retries and handovers.
  - Recommended: A) Append a commit suffix on the same log line and check ancestry only — an assertion failure at the parent commit paired with a pass on the current branch already proves the commit changed the tested behaviour, whereas requiring file overlap rejects real fixes in helper modules. Specifically, the writer logs ``PASSES — TASK {N}: `{file}` `{name}`: {reason} — landed in {sha}`` and `proveAtParent` verifies `git merge-base --is-ancestor {sha} HEAD`.
  - Default if unanswered: the plan assumes A
- **Q2 — Engine commit discovery when no commit is named:** When the test-writing agent explains why a planned test passes without naming a commit, should the engine search commit history on its own or skip the older-commit check? → Owner confirms at plan review, or the plan uses the default below.
  - A) Run the older-commit check only when the agent names a commit — honours the division where the agent investigates history and the engine executes checks, and avoids slow throwaway dependency installs on guesses that fail on formatting commits or behaviour that has always existed.
  - B) Fall back to checking the parent of the latest commit touching files named in the reason — might prove a few extra tests when an agent forgets the suffix, but frequently picks a formatting or unrelated commit where the test still passes and falsely marks a valid guard test as hollow.
  - Recommended: A) Run the older-commit check only when the agent names a commit — the agent already reads the code to explain why the test passes, so having the agent look up and record the commit avoids false refutations from unrelated history commits and avoids wasted throwaway dependency installs (`bkit-build-plan-tests.md` and `bkit-debug-failure-reproduce.md`).
  - Default if unanswered: the plan assumes A
- **Q3 — Where the older-commit check runs in Build:** Should Build run the older-commit check during the group test-recording step right after tests are written, or as a separate command right before the final summary step? → Owner confirms at plan review, or the plan uses the default below.
  - A) Run the older-commit check inside the group test-recording command right after the test-writing agent finishes — catches hollow tests immediately so the test-writing agent gets its normal one-shot retry before any task code runs, stores the proof in the single red record that group verification and the final audit both read, and stays cleanly compatible with the code-step re-entry guard.
  - B) Run a separate older-commit check command at the end of the build before the final summary — leaves the per-group red command smaller, but delays hollow-test detection until all code, verification and review steps have already run and prevents the test writer from retrying.
  - Recommended: A) Run the check inside the group test-recording command — early detection lets the group test step retry hollow tests before code execution, and recording the state in one place avoids a second status record for group verification, final audit and brief generation (`bkit tests red` in `tests.ts`, compatible with `#1062`).
  - Default if unanswered: the plan assumes A
- **Q4 — Scope of engine test execution in Debug:** Should Debug run an engine check only when the reproduction agent names a fixing commit for a passing test, or move every normal failing bug reproduction under an engine test-recording command too? → Owner confirms at plan review, or the plan uses the default below.
  - A) Add an engine older-commit verification command for already-fixed candidates while keeping normal failing bug reproductions on the existing gate run — satisfies the rule that the engine, never an agent, runs and records the older-commit check, without breaking normal end-to-end, shell or soak reproductions that the gate run already records.
  - B) Move all normal failing bug reproductions in Debug under the single-file test-recording command as well — unifies Build and Debug test recording, but breaks Debug reproductions in repositories without a single-file test script or at end-to-end and shell tiers that the single-file check excludes.
  - Recommended: A) Run the engine verification command on already-fixed candidates and keep normal failing reproductions on the gate run — an unconditional engine check in the reproduce step exits cleanly as a no-op when no fixing commit is named and enforces status-log proof whenever an already-fixed bug is claimed (`bkit tests prove` before `bkit steps finish` in `bkit-debug.md`).
  - Default if unanswered: the plan assumes A
- **Q5 — Recorded state name and audit report display:** What state name should the status log store for a test proven failing on an older commit's parent, and how should the test-first audit report present it? → Owner confirms at plan review, or the plan uses the default below.
  - A) Record a dedicated parent-red state name in the proven set and show it with the short parent commit in the audit table while omitting the test from both the already-landed list and the unproven list — distinguishes a test proven by assertion failure on older code from both unverified writer explanations and current-branch failures, with zero extra owner prompts.
  - B) Reuse the existing red state name with an optional commit field — avoids adding a union member, but hides in status logs and audit tables whether a test failed on the current branch before task code or on an older commit's parent because the task code had already landed.
  - Recommended: A) Record a dedicated parent-red state and display the short parent commit in the audit table — keeping a separate state makes it clear in the run log and audit reports that the test was proven by failing on older code rather than failing on the current branch, while still counting it as proven so it stays out of both the already-landed list and the unproven owner prompt (`"red-at-parent"` in `RedState` and `RED_PROVEN` in `tests.ts`, rendered as ``red-at-parent (`{parent7}`)`` in `build-tests-green-*.md` and omitted from `alreadyLanded` and `unproven`).
  - Default if unanswered: the plan assumes A

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Why rejected or chosen |
| --- | --- |
| **Chosen:** Extract `proveAtParent` in `tests-base.ts`, run Build's check inside `bkit tests red` on `PASSES ... — landed in {sha}`, and run Debug's check via `bkit tests prove` before `steps finish` | Reuses one detached-worktree + `install()` + `runTestFile` implementation, batches by resolved parent SHA, gives hollow tests an immediate Step 7 retry in Build, keeps one `build-tests-red` status source for `tests green` and `context brief`, and enforces engine status-row proof in Debug without forcing E2E or shell reproductions through `bkit:test:file`. |
| **Rejected:** Run a separate Build older-commit verb right before Step 15's `bkit tests green` | Discovers a hollow test that still passes at `{sha}^1` only after all code, verify, holistic and challenge steps have finished, forfeiting Step 7's retry and splitting red provenance across two status-row types. |
| **Rejected:** Have the engine guess a commit from `git log` when a `PASSES` line names none | Violates the owner's 2026-11-12 division (agent chooses the commit, engine runs it) and frequently picks formatting or refactor commits whose parent still passes, causing slow throwaway `pnpm install` runs and false hollow-test failures. |
| **Rejected:** Require `{sha}` to touch a file listed in the plan task's `CREATE` / `UPDATE` / `READ` fields | Falsely rejects valid commits when the behaviour already lives in a shared helper or validator imported by the task's target file; assertion failure at `{sha}^1` paired with pass at `HEAD` already proves behavioural causality. |
| **Rejected:** Move all Debug reproductions (`Reproduced: YES` included) under `bkit tests red` | Breaks `/bkit-debug` reproductions in repositories without `bkit:test:file` or at E2E / shell tiers that Step 3's `bkit tests run` gate already records. |

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Proving a passing test whose guarded behaviour has always existed (no pre-code commit) by mutating or breaking branch or throwaway source code on purpose | Explicitly excluded by `#927` § Constraints and non-goals and the owner's 2026-11-12 decision; none of the Success Criteria, Acceptance Scenario outcomes or Derived Test Matrix rows needs code mutation, and such tests continue to surface at Build Step 15 `UNPROVEN` | `docs/deferrals.jsonl` (`927-mutation-testing-for-always-existed-code`, `reason: "scope-declared"`) |
| Moving normal failing Debug reproductions (`Reproduced: YES`) under an engine single-file JUnit runner (`bkit tests red` / `bkit:test:file`) | None of the Success Criteria, Acceptance Scenario outcomes or Derived Test Matrix rows needs changing normal failing reproductions; Debug reproductions span end-to-end, shell and soak suites and repositories without `bkit:test:file`, so a tier-aware engine reproduction runner is plan-sized (`own-cycle`) | `docs/deferrals.jsonl` (`927-debug-engine-runner-for-normal-reproductions`, `reason: "own-cycle"`) |
| Automatically discovering and copying newly created sibling test-helper files alongside named test files into `{sha}^1`'s throwaway worktree | Success Criterion 1 specifies copying the named test file, and missing newly created helper files cleanly fail to load (`not-loaded`) and fall back without false proof; stack-agnostic helper discovery or manifest support across languages is plan-sized (`own-cycle`) | `docs/deferrals.jsonl` (`927-auto-copy-sibling-test-helpers-to-parent-worktree`, `reason: "own-cycle"`) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Refuse `bkit tests red` calls made after a group's code step (`build-plan-tasks`, `build-plan-gaps-remediate`) has started when no tests step is open | `#1062 — A code step can re-record its own rewritten test with bkit tests red` (OPEN — https://github.com/cbartens/bkit/issues/1062) | `.bkit/core/engine/commands/workflow/tests.ts` (`testsRedVerb` entry) | Keep separate in `#1062 — A code step can re-record its own rewritten test with bkit tests red` (https://github.com/cbartens/bkit/issues/1062) — this plan's `PASSES` parent check sits cleanly downstream of `testsRedVerb`'s entry checks so neither blocks or rewrites the other. |
| Consolidate Build's four planned-test lock mechanisms into one planned-test lock | `#1002 — Build: one planned-test lock instead of four mechanisms` (OPEN — https://github.com/cbartens/bkit/issues/1002) | `.bkit/core/engine/commands/workflow/tests.ts` (`RED_PROVEN`, `lockBaselines`, `tests green`), `steps.ts`, `bkit-build.md`, `.bkit/core/.bkit/workflows.md`, `docs/testing.md` | Keep separate in `#1002 — Build: one planned-test lock instead of four mechanisms` (https://github.com/cbartens/bkit/issues/1002) and coordinate rebase/merge order. |
| Prevent Build and Debug fixes from going green by weakening tests | `#1025 — Build and debug: a fix cannot go green by weakening a test` (OPEN — https://github.com/cbartens/bkit/issues/1025) | `.bkit/core/engine/commands/workflow/tests.ts` (`tests green` / `red-not-loaded` reporting), `steps.ts`, `bkit-build.md`, `bkit-debug.md` | Keep separate in `#1025 — Build and debug: a fix cannot go green by weakening a test` (https://github.com/cbartens/bkit/issues/1025), which has its own blocking prerequisite chain. |
| Move Build Decision Pause answer routing into the engine | `#1001 — Build: the engine routes the Decision Pause answer` (OPEN — https://github.com/cbartens/bkit/issues/1001) | `.bkit/core/workflows/bkit-build.md` (`PAUSE_QUESTION = UNPROVEN` Decision Pause region) and `.bkit/core/engine/commands/workflow/summary.ts` | Keep separate in `#1001 — Build: the engine routes the Decision Pause answer` (https://github.com/cbartens/bkit/issues/1001). |
| Harden helper fallback timers and gate retries under machine load | `#1052 — Helper timers and build gates fail under machine load` (OPEN — https://github.com/cbartens/bkit/issues/1052) | `.bkit/core/engine/commands/workflow/junit.ts` (`reportFailures` ordering) alongside Task 1's pure JUnit classifier move | Keep separate in `#1052 — Helper timers and build gates fail under machine load` (https://github.com/cbartens/bkit/issues/1052) and leave `reportFailures` untouched in Task 1. |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [x] **User Input** — validated against a schema in the handler: commit SHAs parsed from agent logs/artifacts are restricted to `/^[0-9a-f]{7,40}$/i` and verified via `runGit(top, ["rev-parse", "--verify", ...])` and `runGit(top, ["merge-base", "--is-ancestor", ...])` (argv array, never shell-interpolated); test file paths are validated via `safeRelative` (no absolute paths, drive letters or `..` segments) and checked to stay inside the repository root before copying into the throwaway worktree or cleaning up candidate edits.
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** the packages are declared, and the manifest and lockfile are in sync (`package.json` and `pnpm-lock.yaml`, zero new dependencies required).
- [x] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`; `pnpm bkit:deps:outdated` reports minor/major dev-only updates on `vitest`, `oxlint`, `prettier`, `@types/node` and `vite`, none blocking engine TypeScript or Vitest runs).
- [x] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [x] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`.
- [x] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read (`554-red-green-judged-by-junit-named-test`, `554-test-first-scope`, `554-bkit-test-file-not-seeded`, `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`, `test-suite-guard-reasons`, `test-suite-guard-reasons-2`).
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index (a missing or starter-only document never stops the plan), and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [x] **Prerequisite Plans:** `None` (`#1062` is orthogonal: its entry guard sits at the top of `bkit tests red` before test execution, whereas this plan's older-commit check runs inside `PASSES` evaluation during Step 7's legitimate tests-step red run).

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, tokens or environment variables.
- [x] **Schema State:** the checkout record state is confirmed against `docs/data-schema.md` (`status.jsonl` event logs under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`; no database tables).
- [x] **Architecture & UI:** the topology is checked against `docs/architecture.md` (`.bkit/core/engine/commands/workflow/`, `.bkit/core/prompts/`, `.bkit/core/workflows/`), with no UI surface (`docs/design.md` not applicable).
- [x] **Observability:** logs, audit tables and traces follow `docs/observability.md` (existing `[bkit-tests]` stderr prefix via `ctx.log`; single JSON/text emission on stdout).
- [x] **Deployments & Setup:** release, CI and branch behaviour follows `docs/deployments.md` (`dist/` compiled alongside `.bkit/core/engine/` edits, host mirrors synced via `upgrade`), with no local-setup changes.
- [ ] **Notifications:** Not applicable — no alerts or toasts.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [x] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [x] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [x] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine command, prompt and workflow placement | `docs/architecture.md` § Package boundaries, § File placement | covered | None. |
| technology | `docs/technology.md` | yes — TypeScript engine build, Vitest tiers and mirror conventions | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| security | `docs/security.md` | yes — CLI argument, git ref and repo-relative path validation | `docs/security.md` § Input validation, § Untrusted Content & Prompt Injection | covered | Validate commit refs with `git rev-parse --verify` + `--is-ancestor` (passing argv arrays via `runGit`, never shell strings) and paths via `safeRelative`. |
| testing | `docs/testing.md` | yes — tier boundaries (`Unit`, `Integration`) and `bkit:test:file` JUnit contract | `docs/testing.md` § Tiers this project has, § Where tests live, § Test reports, § Running locally | partial | `docs/testing.md` covers `bkit:test:file` JUnit output but not older-commit parent proof; Task 5 updates `docs/testing.md` alongside `.bkit/core/.bkit/{workflows,prompts,cli}.md`. |
| components | `docs/components.md` | yes — Build and Debug workflow responsibilities | `docs/components.md` § Primary workflows, § Component breakdown | covered | None. |
| capabilities | `docs/capabilities.md` | yes — single-owner capability, module graph and import-time side-effect rules | `docs/capabilities.md` § Reading the register, § Register | partial | Keep throwaway checkout test execution in `tests-base.ts` with zero module-scope side effects, and refresh `docs/capabilities.md` in Task 5 via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` so `pnpm bkit:graph:check` passes on the moved `junit.ts` / `tests-base.ts` / `tests.ts` symbols and edges. |
| data-schema | `docs/data-schema.md` | yes — `status.jsonl` checkout records | `docs/data-schema.md` § Checkout records; `.bkit/jsonl.md` § Read Idiom | covered | None. |
| observability | `docs/observability.md` | yes — `[bkit-<noun>]` stderr log format and `status-holes` completeness check | `docs/observability.md` § Signals, § Log Format, § `[bkit-status-holes]` prefix | covered | Run `bkit tests prove` unconditionally in Debug Step 5 so `bkit completeness check` observes no unexercised call holes. |
| deployments | `docs/deployments.md` | yes — compiled `dist/` and pre-push gate chain | `docs/deployments.md` § Environments, § Release path | covered | None. |
| design | `docs/design.md` | no — CLI, engine and markdown instruction changes only, no UI | `none` | none | None. |
| noise | `docs/noise.md` | no — no log-level or alert downgrade | `none` | none | None. |
| setup | `docs/setup.md` | no — no new prerequisites, services or env vars | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit uses checkout files rather than an application database (`docs/data-schema.md`). This change extends the existing per-feature `status.jsonl` event log (`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`) and markdown step artifacts without altering any shared JSONL telemetry ledger schema in `.bkit/jsonl.md`.

### Data Schema Usage

- **Input (Read):** `status.jsonl` rows (`workflow-started`, `runtime-resolved`, `step-done` for `build-group-start`, `build-tests-red`, `debug-failure-reproduce`, and `older-commit-check`), `build-plan-tests-{GROUP}-log.md` (`PASSES` lines), and `debug-failure-reproduce-{N}.md` (`Reproduced`, `Fixed in`, `Tests` header fields).
- **Output (Write):** `status.jsonl` `step-done` rows for `build-tests-red` (extended `RedTest` entries), `older-commit-check` event rows written by `bkit tests prove`, and `step-done` rows for `debug-failure-reproduce` (`reproduced`, `fixedIn` in `extras`).

### Data Schema Changes

- **MODIFY:** `status.jsonl` `build-tests-red` `tests[]` (`RedTest` in `.bkit/core/engine/commands/workflow/tests.ts`) — `state` union adds `"red-at-parent"`; optional fields `commit` (string), `parent` (string), `parentOutcome` (`"red" | "passed" | "not-loaded" | "inconclusive" | "invalid"`), and `parentDetail` (string).
- **ADD:** `status.jsonl` `older-commit-check` event row (`type: "older-commit-check"`, `workflow`, `at`, `step: "debug-failure-reproduce"`, `artifact`, `commit`, `parent`, `outcome: "red" | "passed" | "not-loaded" | "inconclusive" | "invalid"`, `detail`, `tests`), written exclusively by `bkit tests prove` (guarded in `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`, skipped as a non-boundary mark in `MARK_ROWS` in `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs`) and read by `bkit steps finish` and `bkit workflows summary`.
- **MODIFY:** `status.jsonl` `debug-failure-reproduce` `step-done` row `extras` (`.bkit/core/engine/commands/workflow/steps.ts` and `Step` in `.bkit/core/engine/ledgers/status.ts:277-296`) — `reproduced` accepts `"ALREADY_FIXED"` alongside `"YES"` and `"NO"`, plus optional `fixedIn?: string` beside `reproduced?: string`.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Throwaway detached-worktree parent checkout, dependency install and single-file JUnit test execution | `.bkit/core/engine/commands/workflow/tests-base.ts` | `git grep -n "testsBaseVerb\|worktree.*detach\|runTestFile"` in `.bkit/core/engine/`; read `tests-base.ts`, `junit.ts` and `docs/capabilities.md` | `tests-base.ts` (`testsBaseVerb`, `safeRelative`) already runs detached worktrees (`runGit` `worktree add --detach`), `copyListed`, `bkit:test:file` check, `install(..., { preferOffline: true })`, `runTestFile`, and `withCleanup` / `dropLandTree`, missing arbitrary commit-parent targeting, branch test-file copy and JUnit named-case assertion vs load-failure classification | EXTEND | Extract shared checkout runner and export `proveAtParent` in `tests-base.ts` so `tests base`, `tests red` and `tests prove` share one implementation |
| Build `PASSES` commit parsing, `red-at-parent` recording, `tests green` audit reporting, `bkit tests prove` sub-verb and `bkit tests run` CI-fixed check | `.bkit/core/engine/commands/workflow/tests.ts` | `git grep -n "PASSES_LINE\|RED_PROVEN\|testsRedVerb\|testsGreenVerb\|ciGeneration"` in `.bkit/core/engine/`; read `tests.ts` | `tests.ts` (`passesLines`, `RedState`, `RED_PROVEN`, `judgeRed`, `testsRedVerb`, `testsGreenVerb`, `writeRedReport`, `writeAuditReport`, `testsCommand`) owns all test-first parsing, JUnit red/green judgement, CI-round `tests run` gating and `bkit tests` sub-verbs | EXTEND | Export and extend `passesLines` (last-match lookup), `RedState`, `RED_PROVEN`, `testsRedVerb`, `testsGreenVerb` and `tests run` (`fixed` check), and register `prove` on `testsCommand` in `tests.ts` |
| Debug `steps finish` validation of `Reproduced: ALREADY_FIXED`, `ENGINE_ROW_TYPES` / `MARK_ROWS` registration, `resumePoint` and `status route` CI flags | `.bkit/core/engine/commands/workflow/steps.ts` | `git grep -n "debug-failure-reproduce\|ciReproduced\|ENGINE_ROW_TYPES\|MARK_ROWS\|resumePoint"` in `.bkit/core/engine/` and `scripts/harvest/`; read `steps.ts`, `status.ts`, `ledgers/status.ts`, `step-table.ts` and `run-facts.ts` | `steps.ts:1587` extracts `fields.Reproduced`, `ledgers/status.ts:485` and `status.ts:1024` guard engine-only status rows, `run-facts.ts:367` and `bkit-harvest.mjs:1551` list non-step `MARK_ROWS`, `step-table.ts:353` computes `resumePoint`, and `status.ts:340` computes `ciFixDone` / `ciReproduced` | EXTEND | Validate `Reproduced: ALREADY_FIXED` against the active-run `older-commit-check` row in `steps.ts`, add `"older-commit-check"` to `ENGINE_ROW_TYPES` and both `MARK_ROWS` sets, route `resumePoint` on `ALREADY_FIXED` to `debug-run-tests`, and treat `ALREADY_FIXED` as `ciReproduced` + `ciFixDone` in `status.ts` |
| Build taken-over summary wording and Debug summary reporting for `ALREADY_FIXED` and older-commit check outcomes | `.bkit/core/engine/commands/workflow/summary.ts` | `git grep -n "handedWords\|debug-failure-reproduce\|notReproduced"` in `.bkit/core/engine/commands/workflow/summary.ts`; read `summary.ts` | `summary.ts` (`handedWords` at `:23`, `reproduce` / `notReproduced` handling at `:518-521`, `:615`, `:743`) already renders test-takeover states and Debug reproduce outcomes | EXTEND | Include `"red-at-parent"` in `handedWords` and render `Already fixed in \`{sha}\`` (`PASS`) or the older-commit check detail on `Reproduced: NO` in `summary.ts` |
| Agent and workflow instructions, shared instruction index, CLI/workflow/prompt catalogs, capability register and testing docs | `.bkit/core/prompts/bkit-build-plan-tests.md` | `git grep -n "PASSES\|Reproduced\|UNPROVEN\|tests prove"` across `.bkit/core/{prompts,workflows,.bkit}/`, `.bkit/instructions.md` and `docs/testing.md` | `bkit-build-plan-tests.md`, `bkit-debug-failure-reproduce.md`, `bkit-build.md`, `bkit-debug.md`, `.bkit/instructions.md`, `.bkit/core/.bkit/{workflows,prompts,cli}.md`, `docs/capabilities.md` and `docs/testing.md` own the live agent contracts and docs | EXTEND | Update those existing prompt, workflow, instruction-index and doc files in place, run `pnpm cli:sync` and `bkit-graphify.sh`, and re-render host mirrors via `upgrade` |

## Architecture & Component Changes

All changes extend existing modules in `.bkit/core/engine/commands/workflow/`, `.bkit/core/engine/ledgers/`, `scripts/harvest/`, `.bkit/core/prompts/`, `.bkit/core/workflows/`, `.bkit/instructions.md`, `.bkit/core/.bkit/`, `docs/capabilities.md` and `docs/testing.md`, keeping `junit.ts` and `tests-base.ts` free of circular imports from `tests.ts`.

**Ledger rows:** `927-prove-at-parent-shared-in-tests-base`, `927-tests-red-inline-parent-proof-and-red-at-parent-state`, `927-debug-tests-prove-engine-check-for-already-fixed`, `927-mutation-testing-for-always-existed-code`, `927-debug-engine-runner-for-normal-reproductions`, `927-auto-copy-sibling-test-helpers-to-parent-worktree`

### Database Migrations

None — bkit has no database tables or SQL migrations (`docs/data-schema.md`).

### Engine & Workflow Changes

Summary of component changes across the engine (`junit.ts`, `tests-base.ts`, `tests.ts`, `steps.ts`, `ledgers/status.ts`, `status.ts`, `step-table.ts`, `run-facts.ts`, `summary.ts`), harvest parity (`scripts/harvest/bkit-harvest.mjs`), specialist prompts (`bkit-build-plan-tests.md`, `bkit-debug-failure-reproduce.md`), workflows (`bkit-build.md`, `bkit-debug.md`), instruction index and catalogs:

#### [MODIFY] `.bkit/core/engine/commands/workflow/junit.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/junit.ts` exists (`:1-204`).
- Move pure JUnit named-case classification (`isNamedCase`, `judgeRed`, `judgeGreen`, `JudgedRed`) into `junit.ts` (defining `JudgedRed` directly as `"red" | "red-not-loaded" | "vacuous" | "missing" | "no-report"` with zero imports from `tests.ts` to prevent ESM temporal-dead-zone cycles, and re-exporting from `tests.ts` so existing callers such as `test-file-script.integration.test.ts` keep their import unchanged), leaving `reportFailures` untouched.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/tests-base.ts` exists (`:1-319`).
- Extract the internal detached-worktree setup helper (detached `git worktree add`, `copyListed`, `bkit:test:file` script check, `install(..., { preferOffline: true })`, `withCleanup` + `dropLandTree`) so both `testsBaseVerb` and the new exported `proveAtParent(top, requests, log)` share it, creating and removing `proveAtParent`'s per-file JUnit/log temp directory inside `withCleanup` so no temp files leak.
- `proveAtParent` validates each commit ref matches `/^[0-9a-f]{7,40}$/i`, resolves `{sha}^{commit}` and checks `git merge-base --is-ancestor {resolved} HEAD` (marking missing, malformed or non-ancestor SHAs `"invalid"` with a specific detail string without creating a worktree), then resolves `{resolved}^1^{commit}` (marking root or shallow-boundary commits `"inconclusive"`).
- Groups valid requests by resolved 40-char parent SHA so one throwaway worktree and `install()` serves all tests naming the same commit; validates each test path via `safeRelative` and copies the current branch file (`fs.copyFileSync` into `{tmp}/{rel}` after `fs.mkdirSync` inside `{tmp}`, verifying `path.resolve(tmp, rel)` stays inside `tmp`), runs `runTestFile`, and maps `judgeRed` (`"red"` → `"red"` with failure detail, `"red-not-loaded"` → `"not-loaded"`, `"vacuous"` → `"passed"`, `"missing"` / `"no-report"` → `"inconclusive"`). Never modifies the branch checkout.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/tests.ts` exists (`:1-3449`).
- Export `passesLines` (`:2023`) and extend `PASSES_LINE` / `passesLines` (`:2007-2030`) to parse an optional trailing `[—–-]+\s*landed in\s+([0-9a-f]{7,40})\s*$` suffix into `commit?: string` while keeping `reason` trimmed of the suffix.
- Add `"red-at-parent"` to `RedState` (`:333`) and `RED_PROVEN` (`:376`), and add optional `commit?: string`, `parent?: string`, `parentOutcome?: "red" | "passed" | "not-loaded" | "inconclusive" | "invalid"`, and `parentDetail?: string` to `RedTest` (`:346`). Count `"red-at-parent"` under `Red:` in `writeRedReport` (`:2062`).
- Make `testsRedVerb.run` (`:2725`) `async` so it can `await proveAtParent(...)`. Parse both `PASSES` and `WROTE` writer-log entries in log order per `(task, test, name)` so a later `WROTE` line clears any earlier refuted `PASSES` entry and a later `PASSES` line supersedes an earlier one on Step 7 retries, collect passing tests whose active `PASSES` entry carries `commit`, run `proveAtParent` once across them, and map each result:
  - `"red"` → `state = "red-at-parent"`, `commit`, `parent`, `parentOutcome = "red"`, `parentDetail`, detail naming `{parent7}` (parent of `{commit7}`) and the failing assertion message.
  - `"not-loaded"` or `"inconclusive"` → `state = "passed-accepted"`, `reason = accepted.reason`, `commit`, `parent`, `parentOutcome`, `parentDetail`, detail noting `{parent7}` failed to load or could not run so it was not promoted to `red-at-parent`.
  - `"passed"` or `"invalid"` → `state = "vacuous"` (never `passed-accepted`), `commit`, `parent`, `parentOutcome`, `parentDetail`, detail stating ``passes on HEAD, and the older-commit check against `{parent7}` (parent of `{commit7}`) ran and found no failure (the test passed there too)`` (or the exact `invalid` SHA reason), so `gaps` includes the test (`tests red` exits `1` for Step 7's attempt-1 retry).
- In `testsGreenVerb` (`:3226-3237`) and `writeAuditReport` (`:2130-2187`): `"red-at-parent"` is in `RED_PROVEN` and not `"passed-accepted"`, so it is omitted from both `alreadyLanded` (`## Already landed`) and `unproven` (`## Unproven`), and its `AuditRow.red` cell shows ``red-at-parent (`{parent7}`)``; a `vacuous` entry with `parentOutcome === "passed"` or `"invalid"` passes `parentDetail` (or formatted older-commit detail) into `noRed(...)` (`unproven[].detail`) instead of the generic `left it as vacuous` text.
- In `testsCommand.verbs.run` (`:2355-2360`), treat `s.step === "debug-failure-reproduce" && s.reproduced === "ALREADY_FIXED"` (in `active.ciGeneration`) alongside `["debug-failure-remediate", "debug-failure-soak"]` as `fixed`, so Step 3 executes the local gate after `ALREADY_FIXED` instead of re-importing the stale CI `FAIL`.
- Add `prove` sub-verb (`bkit tests prove --file --workflow --artifact`) on `testsCommand` (`:2206`):
  - No-ops cleanly (`{ checked: false }` and exit `0`) when `--artifact` is missing/empty, fails `readHeader` (unfinished stub or missing verdict separator), or has `Reproduced` != `ALREADY_FIXED` with `Fixed in` `none` or absent (leaving malformed/incomplete header reasks to `steps finish`).
  - When `Reproduced` = `ALREADY_FIXED` (or `Fixed in` is a non-`none` value), parses `Tests` (`path :: test name` pairs), inspects candidate test paths via a raw untrimmed `spawnSync("git", ["status", "--porcelain=v1", "-z", "--", ...])` reader (never `runGit` / `.trim()`, preserving leading status spaces and checking both index and working-tree status bytes plus `SharedCheckoutRecord` ownership), checks `resolveGate(top, [BKIT_TEST_FILE_SCRIPT])` (`outcome: "inconclusive"` if undeclared), runs `bkit:lint:file` (if declared) and `runTestFile` on `HEAD` to verify `Tests:` is non-empty/well-formed and every named test passes on `HEAD`, then calls `proveAtParent` for `{sha}`.
  - Appends one `older-commit-check` row to `--file` (`status.jsonl`) recording `artifact`, `commit`, `parent`, `outcome` and `detail`.
  - When every named test passes on `HEAD` and returns `"red"` at `{sha}^1`: appends `## Older-Commit Check` proof details to `--artifact`, keeps candidate test files on disk, emits `{ checked: true, proven: true, reproduced: "ALREADY_FIXED", fixedIn, parent }`, and exits `0`.
  - Otherwise (malformed/`none` `Tests:`, `HEAD` test or lint failure, missing `bkit:test:file`, or any test returning `"passed"`, `"not-loaded"`, `"inconclusive"` or `"invalid"` at `{sha}^1`): restores unstaged tracked candidate test edits (`git checkout --` only when working-tree-modified without pre-existing shared-checkout ownership conflicts) and unlinks newly created untracked candidate test files in `Tests:` (never touching paths outside `safeRelative` repo test files), rewrites `--artifact`'s header to `Verdict: FAIL`, `Reproduced: NO`, `Fixed in: none` and `Tests: none`, appends the older-commit check outcome to `## Reproduction`, emits `{ checked: true, proven: false, reproduced: "NO", detail }`, and exits `0`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/prompts/bkit-debug-failure-reproduce.md` (header), and `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`

- **Existence Check:** All eight files exist.
- Declare `Reproduced: YES | NO | ALREADY_FIXED` and `Fixed in: [{sha}. **If** not ALREADY_FIXED → none.]` in `.bkit/core/prompts/bkit-debug-failure-reproduce.md`'s Output format block (keeping `bkit-debug-failure-reproduce.md`'s word count exact by trimming equal words inside its Output format brackets) alongside Task 3 so `promptHeader("bkit-debug-failure-reproduce")` and `readHeader` accept `ALREADY_FIXED` and `Fixed in` in Task 3, and update `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts:317` to include `Fixed in: none` on reproduce fixtures.
- Add `"older-commit-check"` to `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts:485-488` and update `.bkit/core/engine/commands/workflow/status.ts:1024-1028` so `bkit status row --type=older-commit-check` refuses with `EXIT.USAGE` naming `tests prove`.
- Add `"older-commit-check"` to `MARK_ROWS` in both `.bkit/core/engine/commands/workflow/run-facts.ts:367-380` and `scripts/harvest/bkit-harvest.mjs:1551-1564` so step-duration accounting treats `older-commit-check` as a non-boundary mark row in parity with `test-run`.
- In `steps.ts:1587`, when `workflow === "debug" && step === "debug-failure-reproduce"`: validate `fields.Reproduced` is `"YES" | "NO" | "ALREADY_FIXED"`; when `"ALREADY_FIXED"`, require `fields["Fixed in"]` (not `"none"`) and a matching `older-commit-check` row in `status.jsonl` from the active run matching the artifact path, resolved `Fixed in` commit SHA and `outcome === "red"` (refusing unbacked or mismatched `"ALREADY_FIXED"` with `EXIT_INVALID`), store `extras.reproduced = "ALREADY_FIXED"` and `extras.fixedIn = fields["Fixed in"]`, and declare optional `fixedIn?: string` beside `reproduced?: string` on `Step` in `.bkit/core/engine/ledgers/status.ts:277-296`.
- In `status.ts:339-345`, treat `s.step === "debug-failure-reproduce" && s.reproduced === "ALREADY_FIXED"` as satisfying both `ciReproduced` and `ciFixDone`, and in `step-table.ts:400-405` (`resumePoint`), route an active Debug run whose latest completed step is `debug-failure-reproduce` with `reproduced === "ALREADY_FIXED"` to `debug-run-tests` (Step 3) rather than `debug-failure-diagnose` (Step 6).

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/summary.ts` exists (`:23-28`, `:518-522`, `:615`, `:743`).
- In `handedWords` (`:23`), include `state === "red-at-parent"` alongside `"red"` and `"red-not-loaded"` as `"recorded failing"`.
- In `summary.ts:518-522`, read `reproduced` and `fixedIn` from the latest `debug-failure-reproduce` row (and its artifact) plus the latest `older-commit-check` row in `input.rows`:
  - When `reproduced === "ALREADY_FIXED"` (backed by `older-commit-check` `outcome === "red"`): keep `verdict` `PASS` (distinct from a `Reproduced: YES` run that finishes with no fix step, so engine-proven `ALREADY_FIXED` stays `PASS` without concerns), record `debug-failure-reproduce` as resolved / noted with ``Bug already fixed in `{sha}` (proven failing at parent `{parent7}`)`` in the summary markdown, and recommend `/bkit-ship` (since the proven regression test was committed).
  - When `notReproduced` holds and an `older-commit-check` row exists in `input.rows`: push `Reproduced: NO (older-commit check: {detail})` to `concerns` so `debug-summary.md` tells the owner the older-commit check ran and found no failure.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tests.md`, `.bkit/core/prompts/bkit-debug-failure-reproduce.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, and `.bkit/instructions.md`

- **Existence Check:** All five files exist.
- `bkit-build-plan-tests.md` (`:39`, `:78-79`, `:97`, `:121`): update `:78-79` so tests already holding `WROTE` or `PASSES` are skipped unless a supplied red report names them to rewrite (`vacuous`, `missing`, `no-report`, `lint`), and instruct the writer that when a test passes on `HEAD`, it checks `git rev-parse --is-shallow-repository` and `git log -S` / `git log -L` for the commit that introduced the guarded behaviour and appends ` — landed in {sha}` to the `PASSES` line when such a commit exists (omitting the suffix when the behaviour has always existed).
- `bkit-debug-failure-reproduce.md` (`:75-84`): instruct the agent that when all candidate paths pass on `HEAD`, it checks `git log` for a commit `{sha}` that already fixed the reported symptom; if found, keeps the clean passing test self-contained in the file(s) listed under `Tests:` (creating no separate untracked helper files outside `Tests:`) and sets `Verdict: PASS`, `Reproduced: ALREADY_FIXED`, `Fixed in: {sha}` and `Tests:` (leaving the parent-commit run to the engine), else deletes/reverts its test edits and sets `Reproduced: NO` and `Fixed in: none`.
- `bkit-build.md` (`:208`): update the `PAUSE_QUESTION` = `UNPROVEN` item rule so each question states the entry's `detail` from `UNPROVEN_TESTS` (surfacing when the older-commit check ran against `{sha}^` and found no failure).
- `bkit-debug.md` (`:562-576`): in Step 5 sub-step 2, run `"{BKIT}" tests prove --file="{STATUS}" --workflow=debug --artifact="docs/plans/{YYYYMM}/logs/{FID}/debug-failure-reproduce-{NORMAL_ATTEMPT}.md"` unconditionally right before `steps finish` in the same Step 5 sub-step 2 bash block (or re-running both on header reask, preserving sub-step numbering so `.bkit/instructions.md` local order stays stable and a reasked agent emitting `ALREADY_FIXED` still runs `tests prove` before `steps finish`), and in sub-step 3 route `REPRODUCED` = `ALREADY_FIXED` to Step 3 (setting `CI_REPRODUCED` = `true` and `CI_FIX_DONE` = `true` when CI is selected).
- Keep edits across `.bkit/core/prompts/*.md` and `.bkit/core/workflows/*.md` exact word-neutral (`prompts === 80087`, `workflows === 57135`) by trimming matching non-shared filler words in the edited files so `node scripts/gate/bkit-text-ceiling.mjs check` passes unstaged without modifying `scripts/gate/bkit-text-ceiling.json`, update `.bkit/instructions.md` `Local Instructions` blocks for the four edited files, and run `pnpm instructions:sync`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `dist/`, and host mirrors

- **Existence Check:** All five documentation/catalog files, workflow render snapshots, and `dist/` exist.
- Document `red-at-parent`, `PASSES ... — landed in {sha}`, `bkit tests prove`, and Debug `Reproduced: ALREADY_FIXED` across `.bkit/core/.bkit/workflows.md` (§ Test-first and Debug Step 5), `.bkit/core/.bkit/prompts.md` (`bkit-build-plan-tests`, `bkit-build-plan-tasks` `:349`, and `bkit-debug-failure-reproduce` rows), `.bkit/core/.bkit/cli.md` (running `pnpm cli:sync` to sync the generated `<!-- cli:start -->` region alongside prose for `tests red`, `tests green`, `tests prove`), and `docs/testing.md`; refresh `docs/capabilities.md` via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`; rebuild `dist/` (`pnpm build`) and re-render installed mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`), updating `.bkit/core/engine/render/__snapshots__/bkit-{build,debug}.none.txt` (`render/trackers.test.ts`).

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — no existing files, CLI verbs or status-row kinds are deleted; `"passed-accepted"` remains active for `PASSES` lines with no commit suffix or inconclusive/load-only parent runs.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Appended `927-prove-at-parent-shared-in-tests-base`, `927-tests-red-inline-parent-proof-and-red-at-parent-state`, and `927-debug-tests-prove-engine-check-for-already-fixed` during `/bkit-plan`. |
| `docs/deferrals.jsonl` | Appended `927-mutation-testing-for-always-existed-code` (`reason: "scope-declared"`), `927-debug-engine-runner-for-normal-reproductions` (`reason: "own-cycle"`), and `927-auto-copy-sibling-test-helpers-to-parent-worktree` (`reason: "own-cycle"`) during `/bkit-plan`. |
| `.bkit/core/.bkit/workflows.md` | Update § Test-first (`RedState` `"red-at-parent"`, `PASSES ... — landed in {sha}`, pass-at-parent `vacuous` / `UNPROVEN` detail) and Debug Step 5 (`bkit tests prove`, `ALREADY_FIXED`). |
| `.bkit/core/.bkit/prompts.md` | Update `bkit-build-plan-tests`, `bkit-build-plan-tasks` (`red-at-parent` alongside `passed-accepted`), and `bkit-debug-failure-reproduce` catalog rows for `— landed in {sha}` and `Reproduced: ALREADY_FIXED` / `Fixed in: {sha}`. |
| `.bkit/core/.bkit/cli.md` | Sync generated `<!-- cli:start -->` block via `pnpm cli:sync` and update `bkit tests` table for `red`, `green` and new `prove` workflow sub-verb. |
| `.bkit/instructions.md` | Sync `Local Instructions` `- source:` blocks for `bkit-build-plan-tests.md`, `bkit-debug-failure-reproduce.md`, `bkit-build.md` and `bkit-debug.md` (`pnpm instructions:sync`). |
| `docs/capabilities.md` | Refresh capability and module-graph register via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` (`pnpm bkit:graph:check`). |
| `docs/testing.md` | Document older-commit parent proof for passing planned and reproducing tests (`bkit:test:file` in a throwaway parent checkout, assertion-only proof vs load error). |

## Rollback Strategy

Code-only — `git revert` sufficient (reverts engine, `dist/`, prompt/workflow sources, `.bkit/instructions.md` and rendered host mirrors in one commit; historical `red-at-parent` or `older-commit-check` rows in closed run logs remain inert JSON objects).

## Agent Execution Runbook

Single cohesive group of 5 tasks in build order: shared parent-checkout engine helper first, then Build `tests red` / `tests green` integration, then Debug `tests prove` / `steps finish` / `summary` integration, then workflow/prompt/instruction-index updates, and finally documentation, `dist/` compilation and host-mirror rendering. One PR targeting `dev` covers all tasks.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine Older-Commit Proof, Workflows, Prompts and Docs

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Extract shared detached-worktree runner and add `proveAtParent` in `tests-base.ts`
  - **UPDATE:** `runTestFile` in `.bkit/core/engine/commands/workflow/junit.ts`: move pure JUnit named-case classification (`isNamedCase`, `judgeRed`, `judgeGreen`, `JudgedRed`) into `junit.ts` with `JudgedRed` defined as an explicit string-literal union and zero imports from `tests.ts` (leaving `reportFailures` untouched)
  - **UPDATE:** `isNamedCase` in `.bkit/core/engine/commands/workflow/tests.ts`: re-export `isNamedCase`, `judgeRed`, `judgeGreen` and `JudgedRed` from `./junit.js`
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: extract the detached-worktree setup (`worktree add --detach`, `copyListed`, `bkit:test:file` declaration check, `install(..., { preferOffline: true })`, `withCleanup` and `dropLandTree`) and export `proveAtParent` (owning and removing its per-file JUnit/log temp directory inside `withCleanup`, validating `/^[0-9a-f]{7,40}$/i` + `git merge-base --is-ancestor`, batching by resolved `{sha}^1`, copying `safeRelative`-validated branch test files into `{tmp}`, and classifying JUnit outcomes into `red`, `not-loaded`, `passed`, `inconclusive` and `invalid`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: add unit coverage for `proveAtParent` commit-ancestry and root/shallow parent validation
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: add integration coverage over real temporary git checkouts for batched parent runs, assertion vs load-failure vs pass classification, and `worktreeInstall` / missing-script `inconclusive` cleanup
  - **READ:** `docs/architecture.md`: package boundaries and leaf-module constraints
  - **READ:** `docs/security.md`: git argument and repo-relative path validation rules
  - **READ:** `docs/capabilities.md`: single-owner capability and import-time side-effect rules
  - **DONE WHEN:** `proveAtParent` is exported from `tests-base.ts`, `junit.ts` imports nothing from `tests.ts` (`pnpm build && node dist/cli.js help` succeeds), `testsBaseVerb` shares the extracted detached-worktree helper with zero regression, the branch checkout stays untouched after every `proveAtParent` outcome, and both `tests-base.test.ts` and `tests-base.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `proveAtParent rejects missing or non-ancestor SHAs and marks a parentless ancestor inconclusive` fails on `proveAtParent` being absent or failing to distinguish invalid non-ancestor refs from parentless root commits
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `proveAtParent checks out a shared parent once and classifies assertion failure, load error and pass` fails on the parent checkout not running copied branch test files or counting a load failure as red
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `proveAtParent returns inconclusive and cleans up when worktreeInstall is off or bkit:test:file is absent at parent` fails on an unrunnable parent commit throwing or leaving its throwaway worktree behind

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Prove `PASSES ... — landed in {sha}` tests in `bkit tests red` and report `red-at-parent` / `unproven` in `bkit tests green`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: apply § Recovery for a rewritten planned test to takeover records before the ordinary fallback. Link the original result, current test, verification evidence and any replay outcome in the audit. Keep each unresolved case in the final unproven list exactly once.
  - **UPDATE:** `RedState` in `.bkit/core/engine/commands/workflow/tests.ts`: export `passesLines` (`— landed in {sha}` suffix), add `"red-at-parent"` to `RedState` and `RED_PROVEN`, extend `RedTest` (`commit`, `parent`, `parentOutcome`, `parentDetail`), make `testsRedVerb.run` `async`, parse both `PASSES` and `WROTE` writer-log entries in log order per `(task, test, name)` (so a later `WROTE` clears an earlier refuted `PASSES` entry and a later `PASSES` supersedes an earlier one on retries) and call `proveAtParent` in `tests red` (mapping `"red"` → `"red-at-parent"`, `"not-loaded"` / `"inconclusive"` → `"passed-accepted"`, and `"passed"` / `"invalid"` → `"vacuous"` with `parentDetail`), and update `tests green` (`writeAuditReport` and `unproven` detail)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: add unit tests covering `passesLines` suffix parsing, `red-at-parent` proof and `standing()` skip, load-error fallback to `passed-accepted`, pass-at-parent demotion to `vacuous`, retry override on append-only writer logs, and `tests green` omission from `alreadyLanded` / `unproven` vs older-commit `unproven` detail
  - **READ:** `docs/testing.md`: unit tier rules and JUnit reporting contract
  - **READ:** `docs/data-schema.md`: `status.jsonl` record conventions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** rewritten tests follow § Recovery for a rewritten planned test, `bkit tests red` evaluates the latest writer-log entry per test, records `red-at-parent` on assertion failure at `{sha}^1`, keeps `passed-accepted` on load-only or inconclusive parent runs, demotes pass-at-parent or invalid-SHA runs to `vacuous` (exiting `1`), `bkit tests green` omits `red-at-parent` from both `alreadyLanded` and `unproven` while surfacing exact `parentDetail` on `unproven` entries, and `tests.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `passesLines parses optional landed-in commit suffixes while preserving reason punctuation` fails on `passesLines` being unexported, leaving the commit suffix inside `reason`, or failing to extract `commit`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests red records red-at-parent when a PASSES commit fails on an assertion at its parent and skips re-running unchanged blocks` fails on `tests red` recording `passed-accepted` instead of `red-at-parent` or re-running an unchanged proven block
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests red keeps passed-accepted when the parent commit fails only to load or has no parent` fails on a load error at `{sha}^1` being promoted to `red-at-parent` or demoted to a gap
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests red demotes a PASSES test to vacuous when it still passes at the parent commit or names a non-ancestor SHA` fails on `tests red` accepting the test as `passed-accepted` and exiting 0 when `{sha}^1` also passes
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests red evaluates the latest PASSES or WROTE log entry when a retry supersedes an earlier refuted PASSES commit` fails on `tests red` matching the stale first `PASSES` entry in an append-only writer log instead of the retry's latest entry
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests green omits red-at-parent from alreadyLanded and unproven and states when the older-commit check found no failure` fails on `tests green` listing `red-at-parent` under `alreadyLanded` or omitting the older-commit check outcome from `unproven`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests green reuses verified original evidence only for the reviewed replacement` fails if unchanged proof still asks for a waiver or weakened assertions inherit the review
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests green separates proven takeovers from setup failures in one audit` fails if a setup failure proves behaviour, a successful replay stays unproven or an inconclusive takeover disappears

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add `bkit tests prove` and wire Debug `ALREADY_FIXED` validation, CI-gate / resume routing, row guards and summary output
  - **UPDATE:** `testsCommand` in `.bkit/core/engine/commands/workflow/tests.ts`: treat `debug-failure-reproduce` with `reproduced === "ALREADY_FIXED"` (in `active.ciGeneration`) as `fixed` in `tests run --ci-run` (`:2355-2360`), and register `prove` on `testsCommand` (`bkit tests prove --file --workflow --artifact`) to no-op cleanly on missing, unfinished-stub or non-`Fixed in:` artifacts, inspect raw untrimmed `git status --porcelain=v1 -z` bytes (respecting index/worktree state and `SharedCheckoutRecord`), check `resolveGate(top, [BKIT_TEST_FILE_SCRIPT])` + `bkit:lint:file` + pass on `HEAD` + assertion failure at `{sha}^1`, append `older-commit-check` to `status.jsonl`, and either keep the proven regression test on disk or restore/unlink uncommitted candidate test edits and rewrite the artifact to `Reproduced: NO`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: declare `Reproduced: YES | NO | ALREADY_FIXED` and `Fixed in: [{sha}. **If** not ALREADY_FIXED → none.]` in Output format (keeping exact word neutrality inside Output format brackets) so `promptHeader` / `readHeader` accept `ALREADY_FIXED` and `Fixed in`
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: accept `Reproduced: ALREADY_FIXED` on `debug-failure-reproduce` only when backed by an active-run `older-commit-check` row matching the artifact path, resolved `Fixed in` commit SHA and `outcome === "red"`, recording `reproduced` and `fixedIn` on the `step-done` row
  - **UPDATE:** `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`: add `"older-commit-check"` to `ENGINE_ROW_TYPES` and add optional `fixedIn?: string` beside `reproduced?: string` on `Step` (`:277-296`)
  - **UPDATE:** `debugStart` in `.bkit/core/engine/commands/workflow/status.ts`: refuse `--type=older-commit-check` in `status row` naming `tests prove`, and treat `debug-failure-reproduce` with `reproduced === "ALREADY_FIXED"` as setting `ciReproduced` and `ciFixDone`
  - **UPDATE:** `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts`: route an active Debug run after `debug-failure-reproduce` with `reproduced === "ALREADY_FIXED"` to `debug-run-tests`
  - **UPDATE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/run-facts.ts`: add `"older-commit-check"` as a non-boundary mark row
  - **UPDATE:** `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs`: add `"older-commit-check"` in parity with `run-facts.ts`
  - **UPDATE:** `handedWords` in `.bkit/core/engine/commands/workflow/summary.ts`: treat `"red-at-parent"` as `"recorded failing"` and report Debug `ALREADY_FIXED` (`Verdict: PASS`, naming the fixing commit) as well as older-commit no-failure details on `Reproduced: NO`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: include `Fixed in: none` on reproduce fixture headers (`:317`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: add unit tests for `bkit tests prove` no-op (including unfinished/incomplete stub headers), proven `ALREADY_FIXED`, unproven cleanup/rewrite (untrimmed porcelain spaces, `Tests: none`/malformed, `HEAD` test/lint failure, missing `bkit:test:file`), and `bkit tests run --ci-run` running the local gate after `ALREADY_FIXED`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add unit tests for `steps finish` `ALREADY_FIXED` status-row verification, `status route` CI flags, `status row --type=older-commit-check` refusal, `MARK_ROWS` membership, and `resumePoint` routing `ALREADY_FIXED` to `debug-run-tests`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add unit tests for Debug summary `ALREADY_FIXED` (`PASS` with fixing commit) and `Reproduced: NO` older-commit detail
  - **READ:** `docs/observability.md`: `[bkit-<noun>]` stderr log format and `status-holes` completeness rules
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit tests prove`, `bkit tests run --ci-run`, `bkit steps finish --step=debug-failure-reproduce`, `bkit status row`, `bkit status route --workflow=debug`, `resumePoint` and `bkit workflows summary --workflow=debug` handle `ALREADY_FIXED` and older-commit check failures end to end, `node scripts/gate/bkit-text-ceiling.mjs check` stays green, and `tests.test.ts`, `steps.test.ts`, `summary.test.ts`, `run-facts.test.ts`, `scripts/harvest/bkit-harvest.test.mjs` and `debug-ci-evidence.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests prove exits 0 with checked false when the reproduce artifact claims no fixing commit or has an unfinished stub header` fails on `tests prove` being unregistered or rewriting `Reproduced: YES` / `NO` or unfinished stub artifacts
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests prove records older-commit-check red and keeps the test file when HEAD passes and the parent fails on an assertion` fails on `tests prove` deleting the test file or failing to write the `older-commit-check` status row
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests prove cleans up candidate test edits and rewrites the artifact to Reproduced NO when the parent passes or fails to load` fails on unstaged tracked or untracked candidate test edits remaining on disk or `Reproduced` staying `ALREADY_FIXED`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests prove cleans up and rewrites ALREADY_FIXED to Reproduced NO when Tests is none or HEAD fails or lacks bkit:test:file` fails on `tests prove` proceeding to a parent checkout or leaving `ALREADY_FIXED` when `Tests:` is invalid or `HEAD` cannot pass
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests run with ci-run executes the local gate instead of replaying CI FAIL after ALREADY_FIXED` fails on `tests run` treating `fixed` as false and re-recording `source: "ci"` / `verdict: "FAIL"` after `ALREADY_FIXED`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish accepts Reproduced ALREADY_FIXED only with a matching proven older-commit-check row and updates debug CI route flags` fails on `steps finish` accepting unbacked or mismatched `ALREADY_FIXED` in markdown or rejecting `ALREADY_FIXED` as an invalid header value
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `status row refuses older-commit-check and MARK_ROWS and resumePoint handle ALREADY_FIXED` fails on `status row --type=older-commit-check` succeeding, `MARK_ROWS` omitting `older-commit-check`, or `resumePoint` routing `ALREADY_FIXED` to `debug-failure-diagnose`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug summary reports PASS with the fixing commit on ALREADY_FIXED and includes older-commit check details on Reproduced NO` fails on `buildSummary` reporting `CONCERNS` / `Reproduced: NO` for an already-fixed bug or dropping older-commit check details

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update Build and Debug prompts, workflows, shared instruction index and word-neutral ceiling compliance
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: supply the verifier with the original and replacement evidence at Step 8 and apply § Recovery for a rewritten planned test before Step 15. Use the same route with or without a manager.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: allow rewriting tests named in a supplied red report even when the log already holds `WROTE` or `PASSES` (`:78-79`), and document looking up the commit that introduced already-passing behaviour (`git rev-parse --is-shallow-repository` + `git log`) and appending ` — landed in {sha}` to `PASSES` lines when an ancestor commit exists
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: instruct keeping a clean passing test self-contained in the paths listed under `Tests:` with `Reproduced: ALREADY_FIXED` and `Fixed in: {sha}` when `git log` identifies an earlier fixing commit (or setting `Fixed in: none` and removing test edits otherwise)
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: update Decision Pause `PAUSE_QUESTION` = `UNPROVEN` (`:208`) to include each `UNPROVEN_TESTS` entry's `detail` so older-commit no-failure results reach the owner
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: run `"{BKIT}" tests prove` unconditionally before `steps finish` in the same Step 5 sub-step 2 bash block (or re-running both on header reask, preserving sub-step numbers so a reasked agent emitting `ALREADY_FIXED` still runs `tests prove` before `steps finish`) and route `REPRODUCED` = `ALREADY_FIXED` in sub-step 3 to Step 3 (setting `CI_REPRODUCED` = `true` and `CI_FIX_DONE` = `true` when CI is selected)
  - **UPDATE:** `.bkit/instructions.md`: update `Local Instructions` `- source:` blocks for `bkit-build-plan-tests.md`, `bkit-debug-failure-reproduce.md`, `bkit-build.md` and `bkit-debug.md` and sync via `pnpm instructions:sync`, keeping exact word neutrality (`80087` prompts, `57135` workflows) in the edited prompt and workflow files without touching `scripts/gate/bkit-text-ceiling.json`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert `bkit-build.md` `UNPROVEN` pause surfaces `detail` and `bkit-debug.md` Step 5 runs `tests prove` before `steps finish` and routes `ALREADY_FIXED`
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: assert `bkit-build-plan-tests.md` (including red-report retry override) and `bkit-debug-failure-reproduce.md` document the `— landed in {sha}` and `ALREADY_FIXED` / `Fixed in` contracts cleanly
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Workflows Only, and § Before You Save
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** the standard build recovers evidence before any manager intervention, and `workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `status-holes.test.ts` and `node scripts/gate/bkit-text-ceiling.mjs check` (exact word-neutral totals `80087` prompts and `57135` workflows) all pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build UNPROVEN pause includes entry detail and debug Step 5 runs tests prove before steps finish` fails on `bkit-build.md` omitting `detail` from `UNPROVEN` items or `bkit-debug.md` Step 5 missing `tests prove` / `ALREADY_FIXED` routing
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build recovers test evidence before manager handoff and reserves waivers for the owner` fails if proof recovery requires manager mode or a manager can waive proof
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-tests and failure-reproduce prompts declare landed-in retry and ALREADY_FIXED older-commit contracts` fails on either prompt missing its commit-naming or red-report retry contract

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update catalogs, `docs/testing.md`, `docs/capabilities.md`, `dist/`, snapshots and rendered host mirrors
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `red-at-parent`, `PASSES ... — landed in {sha}`, pass-at-parent `vacuous` / `UNPROVEN` detail in § Test-first, and `bkit tests prove` / `ALREADY_FIXED` in Debug Step 5
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update `bkit-build-plan-tests`, `bkit-build-plan-tasks` (`:349`, adding `red-at-parent` alongside `passed-accepted`), and `bkit-debug-failure-reproduce` rows for `— landed in {sha}` and `Reproduced: ALREADY_FIXED` / `Fixed in`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` to sync the generated `<!-- cli:start -->` region and update `tests` `red`, `green` and `prove` documentation
  - **UPDATE:** `docs/testing.md`: document older-commit parent proof via `bkit:test:file` (assertion failure vs load error)
  - **UPDATE:** `docs/capabilities.md`: refresh capability and module-graph register via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: update rendered `none`-tracker Build workflow snapshot
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: update rendered `none`-tracker Debug workflow snapshot
  - **READ:** `docs/technology.md`: `dist/` compilation and canonical mirror regeneration conventions
  - **READ:** `docs/deployments.md`: release and pre-push check alignment
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** `.bkit/core/.bkit/{workflows,prompts,cli}.md`, `docs/testing.md` and `docs/capabilities.md` match the shipped behaviour (`pnpm cli:sync` and `pnpm bkit:graph:check` pass), `pnpm build` updates `dist/` cleanly (`pnpm bkit:check:dist` passes), `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/` and `.bkit/` cleanly, `.bkit/core/engine/render/__snapshots__/bkit-{build,debug}.none.txt` are updated, `node dist/cli.js check` exits `0`, and `cli-doc.test.ts` + `catalog-parity.test.ts` + `render/trackers.test.ts` + `hosts.test.ts` pass
  - **TEST FIRST:** n/a — documentation, catalog, CLI reference, capability register, host mirror render and compiled `dist/` sync with no standalone logic branch beyond Tasks 1-4

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script (`pnpm bkit:gate:static-unit-integration`) and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** workflow render snapshots (`render/trackers.test.ts`, `.bkit/core/engine/render/__snapshots__/bkit-{build,debug}.none.txt`), CLI catalog parity (`pnpm cli:sync`, `cli-doc.test.ts`, `catalog-parity.test.ts`), capability register (`bkit-graphify.sh build && register`, `pnpm bkit:graph:check`), Debug CI evidence integration (`debug-ci-evidence.integration.test.ts`), `MARK_ROWS` harvest parity (`run-facts.test.ts`, `scripts/harvest/bkit-harvest.test.mjs`), instruction coverage (`instructions-coverage.test.ts`), completeness sweep (`status-holes.test.ts`) and exact word ceiling (`node scripts/gate/bkit-text-ceiling.mjs check`) are updated and green alongside the engine, prompt and workflow edits.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` and `*.integration.test.ts` from `dist/`, and `pnpm bkit:check:dist` confirms `dist/` matches `.bkit/core/engine/`.
- [ ] **Unit Tests (`tests-base.test.ts`, `tests.test.ts`, `steps.test.ts`, `summary.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts`):** run via `pnpm bkit:test:file` covering commit ancestry validation, `PASSES ... — landed in {sha}` (including append-only retry override), `red-at-parent`, load-only fallback, pass-at-parent `vacuous` / `UNPROVEN`, `bkit tests prove` (including unfinished-stub no-op, invalid `Tests:` / `HEAD` failure, and untrimmed porcelain cleanup), `bkit tests run --ci-run` after `ALREADY_FIXED`, `steps finish` / `ENGINE_ROW_TYPES` / `MARK_ROWS` / `resumePoint` validation, and `debug-summary.md` output.
- [ ] **Integration Tests (`tests-base.integration.test.ts`, `debug-ci-evidence.integration.test.ts`):** run via `pnpm bkit:test:file` exercising real detached git worktrees, offline-preferred installs, JUnit reports and Debug CI selection fixtures in disposable temporary directories cleaned up in `afterEach`.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm test:harvest` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 (Build `red-at-parent` dogfood):** In a scratch git repo with `bkit:test:file` declared, commit `src/clamp.ts` + a second commit adding a negative-value guard, write a plan task with a passing test in `src/clamp.test.ts` and a `PASSES — TASK 1: ... — landed in <guard-sha>` writer log line, run `node dist/cli.js tests red` and `node dist/cli.js tests green`, and confirm `status.jsonl` records `state: "red-at-parent"` and `build-tests-green.md` omits the test from `## Already landed` and `## Unproven`.
- [ ] **Step 2 (Debug `ALREADY_FIXED` dogfood):** In the same scratch repo, write `debug-failure-reproduce-1.md` with `Reproduced: ALREADY_FIXED`, `Fixed in: <guard-sha>` and `Tests: src/clamp.test.ts :: clamps negative`, run `node dist/cli.js tests prove`, `node dist/cli.js steps finish --step=debug-failure-reproduce` and `node dist/cli.js workflows summary --workflow=debug`, and confirm `debug-summary.md` reports `Verdict: PASS` naming `<guard-sha>` while an altered hollow test (`expect(true).toBe(true)`) is cleaned up from disk and rewritten to `Reproduced: NO` with the older-commit no-failure note.
