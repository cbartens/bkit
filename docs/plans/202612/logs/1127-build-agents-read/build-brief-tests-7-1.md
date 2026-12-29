# Brief: group 7 — Challenge round 2 findings (tests)

Plan: Build Skill Read Handoff and Ship Promotion Recommendations Implementation Plan

## Why and what

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Success Criteria

- A build log shows, for each task group, which `SKILL.md` paths the brief gave and which ones the agent read, on each supported host.
- A ship summary lists every pruned skill with a promote or don't-promote recommendation and its reason.
- A skill that an earlier build already installed is recommended for keeping.
- The row `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl` is closed.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Replacing `npx skills` with an alternative skill installer (`Exempt`, key `1127-alternative-skill-installer-evaluation`) | Declared a non-goal in `#1127` § Constraints and non-goals; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row depends on changing the installer CLI | Follow-up `#953 — Evaluate SkillSpector for skill installation and updates` |
| Handing `SKILL.md` paths to `/bkit-debug` code-writing agents (`Exempt`, key `1127-debug-workflow-skill-path-handoff`) | `#1127` § Decision and § Tracking (`Touches`) scope this work to `/bkit-build`, `/bkit-ship`, Step 6's prompt and the three build code-writing prompts; `/bkit-debug` has neither a skill-install step nor task-group briefs, so adding skill matching to diagnosis-driven debug loops is its own workflow design cycle | Separate future cycle (`docs/deferrals.jsonl` key `1127-debug-workflow-skill-path-handoff`) |
| Back-filling historical `build-install-skills.md` logs into the structured `## Newly Installed` bullet shape (`Exempt`, key `1127-backfill-historical-build-install-skills-logs`) | `priorBuildInstalls` reads only the pinned current `## Newly Installed` bullet shape (`bkit migrations`), so the 83 archived logs count as earlier installs only once migrated; rewriting them is a migration that needs its own owner approval, and no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row needs archived logs edited | Separate owner-approved migration proposal filed by the manager (`docs/deferrals.jsonl` key `1127-backfill-historical-build-install-skills-logs`) |
| Measuring whether reading installed skills improves build code quality (`Exempt`, key `1127-measure-skill-read-code-quality-impact`) | `#1127` § Open questions (1) and the 2026-11-30 owner comment state that code-quality impact is unmeasured today and that this plan's per-group read log is only the initial dataset; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires an evaluation study now | Separate evaluation follow-up once runs accumulate (`docs/deferrals.jsonl` key `1127-measure-skill-read-code-quality-impact`) |
| Broader per-skill reference-file read policy beyond `Q1`'s task-matched index links (`Exempt`, key `1127-per-skill-reference-read-policy`) | `Q1` covers opening a task-matched linked `.md` file when `SKILL.md` indexes topic files; designing per-skill token budgets, manifest metadata or recursive reference loading requires its own design cycle and no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row needs it | Separate future cycle (`docs/deferrals.jsonl` key `1127-per-skill-reference-read-policy`) |

### Sensitive-file changes

**Sensitive-file changes:**
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: TASK 11's shared skill instructions and its `SKILL — read:` output example, exactly as TASK 11 describes them. Approved by the owner (Q99 A, 2026-12-24).
- `.bkit/core/workflows/bkit-build.md`: TASK 11's split of `### 🔒 Gate 6 — Install Skills` into separate installation and group-mapping checks, exactly as TASK 11 describes it. Approved by the owner (Q99 A, 2026-12-24).
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: TASK 13's change so each invocation re-reads its briefed skills, even when an earlier remediation round logged them, exactly as TASK 13 describes it. Approved by the owner (Q140 B, 2026-12-25).
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: TASK 18's Holistic-mode line, so the Holistic fix agent reads skills only from the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), re-reads them even when earlier remediation rounds logged them, and never reads a skill path from a raw skills mapping such as `## Skills by Group` in `build-install-skills.md`. Approved by the owner (Q147 B, 26 December 2026).
- `.bkit/core/workflows/bkit-build.md`: TASK 20's change to the Step 10 sub-step 9 `Read:` line of the Holistic `@bkit-build-plan-gaps-remediate`, replacing `` `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present) `` with the gap's group briefs, glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present), and taking over the TASK 4 test `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md`. Approved by the owner (Q148 B, 26 December 2026).
- `.bkit/core/workflows/bkit-build.md`: TASK 22's change to the same Step 10 sub-step 9 `Read:` line, replacing glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present) with the highest-`{n}` `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` of each group a gap names (if present), and taking over the same TASK 4 / TASK 20 test. Approved by the owner ("Q170 B.2", 26 December 2026).
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: TASK 24's change to its `build-skill-reads` clause wording, so a writer opens at most one task-matched linked `.md` and only one its brief lists under that skill. Approved by the owner ("Q171 B.1", 26 December 2026).

