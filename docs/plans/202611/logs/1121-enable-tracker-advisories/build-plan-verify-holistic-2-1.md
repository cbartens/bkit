Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (plan has 3 groups: Group 1, Group 2, Group 3)

## Integration Gaps

1. Group 3 (TASK 6, TASK 7) added four symbols to `.bkit/core/engine/commands/install/doctor.ts` (`AgentFileKind`, `readMdModelPin`, `readTomlModelPin`, `whichBinary`). TASK 9's `pnpm bkit:graph:refresh` did not change `docs/capabilities.md`, which matches the known trap that the refresh reads the staged index rather than the working tree. As a result, the generated graph that TASK 3's `DONE WHEN` requires to be current while `graphify` is installed (`/Users/christian/.local/bin/graphify`) is stale. `pnpm bkit:graph:check` exits 1 at `958d8eacd`, showing `commands` going from 2734 to 2738 symbols and `.bkit/core/engine/commands/install/doctor` going from 8 to 12 symbols. No other drift appears. This is the same class of gap as holistic run 1 attempt 2, which a build, register and check closed.

## Previously Attempted

- Run 1, Group 1: attempt 1 `build-plan-verify-1-1.md` (CONCERNS: stale `docs/capabilities.md`), fixed by `build-plan-gaps-remediate-1-1-log.md`, then attempt 2 `build-plan-verify-1-2.md` (PASS).
- Run 1, holistic: attempt 1 `build-plan-verify-holistic-1-1.md` (PASS, 1 group), then attempt 2 `build-plan-verify-holistic-1-2.md` (CONCERNS: graph drift after TASK 5), fixed by `build-plan-gaps-remediate-holistic-1-2-log.md`, then attempt 3 `build-plan-verify-holistic-1-3.md` (PASS, tasks 1-5).
- Run 1, Group 2: `build-plan-verify-2-1.md` (PASS, tasks 4, 5).
- Run 2, Group 3: `build-plan-verify-3-1.md` (PASS, tasks 6-9). That report did not run `pnpm bkit:graph:check`.
- This is the first holistic attempt of run 2.

## Notes

