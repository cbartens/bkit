## Session Prompt — this run's, newer than everything below

/bkit-build #1197 publish=false

## Issue description — oldest

### Failing test or CI run

none yet (reproduced across 11 builds from 2–9 Dec 2026 and 6 post-9-Dec builds through 16 Dec 2026)

### What happened

In the 11 builds of 2–9 Dec 2026, **39 of 67 task groups (58%)** failed their first verify (`bkit-build-plan-verify`, Opus at high effort). In the 6 newer builds since 9 Dec (`1180`, `1215`, `1216`, `1225`, `1237`, `1240`), **21 of 45 task groups (47%)** still failed their first verify on the same failure classes.

About half of the failing first verifies had nothing to do with code logic (20 of 39 in the 2–9 Dec cohort). Root-cause diagnosis ([comment 7762597491](https://github.com/cbartens/bkit/issues/1197#issuecomment-7762597491)) traced the mechanical failures in `v6.4` to six concrete defects:

1. **`bkit:generate` breaks silently or introduces drift (`package.json`, `steps.ts`, `bkit-graphify.sh`):**
   - `instructions.ts --write` exits `1` on remaining findings, aborting the `&&` chain in `package.json` `bkit:generate` before `bkit upgrade`, render snapshot updates, or `bkit:graph:refresh` run; `steps finish` then logs `exited 1: the step lands anyway` (**51 rows** in `.bkit/friction.jsonl`) and commits a stale tree.
     - One recorded instance is failure `steps-finish-bkit-generate-exit-1-flaky` (the 885 build's `build-plan-gaps-remediate-holistic` finish; output not captured, a manual rerun passed). Confirm whether its exit 1 was this `instructions.ts --write` abort.
   - `steps finish` runs `bkit:generate` (rendering mirrors) *before* `git commit`, whose `.husky/pre-commit` (`lint-staged` → `prettier --write`) reformats source files afterward and immediately creates mirror drift (`1006` G6, `1173` G3).
   - `scripts/graphify/bkit-graphify.sh refresh` reads `git write-tree` (staged index), which is still at `HEAD` during subagent steps and before `steps finish` stages files, reverting `docs/capabilities.md` to `HEAD` (`1006`, `1143`, `1169`, `1177`, `1237`, `1240`).
2. **`bkit:text:ceiling lower` also reads only the staged index (`scripts/gate/bkit-text-ceiling.mjs`):** subagents cannot run `git add`, so groups that trim wording cannot lower the ceiling (`1151` G1, `1172` G1, `1180` G2).
3. **`bkit:gate:changed` omits checks verify enforces (`scripts/gate/bkit-gate-changed.mjs`):** it does not run `bkit:slop:delta`, `bkit check`, `instructions.ts` (missed by literal-path `testsNaming`), `bkit:graph:check`, or `format:tables:check`.
4. **`bkit context brief` omits `Documentation Updates` (`context.ts`):** `bkit-build-plan-tasks.md` line 41 tells the task helper to ensure every `Documentation Updates` row is done, yet **0 of 84 briefs** carried a `Documentation Updates` section (`25 of 30` first-verify doc gaps were files listed in that table).
5. **`bkit-build-plan-tests` cannot create planned `tests/fixtures/` files (`steps.ts`):** `EXIT_SOURCE_TOUCHED = 15` forces the tests step to inline probe arrays; the code step is then locked out of editing those `TEST FIRST` cases (`EXIT_TESTS_TOUCHED = 11`), leaving `CREATE` fixtures missing or orphaned (`1143`).
6. **`bkit-build-plan-verify.md` lacks a Threat-model rule for adversarial-only spellings:** `.agents/rules.md` § Threat model lowers severity where severity levels exist (`LOW` in challenge), whereas verify is pass/fail and looped on 2 bypass-only spellings in `1143` G15 (TASK 49).

### What should happen

Every mechanical check that a script can catch runs and passes before verify starts, `bkit:generate` leaves mirrors and `docs/capabilities.md` clean after commit formatting without silently landing failed runs, group briefs carry matching `Documentation Updates` rows, `plan-tests` can create planned `tests/fixtures/` files, and verify logs adversarial-only bypass spellings outside `DONE WHEN` in `Notes` instead of blocking.

### Narrative

Fix the six direct root causes behind mechanical first-verify failures in one `v6.4` change, with no multi-step workflow handoff changes in `bkit-build.md`. (Workflow routing changes in Steps 7–10 are split into [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) for `v6.5`, and narrowed verify scope remains in [#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236) in `v6.5`.)

### Success Criteria

- `bkit-graphify.sh refresh --worktree` and `bkit-text-ceiling.mjs lower --worktree` operate on the working tree without requiring `git add`, while preserving default staged-index behaviour for pre-commit callers.
- `bkit:generate` formats before `bkit upgrade` so pre-commit formatting cannot immediately drift mirrors, still runs `bkit upgrade` and render snapshot updates when `instructions:sync` reports uncovered entries (while exiting non-zero overall), and `bkit steps finish` surfaces a failed `bkit:generate` instead of silently landing a stale commit.
- `scripts/gate/bkit-gate-changed.mjs` runs `bkit:slop:delta`, `bkit check`, `instructions.ts`, `bkit:graph:check` (when `graphify` is installed), and `format:tables:check` whenever matching files change.
- `bkit context brief` includes matching `Documentation Updates` rows from the plan, and `bkit steps finish --step=build-plan-tests` allows creating/updating planned `tests/fixtures/` paths named on the group's `CREATE` / `UPDATE` lines while still rejecting other source edits with exit 15.
- `.bkit/core/prompts/bkit-build-plan-verify.md` notes adversarial-only bypass spellings not named in `DONE WHEN` or `TEST FIRST` under `Notes` instead of logging them as blocking gaps, with `.bkit/instructions.md`, ceilings, and host mirrors clean.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `instructions:sync` finds an uncovered local entry during `bkit:generate` | Mirrors and render snapshots still refresh, and `bkit:generate` exits non-zero so the missing register entry is surfaced rather than silently swallowed. |
| `graphify` is not installed in the environment | `bkit:generate` and `bkit:gate:changed` skip the graph stage cleanly with a notice instead of failing. |
| `bkit-build-plan-tests` edits a file under `tests/fixtures/` that is *not* listed on any open task's `CREATE` / `UPDATE` line in the group | `steps finish` still refuses with exit `15` (`EXIT_SOURCE_TOUCHED`). |
| Plan has no `Documentation Updates` section, or none of its rows match the group's open tasks | `bkit context brief` omits the `### Documentation Updates` subsection cleanly without failing. |
| A task's `DONE WHEN` or `TEST FIRST` explicitly names a specific bypass shell spelling | `bkit-build-plan-verify` still treats that spelling as a required check and blocks if unmet. |
| A tests step (including a takeover tests step) rewrites test files that the capability graph reads | `docs/capabilities.md` is refreshed after that tests step, or the holistic gate's own refresh catches it before verify, so a pure graph drift cannot spend the holistic fix rounds (failure `build-takeover-tests-leave-capability-graph-stale`). |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `refresh --worktree` rebuilds `docs/capabilities.md` from unstaged code edits instead of reverting to `HEAD` | Integration | `tests/shell/bkit-graphify-refresh.bats` |
| `lower --worktree` lowers ceilings from unstaged prompt/workflow edits without requiring `git add` | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` |
| `steps finish` does not silently land a stale commit when `bkit:generate` exits non-zero | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` |
| `bkit:generate` formats before `bkit upgrade` and still runs `bkit upgrade` when `instructions:sync` reports findings | Unit | `.bkit/core/engine/audits/repo/package-json.test.ts` |
| `planChanged` schedules `instructions`, `bkit check`, `bkit:graph:check`, `bkit:slop:delta`, and `format:tables:check` for matching changed files | Unit | `scripts/gate/bkit-gate-changed.test.mjs` |
| `briefText` includes matching `Documentation Updates` rows for the group's open tasks | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` |
| `steps finish --step=build-plan-tests` allows planned `tests/fixtures/` files named on the group's `CREATE`/`UPDATE` lines and rejects unlisted files with exit 15 | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` |
| `bkit-build-plan-verify.md` logs adversarial-only bypass spellings outside `DONE WHEN`/`TEST FIRST` in `Notes` rather than blocking | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Fix working-tree generation, steps finish handling, and changed-file gate
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add working-tree mode to `bkit:graph:refresh` and `bkit:text:ceiling lower`
  - **UPDATE:** `scripts/graphify/bkit-graphify.sh`: support `refresh --worktree` so unstaged edits update `docs/capabilities.md` and `DETAILS.md` without reverting to `HEAD` (keep default `refresh` reading the staged index)
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: support `lower --worktree` so subagents without `git add` can lower ceilings from working-tree counts (keep default `lower` reading the staged index)
  - **DONE WHEN:** `bash scripts/graphify/bkit-graphify.sh refresh --worktree` and `node scripts/gate/bkit-text-ceiling.mjs lower --worktree` update outputs from unstaged edits and pass their tests
  - **TEST FIRST:**
    - `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree reflects unstaged code edits instead of reverting to HEAD` fails because `refresh` reads only `git write-tree`
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` fails because `lower` reads only staged files
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Fix `bkit:generate` ordering and stop `steps finish` from swallowing generate failures
  - **READ:** `.husky/pre-commit`: align formatting order with `lint-staged`
  - **UPDATE:** `package.json`: in `bkit:generate`, format sources before `pnpm bkit upgrade`, use `refresh --worktree` when `graphify` is installed, and run `bkit upgrade` and render snapshot refresh even when `instructions:sync` reports findings (exiting non-zero at the end if any step failed)
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: surface a failing `bkit:generate` on code steps (return a re-ask / failure instead of logging "the step lands anyway" and committing stale outputs)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit:generate` leaves `bkit check` clean after `git commit`, does not skip mirror updates on `instructions:sync` findings, and `steps finish` refuses to silently land a failed `bkit:generate`; `steps finish` also refuses a working `package.json` that `bkit:generate` left unparseable, with a message that says the file no longer parses, whether or not `HEAD` has `bkit.workflows` (deferral `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1861`); and the `bkit:generate` spawn in `steps finish` has a bounded timeout, so a generate stopped by it is reported through the same failure path and friction row as any other failed `bkit:generate` (deferral `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1592`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses failing bkit:generate instead of silently landing stale outputs` fails because `steps finish` currently lands anyway on `bkit:generate` exit 1
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero` fails on the current `&&` chain
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Add missing repo checks to `bkit:gate:changed`
  - **UPDATE:** `planChanged` in `scripts/gate/bkit-gate-changed.mjs`: schedule `bkit:slop:delta` when code files change, `instructions.ts` dry-run and `bkit check` when agent sources/templates/hooks change, `bkit:graph:check` when engine `.ts` files change, and `format:tables:check` when tracked Markdown files change
  - **UPDATE:** `runCli` in `scripts/gate/bkit-gate-changed.mjs`: execute the newly scheduled stages (skipping `bkit:graph:check` cleanly when `graphify` is absent)
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `scripts/gate/bkit-gate-changed.mjs` catches slop, mirror drift, missing `.bkit/instructions.md` entries, table-format drift, and graph drift locally before verify starts
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files` fails because those stages are missing
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->
### TASK GROUP 2: Carry Documentation Updates in briefs, allow planned test fixtures, and add verify Threat-model rule
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Include matching `Documentation Updates` rows in `bkit context brief`
  - **UPDATE:** `planEntries` in `.bkit/core/engine/commands/workflow/context.ts`: parse the plan's `Documentation Updates` table and emit a `### Documentation Updates` section containing the rows matching the group's open tasks (or referenced docs)
  - **DONE WHEN:** `bkit context brief` includes matching `Documentation Updates` rows in every group brief whose tasks touch those docs
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText includes matching Documentation Updates rows for the group's open tasks` fails because `Documentation Updates` is omitted from briefs
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Allow `bkit-build-plan-tests` to create or update planned `tests/fixtures/` files
  - **UPDATE:** `sourceTouched` in `.bkit/core/engine/commands/workflow/steps.ts`: permit `build-plan-tests` to create or modify files under `tests/fixtures/` when listed on an open task's `CREATE` or `UPDATE` line in that group
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: document that planned fixture files under `tests/fixtures/` listed on the group's `CREATE` / `UPDATE` lines may be written alongside planned tests
  - **DONE WHEN:** `steps finish --step=build-plan-tests` accepts planned `tests/fixtures/` files while rejecting unlisted source or fixture edits with exit 15
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits` fails with exit 15 today
<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Add Threat-model rule for adversarial-only spellings to `bkit-build-plan-verify.md` and sync docs, instructions, ceilings, and mirrors
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: state that an adversarial-only bypass spelling requiring an agent to work around a guard on purpose goes in `Notes` instead of blocking unless the task's `DONE WHEN` or `TEST FIRST` explicitly names it
  - **UPDATE:** `.bkit/instructions.md`: register updated prompt lines from Tasks 5–6 and keep `pnpm bkit:text:ceiling check` passing
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update `bkit-build-plan-tests` and `bkit-build-plan-verify` catalog descriptions if affected
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** `workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `pnpm bkit:text:ceiling check`, `pnpm bkit check`, and `pnpm bkit:graph:check` all pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking` fails because no such rule exists
<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

### Out of Scope

- Changing `bkit-build.md` multi-step workflow routing (short-circuiting Step 7 `FAIL` / Step 8 pre-verify checks before Opus verify, and running `build-holistic-gate` before Step 10 Opus holistic verify) — split into [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5`, `next:plan`).
- Narrowing verify scope on post-fix re-checks or post-challenge holistic verifies — tracked in [#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236) (`v6.5`, `next:design`).
- Model or effort changes for verify helpers — tracked in [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202).

### Steps to reproduce

1. For each build folder listed under Evidence (`docs/plans/202612/logs/{1006,1143,1151,1169,1171,1172,1173,1177,1178}-*`, `docs/plans/202611/logs/{902,1079}-*`, and post-9-Dec logs `1180`, `1215`, `1216`, `1225`, `1237`, `1240`), inspect `## Identified Gaps Log` in every `build-plan-verify-*.md` report and compare against `status.jsonl`, `build-brief-*.md`, and `.bkit/friction.jsonl`.

### How often

Every build: 11 of 11 builds (2–9 Dec, 39/67 groups = 58% failed first verify) and 5 of 6 post-9-Dec builds (21/45 groups = 47% failed first verify).

### Affected area

`package.json` (`bkit:generate`), `scripts/graphify/bkit-graphify.sh`, `scripts/gate/bkit-text-ceiling.mjs`, `scripts/gate/bkit-gate-changed.mjs`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/context.ts`, `.bkit/core/prompts/bkit-build-plan-tests.md`, `.bkit/core/prompts/bkit-build-plan-verify.md`.

### Where and when

`dev`, bkit v6.3.0, builds from 2026-12-02 through 2026-12-16.

### Smallest fix

Fix `bkit:generate` (formatting order, `instructions:sync` non-abort, working-tree `graph:refresh` / `text:ceiling lower`) and `steps finish` failure handling, then add the missing checks to `bkit:gate:changed`, `Documentation Updates` to `bkit context brief`, planned `tests/fixtures/` to `plan-tests`, and the Threat-model note rule to `bkit-build-plan-verify.md`. Leaves Step 7/8/10 workflow routing to [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271).

### How it was found

Seen on real builds (2–9 Dec and 10–16 Dec 2026) and traced in engine code; full evidence in [comment 7762597491](https://github.com/cbartens/bkit/issues/1197#issuecomment-7762597491).

### References

- [#1082 — Area: Workflow reviews, gates and checks](https://github.com/cbartens/bkit/issues/1082)
- [#1108 — Subscription values](https://github.com/cbartens/bkit/issues/1108) (cost figures in comment 7533651520)
- [#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)
- [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)
- [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5` follow-up for Step 7/8/10 workflow routing)
- [#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236) (`v6.5` verify scope narrowing)

## Issue comment — posted 2026-12-16T07:20:10.000Z

### Root-cause diagnosis

Checked the 11 builds named above, the engine code, and the post-9-Dec builds (`1180`, `1215`, `1216`, `1225`, `1237`, `1240`). The pattern is still active on `dev`: **21 of 45 task groups (47%)** in the post-9-Dec builds still failed their first verify on the same failure classes.

#### 1. `bkit:generate` breaks silently or creates drift in three ways
- **Fail-fast `&&` + `steps finish` lands anyway:** `package.json` `bkit:generate` chains `pnpm build && pnpm cli:sync && pnpm instructions:sync && pnpm bkit upgrade && vitest run .bkit/core/engine/render -u && ... pnpm bkit:graph:refresh`. `.bkit/core/engine/tools/instructions.ts` (`main`, `--write`) exits `1` whenever any local-instruction entry or clause finding remains, aborting the chain before `bkit upgrade`, render snapshot updates, or `bkit:graph:refresh` run. `.bkit/core/engine/commands/workflow/steps.ts` (`steps finish`) then logs `exited 1: the step lands anyway`, writes a `steps-finish-generate` friction row (**51 rows** in `.bkit/friction.jsonl`), commits the stale tree, and moves straight to verify (e.g. commit `2262471e2` in build `1079` group 3).
- **Pre-commit formatting runs after `bkit upgrade`:** `steps finish` runs `bkit:generate` (rendering mirrors) before `git commit`. Commit then runs `.husky/pre-commit` → `lint-staged` → `prettier --write` on source files, immediately creating mirror drift whenever `prettier` rewraps a source line (seen directly in `1006` G6 and `1173` G3).
- **`bkit:graph:refresh` reads `git write-tree` (staged index) while files are unstaged:** `scripts/graphify/bkit-graphify.sh` `refresh` builds from staged files only. Subagents cannot run `git add`, and `steps finish` runs `bkit:generate` before `addAllButCopied` stages the working tree. That rebuilds `docs/capabilities.md` from `HEAD` and reverts updates for the group's edits (seen in `1006`, `1143`, `1169`, `1177`, `1237`, `1240`; also recorded in `docs/knowledge.jsonl` key `bkit-generate-graph-refresh-reads-index-not-worktree`).

This settles **Direction 2**: `.agents/rules.md` § Install to mirror ("once at the end of the session") was **not** why mirrors drifted.

#### 2. `bkit:text:ceiling lower` has the same staged-index trap
- `scripts/gate/bkit-text-ceiling.mjs` `check` counts working-tree files, while `lower` (`stagedLister`) counts only staged files. Because subagents cannot `git add`, any group that shrinks workflow or prompt wording cannot lower the ceiling (`BLOCKED` in `1151` G1, `1172` G1; still failing in `1180` G2).

#### 3. Step 7 and Step 8 send already-known mechanical failures straight to Opus verify
- **`build-plan-tasks` `Verdict: FAIL` is ignored:** 9 of the 39 failing first verifies came after `build-plan-tasks` already returned `Verdict: FAIL`. `.bkit/core/workflows/bkit-build.md` Step 7 sub-step 9 routes only on `TASKS_HANDOVER` and sends `FAIL` straight into Step 8 verify.
- **`bkit tests green` failures are sent straight to verify:** 10 of 67 groups already had a non-`PASS` `build-tests-green-*-1.md` before verify started (`1079` G1, `1169` G2, `1240` G1, etc.). Step 8 sub-step 2 continues on exit `1` straight into Opus verify just to echo `not-green` gaps.
- **`bkit:gate:changed` omits checks verify enforces:** `scripts/gate/bkit-gate-changed.mjs` does not run `bkit:slop:delta`, `bkit check`, `instructions.ts` / `instructions-coverage.test.ts` (dynamic discovery misses `testsNaming`), `bkit:graph:check`, `format:tables:check`, or planned `CREATE` path existence (including files hidden by a global gitignore, as in `1143` G5). `steps finish` also does not verify that `bkit:gate:changed` passed.

#### 4. `bkit context brief` omits `Documentation Updates`
- `.bkit/core/prompts/bkit-build-plan-tasks.md` line 41 tells the task helper to ensure every `Documentation Updates` row is done, but `.bkit/core/engine/commands/workflow/context.ts` (`BRIEF_SECTIONS = ["Context", "Narrative", "Success Criteria", "Out of Scope"]`) never includes `Documentation Updates`.
- **0 of 84 group briefs** in the 11 builds contained a `Documentation Updates` section.
- Of the 30 first-verify doc gaps in the 11 builds: **25 (83%)** were listed in the plan's `Documentation Updates` table; **11 (37%)** were completely untouched in the group diff and **19 (63%)** were touched but missed details from the table or other sections.

#### 5. `tests/fixtures/` failures come from the `plan-tests` / `plan-tasks` file lock split
- In [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143), `bkit-build-plan-tests` cannot create non-test fixture files (`EXIT_SOURCE_TOUCHED = 15`), so it writes probe arrays inline in the test file. `bkit-build-plan-tasks` then cannot edit recorded `TEST FIRST` cases (`EXIT_TESTS_TOUCHED = 11`), leaving `CREATE` fixtures missing or orphaned.

#### 6. Post-challenge holistic verifies run before the holistic gate and catch real regressions
- Across the 11 builds, **24 holistic verifies** ran after challenge rounds: **15 PASS**, **9 FAIL/CONCERNS**.
- **4 of the 9** caught real cross-group regressions or contract bugs (`1143` att 4 broke TASK 14 `shell-permissions.test.ts` and `classifyShell` deadline handling; `1177` att 6 `metaFields` vs prompt format; `1177` att 8 missing resume field; `1151` att 1 log format). The other **5** caught doc/graph/help drift after challenge fixes.
- Step 10 runs Opus holistic verify (sub-step 2) **before** `build-holistic-gate` (sub-step 4). Running the gate and mechanical checks first, then scoping post-challenge holistic verify to the new challenge fix groups' cross-group/doc impact, preserves the real catches while cutting redundant Opus runs.

#### 7. Build `1143` group 15 (TASK 49) and Threat model
- Rounds 1–2 and round 3's false-positive regression (`cdEntersControl` denying `cd "$(dirname "$(git rev-parse --git-common-dir)")"`) were genuine bugs; only **2 of 11 gaps** across rounds 1–3 were pure intentional-bypass spellings (`xargs -I{}`, glob under common dir).
- `.agents/rules.md` § Threat model lowers severity only where severity levels exist (`LOW` in challenge), whereas `.bkit/core/prompts/bkit-build-plan-verify.md` is pass/fail with no rule allowing bypass-only spellings not named in `DONE WHEN` to be logged in `Notes` instead of blocking.

### Recommended directions (open for owner confirmation)
1. **Fix `bkit:generate` + staged-index traps:** format before `bkit upgrade`, decouple `instructions:sync` failures from blocking mirror/snapshot updates, let `bkit:graph:refresh` and `bkit:text:ceiling lower` work on the working tree (or run after staging in `steps finish`), and stop `steps finish` from swallowing failed `bkit:generate` runs.
2. **Pre-verify engine gate + routing:** run deterministic checks (`bkit:generate`, `bkit check`, `bkit:text:ceiling check`, `instructions.ts`, `bkit:graph:check`, `bkit:slop:delta`, `CREATE` existence, untouched `UPDATE`/`Documentation Updates` files, deterministic `tests green` failures) before invoking Opus verify, routing failures straight to remediation.
3. **Include matching `Documentation Updates` rows in `bkit context brief`** and allow `bkit-build-plan-tests` to create/update `tests/fixtures/` files named on the group's `CREATE`/`UPDATE` lines.
4. **Holistic Step 10:** run `build-holistic-gate` + mechanical checks before Opus holistic verify, and scope post-challenge holistic verify to the new fix groups' impact rather than skipping it.
5. **Verify Threat model:** add an explicit rule to `bkit-build-plan-verify.md` so adversarial-only bypass spellings not named in `DONE WHEN` or `TEST FIRST` are noted rather than blocking.

## Issue comment — posted 2026-12-16T07:29:49.000Z

### 2026-12-16 · Scope settled (Option A) and marked build-ready

Owner confirmed Option A:

- **Stays in `#1197` (`v6.4`, `next:build`, `Ready` lane):** the 6 direct root-cause fixes (2 task groups) — working-tree mode for `bkit:graph:refresh` and `bkit:text:ceiling lower`, `bkit:generate` ordering + `steps finish` failure surfacing, missing checks in `bkit:gate:changed`, `Documentation Updates` in `bkit context brief`, planned `tests/fixtures/` allowlisting in `build-plan-tests`, and the verify Threat-model note rule.
- **Split to [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5`, `next:plan`, blocked by `#1197`):** Step 7/8 pre-verify routing before Opus verify and running Step 10 `build-holistic-gate` ahead of Opus holistic verify.
- **Kept in [#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236) (`Future Releases`, `next:design`):** verify scope narrowing for post-fix re-checks and post-challenge holistic checks (duplicate mechanical-checks scope removed from `#1236`).

## Issue comment — posted 2026-12-18T12:37:28.000Z

## Sensitive-file approval, 2026-12-18

The owner's exact words: "all as recommended", given in the [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) manager chat on 2026-12-18 and relayed by the #1094 manager. The question was whether the owner's 2026-12-16 Option A ([comment 7762803693](https://github.com/cbartens/bkit/issues/1197#issuecomment-7762803693)) counts as approval of the sensitive-file changes in this issue. Answer: **approved**.

A build of [#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197) may cite this comment in its plan's `Sensitive-file changes` entry for exactly these changes, as written in the issue's tasks:

- `scripts/graphify/bkit-graphify.sh` (Task 1): add `refresh --worktree`, which reads unstaged edits; plain `refresh` keeps reading the staged files.
- `scripts/gate/bkit-text-ceiling.mjs` (Task 1): add `lower --worktree`, which reads working-tree word counts; plain `lower` keeps reading the staged files.
- `package.json` script `bkit:generate` (Task 2): format sources before `pnpm bkit upgrade`, use `refresh --worktree` when graphify is installed, and still run `bkit upgrade` and the render snapshot refresh when `instructions:sync` reports findings.
- `steps finish` in `.bkit/core/engine/commands/workflow/steps.ts`: `finish` reports a failing `bkit:generate` on code steps instead of landing the step with stale outputs (Task 2); `sourceTouched` lets `build-plan-tests` write planned `tests/fixtures/` files named on the group's `CREATE` / `UPDATE` lines, and still refuses unlisted files with exit 15 (Task 5).
- `scripts/gate/bkit-gate-changed.mjs` (Task 3): `planChanged` schedules `bkit:slop:delta`, the instructions dry-run, `bkit check` and `bkit:graph:check` for the file kinds listed in Task 3, and `runCli` runs them, skipping `bkit:graph:check` cleanly when graphify is absent.

Nothing else in these files is approved by this answer.

## Issue comment — posted 2026-12-21T05:07:51.000Z

Ledger check, 2026-12-21: a sweep of every open deferral and failure found 6 rows that this issue covers. They now point at this issue with status `TRIAGED` (local `dev` commit 3e752d2a8, not pushed yet). Close them in the change that lands this issue.

**Already described in this issue**

- `1051-build-code-step-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1426` (`docs/deferrals.jsonl`, LOW): Finish runs `bkit:generate` before it stages the code step's edits, so this repo's last generate link `bkit:graph:refresh` (which rebuilds `docs/capabilities.md` from `git write-tree`, the index) builds the register from the pre-edit tree, and the code step's commit carries a stale register that the pre-push register gate refuses later
- `1140-graph-refresh-worktree-vs-staged-index-in-bkit-generate` (`docs/deferrals.jsonl`, LOW): Reconciling scripts/graphify/bkit-graphify.sh refresh and steps.ts bkit:generate between staged-index and unstaged-worktree reads stays a separate tooling cycle

**Proposed additions to this issue's scope** (not yet in the issue text)

- `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1861` (`docs/deferrals.jsonl`, LOW): Add a Task 2 DONE WHEN that `steps finish` also refuses a `package.json` that `bkit:generate` left unparseable.
- `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1592` (`docs/deferrals.jsonl`, LOW): Give the `bkit:generate` spawn in `steps finish` a bounded timeout whose expiry goes through the same Task 2 failure path.
- `steps-finish-bkit-generate-exit-1-flaky` (`docs/failures.jsonl`, LOW): Cite this key as one instance, and confirm whether its exit 1 was the `instructions.ts --write` abort [#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197) diagnoses.
- `build-takeover-tests-leave-capability-graph-stale` (`docs/failures.jsonl`, MEDIUM): Refresh the capability graph after a tests step that rewrites test files (or let the holistic gate refresh it), so a pure graph drift cannot spend the holistic fix rounds.

## Issue comment — posted 2026-12-21T05:46:10.000Z

## Plan revision: ledger rows written into the issue (2026-12-21)

The owner approved writing the additions proposed in the [ledger check comment](https://github.com/cbartens/bkit/issues/1197#issuecomment-7902229822) into this issue's description. Four items were added. Nothing else in the description changed, and no task was renumbered.

### Changed items

- **What happened, item 1**, new sub-bullet: failure `steps-finish-bkit-generate-exit-1-flaky` is one recorded case (the 885 build's `build-plan-gaps-remediate-holistic` finish; output not captured, a manual rerun passed). The build should confirm whether that exit 1 was the `instructions.ts --write` abort.
- **Edge Cases**, new row: a tests step, including a takeover tests step, rewrites test files the capability graph reads. `docs/capabilities.md` is refreshed after that step, or the holistic gate's own refresh catches it before verify, so a pure graph drift cannot use up the holistic fix rounds. Failure `build-takeover-tests-leave-capability-graph-stale`.
- **Task 2, DONE WHEN** (one line, extended): `steps finish` also refuses a working `package.json` that `bkit:generate` left unparseable, with a message that says so. Deferral `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1861`.
- **Task 2, DONE WHEN** (same line): the `bkit:generate` spawn in `steps finish` has a bounded timeout, and a generate stopped by it goes through the same failure path and friction row as any other failed `bkit:generate`. Deferral `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1592`.

DONE WHEN may appear only once per task, so both Task 2 items were added to the existing line rather than as new lines. No TEST FIRST line or test matrix row was added for them.

### Needs your sensitive-file approval

The two Task 2 items change `.bkit/core/engine/commands/workflow/steps.ts`. Your [sensitive-file approval of 2026-12-18](https://github.com/cbartens/bkit/issues/1197#issuecomment-7840569131) says nothing else in those files is approved by that answer. So these two changes, and the graph refresh if it touches a sensitive file, need a fresh approval before the build lands them.

## Issue comment — posted 2026-12-22T02:34:54.000Z

**Answered: Q23 A · Approve the specified scope and limits, by owner, 22 December 2026 at 02:41 UTC.**

## Q23 · Reply in the manager chat

**Recommend A within the listed boundaries · Step 3.** The issue records 39 of 67 first checks failing, then 21 of 45 in a second sample. About half the first sample’s failures involved mechanical work. Fix it once in existing generation and changed-file checks. Verify the case where a takeover changes graph inputs. An unaffected change must avoid an extra graph refresh. Keep the current locks and fixture limits. No extra model review or full test pass per task.

### Scope and options

[#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197)

**Q23 — Catch generation and graph failures before verification**

Keep the [five original changes](https://github.com/cbartens/bkit/issues/1197#issuecomment-7840569131) and current lock settings. In `.bkit/core/engine/commands/workflow/steps.ts`, reject malformed working `package.json` after generation and bound the generation time. Timeout or failure uses the existing `steps-finish-generate` record and stops before committing stale files. After the existing source and test locks, refresh the graph for affected test steps including takeovers, only through `bkit:graph:refresh` when Graphify is available. Limit generated graph output to `docs/capabilities.md` and `DETAILS.md`. Mirror `refresh --worktree` into `.bkit/templates/scripts/graphify/bkit-graphify.sh`. In `scripts/gate/bkit-gate-changed.mjs`, schedule `format:tables:check` for changed Markdown. Add matching regression cases without changing the default staged behavior or expanding fixture allowances.

- A) Approve the revised local checks.
- B) Hold this change. Independent work continues.

I recommend A under decision step 3. The [updated criteria](https://github.com/cbartens/bkit/issues/1197#issuecomment-7902925664) require these extra checks. Without a reply this change stays on hold.

```text
Q23 A
```

```text
Q23 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-23 -->

## Issue comment — posted 2026-12-22T10:21:11.000Z

**Answered: A — Accept rechecked plan `b28d15295` within Q23, by owner, 22 December 2026 at 23:27 UTC.**

[#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197)

### Q60 — Accept the converted plan in the build chat?

**Hold this version under Decision order step 1.** Keep Q23 A. Task 2 requires all six records closed even if the earlier generator exit remains unexplained. Leave `steps-finish-bkit-generate-exit-1-flaky` triaged until a deterministic fix lands. A cleaner refusal on failure alone cannot prove that fix. Test refusal of an unexpected third output, a consumer without the graph script and the fresh scratch consumer CLI. Keep staged defaults and limits.

[Q23 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-7934551750) settled the scope. The [plan summary](https://github.com/cbartens/bkit/issues/1197#issuecomment-7946939183) at `cd78b4f71` covers six tasks in two groups and 19 planned tests. The plan passed validation. No implementation has started. The earlier generation failure remains unexplained unless retained evidence confirms the cause.

The converted plan lists `Sensitive-file changes: None`. Accepting Step 4 or repeating the earlier approval in prose cannot authorize protected edits. Use the exact owner-confirmed list or the matching owner `Fix now` decision before those edits.

**A) Accept — record the review and continue to the plan currency check.**

**B) Stop — pause the build for handover and resume here next time.**

The worker has reviewed these findings and also recommends holding this version. Under the project’s Plan revisions rule you can direct the correction in the manager chat before accepting. I recommend the following instruction. It changes the plan and test matrix only. The worker will publish a summary for renewed review. No approval, protected edit or implementation follows from this request.

```text
Revise Q60 as recommended and return it for review.
```

Leave the build decision open while revising. B stops the current run for handover. Only the owner may answer in [build 1197 · Most task groups fail first verify; half only on docs or missed checks](codex://threads/01a29d3a-c268-7393-aa58-2df99e9e33f9). Recheck the revised plan before accepting it.

```text
B
```

After correction and recheck only

```text
A
```

## Issue comment — posted 2026-12-22T23:25:16.000Z

## Q60 plan revision ready for owner review

I revised `docs/plans/202612/1197-task-groups-fail-plan.md` in place on `feat/1197-task-groups-fail` at local commit `b28d15295`. The [Q60 review](https://github.com/cbartens/bkit/issues/1197#issuecomment-7946975929) and [Q23 A limits](https://github.com/cbartens/bkit/issues/1197#issuecomment-7934551750) still apply.

### Changed items

- Task 2, its completion criteria and the documentation table now separate the four deferrals and the takeover failure from `steps-finish-bkit-generate-exit-1-flaky`. Check retained evidence for the cause and leave the latter `TRIAGED` until a regression test reproduces the cause and a deterministic fix lands. A successful retry or refusing a stale commit cannot prove that fix.
- The success criteria, test matrix and Task 2 now require refusal before commit when a successful refresh writes a third file beyond `docs/capabilities.md` and `DETAILS.md`.
- A second new Task 2 test compares affected steps with Graphify available. With `bkit:graph:refresh` declared, refresh once. Without it, commit the planned test edit without attempting refresh or changing graph files.
- Task 2 also requires running the built CLI in a fresh scratch consumer without the script and inspecting the commit and working tree.

The six tasks keep their numbers and groups. Task 2 now has nine tests in two files. The two groups have 16 and five planned tests respectively. Staged defaults, locks, fixture allowances and sensitive-file approval boundaries are unchanged.

### Dropped

- Removed the requirement to close all six records unconditionally. The original failing output was not captured, and the cause is still unproven. No task or test was removed.

### Verification

The build, formatting and plan checks passed. The plan checker reported zero problems and zero missing references in the worktree and a fresh scratch repository. The 21 planned tests and the implementation-specific scratch `steps finish` check have yet to run.

Please review the revised plan at Step 4. The build remains paused. This revision records no acceptance or additional protected-file approval.

## Issue comment — posted 2026-12-23T05:01:27.000Z

### Plan revision — sensitive files

Local commit `c9707f208` updates only the review section of `docs/plans/202612/1197-task-groups-fail-plan.md`. It replaces the empty list with the [five original changes](https://github.com/cbartens/bkit/issues/1197#issuecomment-7840569131) and [Q23 A limits](https://github.com/cbartens/bkit/issues/1197#issuecomment-7934551750) across six paths. The owner checkbox remains empty. This records no new approval.

The plan separates the compiled files, brief change, Group 2 assertions, prompt wording, catalog, register, host copies and lower-only prompt ceiling from that list. Existing tests that expect a commit after failed generation conflict with Task 2 and remain unchanged.

The six tasks, numbering, criteria and 21 planned tests are unchanged. The [Q60 revision](https://github.com/cbartens/bkit/issues/1197#issuecomment-7971710406) still leaves the unexplained generator exit triaged pending a reproduced cause and deterministic fix. Formatting and plan validation passed with zero problems or missing references. No implementation or test run accompanied this revision.

### Dropped

None.

## Issue comment — posted 2026-12-23T05:02:18.000Z

**Answered: A — Reconcile only the plan, test matrix and protected list, by owner, 23 December 2026 at 05:37 UTC.**

[#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197)

### Q84 — Reconcile the tests that still require a commit after generation fails?

[Q23 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-7934551750) requires failure, timeout or malformed package data to stop the commit. The [revised plan](https://github.com/cbartens/bkit/issues/1197#issuecomment-7980126661) now records those six approved paths. Group 1 proved 15 expected failures and one existing behavior. All six tasks and 21 planned tests remain.

At `c9707f208`, existing cases in `.bkit/core/engine/commands/workflow/steps.test.ts` still expect failed generation to commit on PASS, FAIL and HANDOVER, on a signal and on nonzero exit. The old cases protect recovery and diagnostics. Simply deleting those checks could leave the workflow unable to resume. The plan also needs exact boundaries for dependent files before its personal sign-off.

**A — Prepare one corrected plan for review. Recommended under Decision order step 1.** Keep the no-stale-commit requirement. Map each conflicting assertion and its replacement to the existing task and test matrix. Preserve explicit failure evidence, original status and HEAD, safe resumption, signal reporting, friction records, package restoration and locks. Keep the already recorded cases intact. Report any genuine product choice before coding. Document the exact paths and limits for dependent compiled files, brief selection, later tests, two prompt edits, catalogs and instruction register, host copies and hashes, and a lower-only ceiling. Keep the [Q60](https://github.com/cbartens/bkit/issues/1197#issuecomment-7971710406) incident open. No changes to the fixture allowance or gate scope.

Only the plan and test matrix may change. Revalidate and post the revision for your personal review. Leave line 45 unticked pending that revision. No implementation, test edits, generated changes, extra rounds or push.

**B — Hold.** Leave the incompatible expectations documented and implementation paused. This is the default without a reply.

Reply in the manager chat.

```text
Q84 A
```

```text
Q84 B
```

## Issue comment — posted 2026-12-23T05:46:05.000Z

### Q84 revision ready for personal review

Local commit `b8aec92bd15136b3e3a12f1e4e4edce05501ddef` changes only `docs/plans/202612/1197-task-groups-fail-plan.md`. [Q84 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-7980147736) covers this plan revision only. The personal checkbox at line 45 remains empty.

### Changed items

- Task 2 and the matrix map six existing cases in `steps.test.ts` to [Q23 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-7934551750). PASS, FAIL and HANDOVER preserve the original verdict and artifact. Signal and exit-3 cases retain diagnostics. The sixth case also expects exit zero today and must keep generation friction separate from the earlier test-lock record.
- Failed generation must leave HEAD and status unchanged. A repaired fixture must complete the same attempt exactly once with current output. Keep package restoration, write-error reporting, output detail, locks, exit-16 exclusion and existing workflow routes. No automatic retry is proposed.
- The separate **unapproved** inventory names the dependent source, compiled files, tests, two prompts, catalogs, register, ten host copies, nine existing hash entries and lower-only prompt ceiling. The six original scoped paths, fixture allowance and changed-file checks remain unchanged.
- [Q60](https://github.com/cbartens/bkit/issues/1197#issuecomment-7971710406) still leaves the unexplained generator exit triaged until a regression reproduces its cause and a deterministic fix lands.

### Dropped

None. No task was renumbered. All six tasks, two groups and 21 planned test definitions remain. All 16 Group 1 cases match the existing report with 15 red, one accepted and zero gaps.

Formatting and plan validation passed with zero problems or missing references. No implementation, test edits, generation, test runs or approval changes accompanied the revision. Please review the revised matrix and proposed dependent paths before implementation.

## Issue comment — posted 2026-12-23T05:48:39.000Z

### Q84 plan correction for personal review

Local commit `6c9a9720cbc8165bd71006a41eb491f384c21b17` supersedes the [previous review copy](https://github.com/cbartens/bkit/issues/1197#issuecomment-7981198096). The task brief reader stopped after six entries. The plan now lists one path per bullet without interruption. The six original entries are unchanged. Each of the 23 dependent paths explicitly awaits confirmation. Please review the complete list above the unchecked box on line 68.

The worktree’s `briefText` extracted all 29 paths through `.bkit/version` for both groups in code and tests-only mode. All nine referenced hash keys exist. Formatting and plan validation passed. No new approval, implementation or test run.

### Dropped

None. No task, numbering, test matrix, scope or approval boundary changed.

## Issue comment — posted 2026-12-23T05:49:15.000Z

[#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197)

### Q88 — Sign the complete file list and recovery checks?

[Q84 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-7980147736) authorized only a plan revision. The first version put the dependent changes after the checkbox where the build could not read them. The [corrected version](https://github.com/cbartens/bkit/issues/1197#issuecomment-7981258932) at `6c9a9720c` gives both groups all 29 paths. The original six are unchanged. The 23 dependent paths cover the tests, brief selection, compiled outputs, two prompts, catalogs and managed copies, nine existing hash keys and a lower-only prompt ceiling.

**I recommend signing under Decision order steps 1 and 2.** The important change is how six existing tests enforce [Q23 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-7934551750). Failed generation must leave the commit and status untouched. The tests must show that repairing the fixture lets the same attempt finish exactly once with the original verdict. Signal, error, lock, package restoration and diagnostic checks stay in place. The 21 planned tests and 16 recorded results are preserved. The unexplained exit from Q60 stays open.

The Sensitive files rule requires your confirmation before these edits. If you approve, personally change `[ ]` to `[x]` and save [line 68 of the local plan](/Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail/docs/plans/202612/1197-task-groups-fail-plan.md#L68). No chat reply is needed. Leave the box empty to hold. The weekly cutoff still applies.

## Issue comment — posted 2026-12-24T12:47:03.000Z

> **Answered by the owner in the manager chat, 24 Dec 2026:** "q117-A q118-A q119-A q120-A"

## Q118 · #1197 — Most task groups fail first verify; half only on docs or missed checks

**Background.** You asked the manager to check this plan against current `dev` before you tick the protected list at plan line 68 (Q88). The plan follows your Q23 A, Q84 A and Q88, and decision `1197-mechanical-verification-boundaries`. All 29 paths and 9 hash keys still exist on `dev`. The check found three places that are incomplete or stale.

**Why only you can decide.** Fixes 1 and 3 add protected paths to the list you sign (`Sensitive files`), and all three change the plan (`Plan revisions`).

1. **Task 5 makes a protected doc wrong, and the list misses that doc.** `.bkit/core/.bkit/workflows.md:1938` and its installed copy `.bkit/workflows.md:1938` say `steps finish --step=build-plan-tests` refuses adding a file a plan `CREATE` line names (exit 15). Task 5 makes that false for planned `tests/fixtures/` files. Neither file is in Task 5, Documentation Updates or the protected list, and neither is the hash key `.bkit/version:214`.
   - **Fix:** a one-clause edit to both files, added to the list. It becomes 31 paths and 10 hash keys.
2. **Tasks 5–6 would undo `dev`'s model upgrades.** The branch predates `f483e8207`, which moved `bkit-build-plan-tests` to `gpt-6.2-sol` and `bkit-build-plan-verify` to `gpt-6.3-astra` (Codex) and `gpt-6.2-sol` (OpenCode). Rendering from this worktree as plan:156 says would restore the old models. Four of the nine hashes have also moved on `dev`.
   - **Fix:** one step to sync the branch onto `dev` before Group 2 renders, with hash values taken from `dev`.
3. **Task 1 leaves two docs describing the old behaviour.** `docs/testing.md:727` says `lower` counts only staged files. `.bkit/core/.bkit/templates.md:826` (copy `.bkit/templates.md`, hash `.bkit/version:205`) says `bkit:graph:refresh` reads the staged files. Plan:163-164 updates only the script header comments, which leaves exactly the kind of stale doc this issue counts as a failure (goal `One home per fact`).
   - **Fix:** add a `docs/testing.md` row to Task 1, and add `templates.md` and its copy to the list.

**Options**
- **A — Revise the plan with all three fixes. The list becomes 33 paths and 11 hash keys (recommended).** The worker revises in place and posts the change comment. After that you tick line 68. Deciding step: `Decision order` step 1 (fix 2 keeps `dev`'s model pins; fixes 1 and 3 are `Keep current`).
- **B — Fix 2 only.** Two protected docs then stay wrong after the build.
- **C — Hold #1197.**

**Also worth knowing, no decision needed:**
- The build runs with `publish=false` in this run, whatever `package.json` says.
- If Task 5–6 wording grows the prompt total, the route is your own `bkit:text:ceiling update` at review, as you allowed for #1127.
- #1236 and #1192 edit nearby files. The manager sets the landing order with the #1192 check.

```text
Q118 A
```

## Issue comment — posted 2026-12-24T22:56:21.000Z

**Answered: Q132 B (tick it for me), by owner, 24 Dec 2026 about 23:45 UTC.**

## Q132 · #1197 — Most task groups fail first verify; half only on docs or missed checks

**Background.** The `/bkit-build` run on [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) is paused at Step 2 (branch `feat/1197-task-groups-fail`, plan commit `e28e859d8`). The plan is revised for your Q118 A (https://github.com/cbartens/bkit/issues/1197#issuecomment-8039330641) and for the three review fixes you ordered with Q131 (https://github.com/cbartens/bkit/issues/1197#issuecomment-8048736997).

**Why only you can decide.** The box at line 72 of `docs/plans/202612/1197-task-groups-fail-plan.md` is your sign-off on the protected list (33 paths, 11 `.bkit/version` hash keys).

**What you sign**
- **Stricter checks:** `steps finish` refuses to commit after a failed `bkit:generate`, and `bkit:gate:changed` runs more checks.
- **One narrow opening:** the tests step may write only the exact `tests/fixtures/` files the plan names (the exit-15 lock).
- **Disclosed cost:** the plan reverses #1051 Task 3 under your Q23 A. Until #1271 lands, a refused `steps finish` sends the whole build to the Failure Path.

**Options**
- **A — Tick the box (recommended).** The build resumes at Step 7, Group 1. Deciding step: `Decision order` step 2, your Q23 A and Q118 A.
- **B — Tick it for me:** the manager has the worker tick it and record your words.
- **C — Hold it.**

```text
Q132 A
```

## Issue comment — posted 2026-12-25T11:33:50.000Z

**Answered: Q144 B (Fix now; restore wording, owner raises limit), by owner, 25 Dec 2026 about 11:58 UTC.**

**Q144 — [#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197): put back the prompt wording the code step cut to stay under the word limit?**

**Background:** Task 6 adds one new rule line to `.bkit/core/prompts/bkit-build-plan-verify.md`. The prompts total was already at its limit (86,042 words), so the code step made room by cutting wording neither task asked it to touch, and lowered the limit to 86,039. I checked the branch diff against `dev`:

- `bkit-build-plan-verify.md`: the line "Each entry ends `— Fixable: true` or `— Fixable: false`." is gone. The group-gate bullet also lost its reason ("because the workflow routes that gate. The holistic gate and the final run cover it after the last group.").
- `bkit-build-plan-tests.md`: phrases are cut from two lines, including "the rest of each block says what the test is for" and "as the state says". The worker counts three cuts in this file.

The `Fixable:` marker isn't filler: the engine reads it (`steps.ts`, `challenge.ts`, `review-findings.ts`, `tests.ts`). Dropping the line that tells the verifier to write it risks verify reports the engine can't route.

**Earlier decisions that settle it:** your decision `never-recommend-word-neutral-filler-trimming`, and your standing note that a word-limit raise is fine for new features, with no cuts elsewhere to make room. Both point to B.

**Why it's yours:** accepting a verify gap is owner-only, and only you can raise the word limit.

**Options** (the pause file's letters):
- **A) Accept:** the cuts stay, and the limit stays at 86,039.
- **B) Fix now:** a new task restores the cut wording word for word. Then you raise the prompts limit with `pnpm bkit:text:ceiling update` in #1197's worktree (I'll send the exact command once the restored text is staged and I've checked the count).
- **C) Stop:** the run stops and hands over.

**I recommend B,** per your two earlier decisions (`Decision order` step 2), and because the cut line feeds the engine (step 1; goal `Quality code out`).

**What it holds up:** #1197, and [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271), which waits on it.

```text
Q144 B
```

## Issue comment — posted 2026-12-25T12:53:04.000Z

**Owner action — [#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197): raise the prompts word limit by 55 words (your Q144 B)**

The restored wording is committed at `208513bda`. I checked the branch against `dev` myself:

- every phrase the code step had cut is back, word for word;
- `scripts/gate/bkit-text-ceiling.json` is back to `dev`'s 86,042, so nothing was lowered;
- the only prompt changes left are the two planned ones: Task 6's new Notes line in `bkit-build-plan-verify.md`, and Task 5's `tests/fixtures/` allowance in `bkit-build-plan-tests.md`.

The check prints: prompts 86,097 words, against a limit of 86,042, so 55 over. That's genuine new wording, so no trims (`never-recommend-word-neutral-filler-trimming`).

Run this in a terminal app and type the confirmation. It raises the prompts limit in #1197's worktree to 86,097, so the Group 2 re-verify and gate can pass:

```bash
cd /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail && pnpm bkit:text:ceiling update --reason "1197 verify Notes rule and planned-fixture allowance"
```

**What it holds up:** #1197's Group 2 re-verify, and [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) after it.

## Plan — docs/plans/202612/1197-task-groups-fail-plan.md — last committed 2026-12-25T12:00:03.000Z

# Mechanical First-Verify Failures Implementation Plan

## Context

Issue #1197, v6.4, `publish=false`. Convert `docs/plans/202612/logs/1197-task-groups-fail/build-input-1.md`, applying its Q23 A scope, decision `1197-mechanical-verification-boundaries` and the [Q118 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-8033382464) revision.
Keep six tasks in the issue's two groups. `bkit.workflows.plan.tasks` caps: 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task.

## Narrative

Fix the six direct causes of mechanical first-verify failures: staged-only generation, swallowed generation failures, omitted changed-file checks, missing documentation brief rows, unavailable planned fixtures and the verifier's missing Threat-model wording. Reuse current checks and locks. Workflow routing and narrower verification remain separate issues.

## Success Criteria

- `refresh --worktree` and `lower --worktree` read unstaged files without `git add`; plain commands retain staged-index behavior. The shipped graph script carries the same option.
- `bkit:generate` formats before upgrade, refreshes mirrors and render snapshots despite instruction-registration findings, then returns non-zero for any failed stage. Missing Graphify produces a notice and skips its stage.
- `steps finish` refuses generation failure, timeout and malformed post-generation `package.json` before committing; failures use the existing `steps-finish-generate` record. Existing workflow and test locks remain effective.
- After the existing source and test locks pass, affected test steps, including takeovers, refresh the graph only when Graphify is available and the consumer declares `bkit:graph:refresh`. Unaffected steps skip the refresh.
- A refresh may change only `docs/capabilities.md` and `DETAILS.md`. Any other output stops the step before commit, even when the script exits successfully.
- The changed-file gate schedules slop, instruction, mirror, graph and Markdown-table checks for their matching inputs, preserving existing lock settings.
- Briefs include matching `Documentation Updates` rows for open tasks. Missing or unmatched sections produce no empty subsection.
- Tests steps accept only the planned `tests/fixtures/` paths named on the current group's open tasks' `CREATE` / `UPDATE` lines; unlisted source or fixture edits still return exit 15.
- Verify wording sends adversarial-only spellings outside `DONE WHEN` / `TEST FIRST` to `Notes`; explicitly named requirements still block when unmet. Task 6 changes wording and its shape assertion only, with required register/catalog generation.

## Out of Scope

- Changing `bkit-build.md` multi-step workflow routing (short-circuiting Step 7 `FAIL` / Step 8 pre-verify checks before Opus verify, and running `build-holistic-gate` before Step 10 Opus holistic verify) — split into [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5`, `next:plan`).
- Narrowing verify scope on post-fix re-checks or post-challenge holistic verifies — tracked in [#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236) (`v6.5`, `next:design`).
- Model or effort changes for verify helpers — tracked in [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202).

## Breaking Changes & Naming Review

The [five original changes](https://github.com/cbartens/bkit/issues/1197#issuecomment-7840569131) and [Q23 A](https://github.com/cbartens/bkit/issues/1197#issuecomment-7934551750) cover the first six entries only. Q118 A adds the four `workflows.md` and `templates.md` entries and the two hash keys they move. This plan reverses [#1051 — Build: the code step leaves dist/ stale and its commit is refused once](https://github.com/cbartens/bkit/issues/1051) Task 3 (`docs/plans/202611/1051-build-code-step-plan.md:142`, which lets a code step land when `bkit:generate` fails) under Q23 A, decided at Decision order step 2 and recorded as decision `1197-mechanical-verification-boundaries` (see Alternative Approaches). The cost: until [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) lands, a refused `steps finish` (a failed, timed-out or broken `bkit:generate`) sends the whole build to the Failure Path, because no workflow routes that exit. Keep current locks, checks and workflow routes. Add no reviewer or full test pass per task.

**Sensitive-file changes:**

- `scripts/graphify/bkit-graphify.sh` — Add `refresh --worktree` for unstaged edits. Keep plain `refresh` staged. Update only `docs/capabilities.md` and `DETAILS.md`.
- `.bkit/templates/scripts/graphify/bkit-graphify.sh` — Mirror that refresh option and its limits.
- `scripts/gate/bkit-text-ceiling.mjs` — Add `lower --worktree` for working-tree counts. Keep plain `lower` staged and preserve refusal of increases.
- `package.json` — In `bkit:generate`, format sources before `pnpm bkit upgrade`. Run upgrade and refresh render snapshots even after `instructions:sync` findings. Use `refresh --worktree` when Graphify is installed. Return nonzero for any failed stage.
- `.bkit/core/engine/commands/workflow/steps.ts` — Bound code-step generation. Record failure, timeout or malformed post-generation `package.json` under `steps-finish-generate` and stop before commit. After source and test locks pass, refresh only test steps that change graph inputs, including takeovers, through a declared `bkit:graph:refresh` with Graphify available. Refuse failed refreshes or changes outside the two graph outputs. In `sourceTouched`, allow `build-plan-tests` to create or update only the exact `tests/fixtures/` paths on current-group open tasks’ `CREATE` / `UPDATE` lines alongside planned tests. Keep exit 15 for unlisted edits.
- `scripts/gate/bkit-gate-changed.mjs` — Have `planChanged` schedule `bkit:slop:delta` for code, the instructions dry-run and `bkit check` for agent sources, templates or hooks, `bkit:graph:check` for engine TypeScript and `format:tables:check` for changed tracked Markdown. Have `runCli` execute those checks and propagate failures. Skip the graph check with a notice when Graphify is absent.
- `.bkit/core/engine/commands/workflow/steps.test.ts` — Pending confirmation. Task 2 updates only the six existing cases and shared helper mapped in the matrix, and adds only its seven planned `steps.test.ts` cases named in its `TEST FIRST` and the Derived Test Matrix. Task 5 adds only its planned fixture case.
- `.bkit/core/engine/commands/workflow/context.ts` — Pending confirmation. Select documentation rows for open tasks and referenced docs within the existing brief budget. Omit empty sections.
- `.bkit/core/engine/commands/workflow/context.test.ts` — Pending confirmation. Add only Task 4’s three selection and omission cases.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — Pending confirmation. Assert only Task 6’s wording and explicit limits.
- `dist/commands/workflow/steps.js` — Pending confirmation. Compile only the Task 2 and 5 changes to `steps.ts`.
- `dist/commands/workflow/context.js` — Pending confirmation. Compile only Task 4’s brief change.
- `.bkit/core/prompts/bkit-build-plan-tests.md` — Pending confirmation. Describe only the exact Task 5 fixture allowance.
- `.bkit/core/prompts/bkit-build-plan-verify.md` — Pending confirmation. Apply Task 6’s `Notes` rule only outside explicit `DONE WHEN` / `TEST FIRST` requirements.
- `.bkit/core/.bkit/prompts.md` — Pending confirmation. Update only those two catalog entries.
- `.bkit/instructions.md` — Pending confirmation. Register only their changed lines. Preserve shared clauses.
- `.bkit/prompts.md` — Pending confirmation. Regenerate only the catalog changes and refresh this path’s existing hash.
- `scripts/gate/bkit-text-ceiling.json` — Pending confirmation. Lower only `prompts` through the prescribed command when the staged total falls. Keep reasons and other ceilings unchanged.
- `.claude/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.claude/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.cursor/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.cursor/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.opencode/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.opencode/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.codex/agents/bkit-build-plan-tests.toml` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.codex/agents/bkit-build-plan-verify.toml` — Pending confirmation. Regenerate only this prompt copy and refresh this path’s existing hash.
- `.agents/plugins/bkit/agents/bkit-build-plan-tests.md` — Pending confirmation. Regenerate only this prompt copy.
- `.agents/plugins/bkit/agents/bkit-build-plan-verify.md` — Pending confirmation. Regenerate only this prompt copy.
- `.bkit/core/.bkit/workflows.md` — Pending confirmation. Task 5 only: in the § Test-first `Write (Step 7, per group)` row, say that `steps finish --step=build-plan-tests` accepts the exact `tests/fixtures/` files the group's open tasks name on `CREATE` / `UPDATE` lines. Keep exit 15 for every other file.
- `.bkit/workflows.md` — Pending confirmation. Regenerate only Task 5's sentence from `.bkit/core/.bkit/workflows.md` and refresh this path's existing hash.
- `.bkit/core/.bkit/templates.md` — Pending confirmation. Task 1 only: in the `pnpm bkit:graph:refresh` row, add the explicit `refresh --worktree` mode. Keep the staged default.
- `.bkit/templates.md` — Pending confirmation. Regenerate only Task 1's row from `.bkit/core/.bkit/templates.md` and refresh this path's existing hash.
- `.bkit/version` — Pending confirmation. Update only eleven existing `canonicalHashes` keys: the catalog, the eight hashed prompt paths above, `.bkit/workflows.md` and `.bkit/templates.md`. Take every value from the tree rebased onto `dev`. Four of the nine keys moved on `dev` at `f483e8207`: `.bkit/prompts.md`, `.opencode/agents/bkit-build-plan-verify.md`, `.codex/agents/bkit-build-plan-tests.toml` and `.codex/agents/bkit-build-plan-verify.toml`. Add no plugin or template hashes. Preserve all other fields.

### Owner review

- [x] **Breaking Changes confirmed:** owner confirmation is not recorded by this converter.

Stop before any unconfirmed protected edit or unexpected generated change. Preserve all 16 recorded Group 1 cases and their locks. Keep graph writes within the two listed outputs. Two workflow-facing changes are proposed. Task 5 changes the exit-15 lock on the tests step: it lets through only the exact planned `tests/fixtures/` paths, and every other file still gets exit 15. Q118 fix 1 edits the Test-first sentence in both `workflows.md` copies to match. No workflow route, guard, snapshot or permission changes.

## Alternative Approaches & Recommendations

Suggested smallest fix, verbatim:

> Fix `bkit:generate` (formatting order, `instructions:sync` non-abort, working-tree `graph:refresh` / `text:ceiling lower`) and `steps finish` failure handling, then add the missing checks to `bkit:gate:changed`, `Documentation Updates` to `bkit context brief`, planned `tests/fixtures/` to `plan-tests`, and the Threat-model note rule to `bkit-build-plan-verify.md`. Leaves Step 7/8/10 workflow routing to [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271).

How it was found, verbatim:

> Seen on real builds (2–9 Dec and 10–16 Dec 2026) and traced in engine code; full evidence in [comment 7762597491](https://github.com/cbartens/bkit/issues/1197#issuecomment-7762597491).

Keep staged defaults and use explicit worktree options. Extend existing checks without adding a review or full test pass per task. Q23 A sets the limits recorded in `docs/decisions.jsonl` under `1197-mechanical-verification-boundaries`.

[check this first] The original generator output was not captured. Refusing a stale commit protects the tree but does not explain the exit. Keep the failure `TRIAGED` until a deterministic fix for its cause lands.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § Package boundaries, Consumer Integration Model, File placement | Covered | Extend producer tooling and engine commands in place; no new boundary or placement rule. Read in Tasks 1, 2, 4 and 5. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, Build & Output, Conventions | Covered | Use existing Node, shell, pnpm, Vitest and Bats tools; no dependency changes. Read in Tasks 1–3. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Trust boundaries, Authorization, Input validation, Word ceiling update; `.agents/rules.md` § Threat model | Covered | Retain approval, lock and fixture boundaries. Read in Tasks 2, 5 and 6. No bypass investigation or demonstrations. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Stack, Where tests live, Test data, Which tier does a behaviour need?, Test first, Authoring rule test coverage | Covered | Extend existing test files; real temporary Git/filesystem boundaries for generation and finish cases. Read in every task. |
| Observability | `docs/observability.md` | Yes | `docs/observability.md` § `[bkit-steps]` prefix; `steps.ts` § generateFailure and recordGenerateFriction | Partial | The doc has no generation-failure detail. Existing code establishes the record contract; Task 2 retains its key and fixes stale-success wording without adding a telemetry schema. |
| Data schema | `docs/data-schema.md` | No — existing record shapes only | `steps.ts` § recordGenerateFriction | Covered for scope | No new persisted fields or database change. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Deployments | `docs/deployments.md` | No — no release, CI or deployment routing change | None | Not applicable | None. |

The document index `.agents/docs.md` and `docs/areas.md` § Area map were consulted. Required authoring reads for implementation remain in the owning prompt tasks.

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `refresh --worktree` rebuilds capabilities and DETAILS from unstaged edits instead of HEAD | Integration | `tests/shell/bkit-graphify-refresh.bats` | TASK 1 |
| `lower --worktree` lowers ceilings from unstaged text without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| Worktree graph refresh preserves plain staged behavior and changes only the two graph documents | Integration | `tests/shell/bkit-graphify-refresh.bats` | TASK 1 |
| Worktree ceiling mode preserves plain staged behavior and refuses increases | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 1 |
| Failed generation leaves finish uncommitted with its existing failure record | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| FAIL (5766) — Replace success and a committed row with refusal. Retain `verdict=FAIL` and the blocked artifact. After repair, record FAIL once for remediation. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| HANDOVER (5771) — Refuse without advancing. Preserve `verdict=HANDOVER` and the artifact. After repair, record HANDOVER once for continuation. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| PASS (5776) — Replace the immediate commit and status entry with refusal. Keep `verdict=PASS`, friction kind and build/step attribution. Only a repaired finish records `build-plan-tasks`. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Signal (5788) — Replace success and changed HEAD with refusal. Keep the real signalled child, `generate=failed`, `SIGKILL`, no `undefined` and one friction record. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Exit 3 (5812) — Replace exit zero and changed HEAD/status with refusal. Retain the exclusion of exit 16, `generate-boom`, child exit 3 and one friction record. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Friction (6059) — Replace exit zero with refusal. Keep the earlier test-lock row first and generation failure last, with distinct keys, both exact summaries and at least two rows. | Existing unit case | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generation formats before upgrade and continues upgrade/snapshots after instruction-sync findings, returning failure overall | Unit with real temporary shell/filesystem boundary | `.bkit/core/engine/audits/repo/package-json.test.ts` | TASK 2 |
| Malformed post-generation package metadata refuses with a parse diagnostic for both HEAD workflow shapes | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generation timeout uses the same refusal and friction path without a commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Affected normal and takeover test steps refresh after current locks, with exactly two graph outputs; unaffected steps do not refresh | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| A successful refresh that writes a third file stops the step before commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| With Graphify available, an affected test step runs only a declared refresh script and succeeds without one | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Test-step refresh skips absent Graphify and reports refresh failure before a stale commit | Unit with real temporary Git/process boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 2 |
| Generate preserves current lock environment and skips absent Graphify with a notice | Unit with real temporary shell/filesystem boundary | `.bkit/core/engine/audits/repo/package-json.test.ts` | TASK 2 |
| Matching changed files schedule instructions, mirror, graph, slop and Markdown table checks | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| Gate CLI executes selected stages and reports their failures | Unit with real temporary subprocess/filesystem boundary | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| Gate skips graph check with a notice when Graphify is absent and avoids checks for unrelated files | Unit with real temporary subprocess/filesystem boundary | `scripts/gate/bkit-gate-changed.test.mjs` | TASK 3 |
| lower --worktree updates ceilings from unstaged prompt edits without git add | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | TASK 7 |
| Briefs include matching Documentation Updates rows for open tasks or their referenced docs | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Missing or unmatched documentation tables omit the subsection | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Documentation rows belonging only to closed tasks or other groups stay out of the brief | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | TASK 4 |
| Tests finish accepts current-group open-task CREATE/UPDATE fixtures and keeps exit 15 for other source or fixture edits | Unit with real temporary Git/filesystem boundary | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 5 |
| Verify prompt sends unnamed adversarial-only spellings to Notes while retaining explicitly named requirements | Unit, prompt shape only | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | TASK 6 |
| plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6 | Unit, prompt shape only | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | TASK 8 |

## Reuse Inventory

Searches used scoped `rg -l` followed by capped `rg -n` symbol/text matches and relevant source ranges. `docs/capabilities.md` § Register has no matching capability row; existing modules below provide the candidates. Framework practice comes from `docs/technology.md` and `docs/testing.md`: shell/Node process and filesystem primitives, existing script dispatch, temporary Git fixtures and existing Markdown parsing; no framework provides these repository contracts.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Worktree graph generation | `scripts/graphify/bkit-graphify.sh` | `rg -n -m 20 'refresh\|write-tree\|worktree\|staged'`; read refresh and at_commit | Existing staged refresh and register | EXTEND | Add an explicit mode while keeping plain refresh staged; TASK 1. |
| Shipped graph script parity | `.bkit/templates/scripts/graphify/bkit-graphify.sh` | Scoped `rg -l 'graph'`; read refresh usage | Copy-and-own graph template | EXTEND | Carry the authorized worktree option in its existing home; TASK 1. |
| Worktree ceiling lowering | `scripts/gate/bkit-text-ceiling.mjs` | Scoped `rg -n 'stagedLister'`; read lister, CLI and lower | Existing staged lister and lower | EXTEND | Add disk selection without changing owner-only raising; TASK 1. |
| Generation ordering | `package.json` | Scoped `rg -n 'bkit:generate\|format:tables\|bkit:graph'`; read pre-commit | Existing bkit:generate pipeline | EXTEND | Reorder formatting and preserve failure status through required render stages; TASK 2. |
| Failed generation and affected test graph refresh | `.bkit/core/engine/commands/workflow/steps.ts` | Scoped `rg -n 'function finish\|sourceTouched\|bkit:generate'`; read generation/lock blocks | finish, generateFailure, recordGenerateFriction, current locks | EXTEND | Reuse failure and script dispatch paths; TASK 2. |
| Changed-file checks | `scripts/gate/bkit-gate-changed.mjs` | Scoped `rg -n 'planChanged\|runCli'`; read stage selection and dispatch | planChanged and runCli | EXTEND | Add omitted stages to the existing gate; TASK 3. |
| Documentation brief rows | `.bkit/core/engine/commands/workflow/context.ts` | Scoped `rg -n 'planEntries\|briefText\|BRIEF_SECTIONS'`; read planEntries | Existing plan row selection and brief budget | EXTEND | Extend current table selection rather than another brief generator; TASK 4. |
| Planned fixture ownership | `.bkit/core/engine/commands/workflow/steps.ts` | Scoped sourceTouched search; read task parsing and staged file classification | Existing current-group test ownership check | EXTEND | Permit only exact planned fixture files; TASK 5. |
| Fixture instruction | `.bkit/core/prompts/bkit-build-plan-tests.md` | Scoped `rg -l 'fixtures'`; read Mandate | Existing tests-only contract | EXTEND | Clarify the authorized exception without widening other files; TASK 5. |
| Verify Threat-model wording | `.bkit/core/prompts/bkit-build-plan-verify.md` | Scoped `rg -l 'plan-verify'`; read task checks and current threat rule | Existing task verification and Notes | EXTEND | Add the issue's wording only; TASK 6. |
| Prompt catalog and instruction registration | `.bkit/core/.bkit/prompts.md` | Scoped prompt-name search; `.bkit/instructions.md` § Format | Existing catalog and instruction register | EXTEND | Maintain the required descriptions/register, using canonical sources and sync; Tasks 5–6. |

## Architecture & Component Changes

No new components, dependencies, persisted schemas or files. Every task extends the files named in its reuse rows and existing tests. Generated compiler output and host mirrors come from this worktree's sources/build/executable through the prescribed commands, rendered from the tree rebased onto `dev`, never from the pre-rebase worktree state. The rendered host copies keep `dev`'s model pins from `f483e8207`: `bkit-build-plan-tests` on `gpt-6.2-sol`, and `bkit-build-plan-verify` on `gpt-6.3-astra` (Codex) and `gpt-6.2-sol` (OpenCode); inspect scoped deltas and stop on unexpected protected changes. Do not render using another checkout's executable.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `scripts/graphify/bkit-graphify.sh` | Task 1: describe staged default and explicit worktree mode; keep template usage aligned. |
| `scripts/gate/bkit-text-ceiling.mjs` | Task 1: describe explicit worktree lowering and unchanged staged default. |
| `docs/testing.md` | Task 1: in the `Text ceiling` bullet, add `lower --worktree` beside the staged default. |
| `.bkit/core/.bkit/templates.md` | Task 1: in the `pnpm bkit:graph:refresh` row, add `refresh --worktree` beside the staged default; regenerate `.bkit/templates.md`. |
| `.bkit/core/prompts/bkit-build-plan-tests.md` | Task 5: document exact current-group planned fixture allowance. |
| `.bkit/core/.bkit/workflows.md` | Task 5: in the § Test-first `Write (Step 7, per group)` row, accept the planned `tests/fixtures/` files; regenerate `.bkit/workflows.md`. |
| `.bkit/core/prompts/bkit-build-plan-verify.md` | Task 6: add Threat-model Notes wording and keep explicit requirements binding. |
| `.bkit/core/.bkit/prompts.md` | Tasks 5–6: update the corresponding catalog entries alongside source edits. |
| `.bkit/instructions.md` | Tasks 5–6: register changed instructions through the prescribed sync process. |
| `docs/capabilities.md` | Tasks 1–6: regenerate when graph inputs change, including tests steps. |
| `DETAILS.md` | Tasks 1–6: regenerate only the graph embed from the same tree. |
| `docs/deferrals.jsonl` | Task 2: close the four scoped rows after verified fixes. |
| `docs/failures.jsonl` | Task 2 verifies the takeover fix separately from the unexplained generator exit. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Fix working-tree generation, finish failures and changed-file checks

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add worktree graph refresh and ceiling lowering
  - **READ:** `docs/architecture.md`: package and generated-output boundaries.
  - **READ:** `docs/technology.md`: shell, Node and package-script conventions.
  - **READ:** `docs/testing.md`: temporary repositories, runners and test-first contracts.
  - **UPDATE:** `scripts/graphify/bkit-graphify.sh`: add `refresh --worktree`, preserving staged default, existing non-generated document text and exactly `docs/capabilities.md` / `DETAILS.md` as generated graph outputs.
  - **UPDATE:** `.bkit/templates/scripts/graphify/bkit-graphify.sh`: mirror the authorized worktree refresh option and usage.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.mjs`: add `lower --worktree`; keep staged default, current refusal rules and owner-only ceiling raises.
  - **UPDATE:** `tests/shell/bkit-graphify-refresh.bats`: add worktree regressions using real temporary Git/filesystem operations; retain staged cases.
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: cover unstaged lowering, default staged selection and refusal of growth using the existing fixture runner.
  - **UPDATE:** `docs/capabilities.md`: regenerate its existing generated region when graph inputs change.
  - **UPDATE:** `DETAILS.md`: regenerate its graph embed from the same tree.
  - **UPDATE:** `docs/testing.md`: in the `Text ceiling` bullet, where it says `lower` and `update` count the files as staged in the index, add the explicit `lower --worktree` mode that counts the files on disk. Keep the staged default for plain `lower`.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: in the `pnpm bkit:graph:refresh` row, which says the refresh reads the staged files, add the explicit `refresh --worktree` mode. Keep the staged default.
  - **UPDATE:** `.bkit/templates.md`: regenerate the installed copy from `.bkit/core/.bkit/templates.md` and refresh its `.bkit/version` hash.
  - **DONE WHEN:** Both worktree commands update outputs from unstaged edits without git add; defaults remain staged, growth still refuses, only the two graph documents change, and all four TEST FIRST cases plus affected existing tests pass. `docs/testing.md` and both `templates.md` copies describe the worktree modes beside the staged defaults.
  - **TEST FIRST:**
    - `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree reflects unstaged code edits instead of reverting to HEAD` fails on the generated register retaining the staged code instead of the unstaged edit.
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` fails on the saved ceiling retaining the staged word count.
    - `tests/shell/bkit-graphify-refresh.bats` `worktree refresh preserves staged defaults and writes only graph documents` fails on worktree output using staged input instead of updating capabilities and DETAILS from disk.
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `worktree lower preserves staged defaults and refuses increases` fails on the explicit mode ignoring the lower disk count while the staged default stays unchanged.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Correct generation ordering and refuse failed or stale finish output
  - **READ:** `.husky/pre-commit`: align source formatting before rendering with lint-staged.
  - **READ:** `docs/architecture.md`: keep producer tooling behind package scripts.
  - **READ:** `docs/technology.md`: build/output conventions and current lock wrappers.
  - **READ:** `docs/security.md`: preserve current workflow, source and test locks.
  - **READ:** `docs/observability.md`: retain existing step diagnostics and friction reporting.
  - **READ:** `docs/testing.md`: real temporary Git/process fixtures and test-first ownership.
  - **UPDATE:** `package.json`: format sources before upgrade; continue upgrade and render snapshot refresh after instruction-sync findings while retaining non-zero overall status; use graph refresh worktree mode only when Graphify is available and preserve current lock settings.
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: stop before committing failed generation; bound generation time; explicitly reject malformed working package.json after generation for both HEAD workflow shapes; use the existing failure record and retain workflow restoration and locks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: after the existing locks pass, run `bkit:graph:refresh` only for normal or takeover test steps that change graph inputs when Graphify is available and the consumer declares the script.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: compare the tree immediately before and after refresh to distinguish generated changes from the planned test edits. Refuse a failed refresh or any change outside `docs/capabilities.md` and `DETAILS.md` before committing.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: reconcile the six existing matrix cases in place (line numbers at `c9707f208`). Rename misleading titles and `landsDespiteFailedGenerate` to describe refusal. Keep all nine planned tests intact.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: report `generate=failed`, the original verdict, the child exit / signal / error and the last 20 output lines. Preserve one `steps-finish-generate/<step>` record per failure with journaling enabled. Correct the stale landing claim in diagnostics, friction detail and command help.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: for each refusal assert nonzero finish, unchanged HEAD and byte-identical status, no completion row or commit, retained source edits and failure evidence. Keep `generate-boom` and one friction row in the shared helper. Use real temporary Git and subprocesses. Repair generation in the fixture and finish the same attempt once, checking current output, one commit and one completion with the original verdict. Keep existing routing and attempt limits.
  - **READ:** `.bkit/core/engine/commands/workflow/steps.ts`: preserve package restoration before returning. Keep exit 13 and original bytes or structured restoration where applicable, including explicit `EISDIR` / `EACCES` write failures. Preserve parse diagnostics, independent hook exit 8, source and test locks and their existing assertions. Use the existing failure path for ordinary generation refusals without adding an exit code or automatic retry.
  - **UPDATE:** `.bkit/core/engine/audits/repo/package-json.test.ts`: assert pipeline order and execute the declared command in isolated fixtures with controlled external commands, retaining real shell/filesystem effects.
  - **UPDATE:** `docs/deferrals.jsonl`: close `1051-build-code-step-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1426`, `1140-graph-refresh-worktree-vs-staged-index-in-bkit-generate`, `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1861` and `1051-build-code-step-review-low-bkit-core-engine-commands-workflow-steps-ts-1592` through existing ledger tooling after verification.
  - **UPDATE:** `docs/failures.jsonl`: close `build-takeover-tests-leave-capability-graph-stale` with evidence that takeover edits refresh the graph.
  - **READ:** `docs/failures.jsonl`: check the evidence for `steps-finish-bkit-generate-exit-1-flaky` and report whether instruction sync caused the exit. Leave the row `TRIAGED` unless a regression test reproduces the cause and a deterministic fix lands. A successful retry or a refusal to commit is insufficient.
  - **READ:** `.agents/rules.md`: follow § Verify before complete. Run `pnpm build` in this worktree. From a fresh scratch consumer with Graphify available and no refresh script, run `node` with the absolute path to this worktree's `dist/cli.js` and the `TESTS` arguments from `steps.test.ts`. Check the commit and working tree for the planned test edit and no graph changes.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit check` passes after commit formatting. Sync findings allow the required renders and still fail generation. Finish refuses failed, timed-out or malformed generation before commit, records the existing friction key and identifies an unparseable package for both HEAD shapes. Affected normal and takeover steps refresh after locks and reject unexpected outputs. Unaffected steps skip refresh. All nine TEST FIRST cases, the six existing refusal and recovery cases, other affected tests and the scratch consumer check pass. The four deferrals and takeover failure have verified fixes. The generator exit has an evidence-based assessment and may remain `TRIAGED`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses failing bkit:generate instead of silently landing stale outputs` fails on finish committing stale output after generation exits 1.
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero` fails on rendering being skipped after sync findings or reading sources before formatting.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects malformed post-generation package for both HEAD workflow shapes` fails on a broken package being committed or reported as a workflow-key change instead of a parse failure.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish bounds generation and records timeout without committing` fails on an unbounded generation call or a timed-out generation reaching commit without its failure record.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `affected normal and takeover tests refresh exactly two graph outputs after existing locks` fails on changed test inputs leaving the graph stale or an unaffected step causing an extra refresh.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses a third output from a successful graph refresh` fails unless the refresh runs, writes both graph documents and an extra file, exits zero and finish returns non-zero with HEAD unchanged.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish skips an undeclared graph refresh script with Graphify available` fails unless two otherwise identical affected steps both commit the planned test edit. Assert one refresh and updated graph files with the script, and no invocation attempt or graph changes without it.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `test graph refresh skips missing Graphify and refuses failed refresh` fails on absent Graphify breaking finish or failed refresh allowing a stale commit.
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `generate retains lock settings and skips missing Graphify with a notice` fails on the generated pipeline dropping lock settings or treating absent Graphify as a failing stage.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Add the omitted changed-file checks
  - **READ:** `docs/technology.md`: existing script names and tool ownership.
  - **READ:** `docs/testing.md`: affected checks, existing locks and script-runner fixtures.
  - **UPDATE:** `planChanged` in `scripts/gate/bkit-gate-changed.mjs`: schedule slop delta for changed code, instructions dry-run and bkit check for agent sources/templates/hooks, graph check for engine TypeScript and table formatting for changed tracked Markdown.
  - **UPDATE:** `runCli` in `scripts/gate/bkit-gate-changed.mjs`: execute selected stages through current checks and locks, propagate failures, and skip graph check cleanly with a notice when Graphify is absent.
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: extend stage selection and CLI regressions using real temporary subprocess/filesystem fixtures with controlled external commands.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Matching changes trigger the five checks and expose slop, mirror, instruction, graph and table drift before verify; unrelated changes avoid extra stages, missing Graphify skips cleanly, and all three TEST FIRST cases plus affected existing tests pass.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files` fails on the matching stage being absent from the selected plan.
    - `scripts/gate/bkit-gate-changed.test.mjs` `changed gate executes selected checks and propagates failures` fails on selected mechanical checks not running or their failure being reported as success.
    - `scripts/gate/bkit-gate-changed.test.mjs` `changed gate skips missing Graphify and avoids unrelated stages` fails on missing Graphify failing the gate or unrelated files triggering extra checks.

<!-- bkit:task 3 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Correct the staged-blob check in Task 1's worktree-lowering test
  - **READ:** `docs/testing.md`: test-first contracts for a planned test the build takes over.
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: in `lower --worktree updates ceilings from unstaged prompt edits without git add`, make the last assertion compare the staged `p1.md` blob with the text the fixture staged, including its trailing newline (compare with `words(5)`, or trim the `git show` output). Keep every other assertion unchanged.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The test fails only while its staged-blob assertion is wrong and passes once it compares the staged text exactly; the ceiling, record, index and staged-default assertions are unchanged, and no source file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` fails on the staged `p1.md` blob compared with trimmed text that drops its trailing newline.

<!-- bkit:task 7 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Carry documentation rows, allow planned fixtures and clarify verify wording

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Include matching Documentation Updates in group briefs
  - **READ:** `docs/architecture.md`: extend the existing context command.
  - **READ:** `docs/testing.md`: brief selection and omission regressions.
  - **UPDATE:** `planEntries` in `.bkit/core/engine/commands/workflow/context.ts`: include a `### Documentation Updates` subsection for rows matching open tasks or their referenced docs, using existing parsing, ordering and brief-budget behavior; omit missing or unmatched sections.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: exercise matching rows, empty sections and closed/other-group exclusion through existing brief fixtures.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** Every brief whose open tasks reference documented changes includes matching rows; missing/unmatched sections are omitted, closed/other-group-only rows are excluded, and all three TEST FIRST cases plus affected existing tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText includes matching Documentation Updates rows for the group's open tasks` fails on matching documentation work being absent from the brief.
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText omits missing or unmatched Documentation Updates` fails on an empty documentation subsection being emitted or a valid plan without the table being rejected.
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText excludes documentation belonging only to closed tasks or other groups` fails on unrelated documentation work entering the current group's brief.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Permit exact planned test fixtures in the tests step
  - **READ:** `docs/architecture.md`: existing engine/test fixture placement.
  - **READ:** `docs/security.md`: keep source/test ownership boundaries.
  - **READ:** `docs/testing.md`: planned tests, fixture ownership and existing-test locks.
  - **READ:** `.bkit/authoring.md`: applicable All Agent-Read Files, Prompts and Workflows, Output Formatting, Prompts Only and Before You Save sections before editing the prompt.
  - **READ:** `.bkit/instructions.md`: inspect the prompt's shared clauses with instructions:show before wording changes.
  - **UPDATE:** `sourceTouched` in `.bkit/core/engine/commands/workflow/steps.ts`: allow only exact `tests/fixtures/` files named on current-group open tasks' CREATE/UPDATE lines; preserve exit 15 for other fixture/source edits and existing locks.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: state this exact fixture allowance alongside planned tests, keeping all other tests-only restrictions.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align the tests-helper catalog entry with the source change.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: in the § Test-first `Write (Step 7, per group)` row, which says `steps finish --step=build-plan-tests` refuses adding a file a plan `CREATE` line names (exit 15), state that the exact `tests/fixtures/` files named on the current group's open tasks' `CREATE` / `UPDATE` lines are accepted. Keep exit 15 for every other file.
  - **UPDATE:** `.bkit/workflows.md`: regenerate the installed copy from `.bkit/core/.bkit/workflows.md` and refresh its `.bkit/version` hash.
  - **UPDATE:** `.bkit/instructions.md`: register changed wording through the prescribed preview/sync process.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lower reduced text totals through the prescribed lower command; retain ceilings and reasons otherwise, without raising them.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: test CREATE and UPDATE fixtures in the current open group and refusal of unlisted, closed-task, other-group and ordinary source edits using real temporary Git state.
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** Planned current-group CREATE/UPDATE fixture files are accepted and other source/fixture edits still exit 15; the TEST FIRST case and affected existing tests pass; prompt, catalog, both `workflows.md` copies, instruction registration, ceilings and generated host mirrors match this worktree's canonical sources, and the host copies keep `dev`'s model pins.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits` fails on an exact planned fixture being refused with exit 15.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Add the verify Threat-model wording and its shape assertion
  - **READ:** `docs/security.md`: trust boundaries and existing owner-only controls.
  - **READ:** `.agents/rules.md`: apply the existing Threat-model rule without changing guard behavior.
  - **READ:** `docs/testing.md`: prompt-shape assertions and authoring coverage.
  - **READ:** `.bkit/authoring.md`: applicable All Agent-Read Files, Prompts and Workflows, Output Formatting, Prompts Only and Before You Save sections before editing the prompt.
  - **READ:** `.bkit/instructions.md`: inspect applicable shared clauses with instructions:show.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: put adversarial-only spellings requiring intentional guard circumvention in Notes unless DONE WHEN or TEST FIRST explicitly names them; retain blocking checks for explicitly named requirements. Write no examples or probes.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert the wording's Notes rule and explicit-requirement limit only.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align the verifier catalog entry with the wording.
  - **UPDATE:** `.bkit/instructions.md`: register changed prompt wording through preview/sync; retain exact shared contracts.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lower reduced totals through the prescribed command without raising any ceiling.
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** The planned shape test, instructions.test.ts, instructions-coverage.test.ts, text ceiling check, bkit check and available graph check pass; canonical prompt/catalog/register changes have scoped generated mirrors and graph outputs, with token savings reported. This task contains wording and its shape assertion only, with no bypass investigation, demonstrations or guard changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking` fails on the prompt lacking the Notes rule or its DONE WHEN / TEST FIRST limit.

<!-- bkit:task 6 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Restore the prompt wording cut to fit the prompts ceiling
  - **READ:** `.bkit/authoring.md`: applicable All Agent-Read Files, Prompts and Workflows and Before You Save sections before editing the prompts.
  - **READ:** `.bkit/instructions.md`: inspect applicable shared clauses with instructions:show.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: restore, word for word as on `dev`, the Step 4 line "Each entry ends `— Fixable: true` or `— Fixable: false`." and the full Step 6 group-gate bullet ("…names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group."). Keep Task 6's added Notes line.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: restore, word for word as on `dev`, "; the rest of each block says what the test is for", "as the state says" and the Mandate sentence "A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts." Keep Task 5's `tests/fixtures/` allowance clause.
  - **UPDATE:** `.bkit/instructions.md`: register the restored wording through preview/sync, so it matches both prompts.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: set the `prompts` ceiling back to `dev`'s 86042 and keep its `reason`; never raise it, because only the owner raises a ceiling.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert the restored verify and tests prompt wording only.
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** `git diff dev...HEAD` on `.bkit/core/prompts/bkit-build-plan-verify.md` shows only Task 6's added Notes line, and on `.bkit/core/prompts/bkit-build-plan-tests.md` only Task 5's `tests/fixtures/` allowance clause; the `prompts` ceiling is 86042; the planned shape test, instructions.test.ts, instructions-coverage.test.ts and bkit check pass, with generated mirrors re-rendered. The text ceiling check may stay over 86042 until the owner runs `pnpm bkit:text:ceiling update`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6` fails on the verify prompt lacking "Each entry ends `— Fixable: true` or `— Fixable: false`." and the tests prompt lacking "the engine proves each test red before it starts".

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->
