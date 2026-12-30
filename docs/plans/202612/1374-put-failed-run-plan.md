# Put the failed run's handover into the next run's input Implementation Plan

## Context

A failed build or ship writes a handover, but no later run reads it, so `/bkit-debug` or a rerun has to work out again what was tried.
`bkit workflows input` will add the newest current handover to the input file that the run's helpers already read (#1374).

## Narrative

When a build or ship fails, it writes a handover and names `/bkit-debug` as the next step. Debug then takes over, but it never sees that handover. It has to work out again what was tried, what failed and what must not be rolled back. The same holds for a workflow that is simply run again after it failed. This issue puts the handover into the input file of the next run (`{workflow}-input-{n}.md`), which the helpers of that run already read.

**Only the input file changes here.** When a handover is written, and by which workflow, is #1375.

**Decided by the owner on 28 December 2026:** the handover goes into the input file (`debug-input-{n}.md` after a failed build or ship).

## Success Criteria

- After a failed run with a handover, the next run's input file holds that handover word for word, under a heading with its path and date.
- A handover that is out of date is left out: the newest finished run ended well, or the handover is older than the run that failed.
- A run with no handover to read gets the same input file as today.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The newest finished run in `status.jsonl` ended with `workflow-done` | No handover is added, even if an old file is still there. |
| The newest finished run failed, but wrote no handover, and an older handover is still there | It is left out, because it is older than the start of the run that failed. |
| The same workflow failed and runs again (debug after debug, plan after plan) | Its handover is added in the same way. |
| The owner stopped a workflow, and its run is still open | No handover is added. That workflow resumes from its step log. |
| Ship failed, and its handover and failure row are on `dev` but not on the branch of the next run | Both are read from `origin/dev`. |
| `origin/dev` cannot be read | The file is written without the handover, and a log line says so. The run does not stop. |
| The clone is shallow, and the commit Git names for the handover is where its history was cut off | The handover's date is unknown, so it is left out, and one log line names the file and `git fetch --unshallow`. The run does not stop. This holds for the local copy and for the copy that is only on `origin/dev`. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A shallow clone leaves out a local handover whose date was cut off, and a clone deep enough to know the date treats it as a full clone does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A shallow clone leaves out a handover that is only on `origin/dev` when its date was cut off | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |

## Out of Scope

- When a handover is written, and how it is saved and posted. That is #1375. Neither issue has to wait for the other: this one works with the handovers of today.
- A workflow that resumes its own run. It reads its step log, not a handover (the owner's decision of 28 December 2026).

## Breaking Changes & Naming Review

None. The one new name is the input-file section `Handover — {path} — {date}`. This build removes nothing.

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
- **Rejected: fetch inside `workflows input`.** All five workflows already run `bkit repo info --fetch` before this step, so the verb reads the local `origin/dev` ref and adds no network call (step 4, goal: Fewer tokens; a failed fetch would add a stop, against Runs finish unattended).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | § Package boundaries | covered | None. The change stays in `.bkit/core/engine/commands/`. |
| technology | `docs/technology.md` | yes | § Conventions | covered | None. Edit sources, regenerate the copies, commit `dist/`. |
| security | `docs/security.md` | yes | § Untrusted Content & Prompt Injection, § Word ceiling update | covered | None. The handover is bkit's own committed file and goes in unfenced, like the plan. |
| testing | `docs/testing.md` | yes | § Tiers this project has, § Where tests live, § Test data | covered | None. Unit tier with real temporary git histories. |
| observability | `docs/observability.md` | yes | § Log Format | covered | None. The `origin/dev` log line goes through `ctx.log`. |
| data schema | `docs/data-schema.md` | no: `status.jsonl` is read only, with no new row or field | none | none | None |
| design | `docs/design.md` | no: no UI | none | none | None |
| deployments, noise, setup | `docs/deployments.md`, `docs/noise.md`, `docs/setup.md` | no: no release, CI, noise or local-setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | Search performed | Candidates | Decision | File |
| --- | --- | --- | --- | --- |
| A handover section in the input file | Text search for `inputVerb`, `handover` and `Write the input file`; decision row `1301-failed-workflow-handover-goes-into-debug-input` | `inputVerb` builds the file; `handoverVerb` only builds the comment; `waitingPause` reads a handover only for a waiting question | EXTEND `inputVerb` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Read status rows and a file's date from `origin/dev` | Text search for `origin/dev`, `readStatusRows`, `fold(` and `committedAt`; git built-ins `git show {ref}:{path}` and `git log {ref} -- {path}` | `readStatusRowsLenient`, `committedAt`, `fileDate`; `readStatusRowsAt` throws on a missing file; `fold` keeps no finish time | EXTEND `readStatusRowsLenient` and `committedAt` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Say what the input file holds | Text search for `Write the input file` across tracked files | The `input` summary, its generated CLI table, the Inputs text and the five workflow sentences | EXTEND each | `.bkit/core/.bkit/workflows.md` |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Put the handover into the next run's input

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the failed run's handover to the next run's input file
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

- [ ] **TASK 3:** Take a handover only when its date is known
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: when the commit Git names for the handover is a shallow boundary (listed in the file that `git rev-parse --git-path shallow` points to), its date is unknown: leave the handover out, exit 0, and log one line that names the file and `git fetch --unshallow`. This holds wherever the handover is read from, the local copy and the copy on `origin/dev`. A handover with uncommitted changes, and a clone whose cut lies before the handover's commit, behave as today. Change only how the handover's date is judged; the dates of the other input sections stay as they are. Do not fetch
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text also names this case
  - **UPDATE:** `dist/cli.js`: run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`; no word ceiling changes
  - **UPDATE:** `.bkit/version`: as `upgrade` writes it
  - **READ:** `docs/testing.md`: § Test data
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the two tests below and the existing tests under `bkit workflows input` pass; `bkit check` reports no drift; `pnpm bkit:text:ceiling check` passes with the record unchanged; and `node dist/cli.js workflows input` in clones of depth 1, 2 and 50 of the reviewed case (https://github.com/cbartens/bkit/issues/1374#issuecomment-8204213559) leaves out the outdated handover
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a shallow clone leaves out a handover whose date was cut off` fails on the outdated handover being in the input of a `git clone --depth=1 file://` clone; also covers the log line, and a clone deep enough to know the date, which keeps a current handover and leaves out an outdated one without that line
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a shallow clone leaves out a handover only on origin/dev whose date was cut off` fails on the outdated handover being in the input; also covers the log line

<!-- bkit:task 3 end -->

<!-- bkit:group 2 end -->
