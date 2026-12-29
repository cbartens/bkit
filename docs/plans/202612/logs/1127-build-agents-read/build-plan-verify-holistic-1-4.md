Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7 (the plan has 7 groups).

## Integration Gaps

0. Group 7 (Tasks 21 to 25) was checked against groups 1 to 6, and the contracts between them hold:
- `isGivableSkillPath` (TASK 25) is exported from `context.ts` and used by both `parseGroupSkills` (TASK 1, TASK 6, TASK 14, TASK 21) and the given-skills filter in `buildSummary` (`summary.ts`), next to the shared `SKILL_GROUP_LINE` (TASK 14). So a brief and the build summary keep and drop the same paths.
- The TASK 21 warnings come from the same `parseGroupSkills` pass that fills the briefs, and `context brief` logs them through `ctx.log` beside the TASK 14 "no parseable line" warning. The `None.` handling (TASK 1) is unchanged.
- TASK 23's `keepPinnedInstalls` reuses `pinnedInstallBullets`, which uses the same `PINNED_INSTALL` pattern that `priorBuildInstalls` reads (TASK 7, TASK 12). Build Step 6 calls `steps finish --step=build-install-skills --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (`bkit-build.md:685`), which is the only place `steps.ts` runs the merge. So an install record that an earlier run of the same feature committed stays readable by `skills recommend` in other features.
- TASK 24's brief lists linked `.md` files as indented sub-bullets under each `### Skills to read` path. No engine code parses briefs (`git grep "Skills to read"` finds only the writer in `context.ts:1395`), so the sub-bullets break no reader. The three writer prompts, the `build-skill-reads` clause and the Holistic line (TASK 18) all say to open only a linked file the brief lists. A logged linked read is counted by `readSkillsInBuild` (TASK 7) at ship. `buildSummary` counts only `SKILL.md` reads, which matches the Success Criteria (given vs read `SKILL.md` paths).
- TASK 22's Step 10 sub-step 9 `Read:` line (the newest `build-brief-{group}-{n}.md` of each gap group) matches the gaps-remediate Holistic line from TASK 18 ("the gap's group brief (`build-brief-{group}-{n}.md`)"), and the `.bkit/core/.bkit/workflows.md` Step 10 note says the same. `.bkit/workflows.md` has the same Step 10 row. All five host renders of `bkit-build` carry the new line. Gate 6 keeps its split checks (TASK 11).
- `dist/commands/workflow/{context,skills,steps,summary}.js` were last changed in the same commit as their sources (`e93f8f18d`).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: holistic attempt 1, CONCERNS, 1 integration gap (a skipped-prune report had no heading). `build-plan-gaps-remediate-holistic-1-1-log.md` fixed it.
- `build-plan-verify-holistic-1-2.md`: holistic attempt 2, PASS, groups 1-3.
- `build-plan-verify-holistic-1-3.md`: holistic attempt 3, PASS, groups 1-6. Challenge round 2 then added group 7.
- `build-plan-verify-7-1.md`: Group 7, PASS (Tasks 21-25).

## Notes

