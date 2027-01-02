Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Decisions Taken Without You

- `936-landing-mode-resolved-once-in-worktree-setup`. Decided by step 4, goal: Engine over agents.
- `936-landingref-beside-featurebase`. Decided by step 6.
- `936-retired-publish-token-stops-before-the-lock`. Decided by step 4, goal: Same job, same steps.
- `936-local-mode-starts-from-local-dev`. Decided by step 4, goal: Quality code out.
- `936-publish-field-comes-from-the-saved-landing-mode`. Decided by step 4, goal: Engine over agents.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 2 | - |
| plan-worktree-setup | - | - | 2 | `docs/plans/202612/logs/936-landing-mode-local/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/936-landing-mode-local/related-deferrals.md`, `docs/plans/202612/logs/936-landing-mode-local/related-failures.md`, `docs/plans/202612/logs/936-landing-mode-local/related-knowledge.md`, `docs/plans/202612/logs/936-landing-mode-local/related-decisions.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-related-issues.md` |
| plan-review | CONCERNS | 12 | 1 | `docs/plans/202612/logs/936-landing-mode-local/plan-review-1.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-review-2.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/936-landing-mode-local/plan-v2-reviewed.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/936-landing-mode-local/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/936-landing-mode-local/related-deferrals.md`, `docs/plans/202612/logs/936-landing-mode-local/related-failures.md`, `docs/plans/202612/logs/936-landing-mode-local/related-knowledge.md`, `docs/plans/202612/logs/936-landing-mode-local/related-decisions.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-related-issues.md` |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/936-landing-mode-local/plan-input-1.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/936-landing-mode-local/plan-review-1.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-review-2.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/936-landing-mode-local/plan-v2-reviewed.md`, `docs/plans/202612/logs/936-landing-mode-local/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

**End state in three sentences, for the owner's decision:**

1. One setting, `landing`, says for all five workflows whether work goes to GitHub (`"pr"`) or stays on your machine (`"local"`), and an upgrade turns the old `build.publish` setting into it.
2. A local design, plan or build starts from your local `dev`, says in one line how far that is from GitHub's `dev`, and keeps its result on its own branch without pushing it, while a local debug or ship stops at its start for now, because putting results onto local `dev` comes with #937 and #938.
3. A run that goes to GitHub works as it does today, except that it stops when your local `dev` holds a newer version of its design than GitHub has.

The text below describes the end state of all three plans, #936, #937 and #938. This plan alone delivers the setting, the start from local `dev` and the hold on the branch.

