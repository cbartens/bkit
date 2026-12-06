Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (plan groups: 2).

## Integration Gaps

0 integration gaps. The one gap from attempt 1 is closed:

- `docs/testing.md:910` (§ Key test files) now states that `.bkit/core/engine/audits/repo/agent-wording.test.ts` scans the agent-read markdown sources, the hook `.js` and engine `.ts` sources, and the installed copies under `.agents/`, `.claude/`, `.codex/`, `.cursor/`, `.opencode/` and three `.bkit/*.md` files, and that it refuses `forged` / `smuggled` in engine sources as well as the group 1 wordings. This matches `hookAndEngineSources()` (:132), `installedSources()` (:166, with `.bkit/authoring.md`, `.bkit/jsonl.md`, `.bkit/workflows.md` at :188-190) and the `forged` / `smuggled` test (:248).
- The test file's header comment now names the same three surfaces and no longer carries the `finding A4 of #1012, #1172` label.

Other cross-group checks, unchanged since attempt 1 (the only source change since `4800a05a5` is the fix commit `c18ef9e62`: the test header comment and the `docs/testing.md` row):

- The group 1 test file and its group 2 extensions run as one file; all 9 tests pass.
- The shell-edit advisory text matches across the hook source, its register copy and the rendered guardrails copies (`instructions-sources.test.ts` passes; `bkit check` reports 0 writes).
- The `no-fake-subagents` -> `subagent-work` rename stays consistent; the instructions dry-run report is empty.

## Previously Attempted

- `build-plan-verify-1-1.md`: Group 1, CONCERNS, 2 fixable gaps (text ceiling not lowered; retired blocks held current wording and duplicates). Tasks: 4.
- `build-plan-gaps-remediate-1-1-log.md`: PASS, both gaps fixed.
- `build-plan-verify-1-2.md`: Group 1, PASS. Tasks: 1, 2, 3, 4.
- `build-plan-verify-2-1.md`: Group 2, PASS. Tasks: 5, 6, 7.
- `build-plan-verify-holistic-1-1.md`: Holistic, CONCERNS, 1 fixable integration gap (stale `docs/testing.md` row and test header comment). Tasks: 1-7.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: gap 1 DONE; ends with a BLOCKED line because `pnpm bkit:generate` could not take the machine tests lock at its render-snapshot step.

## Notes

- Judged against the full feature diff `tmp/bkit-diff-1172-word-agent-instructions.md` (252 file diffs, mostly installed copies) and the worktree at `c18ef9e62`. No decision records exist (`build-decision-*.md` matched nothing). No test-first audit report was supplied for this holistic step.
- Generated files after the BLOCKED `bkit:generate`: nothing is out of date. The fix log says build, `cli:sync`, `instructions:sync` and `upgrade` ran before the block; the two stages that did not run are the render snapshot update and the capability register refresh. Both are current:
  - `trackers.test.ts` is the only render test with snapshots, and it passes without `-u` (run below), so the five `__snapshots__/*.none.txt` files match.
  - `pnpm bkit:graph:check` (started 22:44:43) printed "docs/capabilities.md matches a rebuild at c18ef9e62." and wrote nothing tracked (`git status` unchanged afterwards).
- Checks run in `.worktrees/1172-word-agent-instructions` (start time, exit status):
  - 22:45:44 `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: no output, exit 0 (nothing left to change).
  - 22:46:10 `pnpm tsx .bkit/core/engine/cli.ts check`: "0 write(s) would occur", 0 blocker, 14 advisory.
  - 22:46:21 `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (no `--write`): no output, exit 0.
  - 22:46:22 `pnpm bkit:check:dist`: exit 0. `pnpm bkit:text:ceiling check`: "ok — prompts 79487, workflows 56709".
  - 22:46:36 `pnpm exec vitest run` on `agent-wording.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts`, `rules-sync.test.ts`, `render/trackers.test.ts`: 5 files, 280 tests passed, exit 0 (load average about 12.7 at start).
  - The three guardrails integration tests named in Task 5's DONE WHEN were not re-run: no hook or engine source changed since attempt 1, which ran them at 21:25:54 (542 passed, exit 0).
- Tasks 1-7: every DONE WHEN holds as recorded in attempt 1; the only open item (Task 1's `docs/testing.md` row scope) is now correct. The `BLOCKED` lines in the plan-execute and fix logs were not counted toward any task.
- Derived Test Matrix: all 9 rows have their test in `agent-wording.test.ts`, named in their task's TEST FIRST and covered by Task 7's DONE WHEN. The plan has no Documentation Updates section; `docs/observability.md` does not apply (no logging change).
- `docs/failures.jsonl` holds the open row `instructions-sync-retires-current-wording-and-duplicates` from the group 1 verify; no new bug found in this run.
- Carried over, out of scope, as a proposal: `.bkit/core/.bkit/jsonl.md:79` still says "landing a fake value"; the plan's patterns do not cover it.

## Identified Gaps Log

None

