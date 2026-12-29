Verdict: PASS
Failures: 0
Fixable: false
Tasks: 5, 6, 7, 8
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

- **Test-first audit (`build-tests-green-2-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. All 14 planned Group 2 `TEST FIRST` tests transitioned `red` → `passed`. Inspected `git show ae550311a` for the two test files touched during `plan-execute`: `cloud-ctx-step.integration.test.ts` fixed only the helper `assertAnsweredBuildResumesOnce` outside recorded test blocks (`answers.answers` → `answers.items` matching `decisions answers --json`), resolving the two interim `BLOCKED` entries in `build-plan-tasks-2-log.md`; `workflow-shape.test.ts` updated two existing assertions to filter `--no-comment` handover lines and match `\n7. ` after removing the `PAUSE_ASK = true` gate on `owner-pause`. No recorded test was loosened.
- **Decision records & owner approvals:** `node dist/cli.js decisions answers --file="docs/plans/202612/logs/1211-unattended-runs-wait/build-decision-1-1.md" --json` confirms Q1 (`Plan review`) accepted by `owner` (`assumed: false`). Owner approval **Q184 A** (`https://github.com/cbartens/bkit/issues/1211#issuecomment-8108080594`) covers all modified protected/generated paths across `d7b1c45ad..HEAD` (plan line 189 stays unticked by instruction), and `.bkit/version` updates only the exact 27 authorized `canonicalHashes` entries with no key additions/removals and `pinnedVersion`/`claudeAllowDerived` preserved.
- **`bkit-text-ceiling.json` check:** `scripts/gate/bkit-text-ceiling.json` raises `workflows` from `58512` to `58711` (+199 words) with a `reason` update (`Group 2 workflow updates for #1211 (open-question waiting handover in build, debug, and ship)`), matching owner approval **Q195 A**. No gap.
- **Task 5 (`bkit-build.md`, `bkit-debug.md`, `bkit-ship.md`):** Verified no ask point routes an open question to `**Failure Path**`. `bkit-build.md` routes headless `decisions apply` exit 4 to Decision Pause step 7 handover, records `owner-pause` unconditionally on step 7, passes `--question` (with `labelsWrite.done = false` fallback) and `--question --no-comment` on headless re-stops. `bkit-debug.md` moves `runtime row` + `runtime assert` (`RUNTIME_HEADLESS`) to Step 2 sub-step 2 before `runs locate`, routes `runs locate` exit 8/82 headless and owner `Stop` to Loop Question steps 5-6 (`resumes at Step 2.`), and adds `--question`, `--no-comment` re-stop and `labelsWrite` fallback in Loop Question. `bkit-ship.md` adds `--question`, `--no-comment` re-stop and `labelsWrite` fallback in Merge Question.
- **Task 6 (`.bkit/templates/.github/workflows/bkit-cloud.yml`, `.github/workflows/bkit-cloud.yml`):** Verified `context` exposes `issue` and `fid` outputs; `bkit_gate` calls `bkit_cli workflows waiting --phase="$PHASE" --issue="$gate_issue" --fid="$FID" --check-answered --json` from trusted `dev` bkit against `pr-head`, distinguishes command/JSON errors (`unreadable`) from unanswered waits (`waiting`, `skip=true`, exit 0), resumes answered `build` waits (`WAIT_RESUMED=true`, `PHASE=build`, `ARG="$gate_issue"`, full `FID`) across both CI triggers while preserving the 30-minute active-build guard whenever `WAIT_RESUMED != true`, and adds post-agent `Fail if waiting on open question` (on default `success()` condition) in `run`, `opencode`, and `codex`. Template-to-repo dogfood parity intact.
- **Task 7 (`.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/.bkit/cloud.md`, `.bkit/templates/tracker/bkit-tracker-guide.md`, `docs/security.md`):** Verified single canonical open-question rule in `workflows.md` § Ask points (plus Decision Pause, `/bkit-debug` Step 2, Tracker Integration), `bkit:question` transitions and `--question` handover row in `trackers.md`, waiting verdict / cross-phase resume / active-build protection / Cursor & Antigravity host limits in `cloud.md`, phase transitions / human assignees / label descriptions in `bkit-tracker-guide.md`, and PR-head answer-row trust (`LOW` under threat model) in `docs/security.md`.
- **Task 8 (`dist/`, CLI doc, instructions sync, mirrors, snapshots):** Verified `dist/` parity, CLI doc sync, instructions sync, installed mirror parity (`node dist/cli.js check` → `0 write(s) would occur.`), text ceiling, render snapshots (`bkit-build.none.txt`, `bkit-debug.none.txt`, `bkit-ship.none.txt` refreshed; `bkit-design.none.txt` and `bkit-plan.none.txt` unchanged because `none` strips tracker blocks), and compiled `node dist/cli.js` behavior (`issues labels --question=on`, `workflows waiting --help`); scratch-consumer dogfood check recorded passing in `build-plan-tasks-2-log.md`.
- **Checks run:**
  - Static & parity: `pnpm bkit:check:dist` (exit 0), `pnpm bkit:text:ceiling check` (exit 0; `rules 5844, prompts 86571, workflows 58711`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0), `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (exit 0), `node dist/cli.js check` (exit 0; `0 write(s) would occur.`), `pnpm typecheck` (exit 0), `pnpm lint` (exit 0; 0 warnings, 0 errors across 413 files), `pnpm bkit:lint:prose` (exit 0; 0 errors, 3 warnings across 153 files).
  - Unit & render tier: `pnpm exec vitest run` on 12 named files (`owner-wait-rows.test.ts`, `workflow-shape.test.ts`, `sensitive-files.test.ts`, `templates-content.test.ts`, `shipped-docs-refs.test.ts`, `dogfood-templates.test.ts`, `instructions.test.ts`, `rules-sync.test.ts`, `hosts.test.ts`, `models.test.ts`, `parts.test.ts`, `trackers.test.ts`) — 12/12 files passed, 1490/1490 tests passed.
  - Integration tier: `pnpm exec vitest run` on 2 named files (`cloud-ctx-step.integration.test.ts` 76/76, `workflow-templates.integration.test.ts` 43/43) — 2/2 files passed, 119/119 tests passed.
  - Compiled CLI probe: `node dist/cli.js issues labels --label=bkit:build --label=bkit:failed --question=on --json` and `node dist/cli.js workflows waiting --help` — exit 0.

## Identified Gaps Log

None
