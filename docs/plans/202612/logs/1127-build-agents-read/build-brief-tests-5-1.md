# Brief: group 5 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 1 findings — done
  - TASK 12: An earlier build's pinned install bullet for a skill whose id has spaces (`anthropics/claude-code@Hook Development`) counts as no earlier install, so ship Step 7 marks the skill `don't promote` — done
  - TASK 13: A HANDOVER re-run, a red-report retry or a later remediation round starts a fresh subagent that skips every skill path an earlier instance logged, so it edits code without ever reading the skill while the log and `build-summary.md` report the skill as read — done
  - TASK 14: An installer line such as `- Group 1 (Engine): ...` or `- TASK GROUP 1: ...` matches neither parser, so every brief tells the writers `None.` under Skills to read and the build summary drops `## Skills`, with no warning anywhere — done
  - TASK 15: When `skills recommend` exits non-zero and Step 7 continues as its Route allows, `skills prune --artifact` records every removed skill as `don't promote` with the reason `No prior installation or current build read`, although nothing was evaluated — done
  - TASK 16: A `ship-prune-skills.md` whose table a formatter pads (`| a-good | pruned                   |`) parses to no rows, so a Step 3–10 ship resume rewrites the report without its `pruned` rows and `ship-summary.md` loses their recommendations — done
- Group 5: Challenge round 1 findings — this group
  - TASK 17: An unvetted personal-repo skill can be installed at Step 6 and then read as guidance by the code-writing agents, because the installer prompt dropped its "never accept an unverified personal repo" rule in the same change that starts feeding installed skills to those agents — open
  - TASK 18: A `bkit-*` workflow skill or a non-skill path written into `## Skills by Group` reaches the holistic remediation agent unchecked, because Holistic mode reads the raw mapping instead of the `parseGroupSkills`-validated paths group briefs get — open
- Group 6: Planned tests the build took over — next
  - TASK 19: Take over `renders column-zero skill read examples and scoped read instructions for every build writer` from TASK 11 — open

## The work

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** An unvetted personal-repo skill can be installed at Step 6 and then read as guidance by the code-writing agents, because the installer prompt dropped its "never accept an unverified personal repo" rule in the same change that starts feeding installed skills to those agents
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-install-skills.md:50` · **Round:** 1
  - **DONE WHEN:** Step 6 of `.bkit/core/prompts/bkit-build-install-skills.md` again accepts a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars, and never from an unverified personal repo, matching `.agents/skills.md`; the `.bkit/instructions.md` local entry and all five host mirrors carry the same text; a test pins it; `pnpm bkit:text:ceiling check` exits 0 after the owner's own `pnpm bkit:text:ceiling update` (the Task 11 ceiling rule, answered in `build-decision-1-3.md` Q1), with no other text trimmed to fit
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-install-skills keeps the full third-party skill quality bar` fails on Step 6 lacking `Never accept an unverified personal repo` and the exclusive `only when` acceptance rule

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** A `bkit-*` workflow skill or a non-skill path written into `## Skills by Group` reaches the holistic remediation agent unchecked, because Holistic mode reads the raw mapping instead of the `parseGroupSkills`-validated paths group briefs get
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:88` · **Round:** 1
  - **DONE WHEN:** Holistic remediation reads only skill paths the engine has validated with the `parseGroupSkills` rules (for example the gap's group brief `### Skills to read`), never a raw `Skills by Group` entry, so a `bkit-*`, traversal, non-skill or missing path in `build-install-skills.md` reaches no remediation agent; decision `1127-build-skills-read-by-path-via-brief` is updated if the holistic source changes; the TASK 4 test `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md` is taken over if its `Read:` assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic remediation reads only engine-validated skill paths` fails on the gaps-remediate Holistic line taking paths straight from `build-install-skills.md` § `Skills by Group`

<!-- bkit:task 18 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit-build-install-skills.md` specifies `## Skills by Group` and folder-first `## Newly Installed`, and all three build code-writing prompts (`bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`) read `### Skills to read` (once per invocation, even when an earlier invocation logged the path) and log `SKILL — read:` while keeping `Skills` out of subagent prompts and `External skills` present | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| `bkit-build.md` Gate 6 checks per-group skill mapping and Step 10 Holistic `@bkit-build-plan-gaps-remediate` `Read:` includes `build-install-skills.md` (if present) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| checks installation and group mapping separately at Gate 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| build writers re-read briefed skills in each fresh invocation | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| bkit-build-install-skills keeps the full third-party skill quality bar | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| holistic remediation reads only engine-validated skill paths | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |

## Deviations

Manager instruction (Decision order step 1; not an owner answer):

- Tasks 7 and 9 as written in `build-brief-2-1.md` are replaced by the plan as revised in commit `1d7130580`, which follows the owner's Q101 A and Q102 A.
- Tasks 6, 8 and 10 stay done.
- Judge Tasks 7 and 9 only against the revised plan.
