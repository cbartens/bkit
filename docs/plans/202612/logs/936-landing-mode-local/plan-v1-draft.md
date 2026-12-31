# Landing Mode and Local Start Base Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

**Parent design:** [924-every-workflow-land-design.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202611/924-every-workflow-land-design.md)
**Workstreams:** WS-1, WS-2, WS-3
**Needed from other workstreams:** none. #849, the outside prerequisite of WS-2, has landed on local `dev` and is merged into this branch.
**Audit findings:** `friction-2` from `docs/audits/202612/friction.md`

Only `/bkit-build` can hold its work back from GitHub today, through `bkit.workflows.build.publish`. Design and plan always start from `origin/dev`, so they do not see what landed on local `dev`. In three recorded runs, a plan was written from an old design because the owner's revision was committed on local `dev` and not pushed (`friction-2`).

This plan gives all five workflows one setting, `landing`, and makes a local run start from local `dev`. It does not yet land anything on local `dev`: #937 and #938 do that, and all three reach consumers in one release.

**What the check of the November design against today's code changed:**

<!-- prettier-ignore -->
| Design or issue item | Today's code | This plan |
| --- | --- | --- |
| `landingRef` replaces one of `featureBase` and `cleanBase` (comment of 16 November) | `cleanBase` is gone from the engine. Only tests that check its absence name it. `featureBase` in `feature-base.ts` measures where a branch's own diff starts. | `landingRef` joins `featureBase`. That makes two names with two meanings, and nothing is replaced. |
| A new ahead and behind count | `local-dev.ts` (#849) already counts inside `bringLevel`. | Take that count out as a function of the same module, and use it twice. |
| Resolve the mode in Step 1 of each workflow | `worktrees setup` already runs in all five workflows and detects the runtime. | The setup command resolves the mode. No workflow gets a new command. |
| Stop at Step 1 on a `publish=` token | `locks acquire` prints `route: stop` with a `message`, and all five workflows follow it before any write. | Reuse that route. |
| `landingRef` at the clean-up proof and at `steps gate --ref=` | Both prove a landing. No local landing exists before #937. | Left to #937 and #938. |
| `outcome.publish` widens to all workflows | Build passes `--publish` by hand to two commands. | Both commands read the saved mode, and the flag goes. |
| `bkit repo info` prints `landing` | No workflow, prompt or script reads `buildPublishRemote` or `buildPublishLocal`. | Remove both outputs and add none. |
| A test that fails on each new `origin/dev` text | Twelve engine files name `origin/dev`, and most of them must (`960-publish-guard-scans-origin-dev`). | Left out, see Q3. |
| Not in the design: three more readers of the start point | `tests base`, `branches anchor-read --against-dev-base` and `branches sync --merge-docs` choose `origin/dev` when the two copies of `dev` have split. | They follow the run's mode (Task 8). Without that, a local run would merge or compare against the wrong `dev`. |
| Not in the design: a local run could still push | Setup's refusals are what keeps unpushed `dev` work out of a design or plan close today. | A local run pushes nothing (Task 9, Q1). |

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
2. A local run starts from your local `dev`, says in one line how far that is from `origin/dev`, and pushes nothing.
3. A run that goes to GitHub works as it does today, except that it stops when your local `dev` holds a newer version of its design than GitHub has.

**From the design, word for word:** The owner sets `workflows.landing` to `"local"` (in `package.json` under `bkit`, or in `.bkit/settings.json` if #1133 lands first), or puts `landing=local` in the prompt, and runs design, plan, build, debug and ship for a few issues in a row. Each run works in its own worktree, starts from the owner's local `dev` so it sees what landed earlier, and brings its result onto local `dev` as one commit; a build stays held on its branch until ship lands it. Nothing reaches GitHub until the owner pushes `dev` once for the batch, and that one push gets one pre-push hook run and one `dev` CI run.

### Success Criteria

The first two are criteria 2 and 3 of the design, word for word. The third is the issue's `Deliverable`, word for word. The last is the expected result of `friction-2`. Criteria 1, 4 and 5 of the design belong to #937, #938 and #939.

1. A local run for feature B starts from local `dev` and contains feature A's code, docs and ledger rows from A's earlier local ship, both when local `dev` is only ahead of `origin/dev` and when the two have split (one warning with the ahead and behind counts in the split case).
2. Without the setting or token, every workflow behaves exactly as today; cloud and Actions runs always use `"pr"`, whatever the setting or token says.
3. Every workflow (design, plan, build, debug, ship) resolves a landing mode once and freezes it for the run. The mode comes from a `landing=pr|local` token in the session prompt, else the one `bkit.workflows.landing` setting, else `"pr"`. Cloud and Actions runs always use `"pr"`. Install and upgrade convert the old `build.publish` setting and remove it. In local mode, every workflow cuts its branch from local `dev`, prints one line with how far local `dev` is ahead of or behind `origin/dev`, skips the unpushed-`dev` refusals, and drops the "publish `dev` first" narration. `/bkit-auto` passes a given token through to the workflow it delegates to. Published mode (`"pr"`), and a repo that sets nothing, behave exactly as today, with one exception: a run stops at its worktree setup when local `dev` holds a version of the feature's own design that `origin/dev` lacks. The message names the file and says to push `dev` or use `landing=local`.
4. `friction-2`: refuse when the feature's own design differs on local dev.

### Process Sketch

- **WHEN** a run starts with `landing=local` **→ THEN** its branch starts from local `dev`, one line gives the ahead and behind counts, and the mode is saved for the whole run.
- **WHEN** a run starts with no token and no setting **→ THEN** it behaves as today.
- **WHEN** a repo with `build.publish.local: false` upgrades **→ THEN** it holds `landing: "local"`, and `build.publish` is gone.
- **IF** the prompt still says `publish=false` **→ THEN** the run stops before it writes anything, and names `landing=local`.
- **IF** a `landing=pr` run would start from `origin/dev` while local `dev` holds a newer version of its design **→ THEN** it stops and names the file.
- **IF** a cloud run gets `landing=local` **→ THEN** it warns and uses `"pr"`.
- **IF** a local run fails, pauses or reaches a close that would push **→ THEN** GitHub stays unchanged.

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
| Mixed modes: a branch built or designed locally and then run with `landing=pr` | today's refusal of a branch carrying unpushed `dev` work applies, and its message names both ways out (push `dev`, or re-run with `landing=local`) (D-AS4). |
| A prompt still carries the retired `publish=true` or `publish=false` token | the run stops at Step 1 before any write and names the `landing=` token to use, so an old `publish=false` prompt never pushes. |
| `workflows.landing` holds any other value | it resolves `"pr"`, and `bkit check` reports `bkit-landing-invalid`. |
| Held feature branches | build holds, debug fixes the held branch and pushes nothing, only ship lands it. The debug and ship half belongs to #938. |
| The setting changes while a run is open | The saved mode wins, and one warning names both values. |
| A run that started before the upgrade is resumed | It has no saved mode, so the prompt and the setting decide. |
| A prompt holds two `landing=` tokens | The first one wins, as with `publish=` today. |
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
| A retired token prints `route: stop` and takes no lock | Unit | `.bkit/core/engine/commands/workflow/locks.test.ts` | 3 |
| The run's status row holds the mode and its source, and only the open run's row counts | Unit | `.bkit/core/engine/commands/workflow/runtime.test.ts` | 4 |
| `landingRef` maps the mode to `dev` or `origin/dev` | Unit | `.bkit/core/engine/commands/workflow/feature-base.test.ts` | 5 |
| The start line gives the ahead and behind counts and moves no branch | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 5 |
| A local run starts from local `dev` when it is ahead, when it has split, and in a host-made worktree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| Local setup of a branch that carries unpushed `dev` work is not refused, and the published refusal names `landing=local` | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| A resumed run keeps its saved mode; a run that sets nothing starts as today | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| A newer parent design that the issue names also stops a published run; a run that starts from local `dev` never stops on it | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 7 |
| The base test run of a local run uses local `dev` after a split | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 8 |
| The docs merge of a local run merges local `dev` | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 8 |
| The plan age check of a local run counts from local `dev` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 8 |
| A design or plan close of a local run is refused, and `origin/dev` does not move | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 9 |
| A failed or paused local run leaves the remote unchanged | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 9 |
| All five workflows hand the prompt to the lock and the setup, and save the mode | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| `/bkit-auto` passes a given `landing=` token to each of its five routes | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| Close and summary take `publish` from the saved mode | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 11 |
| `/bkit-build` holds and publishes by `LANDING`, and names no `PUBLISH` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes for a repo that uses bkit:**

- `bkit.workflows.build.publish` is gone. The next install or upgrade converts it.
- `publish=true` and `publish=false` in a prompt stop the run and name `landing=pr` or `landing=local`.
- In a repo converted to `"local"`, design and plan land on local `dev` and `/bkit-ship` stops opening pull requests, once #937 and #938 are in the same release. The Upgrade Notes say so.
- A `landing=pr` run can now stop at its worktree setup because of a newer design on local `dev`.
- `bkit workflows close` and `bkit workflows summary` no longer take `--publish`. `bkit status route` no longer prints `publish` and `publishSource`. `bkit repo info` no longer prints `buildPublishRemote` and `buildPublishLocal`.
- The advisories `bkit-build-publish-remote` and `bkit-build-publish-invalid` go. An `ignore` entry for them has no effect any more.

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
| `landingRef`, `landingRoute`, `retiredPublishToken`, `savedLanding`, `countDev`, `startLine`, `newerLocalDesign`, `convertBuildPublish`, `detectLanding`, `invalidLanding` | engine functions | see `Architecture & Component Changes` |
| `LANDING`, `LANDING_SOURCE` | placeholders in the workflows | the printed values |

**Every place that names the old setting or token today:**

<!-- prettier-ignore -->
| Group | Places | Task |
| --- | --- | --- |
| Setting, conversion, advisory | `shared/settings.ts`, `install/modules/core.ts`, `checks/before/repo.ts`, `checks/before/index.ts`, `commands/workflow/repo.ts`, `package.json` | 1, 2, 11, 14 |
| Commands | `commands/workflow/status.ts`, `workflows.ts`, `summary.ts`; the `publish` field in `ledgers/status.ts` and `ledgers/telemetry.ts` | 11 |
| Workflow text | `.bkit/core/workflows/bkit-build.md`, `.bkit/instructions.md` | 11 |
| Tests | `settings.test.ts`, `core.integration.test.ts`, `checks/before/repo.test.ts`, `status-holes.test.ts`, `commands/workflow/` `repo.test.ts`, `status.test.ts`, `summary.test.ts`, `workflows.test.ts`, `workflows-close.test.ts`, `tracker.integration.test.ts`; `audits/` `templates.test.ts`, `close-squash.integration.test.ts`, `workflow-shape.test.ts`; the snapshot `render/__snapshots__/bkit-build.none.txt` | 1, 2, 11, 12 |
| Docs | `.bkit/core/.bkit/` `README.md`, `pipeline.md`, `workflows.md`, `jsonl.md`, `cli.md`; `DETAILS.md`, `docs/observability.md`, `docs/testing.md` | 12 |
| Manager prompts | the five `manage` files, nine lines each | 13 |
| Rendered copies | `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md`, `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.bkit/` `README.md`, `pipeline.md`, `workflows.md`, `jsonl.md`, `cli.md`, and `dist/` | 14 |
| Left as they are | `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/audits/`, old plans and old changelog entries are history. `scripts/harvest/bkit-harvest.test.mjs` uses the token as sample chat text, and the script does not read it. | none |
| No hit | `.github/`, `.husky/`, `.codex/`, `.bkit/templates/`, `.bkit/shared/`, `README.md` and the cloud setup files | none |

**Sensitive-file changes:** every entry is **NOT YET APPROVED**.

- `.bkit/version` — the upgrade records the new hashes of the rendered copies. **NOT YET APPROVED**
- `package.json` — `bkit.workflows.build.publish` goes, `bkit.workflows.landing: "pr"` comes, and the two `comments` texts of `bkit.workflows` and `bkit.workflows.build` follow. No script changes. **NOT YET APPROVED**
- `scripts/gate/bkit-text-ceiling.json` — `workflows.ceiling` (59100 today) and its `reason` follow the new word count, because the check fails above and below the limit. The build text gets shorter and five start steps get a few words longer. A lower count is written with `lower`. A higher count needs the owner's yes to the exact number. **NOT YET APPROVED**
- `.bkit/core/engine/checks/before/repo.ts` and `.bkit/core/engine/checks/before/index.ts` — one advisory of `bkit check` takes the place of two. Neither blocks anything. **NOT YET APPROVED**
- `.bkit/core/engine/commands/workflow/worktrees.ts` — setup skips its refusals of unpushed `dev` work in local mode, and gets a new refusal for a newer design in published mode. **NOT YET APPROVED**
- `.bkit/core/engine/commands/workflow/branches.ts` and `.bkit/core/engine/commands/workflow/workflows.ts` — a new refusal: a local run pushes nothing. No existing refusal in these files is loosened. **NOT YET APPROVED**
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — the cases on `PUBLISH` check `LANDING` instead, and three cases are added. **NOT YET APPROVED**
- `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts`, `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`, `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`, `.bkit/core/engine/audits/templates/templates.test.ts` and `.bkit/core/engine/checks/status-holes.test.ts` — expected texts and sample commands follow the new flags. No check is dropped. **NOT YET APPROVED**

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Should a local run be stopped from pushing already now?** Today, the start of a design or plan refuses a branch that carries your unpushed `dev` commits. Local mode drops that refusal, as you decided. But the end of a design or plan still pushes to GitHub until #937 is built, and a failed design or plan pushes its branch. So for the time between this change and #937, a local design or plan could publish commits you had not pushed yet. → the owner decides
  - A) The commands themselves refuse to push for a local run — one small check in two places. A local design or plan that nobody stops before its end then ends as failed, with its work kept on its branch.
  - B) Rely on this repo staying on `"pr"` and on the manager's brief, which stops design and plan workers before their end — less code, but one forgotten line publishes your unpushed work.
  - Recommended: A) — `Decision order` step 2: B loosens a protection that exists today. It also serves the goal `Checks over instructions`.
  - Default if unanswered: the plan assumes A (Task 9).
  - In the code: `branches land` and the code that saves a failed or paused run, both reading the saved mode.
