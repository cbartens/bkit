## Session Prompt — this run's, newer than everything below

Here is your task: build issue #981 — Design: a stop between close and land loses the finished run, https://github.com/cbartens/bkit/issues/981. First a short setup check: `node --version`, `pnpm -v`, `vale --version`, `ls .husky/_/pre-push`, and the content of `.bkit/.unavailable` if that file exists. If a tool is missing, stop and say so. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I pushed your branch for you. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/981-design-stop-between:refs/remotes/origin/feat/981-design-stop-between dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/981-design-stop-between` must print 9a79812970b15a0906eb7bc33cc680403705b53d. If it does not, stop and say so.
2. `git switch -c feat/981-design-stop-between --track origin/feat/981-design-stop-between`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Create the file `.git/bkit-outbox/manage/1147/active` in this clone with exactly one line, `981-design-stop-between`. It tells bkit that this copy belongs to the managed run (owner, "Q104 A"). It is never committed. Write it again after any change of machine.
5. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#981` and work through it. The feature id is `981-design-stop-between`. If `fids parse` calls this message ambiguous because it links other issues, the issue is #981. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.

**What to build.** The signed plan `docs/plans/202612/981-design-stop-between-plan.md`: one task group with Tasks 4, 5 and 6 (the numbers 1, 2, 3 and 7 were dropped). `bkit branches land`, the command that puts a finished design or plan on `dev`, gets clear results: exits 18 and 19 count as landed, a wait for the tests lock exits 81, and every stop without a landing prints the command to repeat.

- The newest text wins. Read this comment first: https://github.com/cbartens/bkit/issues/981#issuecomment-8276328492. It made the plan smaller. Older comments and plan logs describe an automatic resume of a stopped run. The owner decided against that on 1 January 2027 (decision `981-landed-exits-fixed-no-automatic-resume`), so build none of it.
- Keep these existing promises: a failed fetch after a direct landing stays exit 0 (`branches-sync.test.ts`), exit 18 keeps the branch and worktree, and finished runs still start fresh.
- Line numbers in the plan are older than `dev`. Find each place by its text.
- Before the Build Challenge step, run `git fetch origin dev:refs/remotes/origin/dev` and `git merge origin/dev --no-edit`. If a conflict is more than a generated file, run `@bkit-ship-conflict-resolve`; if that cannot settle it, stop.

**Questions.** When the workflow reaches the plan review (`PLAN_REVIEW`), check that `Sensitive-file changes` names every protected file the tasks edit, push the plan, post an issue comment and end your turn. The same holds for every question the workflow asks a person: show it word for word. Never record an answer yourself. I record it on the branch and send you the commit. Then:

- Commit only your own `engine-call` rows in `status.jsonl`, fetch, and run `git merge --no-edit origin/feat/981-design-stop-between`. No restore, stash or reset.
- Read the answer with `bkit decisions answers` and go on.
- Never extend an approved `Sensitive-file changes` list: that cancels the approval.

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

**Pushing:**

- Push after the plan step is settled, after each finished task's commit and after the passed task group: `git push origin feat/981-design-stop-between`, alone in its command. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the remote branch holds a commit you do not have, stop and report it.

**The ending:** go on through the holistic gate and the Build Challenge rounds, push, and stop before Step 12, the full test run. I repeat it on the owner's computer, where the build also ends.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

**Working rules:**

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.
- Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.
- Whenever you stop, for any reason, first post an issue comment on #981 titled "Cloud build stopped" that says why. I see your pushes and comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

## Issue description — oldest

### Problem

At the end of `/bkit-design` and `/bkit-plan`, two commands run one after the other: `workflows close` (marks the run done and commits the record) and `branches land` (puts the document on `dev`). Three results of `branches land` are handled wrongly:

1. **Landed, but treated as failed.** Exit 18 (`EXIT_LANDED_UNVERIFIED`: landed, but the check afterwards could not confirm everything) and exit 19 (`EXIT_LOCK_LEFT`: landed, but the lock file was left behind) both mean the document is on `dev`. The workflow has no route for them, so it goes to the Failure Path and adds the `bkit:failed` label.
2. **Only waiting, but treated as failed.** When the landing gives up waiting for the tests lock (one test run at a time per machine), it should exit 81, which both workflows already answer with "run it again". Instead `branches land` exits 1 or 8, and the run fails.
3. **No command to repeat.** When nothing landed, the error text says "re-run the land" at most. It does not print the command.

