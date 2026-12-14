Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: the lint error at `.bkit/core/engine/shared/settings.test.ts:337:46` pinpoints the failure, it reproduces locally, and the exact fix already exists on local `dev` as commit `612957db9`.

## CI Run

NOT CHECKED: a local gate run (`status.jsonl` `test-run`, `"source":"local"`, tested `e0f2dbe444b6c2540e3d1c30145d1c307f788bca`); `dev` is local-only and the branch is unpushed, so no remote CI run exists for this head.

## Prior Attempts Reviewed

None (`Strategy` = `STANDARD`; `run-tests` attempt 1). Decision record `build-decision-1-1.md`: Q1 `Fix now`, `by` = `headless`, `fixTask` 4 (Task 4); no `owner` answer and no `Owner:` line, so it does not change this diagnosis.

## Prior Knowledge

- `612-test-lint-oxlint-type-aware` (decision): Oxlint runs five test-quality rules as errors on test files — applied as why `vitest/no-conditional-in-test` is a hard `error` (`.oxlintrc.json:14`).
- `build-group-gate-unit-tier-only` (decision): group gates run scoped to changed files; the whole suite runs once at Step 12 — applied as why holistic attempt 5 (`pnpm bkit:gate:changed (3 changed files)`) passed without linting the unchanged `settings.test.ts`.
- `1077-local-dev-only-zero-issue-cap-20261201` (decision): dev stays local-only — applied as why the fix `612957db9` is on local `dev` but not `origin/dev`.
- `960-feature-base-start-commit` (decision): diffs measure from the feature's start commit — applied as why the branch diff does not list `settings.test.ts`: the failure is inherited from the base.
- Knowledge ledger (157 ACTIVE rows, `nextCursor: null`, coverage `clean`): no row matches.
- Scar tissue: no revert touches `settings.test.ts` / `settings.ts` (only hit `0ca1216ad chore(release): 5.5.0 (#648)`, a release commit); the known-hit check returns real reverts, so the search works.
- NOT CHECKED: web research — no external cause: `package.json`, `pnpm-lock.yaml` and `.oxlintrc.json` are unchanged between base `d5b72169` and `HEAD` (oxlint `1.92.0`).

## Related Issues

- #1136 — Run all orchestrators on top tier and default non-grill ask to false (CLOSED) — https://github.com/cbartens/bkit/issues/1136 — its commit `2a9bc66c7` added the failing loop.

## Failures

One failure. `pnpm bkit:gate:static-unit-integration` stopped at `pnpm lint` with one error:

`.bkit/core/engine/shared/settings.test.ts:337:46: error vitest(no-conditional-in-test): Avoid having conditionals in tests.`

The four `ELIFECYCLE` lines are the nested `pnpm` wrappers exiting 1: the same failure. `typecheck` passed. Unreached stages probed by hand: `format:check` exit 0, `format:tables:check` exit 0, `bkit:lint:prose` exit 0 (0 errors, 3 warnings), `SLOP_BASE_REF=dev bkit:slop:delta` exit 0 (`netFindingCount: 0`). NOT RUN: `test:coverage:unit`, `bkit:test:bats`, `bkit:test:awake`, `test:integration`.

## Root Cause

