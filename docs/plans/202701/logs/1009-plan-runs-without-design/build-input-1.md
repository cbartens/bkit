## Session Prompt — this run's, newer than everything below

/bkit-build #1009

Here is your task: build issue #1009 — Plan runs without its design when local dev is behind origin/dev, https://github.com/cbartens/bkit/issues/1009. First a short setup check: `node --version`, `pnpm -v`, `vale --version`, `ls .husky/_/pre-push`, and the content of `.bkit/.unavailable` if that file exists. If a tool is missing, stop and say so. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I pushed your branch for you. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1009-plan-runs-without-design:refs/remotes/origin/feat/1009-plan-runs-without-design dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1009-plan-runs-without-design` must print 6421f58fb28090333805d6f6be6114b70d791d31. If it does not, stop and say so.
2. `git switch -c feat/1009-plan-runs-without-design --track origin/feat/1009-plan-runs-without-design`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Create the file `.git/bkit-outbox/manage/1147/active` in this clone with exactly one line, `1009-plan-runs-without-design`. It tells bkit that this copy belongs to the managed run (owner, "Q104 A"). It is never committed. Write it again after any change of machine.
5. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1009` and work through it. The feature id is `1009-plan-runs-without-design`. If `fids parse` calls this message ambiguous because it links other issues, the issue is #1009. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.

**Where it stands.** This build is new: nothing of #1009 is written yet, so start at Step 1. The issue text is the specification. The comment of 1 January 2027 made it smaller, and the newest text wins.

- **The branch starts on purpose from another build's branch,** `feat/1004-workflows-one-start` at `c8c819a52` ([#1004 — Workflows: one start command for Step 1 of every workflow](https://github.com/cbartens/bkit/issues/1004)), and not from `origin/dev`. That build is in its last checks and lands first. Everything between `origin/dev` and `c8c819a52` belongs to #1004: do not change, review or repair it. The changes of #1009 are those after `c8c819a52`. Where a step compares the branch with `origin/dev`, judge only what #1009 added, and say so in the artifact.
- **#1004 moved Step 1 into the engine.** `bkit-plan.md` no longer calls `bkit fids design`: `bkit workflows start` finds the design (`inputs.parent` in `.bkit/core/engine/commands/workflow/workflows.ts`) and prints `parentFid`. So adapt Task 2 when you convert the plan. The owner's outcome stays: when no design is found, the plan workflow prints one line. Prefer that `workflows start` prints it, because the engine already knows the fact and no workflow text has to grow. Name the changed files and the test in the plan.
- Do not merge `origin/dev` or the other branch by yourself. If #1004 changes again, I tell you.
- If the word counts rise: up to 60 added words are approved by the manager (`--manager-issue 1009`). More: stop and report.

**Questions.** When the workflow reaches the plan review (`PLAN_REVIEW`), check that `Sensitive-file changes` names every protected file the tasks edit, push the plan, post an issue comment and end your turn. The same holds for every question the workflow asks a person: show it word for word. Never record an answer yourself. I record it on the branch and send you the commit. Then:

- Commit only your own `engine-call` rows in `status.jsonl`, fetch, and run `git merge --no-edit origin/feat/1009-plan-runs-without-design`. No restore, stash or reset.
- Read the answer with `bkit decisions answers` and go on.
- Never extend an approved `Sensitive-file changes` list: that cancels the approval.

**Already approved by the owner:**

- Pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are on the branch ("Q18 A", https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870). Do not change that file. I remove the lines before the code lands.
- Your own checks may add fix tasks, within limits (decision `1206-builds-may-add-fix-tasks-within-limits` in `docs/decisions.jsonl`, by the owner): only in files already approved for this issue, plus test checks tied to text that the plan removes, each replaced by an equal one. No check loosened, no exit code beyond the signed plan. Name every fix task in your closing comment.
- Nothing else. The plan review comes to me.

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer. If a gate is red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

**Pushing:**

- Push after the plan step is settled, after each finished task's commit and after the passed task group: `git push origin feat/1009-plan-runs-without-design`, alone in its command. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the remote branch holds a commit you do not have, stop and report it.

**The ending** (owner, "Q145 A", 2 January 2027: https://github.com/cbartens/bkit/issues/1147#issuecomment-8302402939): go on through the holistic gate and the Build Challenge rounds, push, then run Step 12, Run Tests, here too. Add `--changed-since=feature-base` to its `tests run` command, and only that, because the push of `dev` runs the full suite later. If it is red, Steps 13 and 14 may repair it within the workflow's own limits; a red test that only this machine causes gets no repair round: report it. Once Step 12 has passed, push and stop. Do not start Step 15 or Step 16, because the close opens a pull request. The summary, the merge with `dev` and the landing happen on the owner's computer.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

**Working rules:**

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.
- Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.
- Whenever you stop, for any reason, first post an issue comment on #1009 titled "Cloud build stopped" that says why. I see your pushes and comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

## Issue description — oldest

### Narrative

`/bkit-design #N` lands a design document on `origin/dev`. When `/bkit-plan #N` then starts while local `dev` is behind or split from `origin/dev`, the file `docs/plans/{YYYYMM}/{FID}-design.md` is missing in the main checkout, even though Step 1 just fetched `origin/dev` (`bkit repo info --fetch`).

