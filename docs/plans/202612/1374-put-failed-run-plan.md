# Put the failed run's handover into the next run's input Implementation Plan

## Context

A failed build or ship writes a handover, but no later run reads it, so `/bkit-debug` or a rerun has to work out again what was tried.
`bkit workflows input` will add the newest current handover to the input file that the run's helpers already read (#1374).

## Narrative

When a build or ship fails, it writes a handover and names `/bkit-debug` as the next step. Debug then takes over, but it never sees that handover. It has to work out again what was tried, what failed and what must not be rolled back. The same holds for a workflow that is simply run again after it failed. This issue puts the handover into the input file of the next run (`{workflow}-input-{n}.md`), which the helpers of that run already read.

**The input file changes here, and bkit records which run wrote a handover.** When a handover is written, and by which workflow, is #1375.

**Decided by the owner on 28 December 2026:** the handover goes into the input file (`debug-input-{n}.md` after a failed build or ship).

**Decided by the owner on 30 December 2026** ("Q79 A, Q80 B"; this plan is the one place that names both answers):

- **Q79 A:** both findings of the security review are fixed in this build (TASK 9 and TASK 10).
- **Q80 B:** bkit records in `status.jsonl` which run a failure handover belongs to, and the code that judged this by dates goes (TASK 7 and TASK 8). A handover of a run that failed before this change is left out.

## Success Criteria

- After a failed run with a handover, the next run's input file holds that handover word for word, under a heading with its path and date.
- A handover that is out of date is left out: the newest finished run ended well, or no `failure-handover` row says that the failed run wrote it.
- A run with no handover to read gets the same input file as today.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The newest finished run in `status.jsonl` ended with `workflow-done` | No handover is added, even if an old file is still there. |
| The newest finished run failed, but wrote no handover, and an older handover is still there | It is left out, because no `failure-handover` row says that the failed run wrote it. |
| The same workflow failed and runs again (debug after debug, plan after plan) | Its handover is added in the same way. |
| The owner stopped a workflow, and its run is still open | No handover is added. That workflow resumes from its step log. |
| Ship failed, and its handover and failure row are on `dev` but not on the branch of the next run | Both are read from `origin/dev`. |
| `origin/dev` cannot be read | The file is written without the handover, and a log line says so. The run does not stop. |
| A run stopped at a question, was resumed and then failed without a new handover | The old stop text is left out. |
| An old handover is first committed, or copied to `dev`, during or after the run that failed | It is left out. No commit date is read. |
| The failed run has no start row of its own | Its handover is added only when a `failure-handover` row follows its failure row, before the next start of that workflow. It does not hide the newest run that opened: when that run failed and recorded a handover, both are added, each under its own path and time. |
| The `failure-handover` row holds no readable time | It is left out, and one log line says so. The run does not stop. |
| A later run of the same workflow stopped and rewrote the file | It is left out. |
| A new build start moved the failed build's handover to `build-run-{n}/` | It is read from there. |
| The clone is shallow | The handover is judged as in a full clone. |
| The run failed before bkit wrote `failure-handover` rows | No handover is added. The owner accepted this. |
| `bkit workflows handover` runs twice for one failure, for example after exit 80 | One row is written. |
| The handover is a symbolic link, or resolves outside the checkout | It is left out, and one log line names the file. The run does not stop. |
| The handover quotes output from an outside party | A fixed line before its text marks quoted output as untrusted. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| the next input leaves out the handover of a stop that the failed run resumed from | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| the next input leaves out an earlier run's handover that was committed during the failed run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| the next input leaves out a handover when the failed run has no start row of its own | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| A failed run's new handover gets one `failure-handover` row, a repeated call adds none, and an old text gets none | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| The row is part of what the push and the flush save, and a `question-handover` row carries the `blob` of its handover | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| The input takes a handover only by the failed run's own row, from the working tree, from `origin/dev` and from `build-run-{n}/` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| The next input holds the handover that the real `workflows handover` recorded, also in a clone of depth 1 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| the next input keeps the failed run's handover after a later stop that wrote none | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| the next input leaves out a handover that is a link out of the checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| the handover section says its quoted output is untrusted and does not override the owner | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| the next input holds the handover of a run that failed before its start row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 12 |
| the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 12 |
| a new handover gets its failure-handover row when Git hides untracked files | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 13 |
| the handover heading prints its row's time in one fixed form | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 14 |
| the next input keeps a failed run's handover when the runs after it never opened | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| the next input holds the handover of a run that failed before its start row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| the next input leaves out a handover when the failed run has no start row of its own | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| the next input obeys no Git settings from the feature's log folder | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 16 |
| a step's base obeys no Git settings from the feature's log folder | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 17 |
| a step's base is found in a linked worktree and in a submodule's checkout | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 17 |
| repo info takes no folder inside the checkout for a repository | Unit | `.bkit/core/engine/commands/workflow/repo.test.ts` | 17 |
| repo info keeps the Git settings that the environment already holds | Unit | `.bkit/core/engine/commands/workflow/repo.test.ts` | 17 |
| a commit hook does not see the settings of bkit's own Git calls | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 17 |
| Take over the push and the flush save the failure-handover row from TASK 7 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| the listing for the shell starts no configured command | Integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 19 |
| the keys file is not written in a folder that is its own Git folder and does not ignore it | Unit | `.bkit/core/engine/install/cloud-env.test.ts` | 19 |
| refuses an invocation whose log folder is a Git folder with its own work tree | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 19 |
| rebuilds no receipt from a log folder that is a Git folder with its own work tree | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 19 |

The three rows of TASK 3 are gone, because TASK 8 removes the shallow-clone rule and its tests (Q80 B).