- **Proximate cause:** `settings.test.ts:337` loops over `ASK_POINTS.filter((p) => p !== "design.grill" && p !== "build.verify")`; the `&&` at column 46 is a conditional inside an `it` body, which `vitest/no-conditional-in-test` denies. Commit `2a9bc66c7` (#1136) added it; it reached this branch through the base `d5b72169`. The branch's own commits never touch the file.
- **Already fixed upstream:** local `dev` commit `612957db9` ("test(settings): assert the explicit ask override as one whole-object match") replaces the loop with one `toEqual` on the whole `asks` object. Its copy lints clean (exit 0); this branch's copy reproduces the error. `settings.ts` is identical on both sides. `612957db9` is on local `dev` only, not `origin/dev`.
- **Design fragility:** group and holistic gates lint only changed files, so an inherited lint error first shows at the Step 12 full gate. The bkit pre-commit hook only formats (`.husky/pre-commit:16`), and dev is local-only, so a commit landed on local `dev` meets no full lint until a push.
- **Contributing factor:** the branch was cut from `d5b72169`, 7 commits behind current local `dev`.

## Rot Signals

tests: a test breaking a deny-level lint rule (`2a9bc66c7`) landed on local `dev`, which no full lint gate guards before a push (`.husky/pre-commit:16` formats only; dev is local-only), so it surfaced in an unrelated feature's full gate.

## Recommended Remediation

No plan target needs a code change, and no in-branch remediation is planned: `decisions.ts`, `decisions.test.ts`, `workflow-shape.test.ts`, `bkit-build.md`, `cli.md` and `docs/testing.md` do not appear in the failure.

1. The orchestrator cherry-picks `612957db9` onto this branch (caller decision, newer than the earlier draft of this section, so it wins). Evidence it applies cleanly: `git merge-tree --write-tree --merge-base=612957db9^ HEAD 612957db9` exit 0; this branch's `settings.test.ts` is byte-identical to the fix's parent (`git diff --quiet 612957db9^ HEAD -- .bkit/core/engine/shared/settings.test.ts` exit 0); `settings.ts` is identical between `612957db9` and `HEAD`. The fix replaces lines 336-339 (the `for` loop over a filtered `ASK_POINTS` plus two single-key asserts) with one `expect(asks).toEqual({...Object.fromEntries(ASK_POINTS.map((p) => [p, { ask: false, max: 2 }])), "build.verify": { ask: true, max: 2 }, "design.grill": { ask: true, max: 6 } })`.
2. Re-run the full gate `pnpm bkit:gate:static-unit-integration` (load below 10 first); it must now reach the stages that did not run (`test:coverage:unit`, `bkit:test:bats`, `bkit:test:awake`, `test:integration`).

Alternative, not chosen: rebasing onto current local `dev` (`.bkit/workflows.md:851`) would also carry `612957db9`, but it pulls in 7 more commits with 7 files changed on both sides (`decisions.ts`, `decisions.test.ts`, `bkit-build.md`, `.bkit/core/.bkit/cli.md`, the `bkit-build.none.txt` snapshot, `dist/commands/workflow/decisions.js`, `docs/deferrals.jsonl`) and needs a `pnpm build` / `cli:sync` / `upgrade` pass after. The cherry-pick touches one test file. Cost of the cherry-pick: one non-feature commit shows in this feature's diff (decision `960-feature-base-start-commit`), and it becomes a no-op duplicate when the branch later lands on `dev`. Rejected: hand-editing `settings.test.ts` on this branch (`Decision order` step 1, `Scope discipline`: not a plan target, and the reviewed fix already exists).

## Out-of-Scope Recommendations

- `.bkit/core/engine/shared/settings.test.ts`: appears only in the failure log; already fixed on local `dev` by `612957db9`. No edit on this branch.
- Gate gap (caller to log in `docs/failures.jsonl`; no existing row matches): commits to local `dev` meet no full lint before a push, so inherited lint errors reach later features' Step 12 gates. Propose a fix separately.

## Blast Radius

Localised. `612957db9` changes one assertion block inside one `it` in `.bkit/core/engine/shared/settings.test.ts`; no source file, export, schema or config changes, and `settings.ts` is identical on both sides, so `readBkitConfig` / `ASK_POINTS` callers are untouched. The new whole-object `toEqual` is stricter than the old per-key loop (it also fails on an unexpected extra key in `asks`); with identical `settings.ts` that is compatible.

## Suggested Tests

- None new: `612957db9` already is the regression fix, and the stricter whole-object match covers the same three cases (overridden `build.verify`, default `design.grill`, every other point at `{ ask: false, max: 2 }`).
- Gate gap (out of scope, see Out-of-Scope Recommendations): a full `pnpm lint` on local `dev` commits would have caught `2a9bc66c7` before any feature inherited it.

## Verification Commands

```bash
cd /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
git log --oneline -1 -- .bkit/core/engine/shared/settings.test.ts   # expect the cherry-picked 612957db9 subject
uptime                                                              # wait until load < 10
pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/shared/settings.test.ts   # expect exit 0
pnpm exec vitest run .bkit/core/engine/shared/settings.test.ts      # expect all pass
pnpm bkit:gate:static-unit-integration                              # full gate, every stage
```

## Hypotheses


### Hypothesis 1: The lint error is inherited from the base commit, not caused by this branch

#### Reason

The failing file `.bkit/core/engine/shared/settings.test.ts` is not a plan target, and group / holistic gates passed while linting only changed files.

#### Act

`git blame -L 337,337 .bkit/core/engine/shared/settings.test.ts`; `git merge-base --is-ancestor 2a9bc66c7 HEAD`; `git log --oneline d5b72169..HEAD -- .bkit/core/engine/shared/settings.test.ts`.

#### Observe

```
2a9bc66c7 (Christian Bartens 2026-12-13 19:34:50 +1000 337)     for (const p of ASK_POINTS.filter((p) => p !== "design.grill" && p !== "build.verify"))
base_has_2a9=0
branch_commits_touching_file_end
```

(The `git log` over the branch range printed no commits before the end marker.)

#### Result

CONFIRMED — line 337 comes from `2a9bc66c7` (#1136), an ancestor of `HEAD` through the base; no branch commit touches the file.

### Hypothesis 2: The error reproduces deterministically on this branch (not flaky, not environment)

#### Reason

The gate log shows one oxlint error; a deny-level static rule should reproduce on a direct run.

#### Act

`pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/shared/settings.test.ts` (load 2.51).

#### Observe

```
.bkit/core/engine/shared/settings.test.ts:337:46: error vitest(no-conditional-in-test): Avoid having conditionals in tests. help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.
lint_exit=1
```

#### Result

CONFIRMED — same error, same position as `run-tests-1.log`; static and deterministic.

### Hypothesis 3: A tool or dependency version change caused the rule to start firing

#### Reason

A new lint error on unchanged code can come from an oxlint bump or a config change.

#### Act

Earlier pass of this diagnosis compared `package.json`, `pnpm-lock.yaml` and `.oxlintrc.json` between base `d5b72169` and `HEAD`.

#### Observe

Recorded in Prior Knowledge: "`package.json`, `pnpm-lock.yaml` and `.oxlintrc.json` are unchanged between base `d5b72169` and `HEAD` (oxlint `1.92.0`)".

#### Result

REFUTED — no version or config drift; the code at line 337 itself breaks the rule.

### Hypothesis 4: Cherry-picking `612957db9` onto this branch fixes the lint error with no side effects

#### Reason

The caller states the orchestrator will cherry-pick `612957db9`; the fix must apply cleanly and not depend on other `dev` commits.

#### Act

`git merge-tree --write-tree --merge-base=612957db9^ HEAD 612957db9`; `git diff --quiet 612957db9^ HEAD -- .bkit/core/engine/shared/settings.test.ts`; `git diff --quiet 612957db9 HEAD -- .bkit/core/engine/shared/settings.ts`; `git show 612957db9 -- .bkit/core/engine/shared/settings.test.ts`.

#### Observe

```
cherry_pick_trial=0
file_same_as_fix_parent=0
settings_ts_same=0
-    for (const p of ASK_POINTS.filter((p) => p !== "design.grill" && p !== "build.verify"))
-      expect(asks[p]).toEqual({ ask: false, max: 2 });
+    expect(asks).toEqual({
+      ...Object.fromEntries(ASK_POINTS.map((p) => [p, { ask: false, max: 2 }])),
```

The earlier pass of this diagnosis recorded that the `612957db9` copy of the file lints clean (exit 0).

#### Result

CONFIRMED — clean trial merge, identical pre-image and identical `settings.ts`; the fix removes the conditional. Not re-run here: vitest on the cherry-picked file and the unreached gate stages (`test:coverage:unit`, `bkit:test:bats`, `bkit:test:awake`, `test:integration`).
