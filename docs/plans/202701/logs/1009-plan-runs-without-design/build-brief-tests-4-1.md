# Brief: group 4 — Challenge round 2 findings (tests)

Plan: Plan runs without its design when local dev is behind origin/dev Implementation Plan

## Why and what

### Context

`/bkit-design` lands its document on `origin/dev`, but the design lookup reads only the files on disk, so `/bkit-plan` in a checkout whose local `dev` is behind or split plans without the design, and says nothing. Issue [#1009](https://github.com/cbartens/bkit/issues/1009), as made smaller on 1 January 2027.

This branch starts from `feat/1004-workflows-one-start` at `c8c819a52`, where `bkit workflows start` finds the design through `resolvePlanInputs`. The changes of #1009 are only those after `c8c819a52`.

### Narrative

`/bkit-design #N` lands a design document on `origin/dev`. When `/bkit-plan #N` then starts while local `dev` is behind or split from `origin/dev`, the plan still takes the design, read from Git. When there is no design at all, Step 1 says so in one line.

### Success Criteria

- With local `dev` behind or split from `origin/dev` and the design only on `origin/dev`, `bkit fids design` returns it with exit `0`, for the feature's own design and for a `**Parent design:**` link or a named audit report.
  - `bkit workflows start --workflow=plan` takes the same design.
- A finished design always comes before a draft: disk, then the ref, and only then a draft, disk first.
- A plan whose design folder is only on that ref is written to the same month folder, and the next `workflows start` after local `dev` has caught up still exits `0`.
- When no design exists on disk or on that ref, it still exits `1`. It still exits `7` when a named path exists in neither place or is not a file.
- Step 1 of `bkit-plan.md` prints one line when no design was found.
  - `workflows start` puts the line in `advisories`, which Step 1 already emits. [check this first]
- `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, the rendered `bkit-plan.*` snapshots, `dist/` and the installed copies match, within `scripts/gate/bkit-text-ceiling.json`.
  - No workflow or prompt word is added.

### Out of Scope

- The landing mode and its refs: [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936).
- How Step 2 passes `--design` to `bkit workflows input`.

## Where it fits

- Group 1: Find the design in Git, and say when there is none — done
  - TASK 1: Fall back to Git in the design lookup — done
  - TASK 2: Print one line when no design was found, and refresh the installed copies — done
- Group 2: Landing review findings — done
  - TASK 3: Prefer a finished design over a draft, and keep the month folder of the design — done
- Group 3: Challenge round 1 findings — done
  - TASK 4: In a clone whose fetch refspec omits `dev`, a plan `workflows start` still misses a design that is on `dev` at `origin`, and writes the plan to another month folder — done
- Group 4: Challenge round 2 findings — this group
  - TASK 5: When the first fetch of `dev` fails, a plan `workflows start` goes on with the old `origin/dev`, says `no parent design found` and writes the plan without its design, and a re-run in the same session never fetches again — open
  - TASK 6: After a plan `workflows start` that failed because `origin` was out of reach, the next start writes the plan to another month folder than the design, because the empty log folder left on disk counts as the feature's month — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** When the first fetch of `dev` fails, a plan `workflows start` goes on with the old `origin/dev`, says `no parent design found` and writes the plan without its design, and a re-run in the same session never fetches again
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:873` · **Round:** 2
  - **DONE WHEN:** a failed fetch of `dev` is not recorded as done, so a re-run with the same `--session-dir` fetches again before the FID, month and design lookups. Within one call, a failed fetch is tried exactly once more before those lookups, with no long wait and no new setting. When it still fails and the plan finds no design, an `advisories` line says that `origin/dev` could not be fetched, so a design there may be missing. A start with `--no-fetch`, and a start whose fetch works, print the same as today. The start tests of all five workflows pass, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan fetches dev again in the same session after a failed fetch` fails on an empty `parentFid` and on `month` being the current month instead of `202607`, with the design on `origin/dev`, the prompt `/bkit-plan #101 #102` started while `remote.origin.url` names a missing path, and `#101` answered after the address is restored
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan says that origin/dev could not be fetched when it finds no design` fails on `advisories` holding only the `no parent design found` line, with `remote.origin.url` naming a missing path

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** After a plan `workflows start` that failed because `origin` was out of reach, the next start writes the plan to another month folder than the design, because the empty log folder left on disk counts as the feature's month
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1204` · **Round:** 2
  - **DONE WHEN:** a start that fails after it took the lock removes the `docs/plans/{YYYYMM}/logs/{FID}` folder when nothing else is in it, so the next start takes `month` from `origin/dev` and exits 0 after local `dev` has caught up. A folder with any file in it stays and decides the month as today, and two such folders still exit 7. Only a start that failed removes the folder, and the month folder above it stays when it holds anything else. Choosing the ref's month while the empty folder stays is not enough, because `resolveMonth` then counts two folders. The start tests of all five workflows pass, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start for plan keeps the month folder of the design after a start that could not reach origin` fails on `month` being the current month instead of `202607` in the second start, with the design and its `status.jsonl` on `origin/dev`, a first start made while `remote.origin.url` names a missing path, and a new session after the address is restored

<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A plan `workflows start` takes the design from `origin/dev` when local `dev` is behind, and the plan worktree holds the file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| A plan `workflows start` prints one line in `advisories` when no design was found, and none when one was | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| A plan `workflows start` takes the design and its month folder from `origin/dev` when local `dev` is behind | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| workflows start for plan takes the design from origin/dev when the fetch refspec omits dev | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| workflows start for plan takes the design from origin/dev when local dev is behind | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| workflows start for plan fetches dev again in the same session after a failed fetch | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows start for plan says that origin/dev could not be fetched when it finds no design | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows start for plan keeps the month folder of the design after a start that could not reach origin | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |

## Deviations

Instructions from the manager of this run (managed run #1147):

- `designDoc` returns early when the checkout has no `docs/plans` folder. The fallback to Git must work there too. Cover it inside one of the planned tests.
- The line in `advisories` is right, and so is leaving `bkit-plan.md` alone. Its test belongs in `workflows.test.ts`.
- The branch starts on purpose from the branch of #1004 at `c8c819a52`. Everything between `origin/dev` and `c8c819a52` belongs to #1004: do not change, review or repair it. The changes of #1009 are those after `c8c819a52`.
- Another build is changing `namedFid` in `fids.ts` and the branch words in `workflows.ts` right now. Leave both alone.
- Allowed files: those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason.
- Do not change `.husky/pre-push`.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.
- This machine runs as `root` and has no `direnv`. Put no prefix in front of the repo's own test commands. Auto mode may refuse `pnpm bkit:generate`: then report it. Report any refusal word for word, and never try the refused thing another way.
- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.
- Never run `git stash`, `git reset --hard`, `git clean`, `git rebase`, a push or a commit.
- Start each test run once. If a check is red only from timeouts, rerun it once.
- Read every doc sentence you added or changed once more against the code, whole.

Group 2 only (manager, 2 January 2027):

- Files allowed: `fids.ts`, `workflows.ts`, their two test files, the rebuilt `dist/`, the plan, the ledgers and the docs that describe the lookup, with the copies the repo's generators write. No new flag, exit code or protected file. If a fix needs more than that, stop and say so.
- With local `dev` current nothing changes. A finished design on disk still wins.
- At most 60 words may be added in all to agent-read text.

Group 3 (Build Challenge fix task; the manager's standing limits, in the orchestrator's words):

- Fix tasks from the run's own checks stay in files already approved for #1009: `workflows.ts`, `workflows.test.ts`, the rebuilt `dist/` and this run's own files. No check loosened, no new flag or exit code. If the fix needs more, stop and say so.
- #1004 is merged into this branch at `936d9fc1b`. Everything up to that commit belongs to #1004: do not change, review or repair it.
- Edit source with the edit tools, not with a script.

Group 4 (manager, 2 January 2027, word for word):

"Limits: only workflows.ts, its test file, dist/ and generated files, as the questions say. Task 5: exactly one more try, with no long wait and no new setting. A start with `--no-fetch`, and a start whose fetch works, print the same as today. Task 6: remove the folder only when it is empty and this start failed; never a folder with a file in it, and never the month folder above it when something else is there."
"Both fixes reach the start of every workflow: run the start tests of all five, not only those of plan."
