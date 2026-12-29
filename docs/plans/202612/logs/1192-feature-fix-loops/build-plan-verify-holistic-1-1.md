Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (Group 1: Tasks 1, 2, 3, 4, 9; Group 2: Tasks 5, 6, 7, 8)

## Integration Gaps

2 integration gaps found across Group 1 and Group 2:

1. **Post-fix `pauseAttempt` vs `limitUsed` contract mismatch (Group 1 Task 4 `decisions.ts:1195` ↔ Group 2 Task 5 `loops.ts:281`):**
   - Group 1 Task 4 changed `decisionsCommand.verbs.counts` in `.bkit/core/engine/commands/workflow/decisions.ts:1195` to compute `limitUsed = attemptNum > maxNum` (expecting the `:next` fix-round count, `max + 1`, when the limit is used up, and clamping the displayed attempt to `max` at line 1217).
   - Group 2 Task 5 aligned `!postFix` in `.bkit/core/engine/commands/workflow/loops.ts:281` to emit `pauseAttempt: used` (`priorCompletedFixes + 1`), which matches `attemptNum > maxNum`, but kept `postFix` emitting `completedFixes.length`.
   - When a `build.verify` or `build.holistic` fix round at the limit (`completedFixes.length === limit.max`, e.g. fix 2 of 2) finishes with `Fixed: 0` or no diff while the gate is red (`gateVerdict === "FAIL"`), `loops next` returns `next: "pause"`, `pauseLoop: "verify" | "holistic"`, `pauseAttempt: 2`, `pauseMax: 2`. `decisions counts` evaluates `2 > 2` (`limitUsed = false`), recommending `Try again` instead of `Decide`/`Stop` on `ask: false` + `closing`, suppressing `repeatStop`, and omitting used-up-limit handling on `unknown` trend or `baseCheck.verdict === "some"`.
   - Fix (`Fixable: true`): emit `completedFixes.length + 1` for `postFix` in `loops.ts:281` (aligning with `decisions.ts:1195` and rebuilding `dist/commands/workflow/loops.js`, updating the existing non-planned assertion at `loops.test.ts:106` and adding a post-fix-at-limit regression test). Covered by `Sensitive-file changes` for `loops.ts` (`pauseAttempt alignment`).

2. **Holistic `completedRounds` scope mismatch in `loopTier` (Group 1 Task 3 `counters.ts:1001` ↔ Group 2 Task 5 `loops.ts:214-226`, Group 1 Task 4 `decisions.ts:2332`, Group 2 Task 7 `.bkit/core/.bkit/workflows.md:1045`):**
   - `loops.ts:214-226`, `decisions.ts:2332`, and `.bkit/core/.bkit/workflows.md:1045` all count `build.holistic` fix rounds across the entire active run (`activeDoneSteps`, never reset after a clean holistic PASS), and `limitOf` counts `allowance-granted` rows across the entire active run.
   - In `.bkit/core/engine/commands/workflow/counters.ts:1001`, `loopTier` computes `completedRounds = done(roundStep).length`, where `done()` uses `activeDoneStepsSinceClean` when `sinceClean === true` (`holistic`). While `alreadyRaised` (line 997) must stay scoped to `done(loop.tierStep)` so a reopened holistic loop resets raise history after a clean PASS, resetting `completedRounds` on a clean PASS desynchronizes `nextFixNumber` from `limitOf` (`allowance`, `limit.max`) and `loops next`:
     - Under default `maxAttempts: 2`: if 1 holistic fix ran before a clean PASS, then a reopened holistic loop runs 2 fixes (`normal`, `raised`), receives an owner allowance (`allowance = 2, limit.max = 4`), runs fix #4 (`raised`, active-run fixes = 4, since-clean fixes = 3), and fails again (`closing`), `loops next` reports exhausted (`used = 5 > 4`) yet `loopTier` computes `nextFixNumber = 3 + 1 = 4 <= 4` (`grantedRound = true`) on an ungranted round past the exhausted allowance.
     - Under `maxAttempts: 3`: if 1 holistic fix ran before a clean PASS, then a reopened holistic loop runs 2 fixes (`normal`, `raised`), hits the active-run limit (`used = 4 > 3`), and receives an owner allowance (`allowance = 3, limit.max = 6`), `loopTier` computes `nextFixNumber = 2 + 1 = 3 <= 3` (`grantedRound = false`) and drops the raise on the owner-granted 4th round.
   - Fix (`Fixable: true`): keep `alreadyRaised` using `done(loop.tierStep)` (`sinceClean` for `holistic`) and compute `completedRounds` from `activeDoneSteps(runs, loop.workflow, { step: roundStep, group }).length` in `counters.ts:1001` (rebuilding `dist/commands/workflow/counters.js` and adding a reopened-holistic post-clean allowance boundary test). Covered by `Sensitive-file changes` for `counters.ts`.

