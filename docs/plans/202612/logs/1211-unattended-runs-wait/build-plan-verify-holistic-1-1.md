Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 plan groups verified (Group 1: Tasks 1–4; Group 2: Tasks 5–8).

## Integration Gaps

2 integration gaps found across Group 1 and Group 2:

1. **`workflow_dispatch` `ISSUE`/`FID` mismatch between `bkit-cloud.yml` (Group 2 Task 6) and `workflows waiting` (Group 1 Task 3):**
   - In `.bkit/templates/.github/workflows/bkit-cloud.yml` (lines 345–350) and `.github/workflows/bkit-cloud.yml`, the `workflow_dispatch` arm of `context` sets both `ISSUE="$IN_ISSUE"` and `FID="$IN_ISSUE"` and emits both outputs (lines 731–732). All three runner jobs (`run`, `opencode`, `codex`) then pass both `--issue="$BKIT_ISSUE"` and `--fid="$BKIT_FID"` to `bkit workflows waiting` after agent success.
   - In `.bkit/core/engine/commands/workflow/workflows.ts` (`waitingVerb`, lines 1772–1780), `--fid` bypasses `namedFid` / `logged(tree, issue)` and calls `fidProblem(fid, shape, issue)` (`.bkit/core/engine/commands/workflow/fids.ts:81–102`). Because `ISSUE_ID_PATTERNS` (`^[0-9]+$`, `^[A-Z]+-[0-9]+$`, `^[A-Z][A-Z0-9]+-[0-9]+$`) and `FID_PATTERNS` (`^[0-9]+-[a-z0-9-]+$`, `^[a-z]+-[0-9]+-[a-z0-9-]+$`, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$`) are mutually disjoint for every wired tracker (`github`, `linear`, `jira`), no valid `inputs.issue` can satisfy both flags at once.
   - Reproduced directly against `node dist/cli.js`:
     - `workflows waiting --phase=build --arg=1211 --issue=1211 --fid=1211 --json` → exit `2` (`FID "1211" does not match the github shape ^[0-9]+-[a-z0-9-]+$`).
     - `workflows waiting --phase=build --arg=1211-unattended-runs-wait --issue=1211-unattended-runs-wait --fid=1211-unattended-runs-wait --json` → exit `2` (`issue "1211-unattended-runs-wait" is not a github issue id`).
     - `workflows waiting --phase=build --arg=1211 --issue=1211 --json` (omitting `--fid`) → exit `0` (`fid: "1211-unattended-runs-wait"`).
   - Effect: every successful `workflow_dispatch` cloud run on GitHub, Linear, or Jira fails in `Fail if waiting on open question` with exit `2`. Fixable within Q184 A authorized files (`.bkit/templates/.github/workflows/bkit-cloud.yml` and `.github/workflows/bkit-cloud.yml`) by leaving `ISSUE`/`FID` unset on `workflow_dispatch` (or assigning only whichever one `IN_ISSUE` matches) so `workflows waiting` resolves them from `--arg`.

2. **Headless `debug` and `ship` waits invisible to `workflows waiting` (Group 1 Task 3 `workflows.ts` vs Group 2 Task 5 `bkit-debug.md` / `bkit-ship.md` and Task 6 `bkit-cloud.yml`):**
   - In `.bkit/core/engine/commands/workflow/workflows.ts` (`waitingPause`, lines 1720–1724), any `IN_PROGRESS` run without a decision file (`debug` and `ship`) returns `null` unless `status.jsonl` contains a `type: "owner-pause"` row (`if (pauseIndex < 0 || handoverText === null) return null;`).
   - While `bkit-build.md` Decision Pause step 7 records `owner-pause` unconditionally for headless stops too, none of the four headless waiting-handover paths in `bkit-debug.md` or `bkit-ship.md` write an `owner-pause` row:
     - `bkit-debug.md` Step 2 sub-step 4 (line 410): headless `runs locate` exit 8 or 82 jumps directly to **Loop Question** steps 5–6 (`owner-pause` is only in the interactive `Else` branch at line 417).
     - `bkit-debug.md` Step 6 sub-step 5 (line 644): headless sensitive-file stop jumps directly to **Loop Question** steps 5–6 (`owner-pause` is only in the interactive `Else` branch at line 657).
     - `bkit-debug.md` **Loop Question** step 2 (lines 162–169): headless `LOOP_ASK = false` calls `bkit decisions record` (writes `type: "decision-answer"`, `by: "worker"`, `chose: "A) Stop"`, `why: "headless"`, `.bkit/core/engine/commands/workflow/decisions.ts:1350–1359`, not `owner-pause`) and jumps directly to step 5.
     - `bkit-ship.md` **Merge Question** step 1 (lines 836–840): headless `MERGE_ASK = false` calls `bkit decisions record` (`type: "decision-answer"`, `point: "ship.merge"`, `chose: "A) Stop"`, not `owner-pause`) and jumps directly to step 3.
   - `workflows handover --post --question` writes `engine-action` (`question-handover`) and sets `bkit:question`, but writes no `owner-pause` row.
   - Effect: when a headless `debug` or `ship` run stops on an open question and hands over with `--question`, the cloud runner's post-agent `bkit workflows waiting` step gets `waiting: false`, writes no `### Waiting on open question` summary, and exits `0` (green instead of red); on the next CI trigger, `bkit_gate` receives `waiting: false, answered: false` despite `bkit:question` on the issue and falls through to `pass`, dispatching another agent while the question remains unanswered. Fixable in `.bkit/core/engine/commands/workflow/workflows.ts` (plus rebuilding `dist/commands/workflow/workflows.js` under Q184 A, requiring no workflow text-ceiling change) by having `waitingPause` also anchor non-decision waits on a headless automatic-`Stop` `decision-answer` or `question-handover` `engine-action` row (with `handoverText !== null` and no subsequent `step-done`) and/or recording the pause marker in `handoverVerb --question`.

## Previously Attempted

- Group 1 attempt 1: `docs/plans/202612/logs/1211-unattended-runs-wait/build-plan-verify-1-1.md` (`Verdict: PASS`, `Tasks: 1, 2, 3, 4`), followed by Group 1 gate remediation `build-plan-gaps-remediate-1-1-log.md` (`17388c13b`).
- Group 1 attempt 2: `docs/plans/202612/logs/1211-unattended-runs-wait/build-plan-verify-1-2.md` (`Verdict: PASS`, `Tasks: 1, 2, 3, 4`).
- Group 2 attempt 1: `docs/plans/202612/logs/1211-unattended-runs-wait/build-plan-verify-2-1.md` (`Verdict: PASS`, `Tasks: 5, 6, 7, 8`).
- Holistic attempt 1: this report (first holistic attempt).

## Notes

- **Individual task & matrix coverage (Tasks 1–8):** All 8 tasks across both plan groups satisfy their individual `DONE WHEN` criteria and all 34 `Derived Test Matrix` rows map to existing, passing tests.
- **Test-first audit reports:** `build-tests-green-1-2.md` (Group 1: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, 20/20 `red` → `passed`) and `build-tests-green-2-1.md` (Group 2: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, 14/14 `red` → `passed`). No recorded planned test was loosened.
- **Decision records & owner approvals:**
  - `node dist/cli.js decisions answers --file="docs/plans/202612/logs/1211-unattended-runs-wait/build-decision-1-1.md" --json` confirms Q1 (`Plan review`) accepted by `owner` (`assumed: false`).
  - Owner approval **Q184 A** (`https://github.com/cbartens/bkit/issues/1211#issuecomment-8108080594`) covers every sensitive/generated file modified across `ae6295328...HEAD` (64 sensitive/generated files plus `scripts/gate/bkit-text-ceiling.json`; plan line 189 stays unticked by instruction). Verified `.bkit/version` updates only the exact 27 authorized `canonicalHashes` keys with no key additions/removals and `pinnedVersion`/`claudeAllowDerived` unchanged.
  - Owner approval **Q195 A** covers `scripts/gate/bkit-text-ceiling.json` raising `workflows` from `58512` to `58711` (+199 words) with a `reason` update (`Group 2 workflow updates for #1211 (open-question waiting handover in build, debug, and ship)`). No ceiling gap.
- **Checks run (holistic):**
  - Static & parity: `pnpm bkit:check:dist` (exit 0), `pnpm bkit:text:ceiling check` (exit 0; `rules 5844, prompts 86571, workflows 58711`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0, clean sync), `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (exit 0, clean sync), `node dist/cli.js check` (exit 0; `0 write(s) would occur.`), `pnpm typecheck` (exit 0), `pnpm lint` (exit 0; 0 warnings, 0 errors across 413 files), `pnpm bkit:lint:prose` (exit 0; 0 errors, 3 pre-existing warnings across 153 files).
  - Unit & render tier (15 named files): `issues.test.ts` (120), `workflows.test.ts` (189), `conventions.test.ts` (16), `instructions.test.ts` (152), `rules-sync.test.ts` (9), `owner-wait-rows.test.ts`, `workflow-shape.test.ts` (420), `sensitive-files.test.ts`, `dogfood-templates.test.ts`, `templates-content.test.ts`, `shipped-docs-refs.test.ts`, `hosts.test.ts`, `models.test.ts`, `parts.test.ts`, `trackers.test.ts` (110) — **15/15 files passed, 1815/1815 tests passed**.
  - Integration tier (2 named files): `cloud-ctx-step.integration.test.ts` (76) and `workflow-templates.integration.test.ts` (43) — **2/2 files passed, 119/119 tests passed**.
  - Cross-group CLI integration probes: `node dist/cli.js workflows waiting` reproduced Integration Gap 1 (`--issue=1211 --fid=1211` → exit 2; `--issue=1211-unattended-runs-wait --fid=1211-unattended-runs-wait` → exit 2; `--arg=1211 --issue=1211` → exit 0).

## Identified Gaps Log

INTEGRATION: Group 1 Task 3 (workflows.ts waitingVerb) vs Group 2 Task 6 (bkit-cloud.yml workflow_dispatch): context sets both ISSUE="$IN_ISSUE" and FID="$IN_ISSUE" and all three runner jobs pass both --issue and --fid to bkit workflows waiting, which always exits 2 via fidProblem because ISSUE_ID_PATTERNS and FID_PATTERNS are disjoint on github/linear/jira, failing every successful workflow_dispatch cloud run — Fixable: true
INTEGRATION: Group 1 Task 3 (workflows.ts waitingPause) vs Group 2 Tasks 5 and 6 (bkit-debug.md, bkit-ship.md, bkit-cloud.yml): waitingPause requires an owner-pause row for waits without a decision file, but headless debug runs locate exit 8/82, headless debug sensitive-file stops, headless debug Loop Question stops (decisions record), and headless ship Merge Question stops (decisions record) never write owner-pause, so workflows waiting returns waiting: false and exits 0 (green cloud job, bkit_gate fails to skip) — Fixable: true
