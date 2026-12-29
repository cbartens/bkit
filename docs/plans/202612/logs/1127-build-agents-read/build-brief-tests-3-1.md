# Brief: group 3 — Build writer contracts and verified closure (tests)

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
- Group 2: Skill paths, recommendation evidence and ship reporting — done
  - TASK 6: Accept every valid group mapping — done
  - TASK 7: Read only the current install shape and safe linked skill paths — done
  - TASK 8: Return recommendations with an optional report — done
  - TASK 9: Keep both sources of recommendation evidence — done
  - TASK 10: Verify all ship steps and report current recommendations — done
- Group 3: Build writer contracts and verified closure — this group
  - TASK 11: Verify skill logging and close the original failure — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Verify skill logging and close the original failure
  - **UPDATE:** `.bkit/core/prompts/bkit-build-install-skills.md`: Apply the skill mapping and read contracts in the plan.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: Apply the skill mapping and read contracts in the plan.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: Apply the skill mapping and read contracts in the plan.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: Apply the skill mapping and read contracts in the plan (owner-approved in § Breaking Changes & Naming Review `Sensitive-file changes`). Keep the restored Process step 4 instruction (Q77, Q81) to read a supplied holistic gate log and count each failure in it as one gap, with the verify-report, task-read and group-gate behaviour unchanged.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Split the Gate 6 installation and group mapping checks (owner-approved in § Breaking Changes & Naming Review `Sensitive-file changes`).
  - **UPDATE:** `.bkit/instructions.md`: Share skill instructions with slots for log scope.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: Sync the prompt catalog.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Sync the build catalog.
  - **UPDATE:** `docs/testing.md`: Update affected inventory entries.
  - **UPDATE:** `docs/failures.jsonl`: After proof, append the same-key CLOSED row specified in Task 5.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: Add the regression case below.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: Add the regression case below.
  - **READ:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: the holistic gate log assertion (`:667`) that must stay unchanged and green.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 10
  - **DONE WHEN:** The installer retains eligibility exclusions and accurate counts and maps every group. Writers read only open tasks’ skills before edits, never execute scripts and read at most one matching linked Markdown file per skill. Holistic remediation selects the gap’s group and skips paths logged in this or earlier remediation rounds. Each output block shows the literal column-zero SKILL — read: line with a backticked path. All five hosts, catalogs, generated snapshots and affected tests pass before the original failure is closed. `local-gate-audit.test.ts` passes unchanged. `pnpm bkit:text:ceiling check` exits 0; genuine new wording is raised only through the owner's own `update` command at review, and no other text is trimmed to fit.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `renders column-zero skill read examples and scoped read instructions for every build writer` fails on missing output examples or incomplete log scopes
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `checks installation and group mapping separately at Gate 6` fails on a single combined gate item

<!-- bkit:task 11 end -->

### Earlier tasks this group depends on

- TASK 10 (group 2, done): Verify all ship steps and report current recommendations — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit-build-install-skills.md` specifies `## Skills by Group` and folder-first `## Newly Installed`, and all three build code-writing prompts (`bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`) read `### Skills to read` (skipping paths already logged `SKILL — read:`) and log `SKILL — read:` while keeping `Skills` out of subagent prompts and `External skills` present | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Host prompt renderers (`applyEffortRemap` with `substituteWorkflow`, `applyT3`, `applyCodexAgent`, `applyOpencodeAgent`, `applyAntigravityPrompt`) preserve `## Skills by Group`, `Skills to read` and `SKILL — read:` across all five supported hosts | Unit | `.bkit/core/engine/render/hosts.test.ts` | 3 |
| `bkit-build.md` Gate 6 checks per-group skill mapping and Step 10 Holistic `@bkit-build-plan-gaps-remediate` `Read:` includes `build-install-skills.md` (if present) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| renders column-zero skill read examples and scoped read instructions for every build writer | Unit | `.bkit/core/engine/render/hosts.test.ts` | 11 |
| checks installation and group mapping separately at Gate 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |

## Deviations

Manager instruction (Decision order step 1; not an owner answer):

- Tasks 7 and 9 as written in `build-brief-2-1.md` are replaced by the plan as revised in commit `1d7130580`, which follows the owner's Q101 A and Q102 A.
- Tasks 6, 8 and 10 stay done.
- Judge Tasks 7 and 9 only against the revised plan.
