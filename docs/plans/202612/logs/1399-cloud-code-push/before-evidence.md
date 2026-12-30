# Test failures before any change

Measured on Claude on the web, 29 December 2026, 21:42-21:46 UTC, on commit `723f2aa7f`, as `root` (user id 0), with 4 processors and without the `setpriv` prefix. Each file ran once through `node scripts/ci/bkit-test-file.mjs`.

<!-- prettier-ignore -->
| Run | Exit code | Time | Result |
| --- | --- | --- | --- |
| 9 files under `.bkit/core/engine/commands` | 1 | 61 s | 15 failed in 8 files, 1453 passed, 4 skipped |
| `husky-pre-push.integration.test.ts` | 1 | 54 s | 2 failed, 154 passed |
| `machine-lock.integration.test.ts` | 1 | 161 s | 3 failed, 115 passed |

20 tests fail, not the 19 that the issue names. The extra one is a 16th permission test.

## Permission tests (TASK 8)

<!-- prettier-ignore -->
| File | Test |
| --- | --- |
| `lib.test.ts` | isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs |
| `workflow/decisions.test.ts` | verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check |
| `workflow/ledgers.test.ts` | an in-run decision append without --operation finishes a failed journal link on retry without a second revision |
| `workflow/ledgers.test.ts` | real appended decision revisions reach only their run summary after resume |
| `workflow/run-facts.test.ts` | chatTimestamps returns null when a subagent chat of a single-host run cannot be read |
| `workflow/steps.test.ts` | in bkit's own repo a read-only package.json at finish names the write error in the not-restored message |
| `workflow/tests-jump.test.ts` | exits 3 with the script's reason when the marker cannot be written |
| `workflow/workflows-close.test.ts` | skips an error file it cannot rewrite, quotes none of it, and still records the failure |
| `workflow/worktrees.test.ts` | addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation |
| `workflow/worktrees.test.ts` | addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in |
| `workflow/worktrees.test.ts` | addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in |
| `workflow/worktrees.test.ts` | addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in |
| `workflow/worktrees.test.ts` | addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it |
| `workflow/worktrees.test.ts` | addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch |
| `workflow/worktrees.test.ts` | addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git |
| `machine-lock.integration.test.ts` | run exits 73 naming the queue folder when no ticket can be written |

The last test makes a folder read-only and expects exit code 73. It received exit code 0. The same test passes when Vitest runs behind the `setpriv` prefix, so TASK 8 covers it.

## Tests without `direnv` (TASK 6), in `husky-pre-push.integration.test.ts`

- direnv not on PATH → gates run, no warning
- no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it

## Finished processes counted as running (TASK 7), in `machine-lock.integration.test.ts`

- grandchildren of the command are stopped with it, and the wrapper's own caller is not signalled
- a grandchild whose parent exited is stopped with the command at the hold limit