**From the design, word for word:** The owner sets `workflows.landing` to `"local"` (in `package.json` under `bkit`, or in `.bkit/settings.json` if #1133 lands first), or puts `landing=local` in the prompt, and runs design, plan, build, debug and ship for a few issues in a row. Each run works in its own worktree, starts from the owner's local `dev` so it sees what landed earlier, and brings its result onto local `dev` as one commit; a build stays held on its branch until ship lands it. Nothing reaches GitHub until the owner pushes `dev` once for the batch, and that one push gets one pre-push hook run and one `dev` CI run.

### Success Criteria

The first two are criteria 2 and 3 of the design, word for word. The third is the issue's `Deliverable`, word for word. The last is the expected result of `friction-2`. Criteria 1, 4 and 5 of the design belong to #937, #938 and #939.

1. A local run for feature B starts from local `dev` and contains feature A's code, docs and ledger rows from A's earlier local ship, both when local `dev` is only ahead of `origin/dev` and when the two have split (one warning with the ahead and behind counts in the split case).
2. Without the setting or token, every workflow behaves exactly as today; cloud and Actions runs always use `"pr"`, whatever the setting or token says.
3. Every workflow (design, plan, build, debug, ship) resolves a landing mode once and freezes it for the run. The mode comes from a `landing=pr|local` token in the session prompt, else the one `bkit.workflows.landing` setting, else `"pr"`. Cloud and Actions runs always use `"pr"`. Install and upgrade convert the old `build.publish` setting and remove it. In local mode, every workflow cuts its branch from local `dev`, prints one line with how far local `dev` is ahead of or behind `origin/dev`, skips the unpushed-`dev` refusals, and drops the "publish `dev` first" narration. `/bkit-auto` passes a given token through to the workflow it delegates to. Published mode (`"pr"`), and a repo that sets nothing, behave exactly as today, with one exception: a run stops at its worktree setup when local `dev` holds a version of the feature's own design that `origin/dev` lacks. The message names the file and says to push `dev` or use `landing=local`.
4. `friction-2`: refuse when the feature's own design differs on local dev.

**What this plan leaves to #938:**

- **Criterion 1:** a local ship does not exist yet, so the tests put feature A's commits onto local `dev` by hand.
- **Criterion 3:** debug and ship resolve and save the mode, but in this plan only `"pr"` lets them run. Their start in local mode, with the skipped refusals, comes with #938. Until then both stop at their start in local mode (Q4).

### Process Sketch

- **WHEN** a design, plan or build starts with `landing=local` **→ THEN** its branch starts from local `dev`, one line gives the ahead and behind counts, and the mode is saved for the whole run.
- **WHEN** a run starts with no token and no setting **→ THEN** it behaves as today.
- **WHEN** a repo with `build.publish.local: false` upgrades **→ THEN** it holds `landing: "local"`, and `build.publish` is gone.
- **IF** the prompt still says `publish=false`, or a debug or ship would run in local mode **→ THEN** the run stops before it writes anything, and names the `landing=` token to use.
- **IF** a `landing=pr` run would start from `origin/dev` while local `dev` holds a newer version of its design **→ THEN** it stops and names the file.
- **IF** a cloud run gets `landing=local` **→ THEN** it warns and uses `"pr"`.
- **IF** a local design, plan or build fails, pauses or reaches a close that would push **→ THEN** no branch on GitHub changes.

### Concrete Example

**Setup:** The owner works in a repo with no `landing` setting. Local `dev` is 2 commits ahead of `origin/dev` and 1 behind. One of the 2 commits revises the design of feature 42.

**Steps:**

1. The owner runs `/bkit-plan #42` → the run stops at Step 2. The message names `docs/plans/202612/42-export-design.md` and the two ways out.
2. The owner runs `/bkit-plan #42 landing=local` → the branch `feat/42-export` starts from local `dev`. The run shows `Local dev: 2 ahead / 1 behind origin/dev — this run starts from local dev.`
3. The run is interrupted, and the owner sets `landing` to `"pr"` and starts it again without a token → the run keeps `local`, and one warning names both values.

**Outcome:** The plan is written from the revised design, and `origin/dev` and `feat/42-export` on GitHub are unchanged.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Mixed modes: a branch built or designed locally and then run with `landing=pr` | today's refusal of a branch carrying unpushed `dev` work applies, and its message names both ways out (push `dev`, or re-run with `landing=local`) (D-AS4). **In this plan:** the message for design and plan names both. The message for ship names only the push of `dev`, because a local ship does not start before #938 and the hint would send the owner in a circle. |
| A prompt still carries the retired `publish=true` or `publish=false` token | the run stops at Step 1 before any write and names the `landing=` token to use, so an old `publish=false` prompt never pushes. |
| `workflows.landing` holds any other value | it resolves `"pr"`, and `bkit check` reports `bkit-landing-invalid`. |
| Held feature branches | build holds, debug fixes the held branch and pushes nothing, only ship lands it. **In this plan:** build holds. The debug and ship half belongs to #938. |
| A debug or ship would run in local mode, through the token or the setting | It stops at the lock in Step 1. No lock, label, comment or status row is written, and the message says to start it again with `landing=pr`. |
| A debug or ship runs on a cloud or CI machine in a repo set to `"local"` | The mode is `"pr"` there, so the run starts as today. |
| The setting changes to `"local"` while a debug or ship is open, and the run is started again | It stops at the lock. With `landing=pr` it goes on, and its saved mode is still `"pr"`. |
| The setting changes while a design, plan or build is open | The saved mode and its source win, and one warning names both values. |
| A run that started before the upgrade is resumed | It has no saved mode, so the prompt and the setting decide. |
| A prompt holds two `landing=` tokens | The first one wins, as with `publish=` today. |
| A prompt only quotes a token, for example inside backticks | The token counts, as with `publish=` today. A quoted `publish=false` stops the run before any write, and a quoted `landing=local` sets the mode. Quoted tokens are not ignored, because a manager's brief writes the real token in backticks too, and a `landing=local` that is ignored would push. |
| `/bkit-auto` gets a prompt with the retired `publish=` token | It passes the token on, so the workflow it starts stops at the lock instead of publishing. |
| A run fails before its mode is saved | A build pushes nothing, as today. A design or plan pushes nothing when its branch carries unpushed `dev` commits. A debug or ship pushes its record as today, because only a run in `"pr"` mode gets past the lock. |
| Local `dev` is level with `origin/dev` | The line says so, and the branch starts from the same commit in both modes. |
| The clone has no local `dev` branch and the mode is `local` | Setup stops with exit 7 and says that local mode needs a local `dev`. |
| Local `dev` holds a newer design only as an uncommitted edit | The run does not see it. The check reads commits. |
| The old setting is damaged, for example `publish: "no"` | It counts as any other value: `landing` becomes `"pr"`, and `build.publish` is removed. |
| A managed run is under way when this change lands | See **Runs under way** below. |

**Runs under way:** The workers use the engine of the main checkout, so a landed change reaches them at once, while the workflow text in their chat stays old.

- The landing waits until no build is active. `manage` § Review and land already requires that for a change to a contract that running builds use.
- A worker that starts or resumes later with `publish=false` stops at Step 1. Nothing is written, and the message tells the manager to start it again with `landing=local`.
- The manager's own copy of its prompt (`{RUN_DIR}/prompt.md`) also still says `publish=false`. The manager reads the new version of `manage` after the landing and before its next brief.

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Should a local run be stopped from pushing already now?** Today, the start of a design or plan refuses a branch that carries your unpushed `dev` commits. Local mode drops that refusal, as you decided. But the end of a design or plan still pushes to GitHub until #937 is built, and a failed design or plan pushes its branch. So for the time between this change and #937, a local design or plan could publish commits you had not pushed yet. → the owner decides
  - A) The commands themselves refuse to push for a local run — one small check in two places. A local design or plan that nobody stops before its end then ends as failed, with its work kept on its branch.
  - B) Rely on this repo staying on `"pr"` and on the manager's brief, which stops design and plan workers before their end — less code, but one forgotten line publishes your unpushed work.
  - Recommended: A) — `Decision order` step 2: B loosens a protection that exists today. It also serves the goal `Checks over instructions`.
  - Default if unanswered: the plan assumes A (Task 9).
  - In the code: `branches land` and the code that saves a failed or paused run, both reading the saved mode of the workflow's newest run. Both run after the run is recorded as done or failed.
