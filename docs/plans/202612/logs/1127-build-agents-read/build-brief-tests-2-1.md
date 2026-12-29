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
| Back-filling historical `build-install-skills.md` logs into the structured `## Newly Installed` bullet shape (`Exempt`, key `1127-backfill-historical-build-install-skills-logs`) | `priorBuildInstalls` parses historical `.agents/skills/<skill>` paths and leading skill-slug bullets directly; rewriting 83 archived logs is an unrequested migration (`bkit migrations`), and no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row needs archived logs edited | Standalone owner-requested migration cycle if ever needed (`docs/deferrals.jsonl` key `1127-backfill-historical-build-install-skills-logs`) |
| Measuring whether reading installed skills improves build code quality (`Exempt`, key `1127-measure-skill-read-code-quality-impact`) | `#1127` § Open questions (1) and the 2026-11-30 owner comment state that code-quality impact is unmeasured today and that this plan's per-group read log is only the initial dataset; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires an evaluation study now | Separate evaluation follow-up once runs accumulate (`docs/deferrals.jsonl` key `1127-measure-skill-read-code-quality-impact`) |
| Broader per-skill reference-file read policy beyond `Q1`'s task-matched index links (`Exempt`, key `1127-per-skill-reference-read-policy`) | `Q1` covers opening a task-matched linked `.md` file when `SKILL.md` indexes topic files; designing per-skill token budgets, manifest metadata or recursive reference loading requires its own design cycle and no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row needs it | Separate future cycle (`docs/deferrals.jsonl` key `1127-per-skill-reference-read-policy`) |

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Build skill brief handoff, ship promotion recommendations, workflows and mirror sync — done
  - TASK 1: Hand per-group `SKILL.md` paths through `bkit context brief` and report given vs read skills in `buildSummary` — gaps carried by TASK 6 — done
  - TASK 2: Add `bkit skills recommend`, extend `bkit skills prune --artifact`, and render `## Pruned Skills` in `ship-summary.md` — gaps carried by TASK 7 — done
  - TASK 3: Update `@bkit-build-install-skills` and the three build code-writing prompts for per-group skill mapping and file-read logging — done
  - TASK 4: Wire pre-prune recommendations and summary refresh into `bkit-ship.md` Step 7 and update `bkit-build.md` Gate 6 and Step 10 — gaps carried by TASK 10 — done
  - TASK 5: Update `docs/testing.md`, regenerate `dist/` and all five host mirrors, and close the `docs/failures.jsonl` row — gaps carried by TASK 11 — done
- Group 2: Skill paths, recommendation evidence and ship reporting — this group
  - TASK 6: Accept every valid group mapping — open
  - TASK 7: Preserve valid historical and linked skill paths — open
  - TASK 8: Return recommendations with an optional report — open
  - TASK 9: Keep both sources of recommendation evidence — open
  - TASK 10: Verify all ship steps and report current recommendations — open
