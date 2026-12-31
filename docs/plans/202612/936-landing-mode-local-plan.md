<!-- bkit:anchor
baseSha: 9a5d38fda0c6bc17a8b87ab65b13cef24a921b6b
baseRef: origin/dev
bkitVersion: 6.4.0
bkitLatest: 6.4.0
-->

Verdict: PASS
<!-- verdict:end -->

# Landing Mode and Local Start Base Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

**Parent design:** [924-every-workflow-land-design.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202611/924-every-workflow-land-design.md)
**Workstreams:** WS-1, WS-2, WS-3
**Needed from other workstreams:** none. #849, the outside prerequisite of WS-2, has landed on local `dev` and is merged into this branch, which holds `dev` up to `9a5d38fda`.
**Audit findings:** `friction-2` from `docs/audits/202612/friction.md`

Only `/bkit-build` can hold its work back from GitHub today, through `bkit.workflows.build.publish`. Design and plan always start from `origin/dev`, so they do not see what landed on local `dev`. In three recorded runs, a plan was written from an old design because the owner's revision was committed on local `dev` and not pushed (`friction-2`).

This plan gives all five workflows one setting, `landing`, and makes a local design, plan or build start from local `dev`. It does not yet land anything on local `dev`: #937 and #938 do that, and all three reach consumers in one release. Until #938 lands, a local `/bkit-debug` or `/bkit-ship` stops at its start and writes nothing (Q4).

**What the check of the November design against today's code changed:**