- **Q2 — Which designs count as "the feature's own design"?** `[check this first]` You decided that a run stops when local `dev` holds a newer version of its own design. A feature can have a design file with its own name, or it can be planned from the design of a larger parent feature that its issue links to. This issue is of the second kind: its design is the one of #924. The recorded problem (`friction-2`) is a plan that was written from an old design, and that happens in both cases. → the owner confirms
  - A) Both count: the design with the feature's own name, and the parent design its issue links to — a change to a shared parent design stops every feature planned from it until you push or use `landing=local`.
  - B) Only the design with the feature's own name — fewer stops, but a run planned from a parent design still works from the old text.
  - Recommended: A) — `Decision order` step 4, goal `Quality code out`: B leaves the recorded problem open for every feature that has a parent design.
  - Default if unanswered: the plan stops at Gate 1 until you answer. Your recorded words are "the feature's own design", and A goes further than that.
  - With B, these lines go: in Task 7 the flag `--description-file`, the parent design in `newerLocalDesign`, the `READ` line and the test `published mode stops on a newer parent design that the description names`; in Task 10 the flag `--description-file`; and the parent half of one matrix row. The third test of Task 7 then uses the feature's own design.
- **Q3 — Should a test fail each time new engine code names `origin/dev`?** The issue asks for such a test, so that nobody forgets the local mode later. Twelve engine files name `origin/dev` today, and most of them have to, because they check what a push would publish. The test would need a list of allowed files, and it could not see a new mistake inside those files. → the owner decides
  - A) Leave the test out — the tests in Tasks 6 to 9 use real branches in both modes and fail when a start or a push goes wrong. They cover the places that exist today, so a mistake in a place that is added later stays unseen.
  - B) Add the test with a list of allowed files — it catches a new file, and each correct new use needs an edit to the list.
  - Recommended: A) — `Decision order` step 6: fewer parts to maintain, and the tests of the behaviour also see a mistake inside a file that the list would allow.
  - Default if unanswered: the plan assumes A (deferral row `936-oos-origin-dev-literal-audit`).