This is finding N8 of [#964 — Tech debt review](https://github.com/cbartens/bkit/issues/964). It comes from reading the code. It was not reproduced.

Where it is in the code:

- `.bkit/core/workflows/bkit-design.md:698-702` and the same lines in `bkit-plan.md`: routes for exit 0 and exit 80, then `Else` → Failure Path.
- `.bkit/core/engine/commands/workflow/branches.ts:127-128`: `EXIT_LANDED_UNVERIFIED = 18`, `EXIT_LOCK_LEFT = 19`.
- `.bkit/core/engine/commands/workflow/branches.ts:3459-3464` and `.bkit/core/engine/commands/land.ts` (`checkLanding`): the lock wait becomes exit 8 or exit 1.

### Outcome

A design or plan that is on `dev` never gets `bkit:failed` because of exit 18 or 19. A landing that only waited runs again. A landing that did not happen shows the exact command to repeat.

### Success criteria

- Exits 18 and 19 count as landed in both workflows, with a warning for the loose end.
- `branches land` exits 81 when it gave up waiting for the tests lock, and the workflow runs the block again.
- Every other non-zero exit keeps the route it has today.
- When the landing did not happen, the exact `branches land` command is printed and shown in the final message.
- A test proves each changed exit code and each changed route.

### Constraints and non-goals

- No automatic resume: a run stopped between `workflows close` and `branches land` is not detected. Its branch and worktree remain, and a person or agent finishes it with the `branches land` command.
- The order of `workflows close` and `branches land` does not change.

### Decisions already made

- Fix `/bkit-design` and `/bkit-plan` together, with the same routes (1 December 2026).
- Land this before the local landing work in [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936), which changes the same steps (1 December 2026).
- Leave out the automatic resume, because no confirmed case exists (owner, 1 January 2027, [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441)).

### Open questions

None.

### References

- Plan: `docs/plans/202612/981-design-stop-between-plan.md`
- [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936)
- [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441)

**Audit provenance:** [#964 — Tech debt review](https://github.com/cbartens/bkit/issues/964).

## Issue comment — posted 2026-11-24T07:44:25.000Z

2026-11-24 · Tracker organisation

Filed [#981 — Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981) as a **Bug** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T22:39:21.000Z

2026-11-25 · Area filing review

Filed under Workflow engine, dispatch and resume [#753](https://github.com/cbartens/bkit/issues/753). The previous Area was [#750](https://github.com/cbartens/bkit/issues/750).

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-area-review-20261125-v2 -->

## Issue comment — posted 2026-12-01T07:33:29.000Z

2026-12-01 · Opening-round prep notes (v6.4 #1094)

Starting `/bkit-plan` now (zero v6.3 blockers; cleans close/land seam before `#937`). Manager-assumed defaults for the 3 bounded contract choices (owner approved all recommendations):
- **Include `bkit-plan.md`:** Fix both `bkit-design.md` and `bkit-plan.md` together (byte-identical close/land blocks).
- **Resume detection:** Detect `workflow-done` without a `close-transport` row (or canonical doc absent from `origin/dev`) and resume at `branches land`, keeping `workflows close` before the squash.
- **Sequencing:** Plan and land `#981` before `#937`.

## Issue comment — posted 2026-12-01T09:47:28.000Z

Landed the reviewed `/bkit-plan` for [#981 — Design: stopping between close and land loses the run and drops close links](https://github.com/cbartens/bkit/issues/981) locally on `dev` at `8e94acca3` (unpushed while v6.3 builds; worktree and branch pruned).

- **Plan:** `docs/plans/202612/981-design-stop-between-plan.md` (2 cohesive groups / 7 tasks / 26 `TEST FIRST` tests)
- **Verification:** Independent review (`rev-981-2`) **PASS** (0 CRITICAL, 0 HIGH, 0 MEDIUM); `bkit tests plan-check --existence=refuse --ledger-rows` = 0 problems / 0 existence findings; Prettier & Vale 0 errors; `ledger-integrity.test.ts` 31/31 passed.
- **Open Questions:** None (the 3 owner-settled assumptions from 2026-12-01 are recorded). Ready for `/bkit-build #981` (sequenced before [#937](https://github.com/cbartens/bkit/issues/937)).

## Issue comment — posted 2026-12-16T09:42:19.000Z

Owner confirmed Gate 1 on 2026-12-16 (all 3 `👤 ✅ Human Confirmation` boxes ticked on `dev`). Ready for `/bkit-build #981`.

## Issue comment — posted 2026-12-27T02:22:27.000Z

Added the missing `next:build` label (27 December 2026). The three confirmation boxes in the plan were ticked on 16 December, but no `next:*` label was added then, so this issue did not show up as ready. `bkit tests plan-check` on the plan reports 0 problems.

## Issue comment — posted 2026-12-31T03:48:00.000Z

## Owner's approvals before the build (Q7 and Q8, 31 December 2026)

The signed plan has no list of protected files. The owner's approval of 29 December ([Q6 A](https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472)) names five for this issue. A recheck of the plan against `dev` at `36ca7addb` found nine more, and the word-limit file.

**Q7, answered A: these nine files may change too, only for what the signed plan describes.**
- In `.bkit/core/engine/commands/workflow/`: `branches.ts`, `worktrees.ts`, `step-table.ts`, `status.ts`, `workflows.ts`, `fids.ts` and `roadmap.ts`.
- `.bkit/instructions.md`.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`.

**Q8, answered B: the workflow word limit in `scripts/gate/bkit-text-ceiling.json`.** The build cuts other wording first. If that is not enough, the manager may approve a rise of up to 250 words. Lowering the limit is included.

The owner's exact words in the manager's chat: "Q7 A, Q8 B". Any other protected edit is a new question for the owner.

The plan itself still needs ten corrections (moved line numbers, one test file name, two test setups that would not work as written). They follow just before the build starts, because [#1003 — Ship: the merge gate prints the next step](https://github.com/cbartens/bkit/issues/1003) and [#1013 — Tests in workflows: engine reads the verdict and routes the round](https://github.com/cbartens/bkit/issues/1013) change some of the same files first.

## Issue comment — posted 2027-01-01T07:50:17.000Z

## Plan made smaller: fix what counts as landed, no automatic resume

**Owner's decision of 1 January 2027** ([#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441)): fix which results of `bkit branches land` (the command that puts a finished design or plan on `dev`) count as landed. Leave out the automatic resume after a stop between `workflows close` and `branches land`, because no confirmed case exists.

The plan `docs/plans/202612/981-design-stop-between-plan.md` is edited in place, on local `dev` and not pushed yet: 3 tasks instead of 7, and 8 tests instead of 26.

**What this gives up:** a run stopped between the two commands has to be finished by hand. Its branch and worktree remain. Running `branches land` puts the document on `dev`. The issue's labels and the closing comment are then also done by hand. Invoking the workflow again starts a new run, as it does today.

### What the plan does now

- **Exits 18 and 19 count as landed.** In `/bkit-design` and `/bkit-plan` the run finishes normally, and the final message ends with a warning. No `bkit:failed` label.
- **Exit 81 means "wait, run it again".** Both workflows already do that for every command. What is missing is in the landing code: `branches land` turns the wait into exit 1 or 8.
- **Every other non-zero exit keeps its route.**
- **When the landing did not happen, the exact command to repeat is printed**, and the workflow shows it in its final message.

### Changed items

- **Acceptance Scenario:** narrative, success criteria, process sketch, example, edge cases and test list rewritten to the points above.
- **Breaking Changes:** no new output fields or flags any more. New: a list of the protected files that the plan still changes.
- **Open Questions & Assumptions:** the assumption about resuming is replaced by the decision of 1 January 2027.
- **Exit 18:** the lock file stays, and the next workflow on the issue takes it over.
- **Exit 19:** a lock file that cannot be removed is handled inside `branches land` itself, not in the shared lock code.
- **Docs:** `.bkit/workflows.md` gets the command that finishes a stopped run by hand.

### Task numbers

<!-- prettier-ignore -->
| Before | Now |
| --- | --- |
| 1, 2, 3, 7 | dropped |
| 4 | 4, smaller: only `land.ts` |
| 5 | 5, smaller: only `branches.ts` |
| 6 | 6, smaller: the landing routes, without the resume steps |

### Dropped

- **Tasks 1 and 2:** noticing a run that closed but did not land, and keeping its name and worktree. They only serve the automatic resume.
- **Task 3:** changes in `push-gate.ts` and `locks.ts`. The landing code can already tell a wait from a failure, and can catch the failed lock removal itself.
- **Task 7:** four end-to-end tests. Two tested the resume. Tasks 5 and 6 test the exit codes and the routes.
- **From Task 4:** new branches in the roadmap copy, ship close and failure record. Those commands keep today's behaviour.
- **From Task 5:** turning exit 17 into exit 18 when a PR merged but the fetch after it failed. That rare case still ends as failed.

### Please review

Christian, the three confirmation boxes in the plan are open again, because their text changed after you ticked them on 16 December. Please read the three 👤 sections and say whether they stand.

## Issue comment — posted 2027-01-01T11:30:20.000Z

## The owner confirmed the smaller plan, 1 January 2027

The owner answered "1 yes" in the chat of [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441), for the plan as described in [this comment](https://github.com/cbartens/bkit/issues/981#issuecomment-8276328492).

- **The three boxes** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions) are ticked in `docs/plans/202612/981-design-stop-between-plan.md`.
- **The protected files** that the plan lists are approved, including a rise of the workflow word limit by up to 250 words if the manager approves it.

Commit `dede635c3` on local `dev`, not pushed yet. No task changed, and nothing is built yet.

## Plan — docs/plans/202612/981-design-stop-between-plan.md — last committed 2027-01-01T11:29:17.000Z

<!-- bkit:anchor
baseSha: cac0183e41937ae8f35ed7e960e576ba9468c042
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Design and Plan Landing Exit Routes Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

At the end of `/bkit-design` and `/bkit-plan`, Close Workflow runs `bkit workflows close`, which marks the run `DONE` on `{BRANCH}`, and then `bkit branches land`, which puts the document on `origin/dev`. Three results of `branches land` are treated wrongly:

1. **Exits 18 and 19 count as failures:** Exit `18` (`EXIT_LANDED_UNVERIFIED`) and exit `19` (`EXIT_LOCK_LEFT`) both mean the document is on `origin/dev`. The workflow's `Route:` names only exits `0` and `80`, so both enter **Failure Path** and add `bkit:failed`. Exit `19` is also rarely returned: when removing the lock file throws, `landVerb` stops with an unhandled error after the landing.
2. **Exit 81 is never returned:** The **Commands** contract in both workflows already ends the turn and re-runs a block on exit `81`. `branches land` turns a wait for the tests lock into exit `1` (direct landing) or exit `8` (PR close) instead, so the workflow enters **Failure Path**.
3. **No command to repeat:** When nothing landed, the error text says "re-run the land" at most, without the command.

This plan fixes these three points in `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md` and the landing code. A run stopped between `workflows close` and `branches land` is not detected or resumed: a person or agent finishes it with the `branches land` command.

**Related Issues:**

- #981 — Design: a stop between close and land loses the finished run (open) — https://github.com/cbartens/bkit/issues/981
- #936 — Local landing for design, plan, build, debug and ship (open) — https://github.com/cbartens/bkit/issues/936
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #753 — Area: Workflow engine, dispatch and resume (closed) — https://github.com/cbartens/bkit/issues/753
- #750 — Area: Workflows, delegation and decisions (open) — https://github.com/cbartens/bkit/issues/750
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1094 — Manage: v6.4 milestone (closed) — https://github.com/cbartens/bkit/issues/1094

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a design or plan is on `dev`, its run ends as landed: a loose end is shown as a warning and never puts `bkit:failed` on the issue. When the landing only waited for the tests lock, the workflow runs it again. When nothing landed, the run shows the exact command that repeats the landing.

### Success Criteria

- Exits `18` and `19` of `branches land` continue Close Workflow as landed, show the loose end as a warning, and never enter **Failure Path**, in both `bkit-design.md` and `bkit-plan.md`.
- `branches land` exits `81` when the landing gate or a PR-close push gave up waiting for the tests lock, and the workflow re-runs the block.
- Every other non-zero exit keeps its route: exit `80` goes to the GitHub MCP steps, and the rest enter **Failure Path**.
- When `branches land` stops without a landing, stderr holds the exact `branches land` command to repeat, and the workflow's final message shows it.
- A test proves each changed exit code and each changed route.

### Process Sketch

- **WHEN** `branches land` exits `0` **→ THEN** Close Workflow continues as it does today.
- **WHEN** `branches land` exits `18` or `19` **→ THEN** the workflow holds `CANONICAL_REF` = `origin/dev` and the printed reason as `LAND_WARNING`, finishes Close Workflow, and ends the final message with the warning.
- **WHEN** `branches land` exits `81` because the tests lock stayed held **→ THEN** the workflow ends the turn and re-runs the block.
- **WHEN** `branches land` exits `80` **→ THEN** the workflow opens or merges the PR through the GitHub MCP and re-runs the command, as it does today.
- **IF** `branches land` exits with any other code **→ THEN** the workflow enters **Failure Path** and shows the printed command that repeats the landing.

### Concrete Example

**Setup:** A maintainer runs `/bkit-design` locally. The design passes, `workflows close` marks the run `DONE`, and `branches land` pushes the design to `origin/dev`. The lock file cannot be removed.

**Steps:**

1. `branches land` logs `Lock removal failed` and exits `19` → the workflow holds that line as `LAND_WARNING` and `CANONICAL_REF` = `origin/dev`.
2. Close Workflow goes on → the issue moves to review with its `next:*` label, and the links comment is posted.
3. The maintainer reads the final message → it shows the design summary, then the warning.

**Outcome:** The design is on `origin/dev`, the issue has no `bkit:failed` label, and the maintainer knows which lock file was left behind and can remove it.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `branches land` exits `18` because `{BRANCH}` carries work that `origin/dev` lacks, or because the audit after the landing failed | The workflow finishes as landed and shows the reason. The branch, the worktree and the lock file stay, and local `dev` is not moved. The next workflow reclaims the lock, because the run is `DONE`. |
| Removing the lock file throws (`EACCES` or `EPERM`) after the landing | `landVerb` catches the error, logs it with `Lock removal failed` and exits `19`. |
| The tests lock stays held during the direct landing's gate | `branches land` exits `81` at once, without using another landing attempt, and `origin/dev` is unchanged. Every other caller of `pushToDev` keeps its exit code and its route. |
| The tests lock stays held during a PR-close push: the first push, or the push after `dev` was merged into the PR branch | `branches land` exits `81`. The re-run reuses the open PR when there is one. |
| `branches land` exits `1`, `8`, `10` or `17` | The workflow enters **Failure Path**. The branch and its worktree stay, and the repeat command is shown. |
| The PR merged, but the fetch of `origin/dev` after the merge fails | `branches land` exits `17` and the workflow enters **Failure Path**, as it does today. |
| The session stops between `workflows close` and `branches land` | Nothing detects it. The branch and its worktree stay, and a person or agent runs the `branches land` command given in `.bkit/workflows.md`. Invoking the workflow again starts a new run, as it does today. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A tests-lock wait in the landing gate makes `pushToDev` throw `LandLockWait` after one attempt, with the exit code other callers get today | Unit | `.bkit/core/engine/commands/land.test.ts` | 4 |
| `branches land` exits `81` when the direct landing's gate waits on the tests lock | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` exits `81` when the first PR-close push, or the push after merging `dev`, waits on the tests lock | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` exits `19` when removing the lock file throws after the landing | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` prints the command to repeat on exits `8`, `17` and `81`, and not on exit `18` | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `bkit-design.md` and `bkit-plan.md` route exits `18` and `19` as landed, and show `LAND_WARNING` in the final message | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| `bkit-design.md` and `bkit-plan.md` carry the same landing routes: the **Commands** contract covers exit `81`, and the **Else** route shows the repeat command | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| The `Locks` bullet and the Close Workflow gate of both workflows accept a lock or worktree left behind by exit `18` or `19` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2027-01-01)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No CLI flag, output key or `status.jsonl` row changes. Changed behaviour and new names:

- `bkit branches land` exits `81` for a tests-lock wait, where it exited `1` (direct landing) or `8` (PR close).
- `bkit branches land` exits `19` when removing the lock file throws, where it stopped with an unhandled error.
- `bkit branches land` prints one more stderr line, with the command to repeat, when it stops without a landing.
- `LAND_WARNING`: a held value in `bkit-design.md` and `bkit-plan.md`, the reason printed on exit `18` or `19`.
- `LandLockWait`: an error class in `.bkit/core/engine/commands/land.ts`.

**Sensitive-file changes:** The owner approved the changes listed here on 1 January 2027.

- `.bkit/core/engine/commands/land.ts`: a tests-lock wait in the landing gate is reported as its own error.
- `.bkit/core/engine/commands/workflow/branches.ts`: `branches land` exits `81` on that wait, exits `19` when the lock file cannot be removed, and prints the command to repeat.
- `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md`: the landing routes, the `Locks` bullet, the final message and the Close Workflow gate.
- `.bkit/instructions.md`: the entries that hold those workflow lines.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the three tests of TASK 6.
- `scripts/gate/bkit-text-ceiling.json`: only when cutting other wording is not enough, a rise of up to 250 words that the manager approves.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2027-01-01)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (owner-settled on 2026-12-01):** `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` are fixed together, with the same landing routes → if `bkit-plan.md` stayed untouched, `/bkit-plan` would still put `bkit:failed` on a plan that landed.
- **Assumption (owner-settled on 2026-12-01):** `workflows close` stays before `branches land` → if [#936 — Local landing for design, plan, build, debug and ship](https://github.com/cbartens/bkit/issues/936) moved it, #936 would reorder Close Workflow itself.
- **Assumption (owner-settled on 2026-12-01):** This plan lands before [#936 — Local landing for design, plan, build, debug and ship](https://github.com/cbartens/bkit/issues/936) → if #936 landed first, the landing routes in both workflows and `branches.ts` would conflict.
- **Assumption (owner-settled on 2027-01-01):** No confirmed case exists of a run stopped between `workflows close` and `branches land`, so nothing detects or resumes one → if such stops happen, each one has to be finished by hand.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2027-01-01)_

---

## Alternative Approaches & Recommendations

1. **Smallest approach (taken):** Route exits `18` and `19` in the workflow text, return exit `81` where the landing already knows it waited, and print the command to repeat. It leaves out the automatic resume and gives up finishing a run stopped between `workflows close` and `branches land` without a person or agent.
2. **Change the workflow text only (rejected):** `branches land` never returns exit `81` today, and it stops with an unhandled error when the lock file cannot be removed, so the text alone would leave both cases in **Failure Path**.
3. **Add a `lock-wait` result to `DevPush` (rejected):** Every caller of `pushToDev` would need a new branch. An error class that keeps today's exit code changes `branches land` only.
4. **Print the landing result on exits `18` and `19` (rejected):** `canonicalRef` is always `origin/dev`, and the reason is already on stderr, so the workflow needs no new output.
5. **Run `branches land` before `workflows close` (rejected):** The close rows and telemetry travel to `dev` in the landed commit, and the order is shared with #936.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Detecting a run that closed but did not land, and resuming it at `branches land` | `Exempt`: no confirmed case exists, and the command finishes such a run by hand (owner, 2027-01-01) | A new issue, if a confirmed case appears |
| Returning exit `81` from the other callers of `pushToDev` (`workflows close --flush`, `workflows handover`, `roadmap mirror`, `branches push`) | `Exempt`: the goal covers `branches land` in `/bkit-design` and `/bkit-plan` only | A follow-up issue, if one of them should wait as well |
| Exit `17` when the PR merged but the fetch after it failed | `Exempt`: every exit other than `18`, `19` and `81` keeps its route | A follow-up issue, if it is seen in practice |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Local landing for design, plan, build, debug and ship | `#936` — https://github.com/cbartens/bkit/issues/936 | `bkit-design.md` Step 12, `bkit-plan.md` Step 8, `branches.ts` (`landVerb`) | Keep separate; this plan lands first. |
| Pre-push timeout flakes in `land.test.ts` (`pushToDev` cases) | `docs/failures.jsonl` keys `.bkit/core/engine/commands/land.test.ts pushToDev > *` | `.bkit/core/engine/commands/land.ts` | Keep separate; they concern test timeouts, not landing routes. |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The printed command repeats the flags of the call, which hold no secret, and `workflows fail` already removes the repo path from stderr before it posts it.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; no new runtime or dev dependencies are needed.
- [x] **Dependency Versions:** Checked toolchain (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`, `gh 2.102.0`) and ran `pnpm run bkit:deps:outdated` (only minor/dev updates on `vitest`, `oxlint`, `prettier`, `lint-staged`, `@types/node`, `vite`; none blocks build or tests).
- [x] **Existing-Solution Search (reuse over duplicate):** Searched `.bkit/core/engine/commands/workflow/`, `.bkit/core/engine/commands/land.ts`, `.bkit/core/workflows/`, and `docs/capabilities.md`; every change extends existing owners (`Reuse Inventory`).
- [x] **User Context:** Access to all target engine, workflow, doc, and test files in the worktree is confirmed; the owner settled the open questions on 2026-12-01 and the scope on 2027-01-01.
- [x] **Project Context:** Read the active rows of `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl` and `docs/failures.jsonl` (`467-bkit-noun-verb-commands-json-stdout-exit-codes`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`).
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/deployments.md`, and `docs/capabilities.md` via `.agents/docs.md` (`Documentation Consultation`).
- [x] **Prerequisite Plans:** None (`#981` has zero v6.3 blockers and lands before `#936`).

### Conditional

- [x] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [x] **Schema State:** Not applicable — no ledger, row format or output field changes.
- [x] **Architecture & UI:** Confirmed against `docs/architecture.md` — CLI mechanics stay in `.bkit/core/engine/commands/`, workflow sources in `.bkit/core/workflows/`, and host mirrors regenerate via `bkit upgrade`; no UI exists.
- [x] **Observability:** Confirmed against `docs/observability.md` — the new stderr lines use the existing `[bkit-branches]` prefix.
- [x] **Deployments & Setup:** Confirmed against `docs/deployments.md` § Autonomous phase-close prerequisites — direct-push and PR squash-merge landing semantics and `bkit [skip ci]` commit subjects remain unchanged.
- [x] **Notifications:** Not applicable — bkit has no toast or alert notification tier beyond CLI stderr and tracker comments.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [x] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [x] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [x] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — engine command and workflow mirror boundaries | `docs/architecture.md` § Package boundaries, § File placement | covered | None. |
| Technology | `docs/technology.md` | yes — `dist/` build and canonical sources | `docs/technology.md` § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — text printed to stderr and posted by **Failure Path** | `docs/security.md` § Input validation, § Workflow comment ownership | covered | None. |
| Testing | `docs/testing.md` | yes — test tier and runner | `docs/testing.md` § Tiers this project has, § Where tests live | covered | None. |
| Observability | `docs/observability.md` | yes — `[bkit-branches]` prefix | `docs/observability.md` § Log Format | covered | None. |
| Deployments | `docs/deployments.md` | yes — direct and PR landings | `docs/deployments.md` § Autonomous phase-close prerequisites | covered | None. |
| Workflows and instructions | `.bkit/workflows.md`, `.bkit/instructions.md` | yes — landing bullets, `Locks` clause, text ceiling | `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md` § Clauses, `.bkit/authoring.md` § Workflows Only | covered | Update both in TASK 6. |
| Data schema, UI, setup and noise | `docs/data-schema.md`, `docs/design.md`, `docs/setup.md`, `docs/noise.md` | no — no row, UI, setup or signal change | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database tables, and this plan changes no ledger row.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Recognise a tests-lock wait in the landing gate | `.bkit/core/engine/commands/land.ts` | `git grep -n "lock-wait" .bkit/core/engine/`, `git grep -n "pushToDev(" .bkit/core/engine/` | `underTestsLock` in `.bkit/core/engine/commands/workflow/junit.ts` — classifies a run from the lock's status file, which `runPushGate` already passes on; `checkLanding` does not use it | EXTEND | `checkLanding` runs the gate inside `underTestsLock` and throws `LandLockWait` on a wait. |
| Exit `81`, exit `19` and the repeat command | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n "EXIT_LOCK_LEFT\|AGENT_WAIT\|releaseLock" .bkit/core/engine/` | `landVerb`, `landDirect`, `landPr` and `mergeDevIntoPrBranch` in `branches.ts`; `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts` — `pushBranch` already returns `81`, and the landing turns it into `8` | EXTEND | Pass the wait on, catch a failed lock removal, and print the command. |
| Landing routes of both workflows | `.bkit/core/workflows/bkit-design.md` | `git grep -n "branches land" .bkit/core/workflows/`, `git grep -n "exit 81" .bkit/core/workflows/` | The Close Workflow `Route:` of `bkit-design.md` and `bkit-plan.md`; the **Commands** contract already covers exit `81` | EXTEND | Add one route for exits `18` and `19`, and show the repeat command on **Else**. |

## Architecture & Component Changes

The changes cover the landing code (`land.ts`, `branches.ts`), the two workflows, and the instruction store, catalogue, snapshots and generated copies that follow them.

**Ledger rows:** `981-landed-exits-fixed-no-automatic-resume`

### Database Migrations

None.

### Workflow Engine & Definitions

#### [MODIFY] `.bkit/core/engine/commands/land.ts`

- **Existence Check:** `.bkit/core/engine/commands/land.ts` exists.
- Export `LandLockWait`, a `CommandError` with code `EXIT.NO`. In `checkLanding`, run `runPushGate` inside `underTestsLock`, and throw `LandLockWait` when the result is `lock-wait`. The throw leaves `pushToDev` at once, without another attempt. Because the code stays `EXIT.NO`, the other callers of `pushToDev` behave as they do today.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/branches.ts` exists.
- `landDirect`: turn `LandLockWait` into `Stop(EXIT.AGENT_WAIT, …)`.
- `landPr` and `mergeDevIntoPrBranch`: when `pushBranch` returns `EXIT.AGENT_WAIT`, throw `Stop(EXIT.AGENT_WAIT, …)`. Every other push failure stays `EXIT_PUSH_FAILED`.
- `landVerb`: catch an error thrown by `releaseLock`, log it, and treat the lock as left behind, so the command exits `EXIT_LOCK_LEFT`.
- `landVerb`: when it stops with any error other than `EXIT_LANDED_UNVERIFIED`, log one line with the command to repeat. The command changes into the main checkout, calls the binary from `resolveBkitBinary`, and carries the flags this call was given.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`

- **Existence Check:** `.bkit/core/workflows/bkit-design.md` exists.
- Step 12, `Route:` of `branches land`: add one route for exit `18` **or** `19` after exit `0`. It holds `CANONICAL_REF` = `origin/dev` and the printed reason as `LAND_WARNING`, and continues with the next sub-step. Add to **Else** that the final message shows the printed command. Exit `81` needs no route, because the **Commands** contract covers it.
- Step 12, final return: show `{LAND_WARNING}` when held.
- `**Locks:**`: a lock left in place after the landing is a warning, not **Failure Path**.
- Gate 12: the worktree item also passes when `LAND_WARNING` names what was kept.

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** `.bkit/core/workflows/bkit-plan.md` exists.
- Make the same changes in Step 8, its final return, `**Locks:**` and Gate 8, word for word.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** `.bkit/instructions.md` exists.
- Update the entries that hold the changed workflow lines, then run `pnpm instructions:sync`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** `.bkit/core/.bkit/workflows.md` exists.
- Add `bkit branches land` to the **Tests-lock wait** bullet.
- Beside the `bkit branches land` bullets, state that exits `18` and `19` count as landed, and give the command that finishes a run stopped between `workflows close` and `branches land`.

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`

- **Existence Check:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt` exists.
- Regenerate it from `bkit-design.md`.

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`

- **Existence Check:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` exists.
- Regenerate it from `bkit-plan.md`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/instructions.md` | The entries that hold the changed workflow lines (TASK 6). |
| `.bkit/core/.bkit/workflows.md` | The tests-lock wait, the landed exits and the command to finish by hand, copied to `.bkit/workflows.md` by `upgrade` (TASK 6). |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Landing exit codes and their routes

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Report a tests-lock wait in the landing gate as its own error in `land.ts`
  - **UPDATE:** `checkLanding` in `.bkit/core/engine/commands/land.ts`: run the gate inside `underTestsLock`, and throw the new exported `LandLockWait` (code `EXIT.NO`) on `lock-wait`
  - **UPDATE:** `.bkit/core/engine/commands/land.test.ts`: add the unit test below, with a fixture gate that writes `lock=tests` and `outcome=gave-up` to `LOCAL_STACK_LOCK_STATUS_FILE` and exits 75
  - **READ:** `underTestsLock` in `.bkit/core/engine/commands/workflow/junit.ts`: how a wait is told from a failed gate
  - **READ:** `docs/testing.md`: unit tests with temporary Git repositories
  - **DONE WHEN:** a tests-lock wait makes `pushToDev` throw `LandLockWait` after one attempt with `origin/dev` unchanged, a failed gate still throws the error it throws today, and `land.test.ts` passes via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/land.test.ts` `throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock` fails on `pushToDev` throwing a plain gate-failure error

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Return exits 81 and 19 from `branches land`, and print the command to repeat, in `branches.ts`
  - **UPDATE:** `landDirect` in `.bkit/core/engine/commands/workflow/branches.ts`: turn `LandLockWait` into exit `81`
  - **UPDATE:** `mergeDevIntoPrBranch` in `.bkit/core/engine/commands/workflow/branches.ts`: pass on `EXIT.AGENT_WAIT` from `pushBranch`
  - **UPDATE:** `landPr` in `.bkit/core/engine/commands/workflow/branches.ts`: pass on `EXIT.AGENT_WAIT` from the first `pushBranch`
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: exit `19` when `releaseLock` throws, and log the command to repeat on every stop except exit `18`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches-sync.test.ts`: add the four unit tests below to `describe("branches land")`. Make the lock removal fail with a read-only log folder inside the file's `unlessRoot` helper, and make a PR push wait with a `pre-push` hook that writes the lock status file
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the binary the printed command calls
  - **READ:** `docs/architecture.md`: shared exit codes and a command's own exit codes
  - **READ:** `docs/testing.md`: unit tests with temporary Git repositories and stubbed binaries
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `branches land` exits `81` on a tests-lock wait in the direct landing and in both PR-close pushes, exits `19` when the lock removal throws, prints the command to repeat on every stop except exit `18`, and all tests in `branches-sync.test.ts` pass via `pnpm bkit:test:file`, the existing exit `8`, `17` and `18` cases included
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 81 when the direct landing waits on the tests lock` fails on `branches land` exiting 1
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 81 when a PR-close push waits on the tests lock` fails on `landPr` and `mergeDevIntoPrBranch` exiting 8
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 19 when removing the workflow lock throws after the landing` fails on `branches land` stopping with an unhandled `EACCES` error
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18` fails on stderr holding no `branches land` command

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Route exits 18 and 19 as landed in `bkit-design.md` and `bkit-plan.md`, and update the docs and generated copies
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the Step 12 landing routes and final return, `**Locks:**` and Gate 12
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same changes in Step 8, `**Locks:**` and Gate 8
  - **UPDATE:** `.bkit/instructions.md`: the entries that hold those lines, then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Tests-lock wait** bullet, the landed exits and the command to finish by hand
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated by the same command; then run `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three tests below
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only and § Docs
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: the word limit for workflows; cut other wording first
  - **READ:** `docs/technology.md`: `dist/` freshness and generated copies
  - **DEPENDS ON:** 5
  - **DONE WHEN:** both workflows carry the same landing routes, `pnpm instructions:sync`, `pnpm bkit:text:ceiling check`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `node dist/cli.js check` exit 0, and `workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts` and `close-squash.integration.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan route branches land exits 18 and 19 as landed with a warning` fails on both workflows sending exits 18 and 19 to **Failure Path**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan carry the same landing routes and show the command to repeat on Failure Path` fails on the **Else** route naming no command
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan accept a lock or worktree left behind after the landing` fails on `Locks` sending every left-over lock to **Failure Path**

<!-- bkit:task 6 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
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

- [ ] **Plan & Ledger Validation:** `node dist/cli.js tests plan-check --plan=docs/plans/202612/981-design-stop-between-plan.md --existence=refuse --ledger-rows --log=docs/plans/202612/logs/981-design-stop-between/plan-update-check.md` passes.
- [ ] **Unit & Audit Tests (`.bkit/core/engine/commands/land.test.ts`, `.bkit/core/engine/commands/workflow/branches-sync.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/tools/{instructions,instructions-coverage,instructions-sources}.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` and `.bkit/core/engine/render/trackers.test.ts`):** each file passes via `pnpm bkit:test:file`.
- [ ] **Integration Tests (`.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`):** the existing cases, which run the landing line of both workflows, pass after `pnpm build`.
- [ ] **Build Configuration, Ceiling & Drift Checks:** `tsconfig.json` keeps test files out of `dist/`; `pnpm instructions:sync`, `pnpm bkit:text:ceiling check`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:check:dist` and `node dist/cli.js check` pass.
- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script (`pnpm bkit:gate:static-unit-integration`) and `bkit check` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 (exit 19):** In a scratch checkout with a bare `origin` remote, close a design run, make the folder that holds its `.lock` read-only, and run `node dist/cli.js branches land`. Confirm exit `19`, `Lock removal failed` on stderr, and the design on `origin/dev`.
- [ ] **Step 2 (repeat command):** In the same checkout, make `origin` unreachable, run `node dist/cli.js branches land`, restore `origin`, and run the printed command. Confirm that the design lands.