- **Q2 — Which designs count as "the feature's own design"?** `[check this first]` You decided that a run stops when local `dev` holds a newer version of its own design. A feature can have a design file with its own name, or it can be planned from the design of a larger parent feature that its issue links to. This issue is of the second kind: its design is the one of #924. The recorded problem (`friction-2`) is a plan that was written from an old design, and that happens in both cases. → the owner confirms
  - A) Both count: the design with the feature's own name, and the parent design its issue links to — a change to a shared parent design stops every feature planned from it until you push or use `landing=local`.
  - B) Only the design with the feature's own name — fewer stops, but a run planned from a parent design still works from the old text.
  - Recommended: A) — `Decision order` step 4, goal `Quality code out`: B leaves the recorded problem open for every feature that has a parent design.
  - Default if unanswered: the plan assumes A (Task 7).
- **Q3 — Should a test fail each time new engine code names `origin/dev`?** The issue asks for such a test, so that nobody forgets the local mode later. Twelve engine files name `origin/dev` today, and most of them have to, because they check what a push would publish. The test would need a list of allowed files, and it could not see a new mistake inside those files. → the owner decides
  - A) Leave the test out — the tests in Tasks 6 to 9 start real branches in both modes and fail when a start goes wrong.
  - B) Add the test with a list of allowed files — it catches a new file, and each correct new use needs an edit to the list.
  - Recommended: A) — `Decision order` step 6: fewer parts to maintain, and the tests of the behaviour catch more.
  - Default if unanswered: the plan assumes A (deferral row `936-oos-origin-dev-literal-audit`).
