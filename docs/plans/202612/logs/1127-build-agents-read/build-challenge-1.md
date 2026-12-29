Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An installer that lists a group's skills as indented sub-bullets, bare slugs (`vitest`) or folder paths (`.agents/skills/vitest/`) writes a parseable `- Group 1:` line, so `context brief` tells that group's writers `None.` under Skills to read and prints no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1762` · **Goal:** in · **Confidence:** proven · **Evidence:** `context.ts:1762` warns only when `groupSkills.size === 0`, and `parseGroupSkills` (`context.ts:1204-1220`) maps a matched group line whose tokens all fail the path check to `[]`; a node check of `dist/commands/workflow/context.js` `parseGroupSkills` against a temp repo holding `.agents/skills/vitest/SKILL.md` returned `[[1,[]],[2,[]]]` for ``- Group 1:`` followed by ``  - `.agents/skills/vitest/SKILL.md` ``, `[[1,[]],[2,[]]]` for ``- Group 1: `vitest`, `bats-testing-patterns` ``, `[[1,[]]]` for ``- Group 1: `.agents/skills/vitest/` ``, and `[[2,[]]]` (group 1 gone) for ``- **Group 1:** `.agents/skills/vitest/SKILL.md` `` beside `- Group 2: None`; each case has `size > 0`, so no warning fires; the installer's own `## Already Installed` uses slug bullets (`docs/plans/202612/logs/1127-build-agents-read/build-install-skills.md:9-15`), and the prompt shows only a one-path example (`.bkit/core/prompts/bkit-build-install-skills.md:79`); `summary.ts:1273-1282` applies the same filter, so `build-summary.md` records `given None.` and the miss never surfaces
  - **DONE WHEN:** `context brief` prints a stderr warning naming `build-install-skills.md` and the group number whenever a group's mapping is not `None` but yields no valid `SKILL.md` path (empty remainder, slugs, folder paths), and whenever an entry under `## Skills by Group` names a group in a shape `SKILL_GROUP_LINE` does not match (for example bold `**Group 1:**`); valid paths and the existing `None.` handling are unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `warns when a group line maps entries that are not valid skill paths` fails on an empty stderr and `skills` = `[]` for ``- Group 2: `vitest` `` beside `- Group 1: None.`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A Holistic fix round now receives every brief of every group, including superseded ones such as `build-brief-2-1.md` that still state Task 7's overruled contract, while its prompt no longer says a gap's task block comes from the plan, so a Holistic fix of a revised task can follow the old contract; the round also reads about 300 KB more on every attempt
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:1065` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/workflows/bkit-build.md:1065` now supplies glob `build-brief-*.md`, which matches all 21 briefs of this run (`build-brief-1-1.md` … `build-brief-tests-6-1.md`, 304,229 bytes by `wc -c`, beside the 117,408-byte plan and 152,784-byte `status.jsonl`); `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:87` makes the agent read every supplied input and "work from what it says"; the Holistic branch at `:93` changed from "Read the plan's task block of each task a gap names" to "read the verify report, logs, gaps’ task blocks", dropping the plan as the source; `docs/plans/202612/logs/1127-build-agents-read/build-brief-2-1.md:68-69` still states the superseded Task 7 ("Preserve valid historical and linked skill paths … Apply the planned name grammar across historical installs") while the plan's Task 7 now says "Read only the current install shape" (`docs/plans/202612/1127-build-agents-read-plan.md:568-569`), and `docs/failures.jsonl` row `build-revised-task-done-line-and-stale-brief-not-flagged` records that nothing marks such briefs stale; the `:91` skill line also names `build-brief-{group}-{n}.md` without saying which `n`
  - **DONE WHEN:** The owner decides, because both `.bkit/core/workflows/bkit-build.md` and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` are sensitive files and the glob is the owner's Q148 B choice, whether the Holistic fix agent (a) keeps the glob while its prompt again names the plan as the only source of a gap's task block and names the gap group's highest-`n` code brief as its skill source, or (b) receives only the gap groups' latest briefs or an engine-printed list of validated skill paths; after that choice no supplied brief can override a plan task block, and the source, the five host renders and the `#### bkit-build` local entry carry the same text
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic remediation takes each gap's task block from the plan` fails on the Holistic branch of `bkit-build-plan-gaps-remediate.md` reading "gaps’ task blocks" without naming the plan while Step 10's `Read:` line supplies every `build-brief-*.md`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A second `/bkit-build` run of a feature re-runs Step 6, whose installer finds the first run's skills already on disk and rewrites `build-install-skills.md` with them under `## Already Installed` and `## Newly Installed` = `None`, so every later feature that re-installs one of those skills gets `don't promote` at ship Step 7
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:54` · **Goal:** in · **Confidence:** likely · **Evidence:** `priorBuildInstalls` (`skills.ts:54-63`) reads only the `## Newly Installed` section of the file as it stands on `dev`; Step 6 has no run guard and always passes `Create: build-install-skills.md` (`.bkit/core/workflows/bkit-build.md` Step 6, `steps finish … --attempt=1`); the installer lists existing folders and installs only gaps (`.bkit/core/prompts/bkit-build-install-skills.md:45-53`), so a re-run reports nothing new; this already happened in `docs/plans/202610/logs/724-machine-wide-test/build-install-skills.md:22-33`, a three-run build (`build-input-1.md` … `build-input-3.md`) whose final log lists the unlisted `bash-defensive-patterns`, `perl-patterns` and `typescript-pro` under `## Already Installed` beside "## Newly Installed … None. … this reassessment ran no registry searches, additions or reinstalls"; 25 of the 131 feature log folders with `build-input-1.md` also have `build-input-2.md`; the plan's Success Criteria require "A skill that an earlier build already installed is recommended for keeping"
  - **DONE WHEN:** `steps finish --step=build-install-skills` keeps, in the committed `build-install-skills.md`, every pinned `## Newly Installed` bullet that the file's committed version already held, so a later Step 6 run of the same feature never drops an earlier run's install record and `skills recommend` in another feature still lists that FID under `priorBuilds`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed` fails on `steps finish --step=build-install-skills` committing a rewrite whose `## Newly Installed` is `None` after the committed version listed ``- `.agents/skills/keep-me/` — `owner/repo@keep-me` ``

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `skills prune --artifact` still uninstalls every unlisted skill before it reads and writes the report, so a report read or write error throws after the removals and emits no `removed` / `failed` JSON for Step 7 to route on
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/skills.ts:301` · **Goal:** in · **Confidence:** likely · **Evidence:** the uninstall loop at `skills.ts:278-301` runs `npx skills remove` for each candidate, and only afterwards `skills.ts:302-320` calls `reportRows` (`readFileSync`, `skills.ts:107-110`) and `writeReport` (`mkdirSync` + `writeFileSync`, `skills.ts:135-137`) with no catch, so an artifact path that is a directory or not writable throws after the irreversible removals and `ctx.emit` at `skills.ts:321` never runs; LOW because Step 7 always passes the fixed path `docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md` · **Prior:** C1-6
  - **DONE WHEN:** `skills prune --artifact` reads the existing report before the first uninstall, and a report write failure is logged as a warning while the `{ removed, kept, failed, skipped }` JSON is still emitted and the exit stays 0
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `emits prune JSON and warns when the artifact report cannot be written` fails on `skills prune --artifact` throwing after removing `a-good` when `--artifact` names a directory

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** The build summary still lists a mapped `SKILL.md` that does not exist as given, though `context brief` dropped it from the brief, so the given-vs-read record shows a skill the writers were never told to read
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:1279` · **Goal:** in · **Confidence:** likely · **Evidence:** `summary.ts:1276-1281` adds every token that matches the path pattern to `given` with no existence check, while `parseGroupSkills` keeps a path only when `fs.existsSync` and `isFile()` hold (`context.ts:1213-1215`); a failed `npx skills add` that the installer still maps (Step 7 of `.bkit/core/prompts/bkit-build-install-skills.md` checks the folder but nothing stops the mapping) yields a brief with `None.` and a summary row naming the path as given; LOW because the record is advisory and no gate reads it · **Prior:** C1-7
  - **DONE WHEN:** `buildSummary` lists as given only the mapped paths that `input.read` finds as files, matching what `context brief` put in the briefs
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `lists only existing mapped SKILL.md paths as given` fails on `## Skills` showing `.agents/skills/missing/SKILL.md` as given when `read` returns null for it

<!-- bkit:task 5 end -->

