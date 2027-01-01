# Brief: group 1 — Put the handover into the next run's input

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

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a failed build, the debug input holds the handover word for word under a dated heading, and after a failed plan the next plan input does | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A handover is left out after a run that ended well, and when it is older than the failed run | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A ship handover that is only on `origin/dev` is added | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| Without a handover, the input file of every workflow stays the same | unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |

### Out of Scope

- When a handover is written, and how it is saved and posted. That is #1375. Neither issue has to wait for the other: this one works with the handovers of today.
- A workflow that resumes its own run. It reads its step log, not a handover (the owner's decision of 28 December 2026).

## Where it fits

- Group 1: Put the handover into the next run's input — this group
  - TASK 1: Add the failed run's handover to the next run's input file — open
  - TASK 2: Rebuild and refresh the installed copies — open

### Skills to read

- `.agents/skills/typescript-advanced-types/SKILL.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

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

- [ ] **TASK 2:** Rebuild and refresh the installed copies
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

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | Search performed | Candidates | Decision | File |
| --- | --- | --- | --- | --- |
| A handover section in the input file | Text search for `inputVerb`, `handover` and `Write the input file`; decision row `1301-failed-workflow-handover-goes-into-debug-input` | `inputVerb` builds the file; `handoverVerb` only builds the comment; `waitingPause` reads a handover only for a waiting question | EXTEND `inputVerb` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Read status rows and a file's date from `origin/dev` | Text search for `origin/dev`, `readStatusRows`, `fold(` and `committedAt`; git built-ins `git show {ref}:{path}` and `git log {ref} -- {path}` | `readStatusRowsLenient`, `committedAt`, `fileDate`; `readStatusRowsAt` throws on a missing file; `fold` keeps no finish time | EXTEND `readStatusRowsLenient` and `committedAt` | `.bkit/core/engine/commands/workflow/workflows.ts` |
| Say what the input file holds | Text search for `Write the input file` across tracked files | The `input` summary, its generated CLI table, the Inputs text and the five workflow sentences | EXTEND each | `.bkit/core/.bkit/workflows.md` |

## Deviations

What the owner decided, in the manager's chat:

- 29 December 2026, 12:56 UTC: "Q2 A, Q5 A, Q6 A". Q6 A approves the protected edits of this build (https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472): one sentence in each of `bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` under `.bkit/core/workflows/`, the one on what the input file holds, and their installed copies. Nothing beyond that sentence.
- 29 December 2026, 21:18 UTC: "Q9 A, Q11 A, Q12 A, Q15 A, Q16 A". Q12 A accepts the plan (https://github.com/cbartens/bkit/issues/1374#issuecomment-8190052728).
- 29 December 2026, 21:26 UTC: "Q17 A, Q18 A". Q18 A (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.

Decided by the manager:

- The five files `.bkit/core/engine/render/__snapshots__/bkit-{design,plan,build,debug,ship}.none.txt` may follow the approved sentence.
- The word limit for workflows may rise only by the words of those five sentences. The forecast is from 59159 to 59179. When you have the exact counts, post them in an issue comment and end your turn: I check them and approve the raise. Do not trim unrelated text to make room.

Limits:

- When a handover is written, and how it is saved and posted, belongs to #1375 and stays out.

Allowed files: those in the plan's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399). That is one reason why you stop before the full test run.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.