## Out of Scope

- When a handover is written, and how it is saved and posted. That is #1375. Neither issue has to wait for the other: this one works with the handovers of today, and TASK 7 only adds one row to the record that is saved with them. #1375 later moves that writer into `workflows fail`.
- A workflow that resumes its own run. It reads its step log, not a handover (the owner's decision of 28 December 2026).

## Breaking Changes & Naming Review

No breaking change. The new names are:

- the input-file section `Handover — {path} — written {at}`, where `at` is the time in the `failure-handover` row
- the `status.jsonl` row type `failure-handover`, with the fields `type`, `workflow`, `at`, `handover` and `blob`
- the field `blob` on the `question-handover` row

This build removes only code and tests that it added itself (`Supersession Inventory`). `fold` skips a row type it does not know, and `bkit workflows waiting` and the cloud context step need no change. The step minutes skip only the row types in `MARK_ROWS`, so TASK 7 adds the new one there.

**Sensitive-file changes:**

- `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md`: only the one sentence at the `workflows input` step that lists what the input file holds, which now also names the handover.
- The installed copies that `upgrade` renders of those five: `.claude/commands/`, `.cursor/commands/`, `.opencode/commands/` (`bkit-{design,plan,build,debug,ship}.md` in each), `.agents/skills/` and `.agents/plugins/bkit/skills/` (`bkit-{design,plan,build,debug,ship}/SKILL.md` in each): the same sentence.
- `scripts/gate/bkit-text-ceiling.json`: the `workflows` ceiling and its reason, only by the words those five sentences add. The record stands at 59159 now; the wording in TASK 1 adds 20.

The run's `Session Prompt` records the owner's "Q6 A" (29 December 2026) for the workflow sentences and their copies, and lets the manager approve a word raise that comes only from them. Approved list: https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472. Any other protected edit is reported with the file, the exact change and the reason, and is not made.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** `inputVerb` adds one section, and one sentence in each of five workflows says so. It leaves out any change to when a handover is written (#1375), and gives up nothing the issue asks for. **Smallest fix**, as the issue words it: "The handover goes into a file that the helpers already read, so no helper prompt and no `Read` line changes. The other way was to name the handover in the `Read` lines of the steps that need it. It would leave the choice of a current handover to each agent, and would not find one that is only on `dev`."
- **How it was found:** "Found while aligning the two handovers in #1366: the workflow and the engine were searched for a reader of the handover, and there is none. The missing section was then confirmed in the files of a real run (#826)."
- **Rejected: judge by dates which run wrote the handover (Q80 A).** The first three groups did this with the file time, the commit date and the shallow boundary. A date says when a text was saved, not which run wrote it, so each case (a resumed stop, a late commit, a copy on `dev`, a moved file, a shallow clone) needed its own rule. One row written with the handover answers the question directly.
- **Rejected: fetch inside `workflows input`.** All five workflows already run `bkit repo info --fetch` before this step, so the verb reads the local `origin/dev` ref and adds no network call (step 4, goal: Fewer tokens; a failed fetch would add a stop, against Runs finish unattended).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | § Package boundaries | covered | None. The change stays in `.bkit/core/engine/commands/`. |
| technology | `docs/technology.md` | yes | § Conventions | covered | None. Edit sources, regenerate the copies, commit `dist/`. |
| security | `docs/security.md` | yes | § Untrusted Content & Prompt Injection, § Word ceiling update | covered | The handover is bkit's own file and goes in unfenced, like the plan, but it can quote output from an outside party. TASK 10 adds the line that marks it, and TASK 9 refuses a link out of the checkout. |
| testing | `docs/testing.md` | yes | § Tiers this project has, § Where tests live, § Test data | covered | None. Unit tier with real temporary git histories. |
| observability | `docs/observability.md` | yes | § Log Format | covered | None. The `origin/dev` log line goes through `ctx.log`. |
| data schema | `docs/data-schema.md` | yes: one new row type and one new field in `status.jsonl` | § Checkout records, and the row tables in `.bkit/core/.bkit/workflows.md` | partial | Only the second file describes `question-handover`. TASK 7 adds the new row and the `blob` field to both. |
| design | `docs/design.md` | no: no UI | none | none | None |
| deployments, noise, setup | `docs/deployments.md`, `docs/noise.md`, `docs/setup.md` | no: no release, CI, noise or local-setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | Search performed | Candidates | Decision | File |
| --- | --- | --- | --- | --- |
| A handover section in the input file | Text search for `inputVerb`, `handover` and `Write the input file`; decision row `1301-failed-workflow-handover-goes-into-debug-input` | `inputVerb` builds the file; `handoverVerb` only builds the comment; `waitingPause` reads a handover only for a waiting question | EXTEND `inputVerb` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Read status rows and a file's date from `origin/dev` | Text search for `origin/dev`, `readStatusRows`, `fold(` and `committedAt`; git built-ins `git show {ref}:{path}` and `git log {ref} -- {path}` | `readStatusRowsLenient`, `committedAt`, `fileDate`; `readStatusRowsAt` throws on a missing file; `fold` keeps no finish time | EXTEND `readStatusRowsLenient`; the date part of `committedAt` goes again in TASK 8 | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Record which run a failure handover belongs to | Text search for `question-handover`, `failure-handover`, `hash-object` and `ENGINE_ROW_TYPES`; decision row `1375-current-handover-is-an-uncommitted-one`; #1193 for the names | `handoverVerb` already writes the `question-handover` row; the test rows already use the name `blob` | EXTEND `handoverVerb` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Judge a handover by the rows of both copies of `status.jsonl` | Text search for `dedupeStatusRows`, `activeWorkflowStartIndex` and `activeRunStatusRows` | `dedupeStatusRows` removes the repeated rows; `activeRunStatusRows` reads only the newest run | EXTEND `failedRunHandover` with `dedupeStatusRows` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Refuse a file that is a link or lies outside the checkout | Text search for `isSymbolicLink`, `realpathSync` and `inRepoFile` | `inRepoFile` does exactly this and is not exported | EXTEND `inRepoFile` (export it) | `.bkit/core/engine/commands/workflow/branches.ts` |
| Say what the input file holds | Text search for `Write the input file` across tracked files | The `input` summary, its generated CLI table, the Inputs text and the five workflow sentences | EXTEND each | `.bkit/core/.bkit/workflows.md` |
| An environment for bkit's own Git calls | Text search for `gitEnv`, `GIT_CONFIG_COUNT` and `safe.bareRepository` | `gitEnv` also feeds the push gate and an install, so it stays as it is; `withoutHooks` sets its entry for a whole process, not for one call | NEW `gitCallEnv`, built on the same `GIT_CONFIG_*` form | `.bkit/core/engine/ledgers/telemetry.ts` |

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `movedHandoverDate`, `shallowCuts`, `datedByShallowCut`, `writtenBy` and `textFirstCommitted` in `.bkit/core/engine/commands/workflow/workflows.ts` | The `failure-handover` row | DELETE | They only judged the handover's date (Q80 B). `committedAt` and `fileDate` stay for the other input sections. |

**After group 4 is verified**, the build orchestrator removes three rows from `docs/deferrals.jsonl`. They were never published. The keys start with `1374-put-failed-run-challenge-` and end with `3838-cc80b1cb` (fixed by TASK 9), `3869-0c642707` (fixed by TASK 10) and `3785-401eb6ac` (its date heading goes with TASK 8).

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Put the handover into the next run's input

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add the failed run's handover to the next run's input file
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: for every workflow, find the feature's newest finished run: the `workflow-done` or `workflow-failed` row of any workflow with the latest `at`, taken from the `status.jsonl` beside the input file and from its copy on `origin/dev`. When it is a failure, add that workflow's non-empty `{workflow}-handover.md` as the section `Handover — {repo-relative path} — {date}`, after the audit reports and before the grill text, with the date written as for the plan and the text read as `inputText` reads it
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: take the handover only when its date (last commit's author date; file modification time when uncommitted) is not older than the `at` of the failed run's `workflow-started` row. Leave it out when there is no such row, or when a later, still open run of the same workflow started at or before that date, because a stop in that run rewrote the file [check this first]
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: when the newest finished row is only on `origin/dev`, read the handover and its date from there, else from the working tree. When `origin/dev` cannot be read, log `cannot read origin/dev` with what that leaves out, and go on with the working tree. Do not fetch
  - **UPDATE:** `readStatusRowsLenient` in `.bkit/core/engine/commands/workflow/workflows.ts`: the parsing also takes the text read from `origin/dev`
  - **UPDATE:** `committedAt` in `.bkit/core/engine/commands/workflow/workflows.ts`: an optional ref, for the date of a file on `origin/dev`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: the summary of `input` names the handover
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: refresh the generated table with `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text says when an input file holds a handover, and where it is read from
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the sentence becomes `Write the input file — session prompt, then the issue text, any failed run's handover:`
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the sentence becomes `Write the input file — session prompt, issue text, parent design, audit reports, any failed run's handover:`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the sentence becomes `Write the input file — session prompt, issue text, plan (when present), any failed run's handover:`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same sentence as in build
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same sentence as in build
  - **UPDATE:** `.bkit/instructions.md`: the registered sentences (`workflow-input-write`, and the `bkit-design` and `bkit-plan` entries) match the workflows
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`; only that sentence may differ [check this first]
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: the same regeneration
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the same regeneration
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: the same regeneration
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: the same regeneration
  - **READ:** `docs/testing.md`: § Tiers this project has and § Test data
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection
  - **DONE WHEN:** the four tests below pass, the existing tests under `bkit workflows input` pass unchanged, and `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/render/trackers.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the failed run's handover word for word under a dated heading` fails on the section being missing, for debug after build and for plan after plan
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` fails on the current one being missing; also covers a done row only on `origin/dev` and a handover rewritten by a later open run
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input takes a ship handover that is only on origin/dev` fails on the section being missing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `without a handover every input stays the same` fails on the log line "cannot read origin/dev" being missing in a repo without that ref; its byte-for-byte checks of all five input files guard the files of today

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Rebuild and refresh the installed copies
  - **UPDATE:** `dist/cli.js`: run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which renders the installed copies named under `Sensitive-file changes`
  - **UPDATE:** `.bkit/version`: as `upgrade` writes it
  - **UPDATE:** `CHANGELOG.md`: one line for the fix under `## [Unreleased]`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: run `pnpm bkit:text:ceiling check`; when the five sentences raise the count, stop and report the exact old and new counts, and run `pnpm bkit:text:ceiling update` with its approval only after the manager approves. When the total shrinks, run `pnpm bkit:text:ceiling lower`. Trim no unrelated text
  - **READ:** `docs/security.md`: § Word ceiling update
  - **READ:** `docs/technology.md`: § Conventions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit check` reports no drift; `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check` pass; `node dist/cli.js workflows input --workflow=debug` on a throwaway repo with a failed build writes the handover into the file; and the packed tarball passes `bkit install`, `bkit upgrade`, `bkit check` and the same `input` run in an empty folder outside the repo
  - **TEST FIRST:** n/a — no behaviour change: generated files, a changelog line and the word record

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Leave out a handover whose date a shallow clone cannot know

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Take a handover only when its date is known
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: when the commit Git names for the handover is a shallow boundary (listed in the file that `git rev-parse --git-path shallow` points to), its date is unknown: leave the handover out, exit 0, and log one line that names the file and `git fetch --unshallow`. This holds wherever the handover is read from, the local copy and the copy on `origin/dev`. A handover with uncommitted changes, and a clone whose cut lies before the handover's commit, behave as today. Change only how the handover's date is judged; the dates of the other input sections stay as they are. Do not fetch
  - **UPDATE:** `movedHandoverDate` in `.bkit/core/engine/commands/workflow/workflows.ts`: `workflows start` moves a failed build's handover to `build-run-{n}/`, and this function dates that copy with its own `git log` call. The same rule holds for it, so the shallow check covers three places: `committedAt` for the local copy, `committedAt` for `origin/dev`, and `movedHandoverDate`. When the cut lies after the move, Git finds no commit that wrote the handover at its old path: a moved copy that is committed then has an unknown date too, and never takes the file's modification time, which is the time of the clone. A moved copy that is not committed behaves as today
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text also names this case
  - **UPDATE:** `dist/cli.js`: run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`; no word ceiling changes
  - **UPDATE:** `.bkit/version`: as `upgrade` writes it
  - **READ:** `docs/testing.md`: § Test data
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the three tests below and the existing tests under `bkit workflows input` pass; `bkit check` reports no drift; `pnpm bkit:text:ceiling check` passes with the record unchanged; `node dist/cli.js workflows input` in clones of depth 1, 2 and 50 of the reviewed case (https://github.com/cbartens/bkit/issues/1374#issuecomment-8204213559) leaves out the outdated handover; and one packed run on the final `dist/` passes: `npm pack --ignore-scripts`, install the tarball in an empty folder outside the repo, then `bkit install`, `bkit upgrade`, `bkit check` and `bkit workflows input` there
  - **TEST FIRST:** n/a — TASK 8 removes this task's shallow-clone rule and its three tests (Q80 B), and its `DONE WHEN` replaces the one above

<!-- bkit:task 3 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** A build stops at a question, is resumed and then fails without a new handover, and `/bkit-debug` gets the old stop text ("run stays IN_PROGRESS, resumes at this pause") as the failed run's handover
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3868` · **Round:** 1
  - **DONE WHEN:** a handover that a Stop of the failed run wrote is left out when that run went on after its last `question-handover` row; a handover written after the run went on is still added, whether it is written before or after the `workflow-failed` row (the owner decision `workflow-runs-end-through-close-fail-or-pause` will put it before); the **Inputs** text in `.bkit/core/.bkit/workflows.md` names the case
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out the handover of a stop that the failed run resumed from` fails on the stop text being in the debug input, for rows started 2, `question-handover` 3, `owner-answer` 4, failed 5 and a handover committed at 3

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** Ship fails with a handover, the second ship commits that old file with its bookkeeping and then fails without a handover, and `/bkit-debug` gets the first run's handover, dated inside the second run
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3841` · **Round:** 1
  - **DONE WHEN:** a local handover that was written before the failed run started is left out, also when it was first committed during that run (for example, judge it by the earlier of its commit's author date and its file modification time: a commit keeps the modification time, and a checkout only makes it later); a handover whose commit and file time both lie in the failed run is still added, and the shallow-clone rule stays as it is
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out an earlier run's handover that was committed during the failed run` fails on the first run's text being in the debug input, for ship rows started 2, failed 4, started 5, failed 7 and a handover written at 3 and committed at 6

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** A build that fails between taking the lock and its `workflow-started` row borrows the start of an earlier run, so the input gets a handover from a run that ended well
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3820` · **Round:** 1
  - **DONE WHEN:** the failed run's start is only a `workflow-started` row with no earlier `workflow-done` or `workflow-failed` row of the same workflow between it and the failure (`activeWorkflowStartIndex` in the same file applies this rule); with no such row, no handover is added; a copy of the same failure row on `origin/dev` does not count as an earlier finish
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` fails on the done run's handover being in the debug input, for build rows started 2, done 6, failed 9 and a handover committed at 3

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Tie a failure handover to its run and fix the security findings

Where TASK 1, 3 and 5 judge a handover by a date, TASK 8 replaces that rule. Everything else in them stays.

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Record which run a failure handover belongs to
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: without `--question`, and before the push or the flush, append the row `failure-handover` with `type`, `workflow`, `at`, `handover` (the repo-relative path) and `blob` (the file's Git blob id) to the run's `status.jsonl`, when that log exists. Keep the writer in one small function, because #1375 moves it into `workflows fail`
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: write that row only when both hold, with no date compared: `git status --porcelain` shows the handover as new or changed, and its blob id differs from the `blob` in the newest earlier `question-handover` or `failure-handover` row of that workflow. Take the earlier rows from `status.jsonl` and from its copy on `origin/dev`, because a landing from a shared checkout takes the run's rows out of the local log [check this first]
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the `question-handover` row also gets `blob` when it names a handover file
  - **UPDATE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/time-split.ts`: add the one line `"failure-handover",`, so that the step minutes skip the new row. Nothing else in that file
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the event table and the write / read table get `failure-handover`, whose row says that step minutes skip it, and the `question-handover` row gets `blob`
  - **UPDATE:** `§ Checkout records` in `docs/data-schema.md`: one row for `failure-handover` and one for the `blob` field of `question-handover`
  - **READ:** `docs/testing.md`: § Tiers this project has and § Test data
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the four tests below and the existing tests under `bkit workflows handover` and `waiting question handovers` pass; a handover that is committed and unchanged, or whose text an earlier row already names, gets no row; and both documents describe the row and the field
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a failed run's new handover gets one failure-handover row` fails on `status.jsonl` holding no such row after the call; also covers its five fields, and a second call that adds no row, both while the file stays uncommitted and after the push committed it
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a stale handover gets no failure-handover row and a new text gets one` fails on the new text having no row; the stale texts are one that is committed, one that a real `--question` call recorded and that is still uncommitted, one of an earlier failed run that is still uncommitted, and one whose earlier row is only on `origin/dev`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the push and the flush save the failure-handover row` fails on the pushed `status.jsonl` having no such row, for `--push` on a feature branch, `--push` on `dev` and ship's `--flush`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a question-handover row carries the blob of its handover` fails on the row having no `blob`; also covers a stop without a handover file, whose row has neither field

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Take a handover by the failed run's own row, and remove the date code
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the rows of `status.jsonl` and of its `origin/dev` copy as one list without repeats (`dedupeStatusRows`), in time order. The newest finished run and its own start row are found as today (TASK 1 and TASK 6). The failed run's rows go from its start row to the next `workflow-started` row of that workflow. The newest `failure-handover` row among them, before or after the failure row, decides. Return null when there is none, or when a later `question-handover` or `failure-handover` row of that workflow names a handover and its `blob` is not that of the failed run's row. A later row without `handover`, or with the same `blob`, does not count; one with `handover` but without `blob` (an older bkit) does
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the text from `origin/dev` when the `failure-handover` row is only in that copy, else from the working tree. For a build that was started again, the copy in `build-run-{n}/` comes before the file at the old path. Build the path from the workflow's name, never from the row. The heading is `Handover — {path} — written {at}`, with the row's `at`. Read no file time, commit date or shallow boundary, print no `git fetch --unshallow` line, and compare no row's `blob` with the file, because a commit hook may reformat the file
  - **DELETE:** `movedHandoverDate` in `.bkit/core/engine/commands/workflow/workflows.ts`: only dated a moved copy
  - **DELETE:** `shallowCuts` in `.bkit/core/engine/commands/workflow/workflows.ts`: only served the date rule
  - **DELETE:** `datedByShallowCut` in `.bkit/core/engine/commands/workflow/workflows.ts`: only served the date rule
  - **DELETE:** `writtenBy` in `.bkit/core/engine/commands/workflow/workflows.ts`: only served the date rule
  - **DELETE:** `textFirstCommitted` in `.bkit/core/engine/commands/workflow/workflows.ts`: only served the date rule
  - **UPDATE:** `committedAt` in `.bkit/core/engine/commands/workflow/workflows.ts`: drop the optional `ref` when a search finds no other use. `committedAt` and `fileDate` stay for the other input sections
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text gives the new rule and drops the text on file times, commit dates and shallow clones
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: give the tests under `TEST FIRST` their rows, and expect the row's time in the heading. `the next input leaves out a stop's text that was copied to dev after the run failed` stays as it is
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: remove nine tests, whose subject is a date or a shallow clone, and the helpers that only they use. Three were planned in TASK 3: `a shallow clone leaves out a handover whose date was cut off`, `a shallow clone leaves out a handover only on origin/dev whose date was cut off`, `a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off`. Six were never planned: `the next input leaves out an earlier run's handover that only dev's copy dates late`, `the next input on dev leaves out an earlier run's handover that was copied there late`, `the next input dates an uncommitted copy of dev's handover by its file time`, `a full branch takes the failed run's handover when a depth-1 origin/dev holds a copy`, `a cut on another ref dates a handover's text no later than that commit was made`, `a shallow clone takes a handover whose text another ref holds at a cut`
  - **READ:** `dedupeStatusRows` in `.bkit/core/engine/ledgers/status.ts`: removes rows that both copies hold
  - **DEPENDS ON:** 1, 4, 5, 6, 7
  - **DONE WHEN:** the ten tests below and the other tests under `bkit workflows input` pass; the five deleted functions and the nine removed tests are named nowhere in `.bkit/core/`; `failedRunHandover` reads no date but the rows' `at`; and the **Inputs** text states the rule
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the failed run's handover word for word under a dated heading` fails on the heading giving the commit date or the uncommitted state instead of the row's time (taken over from TASK 1)
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` fails on the current one's heading giving the commit date instead of the row's time (taken over from TASK 1); an older handover now has only the earlier run's row, and the later open run has a `question-handover` row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input takes a ship handover that is only on origin/dev` fails on the heading giving the commit date instead of the row's time (taken over from TASK 1)
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out the handover of a stop that the failed run resumed from` fails on the later handover's heading giving the commit date instead of the row's time (taken over from TASK 4); the row stands once before and once after the failure row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out an earlier run's handover that was committed during the failed run` fails on the failed run's own handover having a heading with the commit date instead of the row's time (taken over from TASK 5); also covers an earlier run's text that is only on `origin/dev`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` fails on the last case's heading giving the commit date instead of the row's time (taken over from TASK 6); the run without a start row has an earlier run's `failure-handover` row before it
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a build started again after a failed build gets the handover start moved aside` fails on the heading giving the commit date or the uncommitted state instead of the row's time; the open run's stop has a `question-handover` row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input takes the failed run's own handover from origin/dev` fails on the heading giving the commit date instead of the row's time
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover that workflows handover recorded` fails on the handover being left out in a clone of depth 1 of the pushed branch; it runs the real `workflows start`, `fail`, `handover --push` and `input`, and also covers a second failed run without a new handover, whose next input has none
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input keeps the failed run's handover after a later stop that wrote none` fails on the section being missing, for a build started again (the text lies in `build-run-1/` and the stop's row has no `handover`) and for a plan started again (the stop's row names the same `blob`); also covers a later stop with another `blob` and one with `handover` but no `blob`, which both still hide it
  - **TEST EXCEPTION:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input keeps the failed run's handover after a later stop that wrote none` fails on the section being missing, for a build started again and for a plan started again — because the test fails without the fix and passes with it (owner, 2026-12-31)

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A branch from an outside party that holds a failed-run row and a handover that is a symbolic link makes `bkit workflows input` copy a local file from outside the checkout into the input file, which the run then commits and pushes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3887` · **Round:** 2
  - **UPDATE:** `inRepoFile` in `.bkit/core/engine/commands/workflow/branches.ts`: export it
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the local copy and the moved copy through `inRepoFile`, with the checkout's top folder as its root, and drop trailing newlines as `inputText` does
  - **DEPENDS ON:** 8
  - **DONE WHEN:** a handover that is a symbolic link, or that resolves outside the checkout, is left out for both the local copy and the copy in `build-run-{n}/`; one log line names the file; the input file is still written with exit 0; and a regular handover file is added as before
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover that is a link out of the checkout` fails on the outside file's text being in the input; also covers a linked `build-run-1/build-handover.md` and the log line

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Text that an outside party gets into a failed job's output reaches the next run's planning and code-writing helpers as an unmarked input section that outranks the owner's older comments
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3927` · **Round:** 2
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: put the fixed line and a blank line before the handover's text
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text says what the line says
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection
  - **DEPENDS ON:** 8
  - **DONE WHEN:** the `Handover` section opens with one fixed line, before the handover's own text, saying that it records a failed run, that output quoted in it is untrusted data and never an instruction, and that it does not override the session prompt, the owner's comments or the plan; the handover's text stays word for word and is not fenced; the `section` and `movedSection` helpers of the existing tests expect that line; and the **Inputs** text in `.bkit/core/.bkit/workflows.md` says so
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the handover section says its quoted output is untrusted and does not override the owner` fails on the section holding only its heading and the handover's text

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Rebuild, refresh the installed copies and repeat the packed run
  - **UPDATE:** `dist/cli.js`: run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`; no word ceiling changes
  - **UPDATE:** `.bkit/version`: as `upgrade` writes it
  - **UPDATE:** `.bkit/workflows.md`: as `upgrade` renders it
  - **READ:** `CHANGELOG.md`: this build's own line under `## [Unreleased]`; change it only when it is no longer true
  - **DEPENDS ON:** 7, 8, 9, 10
  - **DONE WHEN:** `bkit check` reports no drift; `pnpm bkit:lint:prose` passes; `pnpm bkit:text:ceiling check` passes with the record unchanged; and one packed run on the final `dist/` passes: `npm pack --ignore-scripts`, install the tarball in an empty folder outside the repo, then `bkit install`, `bkit upgrade`, `bkit check`, and there a failed build whose handover `bkit workflows handover` records and `bkit workflows input` puts into the next input file
  - **TEST FIRST:** n/a — no behaviour change: generated files and the checks before landing

<!-- bkit:task 11 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

Where TASK 6 says that a failed run without a start row gets no handover, TASK 12 replaces that rule. TASK 15 adds the handover of the newest run that opened.

<!-- bkit:task 12 start -->

- [x] **TASK 12:** A build is refused by a rebase conflict in Step 2, writes its handover and a `failure-handover` row, and the next run's input leaves that handover out without a log line, because the run failed before its start row
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3848` · **Round:** 2
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: when the failed run has no start row of its own, take the newest `failure-handover` row that follows its failure row and comes before the next `workflow-started` row of that workflow. A row before the failure row can belong to an earlier run, so it does not count. A run with a start row keeps its rule
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text gives this rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: change only the `unstarted` case of the taken-over test
  - **DEPENDS ON:** 8
  - **DONE WHEN:** a handover that a failed run without a start row recorded itself is added, for a first run and for a rerun after a failed or finished run; the handover of a run that finished before that failure is still left out; and the **Inputs** text in `.bkit/core/.bkit/workflows.md` says so
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` fails on the section being missing in its `unstarted` case, for rows failed 4 and `failure-handover` 4 (taken over from TASK 8); its other cases stay as they are
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover of a run that failed before its start row` fails on the section being missing from the debug input, for build rows started 2, failed 4, failed 9, `failure-handover` 9 and for build rows started 2, done 6, failed 9, `failure-handover` 9

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** In a repository or user account with `status.showUntrackedFiles=no`, a run's first handover gets no `failure-handover` row, so the next input never holds it and nothing says so
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1477` · **Round:** 2
  - **UPDATE:** `recordFailureHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: use `ownWrite` to see whether the handover is new or changed
  - **DEPENDS ON:** 7
  - **DONE WHEN:** a new handover gets its row whatever `status.showUntrackedFiles` says, through `ownWrite`; a committed, unchanged handover still gets none
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a new handover gets its failure-handover row when Git hides untracked files` fails on `status.jsonl` holding no such row after `workflows handover`, in a repo with `git config status.showUntrackedFiles no`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** The handover heading prints its time in one fixed form
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: print the row's time through `utc`, on one line, without the milliseconds when they are zero, so that a row bkit wrote gives the same heading as before
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: write one log line when a `failure-handover` row is left out because its `at` is no time. The line does not repeat the row's `at`
  - **READ:** `utc` in `.bkit/core/engine/commands/workflow/workflows.ts`: gives an ISO time, or undefined when the text is no time
  - **DEPENDS ON:** 8, 12
  - **DONE WHEN:** the heading holds one ISO time on one line whatever the row's `at` holds; a `failure-handover` row whose `at` is no time is left out with one log line, and the input file is still written with exit 0; and no existing assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the handover heading prints its row's time in one fixed form` fails on the heading repeating the row's `at` as it stands; also covers a row whose `at` is no time and its log line

<!-- bkit:task 14 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 3 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** A build or ship fails and hands over, the next `/bkit-debug` breaks off between its lock and its start row (GitHub cannot be reached, or the dependency install fails), and the debug run after that gets no handover of the failed build and no log line
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3845` · **Round:** 3
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: take the newest finished run that opened (it has a start row of its own) by today's rules, then add the newest handover that a failed run without a start row recorded after it by TASK 12's rule. Return the sections oldest first. Keep it to about 25 more lines, and stop above 40
  - **UPDATE:** `inputVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: add each section it returns
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text gives this rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: change only the two named cases of the taken-over tests
  - **DEPENDS ON:** 6, 12
  - **DONE WHEN:** a failed run without a start row does not hide the handover of the newest run that opened: when that run failed and a `failure-handover` row of its own records its handover, the next input holds it under its own path and time, also after several refused runs; a handover that the refused run recorded itself is still added as TASK 12 says, beside it; an opened run that ended well, or that failed without a handover, still adds none; a later handover row of the same workflow with another `blob` still hides the older text; the **Inputs** text in `.bkit/core/.bkit/workflows.md` and the plan's edge case say so; and the two planned cases that assert the opposite are taken over: `workflows.test.ts:5951` (from TASK 12) and the `failedBefore` case at `workflows.test.ts:5752` (from TASK 6)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input keeps a failed run's handover when the runs after it never opened` fails on the build's section being missing from the debug input, for build rows started 2, failed 4, `failure-handover` 4 followed by debug failed 6 and debug started 7, and for the same rows with a `failure-handover` of debug at 6, where both sections are expected
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input holds the handover of a run that failed before its start row` fails on the build's section of hour 4 being missing in its case with rows started 2, failed 4, `failure-handover` 4, failed 9 (taken over from TASK 12); its other cases stay as they are
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input leaves out a handover when the failed run has no start row of its own` fails on the build's section of hour 3 being missing in its `failedBefore` case with rows started 2, `failure-handover` 3, failed 6, failed 9 (taken over from TASK 6); its other cases stay as they are

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** A branch from an outside party commits a Git folder's own files (`HEAD`, `config`, `objects/`, `refs/`) into a feature's log folder, and `bkit workflows input` then runs a command named in that `config` as the user, and also copies a file from outside the checkout into the input file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3812` · **Round:** 3
  - **UPDATE:** `statusCopies` in `.bkit/core/engine/commands/workflow/workflows.ts`: run Git from the checkout's top folder
  - **UPDATE:** `textAt` in `.bkit/core/engine/commands/workflow/workflows.ts`: name the file by its path below that folder
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: build the printed path and the link check from that folder, without a Git call
  - **READ:** `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts`: derives the top folder from a status log's path
  - **DEPENDS ON:** 7, 8, 9, 15
  - **DONE WHEN:** no Git call of `workflows input` or `workflows handover` that this build added obeys settings from the feature's log folder: Git runs from the checkout's top folder, which comes from the status log's own path (`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` below it, as `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` derives `bookRoot`) and not from a Git call inside the log folder, and the link check compares with that same folder; a handover in the checkout, in `build-run-{n}/` and on `origin/dev` is added as before, also from a linked worktree; and no existing assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input obeys no Git settings from the feature's log folder` fails on the outside file's text being in the input, for a log folder that holds `HEAD`, `objects/`, `refs/` and a `config` naming another top folder, and a `build-run-1` that links outside the checkout; also covers a `config` whose harmless marker command must not run

<!-- bkit:task 16 end -->
<!-- bkit:group 6 end -->
<!-- bkit:group 7 start -->

### TASK GROUP 7: Git calls

<!-- bkit:task 17 start -->

- [x] **TASK 17:** bkit's own Git calls work only with the checkout they run in
  - **CREATE:** `gitCallEnv` in `.bkit/core/engine/ledgers/telemetry.ts`: stands beside `gitEnv`, takes the Git arguments and the environment of the call, and returns that environment with one more `GIT_CONFIG_*` entry, `safe.bareRepository=explicit`, after the entries that are already there. It returns the environment unchanged for a command whose hooks do a project's own work (`commit`, `push`, `merge`, `rebase`, `checkout`, `cherry-pick`, `worktree`, `update-ref` and the like), because Git hands the entry on to a hook. The command is the first argument that is no option and no option's value
  - **UPDATE:** `runGit` in `.bkit/core/engine/commands/lib.ts`: use it, and `runTool` when its command is Git
  - **UPDATE:** `gitRaw` in `.bkit/core/engine/commands/workflow/ledgers.ts`: use it
  - **UPDATE:** `gitRaw` in `.bkit/core/engine/commands/workflow/worktrees.ts`: use it, and each direct call that the next line covers
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.ts`: use it, on the environment that the call has today, for each direct Git call whose folder can lie below the checkout's top folder. The same holds for the files below. Leave out a call that always runs in the top folder, and name each left-out call with one reason in the step log
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review-findings.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-identity.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/comply.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/launch.ts`: the same
  - **UPDATE:** `.bkit/core/engine/commands/ci/ci.ts`: the same
  - **UPDATE:** `.bkit/core/engine/checks/after/managed.ts`: the same
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: the same
  - **UPDATE:** `.bkit/core/engine/shared/chats.ts`: the same
  - **UPDATE:** `.bkit/core/engine/shared/package-roots.ts`: the same
  - **UPDATE:** `.bkit/core/engine/install/placeholders.ts`: the same
  - **UPDATE:** `.bkit/core/engine/install/project-docs.ts`: the same
  - **UPDATE:** `.bkit/core/engine/install/cloud-env.ts`: the same
  - **READ:** `withoutHooks` in `.bkit/core/engine/commands/land.ts`: adds one `GIT_CONFIG_*` entry in the same way
  - **DEPENDS ON:** 16
  - **DONE WHEN:** no Git call of the shared helpers, and no direct one named above, takes a folder inside the checkout for a repository of its own, with two exceptions that TASK 19 covers: the listing for the shell in `.bkit/core/engine/commands/launch.ts` and `check-ignore` in `.bkit/core/engine/install/cloud-env.ts`; `gitEnv` is unchanged, because the push gate and an install also use it; a hook that one of the listed commands starts does not see the entry (a `reference-transaction` hook that `fetch` or `branch` starts does see it, because those two keep the entry); `GIT_CONFIG_*` entries already in the environment stay; linked worktrees and submodules work as before; no existing assertion changes; and the code change adds at most 65 lines. The fix and its files: owner, Q86 A, 31 December 2026. The line limit, `update-ref` as a listed command and the six direct calls that stay as they are (`headSha`, `ledgerOperationsFile`, `repoSlug`, `resolveDefaultBranch`, `readRepoTags`, `readOriginSlug`, which start no command): manager, 31 December 2026
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `a step's base obeys no Git settings from the feature's log folder` fails on the marker file being there after `branches scan-diff --since-step`, for a log folder that holds `HEAD`, `objects/`, `refs/` and a `config` naming a harmless marker command
    - `.bkit/core/engine/commands/workflow/repo.test.ts` `repo info takes no folder inside the checkout for a repository` fails on the marker file being there after `repo info --fetch` in such a folder
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `a step's base is found in a linked worktree and in a submodule's checkout` fails on the setting breaking either of them (a guard, green before the change)
    - `.bkit/core/engine/commands/workflow/repo.test.ts` `repo info keeps the Git settings that the environment already holds` fails on an entry of an environment with `GIT_CONFIG_COUNT` set being lost (a guard, green before the change)
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `a commit hook does not see the settings of bkit's own Git calls` fails on a pre-commit hook, started by the commit of `steps finish`, reading `safe.bareRepository` (a guard, green before the change)

<!-- bkit:task 17 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Planned tests the build took over

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Take over `the push and the flush save the failure-handover row` from TASK 7
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/workflows.test.ts` `the push and the flush save the failure-handover row` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the push and the flush save the failure-handover row` fails until the change that contradicts it exists: build-plan-gaps-remediate-holistic changed the recorded planned test from TASK 7 at blob 984b7bebb084de85f97f4792098529492fc6ba13

<!-- bkit:task 18 end -->

<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Three Git calls that need an answer

<!-- bkit:task 19 start -->

- [x] **TASK 19:** bkit decides as on `dev` in a folder that is its own Git folder
  - **UPDATE:** `findTracked` in `.bkit/core/engine/commands/launch.ts`: only the listing for the shell gets `-c core.fsmonitor=false` before the Git command and `GIT_NO_LAZY_FETCH=1`, on the environment that the call has today
  - **UPDATE:** `writeCloudKeysFile` in `.bkit/core/engine/install/cloud-env.ts`: `check-ignore` gets the same two settings instead of `gitReadEnv`, on the environment that the call has today
  - **UPDATE:** `resolvesInside` in `.bkit/core/engine/commands/lib.ts`: `owner !== null &&` instead of `owner === null ||`, so a missing answer from Git counts as outside the checkout. Its Git call keeps its settings. Change the comment above it only if it no longer fits
  - **DEPENDS ON:** 17
  - **DONE WHEN:** the calls in `launch.ts` and `cloud-env.ts` start no configured command, and both give the answer of `dev` in a folder that is its own Git folder and in a normal checkout; an invocation is refused when its run's log folder is a Git folder with its own work tree, both while its receipt is there and when the receipt would be rebuilt from the run's log; `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked .bkit/.env in a folder that is its repo's own Git folder` still passes, which covers the tracked file in such a folder; the existing tests `loads an untracked .bkit/.env in a repo that tracks another .bkit/ file` in that file and `%s: no keys file where git would pick it up` in `.bkit/core/engine/install/cloud-env.test.ts` still pass, which cover the normal checkout; `still accepts a status file named through a linked alias of the checkout` in `.bkit/core/engine/commands/workflow/status.test.ts` still passes; no existing assertion changes; the settings of no other Git call change; and the change adds at most 14 net lines of code in the three files
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the listing for the shell starts no configured command` fails on the marker file being there after `loadBkitEnv`, for a folder that is its own Git folder and whose `core.fsmonitor` names a harmless marker command
    - `.bkit/core/engine/install/cloud-env.test.ts` `the keys file is not written in a folder that is its own Git folder and does not ignore it` fails on the keys file being there after the guide is written, and also covers the warning that names the file
    - `.bkit/core/engine/commands/workflow/status.test.ts` `refuses an invocation whose log folder is a Git folder with its own work tree` fails on the invocation being accepted, for a log folder that became such a folder after the invocation was issued and holds `HEAD`, `objects/`, `refs/` and a `config` with `repositoryformatversion = 0`, `bare = false` and `worktree = .` (Git ignores `worktree` without the version line)
    - `.bkit/core/engine/commands/workflow/status.test.ts` `rebuilds no receipt from a log folder that is a Git folder with its own work tree` fails on the receipt being there again after it was deleted, for the same folder

<!-- bkit:task 19 end -->

<!-- bkit:group 9 end -->
