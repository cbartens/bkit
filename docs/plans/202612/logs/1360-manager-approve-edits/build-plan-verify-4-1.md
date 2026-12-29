Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 12, 13, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Decision record:** `docs/plans/202612/logs/1360-manager-approve-edits/build-decision-1-3.md` (`bkit decisions answers` reports `status: DECIDED`, Q1 `Task 14 C1-11 [.bkit/core/workflows/bkit-debug.md:651]` answered `Fix now` by `owner`, `assumed: false`, `fixTask: 14`; owner directed `Q226 B.1` to add engine enforcement for `/bkit-debug`). Per `Q199 A` (`docs/decisions.jsonl` key `1360-sensitive-file-list-and-build-route-approved`), `scripts/gate/bkit-text-ceiling.json` remains strictly owner-only until `#1360` lands.
- **Test-first audit (`build-tests-green-4-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (4 tests proven red then passed; 2 tests `Already landed`, no `Taken over`, `Updated tests`, or `Unproven` entries).
  - **Already landed:**
    - Task 13 `.bkit/core/engine/commands/workflow/decisions.test.ts` `"apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence"` — passed at Group 4 red and accepted by tests step because Group 3 Task 9 already landed `validateEvidence(top, value, true)` and `hasOwnerDecisionKey` in `.bkit/core/engine/commands/workflow/decisions.ts:740,806,1733`.
    - Task 14 `.bkit/core/engine/commands/workflow/summary.test.ts` `"a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval"` — passed at Group 4 red and accepted by tests step because `buildSummary` (`.bkit/core/engine/commands/workflow/summary.ts:841-853,956-997`) already flags manager `decision-answer` rows carrying `words` or `evidence` as `CONCERNS` and lists them under `## Decisions Taken Without You` across all workflows including `debug`.
- **Task 12 (SATISFIED):** `OWNER_ONLY_PROTECTED_PATH` in `.bkit/core/engine/commands/workflow/open-decision.ts:1238` (exported and rebuilt in `dist/commands/workflow/open-decision.js`) matches `.github/workflows` with `/` or `\` separators (with or without trailing separator), `.env*` including `.envrc`, `.envrc.*`, `.env-*`, `.env_*`, and sentence-punctuated `.env.` / `.env?` / `.env!`, plus `scripts/secrets/*` and `.{claude,cursor,codex}/bkit-cloud.md`, without matching `process.env`. `decisions apply --by=manager` refuses all of them with exit 7 (`EXIT_OWNER_ONLY`) and writes nothing. Planned test passes in `decisions.test.ts` (285/285).
- **Task 13 (SATISFIED):** `decisions apply --by=manager` validates `--evidence` through `validateEvidence(top, ctx.flags.evidence, true)` (`.bkit/core/engine/commands/workflow/decisions.ts:806-900,1831`) and `hasOwnerDecisionKey` (line 740), accepting only credential-free/control-char-free `http(s)://` URLs, repo-internal `{path}:{line}` references, and `ACTIVE` `docs/decisions.jsonl` keys whose folded winner has `decided.by === "owner"`, while rejecting `ladder:*`, `goal:*`, and non-owner decision keys with exit 2 and writing nothing. Planned test passes in `decisions.test.ts` (285/285).
- **Task 14 (GAP — `Fixable: false`):** Engine enforcement (`bkit decisions record --workflow=debug --by=manager` in `.bkit/core/engine/commands/workflow/decisions.ts:1342-1456`, validating active managed run binding, `--words`, owner-only `--evidence`, and `OWNER_ONLY_PROTECTED_PATH` refusal with exit 7 before writing a `by: "manager"` `debug.sensitive-file` `decision-answer` row), workflow wiring in `.bkit/core/workflows/bkit-debug.md` Step 6 sub-step 5 and Step 8 (removing unconditional `--type=owner-answer`), `summary.ts` `debug.sensitive-file` `CONCERNS` handling, `.bkit/core/.bkit/cli.md` + `.bkit/cli.md`, `dist/`, render snapshot, mirrors (`node dist/cli.js check` reports `0 write(s) would occur`), shared instructions sync (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 with 0 drift), and all tests (`sensitive-files.test.ts` 29/29, `ask-point-authority.test.ts` 29/29, `summary.test.ts` 152/152, `decisions.test.ts` 285/285, `trackers.test.ts` 110/110) pass. However, `.bkit/core/workflows/bkit-debug.md` grew by `+71` words (`11706` words), `scripts/gate/bkit-text-ceiling.json` is unchanged (`git diff 9186cd8f3..HEAD -- ':(glob)**/bkit-text-ceiling.json'` empty, owner-only until `#1360` lands), and `pnpm bkit:text:ceiling check` exits 1 (`workflows: 57867 words is above the ceiling of 57796, over the ceiling by 71 words`). Logged as an unfixable `Sensitive files` gap on Task 14 so the run pauses cleanly for owner ceiling approval.
- **Task 15 (SATISFIED):** In `.bkit/core/engine/commands/workflow/summary.ts`, `choiceRowsOf` (lines 406-424) folds file-backed `decision-answer` rows to the latest row per `(workflow, file, q)`, `buildSummary` (lines 841-857) skips superseded `by: "manager"` rows whose folded item in `decisionItems(read, file)` is no longer `by === "manager"`, and `choiceLine` (lines 541-544) omits `owner words: ""` when `words` is undefined. `dist/commands/workflow/summary.js` rebuilt; planned test passes in `summary.test.ts` (152/152).
- **Task 16 (SATISFIED):** In `.bkit/core/engine/commands/workflow/decisions.ts:1931-1956`, `decisions apply --by=manager` computes `who = whoMayAnswer(readAt, file, it, option, carriedOut)` and attaches `words` and `evidence` only when `who.point === "workflow:build.sensitive-file"`, leaving loop (`Q1`) and non-sensitive items in the same call without `words` or `evidence`. `dist/commands/workflow/decisions.js` rebuilt; planned test passes in `decisions.test.ts` (285/285).
- **Verification checks (full Group 4 attempt 1 review at `f5b7d49f6`, no retained evidence):**
  - Read `build-brief-4-1.md`, `build-diff-4-1.md` (full), `build-plan-tests-4-log.md`, `build-plan-tasks-4-log.md`, `build-tests-green-4-1.md`, `build-decision-1-3.md`, `.agents/docs.md`, `.agents/rules.md`, `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/workflows/bkit-debug.md`, and edited engine files (`open-decision.ts`, `decisions.ts`, `summary.ts`).
  - Executed `node dist/cli.js decisions answers --file=docs/plans/202612/logs/1360-manager-approve-edits/build-decision-1-3.md` (exit 0, `DECIDED` by `owner`, `fixTask: 14`).
  - Executed `pnpm bkit:text:ceiling check` (exit 1: `workflows: 57867 words is above the ceiling of 57796, over the ceiling by 71 words`, `.bkit/core/workflows/bkit-debug.md (+71, 11706 words)`).
  - Executed `git diff 9186cd8f3..HEAD -- ':(glob)**/bkit-text-ceiling.json'` (empty).
  - Executed `node dist/cli.js check` (exit 0, `0 write(s) would occur`).
  - Executed `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0, no output / 0 drift).
  - Executed unit test files: `decisions.test.ts` (285/285 pass), `summary.test.ts` (152/152 pass), `sensitive-files.test.ts` (29/29 pass), `ask-point-authority.test.ts` (29/29 pass), `open-decision.test.ts` (87/87 pass), `trackers.test.ts` (110/110 pass).

## Identified Gaps Log

TASK 14: /bkit-debug permits inline manager approval of protected-file edits with zero engine enforcement — Sensitive files: scripts/gate/bkit-text-ceiling.json not approved (owner-only until #1360 lands); pnpm bkit:text:ceiling check fails because .bkit/core/workflows/bkit-debug.md grew by +71 words (11706 words), raising workflows above its committed ceiling: workflows 57796 -> +71 -> 57867 — Fixable: false
