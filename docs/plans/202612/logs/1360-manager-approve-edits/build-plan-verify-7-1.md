Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 20, 22, 23, 24
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Test-first audit (`build-tests-green-7-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; all five `TEST FIRST` tests (Tasks 20–24) were observed red then green, with no loosened, taken-over, or already-landed tests.
- Local unit test run: `pnpm exec vitest run .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts` passed (`open-decision.test.ts`: 88 passed; `decisions.test.ts`: 291 passed; 379 total).
- Decision record (`build-decision-1-4.md`): owner approval `Q228 B` for Group 4 Task 14's `workflows` ceiling raise in `scripts/gate/bkit-text-ceiling.json`; `scripts/gate/bkit-text-ceiling.json` is unchanged in Group 7, and no Group 7 gap is accepted by it.
- Built outputs (`dist/commands/workflow/decisions.js`, `dist/commands/workflow/open-decision.js`) and graph docs (`DETAILS.md`, `docs/capabilities.md`) match the Group 7 TypeScript changes.
- Tasks 20, 22, 23, and 24 satisfy their `DONE WHEN` criteria against the Group 7 diff and codebase.
- Task 21 has one remaining edge-case gap in `.bkit/core/engine/commands/workflow/open-decision.ts` (`whoMayAnswer`): `isUnresolvedChallenge` is excluded only from `isSensitiveBlocker`, not from `isSensitiveTitle` when `task !== null` (so a `CHALLENGE` `Task N — Sensitive files` item with a missing plan or missing task block still grants `{ by: "manager", point: "workflow:build.sensitive-file" }`), and `isNonFixableChallenge` checks only explicit `**Fixable:** false` or `**Class:** architectural` rather than requiring `**Fixable:** true` (so a resolved `CHALLENGE` plan block that omits `**Fixable:** true` still grants manager `Fix now`).

## Identified Gaps Log

TASK 21: `.bkit/core/engine/commands/workflow/open-decision.ts:1275-1305` — `whoMayAnswer` still grants `{ by: "manager", point: "workflow:build.sensitive-file" }` on `CHALLENGE` items lacking a resolved fixable plan block in two cases: (1) a `Task N` item titled `Sensitive files` whose plan or task block is missing (`isSensitiveTitle && isUnresolvedChallenge && task !== null` is not blocked at line 1300), and (2) a resolved `CHALLENGE` task block that omits `**Fixable:** true` (`isNonFixableChallenge` at line 1275 checks only explicit `**Fixable:** false` or `**Class:** architectural`, unlike line 1317). — Fixable: true
