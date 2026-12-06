Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-brief-1-1.md` and the group diff `build-diff-1-1.md` (239 files, mostly installed copies). No Deviations section, no decision records, no earlier verify or remediation reports.
- Test run (worktree `.worktrees/1172-word-agent-instructions`, tests lock run `verify-1172-g1`, started 2026-12-06T19:43:29, exit 0): `agent-wording.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts`, `render/trackers.test.ts`, `rules-sync.test.ts`: 5 files, 277 tests passed.
- `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no output (nothing left to change).
- `pnpm bkit:text:ceiling check`: exit 1, prompts 79487 below the 79615 ceiling; workflows reported no problem (56709 unchanged).
- Task 1: rules.md:49 and all 31 prompts hold the new **Edit tools** sentence (32 files including the rules file, 0 old copies); `bkit-audit-generate.md:73` reads "NEVER retry or reword a blocked call."; `docs/testing.md:910` has the new Key test files row. Held only by the ceiling and the retired-block gaps.
- Task 2: rules.md:164 holds **Subagent work**; heading `### subagent-work`, tag and both local-line tags renamed. `git grep -n no-fake-subagents -- .bkit .agents` prints only the two lines of `agent-wording.test.ts` that the plan's own TEST FIRST requires, so that part of DONE WHEN is read as met. Held only by the retired-block gap.
- Task 3: the six workflows hold the new sentence; `### workflow-failure-boundary` has a clean text and retired block; five snapshots regenerated. Held by the ceiling check (same cause as Task 1) and the retired-block gap on `### recovery-precedence`.
- Task 4: satisfied; sources and the refreshed `.agents/rules.md`, `.bkit/authoring.md`, `.bkit/jsonl.md`, `.bkit/workflows.md` hold the new wording; `rules-sync.test.ts` passes.
- The plan-execute log's BLOCKED line for Task 1 does not count as done.
- Test-first audit `build-tests-green-1-1.md`: Enforced true, Gaps 0; no Taken over, Unproven, Updated tests or Already landed sections.
- Derived Test Matrix rows 1-6 name their tests in the tasks' TEST FIRST fields, not in DONE WHEN; the green audit proves each one red and then passing, so no gap is logged.
- No Documentation Updates section; docs/observability.md not applicable (no logging change).
- Recorded the retired-block cause as a discovered engine bug: `docs/failures.jsonl` key `instructions-sync-retires-current-wording-and-duplicates`.
- Outside scope, as a proposal: `.bkit/core/.bkit/jsonl.md:79` still says "landing a fake value"; the plan's patterns do not cover it.

## Identified Gaps Log

TASK 1, TASK 3: `scripts/gate/bkit-text-ceiling.json` — ceiling not lowered (plan-execute log BLOCKED line); `pnpm bkit:text:ceiling check` exits 1 with "prompts: 79487 words is below the ceiling of 79615", so Task 1 (ceiling check ok after `lower`) and Task 3 (check prints ok) are unmet; the prompt edits are now in HEAD 4644e7e3b and the index is clean, so `pnpm bkit:text:ceiling lower` counts them without a git add — Fixable: true
TASK 1, TASK 2, TASK 3: `.bkit/instructions.md` retired blocks of `### edit-tools-only`, `### recovery-precedence` and `### subagent-work` each list the new current wording plus the old wording twice (sync ran old -> new -> old -> new); remove the current-wording line and the duplicate old line from each retired block, then the dry-run report must stay empty — Fixable: true
