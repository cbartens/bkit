Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 3 deferral(s) from this run remain open

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/927-build-debug-prove/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/927-build-debug-prove/plan-v1-draft.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/927-build-debug-prove/related-deferrals.md`, `docs/plans/202612/logs/927-build-debug-prove/related-failures.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-related-issues.md` |
| plan-review | CONCERNS | 13 | 1 | `docs/plans/202612/logs/927-build-debug-prove/plan-review-1.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-review-2.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/927-build-debug-prove/plan-v2-reviewed.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/927-build-debug-prove/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/927-build-debug-prove/plan-v1-draft.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/927-build-debug-prove/related-deferrals.md`, `docs/plans/202612/logs/927-build-debug-prove/related-failures.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/927-build-debug-prove/plan-review-1.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-review-2.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/927-build-debug-prove/plan-v2-reviewed.md`, `docs/plans/202612/logs/927-build-debug-prove/plan-update-check.md` |

## Acceptance Scenario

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
- Debug's reproduce step reports an already-fixed bug with the fixing commit, instead of `Reproduced: NO`.

### Process Sketch

- **WHEN** `@bkit-build-plan-tests` writes a planned test that passes on `HEAD`, finds the ancestor commit `{sha}` that introduced the behaviour, and logs ``PASSES — TASK N: `{file}` `{name}`: {reason} — landed in {sha}`` **→ THEN** `bkit tests red` checks out `{sha}^1` in a throwaway worktree, copies `{file}` from the branch without touching the branch checkout, runs `bkit:test:file`, and records `red-at-parent` when the named test fails on an assertion there, so `bkit tests green` treats the test as proven red rather than `passed-accepted` or `unproven`.
- **IF** the copied test file at `{sha}^1` fails only to load (no named `<testcase>` ran because an imported module did not exist yet) or `{sha}^1` cannot execute tests (root or shallow boundary commit, `worktreeInstall` disabled, or `bkit:test:file` absent at `{sha}^1`) **→ THEN** the engine does not count the run as proof: a build test with a `PASSES` reason stays `passed-accepted` with the older-commit detail recorded, and a debug candidate is cleaned up and reported `Reproduced: NO` with that detail.
- **IF** the named test still passes at `{sha}^1` (or `{sha}` is missing or not an ancestor of `HEAD`) **→ THEN** `bkit tests red` records the test `vacuous` (unproven, never `passed-accepted`) so Step 7 retries once on attempt 1 and `bkit tests green` / Step 15's `UNPROVEN` item state that the older-commit check ran and found no failure.
- **WHEN** `@bkit-debug-failure-reproduce` writes a reproducing test that passes on `HEAD`, identifies the fixing ancestor commit `{sha}`, leaves the test on disk and writes `Reproduced: ALREADY_FIXED` with `Fixed in: {sha}` **→ THEN** `bkit tests prove` confirms the test passes on `HEAD` and fails on an assertion at `{sha}^1`, records the proof in `status.jsonl`, keeps the regression test for `bkit steps finish`, and `bkit workflows summary` reports the bug as already fixed in `{sha}` (`PASS`) instead of `Reproduced: NO`.
- **IF** `bkit tests prove` finds that the candidate debug test passes at `{sha}^1` too (or fails only to load) **→ THEN** it removes only the candidate test edits from the working tree, rewrites the reproduce artifact to `Verdict: FAIL` and `Reproduced: NO` with the older-commit check outcome, and `bkit workflows summary` states that the older-commit check ran and found no failure.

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

## Open Questions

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

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #927
```

Or, to address the reasons first: `/bkit-plan #927`
