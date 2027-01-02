# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Design and Plan Landing Exit Routes Implementation Plan

## Why and what

### Narrative

When a design or plan is on `dev`, its run ends as landed: a loose end is shown as a warning and never puts `bkit:failed` on the issue. When the landing only waited for the tests lock, the workflow runs it again. When nothing landed, the run shows the exact command that repeats the landing.

### Success Criteria

- Exits `18` and `19` of `branches land` continue Close Workflow as landed, show the loose end as a warning, and never enter **Failure Path**, in both `bkit-design.md` and `bkit-plan.md`.
- `branches land` exits `18` only when the landed commit and the document are on `origin/dev`. When either is missing, it exits `17` and the run enters **Failure Path** (owner, "Q148 B.1", 2 January 2027).
- `branches land` exits `81` when the landing gate or a PR-close push gave up waiting for the tests lock, and the workflow re-runs the block.
- Every other non-zero exit keeps its route: exit `80` goes to the GitHub MCP steps, and the rest enter **Failure Path**.
- When `branches land` stops without a landing, stderr holds the exact `branches land` command to repeat, and the workflow's final message shows it.
- A test proves each changed exit code and each changed route.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Detecting a run that closed but did not land, and resuming it at `branches land` | `Exempt`: no confirmed case exists, and the command finishes such a run by hand (owner, 2027-01-01) | A new issue, if a confirmed case appears |
| Returning exit `81` from the other callers of `pushToDev` (`workflows close --flush`, `workflows handover`, `roadmap mirror`, `branches push`) | `Exempt`: the goal covers `branches land` in `/bkit-design` and `/bkit-plan` only | A follow-up issue, if one of them should wait as well |
| Exit `17` when the PR merged but the fetch after it failed | `Exempt`: every exit other than `18`, `19` and `81` keeps its route | A follow-up issue, if it is seen in practice |

### Sensitive-file changes

**Sensitive-file changes:** The owner approved the changes listed here on 1 January 2027.

- `.bkit/core/engine/commands/land.ts`: a tests-lock wait in the landing gate is reported as its own error.
- `.bkit/core/engine/commands/workflow/branches.ts`: `branches land` exits `81` on that wait, exits `19` when the lock file cannot be removed, and prints the command to repeat. It exits `17` when the merge commit or the document is not on `origin/dev`, with its help text (owner, "Q148 B.1", 2 January 2027).
- `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: one expected exit changes from `18` to `17`, with its comment (owner, "Q148 B.1", 2 January 2027).
- `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md`: the landing routes, the `Locks` bullet, the final message and the Close Workflow gate.
- `.bkit/instructions.md`: the entries that hold those workflow lines.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the three tests of TASK 6.
- `scripts/gate/bkit-text-ceiling.json`: only when cutting other wording is not enough, a rise of up to 250 words that the manager approves.

## Where it fits

- Group 1: Landing exit codes and their routes — done
  - TASK 4: Report a tests-lock wait in the landing gate as its own error in `land.ts` — done
  - TASK 5: Return exits 81 and 19 from `branches land`, and print the command to repeat, in `branches.ts` — done
  - TASK 6: Route exits 18 and 19 as landed in `bkit-design.md` and `bkit-plan.md`, and update the docs and generated copies — done
- Group 2: Challenge round 1 findings — this group
  - TASK 7: A close whose document is not on `origin/dev` is finished as landed, because exit 18 also covers that case — open
  - TASK 8: After exit 81 on the push that follows the merge of `dev`, a re-run with `--pr` never pushes that merge — open

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A close whose document is not on `origin/dev` is finished as landed, because exit 18 also covers that case
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-design.md:701` · **Round:** 1
  - **Owner's decision:** "Q148 B.1" (2 January 2027): fix it now, when the merge commit is not on `origin/dev` or the document is missing there.
  - **DONE WHEN:** After the landing, `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts` exits `17` (`EXIT_LAND_STOPPED`) when the merge commit cannot be read, when it is not on `origin/dev`, or when the document is missing on `origin/dev`. It checks this before every cause of exit `18` and writes no `close-transport` row then. The message names the commit or the document. The help text of exits `17` and `18` says the same. Every other cause of exit `18` stays, and neither workflow file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `does not report a landing when the merged commit's document is missing on origin/dev` fails on `branches land --pr=5 --merged-sha={a branch commit never merged}` exiting 18, the code both workflows route as landed
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `does not report a landing when the merge commit is not on origin/dev` fails on exit 18 for a commit that was never merged, while an older version of the document is on `origin/dev`
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `reports the given merge commit on a --pr re-run only when the branch is gone` fails on exit 18 for the branch tip, where it now expects 17 (an existing test, updated)

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** After exit 81 on the push that follows the merge of `dev`, a re-run with `--pr` never pushes that merge
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3418` · **Round:** 1
  - **DONE WHEN:** A `branches land --pr={n}` re-run pushes a merge of `dev` that the PR branch holds locally and the remote branch lacks, before it tries the PR merge again. A branch with nothing to push is still not pushed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a --pr re-run after exit 81 pushes the merge of dev that the first run committed` fails on the remote `feat/{FID}` still lacking `origin/dev`, with a `gh` stub that refuses the merge until the remote branch contains `dev`