- **Assumption:** `[check this first]` The stop on a newer design covers the runs that cut or rebase a branch: design, plan and build. Ship and debug take a finished branch as it is and read no design from `dev`. A build that starts from local `dev`, as it does today while local `dev` is only ahead, already holds the newer design and does not stop. → If you want ship and debug to stop too, Task 7 gets two more cases.
- **Assumption:** #1375 lands first. Its `workflows fail` and `workflows pause` then replace `workflows handover --push`, and `saveRunRecord` holds the push. → If it lands later, Task 9 makes the same change in `handoverVerb`, and #1375 carries it over.
- **Assumption:** #1133 lands later, so the setting lives in `package.json`. → If it lands first, the conversion writes `.bkit/settings.json`, and `readBkitConfig` still hides the place from every reader.
- **Assumption:** #1004 lands later. Its plan resolves `publish` in one start command. → If it lands first, the calls of Task 10 move into that command. If it lands later, its plan has to take `landing` in place of `publish`.
- **Assumption:** Landing this change waits until no build is active. → If it does not, a running build stops at its summary, because the `--publish` flag it was told to use is gone.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **The smallest approach:** replace only the setting and the token, and leave every start on today's rule. It leaves out the start from local `dev`, the count line and the stop on a newer design, and it gives up success criterion 1 and `friction-2`. **Not taken:** the source design and the owner's rows `924-one-landing-setting-replaces-publish` and `936-published-mode-stops-on-a-newer-local-design` settle the larger scope.
- **Where the mode is resolved:** in `worktrees setup`, instead of a new command in Step 1. The setup already runs in all five workflows and already detects the runtime. `Decision order` step 4, goal `Engine over agents`.
- **How the retired token stops a run:** through the stop route of `locks acquire`, instead of a new check in each workflow. No workflow gains a branch. `Decision order` step 4, goal `Same job, same steps`.
- **How the mode reaches later commands:** they read the run's status row. Only the two build calls that name no status file get the flag `--landing={LANDING}`. Rejected: a second read of the setting, because an edit during a run could then change where the run lands. `Decision order` step 4, goal `Engine over agents`.
- **One function for both start questions (`featureBase` for all):** rejected. A diff range is a commit, and a start point is a branch. `Decision order` step 3.
- **Read an old `publish=false` as `landing=local`:** rejected. `.agents/rules.md` § bkit migrations allows no fallback to an old name in the engine. `Decision order` step 1.
- **Recommendation for #937:** it replaces the refusal in `branches land` (Task 9) by the local landing, and reads `landingRef` for the clean-up proof and the close gate. `Decision order` step 4, goal `Runs finish unattended`.
- **Recommendation for #938:** it owns the remaining `assertShipEligible` call in `branches sync --reconcile-feature`, which stops a local ship before any push until then. `Decision order` step 2.

