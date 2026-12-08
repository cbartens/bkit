Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (the plan has 6 groups: Tasks 1-5, 6-10, 11, 12, 13 and 14-17).

## Integration Gaps

0. The three integration gaps of `build-plan-verify-holistic-1-3.md` are closed by `5c2dd124d` (`build-plan-gaps-remediate-holistic-1-3-log.md`):

1. Capabilities register: `bash scripts/graphify/bkit-graphify.sh check-at HEAD` exits 0 with "docs/capabilities.md matches a rebuild at 5c2dd124d." The refresh changed `commands` to 2199 symbols and `workflow/branches` to 141, in `docs/capabilities.md` and `DETAILS.md`. Task 10's graph-check clause now holds.
2. `CHANGELOG.md:28` no longer says nested `${...}` scans are dropped. It says the guard "still reads a command inside a `${VAR:-...}` or `${VAR:=...}` default", which matches Task 17's lexer.
3. `CHANGELOG.md:15`, `.bkit/core/.bkit/providers.md:105` and its render `.bkit/providers.md:105` now name Task 14's refusal of a git-tracked `.bkit/.env`, as `docs/security.md:152` already did.

The cross-group checks from attempt 3 still hold, and no code changed since then (`git diff --stat 5a530d0e3 HEAD` touches only docs, the register and run logs):
- `publishTargetProblem` lives once, in `junit.ts`.
- `steps.ts` still writes `loosened`, which `bkit-build.md` reads.
- No workflow reads the removed `tests green` `changed` field.
- `sentinelError` stays an additive field.
- Task 15's `sentinelWriteEscape` and Task 16's emits sit inside Task 4's `writeSentinel` / `recordSentinel` path.
- Task 17's lexer is in every host render: `bkit check` exits 0.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 1 gap. Closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: PASS, Tasks 1-13, 5 groups.
- Then came build challenge rounds `build-challenge-1.md` and `build-challenge-2.md`, decision `build-decision-1-1.md`, and group 6 (Tasks 14-17, `build-plan-verify-6-1.md` PASS).
- `build-plan-verify-holistic-1-3.md`: CONCERNS, 3 integration gaps. `build-holistic-gate-1-3.md` passed every stage ("[bkit:gate:changed] every stage passed"), and `build-plan-gaps-remediate-holistic-1-3-log.md` closed the gaps with Verdict PASS (`5c2dd124d`).

## Notes

- Judged against HEAD `5c2dd124d`. The only uncommitted changes are `status.jsonl` and this report. `tmp/bkit-diff-1169-cut-hardening-stops.md` covers only part of the diff. This attempt read the remediation commit with `git show 5c2dd124d`.
- Tests run in this verify (2026-12-08, load 3.5 to 6), all passing, nothing skipped, no retries:
  - Unit, 15 files, 1822 passed: `launch.test.ts`, `cli.test.ts`, `detect.test.ts`, `catalogue.test.ts`, `junit.test.ts`, `tests.test.ts`, `tests-base.test.ts`, `branches.test.ts`, `ship-invariants.test.ts`, `steps.test.ts`, `guardrails-tiers.test.ts`, `runs.test.ts`, `status.test.ts`, `agent-text-ceiling.test.ts`, `instructions-coverage.test.ts`.
  - Integration, 2 files, 69 passed: `tests-base.integration.test.ts` and `planned-test-lock.integration.test.ts`. These are the `DONE WHEN` tests of Tasks 5, 9 and 13.
  - Not re-run here: the hook integration files `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `readguard-parity.integration.test.ts` and `index.integration.test.ts`. Attempt 3 ran the four guardrails/readguard files on the same code (423 passed), and `build-holistic-gate-1-3.md` passed. No hook or engine code changed since.
- Other results:
  - `pnpm bkit:text:ceiling check`: "ok — prompts 79385, workflows 56697".
  - `pnpm tsx .bkit/core/engine/cli.ts check`: exit 0, no drift line.
  - `bash scripts/graphify/bkit-graphify.sh check-at HEAD`: exit 0.
- Every `DONE WHEN` removed-name search for Tasks 1-10 and 17 was re-run with `git grep`, which also reads hidden folders. They print nothing, except Task 3's three `not.toContain("refusing to traverse symlinked")` assertions in its own `TEST FIRST` tests (`tests.test.ts:1887`, `:1900`, `tests-base.test.ts:741`). The earlier verifies accepted those. Known-hit control: `sentinelWriteEscape` / `isTrackedByGit` are found in `launch.ts`, `branches.ts`, `dist/commands/launch.js` and `dist/commands/workflow/branches.js`.
- Not run by this verify: `pnpm build`, the upgrade and `pnpm bkit:gate:static` from Task 10's `DONE WHEN`. This verify builds nothing, and the `Local tests` rule forbids naming a `bkit:gate:*` script. Typecheck passed inside `build-holistic-gate-1-3.md`.
- `Derived Test Matrix`: every row's test is named in its task's `DONE WHEN` or `TEST FIRST` and exists in its file. This includes the takeover rows (Tasks 10-13) and the challenge rows (Tasks 14-17).
- Decision record `build-decision-1-1.md`: the owner answered Q1 (Task 17) `B) Fix now`. It is not assumed, so Task 17 follows the owner's direction.
- No test-first audit report was supplied for this attempt, so step 8 does not apply. Earlier verifies recorded the `Unproven` gate-capture test (Task 9, taken over by Task 13 in `7065c4e25`). It stands for the owner's end-of-build answer.
- `Documentation Updates`: every row is done. The `docs/knowledge.jsonl` and `docs/deferrals.jsonl` rows are Gate 4 ledger follow-ups, not runbook tasks.
- Out-of-scope find, proposed and not logged as a gap: decision row `1169-shell-guard-drops-exported-git-env-command-tmpdir-and-shred` (`docs/decisions.jsonl:960`) still says the guard stops reading nested `${...}` scans. It also lists "a } inside a ${...} default value can hide the next command" as an accepted gap. Task 17 reversed that reading by the owner's decision in `build-decision-1-1.md`. No task's `DONE WHEN` or `Documentation Updates` row asks for a ledger write, so a same-key update of that row is a follow-up for `@bkit-utility-update-decisions` or the owner. The plan's Breaking Changes row (plan line 210) carries the same wording, and this verify does not edit plan text.

## Identified Gaps Log

None
