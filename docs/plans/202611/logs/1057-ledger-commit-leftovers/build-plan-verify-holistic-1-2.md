Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 groups verified.

## Integration Gaps

0. Cross-module contracts remain intact after the local `dev` merge (`ec7ec3a7b`): `resolveActiveRun` rejects malformed supplied `--fid` / `--month` before any file, Git or scan IO; `runGate`, `runRevalidate` and `onlyBookkeeping` validate identifiers before external Git/CI work; `checkOnlyBookkeeping` defaults to six-digit months with `bookkeepingPush` as its sole production `allowAnyMonth: true` caller; `commitOnePath` applies `--literal-pathspecs` across `ls-files`, `ls-tree`, `add`, `diff --cached --quiet` and `commit` while refusing directories and tracked file-ancestor replacements; and regenerated `dist/` plus rendered `.bkit/workflows.md` match their sources.

## Previously Attempted

- `build-plan-verify-1-1.md`: Group 1 verified `PASS` (Tasks 1–5 satisfied, 0 gaps).
- `build-plan-verify-holistic-1-1.md`: Holistic attempt 1 verified `PASS` (Tasks 1–5 satisfied, 0 gaps).
- `build-decision-1-1.md`: `DECIDED` (`bkit decisions answers` Q1 `Holistic verify` = `Try again — the owner resumed the run, so the gate runs again first (2026-11-25)`, `by: rerun`, `assumed: false`) after attempt 1's holistic gate (`build-holistic-gate-1-1.md`) failed on the unrelated shell-cancellation timeout (#1103). Commit `ec7ec3a7b` subsequently merged local `dev` (including `1f6d0775f` fixing #1103); no prior `build-plan-gaps-remediate-*-log.md` files exist.

## Notes

Verified the full post-merge feature diff (`tmp/bkit-diff-1057-ledger-commit-leftovers.md` and `git diff ec7ec3a7b^2..HEAD`), current sources, plan, task log, prior verification reports, test-first audit (`build-tests-green-1-1.md`), decision record (`build-decision-1-1.md`) and recorded evidence. Plan caps are respected: 1 group, 5 tasks (cap 5), 7 `TEST FIRST` tests (cap 25), at most 3 tests across 2 files per task (cap 10 across 3 files). All 8 `Derived Test Matrix` rows map to their task's `DONE WHEN` and exist on disk.

<!-- prettier-ignore -->
| Task | Verification after `dev` merge (`ec7ec3a7b`) |
| --- | --- |
| 1 | `commitOnePath` (`.bkit/core/engine/commands/workflow/ledgers.ts:1207-1280`) uses `--literal-pathspecs` for `ls-files`, `ls-tree`, `add`, `diff --cached --quiet` and `commit`, allows `..notes` while blocking parent traversal, and refuses directories, removed tracked directories, directory replacements and tracked file-ancestor replacements before staging. `ledger-boundaries.test.ts` and `ledgers.test.ts` retain the two planned matrix tests plus deleted-file, `..notes`, dangling-symlink and directory-refusal controls. |
| 2 | `checkOnlyBookkeeping` (`ledgers.ts:2515-2519`) defaults `allowAnyMonth` to `false`. Post-merge `git grep` across `.bkit/core/engine/` confirms `bookkeepingPush` (`.bkit/core/engine/commands/ci/ci.ts:894-900`) is the sole production `allowAnyMonth: true` caller; `branches.ts:2639`, `ledgers.ts:2576` and `runs.ts:1283` retain default six-digit validation. `checkMonthFid` comment (`ledgers.ts:238-241`) accurately names `ci bookkeeping-push`. `runGate` (`runs.ts:2384-2391`) and `runRevalidate` (`runs.ts:2820-2822`) validate `--month` / `--fid` before Git or CI calls. `ledger-boundaries.test.ts` and `runs-month-boundaries.test.ts` cover all three matrix tests; `build-ci-normal-permissions.md` records all 103 `ci.test.ts` cases passing. |
| 3 | `resolveActiveRun` (`.bkit/core/engine/commands/lib.ts:549-561`) returns `undefined` immediately on invalid supplied `fid` or `month`, before the explicit `status.jsonl` branch, `statusLocation`, Git lookup and cwd scan. `lib-boundaries.test.ts` tests both matrix cases with fail-fast `fs` and `child_process` spies plus the valid `runCommand` `engine-call` journaling control. |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts:1131-1163` tests `INVALID`, asserts exit 2 naming `--fid`, no `fs.readdirSync` call, `items` undefined, byte-identical decision/status fixtures and no `docs/deferrals.jsonl`, followed by a valid control listing 2 actionable items. `build-pending-mutation.md` records isolated guard omission failing at `Error: unexpected decision lookup`, and `build-plan-tasks-1-log.md` records restoration and 133 passing tests. |
| 5 | `.bkit/core/.bkit/workflows.md:152-153` documents the accepted tracked `*.bkit-lock` recreation race and next-commit deletion after release, plus literal single-file `--path` selection and the CI-only all-months allowance. `diff -u .bkit/core/.bkit/workflows.md .bkit/workflows.md` shows only the managed marker expansion. Independent non-lock checks pass on current HEAD: `pnpm bkit:check:dist` exit 0, `pnpm bkit:text:ceiling check` exit 0 (`prompts 80087, workflows 57135`), and `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` exit 0 (`0 write(s) would occur`). `build-dogfood.md` records the scratch-consumer literal-file positive control (`literal*.md` committed alone; `staged.md`, `tracked.md` and `literal-neighbor.md` preserved). |

- **Test-first audit (`build-tests-green-1-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, all 7 planned tests red then passed, no loosened or modified planned test bodies.
- **Ledgers and decisions:** Independent `BKIT_ENGINE_JOURNAL=off node dist/cli.js ledgers query` confirms all five named deferrals (`ledgers-ts-1180`, `ledgers-ts-2393`, `lib-ts-575`, `decisions-test-ts-1698`, `ledgers-ts-1309`) fold to `CLOSED` (`updates: 2`, `coverage.clean: true`). Decision `1057-ledger-commit-accepts-the-lock-recreate-race` in `docs/decisions.jsonl` records explicit owner acceptance (not assumed), so the documented lock-recreation race is not a gap.
- **Additional diff items:** `.agents/skills/node/` and `skills-lock.json` match `build-install-skills.md` (Step 6 skill install; no runtime dependency, governed by `.agents/skills.md` § Activation Rules). `docs/capabilities.md` reflects the three added test files and `runs` → `ledgers` import edge cleanly. `.bkit/friction.jsonl` carries 386 lines relative to `dev`'s 18 lines because `ec7ec3a7b` merged a drained `dev` ledger with this branch's pre-drain ledger via `.gitattributes` `merge=union` (informational; no plan task gap).
- **Documentation & test-run boundary:** Consulted `.agents/docs.md`, `.agents/skills.md`, `docs/architecture.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/knowledge.jsonl`, `docs/decisions.jsonl` and `docs/deferrals.jsonl`. No test suite ran during this holistic verification; the caller's Step 10 holistic gate runs the post-merge test suite next (the prior attempt 1 gate failure in `build-holistic-gate-1-1.md` predates merging `1f6d0775f` from `dev`). Rows 6–8 remain out of scope for Tasks 1–5.

## Identified Gaps Log

None.