<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `branches land` exits `81` when the direct landing's gate waits on the tests lock | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` exits `81` when the first PR-close push, or the push after merging `dev`, waits on the tests lock | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` exits `19` when removing the lock file throws after the landing | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` prints the command to repeat on exits `8`, `17` and `81`, and not on exit `18` | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| does not report a landing when the merged commit's document is missing on origin/dev | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 7 |
| does not report a landing when the merge commit is not on origin/dev | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 7 |
| reports the given merge commit on a --pr re-run only when the branch is gone | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 7 |
| a --pr re-run after exit 81 pushes the merge of dev that the first run committed | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 8 |

### Planned tests that already exist

- TASK 7 `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `reports the given merge commit on a --pr re-run only when the branch is gone` — exists at `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts:437`; update that test in place: add expectations, never remove or loosen one

## Deviations

**What to build.** The signed plan `docs/plans/202612/981-design-stop-between-plan.md`: one task group with Tasks 4, 5 and 6 (the numbers 1, 2, 3 and 7 were dropped). `bkit branches land`, the command that puts a finished design or plan on `dev`, gets clear results: exits 18 and 19 count as landed, a wait for the tests lock exits 81, and every stop without a landing prints the command to repeat.

- The newest text wins. Read this comment first: https://github.com/cbartens/bkit/issues/981#issuecomment-8276328492. It made the plan smaller. Older comments and plan logs describe an automatic resume of a stopped run. The owner decided against that on 1 January 2027 (decision `981-landed-exits-fixed-no-automatic-resume`), so build none of it.
- Keep these existing promises: a failed fetch after a direct landing stays exit 0 (`branches-sync.test.ts`), exit 18 keeps the branch and worktree, and finished runs still start fresh.
- Line numbers in the plan are older than `dev`. Find each place by its text.

**Already approved by the owner:**

- Pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are on the branch ("Q18 A", https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870). Do not change that file. I remove the lines before the code lands.
- Your own checks may add fix tasks, within limits (decision `1206-builds-may-add-fix-tasks-within-limits` in `docs/decisions.jsonl`, by the owner): only in files already approved for this issue, plus test checks tied to text that the plan removes, each replaced by an equal one. No check loosened, no exit code beyond the signed plan. Name every fix task in your closing comment.
- The plan: the owner confirmed it on 1 January 2027 ("1 yes", https://github.com/cbartens/bkit/issues/981#issuecomment-8280006767), with its list `Sensitive-file changes`. If the workflow still pauses at the plan review, follow **Questions** above, and I record the answer.
- The workflow word limit: only if cutting other wording first is not enough, up to 250 words. Do not raise it yourself: stop with the old and the new count, and I decide.

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer. If a gate is red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

**Working rules:**

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.
- Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.
- Whenever you stop, for any reason, first post an issue comment on #981 titled "Cloud build stopped" that says why. I see your pushes and comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Never extend an approved `Sensitive-file changes` list: that cancels the approval.

The two snapshot files `bkit-design.none.txt` and `bkit-plan.none.txt` are generated files. Regenerate them only with the command in Task 6, and do not extend the owner's list of protected files. Any other protected file: stop and ask.

Manager of run #1147, 2 Jan 2027, for TASK 7 (owner, "Q148 B.1"):
1. The fix is in `landVerb` in `branches.ts` only. Both checks come before every cause of exit 18, the body scan and the transport cross-check included, and no `close-transport` row is written then.
2. "Not on `origin/dev`" is a question for Git: the landed commit must be an ancestor of `origin/dev` (or the same commit). This covers a wrong commit while an older version of the document is already there.
3. The case `[branchTip, 18]` in `close-squash.integration.test.ts` becomes 17, and its comment changes with it. The case with exit 3 stays as it is. If it does not stay, stop and tell the manager.
4. The message names the commit or the document that is missing. The printed command to repeat would carry the same wrong commit again, so say that the value of `--merged-sha` has to be the real merge commit.
5. Update the help text of exits 17 and 18, and the generated copies. Neither workflow file changes, and no new exit code is added.
The approval covers only these changes. Any other change to a protected file needs a new question: stop and report it.