## Where it fits

- Group 1: Build skill brief handoff, ship promotion recommendations, workflows and mirror sync — done
  - TASK 1: Hand per-group `SKILL.md` paths through `bkit context brief` and report given vs read skills in `buildSummary` — gaps carried by TASK 6 — done
  - TASK 2: Add `bkit skills recommend`, extend `bkit skills prune --artifact`, and render `## Pruned Skills` in `ship-summary.md` — gaps carried by TASK 7 — done
  - TASK 3: Update `@bkit-build-install-skills` and the three build code-writing prompts for per-group skill mapping and file-read logging — done
  - TASK 4: Wire pre-prune recommendations and summary refresh into `bkit-ship.md` Step 7 and update `bkit-build.md` Gate 6 and Step 10 — gaps carried by TASK 10 — done
  - TASK 5: Update `docs/testing.md`, regenerate `dist/` and all five host mirrors, and close the `docs/failures.jsonl` row — gaps carried by TASK 11 — done
- Group 2: Skill paths, recommendation evidence and ship reporting — done
  - TASK 6: Accept every valid group mapping — done
  - TASK 7: Read only the current install shape and safe linked skill paths — done
  - TASK 8: Return recommendations with an optional report — done
  - TASK 9: Keep both sources of recommendation evidence — done
  - TASK 10: Verify all ship steps and report current recommendations — done
- Group 3: Build writer contracts and verified closure — done
  - TASK 11: Verify skill logging and close the original failure — done
- Group 4: Challenge round 1 findings — done
  - TASK 12: An earlier build's pinned install bullet for a skill whose id has spaces (`anthropics/claude-code@Hook Development`) counts as no earlier install, so ship Step 7 marks the skill `don't promote` — done
  - TASK 13: A HANDOVER re-run, a red-report retry or a later remediation round starts a fresh subagent that skips every skill path an earlier instance logged, so it edits code without ever reading the skill while the log and `build-summary.md` report the skill as read — done
  - TASK 14: An installer line such as `- Group 1 (Engine): ...` or `- TASK GROUP 1: ...` matches neither parser, so every brief tells the writers `None.` under Skills to read and the build summary drops `## Skills`, with no warning anywhere — done
  - TASK 15: When `skills recommend` exits non-zero and Step 7 continues as its Route allows, `skills prune --artifact` records every removed skill as `don't promote` with the reason `No prior installation or current build read`, although nothing was evaluated — done
  - TASK 16: A `ship-prune-skills.md` whose table a formatter pads (`| a-good | pruned                   |`) parses to no rows, so a Step 3–10 ship resume rewrites the report without its `pruned` rows and `ship-summary.md` loses their recommendations — done
- Group 5: Challenge round 1 findings — done
  - TASK 17: An unvetted personal-repo skill can be installed at Step 6 and then read as guidance by the code-writing agents, because the installer prompt dropped its "never accept an unverified personal repo" rule in the same change that starts feeding installed skills to those agents — done
  - TASK 18: A `bkit-*` workflow skill or a non-skill path written into `## Skills by Group` reaches the holistic remediation agent unchecked, because Holistic mode reads the raw mapping instead of the `parseGroupSkills`-validated paths group briefs get — done
  - TASK 20: Hand the Holistic fix agent the gap's group briefs instead of raw `build-install-skills.md` — done
- Group 6: Planned tests the build took over — done
  - TASK 19: Take over `renders column-zero skill read examples and scoped read instructions for every build writer` from TASK 11 — done
