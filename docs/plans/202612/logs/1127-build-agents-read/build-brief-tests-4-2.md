# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 1 findings — this group
  - TASK 12: An earlier build's pinned install bullet for a skill whose id has spaces (`anthropics/claude-code@Hook Development`) counts as no earlier install, so ship Step 7 marks the skill `don't promote` — open
  - TASK 13: A HANDOVER re-run, a red-report retry or a later remediation round starts a fresh subagent that skips every skill path an earlier instance logged, so it edits code without ever reading the skill while the log and `build-summary.md` report the skill as read — open
  - TASK 14: An installer line such as `- Group 1 (Engine): ...` or `- TASK GROUP 1: ...` matches neither parser, so every brief tells the writers `None.` under Skills to read and the build summary drops `## Skills`, with no warning anywhere — open
  - TASK 15: When `skills recommend` exits non-zero and Step 7 continues as its Route allows, `skills prune --artifact` records every removed skill as `don't promote` with the reason `No prior installation or current build read`, although nothing was evaluated — open
  - TASK 16: A `ship-prune-skills.md` whose table a formatter pads (`| a-good | pruned                   |`) parses to no rows, so a Step 3–10 ship resume rewrites the report without its `pruned` rows and `ship-summary.md` loses their recommendations — open
- Group 5: Challenge round 1 findings — next
  - TASK 17: An unvetted personal-repo skill can be installed at Step 6 and then read as guidance by the code-writing agents, because the installer prompt dropped its "never accept an unverified personal repo" rule in the same change that starts feeding installed skills to those agents — open
  - TASK 18: A `bkit-*` workflow skill or a non-skill path written into `## Skills by Group` reaches the holistic remediation agent unchecked, because Holistic mode reads the raw mapping instead of the `parseGroupSkills`-validated paths group briefs get — open

