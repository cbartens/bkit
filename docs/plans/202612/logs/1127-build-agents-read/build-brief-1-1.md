# Brief: group 1 — Build skill brief handoff, ship promotion recommendations, workflows and mirror sync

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

- Group 1: Build skill brief handoff, ship promotion recommendations, workflows and mirror sync — this group
  - TASK 1: Hand per-group `SKILL.md` paths through `bkit context brief` and report given vs read skills in `buildSummary` — open
  - TASK 2: Add `bkit skills recommend`, extend `bkit skills prune --artifact`, and render `## Pruned Skills` in `ship-summary.md` — open
  - TASK 3: Update `@bkit-build-install-skills` and the three build code-writing prompts for per-group skill mapping and file-read logging — open
  - TASK 4: Wire pre-prune recommendations and summary refresh into `bkit-ship.md` Step 7 and update `bkit-build.md` Gate 6 and Step 10 — open
  - TASK 5: Update `docs/testing.md`, regenerate `dist/` and all five host mirrors, and close the `docs/failures.jsonl` row — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Hand per-group `SKILL.md` paths through `bkit context brief` and report given vs read skills in `buildSummary`
  - **UPDATE:** `briefText` in `.bkit/core/engine/commands/workflow/context.ts`: export `parseGroupSkills(installLogText, top)` validating existing `.agents/skills/<skill>/SKILL.md` paths (rejecting `..`, non-skill paths and `bkit-*`), add `skills` and `skillsRecorded` to `BriefInput`, render `### Skills to read` under `## Where it fits` (outside `workBytes`) in code and `--tests-only` briefs, and update `contextCommand.verbs.brief`'s `summary`, `output` and all three `ctx.emit` branches (`:1661`, `:1686`, `:1734`) to emit `skills`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: render `## Skills` on `build` summaries using exact-path `input.read` from `build-install-skills.md` § `Skills by Group`, `build-plan-{tests,tasks}-{G}-log.md`, and `artifactsOf(row)` for `build-plan-gaps-remediate` and `build-plan-gaps-remediate-holistic` rows (omitting `## Skills` when `[skills=false]` left no skill artifacts, and leaving `design`, `plan` and `debug` summaries byte-unchanged)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync `context brief` CLI output documentation via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: add unit tests for `parseGroupSkills`, `briefText` (`workBytes` unchanged) and `bkit context brief`, and update existing `context brief` exact-key assertions at `:1852`, `:1902` and `:2229` for `skills`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: unit test for `buildSummary` `## Skills` section (per-group given/read dedup, holistic reads, `[skills=false]` omission, and byte-unchanged `design`/`plan`/`debug` summaries)
  - **READ:** `docs/architecture.md`: package boundaries and command layer rules
  - **READ:** `docs/security.md`: § Input validation and § Untrusted Content & Prompt Injection
  - **READ:** `docs/testing.md`: unit tier rules
  - **DONE WHEN:** `parseGroupSkills` and `bkit context brief` populate `### Skills to read` (outside `workBytes`) and emit `skills`, `buildSummary` renders `## Skills` per group on `build` without altering other workflow summaries, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` current, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills` fails on `brief` omitting `### Skills to read` and `skills` from its output
    - `.bkit/core/engine/commands/workflow/context.test.ts` `drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group` fails on `parseGroupSkills` being missing or accepting invalid paths
    - `.bkit/core/engine/commands/workflow/context.test.ts` `writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md` fails on `briefText` omitting `### Skills to read` when `skillsRecorded` is true with empty `skills`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders build Skills section with per-group given and deduplicated read SKILL.md paths` fails on `buildSummary` omitting `## Skills` from `build-summary.md`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `bkit skills recommend`, extend `bkit skills prune --artifact`, and render `## Pruned Skills` in `ship-summary.md`
  - **UPDATE:** `skillsCommand` in `.bkit/core/engine/commands/workflow/skills.ts`: update `skillsCommand.summary`, add `priorBuildInstalls` (matching `.agents/skills/<skill>` paths, column-0 `` - `<skill>` `` bullets, table first-cell ``| `<skill>` |`` rows, and bare `` <skill> [-—] `owner/repo@...` `` lines while ignoring indented sub-bullets, `@latest`, and `@Hook Development` display suffixes), `readSkillsInBuild`, `evaluateUnlistedSkills`, the `recommend` verb (`--fid`, `--month`, `--artifact` preserving prior `pruned` rows across Step 3–10 resumes), and optional `--artifact` on `prune` updating each entry's status to `pruned` or `failed (still installed)` while keeping `.agents/skills.md` untouched
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: emit `## Pruned Skills` on `ship` summaries ONLY when `ship-prune-skills.md` exists, omitting it when absent (pre-Step-7 Step 6 summaries and synthetic `summary.test.ts` callers)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync `skills` noun summary, `skills recommend` and `skills prune --artifact` via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: add fast in-process unit tests for `priorBuildInstalls` (real historical log fixtures covering `.agents/skills/<skill>/`, column-0 bullets with `@Hook Development`, table first-cell rows, bare `<skill> —` package lines, indented sub-bullets, and `@latest` prose), `readSkillsInBuild`, `evaluateUnlistedSkills` and `recommend` resume/missing-registry handling, keeping spawned stubbed-CLI cases strictly to `prune --artifact` within the 5000 ms test budget (if an existing `skills-prune-*-timeout-under-full-gate` case flakes under full-gate load, rerun unchanged and report intermittent recovery)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: unit test for `buildSummary` `## Pruned Skills` section
  - **READ:** `installedSkills` in `.bkit/core/engine/commands/workflow/skills.ts`: unlisted candidate discovery from `.agents/skills/` and `skills-lock.json`
  - **READ:** `.agents/skills.md`: permanent skill registry structure and `Project Skills` boundary below `bkit:end`
  - **READ:** `docs/testing.md`: unit tier rules and offline CLI stub conventions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit skills recommend` classifies prior-build (real `## Newly Installed` shapes) and current-build-read skills as `recommend permanent` (else `don't promote`) and preserves prior rows on resume, `bkit skills prune --artifact` records removal outcomes without changing default JSON output, `buildSummary` renders `## Pruned Skills` on `ship`, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` current, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/skills.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when an earlier feature build-install-skills.md installed the skill` fails on `skills recommend` failing as an unknown verb
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise` fails on `skills recommend` failing as an unknown verb
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume` fails on `skills recommend` failing as an unknown verb
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md` fails on `skills recommend` and `prune --artifact` failing on unknown verb or flag
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged` fails on `skills prune` rejecting `--artifact` as an unknown flag
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders ship Pruned Skills section from ship-prune-skills.md` fails on `buildSummary` omitting `## Pruned Skills` from `ship-summary.md`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Update `@bkit-build-install-skills` and the three build code-writing prompts for per-group skill mapping and file-read logging
  - **UPDATE:** `.bkit/core/prompts/bkit-build-install-skills.md`: pin folder-first `## Newly Installed` bullets (`` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` ``), match each plan `TASK GROUP N` to existing `.agents/skills/<skill>/SKILL.md` paths (newly installed and permanent technology/testing skills, excluding `bkit-*` workflow skills) and add `## Skills by Group` to `Output format` using double-backtick spans, keeping total words across `.bkit/core/prompts/*.md` ceiling-neutral
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: read briefed `### Skills to read` `SKILL.md` files not yet logged `SKILL — read:` (plus at most a task-matched linked `.md` file in the same skill folder when `SKILL.md` indexes topic files) before writing tests and append ``SKILL — read: `{path}` `` to `## Test Log`, keeping `Skills` rule absent and `External skills` present
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: read briefed `### Skills to read` `SKILL.md` files not yet logged `SKILL — read:` (plus at most a task-matched linked `.md` file in the same skill folder when `SKILL.md` indexes topic files) before editing source and append ``SKILL — read: `{path}` `` to `## Execution Log`, keeping `Skills` rule absent and `External skills` present
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: read the group's `SKILL.md` files from `### Skills to read` (group mode) or `build-install-skills.md` § `Skills by Group` (`Holistic` mode, when present) not yet logged `SKILL — read:` (plus at most a task-matched linked `.md` file in the same skill folder when `SKILL.md` indexes topic files) before editing source and append ``SKILL — read: `{path}` `` to `## Remediation Log`, keeping `Skills` rule absent and `External skills` present
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update Build Phase scope descriptions for `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks` and `bkit-build-plan-gaps-remediate` in the same change (`Index updates`)
  - **UPDATE:** `.bkit/instructions.md`: run `pnpm instructions:show --file <basename>` first, define the shared `Skills to read` / `SKILL — read:` prompt clause under `## Clauses`, hand-edit added/removed prompt entries under `## Local Instructions`, and confirm `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports zero drift
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: markdown-invariant test covering `## Skills by Group`, folder-first `## Newly Installed`, `Skills to read`, skip-if-already-logged `SKILL — read:`, and rule placement across the four prompts
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: unit test verifying all five host prompt renderers (`applyEffortRemap` with `substituteWorkflow`, `applyT3`, `applyCodexAgent`, `applyOpencodeAgent`, `applyAntigravityPrompt`) carry `## Skills by Group`, `Skills to read` and `SKILL — read:` across the four build prompts
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Prompts Only and § Before You Save
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: exact `prompts` word ceiling enforced by `pnpm bkit:text:ceiling check`
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (`External skills` boundary)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** all four prompts carry the group skill mapping / host-neutral file-read + `SKILL — read:` contract without adding `Skills` to subagent prompts, `.bkit/core/.bkit/prompts.md` is updated, `pnpm bkit:text:ceiling check` and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:` fails on `bkit-build-install-skills.md` lacking `## Skills by Group` and the code-writing prompts lacking `Skills to read` and `SKILL — read:`
    - `.bkit/core/engine/render/hosts.test.ts` `renders build skill-mapping and SKILL — read instructions across all five hosts` fails on the rendered Claude, Cursor, Codex, OpenCode and Antigravity build prompts lacking `## Skills by Group` and `SKILL — read:`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Wire pre-prune recommendations and summary refresh into `bkit-ship.md` Step 7 and update `bkit-build.md` Gate 6 and Step 10
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: in `Step 7 — Prune Skills`, run `bkit skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` (warn and continue on non-zero exit) and narrate recommendations before `bkit skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` (preserving ``**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.`` verbatim), pass `--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` to `steps finish --step=ship-prune-skills` only when non-empty via an explicit POSIX `if [ -s ... ]; then ...; else ...; fi` block (or markdown `**If**` / `**Else**` arms, never unquoted `$ARTIFACT_FLAG`), and refresh `ship-summary.md` via `bkit workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER}` (warn and continue on non-zero exit) while keeping `workflows` word count ceiling-neutral
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: update `Gate 6 — Install Skills` (`:679`) checklist item to cover per-group skill mapping in `build-install-skills.md`, and add `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present) to Step 10 sub-step 10's Holistic `@bkit-build-plan-gaps-remediate` `Read:` line (`:1048`)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `/bkit-build` Steps 6, 7, 10 and 15 and `/bkit-ship` Step 7 notes in the same change (`Index updates`)
  - **UPDATE:** `.bkit/instructions.md`: run `pnpm instructions:show --file bkit-ship.md` and `pnpm instructions:show --file bkit-build.md` first, hand-edit `#### bkit-ship` and `#### bkit-build` entries under `## Local Instructions` for the changed/added lines, and confirm `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: invariant test verifying `bkit-ship.md` Step 7 order (`skills recommend` → `skills prune --artifact` → `steps finish` → `workflows summary --workflow=ship`), warn-and-continue guards, and preserved `CANONICAL_SHIP_STEP_KEYS`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add `bkit-build.md` Gate 6 + Step 10 Holistic `Read:` test, and update `summary step` (`:2118-2132`) so `ship` allows exactly 2 `workflows summary --workflow=ship` calls (Step 6 + Step 7 post-prune refresh) while still requiring 1 `steps finish --step=ship-summary` and 1 call for every other phase
  - **READ:** `CANONICAL_SHIP_STEP_KEYS` in `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: canonical 12 `ship-*` step keys
  - **READ:** `.bkit/authoring.md`: § Workflows Only and § Before You Save
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: exact `workflows` word ceiling enforced by `pnpm bkit:text:ceiling check`
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `bkit-ship.md` Step 7 runs `skills recommend` before `skills prune --artifact` with warn-and-continue guards and refreshes `ship-summary.md`, `bkit-build.md` Gate 6 and Step 10 Holistic `Read:` carry `build-install-skills.md`, `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md` are updated (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0), and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` fails on `bkit-ship.md` Step 7 lacking `skills recommend`, `--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` and the post-prune `workflows summary --workflow=ship` call
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md` fails on `bkit-build.md` Gate 6 lacking group skill mapping and Step 10's Holistic `Read:` line omitting `build-install-skills.md`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update `docs/testing.md`, regenerate `dist/` and all five host mirrors, and close the `docs/failures.jsonl` row
  - **UPDATE:** `docs/testing.md`: update test-inventory rows for `context.test.ts`, `skills.test.ts`, `summary.test.ts`, `hosts.test.ts`, `workflow-shape.test.ts` and `ship-invariants.test.ts`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: updated by `pnpm bkit:generate` and reviewed via `git diff` to confirm only the Gate 6 and Step 10 `Read:` changes appear
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: updated by `pnpm bkit:generate` and reviewed via `git diff` to confirm only the Step 7 recommend/prune/summary changes appear
  - **UPDATE:** `docs/failures.jsonl`: append one same-key `CLOSED` row for `build-installs-skills-that-no-code-writing-agent-is-told-to-open` (`severity: "MEDIUM"`, `remediation` citing Step 6 `## Skills by Group` → `bkit context brief` `### Skills to read` → file reads + `SKILL — read:` across all five hosts and Ship Step 7 `bkit skills recommend`) via `bkit ledgers append --ledger=failures`
  - **READ:** `docs/technology.md`: canonical sources and `bkit:generate` mirror conventions
  - **READ:** `.bkit/jsonl.md`: § Write Idiom and § Updating a Row
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `pnpm bkit:generate` exits 0 (rebuilding `dist/`, mirroring `.bkit/cli.md`, `.bkit/prompts.md` and `.bkit/workflows.md`, confirming `.bkit/instructions.md` stays zero-drift without hand-edit regressions, updating reviewed `bkit-{build,ship}.none.txt` snapshots, leaving `git diff -- docs/capabilities.md DETAILS.md` clean, and rendering prompt/workflow copies across `.claude/`, `.cursor/`, `.codex/`, `.opencode/` and `.agents/`), `node dist/cli.js check` exits 0, `node dist/cli.js ledgers query --ledger=failures --key=build-installs-skills-that-no-code-writing-agent-is-told-to-open` reports `status: CLOSED`, and `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/render/hosts.test.ts` passes
  - **TEST FIRST:** n/a — documentation updates, generated mirror sync and failure-ledger closure

<!-- bkit:task 5 end -->

Reuse Inventory rows left out: 9; Architecture entries left out: 10 — read them in docs/plans/202612/1127-build-agents-read-plan.md § Reuse Inventory and § Architecture & Component Changes.