- **Q4 — May a local debug or ship wait for #938?** `[check this first]` The issue says that every workflow follows the mode. But landing on local `dev` is not built yet. A local debug or ship that starts anyway would push its branch and open a pull request, and ship would merge it on GitHub. That is the opposite of what you ask for with `local`. Stopping both moves a part of this issue's Deliverable to #938, which is a change of scope. → the owner decides
  - A) Stop both at the start until #938 is built — one check in one place. The run writes nothing and says to start again with `landing=pr`. A local debug or ship comes one plan later.
  - B) Let both start, and block every place where they push — about twenty places in two workflows and six commands, which #938 changes again. Such a run could do its work but not finish it, and one forgotten place publishes your work.
  - Recommended: A) — `Decision order` step 6: one early stop is more reliable and leaves less to maintain than twenty checks, and B could not finish such a run either.
  - Default if unanswered: the plan assumes A (Task 3).
  - In the code: `locks acquire`, whose `stop` route writes nothing. A refusal in `worktrees setup` would lead to the Failure Path, which pushes the run's record. `manage` § Workarounds already forbids `/bkit-debug` under `Landing: local`.
- **Q5 — May one small helper function move to another file?** An earlier plan recorded where this function lives, so that two files do not import each other in a circle. The function finds the folder in which a branch is checked out. This plan needs the import between the same two files in the other direction, so either the function moves, or the new count does. With both options there is still no circle. → the owner confirms, because a recorded decision changes in part
  - A) Move the function to the shared helper file — the count and its line stay in the module that #849 built. Only the function's place in the recorded decision changes.
  - B) Leave the function where it is, and put the count and the line into another small file that both can import — the recorded decision stays whole, but #849's module then gets its own count from outside.
  - Recommended: A) — `Decision order` step 7: the brief for this plan asks to extend #849's module, and it is newer than the recorded row. A also keeps that row's reason, which is no circle.
  - Default if unanswered: the plan assumes A (Task 5).
  - In the code: `branchTree` moves from `worktrees.ts` to `commands/lib.ts`, and `local-dev.ts` no longer imports `worktrees.ts`. The active row is `849-local-dev-module-avoids-cycle`, and the answer is recorded under the same key. B puts `countDev` and `startLine` into `feature-base.ts`.
- **Assumption:** `[check this first]` The stop on a newer design covers the runs that cut or rebase a branch: design, plan and build. Ship and debug take a finished branch as it is and read no design from `dev`. A build that starts from local `dev`, as it does today while local `dev` is only ahead, already holds the newer design and does not stop. → If you want ship and debug to stop too, Task 7 gets two more cases.
- **Assumption:** #1375 lands first. Its `workflows fail` and `workflows pause` then replace `workflows handover --push`, and `saveRunRecord` holds the push. → If it lands later, Task 9 makes the same change in `handoverVerb`, and #1375 carries it over.
- **Assumption:** #1133 lands later, so the setting lives in `package.json`. → If it lands first, the conversion writes `.bkit/settings.json`, and `readBkitConfig` still hides the place from every reader.
- **Assumption:** #1004 lands later. Its plan resolves `publish` in one start command. → If it lands first, the calls of Task 10 move into that command. If it lands later, its plan has to take `landing` in place of `publish`.
- **Assumption:** The `package.json` entry under `Sensitive-file changes` is approved before the build starts. → Without that yes, Group 1 cannot finish: `bkit steps finish` refuses the converted settings with exit 13, and the build has no route for that stop (#1414).
- **Assumption:** Landing this change waits until no build is active. → If it does not, a running build stops at its summary, because the `--publish` flag it was told to use is gone.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #936
```

Or, to address the reasons first: `/bkit-plan #936`