`bkit fids design` (`.bkit/core/engine/commands/workflow/fids.ts`) looks only at the files on disk:

- Without a `**Parent design:**` link it exits `1` with `parentFid: null`. Step 1 of `bkit-plan.md` leaves `PARENT_FID` empty without a word, Step 2 drops `--design`, and the plan is written without the design.
- With a `**Parent design:**` link whose file is only on `origin/dev`, it exits `7` (`<path> is named but is not a file`) and the run stops in the Failure Path.

`loggedOnDev` in the same file already reads from Git: `origin/dev` when it exists, else `dev`. This change uses the same lookup for designs:

1. **Look in Git when the file is not on disk.** `designDoc` and `fids design` fall back to the ref that `loggedOnDev` uses.
2. **Say so when there is no design.** When `bkit fids design` still exits `1`, Step 1 prints one line.

It does not wait for [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936). That issue later changes which ref is read in local mode, in the one helper that both lookups share.

### Success Criteria

- With local `dev` behind or split from `origin/dev` and the design only on `origin/dev`, `bkit fids design` returns it with exit `0`, for the feature's own design and for a `**Parent design:**` link or a named audit report.
- When no design exists on disk or on that ref, it still exits `1`. It still exits `7` when a named path exists in neither place or is not a file.
- Step 1 of `bkit-plan.md` prints one line when no design was found.
- `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, the rendered `bkit-plan.*` snapshots, `dist/` and the installed copies match, within `scripts/gate/bkit-text-ceiling.json`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The design is on disk and on `origin/dev` | The copy on disk wins, as today |
| The repo has no `origin/dev` | The lookup reads `dev` |
| The design exists in several `YYYYMM` folders on the ref | `--month` first, else the newest folder, as on disk |
| A named path is a folder, or is missing in both places | Exit `7` (`EXIT_NO_FILE`) |
| No design in either place and no `**Parent design:**` link | Exit `1`, `PARENT_FID` stays empty, and Step 1 prints one line |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `fids design` returns its own design with exit `0` from `origin/dev` when local `dev` is behind | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` |
| `fids design` returns a `Parent design` link and a named audit path with exit `0` from `origin/dev` when missing on disk | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` |
| `fids design` exits `1` when no design exists in either place, and `7` when a linked design is absent everywhere | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` |
| `bkit-plan.md` Step 1 prints one line when `fids design` exits `1` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Find the design in Git, and say when there is none
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Fall back to Git in `designDoc` and `fids design`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/fids.ts`: one helper picks the ref (`origin/dev`, else `dev`), and `loggedOnDev` uses it too
  - **UPDATE:** `designDoc` in the same file: when no design is on disk, list `docs/plans` on that ref with `git ls-tree` and pick `--month` first, else the newest folder
  - **UPDATE:** `verbs.design` in the same file: check each linked design and named audit path on disk first, then on that ref with `git cat-file -t` (`blob`), and exit `7` only when both miss
  - **DONE WHEN:** the three cases in the success criteria hold and `fids.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design returns its own design from origin/dev when local dev is behind` fails on exit 1
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design returns a linked design and a named audit path from origin/dev` fails on exit 7
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `fids design keeps exit 1 and exit 7 when the file is nowhere` fails on a missing case
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Print one line when no design was found, and refresh the docs and copies
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the exit-1 route of the `fids design` call in Step 1
  - **UPDATE:** `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, the rendered `bkit-plan.*` snapshots, `dist/` and the installed copies (`bkit upgrade`)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the affected tests pass and `bkit check` reports no drift
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan Step 1 prints one line when no design was found` fails on today's silent route
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Out of Scope