## Previously Attempted

- Group 1: `build-plan-verify-1-1.md` (`CONCERNS`, 1 fixable gap on Task 4's self-contradictory `decisions.test.ts:5802` assertion) → `build-plan-gaps-remediate-1-1-log.md` (`FAIL`, `BLOCKED`) → `build-decision-1-2.md` (`Fix now`, `fixTask: 9`) → `build-plan-verify-1-2.md` (`PASS`, `Tasks: 4, 9`).
- Group 2: `build-plan-verify-2-1.md` (`CONCERNS`, 3 fixable gaps on Task 5 `CHALLENGE_FLAGS` `first-round` and Task 7 `docs/data-schema.md` / `docs/observability.md` inaccuracies) → `build-plan-gaps-remediate-2-1-log.md` (`PASS`, `Fixed: 3`) → `build-plan-verify-2-2.md` (`PASS`, `Tasks: 5, 6, 7, 8`).
- Holistic: First attempt (`None`).

## Notes

- **All 9 tasks (Tasks 1–9) individually satisfy their `DONE WHEN` criteria across both groups:**
  - Group 1 (Tasks 1, 2, 3, 4, 9): `### Raised subagent pins` in `.bkit/core/.bkit/prompts.md`, strict parsing and provider step-up/ollama handling in `render/models.ts`, multi-token `**Subagent:**` and exit-11 re-ask rewrites in `render/hosts.ts`, raised twin rendering across all 5 host install modules (`install.ts`, `upgrade.ts`, `uninstall.ts`), `Step` / `DecisionCountsLoop` / `ChallengeMergeRow` types in `ledgers/status.ts`, `loop-defs.ts` / `loops.ts` / `counters.ts` `loopTier`, `plan-blocks.ts` `challengeGroupRound`, `challenge.ts` `challenge-merge` persistence, `steps.ts` `--tier`/`--trend`/`--host` + `CORE_ROW_KEYS` + `-raised` `reask.agent` (zero `challenge.ts` import), `decisions.ts` `build.tests` / `debug.fix` raised recommendations and fix-round allowance counting, `.bkit/core/.bkit/cli.md` sync, and Task 9 takeover fix at `decisions.test.ts:5802`.
  - Group 2 (Tasks 5, 6, 7, 8): `loops.ts` fix-round counting and `build.tests` `ask: false` raise-and-continue, `bkit-build.md` Steps 7, 9, 13 (with `first-round` excluded from `{CHALLENGE_FLAGS}`), `bkit-debug.md` Loop Question raise-and-continue and Step 6 dispatch/recording, `.bkit/instructions.md` sync, all 6 documentation updates (`.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/providers.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/testing.md`, `docs/capabilities.md`), workflow snapshots (`bkit-build.none.txt`, `bkit-debug.none.txt`), `dist/` build, worktree graph register, and all 10 rendered raised twin agent files across `.claude/agents/`, `.codex/agents/`, `.cursor/agents/`, `.opencode/agents/`, and `.agents/plugins/bkit/agents/`.
- **Cross-group verification checks passed (read-only):**
  - `node dist/cli.js help` — exit 0 (zero ESM TDZ import cycles).
  - `pnpm bkit check` — exit 0 (`0 write(s) would occur.`).
  - `pnpm bkit:text:ceiling check` — exit 0 (`ok — rules 5844, prompts 86744, workflows 57805`).
  - `pnpm bkit:graph:check` — exit 0 (`docs/capabilities.md matches a rebuild at eeef80a63.`).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0 (no output; sync clean).
  - Unit tests (`vitest run` on all 23 affected unit/audit test files named in the plan's Verification Plan, plus `loops.test.ts` and `challenge.test.ts`): 23/23 files, 2497/2497 tests passed.
  - Integration tests (`vitest run` on `.bkit/core/engine/commands/workflow/progress.integration.test.ts`): 1/1 file, 13/13 tests passed. (`index.integration.test.ts` and `check.integration.test.ts` passed in Group 1; no `install/` or `render/` files changed in Group 2.)
  - Inspected all 10 rendered raised twin agent files on disk across all 5 hosts and verified their model/effort pins match `.bkit/core/.bkit/prompts.md` (including Google `gemini-4-neon` `medium` → `high` step-up on `bkit-build-plan-gaps-remediate-raised` and multi-token rewrites on `.cursor/commands/`, `.opencode/commands/`, `.agents/skills/`, and `.agents/plugins/bkit/skills/`).
- **Decision records checked (`bkit decisions answers`):**
  - `build-decision-1-1.md`: Q1 Plan review accepted by `owner` (`assumed: false`).
  - `build-decision-1-2.md`: Q1 Task 4 `Fix now` applied by `worker` (`assumed: false`, `fixTask: 9`).
- **Carried group test-first audit notes (from `build-plan-verify-1-2.md` and `build-plan-verify-2-2.md`):**
  - **Already landed:** Task 3 `ledgers/status.test.ts` `fold handles mixed historical and new step-done rows with trend, tier, model, and effort`; Task 5 `workflow-shape.test.ts` `build takes a further test round without asking unless the trend is stuck or worse`.
  - **Taken over:** Task 9 `decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` (from Task 4).
  - **Unproven:** Task 4 `decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` (owner answers once at end of build; no gap).
- **Text ceiling (`scripts/gate/bkit-text-ceiling.json`):** `workflows` ceiling raised `57629 → 57805` with owner-approved `reason` change (`1192: fix-loop trend/tier dispatch and Q5 A routing in bkit-build.md (+109) and bkit-debug.md (+67)`); no gap.
- **Note on `tmp/bkit-diff-1192-feature-fix-loops.md`:** Also includes expected host mirror refreshes (`.cursor/commands/bkit-plan.md`, `.opencode/commands/bkit-plan.md` from the multi-token `invoke \`@bkit-...\`` rewrite in `hosts.ts`), `DETAILS.md` graph counts, and `.bkit/friction.jsonl` workflow ledger rows.

## Identified Gaps Log

INTEGRATION: Group 1 Task 4 (`decisions.ts:1195` `limitUsed = attemptNum > maxNum`) and Group 2 Task 5 (`loops.ts:281` `pauseAttempt: postFix ? completedFixes.length : used`) disagree on post-fix pauses at the loop limit (`completedFixes.length === limit.max` with `gateVerdict === "FAIL"`): `loops next` passes `completedFixes.length` (`max`) instead of `completedFixes.length + 1` (`max + 1`), so `decisions counts` evaluates `limitUsed = false`, recommends `Try again` instead of `Decide`/`Stop` on `ask: false` + `closing`, suppresses `repeatStop`, and skips used-up-limit wording on `unknown` / `baseCheck.verdict === "some"` — Fixable: true
INTEGRATION: Group 1 Task 3 (`counters.ts:1001` `loopTier` `completedRounds = done(roundStep).length`, which resets on clean check for `holistic`) disagrees with Group 2 Task 5 (`loops.ts:214-226` `completedFixes`), Group 1 Task 4 (`decisions.ts:2332` `decisions route`), and Group 2 Task 7 (`.bkit/core/.bkit/workflows.md:1045`), all of which count `build.holistic` fix rounds across the active run without resetting after a clean holistic PASS: after a clean PASS that followed an earlier holistic fix, `loopTier` under-counts `completedRounds`, computing `grantedRound = true` for an ungranted round past an exhausted allowance (`max = 2`) and `grantedRound = false` for an owner-granted round past the limit (`max >= 3`) — Fixable: true