- Group 7: Challenge round 2 findings — this group
  - TASK 21: An installer that lists a group's skills as indented sub-bullets, bare slugs (`vitest`) or folder paths (`.agents/skills/vitest/`) writes a parseable `- Group 1:` line, so `context brief` tells that group's writers `None.` under Skills to read and prints no warning — open
  - TASK 22: A Holistic fix round now receives every brief of every group, including superseded ones such as `build-brief-2-1.md` that still state Task 7's overruled contract, while its prompt no longer says a gap's task block comes from the plan, so a Holistic fix of a revised task can follow the old contract; the round also reads about 300 KB more on every attempt — open
  - TASK 23: A second `/bkit-build` run of a feature re-runs Step 6, whose installer finds the first run's skills already on disk and rewrites `build-install-skills.md` with them under `## Already Installed` and `## Newly Installed` = `None`, so every later feature that re-installs one of those skills gets `don't promote` at ship Step 7 — open
  - TASK 24: A possible security weakness in how code-writing agents follow a skill's links: told privately — open
  - TASK 25: An installer that maps an orchestration skill such as `find-skills` or `finishing-a-development-branch` to a task group gets it into every writer's brief, so a code-writing agent is told to follow skill text that installs more third-party skills without Step 6's quality bar, or merges and pushes branches, because the engine drops only `bkit-*` names — open

## The work

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** An installer that lists a group's skills as indented sub-bullets, bare slugs (`vitest`) or folder paths (`.agents/skills/vitest/`) writes a parseable `- Group 1:` line, so `context brief` tells that group's writers `None.` under Skills to read and prints no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1762` · **Round:** 2
  - **DONE WHEN:** `context brief` prints a stderr warning naming `build-install-skills.md` and the group number whenever a group's mapping is not `None` but yields no valid `SKILL.md` path (empty remainder, slugs, folder paths), and whenever an entry under `## Skills by Group` names a group in a shape `SKILL_GROUP_LINE` does not match (for example bold `**Group 1:**`); valid paths and the existing `None.` handling are unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `warns when a group line maps entries that are not valid skill paths` fails on an empty stderr and `skills` = `[]` for ``- Group 2: `vitest` `` beside `- Group 1: None.`

<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** A Holistic fix round now receives every brief of every group, including superseded ones such as `build-brief-2-1.md` that still state Task 7's overruled contract, while its prompt no longer says a gap's task block comes from the plan, so a Holistic fix of a revised task can follow the old contract; the round also reads about 300 KB more on every attempt
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:1065` · **Round:** 2
  - **DONE WHEN:** Step 10 sub-step 9's Holistic `@bkit-build-plan-gaps-remediate` `Read:` line in `.bkit/core/workflows/bkit-build.md` supplies only the newest code brief of each group that has a gap, `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md` with the highest `{n}` for each group a gap names (if present), in place of glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present), so no superseded brief reaches the Holistic fix agent (owner's shape (b), "Q170 B.2"); Gate 6 keeps its group skill mapping check; `.bkit/core/.bkit/workflows.md` Step 10 note, the five host renders and `.bkit/version` match; word growth is reported as counts, never trimmed elsewhere
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic remediation reads only the newest brief of each gap group` fails on Step 10 sub-step 9's Holistic `Read:` line supplying glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present) instead of the highest-`{n}` `build-brief-{group}-{n}.md` of each gap group
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md` fails on its TASK 20 expectation that the Holistic `Read:` line supplies glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-*.md` (if present); it now expects the newest brief of each gap group and no `build-install-skills.md`, while Gate 6 keeps its group skill mapping check

<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** A second `/bkit-build` run of a feature re-runs Step 6, whose installer finds the first run's skills already on disk and rewrites `build-install-skills.md` with them under `## Already Installed` and `## Newly Installed` = `None`, so every later feature that re-installs one of those skills gets `don't promote` at ship Step 7
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:54` · **Round:** 2
  - **DONE WHEN:** `steps finish --step=build-install-skills` keeps, in the committed `build-install-skills.md`, every pinned `## Newly Installed` bullet that the file's committed version already held, so a later Step 6 run of the same feature never drops an earlier run's install record and `skills recommend` in another feature still lists that FID under `priorBuilds`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed` fails on `steps finish --step=build-install-skills` committing a rewrite whose `## Newly Installed` is `None` after the committed version listed ``- `.agents/skills/keep-me/` — `owner/repo@keep-me` ``

<!-- bkit:task 23 end -->

<!-- bkit:task 24 start -->