## Out of Scope

The issue has no `Out of Scope` section. The first two rows come from the run's prompt.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| #937 (local landing target, close of design and plan) | `Exempt`: a local run can start and hold its work without it. Deferral `936-oos-local-landing-target`. | #937 |
| #938 (ship and debug in local mode) | `Exempt`: the start steps of both work, and the rest needs #937. Deferral `936-oos-ship-and-debug-in-local-mode`. | #938 |
| Batch push support | `Exempt`: the owner postponed it (`924-batch-push-support-postponed`). Deferral `936-oos-batch-push-support`. | #939 and #1389 |
| The test that fails on a new `origin/dev` text (WS-2) | `Exempt`: it serves no success criterion that Tasks 6 to 9 do not test. The owner decides in Q3. Deferral `936-oos-origin-dev-literal-audit`. | Q3 |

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

## Security & Privacy

None — no new routes, DB writes, secrets, or PII. Two points still matter:

- **User input:** the `landing=` token is read from the session prompt file only, never from issue, PR or comment text (`docs/security.md` § Untrusted Content & Prompt Injection). Only `pr` and `local` match. `--landing` and `--landing-source` are checked against their fixed values.
- **Publishing:** local mode drops refusals that keep unpushed commits off GitHub. Task 9 takes over that protection until #937 and #938 land, and `branches sync --reconcile-feature` still refuses such a ship.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. This plan adds no package.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` was run on 31 December 2026. It lists `lint-staged` 17.7.0 → 17.7.1, `oxlint` 1.98.0 → 1.99.0, `@types/node` 24.19.5 → 26.6.12, `cross-spawn` 7.1.2 → 8.0.0 and `vite` 6.4.6 → 8.4.5. None blocks this build. Node is v24.24.0 and pnpm is 10.34.9.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read: `924-one-landing-setting-replaces-publish`, `936-published-mode-stops-on-a-newer-local-design`, `924-batch-push-support-postponed`, `960-feature-base-start-commit`, `960-publish-guard-scans-origin-dev`, `715-build-publish-setting`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `wording-retired-prefix-of-new-text-and-loose-list-items`.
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
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first | covered | None. |
| Observability | `docs/observability.md` | yes | `docs/observability.md` § Local dev sync lines, § Runtime capability row | covered | Task 12 adds the start line and the two new row fields. |
| Deployments | `docs/deployments.md` | no — no CI, release or branch rule changes | text search for the old setting and token: no hit | covered | None. |
| Migrations | `docs/migrations.md` | yes | `docs/migrations.md` header rules, § Migrations | covered | Task 2 adds one row. |
| Data schema | `docs/data-schema.md` | no — the repo has no database | none | none | None. |
| Design system | `docs/design.md` | no — no UI | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

The repo has no database. The plan changes one setting in `package.json` and one row type of `status.jsonl`.

### Data Schema Usage

- **Input (Read):** `bkit.workflows.landing` in `package.json`; the `workflow-started` and `runtime-resolved` rows of the run's `status.jsonl`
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
| Stop before any write | `.bkit/core/engine/commands/workflow/locks.ts` | `grep -n 'route'` in `locks.ts`; `locks acquire` in all five workflow sources | `locks acquire` with `route` and `message` | EXTEND | One more reason to print `stop`. |
| Saved mode of a run | `.bkit/core/engine/commands/workflow/runtime.ts` | `grep -rln 'runtime-resolved' .bkit/core/engine` | `runtimeRow`, `latestRuntimeRow`, the verbs `row` and `assert` | EXTEND | Two fields and one reader. |
| Mode to ref | `.bkit/core/engine/commands/workflow/feature-base.ts` | `grep -rn 'cleanBase\|featureBase\|ORIGIN_DEV'` | `ORIGIN_DEV`; `featureBase` answers another question | EXTEND | `landingRef` next to `ORIGIN_DEV`. |
| Ahead and behind count | `.bkit/core/engine/commands/workflow/local-dev.ts` | `grep -rn 'left-right'` in `commands` | the count inside `bringLevel` | EXTEND | Taken out as `countDev`, with two callers. |
| Start base per mode, and the stop on a newer design | `.bkit/core/engine/commands/workflow/worktrees.ts` | callers of `devBase`, `worktreeBase`, `assertShipEligible`, `inheritedDevCommits` | the same functions | EXTEND | They take the mode. |
| Finding the feature's design | `.bkit/core/engine/commands/workflow/fids.ts` | `grep -n 'parentDesignLink\|designDoc'` | `parentDesignLink` reads the link; `designDoc` reads the working tree only | EXTEND | Setup reuses `parentDesignLink` and lists the design files of local `dev` with Git. |
| No push for a local run | `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'pushBranch\|pushOwnCommits\|pushToDev'`; the plan of #1375 | `landVerb`; the push in `handoverVerb` (`saveRunRecord` after #1375) | EXTEND | Both read the saved mode before they push. |

## Architecture & Component Changes

**Shape:** `worktrees setup` resolves the mode once and starts the branch from the matching `dev`. `runtime row` saves the mode. Everything after that reads the saved value.

**Ledger rows:** `936-landing-mode-resolved-once-in-worktree-setup`, `936-landingref-beside-featurebase`, `936-retired-publish-token-stops-before-the-lock`, `936-local-mode-starts-from-local-dev`, `936-publish-field-comes-from-the-saved-landing-mode`, `936-oos-local-landing-target`, `936-oos-ship-and-debug-in-local-mode`, `936-oos-batch-push-support`, `936-oos-origin-dev-literal-audit`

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
- `SEEDED_BKIT_DEFAULTS.workflows` gets `landing: "pr"`, and its `comments` say what both values do and that `"pr"` describes how code lands, because docs skip the pull request. The `publish` block and its text under `build.comments` go.

