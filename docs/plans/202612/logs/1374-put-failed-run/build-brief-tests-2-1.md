# Brief: group 2 — Leave out a handover whose date a shallow clone cannot know (tests)

Plan: Put the failed run's handover into the next run's input Implementation Plan

## Why and what

### Context

A failed build or ship writes a handover, but no later run reads it, so `/bkit-debug` or a rerun has to work out again what was tried.
`bkit workflows input` will add the newest current handover to the input file that the run's helpers already read (#1374).

### Narrative

When a build or ship fails, it writes a handover and names `/bkit-debug` as the next step. Debug then takes over, but it never sees that handover. It has to work out again what was tried, what failed and what must not be rolled back. The same holds for a workflow that is simply run again after it failed. This issue puts the handover into the input file of the next run (`{workflow}-input-{n}.md`), which the helpers of that run already read.

**Only the input file changes here.** When a handover is written, and by which workflow, is #1375.

**Decided by the owner on 28 December 2026:** the handover goes into the input file (`debug-input-{n}.md` after a failed build or ship).

### Success Criteria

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
| A shallow clone leaves out a handover that a new build start moved to `build-run-{n}/` when its date was cut off | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |

### Out of Scope

- When a handover is written, and how it is saved and posted. That is #1375. Neither issue has to wait for the other: this one works with the handovers of today.
- A workflow that resumes its own run. It reads its step log, not a handover (the owner's decision of 28 December 2026).

## Where it fits

- Group 1: Put the handover into the next run's input — done
  - TASK 1: Add the failed run's handover to the next run's input file — done
  - TASK 2: Rebuild and refresh the installed copies — done
- Group 2: Leave out a handover whose date a shallow clone cannot know — this group
  - TASK 3: Take a handover only when its date is known — open

### Skills to read

None.

## The work

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Take a handover only when its date is known
  - **UPDATE:** `failedRunHandover` in `.bkit/core/engine/commands/workflow/workflows.ts`: when the commit Git names for the handover is a shallow boundary (listed in the file that `git rev-parse --git-path shallow` points to), its date is unknown: leave the handover out, exit 0, and log one line that names the file and `git fetch --unshallow`. This holds wherever the handover is read from, the local copy and the copy on `origin/dev`. A handover with uncommitted changes, and a clone whose cut lies before the handover's commit, behave as today. Change only how the handover's date is judged; the dates of the other input sections stay as they are. Do not fetch
  - **UPDATE:** `movedHandoverDate` in `.bkit/core/engine/commands/workflow/workflows.ts`: `workflows start` moves a failed build's handover to `build-run-{n}/`, and this function dates that copy with its own `git log` call. The same rule holds for it, so the shallow check covers three places: `committedAt` for the local copy, `committedAt` for `origin/dev`, and `movedHandoverDate`. When the cut lies after the move, Git finds no commit that wrote the handover at its old path: a moved copy that is committed then has an unknown date too, and never takes the file's modification time, which is the time of the clone. A moved copy that is not committed behaves as today
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Inputs** text also names this case
  - **UPDATE:** `dist/cli.js`: run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`; no word ceiling changes
  - **UPDATE:** `.bkit/version`: as `upgrade` writes it
  - **READ:** `docs/testing.md`: § Test data
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the three tests below and the existing tests under `bkit workflows input` pass; `bkit check` reports no drift; `pnpm bkit:text:ceiling check` passes with the record unchanged; `node dist/cli.js workflows input` in clones of depth 1, 2 and 50 of the reviewed case (https://github.com/cbartens/bkit/issues/1374#issuecomment-8204213559) leaves out the outdated handover; and one packed run on the final `dist/` passes: `npm pack --ignore-scripts`, install the tarball in an empty folder outside the repo, then `bkit install`, `bkit upgrade`, `bkit check` and `bkit workflows input` there
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a shallow clone leaves out a handover whose date was cut off` fails on the outdated handover being in the input of a `git clone --depth=1 file://` clone; also covers the log line, and a clone deep enough to know the date, which keeps a current handover and leaves out an outdated one without that line
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a shallow clone leaves out a handover only on origin/dev whose date was cut off` fails on the outdated handover being in the input; also covers the log line
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off` fails on the outdated handover being in the input, with the cut at the commit that Git names for the handover and with the cut after the committed move; also covers the log line

<!-- bkit:task 3 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add the failed run's handover to the next run's input file — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A shallow clone leaves out a local handover whose date was cut off, and a clone deep enough to know the date treats it as a full clone does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A shallow clone leaves out a handover that is only on `origin/dev` when its date was cut off | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A shallow clone leaves out a handover that a new build start moved to `build-run-{n}/` when its date was cut off | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |

## Deviations

Approvals and limits of this managed run (the manager and the owner decided them; do not ask again):

- The owner accepted the plan and its protected edits: https://github.com/cbartens/bkit/issues/1374#issuecomment-8190052728 and https://github.com/cbartens/bkit/issues/1374#issuecomment-8190294072. The manager approved the word limit of 59179 for the workflow files, the five `.bkit/core/engine/render/__snapshots__/bkit-*.none.txt` copies, and TASK 3: https://github.com/cbartens/bkit/issues/1374#issuecomment-8204213559.
- Allowed files: those the branch already changes, the ledgers and this run's own files under `docs/plans/`. Anything else, any other protected file and any higher word limit: stop and report the file, the exact change or the exact counts.
- Change files with the edit tool, not with scripts, so that the pre-edit guards see them. Name no other project in a committed file; write `a consumer`.
- bkit's guard refuses some commands once and lets the identical retry through; read the refusal first. Any other refusal is final: report it word for word, and never try the same thing another way. Use plain shell syntax.
- Forbidden: `git push`, `gh pr create`, `gh pr merge`, `git commit`, `git stash`, `git reset --hard`, `git clean`. Never start another agent or a team. Never end your turn while a background command of yours runs: wait for it inside the turn with short bounded checks.
- Use Node 24.24.0: start each shell call with `export PATH="$HOME/.local/share/fnm/node-versions/v24.24.0/installation/bin:$PATH"`.
- Run only the test files you touch, and never a `bkit:gate:*` script unless your step names it.