- Group 3: Build writer contracts and verified closure — next
  - TASK 11: Verify skill logging and close the original failure — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Accept every valid group mapping
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: Parse bare and backticked paths separated by commas or spaces. Permit dotted names, deduplicate existing paths and reject traversal, missing files and workflow skills.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: Keep valid dotted paths in group evidence.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: Add the regression case below.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Code and test briefs preserve valid paths in order and exclude unsafe entries.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `accepts mixed bare and quoted dotted group paths while rejecting traversal` fails on bare paths and dotted names disappearing

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Preserve valid historical and linked skill paths
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.ts`: Apply the planned name grammar across historical installs, read logs and resumed report rows. Ignore indented sub-bullets, display names and unrelated logs.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: Add the regression case below.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Historical folders with or without a slash, linked Markdown reads and resumed dotted rows retain their skill identity.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `retains dotted skill rows and recognizes historical folders and linked Markdown reads` fails on missing trailing slashes, dotted names or nested Markdown reads being dropped

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Return recommendations with an optional report
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.ts`: Implement the planned recommend result and optional artifact. Skip evaluation without the registry. Keep prune output unchanged.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: Sync the command contract with pnpm cli:sync.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: Add the regression case below.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 7
  - **DONE WHEN:** The CLI returns recommendations and skipped with or without a report, emits the planned missing-registry warning and optional skip line, and leaves installed skills untouched.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `returns structured recommendations without an artifact and skips a missing registry` fails on a required artifact or missing no-registry result

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Keep both sources of recommendation evidence
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.ts`: Retain sorted unique priorBuilds and readLogs per skill. Show both when present and preserve pruned evidence on resume.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: Add the regression case below.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 8
  - **DONE WHEN:** The structured results and report identify all matching earlier builds and current read logs, without duplicate evidence or reads from unrelated files.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `reports both prior build identifiers and current log filenames on resume` fails on a generic reason that omits source identifiers

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Verify all ship steps and report current recommendations
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: Take over only the named test. Recognize actual start and setup rows, steps finish and workflows close. Keep all twelve canonical keys and all other assertions.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: Keep Step 6 unchanged. In Step 7 narrate each current recommendation and reason, distinguish missing registry and nonblocking failures, and avoid stale results. Preserve the checks and finish failure path.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Sync the Step 7 catalog.
  - **UPDATE:** `.bkit/instructions.md`: Sync the scoped workflow wording.
  - **READ:** `docs/plans/202612/1127-build-agents-read-plan.md`: § Architecture & Component Changes and the original task contract.
  - **DEPENDS ON:** 9
  - **DONE WHEN:** The original test covers all twelve actual steps without altering lifecycle commands. Step 7 uses the structured result and warns without stopping on recommendation or summary failure.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` fails on only nine lifecycle keys being recognized
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `reports current recommendations and reasons only on successful evaluation` fails on unconditional narration after failure or skip

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Hand per-group `SKILL.md` paths through `bkit context brief` and report given vs read skills in `buildSummary` — gaps carried by TASK 6 — `.bkit/core/engine/commands/workflow/context.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/context.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`
- TASK 2 (group 1, done): Add `bkit skills recommend`, extend `bkit skills prune --artifact`, and render `## Pruned Skills` in `ship-summary.md` — gaps carried by TASK 7 — `.bkit/core/engine/commands/workflow/skills.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/skills.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit context brief` parses `## Skills by Group` from `build-install-skills.md`, renders `### Skills to read` outside `workBytes` in both code and `--tests-only` briefs, and emits `skills` | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `parseGroupSkills` drops missing `SKILL.md` files, `..` traversal paths, non-skill paths and `bkit-*` workflow skills while deduplicating valid `.agents/skills/<skill>/SKILL.md` paths | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `bkit context brief` writes `None.` under `### Skills to read` when a group maps to `None` or is added after Step 6, and omits the section when `build-install-skills.md` is absent | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `priorBuildInstalls` and `bkit skills recommend` mark an unlisted skill `recommend permanent` across real historical `## Newly Installed` shapes (`.agents/skills/<skill>/`, column-0 `` - `<skill>` `` with `@Hook Development`, table first-cell skill rows, bare `` <skill> — `owner/repo@...` ``, and paragraph prose) while ignoring indented sub-bullets and `@latest` tags | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `readSkillsInBuild` and `bkit skills recommend` mark an unlisted skill `recommend permanent` when a `build-plan-*-log.md` in this feature logged `SKILL — read:` for it, and `don't promote` when neither condition holds | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend --artifact` and `bkit skills prune --artifact` preserve existing `ship-prune-skills.md` rows when re-run on a ship resume after skills were already pruned | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend` and `bkit skills prune --artifact` handle missing `.agents/skills.md` (`skipped: "no-registry"`) and failed `npx skills remove` exits without losing pre-prune recommendations or touching `.agents/skills.md` | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills prune --artifact` rewrites the recommendation artifact with `pruned` or `failed (still installed)` status while returning the unchanged `{ removed, kept, failed, skipped }` JSON shape | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit-ship.md` Step 7 runs `bkit skills recommend` before `bkit skills prune`, warns and continues on non-zero exits, records `ship-prune-skills.md`, and refreshes `ship-summary.md` while keeping the canonical 12 `ship-*` step-key set intact | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
| accepts mixed bare and quoted dotted group paths while rejecting traversal | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 6 |
| retains dotted skill rows and recognizes historical folders and linked Markdown reads | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 7 |
| returns structured recommendations without an artifact and skips a missing registry | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 8 |
| reports both prior build identifiers and current log filenames on resume | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 9 |
| Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 10 |
| reports current recommendations and reasons only on successful evaluation | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 10 |

### Planned tests taken over from earlier tasks

- TASK 10 `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` — taken over from TASK 4; rewrite that test case so it fails until this task's code exists