- [ ] **TASK 24:** A possible security weakness in how code-writing agents follow a skill's links: told privately
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:97` · **Round:** 2
  - **DONE WHEN:** `bkit context brief` (`.bkit/core/engine/commands/workflow/context.ts`) lists, under each `### Skills to read` path in both code and `--tests-only` briefs, the linked `.md` files that `SKILL.md` links to whose resolved real path stays inside that skill's `.agents/skills/<skill>/` folder, and lists none that resolve elsewhere; the `build-skill-reads` clause in `.bkit/instructions.md` § Clauses and the three writer prompts (`bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`) tell writers to open at most one task-matched linked `.md`, and only one their brief lists under that skill (owner's shape (a), "Q171 B.1", which narrows the owner's Q1 A reading rule); the five host renders and `.bkit/version` match; word growth is reported as counts, never trimmed elsewhere
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `brief lists the linked skill files each skill path allows` fails on `brief` listing no linked `.md` under a `Skills to read` path whose `SKILL.md` links one file inside its folder and one that resolves outside it
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build writers open only the linked skill files their brief lists` fails on the `build-skill-reads` clause and the three writer prompts letting a writer choose a linked `.md` that its brief does not list

<!-- bkit:task 24 end -->

<!-- bkit:task 25 start -->

- [ ] **TASK 25:** An installer that maps an orchestration skill such as `find-skills` or `finishing-a-development-branch` to a task group gets it into every writer's brief, so a code-writing agent is told to follow skill text that installs more third-party skills without Step 6's quality bar, or merges and pushes branches, because the engine drops only `bkit-*` names
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1212` · **Round:** 2
  - **DONE WHEN:** `parseGroupSkills` in `context.ts` and the given filter in `summary.ts` drop the planning, isolation, delegation and skill-discovery skills that `.agents/skills.md` § Activation Rules leaves to the workflow (`brainstorming`, `writing-plans`, `executing-plans`, `using-git-worktrees`, `finishing-a-development-branch`, `dispatching-parallel-agents`, `subagent-driven-development`, `using-superpowers`, `find-skills`) the same way they drop `bkit-*`, so no brief lists one, and the existing `context.test.ts` brief tests still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `drops planning and orchestration skills from Skills by Group` fails on `brief` emitting `skills` with `.agents/skills/find-skills/SKILL.md` and `.agents/skills/finishing-a-development-branch/SKILL.md` and writing both under `### Skills to read` when the group line maps them and both files exist

<!-- bkit:task 25 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit context brief` parses `## Skills by Group` from `build-install-skills.md`, renders `### Skills to read` outside `workBytes` in both code and `--tests-only` briefs, and emits `skills` | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `parseGroupSkills` drops missing `SKILL.md` files, `..` traversal paths, non-skill paths and `bkit-*` workflow skills while deduplicating valid `.agents/skills/<skill>/SKILL.md` paths | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `bkit context brief` writes `None.` under `### Skills to read` when a group maps to `None` or is added after Step 6, and omits the section when `build-install-skills.md` is absent | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `bkit-build-install-skills.md` specifies `## Skills by Group` and folder-first `## Newly Installed`, and all three build code-writing prompts (`bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`) read `### Skills to read` (once per invocation, even when an earlier invocation logged the path) and log `SKILL — read:` while keeping `Skills` out of subagent prompts and `External skills` present | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| `bkit-build.md` Gate 6 checks per-group skill mapping and Step 10 Holistic `@bkit-build-plan-gaps-remediate` `Read:` includes `build-install-skills.md` (if present) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| accepts mixed bare and quoted dotted group paths while rejecting traversal | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 6 |
| checks installation and group mapping separately at Gate 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| build writers re-read briefed skills in each fresh invocation | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| keeps skill paths from a titled group line and warns when Skills by Group has no parseable line | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 14 |
| bkit-build-install-skills keeps the full third-party skill quality bar | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| holistic remediation reads only engine-validated skill paths | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |
| bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| warns when a group line maps entries that are not valid skill paths | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 21 |
| holistic remediation reads only the newest brief of each gap group | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 23 |
| brief lists the linked skill files each skill path allows | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 24 |
| build writers open only the linked skill files their brief lists | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 24 |
| drops planning and orchestration skills from Skills by Group | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 25 |

### Planned tests taken over from earlier tasks

- TASK 22 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md` — taken over from TASK 20; rewrite that test case so it fails until this task's code exists