- Scope of this review: the plan, every `build-plan-tasks-*-log.md`, `build-plan-verify-*.md`, `build-plan-gaps-remediate-*-log.md`, `build-decision-2-1.md` and `tmp/bkit-diff-1121-enable-tracker-advisories.md`. The run diff covers the run 2 changes on top of the already-landed Groups 1 and 2. I re-checked Groups 1 and 2 against the current tree.
- Plan caps: Group 3 has 4 tasks and 6 `TEST FIRST` tests. TASK 6 and TASK 7 each have 3 tests in 1 file. Groups 1 and 2 were already within caps. Each `Derived Test Matrix` row (11 rows) maps to a task whose `DONE WHEN` names its test file, and every one of those tests passes.
- TASK 1, TASK 4: `github.ts:83` gates on `detectInstalledHostModules(cwd).size === 0`, and `github.ts:195-204` treats `toolset === "unknown"` as satisfied when `!hosts.has("claude")`.
- TASK 2, TASK 5: the Antigravity pin summary and the `--- antigravity host diagnostics ---` block are intact. `readOpencodeModelPins` and `formatOpencodeModelPins` are still exported. The TASK 5 directory, non-file and unreadable-file guards remain in `readAgentModelPins` after TASK 6 added the `.md` / `.toml` kind.
- TASK 3: left off `Tasks` only because of the graph drift gap above. The rest of its `DONE WHEN` holds: the `Antigravity session setup` table is in both `prompts.md` copies, the `ANTIGRAVITY_MANIFEST` comments (`manifest.ts:514-541`) and the `swarm` / `invoke_subagent` advisory in `antigravity.ts` are in place, and `dist/` is current.
- TASK 6, TASK 7: the code matches the plan. As a live check, `node dist/cli.js status` prints pins on the `claude:`, `cursor:` and `codex:` lines, for example `codex:   INSTALLED  (provider: openai / models: gpt-6.1-sol (29 agents), gpt-6-astra (13 agents))`. `node dist/cli.js doctor` prints the claude, codex and cursor blocks, with `cursor-agent binary:` and `agent binary:` on separate lines. The OpenCode and Antigravity blocks are unchanged.
- TASK 8, TASK 9: both tables are in `.bkit/core/.bkit/prompts.md` and `.bkit/prompts.md`. `.bkit/install.md` carries the all-hosts bullet, and `dist/commands/install/doctor.js` contains `cursor-agent`. TASK 9's `DONE WHEN` does not name `docs/capabilities.md`. Its `UPDATE: docs/capabilities.md` field produced no change, and that is covered by the single integration gap above.
- Cross-group integration: `doctor.ts` uses `detectInstalledHostModules` for Antigravity presence and for `installedModules` in `runDoctor`, which is the same detector that `github.ts` (TASK 1, TASK 4) uses. The new `HOST_DIAGNOSTICS` gate (`installedModules.has(host) || modules.has(host)`) matches the Antigravity block's gate. Docs, `dist/` and mirrors agree with the source.
- Checks run by this verifier, waiting first until the 1-minute load was at or below 12 (it was 11.21):
  - `pnpm bkit:test:file` on `doctor.test.ts`, `github.test.ts`, `antigravity.test.ts` and `shipped-docs-refs.test.ts`: 4 files, 406/406 passed.
  - `pnpm exec tsc --noEmit`: exit 0.
  - `pnpm exec oxlint` on `doctor.ts` and `doctor.test.ts`: exit 0.
  - `pnpm format:tables:check`: exit 0, 0/157 files.
  - `pnpm bkit:lint:prose`: exit 0, 0 errors and 3 warnings.
  - `pnpm bkit:text:ceiling check`: exit 0 (`prompts 85239, workflows 57687`).
  - `node scripts/gate/bkit-check-dist.mjs`: exit 0.
  - `pnpm bkit check`: exit 0.
  - `pnpm bkit:graph:check`: exit 1, drift as described above.
- Test-first audit: no audit report was supplied to this holistic pass. `build-plan-verify-3-1.md` records `build-tests-green-3-1.md` as `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
- Decision record `build-decision-2-1.md`: the owner accepted the Group 3 plan (Q1=A, `--by=owner`). The Cursor binary name is still unconfirmed, so both names print, as the plan's `[check this first]` directs. Confirming the name is left to the owner and is not a gap.
- `bkit-text-ceiling.json`: unchanged across `c2e89c97b..HEAD`, and the ceiling check passes.
- The plan has no `Documentation Updates`, `Verification Plan` or `Manual Verification` section. The new output lines reuse the `[bkit-status]` / `[bkit-doctor]` prefixes (`docs/observability.md` § Log Format).
- Not a task edit and not a gap: commit `15d5bf6fe` rewrites links from `docs/components.md` to `docs/areas.md` in `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`. That comes from `bkit upgrade`'s documented area-map migration during TASK 9, as the caller noted.
- `.bkit/friction.jsonl` rows in the diff are orchestrator friction records, not task work.

## Identified Gaps Log

INTEGRATION: Group 3 (TASK 6 and TASK 7) added `AgentFileKind`, `readMdModelPin`, `readTomlModelPin` and `whichBinary` to `.bkit/core/engine/commands/install/doctor.ts`, and TASK 9's `pnpm bkit:graph:refresh` left `docs/capabilities.md` unchanged, so the generated graph that Group 1 (TASK 3) keeps current while `graphify` is installed is stale: `pnpm bkit:graph:check` exits 1 at `958d8eacd` (`commands` 2734 -> 2738 symbols, `.bkit/core/engine/commands/install/doctor` 8 -> 12 symbols). Fix: `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (or `pnpm bkit:graph:refresh` once `doctor.ts` is committed), then commit `docs/capabilities.md` and `DETAILS.md` if it changes — Fixable: true