<!-- prettier-ignore -->
| Design or issue item | Today's code | This plan |
| --- | --- | --- |
| `landingRef` replaces one of `featureBase` and `cleanBase` (comment of 16 November) | `cleanBase` is gone from the engine. Only tests that check its absence name it. `featureBase` in `feature-base.ts` measures where a branch's own diff starts. | `landingRef` joins `featureBase`. That makes two names with two meanings, and nothing is replaced. |
| A new ahead and behind count | `local-dev.ts` (#849) already counts inside `bringLevel`. | Take that count out as a function of the same module, and use it twice. |
| Resolve the mode in Step 1 of each workflow | `worktrees setup` already runs in all five workflows and detects the runtime. | The setup command resolves the mode. No workflow gets a new command. |
| Stop at Step 1 on a `publish=` token | `locks acquire` prints `route: stop` with a `message`, and all five workflows follow it before any write. | Reuse that route. |
| `landingRef` at the clean-up proof and at `steps gate --ref=` | Both prove a landing. No local landing exists before #937. | Left to #937 and #938, see `Out of Scope`. |
| `outcome.publish` widens to all workflows | Build passes `--publish` by hand to two commands. | Both commands read the saved mode, and the flag goes. |
| `bkit repo info` prints `landing` | No workflow, prompt or script reads `buildPublishRemote` or `buildPublishLocal`. | Remove both outputs and add none, see `Out of Scope`. |
| Local mode skips `assertShipEligible` (WS-2) | Only ship calls it: twice in its setup, and in `branches sync --reconcile-feature`. | Left to #938, because a local ship stops before its setup (Q4). |
| A test that fails on each new `origin/dev` text | Fifteen engine files name `origin/dev` in their code, and most of them must (`960-publish-guard-scans-origin-dev`). Counted: the non-test `.ts` files under `.bkit/core/engine` that hold the text outside comment lines, all of them under `commands/`. With comments it is 21 files. | Left out, see Q3. |
| Not in the design: three more readers of the start point | `tests base`, `branches anchor-read --against-dev-base` and `branches sync --merge-docs` choose `origin/dev` when the two copies of `dev` have split. | They follow the run's mode (Task 8). Without that, a local run would merge or compare against the wrong `dev`. |
| Not in the design: a local run could still push | Setup's refusals are what keeps unpushed `dev` work out of a design or plan close today. Debug and ship push in more than twenty places. | `branches land` and the code that saves a failed or paused run push nothing for a local run (Task 9, Q1). A build's other pushes stay guarded by the workflow text, as today. A local debug or ship does not start (Task 3, Q4). |
| Mixed modes: "today's refusal" of a branch that carries unpushed `dev` work applies to a build and a debug too | `worktrees setup` refuses for design and plan only. The resume rebase of a published build gives the commits new SHAs, which ship's check does not recognise. A published debug would push the commits, and its saved `"pr"` would then also end the refusal of a build. | A published build and a published debug refuse too, when the branch's last saved mode is `"local"` (Task 6). |

**Related Issues:**

- #924 — Feature: Let every workflow land on local dev without pushing (OPEN) — https://github.com/cbartens/bkit/issues/924
- #849 — Keep local dev synchronized after workflow close (CLOSED) — https://github.com/cbartens/bkit/issues/849
- #937 — Local landing target with design / plan local close (OPEN) — https://github.com/cbartens/bkit/issues/937
- #938 — Ship and debug in local mode (OPEN) — https://github.com/cbartens/bkit/issues/938
- #939 — Batch push support (OPEN) — https://github.com/cbartens/bkit/issues/939
- #1389 — Cloud: one debug run covers every feature in a red dev batch (OPEN) — https://github.com/cbartens/bkit/issues/1389
- #288 — Remove Step 1 local dev sync gate from phase workflows (CLOSED) — https://github.com/cbartens/bkit/issues/288
- #715 — Feature: Retire lite workflows; add build publish true/false (CLOSED) — https://github.com/cbartens/bkit/issues/715
- #843 — Friction triage (OPEN) — https://github.com/cbartens/bkit/issues/843
- #960 — Build diffs count unpushed local dev commits as the feature's (CLOSED) — https://github.com/cbartens/bkit/issues/960
- #962 — Build: a doc-only fix round re-tests the whole group or feature (CLOSED) — https://github.com/cbartens/bkit/issues/962
- #965 — Build fix loop: one engine-decided rule for resume, skip and re-test (CLOSED) — https://github.com/cbartens/bkit/issues/965
- #1133 — Extract bkit package.json config into .bkit/settings.json (OPEN) — https://github.com/cbartens/bkit/issues/1133
- #1139 — Define project board lanes and close issues as Done on bkit:merged (OPEN) — https://github.com/cbartens/bkit/issues/1139
- #1073 — Prepare and install /bkit-manage across all five hosts (OPEN) — https://github.com/cbartens/bkit/issues/1073
- #1004 — Workflows: one start command for Step 1 of every workflow (OPEN) — https://github.com/cbartens/bkit/issues/1004
- #1009 — Plan runs without its design when local dev is behind origin/dev (OPEN) — https://github.com/cbartens/bkit/issues/1009
- #1377 — Make bkit workflows close do the whole successful ending (OPEN) — https://github.com/cbartens/bkit/issues/1377
- #1414 — Plan check accepts tasks the build cannot finish (OPEN) — https://github.com/cbartens/bkit/issues/1414

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

**End state in three sentences, for the owner's decision:**

1. One setting, `landing`, says for all five workflows whether work goes to GitHub (`"pr"`) or stays on your machine (`"local"`), and an upgrade turns the old `build.publish` setting into it.
2. A local design, plan or build starts from your local `dev`, says in one line how far that is from GitHub's `dev`, and keeps its result on its own branch without pushing it, while a local debug or ship stops at its start for now, because putting results onto local `dev` comes with #937 and #938.
3. A run that goes to GitHub works as it does today, except that it stops when your local `dev` holds a newer version of its design than GitHub has, and that a build or a debug also stops when an earlier local run left `dev` commits on its branch that you have not pushed yet.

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

**One stop beyond criterion 3:** the criterion names one exception for published mode. The design's edge case `Mixed modes` needs a second one, for a published build or debug on a branch that a local run left (Task 6). A repo that never uses local mode never meets it.

### Process Sketch

- **WHEN** a design, plan or build starts with `landing=local` **→ THEN** its branch starts from local `dev`, one line gives the ahead and behind counts, and the mode is saved for the whole run.
- **WHEN** a run starts with no token and no setting **→ THEN** it behaves as today.
- **WHEN** a repo with `build.publish.local: false` upgrades **→ THEN** it holds `landing: "local"`, and `build.publish` is gone.
- **IF** the prompt still says `publish=false`, or a debug or ship would run in local mode **→ THEN** the run stops before it writes anything, and names the `landing=` token to use.
- **IF** a `landing=pr` run would start from `origin/dev` while local `dev` holds a newer version of its design, or a `landing=pr` build or debug finds unpushed `dev` commits on a branch that a local run left **→ THEN** it stops, and names the design file or the commits and both ways out. A debug names only the push of `dev`.
- **IF** a cloud run gets `landing=local` **→ THEN** it warns and uses `"pr"`, and a resume on the owner's computer follows the token or the setting again.
- **IF** a local design, plan or build fails, pauses or reaches a close that would push **→ THEN** no branch on GitHub changes. Only a local design or plan that fails in its setup, before its mode is saved, can still put its branch there, but never with unpushed `dev` commits.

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
| Mixed modes: a branch built or designed locally and then run with `landing=pr` | today's refusal of a branch carrying unpushed `dev` work applies, and its message names both ways out (push `dev`, or re-run with `landing=local`) (D-AS4). **In this plan:** today's refusal covers design and plan, and its message now names both. The refusal for a build and a debug is new: a published build or debug stops at its setup when the branch's last saved mode is `"local"`, whichever workflow saved it, and the branch still carries unpushed `dev` commits. The message for a build names both ways out too. The message for a debug names only the push of `dev`, because a local debug does not start before #938. A debug that works on `dev` itself is never refused by this rule. A branch without a saved local mode sees no change. Once #937 lands, the rule also stops a published build that is cut from a local `dev` holding a locally landed design, until `dev` is pushed. The message for ship names only the push of `dev`, because a local ship does not start before #938 and the hint would send the owner in a circle. |
| A prompt still carries the retired `publish=true` or `publish=false` token | the run stops at Step 1 before any write and names the `landing=` token to use, so an old `publish=false` prompt never pushes. |
| `workflows.landing` holds any other value | it resolves `"pr"`, and `bkit check` reports `bkit-landing-invalid`. |
| Held feature branches | build holds, debug fixes the held branch and pushes nothing, only ship lands it. **In this plan:** build holds. The debug and ship half belongs to #938. |
| A debug or ship would run in local mode, through the token or the setting | It stops at the lock in Step 1. No lock, label, comment or status row is written. The message says to start it again with `landing=pr`, and to push `dev` first when the branch carries unpushed `dev` commits. |
| A debug or ship runs on a cloud or CI machine in a repo set to `"local"` | The mode is `"pr"` there, so the run starts as today. |
| The setting changes to `"local"` while a debug or ship is open, and the run is started again | It stops at the lock. With `landing=pr` it goes on, and its saved mode is still `"pr"`. |
| The setting changes while a design, plan or build is open | The saved mode and its source win, and one warning names both values. The next two rows are the only exceptions. |
| A build ran on a cloud machine with `landing=local` and is finished on the owner's computer | The cloud run saved `"pr"` with the source `coerced`. That saved mode does not count on a local run, so the token decides, then the setting. With `landing=local`, the resume saves `"local"`, and the work is held from then on. What the cloud run already pushed stays on GitHub. |
| A run that saved `"local"` is started again on a cloud or CI machine | It gets `"pr"` with a warning. |
| A run that started before the upgrade is resumed | It has no saved mode, so the prompt and the setting decide. |
| A prompt holds two `landing=` tokens | The first one wins, as with `publish=` today. |
| A prompt only quotes a token, for example inside backticks | The token counts, as with `publish=` today. A quoted `publish=false` stops the run before any write, and a quoted `landing=local` sets the mode. Quoted tokens are not ignored, because a manager's brief writes the real token in backticks too, and a `landing=local` that is ignored would push. |
| `/bkit-auto` gets a prompt with the retired `publish=` token | It passes the token on, so the workflow it starts stops at the lock instead of publishing. |
| A run fails before its mode is saved | A build pushes nothing, as today, because its Failure Path does not push while the mode is `local` or not held yet. A design or plan pushes nothing when its branch carries unpushed `dev` commits, whatever mode an earlier run saved. It also pushes nothing when no mode is saved and the clone has no `origin/dev` to compare with. When the workflow's earlier run on the branch saved `"local"`, the run pushes nothing. A debug or ship pushes its record as today, because only a run in `"pr"` mode gets past the lock. A setup that refuses prints no `worktreePath`, so the Failure Path skips the handover and pushes nothing. A run that fails once its mode is saved, also after its own close, keeps that mode: a local run pushes nothing, and a published run pushes its record. **Two limits:** A local design or plan that fails in its setup can still put its branch on GitHub, without unpushed `dev` commits. A local build that fails in its setup leaves no saved `"local"`, so a second try with `landing=pr` is not refused, although the branch may carry unpushed `dev` commits. |
| Local `dev` is level with `origin/dev` | The line says so, and the branch starts from the same commit in both modes. |
| The clone has no local `dev` branch and the mode is `local` | Setup stops with exit 7 and says that local mode needs a local `dev`. |
| Local `dev` holds a newer design only as an uncommitted edit | The run does not see it. The check reads commits. |
| The old setting is damaged, for example `publish: "no"` | It counts as any other value: `landing` becomes `"pr"`, and `build.publish` is removed. |
| A managed run is under way when this change lands | See **Runs under way** below. |

**Runs under way:** The workers use the engine of the main checkout, so a landed change reaches them at once, while the workflow text in their chat stays old.

- The landing waits until no build is active. `manage` § Review and land already requires that for a change to a contract that running builds use.
- A worker that starts or resumes later with `publish=false` stops at Step 1. Nothing is written, and the message tells the manager to start it again with `landing=local`.
- The manager's own copy of its prompt (`{RUN_DIR}/prompt.md`) also still says `publish=false`. The manager reads the new version of `manage` after the landing and before its next brief.

### Derived Test Matrix

The first six rows are the issue's, word for word. `Type` is a tier from `docs/testing.md`.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Each workflow resolves the `landing=` token first, then the setting, then `"pr"` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| `"local"` on a cloud or CI run resolves `"pr"` with a warning | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| A `publish=true` or `publish=false` token stops the run before any write and names the `landing=` token to use | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| Upgrade converts each old `build.publish` shape, removes it, keeps an existing `landing` value, and writes nothing on a second run | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| An invalid `landing` value resolves `"pr"` and `bkit check` reports `bkit-landing-invalid` | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 1 |
| Published mode stops when local `dev` holds a newer version of the feature's own design, and starts when only other files differ | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 7 |
| The setting reads `"local"`, and a missing or other value reads `"pr"` | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `bkit check` lists the advisory for a wrong `landing` value and neither of the two old ones | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 1 |
| Install seeds `landing: "pr"` | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| A retired token prints `route: stop` and takes no lock | Unit | `.bkit/core/engine/commands/workflow/locks.test.ts` | 3 |
| A local debug prints `route: stop`, names `landing=pr` and the push of `dev`, and takes no lock | Unit | `.bkit/core/engine/commands/workflow/locks.test.ts` | 3 |
| A local ship prints `route: stop`, names `landing=pr` and the push of `dev`, and takes no lock | Unit | `.bkit/core/engine/commands/workflow/locks.test.ts` | 3 |
| A plan with `landing=local` takes the lock, and so does a debug on a CI run in a repo set to `"local"` | Unit | `.bkit/core/engine/commands/workflow/locks.test.ts` | 3 |
| The saved mode wins over the token and the setting, and the warning names both values; a `coerced` mode does not count on a local run, and a cloud or CI run gets `"pr"` also when `"local"` was saved | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| The run's status row holds the mode and its source, and the newest run's row is read back also after the run is done or failed | Unit | `.bkit/core/engine/commands/workflow/runtime.test.ts` | 4 |
| `landingRef` maps the mode to `dev` or `origin/dev` | Unit | `.bkit/core/engine/commands/workflow/feature-base.test.ts` | 5 |
| The start line gives the ahead and behind counts and moves no branch | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 5 |
| A local run starts from local `dev` when it is ahead, when it has split, and in a host-made worktree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| A local build prints no `push dev before the feature PR` line while local `dev` is ahead | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| Local mode in a clone without a local `dev` stops with exit 7 and creates nothing | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| A design on a CI run with `landing=local` starts from `origin/dev` with a warning | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| Local setup of a design branch that carries unpushed `dev` work is not refused; the published refusal names `landing=local`; on a branch whose last saved mode is `"local"`, it also stops a published build, at a second try too, and a published debug, whose message names only the push of `dev`; it stops neither of them on a branch without a saved `"local"`, and no debug on `dev` | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| A resumed run keeps its saved mode and source, except a `coerced` mode on a local run; a run that sets nothing starts as today | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| A newer parent design that the issue names also stops a published run; a run that starts from local `dev` never stops on it | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 7 |
| The base test run of a local run uses local `dev` after a split | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 8 |
| The docs merge of a local run counts and merges docs that only local `dev` holds | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 8 |
| The plan age check of a local run counts from local `dev` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 8 |
| The landing of a local design or plan is refused after its close is recorded, and so is the landing of a published design whose branch carries unpushed `dev` commits; `origin/dev` does not move | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 9 |
| A failed or paused local run leaves the remote unchanged after the failure is recorded | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 9 |
| A failed published build still pushes its record | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 9 |
| A design that fails before its mode is saved keeps unpushed `dev` commits off the remote, also when an earlier run on the branch saved `"pr"`, and pushes nothing in a clone without `origin/dev`; a run that fails after its own close keeps its saved mode | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 9 |
| All five workflows hand the prompt to the lock and the setup, and save the mode | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| `/bkit-auto` passes a given `landing=` token, or a retired `publish=` token, to each of its five routes | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| No start step names the branch a run starts from | Unit | `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` | 10 |
| Close and summary take `publish` from the saved mode | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 11 |
| Close refuses the retired `--publish` flag | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 11 |
| `bkit repo info` prints neither of the two old outputs | Unit | `.bkit/core/engine/commands/workflow/repo.test.ts` | 11 |
| `/bkit-build` holds and publishes by `LANDING`, and names no `PUBLISH` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| `/bkit-build` hands the mode to the docs merge and to the plan age check | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes for a repo that uses bkit:**

- `bkit.workflows.build.publish` is gone. The next install or upgrade converts it.
- `publish=true` and `publish=false` in a prompt stop the run and name `landing=pr` or `landing=local`.
- A local `/bkit-debug` or `/bkit-ship` stops at its start and names `landing=pr`, until #938 lands. No consumer sees this state, because #936, #937 and #938 are in one release.
- A repo converted to `"local"` changes in all five workflows, while the old `publish.local: false` held back only builds. The table below says how, and the Upgrade Notes carry it. `landing=pr` in a prompt keeps one run on GitHub, and `landing: "pr"` in the settings keeps them all there.
- A `landing=pr` run can now stop at its worktree setup because of a newer design on local `dev`.
- A `landing=pr` build or debug can now stop at its worktree setup because an earlier run on its branch was local and the branch still carries unpushed `dev` commits.
- `bkit workflows close` and `bkit workflows summary` no longer take `--publish`. `bkit status route` no longer prints `publish` and `publishSource`. `bkit repo info` no longer prints `buildPublishRemote` and `buildPublishLocal`.
- The advisories `bkit-build-publish-remote` and `bkit-build-publish-invalid` go. An `ignore` entry for them has no effect any more.

**What each workflow does in a repo converted to `"local"`, on the owner's computer:**

<!-- prettier-ignore -->
| Workflow | Until #937 and #938 have landed | Once they have |
| --- | --- | --- |
| Design, plan | Starts from local `dev`. Its landing is refused, so the run ends as failed and its result stays on its branch. | Starts from local `dev` and lands on it. |
| Build | Starts from local `dev` and holds its branch, as `publish.local: false` did. | The same, and ship lands it. |
| Debug | Stops at its start and names `landing=pr`. | Fixes the held branch and pushes nothing. |
| Ship | Stops at its start and names `landing=pr`. | Lands the branch on local `dev` and opens no pull request. |

**New names:**

<!-- prettier-ignore -->
| Name | Kind | Meaning |
| --- | --- | --- |
| `bkit.workflows.landing` | setting | `"pr"` or `"local"`, for all five workflows |
| `landing=pr`, `landing=local` | prompt token | overrides the setting for one run |
| `bkit-landing-invalid` | advisory | the setting holds another value |
| `landing`, `landingSource` | fields of the `runtime-resolved` row and outputs of `worktrees setup` and `runtime assert` | the saved mode and where it came from |
| `--prompt-file` | flag of `locks acquire` and `worktrees setup` | the session prompt |
| `--description-file` | flag of `worktrees setup` | the issue description, for the parent design link |
| `--landing`, `--landing-source` | flags of `runtime row`; `--landing` also of `branches sync` and `branches anchor-read` | the mode that setup printed |
| `landingRef`, `landingRoute`, `savedModeCounts`, `retiredPublishToken`, `savedLanding`, `countDev`, `startLine`, `newerLocalDesign`, `convertBuildPublish`, `detectLanding`, `invalidLanding` | engine functions | see `Architecture & Component Changes` |
| `LANDING`, `LANDING_SOURCE` | placeholders in the workflows | the printed values |

**Every place that names the old setting or token today:**

<!-- prettier-ignore -->
| Group | Places | Task |
| --- | --- | --- |
| Setting, conversion, advisory | `shared/settings.ts`, `install/modules/core.ts`, `checks/before/repo.ts`, `checks/before/index.ts`, `commands/workflow/repo.ts`; `package.json` in a commit of its own (see the start of the runbook) | 1, 2, 11 |
| Commands | `commands/workflow/status.ts`, `workflows.ts`, `summary.ts`; the `publish` field in `ledgers/status.ts` and `ledgers/telemetry.ts` | 11 |
| Workflow text | `.bkit/core/workflows/bkit-build.md`, `.bkit/instructions.md` | 11 |
| Tests | `settings.test.ts`, `core.integration.test.ts`, `checks/before/` `repo.test.ts`, `index.test.ts`; `status-holes.test.ts`, `commands/workflow/` `repo.test.ts`, `status.test.ts`, `summary.test.ts`, `workflows.test.ts`, `workflows-close.test.ts`, `tracker.integration.test.ts`; `audits/` `templates.test.ts`, `close-squash.integration.test.ts`, `ship-verdict.integration.test.ts`, `workflow-shape.test.ts`; the snapshot `render/__snapshots__/bkit-build.none.txt` | 1, 2, 11, 12 |
| Docs | `.bkit/core/.bkit/` `README.md`, `pipeline.md`, `workflows.md`, `jsonl.md`, `cli.md`; `DETAILS.md`, `docs/observability.md`, `docs/testing.md` | 12 |
| Manager prompts | the five `manage` files, nine lines each. Task 13 changes one more line, which does not name the old token. | 13 |
| Rendered copies | `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md`, `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.bkit/` `README.md`, `pipeline.md`, `workflows.md`, `jsonl.md`, `cli.md`, and `dist/` | none: `bkit:generate` renders them at each group's code step, and Task 14 checks them |
| Left as they are | `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/audits/`, old plans and old changelog entries are history. `scripts/harvest/bkit-harvest.test.mjs` uses the token as sample chat text, and the script does not read it. | none |
| No hit | `.github/`, `.husky/`, `.codex/`, `.bkit/templates/`, `.bkit/shared/`, `README.md` and the cloud setup files | none |

**Sensitive-file changes:** every entry is **NOT YET APPROVED**.

- `.bkit/version` — the upgrade that runs at every group's code step records the new hashes of the rendered copies. **NOT YET APPROVED**
- `package.json` — one commit of its own in Group 1, made by the build's orchestrator (see the start of the runbook). `bkit.workflows.build.publish` (`{ "remote": true, "local": true }`) goes, and `bkit.workflows.landing: "pr"` comes. The `comments` of `bkit.workflows` get this sentence before `worktrees:`: "landing: where every workflow lands; pr = on GitHub, code through a pull request and docs without one, local = on local dev with nothing pushed; cloud and CI runs always use pr." The `comments` of `bkit.workflows.build` lose this sentence: "publish.local: true = local builds push and open a PR, false = hold until /bkit-ship; publish.remote: cloud builds always publish, must stay true." No script changes. **NOT YET APPROVED**
- `scripts/gate/bkit-text-ceiling.json` — `workflows.ceiling` (the value after the merge of `dev`) and its `reason` follow the new word count in Task 14, because the check fails above and below the limit. The build text gets shorter, and five start steps get a few words longer. A lower count is written with `lower` and needs no yes. A higher count needs a yes to the exact number after the text of Tasks 10 and 11 is final and before the gate of Group 3: from the owner, or in an active managed run from the manager for up to 250 words (`docs/security.md` § Word ceiling update). **NOT YET APPROVED**
- `.bkit/core/engine/checks/before/repo.ts` and `.bkit/core/engine/checks/before/index.ts` — the advisory `bkit-landing-invalid` takes the place of `bkit-build-publish-remote` and `bkit-build-publish-invalid`. None of them blocks anything. **NOT YET APPROVED**
- `.bkit/core/engine/commands/workflow/locks.ts` — two new refusals in `locks acquire`: a retired `publish=` token, and a debug or ship in local mode. No existing refusal is loosened. **NOT YET APPROVED**
- `.bkit/core/engine/commands/workflow/worktrees.ts` — in local mode, setup skips its two refusals of unpushed `dev` work for design and plan. It gets three new refusals: a newer design in published mode, a missing local `dev` in local mode, and a published build or debug on a branch whose last saved mode is `"local"` and which still carries unpushed `dev` commits. A debug that works on `dev` itself is not refused. The refusal for ship stays as it is. **NOT YET APPROVED**
- `.bkit/core/engine/commands/workflow/tests-base.ts` — the base test run of a local run uses local `dev` instead of `origin/dev`. That run decides which test failures were there before the feature. A published run keeps its base. **NOT YET APPROVED**
- `.bkit/core/engine/commands/workflow/branches.ts` and `.bkit/core/engine/commands/workflow/workflows.ts` — a new refusal in two places: `branches land` and the code that saves a failed or paused run push nothing for a local run. Both also push nothing for a design or plan whose branch carries unpushed `dev` commits, whatever mode is saved. With no saved mode, the code that saves a run pushes nothing for a build either, nor for a design or plan in a clone without `origin/dev`. A build's other steps that reach GitHub (`branches push`, `roadmap mirror`, `prs open`, `runs dispatch`) stay guarded by the workflow text, as today. No existing refusal in these files is loosened. **NOT YET APPROVED**
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — the other cases of the describe `build publish ending` check `LANDING` instead of `PUBLISH`, and five cases are added. Two cases are removed. (1) `resolves publish through status route`: the Task 10 case `every phase workflow saves the landing mode that setup printed` takes over. (2) `warns when a non-LOCAL run resolves publish false`: setup logs that warning, and the CI cases of Tasks 3 and 6 take over. A third case, `bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch`, keeps its half on the Failure Path, which checks `LANDING`, and loses its half on the Decision Pause: the command decides that push now, and the tests of Task 9 take over, with a real Git remote. Its name then leaves out the Decision Pause. The case `bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch` stays and checks `LANDING`. **NOT YET APPROVED**
- `.bkit/core/engine/checks/before/index.test.ts` — the case `collects build publish advisories into advisories` becomes a case on `bkit-landing-invalid`. **NOT YET APPROVED**
- `.bkit/core/engine/checks/before/repo.test.ts` — the describe `detectBuildPublish` (five cases) is removed with the function. The two cases of Task 1 on `detectLanding` take over. **NOT YET APPROVED**
- `.bkit/core/engine/shared/settings.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts`, `.bkit/core/engine/commands/workflow/status.test.ts` and `.bkit/core/engine/commands/workflow/repo.test.ts` — cases on the removed setting, route and outputs are removed, and the cases of Tasks 1, 2, 3 and 11 take over. In `settings.test.ts`: `defaults build.publish to true`, `reads an explicit publish.local false`, `coerces publish.remote false to true`, `lists every invalid build.publish key`, `reports a non-object publish block`. In `core.integration.test.ts`: `seeds build.publish on install`, `keeps an existing publish.local false on upgrade`, `seeds publish without dropping the ask blocks`, `seeds publish when the bkit block has no build`. In `status.test.ts`: the describe `bkit status route --workflow=build publish` (seven cases). In `repo.test.ts`: `prints buildPublishRemote and buildPublishLocal`, `prints the publish defaults when package.json omits them`. **NOT YET APPROVED**
- `.bkit/core/engine/commands/workflow/workflows-close.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` and `.bkit/core/engine/commands/workflow/worktrees.test.ts` — the first three write a saved mode instead of passing `--publish`, and the last expects the new help text of exit 7. One check goes: `--publish=maybe` in `refuses an unknown ending`, which `close refuses the retired publish flag` takes over. In `workflows.test.ts`, seven more cases, which run `handover --push`, get a `runtime-resolved` row with `landing: "pr"` in their status file, and no assertion changes: `--push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not`, `handover --push commits the record when a copy entry points outside the checkout`, `--push commits the aborted subject, pushes, and links the handover in the comment`, `exit 0, pushed → route stop, no message`, `exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route`, `--push on dev refused keeps the record in the checkout and exits 10` and `--push commits and pushes the record on the feature branch without a handover`. Two cases that #1374 brings into the same file get the row too: `a failed run's new handover gets one failure-handover row` and `the push and the flush save the failure-handover row`. No case is removed. **NOT YET APPROVED**
- `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` — the case `pause --no-push leaves the remote unchanged`, which #1375 brings, is removed with that flag of `workflows pause`. The paused run in the Task 9 case `a failed or paused local run leaves the remote unchanged, and a failed published build still pushes its record` takes over. **NOT YET APPROVED**
- `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts`, `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`, `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`, `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`, `.bkit/core/engine/audits/templates/templates.test.ts`, `.bkit/core/engine/render/hosts.test.ts` and `.bkit/core/engine/checks/status-holes.test.ts` — expected texts, filled placeholders and sample commands follow the new flags. No case is removed. **NOT YET APPROVED**

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Should a local run be stopped from pushing already now?** Today, the start of a design or plan refuses a branch that carries your unpushed `dev` commits. Local mode drops that refusal, as you decided. But the end of a design or plan still pushes to GitHub until #937 is built, and a failed design or plan pushes its branch. So for the time between this change and #937, a local design or plan could publish commits you had not pushed yet. → the owner decides
  - A) Two commands refuse to push for a local run: the one that lands a design or plan, and the one that saves a failed or paused run — one small check in each. A build's other pushes stay guarded by the workflow text, as today. A local design or plan that nobody stops before its end then ends as failed, with its work kept on its branch.
  - B) Rely on this repo staying on `"pr"` and on the manager's brief, which stops design and plan workers before their end — less code, but one forgotten line publishes your unpushed work.
  - Recommended: A) — `Decision order` step 2: B loosens a protection that exists today. It also serves the goal `Checks over instructions`.
  - Default if unanswered: the plan assumes A (Task 9).
  - In the code: `branches land` and the code that saves a failed or paused run, both reading the saved mode of the workflow's newest run. Both run after the run is recorded as done or failed. The other steps of a build that reach GitHub are `branches push`, `roadmap mirror`, `prs open` and `runs dispatch`. They get no check of their own.
