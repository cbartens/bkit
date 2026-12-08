Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (plan has 2 groups: Group 1, Group 2)

## Integration Gaps

1 — Group 1 (TASK 3) refreshed `docs/capabilities.md` and `DETAILS.md` while `graphify` is installed, and Group 2 (TASK 5) subsequently added `readDirNames` and `readTextFile` imports from `../../shared/json.js` into `.bkit/core/engine/commands/install/doctor.ts` without refreshing the generated graph artifacts. As a result, `pnpm bkit:graph:check` exits 1 against `ec01e1c74` (`commands -> shared` 435 → 439, `commands -> render` 43 → 42, new edge `commands_install_doctor -> shared_json`, `linkStyle` 79–92 updated and 237 added), leaving TASK 3's `DONE WHEN` requirement (`docs/capabilities.md` current when `graphify` is installed) unsatisfied across the combined branch. Fixable in the holistic fix round via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (per `docs/knowledge.jsonl` key `bkit-generate-graph-refresh-reads-index-not-worktree`).

## Previously Attempted

- Group 1 attempt 1 (`docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-1-1.md`): `Verdict: CONCERNS` (`Tasks: 1, 2`, 1 fixable gap on TASK 3 for stale `docs/capabilities.md` while `graphify` was installed).
- Group 1 gap remediation (`docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-gaps-remediate-1-1-log.md`): refreshed `docs/capabilities.md` and `DETAILS.md`.
- Group 1 attempt 2 (`docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-1-2.md`): `Verdict: PASS` (`Tasks: 1, 2, 3`, 0 gaps).
- Holistic attempt 1 (`docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-holistic-1-1.md`): `Verdict: PASS` (`Tasks: 1, 2, 3`, 1 of 1 group verified prior to challenge round 1).
- Group 2 attempt 1 (`docs/plans/202611/logs/1121-enable-tracker-advisories/build-plan-verify-2-1.md`): `Verdict: PASS` (`Tasks: 4, 5`, 0 gaps).

## Notes

- Plan structure & caps: 2 groups, 5 tasks, 7 `TEST FIRST` tests (Group 1: 3 tasks / 5 tests; Group 2: 2 tasks / 2 tests — all within caps of 5 tasks / 25 tests per group and 10 tests / 3 test files per task). Every `Derived Test Matrix` row maps to a task's `DONE WHEN` and passes.
- Test-first audits: Group 1 (`build-tests-green-1-2.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, 5/5 red → passed) and Group 2 (`build-tests-green-2-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, 2/2 red → passed).
- Scope & deviations compliance: all changes in `tmp/bkit-diff-1121-enable-tracker-advisories.md` stay within allowed files and touch zero off-limits files; the 4-line edit in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` is the upstream `dev` cherry-pick (`a78a62028`, manager instruction #231) and is not treated as drift; the 3 `LOW` challenge deferrals in `docs/deferrals.jsonl` carry `reason: "low-severity"`.
- TASK 1 satisfied: `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts` gate on `detectInstalledHostModules(cwd).size === 0` (`hosts.size === 0`), bare `.claude`/`.cursor` fixtures in `github.test.ts` create `agents/`, and all unit tests pass (`github.test.ts`: 68/68).
- TASK 2 satisfied: `runStatus` in `.bkit/core/engine/commands/install/doctor.ts` summarizes `.agents/plugins/bkit/agents/*.md` Google model pins under `provider: google / ...` while keeping `readOpencodeModelPins` and `formatOpencodeModelPins` exported intact; `runDoctor` prints `--- antigravity host diagnostics ---` (`which agy` via non-throwing `spawnSync` and `.agents/plugins/bkit/hooks.json` `PRESENT`/`ABSENT`) with the `[bkit-doctor]` prefix. Verified by `doctor.test.ts` (12/12) and live `node dist/cli.js status` / `node dist/cli.js doctor`.
- TASK 3 unsatisfied (1 fixable cross-group integration gap): `.bkit/core/.bkit/prompts.md` and mirrored `.bkit/prompts.md` carry the Vale-clean `Antigravity session setup` table with zero internal labels, `ANTIGRAVITY_MANIFEST` comments (`manifest.ts`) and `runAntigravityModule` advisories (`antigravity.ts`) match `.bkit/shared/.agents/plugins/bkit/hooks.json` and `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `render/hosts.ts`, and `dist/` matches source (`node scripts/gate/bkit-check-dist.mjs` exited 0). However, `docs/capabilities.md` drifted after Group 2's TASK 5 added imports in `doctor.ts` (`pnpm bkit:graph:check` exited 1 at `ec01e1c74`).
- TASK 4 satisfied: `buildGithubProjectAdvisory` captures `hosts = detectInstalledHostModules(cwd)` and treats `toolset === "unknown"` as satisfied when `!hosts.has("claude")`, returning `null` for configured Antigravity, Codex, OpenCode, and Cursor installs without root `.mcp.json` while still firing on absent/invalid `bkit.tracker.github.project`, stale `.mcp.json` (`toolset === "missing"`), and Claude installs without `.mcp.json`; integrates cleanly with TASK 1 and `dist/checks/after/github.js` is in sync.
- TASK 5 satisfied: `readAgentModelPins` guards `agentsDir` with directory checks and `readDirNames`, skips non-file `.md` entries and dangling/unreadable `.md` symlinks/files via `statSync` + `readTextFile`, and summarizes readable regular `.md` model pins for both OpenCode and Antigravity without throwing; `dist/commands/install/doctor.js` is in sync.
- Verification checks run:
  - Passed (exit 0): unit tests via `pnpm bkit:test:file` across 8 affected files (`github.test.ts` 68, `doctor.test.ts` 12, `antigravity.test.ts` 10, `shipped-docs-refs.test.ts` 300, `dogfood-templates.test.ts` 80, `manifest.test.ts` 50, `catalogue.test.ts` 83, `hosts.test.ts` 8 — 611/611 passed); `pnpm exec tsc --noEmit`; `pnpm exec oxlint` on all 8 modified TS files (0 warnings, 0 errors); `pnpm format:tables:check` (0/158); `pnpm bkit:lint:prose` (0 errors, 3 pre-existing warnings in untouched files); `pnpm bkit:text:ceiling check` (`prompts 80590, workflows 57135`); `pnpm bkit check` (0 writes); `node scripts/gate/bkit-check-dist.mjs`; live `node dist/cli.js status` and `node dist/cli.js doctor`.
  - Failed (exit 1): `pnpm bkit:graph:check` (`docs/capabilities.md` drift from TASK 5 `doctor.ts` imports).

## Identified Gaps Log

INTEGRATION: Group 2 (TASK 5) added `readDirNames` and `readTextFile` imports from `shared/json.js` in `.bkit/core/engine/commands/install/doctor.ts` without refreshing the generated graph artifacts maintained by Group 1 (TASK 3), leaving `docs/capabilities.md` (and `DETAILS.md`) stale while `graphify` is installed (`pnpm bkit:graph:check` exits 1 at `ec01e1c74`: `commands -> shared` 435 -> 439, `commands -> render` 43 -> 42, new edge `commands_install_doctor -> shared_json`, `linkStyle` 79–92 updated and 237 added) — run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` so `docs/capabilities.md` and `DETAILS.md` match the working tree — Fixable: true
