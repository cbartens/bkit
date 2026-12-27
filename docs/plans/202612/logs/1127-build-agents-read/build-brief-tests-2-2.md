# Brief: group 2 — Skill paths, recommendation evidence and ship reporting (tests)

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

## Where it fits

- Group 1: Build skill brief handoff, ship promotion recommendations, workflows and mirror sync — done
  - TASK 1: Hand per-group `SKILL.md` paths through `bkit context brief` and report given vs read skills in `buildSummary` — gaps carried by TASK 6 — done
  - TASK 2: Add `bkit skills recommend`, extend `bkit skills prune --artifact`, and render `## Pruned Skills` in `ship-summary.md` — gaps carried by TASK 7 — done
  - TASK 3: Update `@bkit-build-install-skills` and the three build code-writing prompts for per-group skill mapping and file-read logging — done
  - TASK 4: Wire pre-prune recommendations and summary refresh into `bkit-ship.md` Step 7 and update `bkit-build.md` Gate 6 and Step 10 — gaps carried by TASK 10 — done
  - TASK 5: Update `docs/testing.md`, regenerate `dist/` and all five host mirrors, and close the `docs/failures.jsonl` row — gaps carried by TASK 11 — done
- Group 2: Skill paths, recommendation evidence and ship reporting — this group
  - TASK 6: Accept every valid group mapping — done
  - TASK 7: Read only the current install shape and safe linked skill paths — open
  - TASK 8: Return recommendations with an optional report — done
  - TASK 9: Keep both sources of recommendation evidence — open
  - TASK 10: Verify all ship steps and report current recommendations — done
- Group 3: Build writer contracts and verified closure — next
  - TASK 11: Verify skill logging and close the original failure — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Read only the current install shape and safe linked skill paths
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.ts`: Make `priorBuildInstalls` read only the pinned `` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` bullet and remove the older-layout fallbacks (prose, tables, bare package lines, column-0 slug bullets, folders without the trailing slash). Make `readSkillsInBuild` ignore paths with a `..` segment or outside `.agents/skills/<skill>/`. Apply the dotted name grammar to installs, read logs and resumed report rows. Ignore indented sub-bullets and unrelated logs.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: Replace the test `retains dotted skill rows and recognizes historical folders and linked Markdown reads` with the first test below, rewrite TASK 2's earlier-build test to the pinned shape, add the dot-dot test, and remove the assertions that older layouts count.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes, § Edge Cases and the original task contract.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Pinned install bullets, linked Markdown reads and resumed dotted rows keep their skill identity. Older layouts, dot-dot paths and paths outside the skill folder count as no evidence.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `retains dotted skill rows from current install bullets and linked Markdown reads` fails on prose or slash-less folders from older layouts still counting as earlier installs
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when an earlier feature build-install-skills.md installed the skill` fails on tables, bare package lines and slug bullets still marking the skill `recommend permanent`
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `ignores linked skill reads with dot-dot segments or paths outside the skill folder` fails on `.agents/skills/x/../../foo.md` being counted as a read of skill `x`

<!-- bkit:task 7 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Keep both sources of recommendation evidence
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.ts`: Retain sorted unique priorBuilds and readLogs per skill. Show both when present and preserve pruned evidence on resume.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: Replace the test `reports both prior build identifiers and current log filenames on resume` with the test below, whose earlier-build fixtures use the pinned install bullet.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 8
  - **DONE WHEN:** The structured results and report identify all matching earlier builds and current read logs, without duplicate evidence or reads from unrelated files.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `reports both prior build identifiers from current install bullets and current log filenames on resume` fails on a generic reason that omits source identifiers

<!-- bkit:task 9 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Add `bkit skills recommend`, extend `bkit skills prune --artifact`, and render `## Pruned Skills` in `ship-summary.md` — gaps carried by TASK 7 — `.bkit/core/engine/commands/workflow/skills.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/skills.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`
- TASK 8 (group 2, done): Return recommendations with an optional report — `.bkit/core/engine/commands/workflow/skills.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/skills.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `priorBuildInstalls` and `bkit skills recommend` mark an unlisted skill `recommend permanent` when an earlier `## Newly Installed` lists it in the pinned `` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` bullet, and `don't promote` for older layouts, indented sub-bullets and `@latest` prose | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| `readSkillsInBuild` and `bkit skills recommend` mark an unlisted skill `recommend permanent` when a `build-plan-*-log.md` in this feature logged `SKILL — read:` for it, and `don't promote` when neither condition holds | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend --artifact` and `bkit skills prune --artifact` preserve existing `ship-prune-skills.md` rows when re-run on a ship resume after skills were already pruned | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend` and `bkit skills prune --artifact` handle missing `.agents/skills.md` (`skipped: "no-registry"`) and failed `npx skills remove` exits without losing pre-prune recommendations or touching `.agents/skills.md` | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills prune --artifact` rewrites the recommendation artifact with `pruned` or `failed (still installed)` status while returning the unchanged `{ removed, kept, failed, skipped }` JSON shape | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| retains dotted skill rows from current install bullets and linked Markdown reads | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| ignores linked skill reads with dot-dot segments or paths outside the skill folder | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| returns structured recommendations without an artifact and skips a missing registry | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 8 |
| reports both prior build identifiers from current install bullets and current log filenames on resume | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 9 |

### Planned tests taken over from earlier tasks

- TASK 7 `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when an earlier feature build-install-skills.md installed the skill` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists

## Deviations

Manager instruction (Decision order step 1; not an owner answer):

- Tasks 7 and 9 as written in `build-brief-2-1.md` are replaced by the plan as revised in commit `1d7130580`, which follows the owner's Q101 A and Q102 A.
- Tasks 6, 8 and 10 stay done.
- Judge Tasks 7 and 9 only against the revised plan.
