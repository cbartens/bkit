Verdict: PASS
Failures: 0
Fixable: false
Tasks: 21, 22, 23, 24, 25
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`, attempt 1. Judged against `build-diff-7-1.md` and the worktree at `e93f8f18d`. The worktree source, `dist/` and the host mirrors match HEAD.
- TASK 21: `parseGroupSkills` in `.bkit/core/engine/commands/workflow/context.ts` now collects a warning when a `- Group N:` line is not `None` but yields no valid `SKILL.md` path. That covers an empty remainder, bare slugs, folder paths, indented sub-bullets and a group mapped only to skills that get dropped. It also warns when a line names a group in a shape `SKILL_GROUP_LINE` does not match, for example `- **Group 2:**`. `context brief` prints each warning to stderr as `WARNING {installFile}: group N: ...`. A valid path and an explicit `None.` stay quiet, and the existing `None.` handling is unchanged. Side note, not a gap: a `None` followed by extra text, such as `None — no match`, also warns. This only adds a stderr line.
- TASK 22: the Step 10 sub-step 9 Holistic `Read:` line in `.bkit/core/workflows/bkit-build.md` now supplies, for each group a gap names, `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` with the highest `{n}` (if present), in place of glob `build-brief-*.md`. This follows the owner's decision "Q170 B.2" in `build-decision-1-6.md`. Gate 6 keeps its group skill mapping check. The `.bkit/core/.bkit/workflows.md` Step 10 note, the five host renders (`.claude/commands`, `.cursor/commands`, `.opencode/commands`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.agents/skills/bkit-build/SKILL.md`), `.bkit/workflows.md`, the render snapshot and `.bkit/version` all match. I spot-checked four `.bkit/version` hashes against `shasum`, and all four matched. `git grep` finds no file outside `docs/plans/**` that still has the old glob line. Out-of-scope style note: the line reads `if present). for each group a gap names, ...`, with a lowercase word after a full stop. The old line had the same pattern (`). glob ...`).
- TASK 23: `keepPinnedInstalls` and `pinnedInstallBullets` in `.bkit/core/engine/commands/workflow/skills.ts` are called from `steps finish` (`.bkit/core/engine/commands/workflow/steps.ts`) only for workflow `build`, step `build-install-skills`. It adds back under `## Newly Installed` every pinned bullet that the committed `HEAD` version held and the new file lacks, and drops a `None.` placeholder. `priorBuildInstalls` reuses the same parser. The installer prompt's output format always writes the `## Newly Installed` heading, so the guard that returns early when that heading is missing does not drop records for prompt-shaped files.
- TASK 24: `bkit context brief` now lists, indented under each `### Skills to read` path, the linked `.md` files from that skill's `SKILL.md` whose resolved real path stays inside the skill's own `.agents/skills/<skill>/` folder (`linkedSkillFiles` in `context.ts`). It lists no other linked file. This applies to both code briefs and `--tests-only` briefs. The `build-skill-reads` clause in `.bkit/instructions.md` and the three writer prompts (`bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`) now say to read at most one task-matched linked `.md`, and only one that the brief lists under that skill. All five host renders of those prompts carry the new wording, and `.bkit/version` matches. This follows the owner's decision "Q171 B.1" in `build-decision-1-6.md`. The plan's `Sensitive-file changes` entry for TASK 24 covers `bkit-build-plan-gaps-remediate.md`.
- TASK 25: the new shared check `isGivableSkillPath` in `context.ts` drops `bkit-*` paths and the nine skills the workflow itself drives (`brainstorming`, `writing-plans`, `executing-plans`, `using-git-worktrees`, `finishing-a-development-branch`, `dispatching-parallel-agents`, `subagent-driven-development`, `using-superpowers`, `find-skills`). These are the nine skills that `.agents/skills.md` § Activation Rules (lines 74-76) leaves to the workflow. Both `parseGroupSkills` and the given-skills filter in `summary.ts` use it.
- Tests I ran: `pnpm bkit:test:file` on `.bkit/core/engine/commands/workflow/context.test.ts`, `steps.test.ts`, `summary.test.ts`, `skills.test.ts` and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` exited 0: 5 files, 1036 tests passed. `.bkit/core/engine/render/trackers.test.ts`, the render snapshot test, exited 0 with 110 tests passed. The execute agent could not run this test because it could not get the test lock. `pnpm exec tsc --noEmit` exited 0. Every `DONE WHEN` and `TEST FIRST` test of tasks 21-25 is among those that passed.
- Word limits: `pnpm bkit:text:ceiling check` fails. Prompts are at 86731 words against a ceiling of 86716, 15 over (`bkit-build-plan-gaps-remediate.md` +5, `bkit-build-plan-tasks.md` +5, `bkit-build-plan-tests.md` +5). Workflows are at 58587 words against a ceiling of 58578, 9 over (`bkit-build.md` +9). `bkit-text-ceiling.json` is unchanged in this group. The Context says an overrun from this group's owner-approved wording is expected, so I do not count it as a task gap. The owner raises the ceiling after landing.
- Test-first audit (`build-tests-green-7-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`. There are no `Updated tests` and no `Already landed` entries.
- Taken over: TASK 22 rewrote the TASK 20 test `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md` in `workflow-shape.test.ts`. The rewrite replaces the glob `build-brief-*.md` expectation with two checks: the line no longer contains `build-brief-*.md`, and it does contain `build-brief-{group}-{n}.md`. It keeps the Gate 6 group-mapping checks and the check that the line has no `build-install-skills.md`. This matches TASK 22's `DONE WHEN` and the owner's decision "Q170 B.2". No gap.
- `build-plan-current.md` reports CONCERNS only for TASK 4 (group 1): its Step 10 line numbers moved on `dev`. No group 7 task is affected.
- Documentation Updates rows all belong to tasks 1-5 (done in earlier groups). No `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/prompts.md` or `docs/testing.md` text describes the brief's `Skills to read` section, so this group leaves no doc out of date.
- Decision records read: `build-decision-1-1.md` to `build-decision-1-6.md`. The owner's answers that apply to this group are "Q170 B.2" (TASK 22) and "Q171 B.1" (TASK 24), both from 26 December 2026.

## Identified Gaps Log

None
