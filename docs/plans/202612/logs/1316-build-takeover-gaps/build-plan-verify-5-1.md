Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 5`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **How the gaps were shown:** a scratch script ran the built `dist/cli.js` in throwaway repositories: `workflows start`, `workflows input`, Steps 1 to 4 with `steps done` / `steps finish`, then `workflows input` and `tests plan-check` again as a restart does. `status resume` named Step 4 (`build-plan-convert`) each time, so a run interrupted after a conversion does come back to this route. The Step 4 routing itself was read in `bkit-build.md`, not run by an agent.
- **Control:** a plan present before the build, with one condition lost in the conversion, is refused right after the conversion and again after the restart. The main path of Task 15 works.
- **Path 1, newer comment (gap):**
  - The restart printed `newerThanPlan: 1` and `converted: true`, and the check with `--input` exited 0. Step 4 then takes "exit 0 and `CONVERTED` is held" to sub-step 5. No route there reads `NEWER_COMMENTS`.
  - `origin/dev` has the same routes but holds `CONVERTED` only inside a session, so the restart goes to sub-step 2 with "exit 0 with `NEWER_COMMENTS` > 0".
  - The comment still arrives when the check refuses the plan, because the retry passes `NEWER_COMMENTS` on.
  - A repair can stay inside the approved Step 2 sentence or in `workflows.ts`: do not hold `CONVERTED` while `newerThanPlan` > 0, and keep the earlier plan section in the input. Sub-step 2 then runs, and its result is compared with that input.
- **Path 2, heading in the plan's own text (gap):**
  - With `## Design — exports` above `## Success Criteria`, the check refused the plan right after the conversion and accepted it after the restart. The rewritten input ended at `# Plan`, and it replaces the full file, so a later restart cannot recover the text.
  - A build input can hold nothing after the plan except an existing `build-grill-{RUN}.md`: `bkit-build.md:596` passes neither `--design` nor `--audit`, and the build workflow writes no grill file.
  - None of the stored plans has such a heading, so the case is rare. The same search finds the heading in 27 other files under `docs/plans`, and in none of the build inputs.
- **Third gap, found while tracing the no-plan path:** with no plan file at the start, the converted plan was refused right after the conversion. After the restart no `converted` key was printed, and the check passed. 74 of the 186 stored build inputs hold no plan section, so this is a common start. The planned test covers only a build that starts with a plan.
- **Task 16:** satisfied. An absolute path inside the checkout, a bats base name and a package-relative path print `continue`. A name that fits two tracked files, and an absolute path outside the checkout, print `fix`. A reported path equal to the planned path still counts when the file is untracked, as before this group.
- **Tests run here:** `workflow-shape.test.ts` 451 of 451, `workflows.test.ts` 213 of 213 and `gate-rerun.integration.test.ts` 7 of 7 passed.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. It has no `Taken over`, `Updated tests` or `Already landed` section.
- **Protected edits:** authorised. The `decision-answer` rows for `build-decision-1-12.md` Q1 (`bkit-build.md`, `fixTask: 15`) and Q2 (`loops.ts`, `fixTask: 16`) are `Fix now`, `by: manager`, titled with those files. They were read directly in `status.jsonl`, not through `bkit decisions answers`.
- **Word limit:** `scripts/gate/bkit-text-ceiling.json` raises `workflows` from 59103 to 59111 with a changed `reason` and `managerRaises` 8 for this issue. No gap. The ceiling check passes.
- **Code size:** 54 added lines in `workflows.ts` against "about 50" is no gap.
- **Copies:** the Claude, Cursor and OpenCode copies hold the new sentence and match their hashes in `.bkit/version`.
- **Not run:** the group gate, the full test suite, lint and type checks.

## Identified Gaps Log

Gaps: 3
TASK 15: `.bkit/core/workflows/bkit-build.md:599`, `:641` — an issue comment posted after the conversion no longer reaches the plan when the build restarts: `workflows input` prints `newerThanPlan: 1` and `converted: true`, the compared check exits 0, and `CONVERTED` held routes to sub-step 5 without the converter; on `dev` the same restart holds no `CONVERTED` and goes to sub-step 2, which writes the comment into the plan — Fixable: true
TASK 15: `.bkit/core/engine/commands/workflow/workflows.ts` `inputBeforeConvert` — a plan with its own `## Design — ` or `## Audit Report — ` heading loses everything from that heading on in the rewritten input, so a lost condition below it passes the compared check on a restart; no workflow writes a design or audit section into a build input, so the cut protects nothing — Fixable: true
TASK 15: `.bkit/core/engine/commands/workflow/workflows.ts` `inputBeforeConvert` — a plan that the conversion wrote from the issue alone is not compared after a restart: the earlier input holds no plan section, so the function returns null, `converted` is not printed, and the refused plan passes the check without `--input` — Fixable: true