- The landing mode and its refs: [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936).
- How Step 2 passes `--design` to `bkit workflows input`.

### References

- [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750)
- [#964 — Tech debt review](https://github.com/cbartens/bkit/issues/964) (finding O6)
- [#624 — Plan on the design's own issue runs without the design](https://github.com/cbartens/bkit/issues/624)
- [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441)

## Issue comment — posted 2026-11-19T06:30:10.000Z

Moved to milestone v6.4 on the owner's word (2026-11-19): "#924 should fix that, i.e. if we run locally we need to cut worktrees from local not origin".

Why that covers this issue:

- "Let every workflow land on local dev without pushing" (https://github.com/cbartens/bkit/issues/924) makes a local run of design and plan land on local `dev` and start from local `dev`. The design file is then on disk in the main checkout when `/bkit-plan` reads it. The start base is built in "Publish mode and local start base" (https://github.com/cbartens/bkit/issues/936).
- For a run that publishes, "Keep local dev synchronized after workflow close" (https://github.com/cbartens/bkit/issues/849) moves local `dev` forward after the design close, so the file is on disk there too.

What is left to check once those two have landed: a publishing run whose local `dev` could not be moved forward (it has split from `origin/dev`). If `bkit fids design` then still exits 1 and the plan is written without the design, this issue stays open for that one case; otherwise it closes with the friction row `plan-stale-main-omits-current-design`.

This issue is now blocked by 936 and 849 (block added to the body). It is not built in the v6.3 run.

## Issue comment — posted 2026-11-24T07:45:57.000Z

2026-11-24 · Tracker organisation

Filed [#1009 — Plan runs without its design when local dev is behind origin/dev](https://github.com/cbartens/bkit/issues/1009) as a **Bug** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: Medium · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:42.000Z

2026-11-25 · Aligned this description with the bug report headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-12-01T08:25:41.000Z

2026-12-01 · Relabeled `next:debug` → `next:build` and tightened into `change`-shape spec (stays `Backlog` / blocked on `#849` and `#936`). Verified against `dev` with `bkit tests plan-check --existence=report` (3 tasks in 1 group, 7 tests, 0 open questions).

## Issue comment — posted 2027-01-01T07:47:36.000Z

**Plan changed: smaller, and it can be built now.** The owner decided this on 1 January 2027 in the [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441). The issue text above is updated.

- **No longer waits for** [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936). The lookup uses the same place as `loggedOnDev` today: `origin/dev`, else `dev`.
- **Tasks:** old Task 1 stays Task 1. Old Tasks 2 and 3 are now Task 2.

### Dropped

- `landingRef(mode)`, and the test and edge case for local mode. #936 changes which ref is read, in the one helper that both lookups now share.
- The friction row check in old Task 2. That row is already gone.

Christian, please review the new text.
