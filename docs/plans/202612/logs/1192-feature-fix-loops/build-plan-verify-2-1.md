Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 6, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Tasks satisfied:** Task 6 (`bkit-debug.md` Loop Question raise-and-continue + Step 6 trend/tier dispatch and recording) and Task 8 (generated artifacts, snapshots, `dist/cli.js help` exit 0, `pnpm bkit check` 0 writes, `pnpm bkit:text:ceiling check` ok, `pnpm bkit:graph:check` ok, `instructions.ts` dry-run clean, and both raised twin agent files verified across all 5 hosts).
- **Tasks with fixable gaps:** Task 5 (Challenge Round 1 `CHALLENGE_TREND="first-round"` breaks `steps finish` in Step 7) and Task 7 (two factual inaccuracies in `docs/data-schema.md` and `docs/observability.md`).
- **Verification commands run (read-only):** `node dist/cli.js help` (exit 0), `pnpm bkit check` (exit 0, 0 writes), `pnpm bkit:text:ceiling check` (exit 0: `rules 5844, prompts 86744, workflows 57805`), `pnpm bkit:graph:check` (exit 0, `docs/capabilities.md matches a rebuild at c705b31bb`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0, no output), and `pnpm test` across 13 Group 2 unit/audit test files (`loops.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `verdict-vocabulary.test.ts`, `counter-prose-audit.test.ts`, `owner-wait-rows.test.ts`, `question-option-format.test.ts`, `shipped-docs-refs.test.ts`, `agent-wording.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts` — 13/13 files, 1418/1418 tests passed).
- **Test-first audit (`build-tests-green-2-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - **Already landed:** Task 5 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `"build takes a further test round without asking unless the trend is stuck or worse"` — accepted by the tests step because it already landed on `dev` (post-`#1000` `loops next --loop=tests` in `.bkit/core/workflows/bkit-build.md:1160-1168` and existing test at `workflow-shape.test.ts:3363`). No gap.
- **Text ceiling (`scripts/gate/bkit-text-ceiling.json`):** Owner-approved raise of `workflows` ceiling `57629 -> 57805` with updated `reason` (`1192: fix-loop trend/tier dispatch and Q5 A routing in bkit-build.md (+109) and bkit-debug.md (+67)`) via Q224 A (commit `c705b31bb`). No gap.

## Identified Gaps Log

TASK 5: `.bkit/core/workflows/bkit-build.md` Step 7 sub-step 1 sets `{CHALLENGE_FLAGS}` to include `--trend={CHALLENGE_TREND}` whenever `CHALLENGE_TREND` is non-empty, but on Challenge Round 1 `bkit challenge merge --round=1` (`challenge.ts:374,924,1060`) emits `"trend": "first-round"` (held as `CHALLENGE_TREND` by Step 11 sub-step 5 and Decision Pause resume), which causes `bkit steps finish` (`steps.ts:1666-1675`) in Step 7 sub-steps 5 and 8 to exit 2 (`--trend must be closing, stuck, worse, or unknown (got "first-round")`); exclude `first-round` (e.g. only add `--trend={CHALLENGE_TREND}` when `CHALLENGE_TREND` is `closing|stuck|worse|unknown`) and re-sync `.bkit/instructions.md`, `bkit-build.none.txt`, and host mirrors without exceeding the approved 57805 workflow word ceiling — Fixable: true
TASK 7: `docs/data-schema.md` line 59 documents `challenge-merge` `inGoalCounts` as `optional number array`, whereas `ledgers/status.ts:935` (`ChallengeMergeRow`) and `challenge.ts:373,407` define and write `inGoalCounts?: string` (formatted `${before}->${now}`, e.g. `3->2`), and line 58 claims `decision-counts` `loop.raised` is persisted for both `build.tests` and `debug.fix`, whereas `debugLoopQuestion` (`decisions.ts:249-306`) writes no `decision-counts` row (only `build.tests` persists `DecisionCountsLoop.raised`; `debug.fix` emits `raised` in `decisions counts --loop=fix` output) — Fixable: true
TASK 7: `docs/observability.md` line 175 states that missing or invalid raised-subagent settings in `.bkit/core/.bkit/prompts.md` or missing installed agent files on a known host fail with `exit 2`, whereas `counters.ts:965-975`, `steps.ts:1697-1701`, `steps.ts:2613-2618`, and `cli.ts:1097` fail with exit `1` (`EXIT.NO` / unhandled error) while exit `2` (`EXIT.USAGE`) is returned for invalid CLI flag values — Fixable: true