#### [MODIFY] `.bkit/core/engine/checks/before/repo.ts`, `.bkit/core/engine/checks/before/index.ts`

- **Existence Check:** both files exist.
- `detectLanding` with the id `bkit-landing-invalid` takes the place of `detectBuildPublish` and its two ids.

#### [MODIFY] `.bkit/core/engine/commands/workflow/repo.ts`

- **Existence Check:** the file exists.
- `repo info` no longer prints `buildPublishRemote` and `buildPublishLocal`.

### Resolving and saving the mode

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists.
- `landingRoute({ promptText, setting, runtime, saved })` returns `landing`, `landingSource` and `warning`. The order is: saved value, token, setting. A runtime other than `LOCAL` turns `"local"` into `"pr"` with the source `coerced`. A saved value that differs from a fresh result gives one warning naming both.
- `retiredPublishToken(promptText)` returns the message for a `publish=true` or `publish=false` token, else null.
- `publishRoute`, `PUBLISH_TOKEN` and the route fields `publish` and `publishSource` go. `status route --prompt-file` is for debug only.

#### [MODIFY] `.bkit/core/engine/commands/workflow/locks.ts`

- **Existence Check:** the file exists.
- `locks acquire --prompt-file=` prints `route: stop`, the message and `token: null` for a retired token, exits 1 and takes no lock.

#### [MODIFY] `.bkit/core/engine/commands/workflow/runtime.ts`

- **Existence Check:** the file exists.
- `runtime row` takes `--landing` and `--landing-source`, checks both and writes them. `runtime assert` prints them, or null for an older row.
- `savedLanding(rows, workflow)` returns the mode of the run that is still open, or undefined.

### Start of a run

#### [MODIFY] `.bkit/core/engine/commands/workflow/feature-base.ts`

- **Existence Check:** the file exists.
- `landingRef(mode)` returns `dev` or `origin/dev`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/local-dev.ts`, `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** both files exist.
- `countDev(root)` returns `ahead` and `behind`, and `bringLevel` calls it. `startLine(counts)` returns the one `Local dev:` sentence for the start of a run.
- `branchTree` moves from `worktrees.ts` to `lib.ts`, beside `resolveFeatureWorktree`. `worktrees.ts` can then import `local-dev.ts` without an import cycle. Its other caller is `branches.ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** the file exists.
- `worktrees setup` takes `--prompt-file` and, for design, plan and build, `--description-file`. It prints `landing` and `landingSource`, and logs the start line in local mode. It reads the saved mode from the status file in the feature's worktree, also for ship.
- `devBase` and `worktreeBase` take the mode. Local mode always returns `dev`. Published mode keeps today's choice and lines.
- Local mode skips both `assertShipEligible` calls in setup and both checks with `inheritedDevCommits`. In published mode, `inheritedDevRefusal` and `assertShipEligible` also name `landing=local`.
- `newerLocalDesign` runs in published mode for design, plan and build when the start is `origin/dev`, before any branch, worktree or rebase. It lists the feature's own design and the parent design, keeps each file that has a commit in `origin/dev..dev` and other content there, and exits with `EXIT_REFUSED`.
- The second `ORIGIN_DEV` constant goes; the file imports the one from `feature-base.ts`.

### Later readers of the mode

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`, `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** both files exist.
- `tests base` hands the saved mode to `devBase`. `branches sync --merge-docs` and `branches anchor-read --against-dev-base` take `--landing`, and `mergeDevDocs` takes the ref to merge.
- `landVerb` refuses a local run with `EXIT_LAND_STOPPED` before it pushes or commits.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** both files exist.
- `workflows close` and `workflows summary` read `publish` from the saved mode, and lose `--publish`.
- A failed or paused local run keeps its record in the worktree and pushes nothing. The same holds when no mode is saved yet, for build always, and for design and plan when the branch carries unpushed `dev` commits.

### Workflow sources and manager prompts

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md`, `bkit-auto.md`

- **Existence Check:** all six files exist.
- The start steps hand over the prompt file and the mode. Build reads `LANDING` in place of `PUBLISH`. Auto passes a token on.

#### [MODIFY] the five `manage` files

- **Existence Check:** `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md` exist.
- `publish=false` becomes `landing=local` in nine lines of each file. Task 13 names them.

### What #937 and #938 find ready