- Checks run in the worktree at `db440ed64` for this attempt:
  - The 12 test files that the `DONE WHEN` fields name ran once through `pnpm bkit:test:file`: `context.test.ts`, `summary.test.ts`, `skills.test.ts`, `steps.test.ts`, `cli-doc.test.ts`, `workflow-shape.test.ts`, `hosts.test.ts`, `agent-text-ceiling.test.ts`, `instructions-coverage.test.ts`, `instructions.test.ts`, `ship-invariants.test.ts` and `local-gate-audit.test.ts`. Result: `Test Files  1 failed | 11 passed (12)`, `Tests  1 failed | 1576 passed | 3 skipped (1580)`, exit 1 (`tmp/1127-holistic-verify-4-tests.log`). The one failure is `agent-text-ceiling.test.ts` `bkit's own workflow, prompt and rules text sits exactly at the committed ceilings`, which fails only because of the word overrun below. The 3 skipped tests are in `local-gate-audit.test.ts`, as in attempts 1-3. None of them is a planned test.
  - Each of the 35 distinct (file, name) `TEST FIRST` pairs in the plan exists in its named file, and no planned test file has a `.skip`, `.todo` or `.only` marker.
  - `pnpm bkit:text:ceiling check` exits 1: prompts 86731 words against the ceiling 86716, over by 15 (`bkit-build-plan-gaps-remediate.md` +5, `bkit-build-plan-tasks.md` +5, `bkit-build-plan-tests.md` +5); workflows 58587 words against the ceiling 58578, over by 9 (`bkit-build.md` +9). This is Group 7's owner-approved wording ("Q170 B.2", "Q171 B.1"), which the Context says is expected. The owner raises the limits after landing, so I do not count the overrun as a gap. The `pnpm bkit:text:ceiling check` clauses of TASK 3, 4, 10, 11, 17 and 20 were met under the owner's earlier raises (the `reason` change in `scripts/gate/bkit-text-ceiling.json`, Q146 B / Q148 B, is the owner's raise and no gap).
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0.
  - `node dist/cli.js check` exited 0.
  - `ledgers query` reports `build-installs-skills-that-no-code-writing-agent-is-told-to-open` as `status: CLOSED`.
  - This verifier does not build, so `pnpm bkit:generate` and `bkit:check:dist` were not run.
- TASK 24 (the fix only): `bkit context brief` now lists, under each skill path, only the linked `.md` files whose resolved real path stays inside that skill's own `.agents/skills/<skill>/` folder (`linkedSkillFiles`), in code and `--tests-only` briefs. The writers may open only a linked file their brief lists. All five host renders and `.bkit/instructions.md` carry the new wording.
- Later owner decisions change some earlier `DONE WHEN` text. Each such clause is judged under the decision that changed it:
  - TASK 11's Holistic skip of paths logged in earlier rounds: replaced by a re-read on each invocation (`build-decision-1-4.md` Q140 B, owner; TASK 13).
  - TASK 4's Step 10 Holistic `Read:` line with `build-install-skills.md`: replaced by group briefs (`build-decision-1-5.md` Q148 B, owner; TASK 20), and then by the newest brief of each gap group (`build-decision-1-6.md` "Q170 B.2", owner; TASK 22). TASK 22 took over TASK 20's version of the test.
  - TASK 1 / TASK 3 / TASK 11's reading rule for linked files: narrowed by `build-decision-1-6.md` "Q171 B.1" (owner; TASK 24).
  - TASK 2's "real `## Newly Installed` shapes": narrowed to the pinned bullet by `build-decision-1-2.md` (headless, not assumed) and TASK 7.
- Decision records were checked with `bkit decisions answers`. `build-decision-1-5.md` Q4 accepts TASK 18's stale decision row (`by: headless`, `assumed: true`): assumed, not the owner's acceptance. `ledgers query` shows that `1127-build-skills-read-by-path-via-brief` still says Step 10 hands `build-install-skills.md` to Holistic remediation. Since TASK 22, the correct source is the newest brief of each gap group. The decisions updater still needs to append a corrected row.
- No test-first audit report was supplied for this holistic round, so step 8 did not apply. No test is logged `test-loosened`.
- Every `Documentation Updates` row is done: `cli.md`, `prompts.md`, `workflows.md`, `.bkit/instructions.md`, `docs/testing.md`, the 2 plan-time decision rows, the 5 plan-time deferral rows, and the CLOSED failure row. Warnings go through `ctx.log`, which adds the `[bkit-context]` / `[bkit-skills]` tags (`logTag` in `.bkit/core/engine/commands/lib.ts:469`), as `docs/observability.md` requires.
- These are outside the plan's tasks and are not gaps. They are for the manager:
  - The Step 10 sub-step 9 `Read:` line in `.bkit/core/workflows/bkit-build.md` reads `... (if present). for each group a gap names, ...`, with a lowercase word after a full stop (also noted by `build-plan-verify-7-1.md`).
  - Three failure rows that the Group 1 verify logged are still `OPEN`, although Tasks 6-9 fixed them: `skills-recommend-missing-optional-report-and-evidence`, `skills-recommend-misses-historical-path-and-linked-reads` and `group-skill-mapping-drops-bare-and-dotted-paths`. No `DONE WHEN` asks for them to be closed.
  - This run's own `build-install-skills.md` was written before the new prompt and has no `## Skills by Group` section, so this run produced no real given-vs-read data.

## Identified Gaps Log

None
