## Session Prompt — this run's, newer than everything below

/bkit-build #1395 publish=false

Run instructions from the manager brief:

- **Merge dev:** run `git merge dev --no-edit` in the worktree once it exists, and again right before the Build Challenge step. If it conflicts, abort the merge and report. `dev` moved the rows of `.bkit/friction.jsonl` to the harvest store: after a merge that file may hold only rows your own branch added.
- **Allowed files:** the source files of the six calls in the issue's table; the five test files in its matrix; an installed or template copy that must stay the same as its source; `.bkit/version`; `dist/`, `CHANGELOG.md`, docs and ledger rows that a rule requires; the run's own plan files. Not `.bkit/core/engine/commands/workflow/worktrees.ts`, `workflows.ts`, any workflow or prompt file: other builds hold them.
- **`Removes:`** nothing.
- **Protected edits, approved by the owner on 29 December 2026 with "Q6 A"** (list: comment id 8186127472 on the managed run's parent issue): `scripts/gate/bkit-gate-changed.mjs` and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`, so that a cut-off list of files fails the check instead of passing. Nothing beyond that. Name both files and that change under `Sensitive-file changes` in the plan, because the convert step tends to write `None`. If you need any other protected edit, report the file, the exact change and the reason.
- **Scope:** the smallest fix from the issue: a limit on each of the six calls (engine code uses the existing `OUTPUT_LIMIT`) and the safe answer on an error. No shared Git helper, no other call.
- **Ask rules on this host:** you run in bypass-permissions mode. bkit's guard refuses some commands once and lets the identical retry through; read the refusal first. Any other refusal is final: report it word for word, and never try the same thing another way. Claude Code also holds commands that it cannot read safely: use plain syntax that bash and zsh both read, no zsh-only expansions such as `${(f)x}` or `${x:A}`, and no `rm` with a variable in its path. Pass this on to every agent you start.
- **Forbidden, exactly:** `git push` (any form), `gh pr create`, `gh pr merge`, `git commit` on `dev` or `main`, `bkit workflows handover --push`, `git stash`, `git reset --hard`, `git clean`.

## Issue description — oldest

### Narrative

bkit asks Git for file lists in many places. Node stops reading a command's output at 1 MiB unless the call sets `maxBuffer`. Past that limit Node reports an error, but Git itself can still exit 0 and the list can be cut short.

**What happens:** six calls set no limit, and each one then carries on as if nothing had happened.

<!-- prettier-ignore -->
| Call | What a stopped call leads to |
| --- | --- |
| `isTrackedByGit` in `.bkit/core/engine/commands/launch.ts` | It answers "not tracked", so bkit loads a `.bkit/.env` that came with a cloned repo. Preventing that is the reason for this check. |
| `diffPaths` in `.bkit/core/engine/commands/comply.ts` | It logs the error and goes on with an empty list of changed files. |
| `trackedFiles` in `scripts/gate/bkit-gate-changed.mjs` | It checks only the exit status, so a cut list passes as complete. |
| `testsNaming` in `scripts/gate/bkit-gate-changed.mjs` and in `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` | The same: tests that name a changed file can be missed. |
| `hasDeletedCeilingPath` in `scripts/gate/bkit-gate-changed.mjs` | A deleted file can be missed. |
| `blobText` in `.bkit/core/engine/commands/workflow/test-identity.ts` | A recorded test file over 1 MiB reads as missing or cut. |

**What should happen:** each call allows a large output, and an error leads to the safe answer.

**How likely it is:** rare. No call is known to be near the limit in this repo; the output of the first one is 71 KB, and the others were not measured. It takes a very large repo, or a cloned repo with an unusually large `.bkit` folder.

### Success Criteria

- Each of the six calls sets an output limit well above 1 MiB. Engine code uses the existing `OUTPUT_LIMIT`.
- `isTrackedByGit` treats a failed Git call inside a Git repo as "tracked", so `.bkit/.env` is not loaded, and the warning says why.
- The gate script ends with an error when Git's list could not be read in full.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The folder is not a Git repo, or Git is not installed | `.bkit/.env` loads, as today |
| Git exits 0 and Node reports an error | Treated as a failure, not as a complete list |
| `git grep` finds nothing (exit 1) | No tests named, as today |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| A repo whose `.bkit` listing is over 1 MiB and holds a tracked `.bkit/.env` does not get that file loaded | integration | `.bkit/core/engine/commands/launch.integration.test.ts` |
| Outside a Git repo, `.bkit/.env` still loads | integration | `.bkit/core/engine/commands/launch.integration.test.ts` |
| `diffPaths` returns a list over 1 MiB in full | integration | `.bkit/core/engine/commands/comply.integration.test.ts` |
| `blobText` returns a blob over 1 MiB in full | unit | `.bkit/core/engine/commands/workflow/test-identity.test.ts` |
| The gate ends with an error when Git's list is cut | unit | `scripts/gate/bkit-gate-changed.test.mjs` |

### Open Questions & Assumptions

- **Sensitive files:** both `bkit-gate-changed.mjs` files are gate scripts, so changing them needs the owner's approval of the exact edit.

### Out of Scope

- `review-findings.ts` and the guard hook's Git helper in `guardrails-context.js`: they already take the safe side on an error.

### Smallest fix

Set the limit on all six calls and correct the error answer in `launch.ts`. It leaves out a shared Git helper for every call.

### How it was found

A test with the same fault failed in CI on 29 December 2026, because the list of tracked files in this repo had grown past 1 MiB. A search for the same pattern found these calls. The effects come from reading the code; none was reproduced.

### References

- #1094 — Manage: v6.4 milestone: https://github.com/cbartens/bkit/issues/1094
- #1101 — Area: Agent permissions and tool safety: https://github.com/cbartens/bkit/issues/1101
- CI run with the first failure: https://github.com/cbartens/bkit/actions/runs/52480534223

## Issue comment — posted 2026-12-29T15:21:56.000Z

**Q16 — May this build go ahead with the plan in this issue?** (managed run of milestone v7, 30 December 2026)

**What it does:** bkit asks Git for lists of files. Node cuts such a list off at 1 MiB unless the call allows more, and six calls in bkit do not. A cut list then counts as complete. In the worst case bkit loads a `.bkit/.env` that came with a cloned repo, which one of these calls is there to prevent. The build raises the limit on all six calls and makes an error lead to the safe answer. It is rare: no call in this repo is known to be near the limit.

**Why you:** bkit asks the owner to approve every build plan.

**What the yes covers:** the six calls, the success criteria and the five tests in the issue text, as they stand today. You already approved the protected part with Q6 A: `scripts/gate/bkit-gate-changed.mjs` and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`, where a cut-off list of files now fails the check instead of passing.

The issue has no task list yet, so the worker writes one. If its plan goes beyond the issue text, I add that here before you need to answer.

A) Approve the plan.
B) Hold this issue.

Recommended: A, step 2 (security): it closes a way for a cloned repo to hand bkit its own settings.
Default if unanswered: the worker prepares the plan and waits at the approval.