- **Q2 — Which designs count as "the feature's own design"?** `[check this first]` You decided that a run stops when local `dev` holds a newer version of its own design. A feature can have a design file with its own name, or it can be planned from the design of a larger parent feature that its issue links to. This issue is of the second kind: its design is the one of #924. The recorded problem (`friction-2`) is a plan that was written from an old design, and that happens in both cases. → the owner confirms
  - A) Both count: the design with the feature's own name, and the parent design its issue links to — a change to a shared parent design stops every feature planned from it until you push or use `landing=local`.
  - B) Only the design with the feature's own name — fewer stops, but a run planned from a parent design still works from the old text.
  - Recommended: A) — `Decision order` step 4, goal `Quality code out`: B leaves the recorded problem open for every feature that has a parent design.
  - Default if unanswered: the plan stops at Gate 1 until you answer. Your recorded words are "the feature's own design", and A goes further than that.
  - With B, these lines go: in Task 7 the flag `--description-file`, the parent design in `newerLocalDesign`, the `READ` line and the test `published mode stops on a newer parent design that the description names`; in Task 10 the flag `--description-file`; and the parent half of one matrix row. The third test of Task 7 then uses the feature's own design.
- **Q3 — Should a test fail each time new engine code names `origin/dev`?** The issue asks for such a test, so that nobody forgets the local mode later. Fifteen engine files name `origin/dev` in their code today, and most of them have to, because they check what a push would publish. The count leaves out tests and comment lines; with comments it is 21 files. The test would need a list of allowed files, and it could not see a new mistake inside those files. → the owner decides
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
- **Assumption:** `[check this first]` The stop on a newer design covers the runs that cut or rebase a branch: design, plan and build. Ship and debug take a finished branch as it is and read no design from `dev`. A build that starts from local `dev`, as it does today while local `dev` is only ahead, already holds the newer design and does not stop on it. Once #937 lands, a published build that is cut from a local `dev` holding a locally landed design does stop, through the refusal of unpushed `dev` commits in Task 6. → If you want ship and debug to stop too, Task 7 gets two more cases.
- **Assumption:** #1375 lands first. Its `workflows fail` and `workflows pause` then replace `workflows handover --push`, and `saveRunRecord` holds the push. → If it lands later, Task 9 makes the same change in `handoverVerb`, and #1375 carries it over.
- **Assumption:** #1133 lands later, so the setting lives in `package.json`. → If it lands first, the conversion writes `.bkit/settings.json`, and `readBkitConfig` still hides the place from every reader.
- **Assumption:** #1004 lands later. Its plan resolves `publish` in one start command. → If it lands first, the calls of Task 10 move into that command. If it lands later, its plan has to take `landing` in place of `publish`.
- **Assumption:** The `package.json` entry under `Sensitive-file changes` is approved before the build starts. → Without that yes, Group 1 cannot finish: `bkit steps finish` refuses the converted settings with exit 13, and the build has no route for that stop (#1414).
- **Assumption:** Landing this change waits until no build is active. → If it does not, a running build stops at its summary, because the `--publish` flag it was told to use is gone.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **The smallest approach:** replace only the setting and the token, and leave every start on today's rule. It leaves out the start from local `dev`, the count line and the stop on a newer design, and it gives up success criterion 1 and `friction-2`. **Not taken:** the source design and the owner's rows `924-one-landing-setting-replaces-publish` and `936-published-mode-stops-on-a-newer-local-design` settle the larger scope.
- **Where the mode is resolved:** in `worktrees setup`, instead of a new command in Step 1. The setup already runs in all five workflows and already detects the runtime. `Decision order` step 4, goal `Engine over agents`.
- **How the retired token stops a run:** through the stop route of `locks acquire`, instead of a new check in each workflow. No workflow gains a branch. `Decision order` step 4, goal `Same job, same steps`.
- **Where a local debug or ship stops:** at the lock, instead of in `worktrees setup`, because a refusal there leads to the Failure Path, which pushes. The owner decides in Q4.
- **How the mode reaches later commands:** they read the run's status row. Only the two build calls that name no status file get the flag `--landing={LANDING}`. Rejected: a second read of the setting, because an edit during a run could then change where the run lands. `Decision order` step 4, goal `Engine over agents`.
- **One function for both start questions (`featureBase` for all):** rejected. A diff range is a commit, and a start point is a branch. `Decision order` step 3.
- **Read an old `publish=false` as `landing=local`:** rejected. `.agents/rules.md` § bkit migrations allows no fallback to an old name in the engine. `Decision order` step 1.
- **Recommendation for #937:** it replaces the refusal in `branches land` (Task 9) by the local landing, and reads `landingRef` for the clean-up proof and the close gate. `Decision order` step 4, goal `Runs finish unattended`.
- **Recommendation for #938:** it removes the stop in `locks acquire` (Task 3) only once every place where debug and ship push follows the mode. It also owns all three `assertShipEligible` calls, two in ship's setup and one in `branches sync --reconcile-feature`, and the `landing=local` hint in their message. `Decision order` step 2.
- **Recommendation for #1009:** its plan calls `landingRef("published")` and looks for the function in `worktrees.ts`. It has to take `landingRef("pr")` and `landingRef("local")` from `feature-base.ts`. `Decision order` step 7.

## Out of Scope

The issue has no `Out of Scope` section. The first two rows come from the run's prompt.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| #937 (local landing target, close of design and plan) | `Exempt`: a local run can start and hold its work without it. Deferral `936-oos-local-landing-target`. | #937 |
| #938 (ship and debug in local mode), with their start in local mode and the skip of `assertShipEligible` | `Exempt`: both stop at the lock in local mode (Task 3), and the rest needs #937. The owner decides in Q4. Deferral `936-oos-ship-and-debug-in-local-mode`. | #938 |
| Batch push support | `Exempt`: the owner postponed it (`924-batch-push-support-postponed`). Deferral `936-oos-batch-push-support`. | #939 and #1389 |
| The test that fails on a new `origin/dev` text (WS-2) | `Exempt`: it serves no success criterion that Tasks 6 to 9 do not test. The owner decides in Q3. Deferral `936-oos-origin-dev-literal-audit`. | Q3 |
| `landingRef` at the clean-up proof and at the close gate `steps gate --ref=` (WS-2) | `Exempt`: both prove a landing, and no local landing exists before #937. Deferral `936-oos-landing-ref-at-cleanup-and-close-gate`. | #937 for design and plan, #938 for ship |
| `bkit repo info` prints `landing` (WS-1) | `Exempt`: no workflow, prompt or script would read it, and it serves no success criterion. Deferral `936-oos-repo-info-prints-landing`. | #937 or #938, if one of them needs it |
| A route for exit 13 of `steps finish` in `bkit-build.md`, and a refusal in `bkit tests plan-check` of a task that changes `bkit.workflows` | `Exempt`: a change of the build workflow and of the plan check with its own plan. This plan works around the stop with a separate commit. Deferral `936-oos-build-route-for-exit-13`. | #1414 |
| A published build stops when local `dev` holds a newer version of its plan | `Exempt`: the owner's row `936-published-mode-stops-on-a-newer-local-design` covers designs only. Deferral `936-oos-published-build-newer-local-plan`. | A new issue, if the owner wants it |

## Suggested Scope Expansion

None of these is a task of this plan.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| The slop check measures from `origin/dev`, so a branch from local `dev` is charged with unpushed code | `docs/deferrals.jsonl` `1293-slop-delta-base-ignores-local-start-base` | Task 6: more branches start from local `dev` | Keep deferred, and take it up with #937, before local mode is used every day |
| `fids design` reads only the main checkout's working tree | #936 comment of 16 November, item O6 | Task 7 reads the design files of local `dev` | Keep deferred: the new stop covers the harmful case |
| A recovery tool for a local `dev` that has split from `origin/dev` | `docs/deferrals.jsonl` `849-local-dev-recovery-tool` | Task 5 prints the counts of a split | Keep deferred |
| A rebase conflict in code sends design, plan, build or debug to the Failure Path | `docs/audits/202612/friction.md` `friction-122` | Task 6: the resume rebase | Keep deferred: the same rule applies in both modes |
| #1004 plans to resolve `publish` in one start command | #1004 | Tasks 3, 4, 6 and 10 | Needs a change of its plan: `landing` in place of `publish` |
| #1009: `fids design` reads a design from `landingRef(mode)` when it is missing on disk | `plan-related-issues.md` § #1009 | Task 5 adds `landingRef` | Keep separate, and build it after this plan with the new name, place and values |
| #1377: one `bkit workflows close` for the whole successful ending | `plan-related-issues.md` § #1377 | Tasks 9 and 11 change `closeEnding` and `landVerb` too | Keep separate, and tell its plan that the saved mode replaces the flag `--publish` |
| #1414: an approved `bkit.workflows` edit that a build cannot commit | `docs/failures.jsonl` `approved-settings-edit-blocked` | Task 2: this repo's own `package.json` | Keep separate: the separate commit in Group 1 is enough here |
| A plain push for a debug run on `dev` | `docs/deferrals.jsonl` `849-debug-on-dev-prefer-plain-push` | Q4: debug in local mode | Keep deferred, and look at it with #938 |
| The low review points on the local `dev` sync | `docs/deferrals.jsonl` `849-local-dev-sync-low-review-points` | Task 5 changes `local-dev.ts` | Keep deferred, and read them before Task 5 |

## Security & Privacy

None — no new routes, DB writes, secrets, or PII. Two points still matter:

- **User input:** the `landing=` token is read from the session prompt file only, never from issue, PR or comment text (`docs/security.md` § Untrusted Content & Prompt Injection). Only `pr` and `local` match. `--landing` and `--landing-source` are checked against their fixed values.
- **Publishing:** for design and plan, local mode drops refusals that keep unpushed commits off GitHub. Task 9 takes over that protection until #937 lands, in `branches land` and in the code that saves a failed or paused run, also after the run is recorded as done or failed. In both places, a design or plan never pushes a branch that carries unpushed `dev` commits, whatever mode is saved. A build's other pushes (`branches push`, `roadmap mirror`, `prs open`, `runs dispatch`) stay guarded by the workflow text, as today. A published build or debug refuses a branch that a local run left with unpushed `dev` commits (Task 6). A local debug or ship does not start until #938 lands (Task 3), and ship's own refusal of unpushed `dev` work stays as it is.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. This plan adds no package.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` was run on 31 December 2026. It lists `lint-staged` 17.7.0 → 17.7.1, `oxlint` 1.98.0 → 1.99.0, `@types/node` 24.19.5 → 26.6.12, `cross-spawn` 7.1.2 → 8.0.0 and `vite` 6.4.6 → 8.4.5. None blocks this build. Node is v24.24.0 and pnpm is 10.34.9.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read: `924-one-landing-setting-replaces-publish`, `936-published-mode-stops-on-a-newer-local-design`, `924-batch-push-support-postponed`, `960-feature-base-start-commit`, `960-publish-guard-scans-origin-dev`, `715-build-publish-setting`, `849-local-dev-module-avoids-cycle`, `step-commit-refuses-a-bkit-workflows-change-outright`, `1051-generated-bkit-workflows-addition-rides-in-bkit-s-own-repo-only`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `wording-retired-prefix-of-new-text-and-loose-list-items`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Each source is in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** #849 has landed. These builds change the same files and land first: #1374, #1316, #1435, #1282, #1015, #1401 and #1375, and #1003, #1013 and #981 in a separate manager run. Before the first group, merge `dev` and read again every function that a task names.

### Conditional

- [ ] **Observability:** the new lines follow `docs/observability.md` § Local dev sync lines, and Task 12 adds them there.
- [ ] **Deployments & Setup:** no release, CI or branch rule changes. `docs/deployments.md` names neither the old setting nor its token.

Secrets, schema, UI and notifications do not apply: the plan adds no credential, database access, screen or alert.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None. The plan creates no file. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions, § Not used | covered | None. |
| Security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Untrusted Content & Prompt Injection, § Word ceiling update | covered | None. The token is read from the session prompt only, never from issue, PR or comment text. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first | covered | None. The static gate `bkit:gate:static` ends with the quick repo-rule tests (`bkit:test:rules`), so a broken rule in Tasks 10 to 13 fails there first. |
| Observability | `docs/observability.md` | yes | `docs/observability.md` § Local dev sync lines, § Runtime capability row | covered | Task 12 adds the start line and the two new row fields. |
| Deployments | `docs/deployments.md` | no — no CI, release or branch rule changes | text search for the old setting and token: no hit | covered | None. |
| Migrations | `docs/migrations.md` | yes | `docs/migrations.md` header rules, § Migrations | covered | Task 2 adds one row. |
| Data schema | `docs/data-schema.md` | no — the repo has no database | none | none | None. |
| Design system | `docs/design.md` | no — no UI | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

The repo has no database. The plan changes one setting in `package.json` and one row type of `status.jsonl`.

### Data Schema Usage

- **Input (Read):** `bkit.workflows.landing` in `package.json`; the `workflow-started`, `runtime-resolved`, `workflow-done` and `workflow-failed` rows of the run's `status.jsonl`
- **Output (Write):** the `runtime-resolved` row; `publish` on the `workflow-done` row and on the `outcome` row of `.bkit/stats.jsonl`

### Data Schema Changes

- **ADD:** `bkit.workflows.landing`: `"pr"` (default) or `"local"`
- **REMOVE:** `bkit.workflows.build.publish` with `remote` and `local`
- **ADD:** `runtime-resolved.landing`: `"pr"` or `"local"`; `runtime-resolved.landingSource`: `"token"`, `"setting"` or `"coerced"`. An unset setting counts as `"setting"`. Rows from before this change have neither field.
- **MODIFY:** `publish` on `workflow-done` and `outcome` is written for all five workflows. It keeps its meaning: `true` for `"pr"`, `false` for `"local"`.

## Reuse Inventory

No row is `NEW`, so the plan creates no file. The searches ran as text search in this worktree. The ecosystem has no candidate for any row: all of them are bkit's own run records and Git rules.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One landing setting | `.bkit/core/engine/shared/settings.ts` | `grep -n 'buildPublish\|BuildPublish'` in `.bkit/core/engine` | `buildPublish`, `invalidBuildPublish` — cover one workflow, two keys | EXTEND | One value for all workflows takes their place. |
| Conversion on install and upgrade | `.bkit/core/engine/install/modules/core.ts` | `docs/migrations.md`; `grep -n 'pruneMinPushPaths\|migrateBkitLayout'` | `pruneMinPushPaths` — same file, same write path | EXTEND | One more step in `seedCorePackageJsonScripts`, built the same way. |
| Advisory for a wrong value | `.bkit/core/engine/checks/before/repo.ts` | `grep -n 'detectBuildPublish\|detectInvalidTaskCaps'` | `detectBuildPublish` | EXTEND | It checks the new key instead of the old ones. |
| Token, setting and runtime to one mode | `.bkit/core/engine/commands/workflow/status.ts` | `grep -n 'publishRoute\|PUBLISH_TOKEN'` | `publishRoute` — covers the same order for build only | EXTEND | It takes the workflow, the runtime and the saved value. |
| Stop before any write | `.bkit/core/engine/commands/workflow/locks.ts` | `grep -n 'route'` in `locks.ts`; `locks acquire` in all five workflow sources | `locks acquire` with `route` and `message` | EXTEND | Two more reasons to print `stop`: a retired token, and a debug or ship in local mode. |
| Saved mode of a run | `.bkit/core/engine/commands/workflow/runtime.ts` | `grep -rln 'runtime-resolved' .bkit/core/engine` | `runtimeRow`, `latestRuntimeRow`, the verbs `row` and `assert` | EXTEND | Two fields and one reader. |
| Mode to ref | `.bkit/core/engine/commands/workflow/feature-base.ts` | `grep -rn 'cleanBase\|featureBase\|ORIGIN_DEV'` | `ORIGIN_DEV`; `featureBase` answers another question | EXTEND | `landingRef` next to `ORIGIN_DEV`. |
| Ahead and behind count | `.bkit/core/engine/commands/workflow/local-dev.ts` | `grep -rn 'left-right'` in `commands` | the count inside `bringLevel` | EXTEND | Taken out as `countDev`, with two callers. |
| Start base per mode, and the stop on a newer design | `.bkit/core/engine/commands/workflow/worktrees.ts` | callers of `devBase`, `worktreeBase`, `assertShipEligible`, `inheritedDevCommits` | the same functions | EXTEND | They take the mode. |
| Finding the feature's design | `.bkit/core/engine/commands/workflow/fids.ts` | `grep -n 'parentDesignLink\|designDoc'` | `parentDesignLink` reads the link; `designDoc` reads the working tree only | EXTEND | Setup reuses `parentDesignLink` and lists the design files of local `dev` with Git. |
| No push for a local run | `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'pushBranch\|pushOwnCommits\|pushToDev'`; the plan of #1375 | `landVerb`; the push in `handoverVerb` (`saveRunRecord` after #1375) | EXTEND | Both read the saved mode of the newest run before they push, and both check the branch of a design or plan with `inheritedDevCommits`. The Failure Path of build keeps its choice not to push, and `workflows fail` keeps the flag `--no-push` of #1375 for it. |

## Architecture & Component Changes

**Shape:** `worktrees setup` resolves the mode once and starts the branch from the matching `dev`. `runtime row` saves the mode. Everything after that reads the saved value. A resume keeps it too, except when a run changes between a cloud or CI machine and the owner's computer: setup then resolves the mode again, and `runtime row` saves the new one. For debug and ship, `locks acquire` asks the same resolver before that, and stops a run that would be local.

**Ledger rows:** `936-landing-mode-resolved-once-in-worktree-setup`, `936-landingref-beside-featurebase`, `936-retired-publish-token-stops-before-the-lock`, `936-local-mode-starts-from-local-dev`, `936-publish-field-comes-from-the-saved-landing-mode`, `936-oos-local-landing-target`, `936-oos-ship-and-debug-in-local-mode`, `936-oos-batch-push-support`, `936-oos-origin-dev-literal-audit`, `936-oos-landing-ref-at-cleanup-and-close-gate`, `936-oos-repo-info-prints-landing`, `936-oos-build-route-for-exit-13`, `936-oos-published-build-newer-local-plan`

### Database Migrations

None.

### Settings, conversion and advisory

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** the file exists.
- `BkitConfig.landing` is `"pr"` or `"local"`, with `"pr"` as the default for a missing or other value. `invalidLanding(raw)` says whether a value is set and wrong.
- `BuildPublish`, `CONFIG_DEFAULTS.buildPublish`, `invalidBuildPublish` and `buildPublish` go.

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** the file exists.
- `convertBuildPublish` runs in `seedCorePackageJsonScripts` after `migrateBkitLayout` and before `seedBkitDefaults`, because the seeding would otherwise write `"pr"` first. It has the shape of `pruneMinPushPaths`: `ws.writes`, dry run, one log line, a boolean result.
- `SEEDED_BKIT_DEFAULTS.workflows` gets `landing: "pr"`, and its `comments` get the sentence that the `package.json` entry under `Sensitive-file changes` quotes. The `publish` block and its text under `build.comments` go.

#### [MODIFY] `.bkit/core/engine/checks/before/repo.ts`, `.bkit/core/engine/checks/before/index.ts`

- **Existence Check:** both files exist.
- `detectLanding` with the id `bkit-landing-invalid` takes the place of `detectBuildPublish` and its two ids.

#### [MODIFY] `.bkit/core/engine/commands/workflow/repo.ts`

- **Existence Check:** the file exists.
- `repo info` no longer prints `buildPublishRemote` and `buildPublishLocal`.

### Resolving and saving the mode

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists.
- `landingRoute({ promptText, setting, runtime, saved })` returns `landing`, `landingSource` and `warning`. The order is: saved value, token, setting. A saved value keeps its saved source. A saved value with the source `coerced` does not count when the runtime is `LOCAL`: the token, then the setting decide, as if nothing were saved, because only the cloud machine forced that value. The function `savedModeCounts(saved, runtime)` holds this rule, and the code that saves a failed or paused run calls it too. A runtime other than `LOCAL` turns `"local"` into `"pr"` with the source `coerced`, also when `"local"` was saved. A saved value that counts and differs from a fresh result gives one warning naming both.
- `retiredPublishToken(promptText)` returns the message for a `publish=true` or `publish=false` token, else null.
- `publishRoute`, `PUBLISH_TOKEN` and the route fields `publish` and `publishSource` go. `status route --prompt-file` is for debug only.

#### [MODIFY] `.bkit/core/engine/commands/workflow/locks.ts`

- **Existence Check:** the file exists.
- `locks acquire --prompt-file=` prints `route: stop`, the message and `token: null` for a retired token, exits 1 and takes no lock.
- For `--workflow=debug` and `--workflow=ship`, it resolves token, setting and runtime with `landingRoute`, and does the same when the result is `"local"`. The message names `landing=pr`, and says to push `dev` first when the branch carries unpushed `dev` commits. The runtime comes from `classifyAt`, which does not run `gh auth status`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/runtime.ts`

- **Existence Check:** the file exists.
- `runtime row` takes `--landing` and `--landing-source`, checks both and writes them. `runtime assert` prints them, or null for an older row.
- `savedLanding(rows, workflow)` returns `landing`, `landingSource` and `open` for the workflow's newest run, whatever its end state, or undefined when that run saved no mode. It reads the run's last `runtime-resolved` row, because each resume writes a new one. `open` says whether the run is still under way. Only the resume rule of `worktrees setup` asks for it.

### Start of a run

#### [MODIFY] `.bkit/core/engine/commands/workflow/feature-base.ts`

- **Existence Check:** the file exists.
- `landingRef(mode)` returns `dev` or `origin/dev`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/local-dev.ts`, `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** both files exist.
- `countDev(root)` returns `ahead` and `behind`, and `bringLevel` calls it. `startLine(counts)` returns the one `Local dev:` sentence for the start of a run.
- `branchTree` moves from `worktrees.ts` to `lib.ts`, beside `resolveFeatureWorktree`. `worktrees.ts` can then import `local-dev.ts` without an import cycle. Its other caller is `branches.ts`. The row `849-local-dev-module-avoids-cycle` keeps its reason, and only the function's place changes (Q5).

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** the file exists.
- `worktrees setup` takes `--prompt-file` and, for design, plan and build, `--description-file`. It prints `landing` and `landingSource`, and logs the start line in local mode. It reads the saved mode of an open run from the status file in the feature's worktree, also for ship. The runtime comes from `classifyAt`, so setup does not ask GitHub for the login state a second time.
- `devBase` and `worktreeBase` take the mode. Local mode always returns `dev`. Published mode keeps today's choice and lines.
- For design and plan, local mode skips both checks with `inheritedDevCommits`. In published mode, `inheritedDevRefusal` also names `landing=local`.
- A published build or debug refuses in the same block, before the resume rebase, when the branch's last saved mode is `"local"` and `inheritedDevCommits` is not empty. A debug that works on `dev` itself is never refused there. The message for a debug names only the push of `dev`. `savedLanding` reads one workflow only, and a local design or plan leaves the same branch. So setup takes the last `runtime-resolved` row of any workflow, with `latestRuntimeRow` and no workflow name, from the status file in the checkout that holds the branch.
- `assertShipEligible`, its calls and its message stay as they are, because they belong to #938.
- `newerLocalDesign` runs in published mode for design, plan and build when the start is `origin/dev`, before any branch, worktree or rebase. It lists the feature's own design and the parent design, keeps each file that has a commit in `origin/dev..dev` and other content there, and exits with `EXIT_REFUSED`.
- The second `ORIGIN_DEV` constant goes; the file imports the one from `feature-base.ts`.

### Later readers of the mode

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`, `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** both files exist.
- `tests base` hands the saved mode to `devBase`. `branches sync --merge-docs` and `branches anchor-read --against-dev-base` take `--landing`. `mergeDevDocs` takes the ref to merge, and `docsBehindOf` counts against the same ref.
- `landVerb` refuses a local run with `EXIT_LAND_STOPPED` before it pushes or commits. It reads the mode from the status file in the feature's worktree, else from the branch, because the workflow calls it from the main checkout.
- `buildClose`, which `branches land` runs before its first push, refuses a branch on which `inheritedDevCommits` finds something, whatever mode is saved. The check comes after today's check for non-doc files, so a branch with unpushed `dev` code keeps today's message.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** both files exist.
- `workflows close` and `workflows summary` read `publish` from the saved mode, and lose `--publish`.
- A failed or paused local run keeps its record in the worktree and pushes nothing, although it is already recorded as failed at that point. A failed published run pushes its record as today. A design or plan never pushes a branch on which `inheritedDevCommits` finds something, whatever mode is saved. With no saved mode, a build pushes nothing, and neither does a design or plan in a clone without `origin/dev`. Debug and ship need no such rule, because only a run in `"pr"` mode gets past the lock. The `failure-handover` row of #1374 is written before the push decision and stays, also for a local run.
- A build's other pushes (`branches push`, `roadmap mirror`, `prs open`, `runs dispatch`) get no check. `bkit-build.md` skips them for a local run, as it does for a held build today.

### Workflow sources and manager prompts

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md`, `bkit-auto.md`

- **Existence Check:** all six files exist.
- The start steps hand over the prompt file and the mode. Build reads `LANDING` in place of `PUBLISH`. Its Failure Path still does not push while the mode is `local` or not held yet. Its Decision Pause no longer chooses, because the mode is always saved by then and the command reads it. Auto passes a `landing=` or a retired `publish=` token on.

#### [MODIFY] the five `manage` files

- **Existence Check:** `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md` exist.
- The new setting and token replace the old ones in nine lines of each file, and the setup command of a cloud build gets `--prompt-file`. Task 13 names all ten lines.

### What #937 and #938 find ready

`landingRef`, the saved mode with `savedLanding`, `countDev`, and `publish` on the rows of all five workflows. #938 also finds one stop to remove, in `locks acquire`. Nothing else is prepared for them.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `BuildPublish`, `buildPublish`, `invalidBuildPublish`, `CONFIG_DEFAULTS.buildPublish` in `.bkit/core/engine/shared/settings.ts` | `landing`, `invalidLanding` | DELETE | One setting replaces the two keys. |
| `bkit.workflows.build.publish` in `SEEDED_BKIT_DEFAULTS` and `package.json` | `bkit.workflows.landing` | DELETE | `convertBuildPublish` removes it from existing repos. |
| `detectBuildPublish` with `bkit-build-publish-remote` and `bkit-build-publish-invalid` | `detectLanding` with `bkit-landing-invalid` | DELETE | The keys they check are gone. |
| `publishRoute`, `PUBLISH_TOKEN`, the route fields `publish` and `publishSource` in `.bkit/core/engine/commands/workflow/status.ts` | `landingRoute` | DELETE | One resolver for all workflows. |
| `buildPublishRemote`, `buildPublishLocal` of `repo info` in `.bkit/core/engine/commands/workflow/repo.ts` | none | DELETE | Nothing reads them. |
| `--publish` of `workflows close` and `workflows summary` | the saved mode | DELETE | The status row holds the answer. |
| `PUBLISH`, `PUBLISH_SOURCE` and the `status route` block of Step 2 in `bkit-build.md` | `LANDING`, `LANDING_SOURCE` from setup | DELETE | The setup prints them. |
| Two cases and the Decision Pause half of a third in `workflow-shape.test.ts`, the describe `bkit status route --workflow=build publish` in `status.test.ts`, the describe `detectBuildPublish` in `checks/before/repo.test.ts`, and the cases on `build.publish` in `settings.test.ts`, `core.integration.test.ts` and `commands/workflow/repo.test.ts` | the cases of Tasks 1, 2, 3, 6, 9, 10 and 11, as `Sensitive-file changes` lists them | DELETE | They test removed text, a removed route and a removed setting. |
| The second `ORIGIN_DEV` in `worktrees.ts` | `ORIGIN_DEV` in `feature-base.ts` | DELETE | One constant. |
| `--no-push` of `workflows pause`, with its test (#1375, not in this branch yet) | the saved mode | DELETE | The Decision Pause of build was its only caller. The same flag of `workflows fail` stays, because the Failure Path of build passes it. The `manage` line that names both changes in Task 13. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/migrations.md` | One row for `convertBuildPublish`, up to 6.4.x (Task 2) |
| `.bkit/core/.bkit/workflows.md` | **Publish resolution** becomes **Landing resolution** for all workflows and moves to § Common Workflow Anatomy; the Worktree isolation bullets say what each mode starts from, and that a local debug or ship stops at the lock; the `/bkit-build` row, **Published or held** and the `runtime-resolved` row follow (Task 12) |
| `.bkit/core/.bkit/jsonl.md` | `publish` on the `outcome` row is written for all five workflows (Task 12) |
| `.bkit/core/.bkit/cli.md` | The new and removed flags (Task 12) |
| `.bkit/core/.bkit/README.md`, `.bkit/core/.bkit/pipeline.md` | The held build uses `landing=local` (Task 12) |
| `DETAILS.md` | The table row, **Build now, publish later** and the **Batch recipe** use `landing=local` (Task 12) |
| `docs/observability.md` | The start line under § Local dev sync lines, the two row fields under § Runtime capability row, and the sample token in § Harvest (Task 12) |
| `docs/testing.md` | The rows of the changed test files (Task 12) |
| `CHANGELOG.md` | One entry marked `BREAKING`, and the Upgrade Notes line (Task 12) |
| `.bkit/instructions.md` | The entries of the changed workflow lines, through `pnpm instructions:sync` (Tasks 10 and 11) |
| `docs/decisions.jsonl` | Written with this plan, see **Ledger rows** |
| `docs/knowledge.jsonl`, `docs/architecture.md`, `docs/technology.md`, `docs/design.md`, `docs/data-schema.md` | No change |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | The repo has no database. |
| **Code** | `git revert {COMMIT}` on local `dev`, then `pnpm build` and `bkit upgrade` | The revert brings back `build.publish` in this repo's `package.json`. |
| **Converted repos** | After a release, a repo on `landing: "local"` that goes back to an older bkit has no `build.publish` | The older bkit then publishes by default. Set `build.publish.local: false` again by hand. |
| **Risk window** | From the landing of this change to the landing of #938 | This repo keeps `"pr"`, and nothing is released in between. |

## Agent Execution Runbook

Other builds change the same files first, so the tasks name functions, headings and steps, never line numbers. Short file names such as `status.ts` in a `DONE WHEN` mean the file under `.bkit/core/engine/commands/workflow/`.

**Integration shape (advice):** one landing for all 14 tasks. The old setting, its token and its readers change together, and a part of the change would leave the workflow text and the engine apart.

**What every code step renders:** `bkit steps finish` runs `bkit:generate` at each group's code step, which builds `dist/` and runs the upgrade. So `dist/`, `.bkit/version` and the rendered copies change in every group, and no task renders them by hand.

**One commit of its own for this repo's `package.json`, in Group 1:** the same upgrade runs the new conversion of Task 2 on this repo. `bkit steps finish` accepts only added `bkit.workflows` keys and refuses a removed or changed one with exit 13, and the build has no route for that stop (#1414, failure row `approved-settings-edit-blocked`, decision row `step-commit-refuses-a-bkit-workflows-change-outright`). So the build's orchestrator makes this commit after the code of Task 2 exists and before the code step of Group 1 finishes:

1. Check that the `package.json` entry under `Sensitive-file changes` is approved. Without that yes, stop and ask for it.
2. Run `pnpm tsx .bkit/core/engine/cli.ts upgrade` in the worktree.
3. Compare `git diff package.json` with the approved entry. Any other change in it stops the build.
4. Commit `package.json` alone. The other files that the upgrade wrote stay uncommitted, and the code step takes them.

**Shared code to look at first in every review:** `readBkitConfig` (38 files read it), the settings conversion in `core.ts`, the move of `branchTree` into `commands/lib.ts`, the `runtime-resolved` row and `worktrees setup`.

<!-- bkit:group 1 start -->

### TASK GROUP 1: The landing setting and the saved mode

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Read one `landing` setting, and report a wrong value
  - **READ:** `docs/technology.md`: § Conventions
  - **UPDATE:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: `landing` is `"pr"` or `"local"`, and `"pr"` for a missing or other value. `BkitConfig` and `CONFIG_DEFAULTS` get the field
  - **UPDATE:** `invalidBuildPublish` in `.bkit/core/engine/shared/settings.ts`: `invalidLanding` takes its place and says whether a value is set and wrong. `buildPublish` stays until Task 11
  - **UPDATE:** `detectBuildPublish` in `.bkit/core/engine/checks/before/repo.ts`: `detectLanding` takes its place, with the id `bkit-landing-invalid`. Its `action` names the two values and says that `"pr"` is used until then
  - **UPDATE:** `.bkit/core/engine/checks/before/index.ts`: call `detectLanding`
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: remove the cases of `invalidBuildPublish`
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.test.ts`: remove the describe `detectBuildPublish`
  - **UPDATE:** `.bkit/core/engine/checks/before/index.test.ts`: the case `collects build publish advisories into advisories` sets `landing: "remote"`, expects `bkit-landing-invalid` and neither of the two old ids, and gets the name in `TEST FIRST`
  - **DONE WHEN:** `readBkitConfig` returns `landing`, `bkit check` reports `bkit-landing-invalid` for `landing: "remote"` and nothing for `"pr"`, `"local"` or a missing key, and a text search for `bkit-build-publish` in `.bkit/core/engine` finds only the check in `index.test.ts` that both ids are gone
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `defaults landing to pr` fails on `landing` being undefined
    - `.bkit/core/engine/shared/settings.test.ts` `reads landing local and resolves any other value to pr` fails on `landing` being undefined for `"local"`
    - `.bkit/core/engine/checks/before/repo.test.ts` `an invalid landing value is reported as bkit-landing-invalid and resolves to pr` fails on the advisory being missing
    - `.bkit/core/engine/checks/before/repo.test.ts` `a valid or absent landing value is not reported` fails on the wrong value, which the same case checks for contrast, not being reported either
    - `.bkit/core/engine/checks/before/index.test.ts` `collects the landing advisory into advisories` fails on the list holding no advisory for the wrong value

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Convert the old setting on install and upgrade
  - **READ:** `docs/migrations.md`: the header rules
  - **READ:** `pruneMinPushPaths` in `.bkit/core/engine/install/modules/core.ts`: the shape of a conversion of `package.json`
  - **UPDATE:** `seedCorePackageJsonScripts` in `.bkit/core/engine/install/modules/core.ts`: call the new function `convertBuildPublish` after `migrateBkitLayout` and before `seedBkitDefaults`. `publish.local: false` becomes `landing: "local"`, any other value of an existing `publish` becomes `landing: "pr"`, an existing `landing` stays, and `build.publish` is removed. It writes one log line and honours a dry run
  - **UPDATE:** `SEEDED_BKIT_DEFAULTS` in `.bkit/core/engine/install/modules/core.ts`: `workflows.landing: "pr"` with its sentence in the `comments` of `workflows`; remove `workflows.build.publish` and its sentence in the build `comments`. Both sentences stand word for word in the `package.json` entry under `Sensitive-file changes`
  - **UPDATE:** `package.json`: only the build's orchestrator changes this file, in the commit of its own that the start of the runbook describes. The agent that writes this task's code leaves it alone
  - **UPDATE:** `docs/migrations.md`: one row for `convertBuildPublish`, releases up to 6.4.x
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: remove the four cases on seeding and keeping `build.publish`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** every old shape in the tests ends without `build.publish` and with the right `landing`, a second run writes nothing, a dry run reports the same write and changes no file, the register has the row, and `HEAD` holds this repo's `package.json` with `landing: "pr"` and without `build.publish` before the code step of Group 1 finishes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `converts publish.local false to landing local and removes publish` fails on `landing` being absent
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `converts every other publish shape to landing pr` fails on `build.publish` still being there
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `keeps an existing landing value while it removes publish` fails on `build.publish` still being there
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `a second run after the landing conversion writes nothing` fails on the first run leaving no `landing`
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `seeds landing pr on install` fails on the seeded settings having no `landing`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Resolve the mode, and stop on a retired token and on a local debug or ship
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection
  - **READ:** `publishRoute` in `.bkit/core/engine/commands/workflow/status.ts`: the order and the coercion to keep
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: add `landingRoute` (saved value with its saved source, then token, then setting; a runtime other than `LOCAL` turns `"local"` into `"pr"` with the source `coerced` and a warning, also when `"local"` was saved; a saved value with the source `coerced` does not count when the runtime is `LOCAL`, so the token, then the setting decide; the exported function `savedModeCounts` holds this last rule, and Task 9 uses it too) and `retiredPublishToken`, whose message names `landing=pr` for `publish=true` and `landing=local` for `publish=false`
  - **UPDATE:** `locksCommand` in `.bkit/core/engine/commands/workflow/locks.ts`: the verb `acquire` gets the flag `--prompt-file`. A retired token prints `route: stop`, the message and `token: null`, exits 1 and takes no lock. The output and exit texts say so
  - **UPDATE:** `locksCommand` in `.bkit/core/engine/commands/workflow/locks.ts`: for `--workflow=debug` and `--workflow=ship` with `--prompt-file`, resolve token, setting and runtime with `landingRoute`, before the lock is taken. When the result is `"local"`, stop in the same way. The message says that this version cannot run the workflow in local mode, that nothing was written, and to start it again with `landing=pr`. It also says to push `dev` first when the branch carries unpushed `dev` commits, because the published run can refuse such a branch. This is a fixed sentence: the lock does not look at the branch. The message does not offer `landing=local`. The saved mode does not count here, so a repo whose setting became `"local"` stops too until the prompt says `landing=pr`. The runtime comes from `classifyAt` in `runtime.ts`, without `gh auth status`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `landingRoute` returns the mode, its source and at most one warning; with `landing=local` in the prompt, a saved `"pr"` with the source `coerced` gives `"local"` on a local run, and a saved `"local"` gives `"pr"` on a CI run; `locks acquire` leaves no lock file behind for a retired token or for a local debug or ship; its message for a local debug or ship names `landing=pr` and the push of `dev`; and design, plan and build with `landing=local` take the lock
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `landingRoute reads the token, then the setting, then pr` fails on `pr` being returned although the token says `local`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `landingRoute turns local into pr with a warning on a run that is not LOCAL` fails on `local` being returned for a CI run, without a warning
    - `.bkit/core/engine/commands/workflow/status.test.ts` `landingRoute keeps the saved mode and names both values when they differ` fails on the setting's value being returned instead of the saved one, on a saved `coerced` mode still winning over `landing=local` on a local run, and on a saved `"local"` being returned for a CI run
    - `.bkit/core/engine/commands/workflow/status.test.ts` `retiredPublishToken names the landing token to use for publish=true and publish=false` fails on no message being returned for a prompt with the old token
    - `.bkit/core/engine/commands/workflow/locks.test.ts` `a retired publish token prints route stop, names landing=local and takes no lock` fails on the output having no `route: stop`
    - `.bkit/core/engine/commands/workflow/locks.test.ts` `a local debug prints route stop, names landing=pr and takes no lock, and landing=pr takes it` fails on the output having no `route: stop`, and on the message not saying to push `dev` first
    - `.bkit/core/engine/commands/workflow/locks.test.ts` `a local ship prints route stop, names landing=pr and takes no lock, and landing=pr takes it` fails on the output having no `route: stop`, and on the message not saying to push `dev` first
    - `.bkit/core/engine/commands/workflow/locks.test.ts` `a plan with landing=local and a debug on a CI run in a local repo take the lock` fails on no lock being taken for the plan

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Save the mode in the run's status row
  - **READ:** `docs/observability.md`: § Runtime capability row
  - **UPDATE:** `runtimeRow` in `.bkit/core/engine/commands/workflow/runtime.ts`: both fields on the row. The verb `row` gets `--landing` and `--landing-source` with their fixed values, and the verb `assert` prints both (null for a row without them)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runtime.ts`: add `savedLanding(rows, workflow)`, which returns `landing`, `landingSource` and `open` from the last `runtime-resolved` row of the workflow's newest run, because each resume writes a new row. The run counts whatever its end state, because `workflows close` and `workflows fail` record the end before the commands that may push. `open` is false after `workflow-done` or `workflow-failed`. A row before the workflow's last `workflow-started` does not count, and a run without a saved mode returns undefined
  - **DONE WHEN:** a row written with both flags reads back through `runtime assert`, an older row without the fields still passes `runtime assert`, and `savedLanding` returns the mode and source of a run that is open, done or failed
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `row saves landing and landingSource, and assert prints them` fails on the flag `--landing` being refused
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `row refuses another landing value and names the two valid ones` fails on the message naming an unknown flag instead of `pr` and `local`
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `assert prints a null landing for a row without one` fails on the output having no `landing`
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `savedLanding returns the mode and source of the newest run, open, done or failed, and says whether it is open` fails on nothing being returned for a run that is done or failed

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Add `landingRef`, the shared count and the start line
  - **READ:** `docs/architecture.md`: § File placement
  - **UPDATE:** `.bkit/core/engine/commands/workflow/feature-base.ts`: add `landingRef(mode)`, which returns `dev` or `ORIGIN_DEV`. The file header names both questions. `featureBase` stays as it is
  - **UPDATE:** `bringLevel` in `.bkit/core/engine/commands/workflow/local-dev.ts`: take the `rev-list --left-right --count` call out as the exported `countDev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/local-dev.ts`: add `startLine`, for example `Local dev: 2 ahead / 1 behind origin/dev — this run starts from local dev.`, with one wording each for level, ahead, behind and split
  - **UPDATE:** `branchTree` in `.bkit/core/engine/commands/workflow/worktrees.ts`: move it to `.bkit/core/engine/commands/lib.ts`, and change its imports in `local-dev.ts` and `.bkit/core/engine/commands/workflow/branches.ts`. This is option A of Q5, and the decision row `849-local-dev-module-avoids-cycle` keeps its reason: no import cycle
  - **DONE WHEN:** `local-dev.ts` holds the only ahead and behind count and imports nothing from `worktrees.ts`, and every existing test of `syncLocalDev` passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/feature-base.test.ts` `landingRef maps local to dev and pr to origin/dev` fails on `origin/dev` being returned for `local`
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `countDev counts ahead and behind and moves no branch` fails on no counts being returned for a split
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `startLine says level, ahead, behind or both counts on a split` fails on the line for a split naming no counts

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: The start from local `dev`

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Start a run from the `dev` of its mode
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **UPDATE:** `setup` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the flag `--prompt-file`; resolve the mode with `landingRoute`, `classifyAt` and `savedLanding`; print `landing` and `landingSource`; log the warning, and in local mode the `startLine`. The saved mode and its source come from the status file in the feature's worktree, also for ship, and count only while that run is `open`
  - **UPDATE:** `devBase` in `.bkit/core/engine/commands/workflow/worktrees.ts`: take the mode. Local mode returns `dev` and logs none of today's lines on `origin/dev`, also not `push dev before the feature PR`. Published mode keeps its choice and its lines
  - **UPDATE:** `worktreeBase` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the same for design and plan
  - **UPDATE:** `addWorktree` in `.bkit/core/engine/commands/workflow/worktrees.ts`: a new branch in local mode starts from `refs/heads/dev`. The part of `setup` that adopts a worktree the host made does the same for a new branch. Without a local `dev`, setup exits with `EXIT_REFUSED` and creates nothing
  - **UPDATE:** `inheritedDevRefusal` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the message also names `landing=local`. For design and plan, `setup` skips both checks that lead to it in local mode. `assertShipEligible` stays as it is, because it belongs to #938
  - **UPDATE:** `setup` in `.bkit/core/engine/commands/workflow/worktrees.ts`: a published build or debug refuses with `EXIT_REFUSED` when two things are true: the branch's last saved mode is `"local"`, and `inheritedDevCommits` is not empty. A debug whose checkout is on `dev` skips the check. The check sits in the block under the comment "A docs-only branch cannot land while it carries unpushed dev work", so it runs before the resume rebase gives the commits new SHAs. The message for a build names both ways out, push `dev` or use `landing=local`. The message for a debug names only the push of `dev`, because a local debug does not start before #938. Neither says that the close lands docs only
  - **UPDATE:** `setup` in `.bkit/core/engine/commands/workflow/worktrees.ts`: find the branch's last saved mode with `latestRuntimeRow` and no workflow name, in the status file of the checkout that holds the branch. That is the last `runtime-resolved` row of any workflow, whether its run is open, done or failed. `savedLanding` does not fit here, because it reads one workflow and a local design or plan leaves the same branch. A refused setup writes no such row, so a second try is refused too
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: import `ORIGIN_DEV` from `feature-base.ts` and remove the local constant. The help of `baseRef` and of exit 7 follows, and keeps `by hand`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: the case `EXIT_REFUSED help drops publish dev, then re-run for manual level-up` expects the new help text of exit 7
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** a local design, plan or build starts from local `dev` or keeps its branch, prints one `Local dev:` line and no `push dev before the feature PR` line, a resume keeps the saved mode and source, except a `coerced` one on a local run, and every existing test of `setup` that passes no token stays green. A published build on a branch that a local design left with unpushed `dev` commits exits 7 at the first and at a second try and leaves the branch's commits as they were. It starts once `dev` is pushed, and the same branch without a saved local mode starts as today. A published debug on such a branch exits 7 too, its message names the push of `dev` and not `landing=local`, and a debug on `dev` with unpushed commits starts as today
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local starts a plan branch from local dev while it is ahead, and prints the count` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local starts a build branch from local dev after a split, and prints both counts` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local starts a new branch in a host-made worktree from local dev` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local resumes a design branch that carries unpushed dev work` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a resumed run keeps its saved landing mode and source and names both values` fails on the output having no `landing`, both for a saved `"local"` and for a saved `coerced` mode that `landing=local` replaces
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local starts a design on a CI run from origin/dev with a warning` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without a setting or token prints landing pr and keeps its start` fails on the output having no `landing`
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `the refusal of unpushed dev work names landing=local` fails on the message for a design naming only the way by hand, on a published build being started and rebased on a branch whose last saved mode is `"local"`, and on a published debug being started on such a branch. For contrast, the same case checks that a debug on `dev` itself starts
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a local build prints no line that asks to push dev while local dev is ahead` fails on the setting `landing: "local"` still leading to the line "push dev before the feature PR"
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `local mode without a local dev exits 7 and creates no branch and no worktree` fails on the setting `landing: "local"` still leading to a branch from `origin/dev`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Stop a published run on a newer local design (`friction-2`)
  - **READ:** `parentDesignLink` in `.bkit/core/engine/commands/workflow/fids.ts`: the parent design link of an issue
  - **UPDATE:** `setup` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the flag `--description-file` for design, plan and build, and the new function `newerLocalDesign`. It runs in published mode when the start is `origin/dev`, before setup creates, switches or rebases anything
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: `newerLocalDesign` looks at `docs/plans/*/{FID}-design.md` on local `dev` and at the parent design named by the description or the prompt. A file counts when a commit in `origin/dev..dev` changes it and its content differs there. The message names each file and both ways out: push `dev`, or use `landing=local`. Exit `EXIT_REFUSED`
  - **DEPENDS ON:** 6
  - **DONE WHEN:** the case of `friction-2` stops with exit 7 and creates no branch and no worktree, and other changed files on local `dev` stop nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `published mode stops on a newer own design and starts when only other files differ` fails on the run with the newer design starting from the old one
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `published mode stops on a newer parent design that the description names` fails on the flag `--description-file` being refused instead of the design being named
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run that starts from local dev does not stop on a newer design` fails on the flag `--description-file` being refused

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Let the later readers of the start point follow the mode
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: pass the `landing` of the run's row, which `latestRuntimeRow` already reads there, to `devBase`
  - **UPDATE:** `mergeDevDocs` in `.bkit/core/engine/commands/workflow/branches.ts`: take the ref to merge. Its other two callers keep `origin/dev`
  - **UPDATE:** `docsBehindOf` in `.bkit/core/engine/commands/workflow/branches.ts`: take the same ref. `mergeDevDocs` and the `docsBehind` that `syncVerb` prints both count with it. Otherwise docs that only local `dev` holds count as 0 and are never merged
  - **UPDATE:** `syncVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: `--landing` with `--merge-docs`; local mode counts and merges `dev`
  - **UPDATE:** `anchorReadVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: `--landing` with `--against-dev-base`
  - **DEPENDS ON:** 6
  - **DONE WHEN:** after a split, all three commands use local `dev` for a local run, `docsBehind` counts docs that only local `dev` holds, and `origin/dev` as today without the mode
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `a local run reads its base from local dev after a split` fails on the base being the older meeting point with `origin/dev`
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `--merge-docs with landing local counts and merges docs that only local dev holds` fails on the flag `--landing` being refused
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--against-dev-base with landing local counts from local dev after a split` fails on the flag `--landing` being refused

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Refuse the push of a local run in `branches land` and in the code that saves a failed or paused run
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: a run whose saved mode is `local` stops with `EXIT_LAND_STOPPED` before any commit, push or pull request. The message says that this version cannot land a design or plan on local `dev`, that the branch is kept, and that a push of `dev` and a run with `landing=pr` land it. The mode comes from the workflow's newest run, also when that run is done, because the workflow calls `workflows close` first. It is read from the status file in the feature's worktree, else from the branch with `readStatusRowsAt`, because the workflow calls `branches land` from the main checkout
  - **UPDATE:** `buildClose` in `.bkit/core/engine/commands/workflow/branches.ts`: when `inheritedDevCommits` finds unpushed `dev` commits on the branch, stop with `EXIT_LAND_STOPPED` before the close commit and before any push, whatever mode is saved. The message says to push `dev` first. The check comes after the one for non-doc files, because three existing cases of `branches-sync.test.ts` expect that message on a branch that carries unpushed `dev` code. What this check adds is the branch whose unpushed `dev` commits change only docs or ledgers
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: a local run keeps its record in the worktree and pushes nothing. The mode comes from the workflow's newest run, also when that run is done or failed, because `workflows fail` records the end first. A design or plan also pushes nothing when `inheritedDevCommits` finds unpushed `dev` commits on the branch, whatever mode is saved. A build with no saved mode pushes nothing. Debug and ship with no saved mode push as today, because only a run in `"pr"` mode gets past the lock (Task 3). Once #1375 has landed, the rule sits in its `saveRunRecord` for `fail` and `pause`. Its flag `--no-push` then goes from `pause`, together with the case `pause --no-push leaves the remote unchanged`. `fail` keeps the flag, because the Failure Path of build passes it. A build's other pushes (`branches push`, `roadmap mirror`, `prs open`, `runs dispatch`) are not part of this task: the workflow text guards them, as today
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: a saved mode with the source `coerced` does not count on a `LOCAL` run here either. `savedModeCounts` from Task 3 decides it, with the runtime from `classifyAt`, and the run is then one with no saved mode
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: when `inheritedDevCommits` cannot read `origin/dev`, a design or plan with no saved mode pushes nothing, logs why and does not stop with an error. With a saved `"pr"`, it pushes as today, because existing cases of `workflows.test.ts` run in such a clone
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: keep the `failure-handover` row that #1374 writes before the push decision, also for a local run that pushes nothing
  - **UPDATE:** `inheritedDevCommits` in `.bkit/core/engine/commands/workflow/worktrees.ts`: export it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `--push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not` gets a `runtime-resolved` row of its workflow with `landing: "pr"` in its status file, before the row of the run's end. This and the next eight lines change no assertion
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `handover --push commits the record when a copy entry points outside the checkout` gets the same row
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `--push commits the aborted subject, pushes, and links the handover in the comment` gets the same row in a new status file, because it writes none yet
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `exit 0, pushed → route stop, no message` gets the same row in a new status file, because it writes none yet
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route` gets the same row in a new status file, because it writes none yet
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `--push on dev refused keeps the record in the checkout and exits 10` gets the same row
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `--push commits and pushes the record on the feature branch without a handover` gets the same row for design, because its clone has no `origin/dev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `a failed run's new handover gets one failure-handover row`, which #1374 brings, gets the same row in the status file from which it pushes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `the push and the flush save the failure-handover row`, which #1374 brings, gets the same row for both of its builds
  - **DEPENDS ON:** 3, 4, 6
  - **DONE WHEN:** In every local case, the refs of the test remote are the same before and after. A failed published build still pushes its record. A failed local build with a new handover holds its `failure-handover` row. `branches land` also refuses a published design whose branch carries unpushed `dev` commits that change only docs, and the first test below covers it. The third test covers four runs. (1) After an earlier finished `"pr"` run on the same branch, a design that fails in its setup pushes nothing while the branch carries unpushed `dev` commits. (2) A local run that fails after its own close pushes nothing, also when its branch carries no unpushed `dev` commits. (3) A published run that fails after its own close still pushes its record. (4) A design with no saved mode pushes nothing in a clone without `origin/dev`. A setup that refuses is not a case here, because it prints no `worktreePath` and the Failure Path skips the handover. Every existing case of `workflows.test.ts` and of the describe `branches land` passes with no changed assertion. Each new test writes the real `workflow-done` or `workflow-failed` row before the command that would push
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land refuses a local run after its close is recorded and leaves origin/dev unchanged` fails on `origin/dev` holding the close commit, for a local run and for a published design whose branch carries an unpushed `dev` commit that changes only docs
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `a failed or paused local run leaves the remote unchanged, and a failed published build still pushes its record` fails on the feature branch of the local run being on the remote
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `a design that fails before its mode is saved keeps unpushed dev commits off the remote` fails on the feature branch being on the remote, with unpushed `dev` commits, also after an earlier finished published run, and in a clone without `origin/dev`; and on the branch of a local run that failed after its own close being on the remote. For contrast, the same case checks that a published run that failed after its own close pushes its record

<!-- bkit:task 9 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Workflow text, build, docs, manager prompts and the word count

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Hand the prompt and the mode through the start steps of all workflows
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, then the sections it names for workflows
  - **READ:** `.bkit/instructions.md`: the entries that `pnpm instructions:show --file` prints for each of the six files
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the lock call of Step 1 gets `--prompt-file="{SESSION_DIR}/prompt.md"`, and its `stop` route no longer gives a reason that fits only a busy lock. `worktrees setup` gets the same flag, and `--description-file` when an issue exists. Hold `landing` as `LANDING` and `landingSource` as `LANDING_SOURCE`, and pass both to `runtime row`. The line of Step 2 on a dirty or unpushed checkout no longer names `origin/dev`, because setup picks the start
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same changes as in design
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same changes as in design
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same changes as in design, without `--description-file` and without the line on a dirty checkout
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same changes as in debug. Setup and `runtime row` are in Step 1 there
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: in Step 2 (Dispatch), when the session prompt holds a `landing=` token, or a retired `publish=` token, add it as written to the dispatched command, so a retired token stops the dispatched run at its lock
  - **UPDATE:** `.bkit/instructions.md`: through `pnpm instructions:sync`, after its check without `--write` shows only these lines
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`: the changed lock line, and the `Route:` sentence that no longer ends with "because the other run is healthy and keeps its lock"
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: the quoted `runtime row --workflow=ship` line gets `--landing` and `--landing-source`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the changed render. The snapshots of design, plan, debug and ship beside it change too
  - **DEPENDS ON:** 3, 4, 6, 7
  - **DONE WHEN:** the audits below, `workflow-lock-snippet.integration.test.ts` and `hosts.test.ts` pass, the snapshots match, and `pnpm bkit:text:ceiling check` prints the new count of `workflows`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow hands the prompt file to locks acquire and worktrees setup` fails on the flag missing in all five files
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow saves the landing mode that setup printed` fails on `runtime row` having no `--landing`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-auto passes a landing token or a retired publish token to each of its five routes` fails on auto naming neither token
    - `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` `no start step names the branch a run starts from` fails on design, plan and build naming `origin/dev` in the line on a dirty or unpushed checkout. The fetch in Step 1 and the base of debug's leak check may name it

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Let build, close and summary read the saved mode, and remove the old setting
  - **UPDATE:** `closeEnding` in `.bkit/core/engine/commands/workflow/workflows.ts`: take `publish` from `savedLanding` for every workflow, write no `publish` for a run without a saved mode, and refuse the removed flag `--publish` as an unknown flag. `closeLocalDev` keeps reading the same field
  - **UPDATE:** `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the same, and remove its flag `--publish`
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: the comment on `publish` names all five workflows
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: the comment on `publish` names all five workflows
  - **DELETE:** `publishRoute` in `.bkit/core/engine/commands/workflow/status.ts`: with `PUBLISH_TOKEN` and the route fields `publish` and `publishSource`; `--prompt-file` of `status route` is for debug only
  - **DELETE:** `buildPublish` in `.bkit/core/engine/shared/settings.ts`: with `BuildPublish` and its default
  - **DELETE:** `buildPublishRemote` in `.bkit/core/engine/commands/workflow/repo.ts`: with `buildPublishLocal`; nothing reads them
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: remove the `status route` call of Step 2 and its warning. Steps 15 and 16 and Gate 16 use `LANDING` = local where they used `PUBLISH` = false. The Failure Path keeps its choice, and only the name changes: no `--push` (once #1375 has landed, `--no-push`) while `LANDING` is `local` or not held yet. Its reason names setup in place of `status route`. `LANDING` is held once setup has exited 0, so a setup that stops on a rebase conflict leaves it unheld, and that run pushes nothing, as today. Only the Decision Pause loses the choice between pushing and not pushing, because the mode is always saved by then and the command decides. Pass `--landing={LANDING}` to `branches sync --merge-docs` in Step 3 and to `branches anchor-read --against-dev-base` in Step 5
  - **UPDATE:** `.bkit/instructions.md`: through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the describe `build publish ending` and the two cases on the Failure Path read `LANDING`. Remove the two cases, and the Decision Pause half of the third, that `Sensitive-file changes` names
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: remove the describe `bkit status route --workflow=build publish`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/repo.test.ts`: remove the two cases on the `buildPublish` outputs. One existing case on the output of `repo info` also checks that neither key is printed
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: remove the cases on `build.publish`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the cases on `--publish` write a `runtime-resolved` row with the mode instead
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows-close.test.ts`: `records ending held and publish false on the workflow-done row` writes a `runtime-resolved` row with `landing: "local"` instead of passing the flag, and `refuses an unknown ending` drops its line on `--publish=maybe`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: the same
  - **UPDATE:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: the held build runs with `landing=local`, its status file holds a `runtime-resolved` row with `landing: "local"`, and `LANDING` replaces the placeholder `PUBLISH`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: remove the value `PUBLISH: "false"` in `fillLine`, and add `LANDING` only when a line that the test runs names it
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: the sample workflow text uses `LANDING` and no `--publish`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the changed render
  - **DEPENDS ON:** 3, 4, 8, 9, 10
  - **DONE WHEN:** a text search for `buildPublish`, `publishRoute`, `--publish`, `PUBLISH_SOURCE` and `build.publish` in `.bkit/core/engine` and `.bkit/core/workflows` finds only `convertBuildPublish`, its tests and the test of the refused flag; the Failure Path of `bkit-build.md` does not push while `LANDING` is `local` or not held yet; and `bkit repo info` prints neither `buildPublishRemote` nor `buildPublishLocal`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `close writes publish false on both rows of a local build` fails on the rows having no `publish`
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `close writes publish true for a published ship` fails on the rows having no `publish`
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `close refuses the retired publish flag` fails on the flag still being accepted
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `summary prints Publish: held for a local build` fails on the summary saying "Publish: pr"
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md holds and publishes by LANDING and names no PUBLISH` fails on `PUBLISH` being named
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md passes the landing mode to the docs merge and the plan age check` fails on both commands having no `--landing`

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Bring the docs in line
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: move **Publish resolution** to § Common Workflow Anatomy as **Landing resolution** for all workflows (order, coercion, saved mode, the `coerced` mode that does not count on a local run, retired token, the refusal of a published build or debug on a branch that a local run left, what `local` does not do yet). Change the **Worktree isolation** bullets, the `/bkit-build` row in § When to Run, **Published or held**, and the `runtime-resolved` row
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: `publish` on the `outcome` row
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the flags of `locks acquire`, `worktrees setup`, `runtime row`, `branches sync`, `branches anchor-read`, `workflows close` and `workflows summary`
  - **UPDATE:** `.bkit/core/.bkit/README.md`: the example of a held build and **Held build**
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: the two lines on `publish=true` and `publish=false`
  - **UPDATE:** `DETAILS.md`: the row on holding the push, **Build now, publish later** and the **Batch recipe**
  - **UPDATE:** `docs/observability.md`: § Local dev sync lines, § Runtime capability row and the sample arguments in § Harvest
  - **UPDATE:** `docs/testing.md`: the rows of the changed test files
  - **UPDATE:** `CHANGELOG.md`: one entry marked `BREAKING`. Its Upgrade Notes say that the upgrade converts the setting and that a prompt with `publish=` stops. They also say what design, plan, build, debug and ship each do in a repo converted to `"local"`, until #937 and #938 have landed and once they have, as the table in `Breaking Changes & Naming Review` does, and that `landing=pr` or `landing: "pr"` keeps the work on GitHub. #938 removes the part on the time before it, and nothing is released in between
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates.test.ts`: the DETAILS case expects `/bkit-build #N landing=local`
  - **DEPENDS ON:** 11
  - **DONE WHEN:** a text search for `publish=false`, `publish=true`, `build.publish` and `Publish resolution` in these docs finds only the changelog and the text on the retired token, and `pnpm bkit:lint:prose` passes
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Change the five `manage` files
  - **READ:** `.claude/commands/manage.md`: § Scope, § Contract, § Set up the run, § Route and start workers, § Workarounds, § Cloud builds
  - **UPDATE:** `.claude/commands/manage.md`: § Scope, both `Landing` lines: workflows run with `landing=local`, and builds with `landing=pr`
  - **UPDATE:** `.claude/commands/manage.md`: § Contract, **Workflow settings**: only `Landing` wins over its setting (`bkit.workflows.landing`)
  - **UPDATE:** `.claude/commands/manage.md`: § Set up the run, step 9: read **Landing resolution** in `.bkit/workflows.md` § Common Workflow Anatomy
  - **UPDATE:** `.claude/commands/manage.md`: § Route and start workers, step 10, the line on the issue link and the start command: `landing={local|pr}` in place of `publish={false|true}`, in this order, because `false` becomes `local` and `true` becomes `pr`
  - **UPDATE:** `.claude/commands/manage.md`: § Route and start workers, step 10, the line on the stop before remote close: `landing=local`. The stop stays until #937 has landed
  - **UPDATE:** `.claude/commands/manage.md`: § Workarounds, the worker line that forbids a push: `landing=local`, without the ban on `workflows handover --push` or on `fail` and `pause` without `--no-push`, because these commands push nothing once a local mode is saved, and the Failure Path of build passes `--no-push` before that. The ban on every other push stays
  - **UPDATE:** `.claude/commands/manage.md`: § Cloud builds, step 3: the `worktrees setup` command gets `--prompt-file` with a file that holds `landing=local`. Without it, setup resolves this repo's `"pr"` and refuses a branch that a local design or plan left with unpushed `dev` commits
  - **UPDATE:** `.claude/commands/manage.md`: § Cloud builds, step 4: `landing=local`, and the brief of a cloud build keeps `landing=local` in its start command too. The cloud run still uses `"pr"`, and saves it with the source `coerced`, so the resume on this computer holds the work
  - **UPDATE:** `.claude/commands/manage.md`: § Cloud builds, step 7: `landing=local`. Steps 4 and 7 are missing from the list in the comment of 26 December
  - **UPDATE:** `.cursor/commands/manage.md`: the same changes, in the same words
  - **UPDATE:** `.opencode/commands/manage.md`: the same changes, in the same words
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same changes, in the same words
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same changes, in the same words
  - **DEPENDS ON:** 9, 12
  - **DONE WHEN:** a text search for `publish=` and `build.publish` finds nothing in the five files, § Cloud builds names `landing=local` in steps 3, 4 and 7, and the changed lines are the same in all five
  - **TEST FIRST:** n/a — text that only an agent reads

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Check the conversion of this repo, and settle the word count
  - **READ:** `package.json`: it holds `landing: "pr"` since the commit in Group 1. This repo keeps `"pr"` until #938 has landed
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: after the text of Tasks 10 and 11 is final and before the gate of Group 3, run `lower` when the count of `workflows` fell. When it rose, run `update --reason`, show the printed counts, and run it again with `--approved` (and `--manager-issue 936` when the manager approves) only after the yes that the `Sensitive-file changes` entry describes
  - **DEPENDS ON:** 11, 12, 13
  - **DONE WHEN:** a second upgrade writes nothing and leaves `package.json` unchanged, `bkit check` reports no drift and no `bkit-landing-invalid`, `pnpm bkit:text:ceiling check` passes, and a run from the packed package in an empty folder converts a `package.json` with `build.publish.local: false` to `landing: "local"`
  - **TEST FIRST:** n/a — config and checks only, no behaviour change

<!-- bkit:task 14 end -->

<!-- bkit:group 3 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass. `bkit:gate:static` ends with the quick repo-rule tests (`bkit:test:rules`). The word limit test is not among them: it runs with the unit tests and in `bkit:gate:changed`.
- [ ] **Test Synchronization:** the test files of the table **Every place that names the old setting or token today** are changed or cleaned up.
- [ ] **Unit:** the changed `*.test.ts` files of Tasks 1, 3, 4, 5, 8, 9, 10 and 11 pass.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`):** real branches start from the right `dev` in both modes, against a real Git remote in a temporary folder.
- [ ] **Integration (`.bkit/core/engine/install/modules/core.integration.test.ts`):** each old shape converts once.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/workflows.integration.test.ts`):** the remote is the same before and after a failed or paused local run, and a failed published build still pushes its record.
- [ ] **Packed package:** `npm pack --ignore-scripts`, then `bkit install`, `bkit upgrade` and `bkit check` in an empty folder outside the repo.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Commit a small file on local `dev`, do not push it, and start `/bkit-plan` on a small issue with `landing=local`. The run shows one `Local dev:` line, and its worktree holds the file.
- [ ] **Step 2:** Commit a changed design on local `dev`, do not push it, and start `/bkit-plan` on its issue without a token. The run stops at Step 2 and names the design file.
- [ ] **Step 3:** Start `/bkit-build` with `publish=false`. The run stops in Step 1, names `landing=local`, and posts nothing on the issue.
- [ ] **Step 4:** Start `/bkit-ship` on any built issue with `landing=local`. The run stops in Step 1, names `landing=pr`, and posts nothing on the issue.
- [ ] **Step 5:** After the landing, start one managed run with `Landing: local` and look at a worker's brief. It says `landing=local`.