`landingRef`, the saved mode with `savedLanding`, `countDev`, and `publish` on the rows of all five workflows. Nothing else is prepared for them.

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
| The two build cases in `workflow-shape.test.ts` on an unset `PUBLISH`, and the describe `bkit status route --workflow=build publish` in `status.test.ts` | the cases of Tasks 3, 9 and 11 | DELETE | They test removed text and a removed route. |
| The second `ORIGIN_DEV` in `worktrees.ts` | `ORIGIN_DEV` in `feature-base.ts` | DELETE | One constant. |
| `--no-push` of `workflows fail` and `workflows pause` (#1375, not in this branch yet) | the saved mode | DELETE | Build was its only caller. The `manage` line that names it changes in Task 13. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/migrations.md` | One row for `convertBuildPublish`, up to 6.4.x (Task 2) |
| `.bkit/core/.bkit/workflows.md` | **Publish resolution** becomes **Landing resolution** for all workflows and moves to § Common Workflow Anatomy; the Worktree isolation bullets say what each mode starts from; the `/bkit-build` row, **Published or held** and the `runtime-resolved` row follow (Task 12) |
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
  - **DONE WHEN:** `readBkitConfig` returns `landing`, and `bkit check` reports `bkit-landing-invalid` for `landing: "remote"` and nothing for `"pr"`, `"local"` or a missing key
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `defaults landing to pr` fails on `landing` being undefined
    - `.bkit/core/engine/shared/settings.test.ts` `reads landing local and resolves any other value to pr` fails on `landing` being undefined for `"local"`
    - `.bkit/core/engine/checks/before/repo.test.ts` `an invalid landing value is reported as bkit-landing-invalid and resolves to pr` fails on the advisory being missing
    - `.bkit/core/engine/checks/before/repo.test.ts` `a valid or absent landing value is not reported` fails on `detectLanding` not existing

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Convert the old setting on install and upgrade
  - **READ:** `docs/migrations.md`: the header rules
  - **READ:** `pruneMinPushPaths` in `.bkit/core/engine/install/modules/core.ts`: the shape of a conversion of `package.json`
  - **UPDATE:** `seedCorePackageJsonScripts` in `.bkit/core/engine/install/modules/core.ts`: call the new function `convertBuildPublish` after `migrateBkitLayout` and before `seedBkitDefaults`. `publish.local: false` becomes `landing: "local"`, any other value of an existing `publish` becomes `landing: "pr"`, an existing `landing` stays, and `build.publish` is removed. It writes one log line and honours a dry run
  - **UPDATE:** `SEEDED_BKIT_DEFAULTS` in `.bkit/core/engine/install/modules/core.ts`: `workflows.landing: "pr"` with its text in the `comments` of `workflows`; remove `workflows.build.publish` and its part of the build `comments`
  - **UPDATE:** `docs/migrations.md`: one row for `convertBuildPublish`, releases up to 6.4.x
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: remove the four cases on seeding and keeping `build.publish`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** every old shape in the tests ends without `build.publish` and with the right `landing`, a second run writes nothing, a dry run reports the same write and changes no file, and the register has the row
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `converts publish.local false to landing local and removes publish` fails on `landing` being absent
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `converts every other publish shape to landing pr` fails on `build.publish` still being there
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `keeps an existing landing value while it removes publish` fails on `build.publish` still being there
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `a second run after the landing conversion writes nothing` fails on the first run leaving no `landing`
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `seeds landing pr on install` fails on the seeded settings having no `landing`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Resolve the mode, and stop on a retired token
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection
  - **READ:** `publishRoute` in `.bkit/core/engine/commands/workflow/status.ts`: the order and the coercion to keep
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: add `landingRoute` (saved value, then token, then setting; a runtime other than `LOCAL` turns `"local"` into `"pr"` with the source `coerced` and a warning) and `retiredPublishToken`, whose message names `landing=pr` for `publish=true` and `landing=local` for `publish=false`
  - **UPDATE:** `locksCommand` in `.bkit/core/engine/commands/workflow/locks.ts`: the verb `acquire` gets the flag `--prompt-file`. A retired token prints `route: stop`, the message and `token: null`, exits 1 and takes no lock. The output and exit texts say so
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `landingRoute` returns the mode, its source and at most one warning, and `locks acquire` leaves no lock file behind for a retired token
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `landingRoute reads the token, then the setting, then pr` fails on `landingRoute` not existing
    - `.bkit/core/engine/commands/workflow/status.test.ts` `landingRoute turns local into pr with a warning on a run that is not LOCAL` fails on `landingRoute` not existing
    - `.bkit/core/engine/commands/workflow/status.test.ts` `landingRoute keeps the saved mode and names both values when they differ` fails on `landingRoute` not existing
    - `.bkit/core/engine/commands/workflow/status.test.ts` `retiredPublishToken names the landing token to use for publish=true and publish=false` fails on `retiredPublishToken` not existing
    - `.bkit/core/engine/commands/workflow/locks.test.ts` `a retired publish token prints route stop, names landing=local and takes no lock` fails on the flag `--prompt-file` being refused with no route
    - `.bkit/core/engine/commands/workflow/locks.test.ts` `a prompt with a landing token takes the lock` fails on the flag `--prompt-file` being refused

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Save the mode in the run's status row
  - **READ:** `docs/observability.md`: § Runtime capability row
  - **UPDATE:** `runtimeRow` in `.bkit/core/engine/commands/workflow/runtime.ts`: both fields on the row. The verb `row` gets `--landing` and `--landing-source` with their fixed values, and the verb `assert` prints both (null for a row without them)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runtime.ts`: add `savedLanding(rows, workflow)`, which reads the newest row of the run that is still open. A row before the last `workflow-started`, or of a run that is done or failed, does not count
  - **DONE WHEN:** a row written with both flags reads back through `runtime assert`, and an older row without the fields still passes `runtime assert`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `row saves landing and landingSource, and assert prints them` fails on the flag `--landing` being refused
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `row refuses another landing value and names the two valid ones` fails on the message naming an unknown flag instead of `pr` and `local`
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `assert prints a null landing for a row without one` fails on the output having no `landing`
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `savedLanding reads only the run that is still open` fails on `savedLanding` not existing

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Add `landingRef`, the shared count and the start line
  - **READ:** `docs/architecture.md`: § File placement
  - **UPDATE:** `.bkit/core/engine/commands/workflow/feature-base.ts`: add `landingRef(mode)`, which returns `dev` or `ORIGIN_DEV`. The file header names both questions. `featureBase` stays as it is
  - **UPDATE:** `bringLevel` in `.bkit/core/engine/commands/workflow/local-dev.ts`: take the `rev-list --left-right --count` call out as the exported `countDev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/local-dev.ts`: add `startLine`, for example `Local dev: 2 ahead / 1 behind origin/dev — this run starts from local dev.`, with one wording each for level, ahead, behind and split
  - **UPDATE:** `branchTree` in `.bkit/core/engine/commands/workflow/worktrees.ts`: move it to `.bkit/core/engine/commands/lib.ts`, and change its imports in `local-dev.ts` and `.bkit/core/engine/commands/workflow/branches.ts`
  - **DONE WHEN:** `local-dev.ts` holds the only ahead and behind count and imports nothing from `worktrees.ts`, and every existing test of `syncLocalDev` passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/feature-base.test.ts` `landingRef maps local to dev and pr to origin/dev` fails on `landingRef` not existing
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `countDev counts ahead and behind and moves no branch` fails on `countDev` not existing
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `startLine says level, ahead, behind or both counts on a split` fails on `startLine` not existing

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: The start from local `dev`

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Start a run from the `dev` of its mode
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **UPDATE:** `setup` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the flag `--prompt-file`; resolve the mode with `landingRoute`, `detect` and `savedLanding`; print `landing` and `landingSource`; log the warning, and in local mode the `startLine`. The saved mode comes from the status file in the feature's worktree, also for ship
  - **UPDATE:** `devBase` in `.bkit/core/engine/commands/workflow/worktrees.ts`: take the mode. Local mode returns `dev` and logs none of today's lines on `origin/dev`. Published mode keeps its choice and its lines
  - **UPDATE:** `worktreeBase` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the same for design and plan
  - **UPDATE:** `addWorktree` in `.bkit/core/engine/commands/workflow/worktrees.ts`: a new branch in local mode starts from `refs/heads/dev`. The part of `setup` that adopts a worktree the host made does the same for a new branch. Without a local `dev`, setup exits with `EXIT_REFUSED`
  - **UPDATE:** `assertShipEligible` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the message also names `landing=local`. `setup` skips both of its calls in local mode
  - **UPDATE:** `inheritedDevRefusal` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the message also names `landing=local`. `setup` skips both checks that lead to it in local mode
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: import `ORIGIN_DEV` from `feature-base.ts` and remove the local constant. The help of `baseRef` and of exit 7 follows
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** a local run of each workflow starts from local `dev` or keeps its branch, a resume keeps the saved mode, and every existing test of `setup` that passes no token stays green
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local starts a plan branch from local dev while it is ahead, and prints the count` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local starts a build branch from local dev after a split, and prints both counts` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local starts a new branch in a host-made worktree from local dev` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local resumes a design branch that carries unpushed dev work` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local sets up a ship of a branch that carries unpushed dev work` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a resumed run keeps its saved landing mode and names both values` fails on the output having no `landing`
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `landing=local on a CI run starts from origin/dev with a warning` fails on the flag `--prompt-file` being refused
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without a setting or token prints landing pr and keeps its start` fails on the output having no `landing`
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `the refusal of unpushed dev work names landing=local` fails on the message naming only the way by hand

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
  - **UPDATE:** `syncVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: `--landing` with `--merge-docs`; local mode merges `dev`
  - **UPDATE:** `anchorReadVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: `--landing` with `--against-dev-base`
  - **DEPENDS ON:** 6
  - **DONE WHEN:** after a split, all three commands use local `dev` for a local run, and `origin/dev` as today without the mode
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `a local run reads its base from local dev after a split` fails on the base being the older meeting point with `origin/dev`
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `--merge-docs with landing local merges local dev and not origin/dev` fails on the flag `--landing` being refused
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--against-dev-base with landing local counts from local dev after a split` fails on the flag `--landing` being refused

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Keep a local run from pushing
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: a run whose saved mode is `local` stops with `EXIT_LAND_STOPPED` before any commit, push or pull request. The message says that this version cannot land a design or plan on local `dev`, that the branch is kept, and that a push of `dev` and a run with `landing=pr` land it
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: a local run keeps its record in the worktree and pushes nothing. With no saved mode yet, the same holds for build, and for design and plan when `inheritedDevCommits` finds unpushed `dev` commits on the branch. Once #1375 has landed, the rule sits in its `saveRunRecord` for `fail` and `pause`, and the flag `--no-push` goes
  - **UPDATE:** `inheritedDevCommits` in `.bkit/core/engine/commands/workflow/worktrees.ts`: export it
  - **DEPENDS ON:** 4, 6
  - **DONE WHEN:** in every local case the refs of the test remote are the same before and after, and a published run still pushes its record
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land refuses a local run and leaves origin/dev unchanged` fails on `origin/dev` holding the close commit
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `a failed or paused local run leaves the remote unchanged` fails on the feature branch being on the remote
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `a design that fails before its mode is saved keeps unpushed dev commits off the remote` fails on the feature branch being on the remote

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Hand the prompt and the mode through the start steps of all workflows
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply, then the sections it names for workflows
  - **READ:** `.bkit/instructions.md`: the entries that `pnpm instructions:show --file` prints for each of the six files
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the lock call of Step 1 gets `--prompt-file="{SESSION_DIR}/prompt.md"`, and its `stop` route no longer gives a reason that fits only a busy lock. `worktrees setup` gets the same flag, and `--description-file` when an issue exists. Hold `landing` as `LANDING` and `landingSource` as `LANDING_SOURCE`, and pass both to `runtime row`. The line of Step 2 on a dirty or unpushed checkout no longer names `origin/dev`, because setup picks the start
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same changes as in design
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same changes as in design
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same changes as in design, without `--description-file` and without the line on a dirty checkout
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same changes as in debug. Setup and `runtime row` are in Step 1 there
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: in Step 2 (Dispatch), when the session prompt holds a `landing=` token, add it to the dispatched command
  - **UPDATE:** `.bkit/instructions.md`: through `pnpm instructions:sync`, after its check without `--write` shows only these lines
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`: the changed lock line
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the changed render. The snapshots of design, plan, debug and ship beside it change too
  - **DEPENDS ON:** 3, 4, 6, 7
  - **DONE WHEN:** the audits below pass, the snapshots match, and `pnpm bkit:text:ceiling check` prints the new count of `workflows`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow hands the prompt file to locks acquire and worktrees setup` fails on the flag missing in all five files
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow saves the landing mode that setup printed` fails on `runtime row` having no `--landing`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-auto passes a landing token to each of its five routes` fails on auto naming no `landing=` token
    - `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` `no start step names the branch a run starts from` fails on design, plan and build naming `origin/dev` there

<!-- bkit:task 10 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Build, docs, manager prompts and the rendered copies

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Let build, close and summary read the saved mode, and remove the old setting
  - **UPDATE:** `closeEnding` in `.bkit/core/engine/commands/workflow/workflows.ts`: take `publish` from `savedLanding` for every workflow, write no `publish` for a run without a saved mode, and remove the flag `--publish`. `closeLocalDev` keeps reading the same field
  - **UPDATE:** `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the same, and remove its flag `--publish`
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: the comment on `publish` names all five workflows
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: the comment on `publish` names all five workflows
  - **DELETE:** `publishRoute` in `.bkit/core/engine/commands/workflow/status.ts`: with `PUBLISH_TOKEN` and the route fields `publish` and `publishSource`; `--prompt-file` of `status route` is for debug only
  - **DELETE:** `buildPublish` in `.bkit/core/engine/shared/settings.ts`: with `BuildPublish` and its default
  - **DELETE:** `buildPublishRemote` in `.bkit/core/engine/commands/workflow/repo.ts`: with `buildPublishLocal`; nothing reads them
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: remove the `status route` call of Step 2 and its warning. Steps 15 and 16, Gate 16 and the Decision Pause use `LANDING` = local where they used `PUBLISH` = false. The Failure Path and the Decision Pause lose the choice between pushing and not pushing, because the command decides. Pass `--landing={LANDING}` to `branches sync --merge-docs` in Step 3 and to `branches anchor-read` in Step 4
  - **UPDATE:** `.bkit/instructions.md`: through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the describe `build publish ending` reads `LANDING`; remove the two cases on a push with an unset `PUBLISH`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: remove the describe `bkit status route --workflow=build publish`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/repo.test.ts`: remove the two cases on the `buildPublish` outputs
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: remove the cases on `build.publish`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the cases on `--publish` write a `runtime-resolved` row with the mode instead
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: the same
  - **UPDATE:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: the held build runs with `landing=local`
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: the sample workflow text uses `LANDING` and no `--publish`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the changed render
  - **DEPENDS ON:** 3, 4, 8, 9, 10
  - **DONE WHEN:** a text search for `buildPublish`, `publishRoute`, `--publish`, `PUBLISH_SOURCE` and `build.publish` in `.bkit/core/engine` and `.bkit/core/workflows` finds only `convertBuildPublish` and its tests
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `close writes publish false on both rows of a local build` fails on the rows having no `publish`
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `close writes publish true for a published ship` fails on the rows having no `publish`
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `close refuses the retired publish flag` fails on the flag still being accepted
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `summary prints Publish: held for a local build` fails on the summary saying "Publish: pr"
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md holds and publishes by LANDING and names no PUBLISH` fails on `PUBLISH` being named

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Bring the docs in line
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: move **Publish resolution** to § Common Workflow Anatomy as **Landing resolution** for all workflows (order, coercion, saved mode, retired token, what `local` does not do yet). Change the **Worktree isolation** bullets, the `/bkit-build` row in § When to Run, **Published or held**, and the `runtime-resolved` row
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: `publish` on the `outcome` row
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the flags of `locks acquire`, `worktrees setup`, `runtime row`, `branches sync`, `branches anchor-read`, `workflows close` and `workflows summary`
  - **UPDATE:** `.bkit/core/.bkit/README.md`: the example of a held build and **Held build**
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: the two lines on `publish=true` and `publish=false`
  - **UPDATE:** `DETAILS.md`: the row on holding the push, **Build now, publish later** and the **Batch recipe**
  - **UPDATE:** `docs/observability.md`: § Local dev sync lines, § Runtime capability row and the sample arguments in § Harvest
  - **UPDATE:** `docs/testing.md`: the rows of the changed test files
  - **UPDATE:** `CHANGELOG.md`: one entry marked `BREAKING`. Its Upgrade Notes say that the upgrade converts the setting, that a prompt with `publish=` stops, and that `/bkit-ship` in a repo converted to `"local"` lands on local `dev` and stops opening pull requests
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
  - **UPDATE:** `.claude/commands/manage.md`: § Route and start workers, step 10, the line on the stop before remote close: `landing=local`. The stop stays until #937 has landed
  - **UPDATE:** `.claude/commands/manage.md`: § Workarounds, the worker line that forbids a push: `landing=local`, without the ban on `workflows handover --push` or on `fail` and `pause` without `--no-push`, because the commands keep a local run from pushing
  - **UPDATE:** `.claude/commands/manage.md`: § Cloud builds, steps 4 and 7: `landing=local`. These two places are missing from the list in the comment of 26 December
  - **UPDATE:** `.cursor/commands/manage.md`: the same changes, in the same words
  - **UPDATE:** `.opencode/commands/manage.md`: the same changes, in the same words
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same changes, in the same words
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same changes, in the same words
  - **DEPENDS ON:** 9, 12
  - **DONE WHEN:** a text search for `publish=` and `build.publish` finds nothing in the five files, and the changed lines are the same in all five
  - **TEST FIRST:** n/a — text that only an agent reads

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Convert this repo, and render every copy
  - **UPDATE:** `package.json`: through `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which converts it to `landing: "pr"`. This repo keeps `"pr"` until #938 has landed
  - **UPDATE:** `.bkit/version`: through the same upgrade, which also renders the copies in `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/` and `.bkit/`
  - **UPDATE:** `dist/cli.js`: through `pnpm build`, with every other file in `dist/`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `lower` when the count of `workflows` fell. When it rose, show the owner the number and wait for the yes
  - **DEPENDS ON:** 11, 12, 13
  - **DONE WHEN:** a second upgrade writes nothing, `bkit check` reports no drift and no `bkit-landing-invalid`, `pnpm bkit:text:ceiling check` passes, and a run from the packed package in an empty folder converts a `package.json` with `build.publish.local: false` to `landing: "local"`
  - **TEST FIRST:** n/a — generated files and config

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

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Test Synchronization:** the test files of the table **Every place that names the old setting or token today** are changed or cleaned up.
- [ ] **Unit:** the changed `*.test.ts` files of Tasks 1, 3, 4, 5, 8, 9, 10 and 11 pass.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`):** real branches start from the right `dev` in both modes, against a real Git remote in a temporary folder.
- [ ] **Integration (`.bkit/core/engine/install/modules/core.integration.test.ts`):** each old shape converts once.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/workflows.integration.test.ts`):** the remote is the same before and after a failed or paused local run.
- [ ] **Packed package:** `npm pack --ignore-scripts`, then `bkit install`, `bkit upgrade` and `bkit check` in an empty folder outside the repo.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Commit a small file on local `dev`, do not push it, and start `/bkit-plan` on a small issue with `landing=local`. The run shows one `Local dev:` line, and its worktree holds the file.
- [ ] **Step 2:** Commit a changed design on local `dev`, do not push it, and start `/bkit-plan` on its issue without a token. The run stops at Step 2 and names the design file.
- [ ] **Step 3:** Start `/bkit-build` with `publish=false`. The run stops in Step 1, names `landing=local`, and posts nothing on the issue.
- [ ] **Step 4:** After the landing, start one managed run with `Landing: local` and look at a worker's brief. It says `landing=local`.