## The work

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** An earlier build's pinned install bullet for a skill whose id has spaces (`anthropics/claude-code@Hook Development`) counts as no earlier install, so ship Step 7 marks the skill `don't promote`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:58` · **Round:** 1
  - **DONE WHEN:** `priorBuildInstalls` counts a column-0 pinned bullet whose `{owner/repo}@{skill}` span contains spaces, and still ignores indented sub-bullets, folders without the trailing slash, prose and slug bullets
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `counts a pinned install bullet whose skill id contains spaces as an earlier install` fails on `priorBuildInstalls` returning an empty set for ``- `.agents/skills/hook-development/` — `anthropics/claude-code@Hook Development` ``

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** A HANDOVER re-run, a red-report retry or a later remediation round starts a fresh subagent that skips every skill path an earlier instance logged, so it edits code without ever reading the skill while the log and `build-summary.md` report the skill as read
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:94` · **Round:** 1
  - **DONE WHEN:** The `build-skill-reads` clause and all three writer prompts, in source and in all five host renders, tell each invocation to read every briefed `SKILL.md` path before its first edit, even when an earlier invocation's log or an earlier remediation round's log records `SKILL — read:` for it, and to append one `SKILL — read:` line per path per invocation; no prompt tells the agent to skip a path an earlier invocation logged; `build-summary.md` still lists each read path once per group
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build writers re-read briefed skills in each fresh invocation` fails on the three writer prompts skipping paths "not yet logged `SKILL — read:`" in a log that earlier invocations wrote
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:` fails on the code-writing prompts still requiring `not yet logged` or `already logged` skip wording instead of a once-per-invocation read

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** An installer line such as `- Group 1 (Engine): ...` or `- TASK GROUP 1: ...` matches neither parser, so every brief tells the writers `None.` under Skills to read and the build summary drops `## Skills`, with no warning anywhere
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1205` · **Round:** 1
  - **DONE WHEN:** A mapping line that names the group with extra text before the colon still yields its paths in both `context.ts` and `summary.ts`, and `context brief` prints a stderr warning naming `build-install-skills.md` when the file exists but its `## Skills by Group` section is missing or holds no parseable group line
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `keeps skill paths from a titled group line and warns when Skills by Group has no parseable line` fails on `skills` = `[]` and an empty stderr for ``- Group 2 (Engine): `.agents/skills/vitest/SKILL.md` ``

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** When `skills recommend` exits non-zero and Step 7 continues as its Route allows, `skills prune --artifact` records every removed skill as `don't promote` with the reason `No prior installation or current build read`, although nothing was evaluated
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:306` · **Round:** 1
  - **DONE WHEN:** A row that prune creates without a prior recommendation says no recommendation was evaluated (for example `not evaluated`, with a reason naming the missing recommend run) instead of `don't promote`, and rows that recommend wrote keep their recommendation and reason
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `marks a pruned skill without a recommendation row as not evaluated` fails on prune writing `| read-me | pruned | don't promote | No prior installation or current build read |` for a skill that `build-plan-tasks-1-log.md` logged `SKILL — read:`

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** A `ship-prune-skills.md` whose table a formatter pads (`| a-good | pruned                   |`) parses to no rows, so a Step 3–10 ship resume rewrites the report without its `pruned` rows and `ship-summary.md` loses their recommendations
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:113` · **Round:** 1
  - **DONE WHEN:** `reportRows` trims cell padding and skips a `<!-- prettier-ignore -->` line, and `writeReport` puts `<!-- prettier-ignore -->` directly above the table, so a padded report keeps every row on resume
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `keeps pruned rows from a padded report on resume` fails on `skills recommend --artifact` rewriting a report whose only row is a padded `pruned` row as `None.`

<!-- bkit:task 16 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit context brief` parses `## Skills by Group` from `build-install-skills.md`, renders `### Skills to read` outside `workBytes` in both code and `--tests-only` briefs, and emits `skills` | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `parseGroupSkills` drops missing `SKILL.md` files, `..` traversal paths, non-skill paths and `bkit-*` workflow skills while deduplicating valid `.agents/skills/<skill>/SKILL.md` paths | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `bkit context brief` writes `None.` under `### Skills to read` when a group maps to `None` or is added after Step 6, and omits the section when `build-install-skills.md` is absent | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `priorBuildInstalls` and `bkit skills recommend` mark an unlisted skill `recommend permanent` when an earlier `## Newly Installed` lists it in the pinned `` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` bullet, and `don't promote` for older layouts, indented sub-bullets and `@latest` prose | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| `readSkillsInBuild` and `bkit skills recommend` mark an unlisted skill `recommend permanent` when a `build-plan-*-log.md` in this feature logged `SKILL — read:` for it, and `don't promote` when neither condition holds | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend --artifact` and `bkit skills prune --artifact` preserve existing `ship-prune-skills.md` rows when re-run on a ship resume after skills were already pruned | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend` and `bkit skills prune --artifact` handle missing `.agents/skills.md` (`skipped: "no-registry"`) and failed `npx skills remove` exits without losing pre-prune recommendations or touching `.agents/skills.md` | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills prune --artifact` rewrites the recommendation artifact with `pruned` or `failed (still installed)` status while returning the unchanged `{ removed, kept, failed, skipped }` JSON shape | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit-build-install-skills.md` specifies `## Skills by Group` and folder-first `## Newly Installed`, and all three build code-writing prompts (`bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`) read `### Skills to read` (once per invocation, even when an earlier invocation logged the path) and log `SKILL — read:` while keeping `Skills` out of subagent prompts and `External skills` present | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| `bkit-build.md` Gate 6 checks per-group skill mapping and Step 10 Holistic `@bkit-build-plan-gaps-remediate` `Read:` includes `build-install-skills.md` (if present) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| accepts mixed bare and quoted dotted group paths while rejecting traversal | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 6 |
| retains dotted skill rows from current install bullets and linked Markdown reads | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| ignores linked skill reads with dot-dot segments or paths outside the skill folder | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| returns structured recommendations without an artifact and skips a missing registry | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 8 |
| reports both prior build identifiers from current install bullets and current log filenames on resume | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 9 |
| checks installation and group mapping separately at Gate 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| counts a pinned install bullet whose skill id contains spaces as an earlier install | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 12 |
| build writers re-read briefed skills in each fresh invocation | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| keeps skill paths from a titled group line and warns when Skills by Group has no parseable line | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 14 |
| marks a pruned skill without a recommendation row as not evaluated | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 15 |
| keeps pruned rows from a padded report on resume | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 16 |
| bkit-build-install-skills keeps the full third-party skill quality bar | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| holistic remediation reads only engine-validated skill paths | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |

### Planned tests that already exist

- TASK 12 `.bkit/core/engine/commands/workflow/skills.test.ts` `counts a pinned install bullet whose skill id contains spaces as an earlier install` — exists at `.bkit/core/engine/commands/workflow/skills.test.ts:608`; update that test in place: add expectations, never remove or loosen one
- TASK 13 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build writers re-read briefed skills in each fresh invocation` — exists at `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:50`; update that test in place: add expectations, never remove or loosen one
- TASK 14 `.bkit/core/engine/commands/workflow/context.test.ts` `keeps skill paths from a titled group line and warns when Skills by Group has no parseable line` — exists at `.bkit/core/engine/commands/workflow/context.test.ts:1920`; update that test in place: add expectations, never remove or loosen one
- TASK 15 `.bkit/core/engine/commands/workflow/skills.test.ts` `marks a pruned skill without a recommendation row as not evaluated` — exists at `.bkit/core/engine/commands/workflow/skills.test.ts:624`; update that test in place: add expectations, never remove or loosen one
- TASK 16 `.bkit/core/engine/commands/workflow/skills.test.ts` `keeps pruned rows from a padded report on resume` — exists at `.bkit/core/engine/commands/workflow/skills.test.ts:643`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 13 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:` — taken over from TASK 3; rewrite that test case so it fails until this task's code exists

## Deviations

Manager instruction (Decision order step 1; not an owner answer):

- Tasks 7 and 9 as written in `build-brief-2-1.md` are replaced by the plan as revised in commit `1d7130580`, which follows the owner's Q101 A and Q102 A.
- Tasks 6, 8 and 10 stay done.
- Judge Tasks 7 and 9 only against the revised plan.
