Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (plan groups: 2).

## Integration Gaps

1 integration gap.

- The `docs/testing.md` § Key test files row for `.bkit/core/engine/audits/repo/agent-wording.test.ts` (added by Task 1 in group 1) says the test "Scans the agent-read markdown sources ... and refuses wordings that describe an agent as getting around a check, faking subagent work, bypassing a gate, or faking, fabricating or tampering". Group 2 (Tasks 5 to 7) extended the same test with `hookAndEngineSources()` (hook `.js`, `HOOK_SOURCES`, engine `.ts`), the engine `forged` / `smuggled` ban and `installedSources()` (the installed copies under `.agents/`, `.claude/`, `.codex/`, `.cursor/`, `.opencode/` and three `.bkit/*.md` copies). Neither the row nor the test file's header comment ("Scans the agent-read markdown sources") was updated, so the row no longer states which surfaces the test scans and which wordings it refuses, as Task 1's UPDATE requires. The header comment also carries the internal label "finding A4 of #1012, #1172". Fixable: the fix round updates both texts; no owner choice is needed.

Other cross-group checks found no problem:

- The test file created in group 1 and extended in group 2 runs as one file: 9 tests, all passing.
- The shell-edit advisory text in `.bkit/core/hooks/guardrails-shell.js:469` matches its register copy in `.bkit/instructions.md` `### guardrails-shell-edit` (`instructions-sources.test.ts` passes) and all five rendered guardrails copies.
- The group 1 rename `no-fake-subagents` -> `subagent-work` is consistent across the rule heading, the `workflow-gate-subagent` tag and both local-line tags. `git grep -n no-fake-subagents -- .bkit .agents` prints only `agent-wording.test.ts:217` and `:220`, which the plan's own TEST FIRST requires to name the id.
- The group 2 `upgrade` run kept the group 1 copies: `bkit check` reports 0 writes.

## Previously Attempted

- `build-plan-verify-1-1.md`: Group 1, CONCERNS, 2 fixable gaps (text ceiling not lowered; retired blocks held current wording and duplicates). Tasks: 4.
- `build-plan-gaps-remediate-1-1-log.md`: PASS, both gaps fixed.
- `build-plan-verify-1-2.md`: Group 1, PASS. Tasks: 1, 2, 3, 4.
- `build-plan-verify-2-1.md`: Group 2, PASS. Tasks: 5, 6, 7.
- This is the first holistic attempt.

## Notes

- Judged against the full feature diff `tmp/bkit-diff-1172-word-agent-instructions.md` (about 250 files, mostly installed copies) and the worktree at `4800a05a5`. No decision records exist (`build-decision-*.md` matched nothing). No test-first audit report was supplied for this holistic step; the group verifies recorded `build-tests-green-1-2.md` and `build-tests-green-2-1.md` as Enforced true with 0 gaps.
- Checks run in `.worktrees/1172-word-agent-instructions` (start time, exit status):
  - 21:24:35 `pnpm exec vitest run` on `agent-wording.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts`, `rules-sync.test.ts`, `render/trackers.test.ts`: 5 files, 280 tests passed, exit 0.
  - 21:25:54 `pnpm exec vitest run` on `gateguard-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `guardrails-cursor.integration.test.ts`: 3 files, 542 tests passed, exit 0.
  - 21:26:45 `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: no output, exit 0 (nothing left to change).
  - 21:27:20 `pnpm bkit:text:ceiling check`: "ok — prompts 79487, workflows 56709", exit 0. `scripts/gate/bkit-text-ceiling.json` prompts ceiling is 79487 (lowered); no log shows `raise`.
  - 21:27:25 `pnpm tsx .bkit/core/engine/cli.ts check`: "0 write(s) would occur", 0 blockers, 14 advisories, exit 0.
  - 21:27:32 `pnpm bkit:check:dist`: exit 0.
- Task 1: `.bkit/core/.agents/rules.md`, `.agents/rules.md` and 31 prompts hold the new **Edit tools** sentence; `get around pre-edit gates` has 0 hits in `.bkit/core` and `.agents/rules.md`; `bkit-audit-generate.md` holds "NEVER retry or reword a blocked call."; the ceiling is lowered and the check is ok. The `docs/testing.md` row exists; its scope text is stale after group 2 (the integration gap above).
- Task 2: **Subagent work** bullet and `### subagent-work` in place; the retired block holds the two old **No fake subagents** wordings only.
- Task 3: all six `.bkit/core/workflows/*.md` hold "Recovery never weakens or skips tests or gates, or grants approval."; 0 old wordings left; workflows total 56709; five render snapshots regenerated.
- Task 4: `authoring.md`, `jsonl.md`, `workflows.md` sources and their installed copies hold the new wording; `rules-sync.test.ts` passes.
- Task 5: advisory sentence reworded in the hook source and the register; the three guardrails integration tests pass.
- Task 6: comment-only edits ("malformed", "send") in `lib.ts` and `install/install.ts`, rebuilt into `dist/`; `bkit:check:dist` passes.
- Task 7: the five rendered guardrails copies are refreshed; all DONE WHEN checks pass.
- Derived Test Matrix: all 9 rows have a test in `agent-wording.test.ts`, named in their task's TEST FIRST; Task 7's DONE WHEN covers every test in that file. The plan has no Documentation Updates section; `docs/observability.md` does not apply (no logging change).
- The group 1 plan-execute log's BLOCKED line for Task 1 was closed by the remediation run; it was not counted toward any task.
- `docs/failures.jsonl` holds the open row `instructions-sync-retires-current-wording-and-duplicates`, logged by the group 1 verify; no new bug found in this run.
- Not a gap: the `PreToolUse:Bash` advisory this session received still printed "so a shell edit gets past every one of them". That text comes from the hook installed in the main checkout, which runs this session's hooks; the worktree's copies hold the new sentence and reach the main checkout when the branch lands.
- Not a gap: `tests/fixtures/claude-6.1.1/bkit-guardrails.cjs.txt` and `tests/fixtures/codex-6.2.0/bkit-guardrails.cjs.txt` keep "gets past every one of them" as snapshots of released versions; `docs/audits/202611/agent-rules.md:168` names `No fake subagents` in a dated audit report.
- Out of scope, carried over as a proposal: `.bkit/core/.bkit/jsonl.md:79` still says "landing a fake value"; the plan's patterns do not cover it.

## Identified Gaps Log

INTEGRATION: TASK 1 (group 1) and TASKS 5-7 (group 2) — the `docs/testing.md` § Key test files row for `.bkit/core/engine/audits/repo/agent-wording.test.ts` and the test file's header comment still describe only the group 1 markdown scan; group 2 added the hook and engine source scan (`get around`/`get past`), the engine `forged`/`smuggled` ban and the installed-copies scan, so the row no longer states which surfaces the test scans and which wordings it refuses, as Task 1 requires; update the row and the header comment (and drop the `finding A4 of #1012, #1172` label from the comment) — Fixable: true
