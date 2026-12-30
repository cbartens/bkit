## Session Prompt — this run's, newer than everything below

/bkit-build #849

The setup check is accepted. Here is the real task: build issue #849 — Keep local dev synchronized after workflow close, https://github.com/cbartens/bkit/issues/849. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/849-keep-local-dev:refs/remotes/origin/feat/849-keep-local-dev dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/849-keep-local-dev` must print 457767e23a2a3c43b168672b39d52defc1abd3d5. If it does not, stop and say so.
2. `git switch -c feat/849-keep-local-dev --track origin/feat/849-keep-local-dev`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#849` and work through it. The feature id is `849-keep-local-dev`. This is a fresh build from a finished, signed plan: `docs/plans/202611/849-keep-local-dev-plan.md`, 11 tasks in four groups. Build from that plan; do not write another one. Work in this clone and adopt this branch; do not make another one. The branch is ahead of `origin/dev` by design: never rebase it or reset it to `origin/dev`.

What the owner decided, in the words the manager has on record:

- 29 December 2026, 21:26 UTC: "Q18 A" (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.
- 27 December 2026: the owner ticked the plan's three confirmation boxes.
- 29 December 2026, 12:56 UTC: "Q5 A" (https://github.com/cbartens/bkit/issues/849#issuecomment-8186122827). It accepts the two plan corrections of 29 December (https://github.com/cbartens/bkit/issues/849#issuecomment-8179346046) and these protected edits: `.bkit/core/engine/checks/status-holes.ts` stops expecting the step `ship-switch-to-dev`; `.bkit/core/workflows/bkit-ship.md` loses that step and the closing step is renumbered; `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md` and `bkit-debug.md` get the wording on publishing to `dev` and updating local `dev`; and the installed and built copies of these files.

If the workflow stops for a plan review or for these protected edits, do not record an answer yourself. Push the branch, post an issue comment that names everything in the plan or its protected files that the lines above do not cover (or `nothing`), and end your turn. I record the owner's answer on the branch from the owner's computer and send you the commit. You fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on.

Limits:

- The plan is from November and its line numbers are out of date. Some tests it names have moved to `workflows-close.test.ts` and `branches-sync.test.ts`. Find the current place of each function and test in the plan-currency step, and name every difference that changes a task.
- NEVER run `bkit branches land`, `bkit branches sync-dev`, `bkit branches push --mode=dev`, a workflow close with publishing or a `workflows handover --push` against this repository. The tests build their own temporary repositories. The manual checks of the plan (Steps 1 to 4 near its end) are mine, on the owner's computer: record them as "not run" with that reason.
- The automatic sync only ever fast-forwards. It changes no local commit, staged change, edit, active branch or other worktree, and a blocked sync never fails a landing.
- If the word limit (`pnpm bkit:text:ceiling check`) refuses new wording, stop and report the exact old and new counts and the added sentences. Raise nothing yourself.
- Overlap: #1374 changes `workflows.ts`, #1015 changes `status-holes.ts`, #1316 and #1376 change `bkit-build.md` and `workflow-shape.test.ts`. Change only the lines your tasks need.

Allowed files: those in the plan's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion that does not state the old behaviour stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`. For the two direnv tests you may take the finished repair: the change to `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` alone (`pathWithoutDirenv`) from commit e0160ae760f6f5619dbaf9967d5e85b6394d3eea on `feat/1399-cloud-code-push`, as its own commit with a `directed-fix` row. The owner approved that edit with "Q20 A" (https://github.com/cbartens/bkit/issues/1399#issuecomment-8201310371). Take it only when one of your gates reaches that file. Never take the `rm` stand-in off PATH. If a group or holistic gate is red only through those four, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer. That is one reason why you stop before the full test run.

Pushing:

- Push after the plan step is settled and after each passed task group: `git push origin feat/849-keep-local-dev`, alone in its command. No timestamp or other command in the same call: a plus sign after the push text matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the cause is outside your allowed files, stop and report the failing check and the error text.
- If the remote branch holds a commit you do not have, stop and report it.

The ending: go on through the holistic gate and the Build Challenge rounds, push, and stop before Step 12, the full test run. I repeat it on the owner's computer, where the build also ends. No pull request, no roadmap row, no write to `dev` on GitHub, no other branch.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- At any other question that needs a person, show it word for word and end your turn. The manager answers.
- Report any refusal word for word, and never try the refused thing another way.
- Whenever you stop, for any reason, first post an issue comment on #849 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

## Issue description — oldest

### Problem

Local `dev` and `origin/dev` keep ending up ahead of or behind each other after workflows finish. The owner has to reconcile them by hand, and a successful close doesn't say whether local `dev` was brought up to date or only GitHub's copy.

Source inspection on 2026-11-03 found:

- Ship Step 13 runs `branches sync-dev` before Step 14 lands the final DONE bookkeeping commit. So the close can move `origin/dev` again after local `dev` was synced.
- `syncDevVerb` returns success when `fastForwardDev` reports `skipped`. That keeps the landing a success, but it is no proof that local `dev` is in sync.
- `fastForwardDev` refuses non-fast-forward updates and prints generic `git pull --rebase` / push advice. When local-only commits were already published inside a squash, that advice replays changes `origin/dev` already holds.
- The shared landing routine uses a throwaway checkout so it never publishes unrelated local commits or disturbs another agent's work. Keep that protection.

The checkout was 19 commits ahead and 1 behind its cached `origin/dev` during the investigation (no fetch, so not a live count).

### Scope decision (2026-11-10)

**In scope: the automatic sync at close, and honest reporting.** Nothing else.

**Out of scope: the recovery tool.** That covers `bkit branches dev-status`, `bkit branches dev-reconcile`, `@bkit-utility-sync-dev`, the proof of which local commits GitHub already holds as copies or squashes, replaying unpublished commits, `dev-backup/*` branches and the hold ref.

Why it was cut:

- The recurring pain is local `dev` falling behind after a close. A fast-forward after the last landing fixes it. Nobody has hit a case the automatic sync can't handle often enough to need a tool.
- The design (`docs/plans/202611/849-keep-local-dev-design.md`) made the cheap fix wait for the expensive one. WS-6, the automatic sync, `Requires [WS-1, WS-3, WS-4]`, only because its message points at the recovery tool.
- The recovery tool brought most of the risk. The design run's spike disproved 5 of its 11 claims, and the run ended in a Workflow Failure at its summary step. The design's open questions are mostly about the recovery tool: empty replays, adopting while `dev` is checked out, the hold ref, merge commits, how GitHub reports a protected-branch refusal.
- Its test list covers cases nobody has seen, such as refusals under a non-English git locale, commits empty from the start, the server refusing a push the owner already approved, and install failing after a fast-forward.

If divergence that needs a tool keeps happening after this ships, open a new issue with the real cases attached.

Grill answers withdrawn by this cut: Q4 (recovery tool form), Q5 (replay strategy), Q6 (proving "already on GitHub"), Q8 (backup branch) and Q9 (recovery checks). Q1-Q3, Q7, Q10 and Q11 stand.

### Outcome

Every close that lands on `dev` leaves local `dev` level with `origin/dev` when a fast-forward can do it safely. When it can't, the final message says plainly that the work landed, how far local `dev` is ahead or behind, why it wasn't moved, and what to do by hand.

### Success criteria

- After every push to `dev` (design/plan close, ship close including the final `ship DONE` commit, build/debug `branches push --mode=dev`, failure-record handovers, roadmap mirror pushes), a clean local `dev` that is only behind ends equal to `origin/dev`. Equal stays a no-op.
- Each of those paths reports one result: equal, fast-forwarded, ahead, divergent, blocked (with the reason) or unavailable (fetch failed). A blocked sync never turns a successful landing into a failure.
- When the fast-forward succeeds but the frozen install fails, the close still exits 0 and its sync line says the install failed and how to re-run it. No `friction` row. Standalone `bkit branches sync-dev` keeps exit 16.
- Local commits, staged changes, working-tree edits, the active branch and other worktrees are never changed by the automatic sync.
- The ahead / divergent message gives the counts and a plain manual step. It drops the `git pull --rebase` advice, which is wrong when local commits were already squashed into `origin/dev`.
- Ship's sync moves into `workflows close`, after the final `ship DONE` landing. Ship Step 13 is removed.
- Tests: equal / behind / ahead / divergent; edited and occupied worktrees; fetch failure; a ship close PR that stays unmerged (reports "landing pending"); a landed close whose sync is blocked still exits 0.

### Design workstreams kept

From `docs/plans/202611/849-keep-local-dev-design.md`:

- **WS-6** automatic sync core (`syncLocalDev`), with the ahead/behind count from `rev-list --left-right --count` only. No copy classification, so no dependency on WS-1, WS-3 or WS-4.
- **WS-7** engine caller wiring and the reachability contract test.
- **WS-8** workflow display of the sync line.
- **WS-9** ship Step 13 retirement.
- **WS-5**, reduced: remove the wrong `git pull --rebase` advice, and point the advice at a manual step instead of a recovery tool.

Dropped: WS-1 (except the ahead/behind count), WS-2, WS-3 and WS-4.

### Constraints and non-goals

- No reset, force-push of shared branches, automatic stashing or rewriting of shared history.
- The automatic sync only ever fast-forwards.
- A successful landing stays successful when the local sync is blocked; the final message discloses the local state.
- Keep the isolated landing architecture (#639).
- Feature-branch catch-up belongs to #842.
- Non-goal: any tool that reconciles an existing divergence (see Scope decision).

### Next step

Run `/bkit-plan #849`. The design `docs/plans/202611/849-keep-local-dev-design.md` holds only the kept workstreams (WS-5 to WS-9, one suggested plan P-1 that requires nothing) and the install-failure answer above. `/bkit-plan` reads it from `origin/dev`, so the design commit must be pushed first.

### References

- [#639 — Land parallel workflow closes on dev without colliding](https://github.com/cbartens/bkit/issues/639): the existing safe-fast-forward and isolated-landing contract.
- [#842 — Ship fails when the local feature branch differs from GitHub's](https://github.com/cbartens/bkit/issues/842): gap E, unpushed `dev` changes later held inside a squash.
- [#885 — Necessity and simplicity across design and review](https://github.com/cbartens/bkit/issues/885): this cut is one of its worked examples.
- [#911 — Ship: a failed merge never reaches the diagnose and fix steps](https://github.com/cbartens/bkit/issues/911): blocks this issue. Both remove steps from `/bkit-ship` and renumber the ones after; #911 goes first.
- `.bkit/core/workflows/bkit-ship.md` § Step 13 — Update Local Dev; § Step 14 — Close Workflow.
- `.bkit/core/engine/commands/workflow/branches.ts`: `syncDevVerb`, `fastForwardDev`, `pushOwnCommits`.
- `.bkit/core/engine/commands/workflow/workflows.ts`: `shipClose`.
- `.bkit/core/engine/commands/land.ts`: shared isolated landing routine.

Priority: High (recurring sync defect, misleading success reporting). Size: S-M (sync core, caller wiring, display, ship step removal, tests). Next step: plan.


**Audit provenance:** [#843 — Friction triage](https://github.com/cbartens/bkit/issues/843).

## Issue comment — posted 2026-11-10T01:51:59.000Z

### Open questions answered, design narrowed in place

**Install failure after the close fast-forwards local `dev`:** the close exits 0 and its sync line says the install failed and how to re-run it. No Failure Path and no `friction` row. Standalone `bkit branches sync-dev` keeps exit 16 for a person at a terminal.

That was the only open question from the last design summary about the part we kept. The other six (empty replays, adopting while `dev` is checked out, the utility running prepare, the hold ref, merge commits, how GitHub reports a protected-branch refusal) were about the recovery tool and go with it.

**Design edited in place instead of a full re-run.** `docs/plans/202611/849-keep-local-dev-design.md` now holds only WS-5 (reduced) and WS-6 to WS-9. WS-6 requires nothing, and one suggested plan, P-1, covers all five. The spike's findings that touched the kept part are already handled: blocked reasons are read from git state, not git's translated error text, and the copy count is gone.

Changes beyond deleting the recovery parts:

- Ahead / behind come from `rev-list --left-right --count` only, with no copy count.
- The routine debug-on-dev line uses `replayedOwn`, the number of the run's own commits `pushOwnCommits` replayed. That number is exact without classifying commits.
- The ahead / divergent lines point at `git log --oneline origin/dev..dev` and say "bring local dev level by hand". They name no reset command, because agents read the line.
- The "publish dev (git push origin dev)" advice in `unpushedDevCause`, `inheritedDevRefusal` and the base-branch refusal stays unchanged. Changing it is #842 gap E's job.
- The test list is the issue's: equal / behind / ahead / divergent, edited and occupied worktrees, fetch failure, an unmerged ship close PR (`pending`), and a landed close with a blocked sync still exiting 0.

**Next step:** `/bkit-plan #849`, once the design edit is on `origin/dev`.

## Issue comment — posted 2026-11-10T23:20:24.000Z

**Blocked by [#911 — Ship: a failed merge never reaches the diagnose and fix steps](https://github.com/cbartens/bkit/issues/911).** Added to the `bkit:blocked-by` block at the end of the body and as a GitHub "blocked by" link.

Why: both issues remove steps from `/bkit-ship` and renumber the steps after them. #911 deletes Steps 11-12, and this issue retires Step 13 and renumbers Close Workflow. If this one lands first, #911's plan points at step numbers that no longer exist. #911's plan already says to build it first and rebase this one onto steps 1-12.

`/bkit-build #849` stops at its blocker check until #911 is closed.

Plan status: `docs/plans/202611/849-keep-local-dev-plan.md` passes `bkit tests plan-check` with 0 problems. Its 3 open questions all have a default (option A), so build can run on the defaults. Moved to **Ready**.

## Issue comment — posted 2026-11-16T02:05:06.000Z

**Cross-check against the review in [#964 — Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964), 2026-11-16.** Finding ids (O5, O6 …) are that issue's. Nothing in this issue was changed.

**One finding works against this issue's outcome, and it is not on this issue's list of paths that push to `dev`.**

- **O5:** after a plan closes, the owner-answers round edits `docs/plans/{YYYYMM}/{FID}-plan.md` in the main checkout and commits there (`.bkit/core/workflows/bkit-plan.md:551`). That commit is never pushed (`:562`). So every answers round leaves local `dev` ahead of `origin/dev`. This issue's sync only moves a local `dev` that is behind, so from then on it reports "ahead" and leaves it. Design has the same round.
- The same finding from the other side: when local `dev` already has unpushed commits, the land step skips the fast-forward (`branches.ts:3136-3146`), so the plan file the answers round wants to edit is not in the main checkout at all.
- Remedy proposed in the review: one engine command that applies the answers on `origin/dev` and lands them. No issue is filed for it.

**Findings this issue makes rarer but does not remove:**

- **O6:** a plan is generated without its design when local `dev` is behind, because `fids design` reads only the main checkout's working tree (`fids.ts:1005`, `1017`) and `bkit-plan.md:180` then leaves `PARENT_FID` empty without a word. With this issue, "behind" happens less often. It still happens when the sync is blocked, or on another machine.
- **N14:** `.bkit/workflows.md:916` says the design branch starts from local `dev` when it is ahead. The code always uses `origin/dev` (`worktrees.ts:214-231`).

**Two filed bugs name this issue as related:**

- [#971 — Debug: Stop on dev then resume leaves fix commits unpushed](https://github.com/cbartens/bkit/issues/971): the Stop step's `workflows handover --push` is one of the "failure-record handover" pushes this issue lists.
- [#976 — Plan: Step 7 push leaves the remote branch and worktree behind](https://github.com/cbartens/bkit/issues/976): the leftover branches it describes include `origin/feat/849`.

**Branch state:** `feat/849` adds no source that `dev` lacks. `origin/feat/849` sits on a `summary bkit [skip ci]` commit left by the plan run.

## Issue comment — posted 2026-11-16T11:06:12.000Z

The assumption here is that the existing "publish dev" advice stays unchanged. The only record of that is the open deferral `849-publish-dev-advice-stays-with-842` in `docs/deferrals.jsonl` (finding `deferrals-3`, `docs/audits/202611/deferrals-20261116T065554Z.md`). Once local dev is kept in step after a close, the advice at these four places says the wrong thing, so please add rewording them to the acceptance criteria (read on `dev` on 2026-11-16, not run):

- `.bkit/core/engine/commands/workflow/branches.ts`, `unpushedDevCause` (`:3177`, text at `:3182`).
- `.bkit/core/engine/commands/workflow/worktrees.ts`, `inheritedDevRefusal` (`:354-363`). The ledger row names `branches.ts` for this one; it is in `worktrees.ts`.
- `worktrees.ts:349`, `assertShipEligible` ("Publish ${DEV} separately").
- `worktrees.ts:1165`, the exit-code help text "publish dev, then re-run".

Related: [#842 — Ship fails when the local feature branch differs from GitHub's](https://github.com/cbartens/bkit/issues/842). Raised by [#968 — Sweep the deferrals and failures parked since v6.1.1 before v6.2](https://github.com/cbartens/bkit/issues/968).

## Issue comment — posted 2026-11-24T07:37:46.000Z

2026-11-24 · Tracker organisation

Filed [#849 — Keep local dev synchronized after workflow close](https://github.com/cbartens/bkit/issues/849) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

The original finding retains its audit provenance in both directions. [#843](https://github.com/cbartens/bkit/issues/843).

Former parent: [#843](https://github.com/cbartens/bkit/issues/843).

Status: Ready · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-12-01T07:52:32.000Z

2026-12-01 · Opening-round owner decision (`849-refresh-plan-fold-publish-dev-advice`): refreshing `docs/plans/202611/849-keep-local-dev-plan.md` against current 12-step Ship (retiring Step 11 instead of 13) and folding the four publish-dev advice rewordings (`849-publish-dev-advice-stays-with-842`) into the plan.

## Issue comment — posted 2026-12-01T09:30:24.000Z

Refreshed `docs/plans/202611/849-keep-local-dev-plan.md` against current `dev` and landed locally on `dev` at `f0bd90fd3` (unpushed while v6.3 builds; worktree and branch pruned).

**What changed in the refresh:**
- Aligned Ship step numbering with the post-[#911](https://github.com/cbartens/bkit/issues/911) 12 → 11-step layout (retiring Ship Step 11, updating `step-table.test.ts`, `progress.integration.test.ts`, and `.bkit/core/.bkit/workflows.md`).
- Folded the 4 `publish-dev` advice strings from `849-publish-dev-advice-stays-with-842` per owner decision `849-refresh-plan-fold-publish-dev-advice`.
- Verified `branches force-build`, `handoverVerb`, `classifyAt(root)` fallback, and offline close isolation for existing `workflows.test.ts` cases.
- Independent review (`rev-849-3`): **PASS** (0 CRITICAL, 0 HIGH, 0 MEDIUM); `bkit tests plan-check --existence=refuse --ledger-rows` = 0 problems / 0 existence findings; Prettier and Vale clean (0 errors).

**Owner action before `/bkit-build #849`:**
- The 3 Gate 1 human-confirmation checkboxes in `docs/plans/202611/849-keep-local-dev-plan.md` remain unticked (`- [ ]`) for your sign-off.

**Minor `LOW` notes for the builder (`rev-849-3`):**
- Also update the 3 extra numeric `12` → `11` ship-step-count doc refs (`.bkit/core/.bkit/workflows.md:1636`, `.bkit/core/.bkit/templates.md:312`, `.bkit/core/.bkit/README.md:56`).
- `91% · Step 10/11` advances the progress bar from 8 to 9 filled cells (`█████████░`) in `step-table.test.ts` and `workflows.md:714`.

## Issue comment — posted 2026-12-27T02:22:34.000Z

[#1315 — Reword the publish-dev advice in the ship refusals](https://github.com/cbartens/bkit/issues/1315) is closed as a duplicate of this issue (27 December 2026), because Task 4 of this plan rewords the same messages.

**One difference to settle when the plan is signed off:**

- **This plan (Task 4)** removes the `git push origin dev` advice everywhere, and tells the user to bring local `dev` level with `origin/dev` by hand.
- **The closed issue** wanted that advice removed only where a run lands on local `dev`. Where a run pushes `dev`, the message would still name `git push origin dev`. It also wanted one shared helper to build the wording, so the messages cannot drift apart.

The plan is unchanged.

## Issue comment — posted 2026-12-27T03:13:30.000Z

## Owner sign-off, 27 December 2026

The owner confirmed the acceptance scenario, the breaking changes, and the open questions and assumptions in `docs/plans/202611/849-keep-local-dev-plan.md`. The plan is ready to build.

**Owner's answer:** the four refusals that ask for `dev` to be published use one message for every run: look at the unpushed commits with `git log --oneline origin/dev..dev`, then publish or drop them. The wording does not depend on whether the run pushes `dev`.

No task changed. The plan file edit is not on GitHub yet.

## Issue comment — posted 2026-12-29T08:23:05.000Z

The plan has two small corrections: [`849-keep-local-dev-plan.md`](https://github.com/cbartens/bkit/blob/dev/docs/plans/202611/849-keep-local-dev-plan.md). Both come from code that landed after the plan was written. No task was added, removed or renumbered.

**Your sign-off of 27 December did not cover these two points.** Your ticked boxes are unchanged. If you disagree with either one, say so before the build starts.

1. **Ship still starts the background disk clean-up (Task 6).**
   - The plan removes ship's Step 11, which runs `bkit branches sync-dev`. Since [#1242 — Prune bkit-outbox, run disk prune on merge, and tip machine setup](https://github.com/cbartens/bkit/issues/1242), that command also starts the clean-up that frees disk space (`maybePruneDisk`). Ship's close pushes to `dev` by another route that never starts it.
   - Built as written, the plan would have stopped ship from starting the clean-up. Now ship's close starts it, right after it updates local `dev`.
   - Task 6 has one new test for this (8 instead of 7), and one line of `.bkit/templates.md` § Disk prune is updated.
2. **After a failed or stopped run, the message about local `dev` names the right commit (Task 7).**
   - Since [#1211 — Unattended runs wait on open questions instead of failing](https://github.com/cbartens/bkit/issues/1211), `bkit workflows handover` can push to `dev` twice: once for the record, and once to note that its comment was posted.
   - The plan already updated local `dev` after both pushes, but it took the commit and pull request from the first one. It now takes them from the last push that reached GitHub.
   - No test was added, because Task 7 is at its limit of 10. Its first test now covers the two-push case instead of the one-push case.

**Also seen, not changed:** some tests the plan names have since moved to `workflows-close.test.ts` and `branches-sync.test.ts`, and its line numbers are out of date. The build has to find the current places.

### Dropped

- The one-push version of Task 7's first test (`--push on dev emits localDev fast-forwarded from the handover JSON`). The two-push version replaces it and checks the same output.

## Issue comment — posted 2026-12-29T12:53:24.000Z

Answered: A Approve both, by owner, 2026-12-29 12:56 UTC

This is the next local build after [#1367 — Worktree setup fails when pnpm asks to rebuild node_modules](https://github.com/cbartens/bkit/issues/1367).

**Q5 — Do you approve the two plan corrections of today and the protected edits of this build?**

**Background:** after a workflow closes, your local `dev` can stay behind GitHub's. This build keeps the two in step. You signed the plan on 27 December. Two small corrections came after that ([comment](https://github.com/cbartens/bkit/issues/849#issuecomment-8179346046)), and the plan never listed its protected files for approval.

**The two corrections:**

1. Ship keeps starting the background disk clean-up. Built as first written, the plan would have stopped that by accident.
2. After a failed or stopped run, the message about local `dev` names the last commit that reached GitHub, not the first one.

**The protected edits:**

- `.bkit/core/engine/checks/status-holes.ts` (the check that reports skipped steps): it stops expecting the step `ship-switch-to-dev`, because this plan removes that step.
- `.bkit/core/workflows/bkit-ship.md`: that step goes, and the closing step is renumbered.
- `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md` and `bkit-debug.md`: the wording on publishing to `dev` and updating local `dev`.
- The installed and built copies of these files.

**Options:**

- A) Approve both: the build can start as soon as #1367 has landed.
- B) Approve only the corrections: the build waits until the protected edits are settled.
- C) Neither: #849 waits, and I start another ready issue in its place.

Recommended: A) Approve both — step 6 (more reliable, and worse on nothing): the first correction prevents a real loss, and the check changes only because the step it looks for is gone.
Default if unanswered: #849 waits, and the next ready issue goes first.

**Who can answer:** only you. Both a signed plan and a protected file need the owner.

## Plan — docs/plans/202611/849-keep-local-dev-plan.md — last committed 2026-12-29T08:22:25.000Z

<!-- bkit:anchor
baseSha: c12808aa7d4c89d9098f54d17f5a12bc6c56ba54
baseRef: origin/dev
designPath: docs/plans/202611/849-keep-local-dev-design.md
designBaseSha: d59bafecfe3f0d34093c043cbe644b6d0ba5b7ab
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Keep Local `dev` Level With `origin/dev` After Every Landing Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

**Workstreams covered:** WS-5 (reduced, plus the 4 "publish `dev`" advice sites folded in by the 2026-11-16 issue comment and decision `849-refresh-plan-fold-publish-dev-advice`), WS-6, WS-7, WS-8 and WS-9 of `docs/plans/202611/849-keep-local-dev-design.md`, as narrowed by the issue's Scope decision (2026-11-10) and its comments of 2026-11-10 and 2026-11-16. WS-1 to WS-4 are dropped.

**Workstream dependencies this plan needs:**

<!-- prettier-ignore -->
| Workstream | Requires (as narrowed) | Plan groups |
| --- | --- | --- |
| WS-6 Automatic sync core (`syncLocalDev`) | none (the ahead / behind count comes from `rev-list --left-right --count`, not from WS-1) | Groups 1 and 2 |
| WS-5 Advice text (`git pull --rebase` + the 4 "publish `dev`" sites) | none | Group 2 |
| WS-7 Engine caller wiring + reachability contract test | WS-6 | Group 3 |
| WS-8 Workflow display of the sync line | WS-7 | Group 4 |
| WS-9 Ship Step 11 retirement | WS-7 | Group 4 |

## Context & Goals

Local `dev` and `origin/dev` drift apart after workflow closes, and the owner reconciles them by hand. Source inspection shows four causes, which this plan removes while keeping the isolated landing routine (#639):

- Ship Step 11 runs `branches sync-dev` before Step 12 lands the final `ship DONE` commit, so the close moves `origin/dev` again after local `dev` was synced. (Ship had 14 steps when this issue was opened; #911 dropped its two unreachable diagnose / fix steps, making Update Local Dev Step 11 and Close Workflow Step 12.)
- `fastForwardDev` (`.bkit/core/engine/commands/workflow/branches.ts:3248`) returns `skipped` for ahead, divergent and refused cases alike, and `syncDevVerb` (`:2825`) reports success on it. Nothing tells the owner which case happened.
- The ahead message (`branches.ts:3266`) and the replay log in `pushOwnCommits` (`:1382`) advise `git pull --rebase`, which replays commits `origin/dev` already holds when they were squashed into it; and four refusal / help strings (`branches.ts:3304`, `worktrees.ts:391`, `:404`, `:1940`) still tell the owner to blindly `git push origin dev` / `publish dev`, which says the wrong thing once local `dev` is kept in step automatically and may hold squashed copies or unreviewed commits.
- Only `branches land` and `branches sync-dev` try to move local `dev` at all. The roadmap mirror, ship's close, the in-place debug push on `dev`, the CI re-trigger (`landEmptyOwnCommits` and `pushBranch`) and the failure-record handover (including ship's `ship-failed/{FID}` PR fallback from #811 / #1042) push `dev` and leave local `dev` behind. (`branches force-build` refuses `dev`/`main` before pushing, and emits `localDev: pushed.out.localDev`, always `null`, for output-shape parity.)

Goals:

- One engine routine, `syncLocalDev`, runs after the last landing of every path that pushes `dev`, only ever fast-forwards, and never changes the caller's exit code.
- Every such path emits one `localDev` result with one plain line, and each workflow shows that line in its final message.
- Ship's separate Step 11 goes; Close Workflow becomes Step 11 and syncs after its own `ship DONE` landing.
- All four stale "publish `dev`" advice strings are reworded to point at inspecting local-only `dev` commits and bringing local `dev` level by hand, closing deferral `849-publish-dev-advice-stays-with-842`.
- An engine contract test keeps a future `dev`-pushing verb from skipping the sync.

**Related Issues:**

- #842 — Ship fails when the local feature branch differs from GitHub's (closed; shipped as `842-ship-fails-local`, `259c7fc55`)
- #911 — Ship: drop unreachable diagnose and fix steps (closed; reduced Ship from 14 to 12 steps)
- #811 — Ship FAILED record refused by dev published through a `ship-failed/{FID}` PR (closed)
- #1042 — Ship's PR fallback lands a record when its branch is left on origin (closed)
- #971 — Debug: Stop on dev then resume leaves fix commits unpushed (closed)
- #813 — Add a rollback path for shipped workflow changes; decide dev checks (open)
- #885 — Necessity and simplicity across design and review (open)
- #1242 — Prune bkit-outbox, run disk prune on merge, and tip machine setup (closed; its `maybePruneDisk` runs after `branches sync-dev` and `branches land`)
- #1211 — Unattended runs wait on open questions instead of failing (closed; a handover can land a second time for its comment receipt)
- #639 — Land parallel workflow closes on dev without colliding (closed)
- #493 — Plan and design close can delete the feature branch after a failed squash merge (closed)
- #288 — Remove Step 1 local dev sync gate from phase workflows (closed)
- #209 — Workflow state model: squash to dev, persistent feat branch (closed)
- #69 — Local dev diverges from origin/dev before worktree setup (closed)
- #661 — Ship re-runs CI after updating the branch from dev, even though code did not change (closed)
- #756 — Workflow optimisation: ship, land and close steps (done) (closed)
- #66 — Workflows abort on rebase conflict (closed)

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Every close that lands on `dev` leaves local `dev` level with `origin/dev` when a fast-forward can do it safely. When it can't, the final message says plainly that the work landed, how far local `dev` is ahead or behind, why it wasn't moved, and what to do by hand.

### Success Criteria

- After every push to `dev` (design/plan close, ship close including the final `ship DONE` commit, build/debug `branches push --mode=dev`, `runs dispatch` re-trigger on `dev`, failure-record handovers including ship's `ship-failed/{FID}` PR fallback, roadmap mirror pushes), a clean local `dev` that is only behind ends equal to `origin/dev`. Equal stays a no-op.
- Each of those paths reports one result: equal, fast-forwarded, ahead, divergent, blocked (with the reason) or unavailable (fetch failed). A blocked sync never turns a successful landing into a failure.
- When the fast-forward succeeds but the frozen install fails, the close still exits 0 and its sync line says the install failed and how to re-run it. No `friction` row. Standalone `bkit branches sync-dev` keeps exit 16.
- Local commits, staged changes, working-tree edits, the active branch and other worktrees are never changed by the automatic sync (including an `IN_PROGRESS` debug Stop handover on `dev`, whose pre-Stop fix commits and parked copy stay intact for resume).
- The ahead / divergent message gives the counts and a plain manual step. It drops the `git pull --rebase` advice, which is wrong when local commits were already squashed into `origin/dev`.
- All four stale "publish `dev`" advice strings (`unpushedDevCause` in `branches.ts:3299`, `assertShipEligible` in `worktrees.ts:381`, `inheritedDevRefusal` in `worktrees.ts:396`, and `setup`'s `EXIT_REFUSED` help text in `worktrees.ts:1940`) are reworded to drop the blind `git push origin dev` / `publish dev` instruction and instead point at inspecting local-only `dev` commits (`git log --oneline origin/dev..dev`) and bringing local `dev` level by hand; deferral `849-publish-dev-advice-stays-with-842` is closed in `docs/deferrals.jsonl`.

The issue's two remaining bullets are a step and a test list, not outcomes: "Ship's sync moves into `workflows close`, after the final `ship DONE` landing. Ship Step 11 (was Step 13 pre-#911) is removed." is carried by the Process Sketch and Tasks 6 and 10, and its test list by the Derived Test Matrix.

### Process Sketch

- **WHEN** a close or push lands on `origin/dev` and local `dev` is only behind **→ THEN** the engine fetches once, fast-forwards local `dev` to the fetched tip (frozen install when the main checkout is on `dev`), and the final message shows `Local dev: synced to origin/dev (…)` at the end of its summary (design / plan: right after `{FINAL_RETURN}`).
- **WHEN** ship's close lands `ship DONE` on `dev` **→ THEN** the same sync runs inside `workflows close --flush` after that landing, and ship has no separate Update Local Dev step (Close Workflow becomes Step 11).
- **IF** local `dev` holds commits `origin/dev` lacks **→ THEN** nothing moves, and the line gives the ahead / behind counts and points at `git log --oneline origin/dev..dev` with "bring local dev level by hand".
- **IF** git refuses the move (`dev` checked out in another worktree, an edit or untracked file the update would overwrite) **→ THEN** the result is `blocked` with the reason read from git state, the close still exits 0, and nothing in any checkout changes.
- **IF** the fetch fails, or ship's close PR or `ship-failed/{FID}` handover PR is still open **→ THEN** the result is `unavailable` or `pending`, the landing still counts as done, and the line names `bkit branches sync-dev` as the retry.
- **IF** the fast-forward succeeds but the frozen install fails **→ THEN** the close exits 0 and the line says the install failed and how to re-run it, while standalone `bkit branches sync-dev` still exits 16.

### Concrete Example

**Setup:** The owner works on a laptop. The main checkout is on `dev` with a clean tree. Two plan closes from other sessions have landed on GitHub since the last fetch, so local `dev` is 2 commits behind `origin/dev` and holds nothing of its own. The owner runs `/bkit-ship 849` on a feature whose PR is open and green.

**Steps:**

1. The owner starts `/bkit-ship 849` → Ship merges the PR at Step 10 and goes straight to Step 11 — Close Workflow; there is no Update Local Dev step.
2. Close Workflow runs `workflows close --flush` → The engine lands `docs(849-keep-local-dev): ship DONE bkit [skip ci]` on `dev` from a throwaway checkout, removes the worktree and releases the lock.
3. The same close calls `syncLocalDev` after the landing → It fetches `origin/dev` once, counts 0 ahead / 4 behind (the two plan closes, the squash and `ship DONE`), runs `git merge --ff-only -q <tip>` in the main checkout and then the frozen install, which succeeds.
4. The ship workflow displays `{FINAL_RETURN}` → Its summary ends with `Your work landed on origin/dev (a1b2c3d). Local dev: synced to origin/dev (a1b2c3d).`, just before `## Suggested Replies`.

**Outcome:** `git rev-parse dev` equals `git rev-parse origin/dev`, `git status` is clean, and the close exited 0.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `origin/dev` moves between landing and sync | one fetch after the landing; the target is that fetched tip, not the landed SHA; the result reports the state actually observed. |
| Two parallel closes in one clone | each only fast-forwards with a non-forced update; git refuses the move that would go backwards, the refused close re-reads local `dev` once and reports what it finds; the later tip wins. |
| Ship close or `handover --flush` falls back to an unmerged `ship-close/{FID}` or `ship-failed/{FID}` PR (#811 / #1042) | `pending: close-pr-open`, no fetch, nothing moved. When the PR merges (including reusing a leftover branch / PR under #1042), `syncLocalDev` runs and brings local `dev` level. |
| `dev` checked out in a linked worktree | git refuses the ref update; `blocked: occupied`, read from `git worktree list --porcelain`, whatever git's locale. |
| Main checkout on `dev` with an edit to a file the update changes (always the case after a failure-record handover from `dev`), or an untracked file at a path the update adds | `merge --ff-only` refuses; `blocked: edited-files`, read from git state, whatever git's locale; the close still exits 0. |
| Debug run in place on `dev` whose own commits `pushOwnCommits` replayed as copies | Local `dev` is divergent by construction; the line uses the routine wording with `replayedOwn` (the number of the run's own commits replayed), points at `git log --oneline origin/dev..dev` and says "bring local dev level by hand", and names no reset command. |
| Debug Stop handover on `dev` while `IN_PROGRESS` (#971) with pre-Stop fix commits | `handoverVerb` writes the `run-commits` row and parked copy, lands the handover on `dev`, runs `handBack` and removes the active record; `syncLocalDev` then observes `divergent` (pre-Stop fix commits ahead, landed handover behind), moves nothing, leaves the fix commits and parked copy untouched for resume, and exits 0. |
| equal / behind / ahead / divergent | `equal` moves nothing; behind-only is fast-forwarded; `ahead` and `divergent` move nothing and report both counts. |
| edited and occupied worktrees | `blocked: edited-files` or `blocked: occupied`; no checkout, index or edit changes. |
| fetch failure | `unavailable: fetch-failed`; the landing still counts as done; the line names `bkit branches sync-dev` as the retry. |
| a ship close PR or `ship-failed/{FID}` PR that stays unmerged (reports "landing pending") | `pending: close-pr-open`; no fetch; the line says the landing is pending on the PR. |
| a landed close whose sync is blocked still exits 0 | The caller's exit code is computed before the sync and never changed by it. |
| The fast-forward succeeds and the frozen install fails | Close paths: `fast-forwarded`, `installed: false`, exit 0, and the line names the install command to re-run; no `friction` row. Standalone `bkit branches sync-dev`: exit 16. |
| Local `dev` already past the target because a later landing fast-forwarded it | `equal` when local `dev` matches the fetched `origin/dev`; never moved backwards. |
| Main checkout on a feature branch, local `dev` behind | Only the `dev` ref moves (non-forced `fetch . <tip>:refs/heads/dev`); the checked-out branch, index and edits stay as they were. |
| An edit to a file the update does not change, main checkout on `dev` | git accepts the fast-forward; `fast-forwarded`; the edit is kept. |
| A staged change to a file the update does not change, main checkout on `dev` | git accepts the fast-forward; `fast-forwarded`; the staged change stays in the index. |
| `branches land`'s audit stops with `EXIT_LANDED_UNVERIFIED` after the landing | No sync runs; local `dev` stays where it was; the workflow's Failure Path runs `workflows handover --push`, whose own `localDev` reports. |
| Ship's `workflows handover --flush` from a feature worktree | The record's edits are not in the main checkout, so the line uses the plain wordings, not the failure-handover one. |
| Ship's close, now that no workflow step runs `branches sync-dev` | `shipClose` starts the same detached `min` disk clean-up (`maybePruneDisk`) that Step 11 started, once the lock is released and the sync has returned, whatever the sync's `state` is. The clean-up never changes the exit code. |
| A handover lands twice: its record, then the receipt of its posted comment (`handoverVerb`'s second `landFailedRecord`) | One sync, after the second landing and its `handBack`, with that landing's `sha`, or its PR's `via` and `prNumber`. **If** the second landing failed or had nothing to land → the first landing's values are used. |
| Runtime that cannot push `dev` (cloud session), or no local `dev` branch | `not-applicable` with reason `no-dev-push-runtime` or `no-local-dev`; nothing fetched or moved. |
| An unexpected exception inside the sync | `unavailable: internal`; the stack is logged at warn level on stderr; the sync never throws into the caller. |
| A push verb whose target is not `dev` (feature-branch push, `branches force-build`), or a held local-only build close (`publish: false` / `ending: held`) | `localDev: null`; no fetch, no sync, and no `Local dev:` line added to `finalReturn`. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test. bkit's Unit tier may drive real `git` against an `os.tmpdir()` repository (`docs/testing.md` § Tiers, "Unit (boundary: real temp git repo)"), which is the real boundary for every row below; bkit has no E2E, @live or database tier.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| equal: local `dev` matches `origin/dev`, nothing moves | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| behind, main checkout on another branch: only the `dev` ref moves | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| behind, main checkout on `dev`: `merge --ff-only` then frozen install | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| ahead: counts and manual step, no `git pull --rebase`, local commits untouched | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| divergent: both counts, never moved | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| fetch failure → `unavailable: fetch-failed` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| close PR open → `pending`, no fetch | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| no-dev-push runtime / no local `dev` → `not-applicable` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| `origin/dev` moved after the landing: target is the fetched tip, line says the work landed | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| `dev` checked out in another worktree → `blocked: occupied` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| edit to a file the update changes → `blocked: edited-files`, edit and index unchanged | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| untracked file at a path the update adds → `blocked: edited-files`, file unchanged | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| edit to an unrelated file → fast-forwarded, edit kept | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| staged change to an unrelated file, main checkout on `dev` → fast-forwarded, index kept | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| frozen install fails → `fast-forwarded`, `installed: false`, line names the re-run, no `friction` row written | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| exception inside the sync → `unavailable: internal`, no throw | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| routine debug-on-dev wording from `replayedOwn` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| routine failure-handover wording for `edited-files` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| two concurrent syncs in one clone end level, never backwards | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| `branches sync-dev` emits `localDev` and keeps exit 16 on install failure | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 3 |
| `branches sync-dev` ahead output has no `git pull --rebase` advice | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 3 |
| `branches land` fast-forwards to the fetched tip and emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 3 |
| `branches land` on a runtime that cannot push `dev` emits `not-applicable` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 3 |
| `branches land` with the main checkout on `dev` and a failing frozen install → exit 0, `localDev.installed === false`, line names the re-run | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 3 |
| `branches land` through the `landPr` fallback (the `dev` push refused, the PR merged) on a runtime that pushes `dev` emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 3 |
| full design / plan close from the workflow: an edit the update would overwrite → `localDev` `blocked: edited-files`, exit 0, edit kept | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 3 |
| full design / plan close from the workflow with the main checkout on `dev` and behind → the gate fixture records one `install --frozen-lockfile` | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 3 |
| own-commit replay log names a manual step, not `git pull --rebase` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| `unpushedDevCause` points at `git log --oneline origin/dev..dev` and manual level-up, not `git push origin dev` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| `assertShipEligible` points at `git log --oneline origin/dev..dev` and manual level-up, not `git push origin dev` | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 4 |
| `worktrees setup` `EXIT_REFUSED` help text drops `publish dev, then re-run` for manual level-up | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 4 |
| `inheritedDevRefusal` points at `git log --oneline origin/dev..dev` and manual level-up, not `git push origin dev` | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| `branches push --mode=dev` replay emits `localDev` with the routine debug wording | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches push --mode=dev` plain push emits `localDev` equal | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches push --mode=dev` with nothing to push still emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches force-build` on a feature branch emits `localDev: null` (`dev`/`main` refused before push) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| a feature-branch push emits `localDev: null` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| ship close fast-forwards after `ship DONE` and ends `finalReturn` with the line | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| ship close with an unmerged close PR → `pending`, nothing fetched | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| ship close whose sync is blocked still exits 0 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| ship close whose frozen install fails exits 0 and names the re-run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| ship close starts the detached `min` disk clean-up and logs it | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| build close re-observes local `dev` and adds the line to `finalReturn` before `## Suggested Replies` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| held local-only build close (`--publish=false` / `--ending=held`) skips `syncLocalDev`, emits `localDev: null` and adds no `Local dev:` line to `finalReturn` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| debug close re-observes local `dev` and adds the line to `finalReturn` before `## Suggested Replies` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| `workflows handover --push` on `dev` that lands a second time for its comment receipt fast-forwards onto the second landing and emits `localDev` with its SHA | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --push` on `dev` with a kept staged ledger → routine failure-handover line, exit 0 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --flush` (ship) from a feature worktree emits `localDev` with the plain wording, not the failure-handover one | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --flush` via merged `ship-failed/{FID}` PR (#811 / #1042) fast-forwards local `dev` and emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --flush` via unmerged `ship-failed/{FID}` PR (#811 / #1042) emits `localDev` `pending: close-pr-open` and fetches nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --push` on `dev` for an `IN_PROGRESS` debug Stop (#971) reports `divergent`, keeps pre-Stop fix commits and parked copy untouched, exits 0 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| abort-mode `workflows handover --push` on a feature branch emits `localDev: null` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `roadmap mirror` emits `localDev` after landing the row | Unit | `.bkit/core/engine/commands/workflow/roadmap.test.ts` | 7 |
| `runs dispatch` re-trigger on `dev` through `landEmptyOwnCommits` emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 7 |
| `runs dispatch` re-trigger on `dev` through the `pushBranch` fallback emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 7 |
| every verb reachable from a push to `dev` declares `localDev` in its output spec | Unit | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` | 8 |
| the reachability walk finds the known `dev` pushes (sanity: `branches land`, `roadmap mirror`, `branches push`, `runs dispatch`) | Unit | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` | 8 |
| design and plan show the landing's `localDev.line` after `{FINAL_RETURN}` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| debug shows the last `dev`-pushing verb's line after the close's | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| every Failure Path (and Stop handover) that pushes the record appends the handover's `localDev.line` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| an old ship log that recorded `ship-switch-to-dev` reports no unexpected step | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 10 |
| a new ship run without `ship-switch-to-dev` reports no missing step | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 10 |
| a ship run whose last DONE is `ship-switch-to-dev` resumes at Close Workflow (Step 11) | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 10 |
| ship runs no `branches sync-dev`; the close brings local `dev` level | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 10 |
| typecheck, lint, format, prose lint, `dist/` and mirror drift | Static | `pnpm bkit:gate:static`, `pnpm bkit:check:dist`, `pnpm bkit check` | 11 |

Rows per task: Tasks 3, 4 and 7 each own both new tests and updates of existing tests of the same surface (`close-squash.integration.test.ts` `lands past another session's uncommitted edit …`, `branches.test.ts:2065` and `:4280`, `worktrees.integration.test.ts:796`, `workflows.test.ts` `--push on dev hands the landed record back …`). The new assertions get new test names; the existing tests are `UPDATE` lines, not `TEST FIRST` tests, because they pass on today's code.

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-27)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes (verb contracts and workflow steps):**

<!-- prettier-ignore -->
| Change | Before | After | Who reads it today |
| --- | --- | --- | --- |
| `bkit branches sync-dev` output field | `devLocal`: one of `fast-forwarded`, `current`, `skipped`, `none` | `localDev`: a `LocalDevSync` object (`state`, `reason`, `ahead`, `behind`, `from`, `to`, `target`, `installed`, `line`) | Only ship Step 11, which this plan removes; no workflow, prompt or template reads `devLocal` (`grep -rln devLocal` over `.bkit/core/workflows`, `.bkit/core/prompts`, `.bkit/core/docs/templates`, `.bkit/core/.bkit`: no hit). Exit codes unchanged (fetch failure, now read from `localDev` `unavailable: fetch-failed`; 16 on install failure). |
| `bkit branches sync-dev` catalog use (`.bkit/cli.md`) | `workflow` (a workflow step only) | `by-hand` | Agents reading the CLI catalog: after this plan no workflow step runs it, and every `blocked`, `pending` and `unavailable` line tells the owner to run it by hand. |
| `bkit branches land` output field `localDev` | a string (`fast-forwarded`, `current`, `skipped`, `none`) or `null` | the same `LocalDevSync` object, always present (`not-applicable` replaces `null`) | No workflow reads it today; design / plan start reading `localDev.line` (Task 9). |
| New `localDev` output field | absent | a `LocalDevSync` or `null` on `branches push`, `branches force-build`, `workflows close`, `workflows handover`, `roadmap mirror`, `runs dispatch` | Additive. |
| `workflows close` `finalReturn` text | summary parts (summary, `--line`s, issue link), `## Suggested Replies`, then `## bkit Tips` | summary parts, the `Local dev:` line, `## Suggested Replies`, then `## bkit Tips` (ship always; published build / debug when the runtime pushes `dev`; held local-only build closes with `publish: false` / `ending: held` skip `syncLocalDev` and emit `localDev: null`; a `not-applicable` line is never folded) | Ship / build / debug display it verbatim. |
| Ship Step 11 — Update Local Dev (was Step 13 pre-#911) | `branches sync-dev`, step key `ship-switch-to-dev`, exit 16 on install failure → Failure Path | removed; Close Workflow becomes Step 11 / Gate 11 (`--number=11`); install failure after the close's fast-forward → exit 0 and the line | Old status logs that hold `ship-switch-to-dev` still validate, and a run whose last DONE is that key resumes at Close Workflow (`RETIRED_STEPS`). |
| `pushOwnCommits` replay log and the old `fastForwardDev` ahead log | advise `git pull --rebase origin dev && git push origin dev` | no `git pull --rebase`; the `localDev` line gives the counts and `git log --oneline origin/dev..dev` | stderr only. |
| Four "publish `dev`" advice strings (`branches.ts:3304`, `worktrees.ts:391`, `:404`, `:1940`) | advise `publish dev (git push origin dev)` / `Publish dev separately (git push origin dev)` / `publish dev, then re-run` | point at inspecting local-only commits with `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them), then re-running | stderr and `bkit worktrees setup --help`; closes deferral `849-publish-dev-advice-stays-with-842`. |

**New names:**

- File `.bkit/core/engine/commands/workflow/local-dev.ts`; exports `syncLocalDev`, `install`, types `LocalDevSync`, `LocalDevState`, `LocalDevReason`.
- Constant `TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS` (3).
- Output field `localDev` (one name on every verb, replacing `devLocal`).
- Workflow variable `LOCAL_DEV_LINE` (design, plan, debug).
- Test files `.bkit/core/engine/commands/workflow/local-dev.test.ts` and `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`.
- `branchTree` moves from `branches.ts` to `worktrees.ts` and becomes an export (name unchanged).
- `maybePruneDisk` stays in `branches.ts` and becomes an export (name unchanged), so `shipClose` can call it.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-27)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Owner answer (2026-12-27) — wording of the four "publish `dev`" refusals:** one message for every run, as Task 4 has it: look at the unpushed commits with `git log --oneline origin/dev..dev`, then publish or drop them. The wording does not depend on whether the run pushes `dev`, which #1315 had asked for.
- **Assumption:** `syncLocalDev` runs from `pushBranch` whenever the pushed branch is `dev` (the record-based `pushOwnCommits` route and the plain `git push origin dev` route without a record), and from `ciDispatchGate` after `landEmptyOwnCommits` lands on `dev`, not only from `pushOwnCommits` as the design wrote. → If wrong, a `branches push` or empty re-trigger `runs dispatch` on `dev` reports no `localDev` and the reachability test (Task 8) fails on it. (`branches force-build` refuses `dev`/`main` before calling `pushBranch`, so its passthrough `localDev` is always `null`.)
- **Assumption:** The `not-applicable` state (design) stays alongside the six states the issue lists, for runtimes that cannot push `dev` and clones with no local `dev`. → If wrong, a cloud session reports a false `blocked` or `unavailable` where nothing could ever be synced.
- **Assumption:** `blocked` reasons read from `git worktree list --porcelain`, `git diff --name-only` and `git ls-files --others --exclude-standard` are the same in every git locale, so the plan adds no non-English-locale test (the issue's Scope decision lists such tests among the cases nobody has seen). → If a porcelain field were ever localised, `occupied` or `edited-files` would fall through to `git-refused`: still `blocked`, still exit 0, only the reason wrong.
- **Assumption:** The ahead / behind counts come from `git rev-list --left-right --count dev...<fetched tip>` alone. → A local commit already squashed into `origin/dev` counts as "ahead"; the line then sends the owner to `git log --oneline origin/dev..dev`, which the issue accepts in place of copy classification.
- **Assumption:** A ref-lock race on the fetch is retried with the landing backoff at most `TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS` = 3 times (2 s, then 4 s). → If 3 is too few under heavy parallel closes, those closes report `unavailable: fetch-failed` and the owner re-runs `bkit branches sync-dev`; nothing is lost.
- **Assumption:** Every caller already knows the SHA it landed, and passes it so the line opens with "Your work landed on origin/dev (…)": `land` passes `landed.sha`, ship's head-push close passes the `pushToDev` result's `sha`, `roadmap mirror` passes its `pushToDev` `sha`, `runs dispatch`'s `landEmptyOwnCommits` passes `empties.sha`, and a direct-push handover passes `handed.sha`. A ship close or `handover --flush` that landed through a merged `ship-close/{FID}` or `ship-failed/{FID}` PR (`closePr`, `workflows.ts:1883`) has only the PR branch's head SHA, not the squash merge commit SHA on `dev`, so it passes no `landed` SHA. → That path's line starts at "Local dev:", and the "work landed" half of the Narrative rests on ship's own summary.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-27)_

---

## Alternative Approaches & Recommendations

The design's Approaches Considered and Decisions carry forward for the kept workstreams; the rows below are the ones this plan relies on, plus the choices the plan itself had to make.

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| One `syncLocalDev`, called by the last `dev`-pushing engine verb of each path, after its landing and outside its `try` (design) | CHOSEN | Engine-owned, one result shape; a sync bug can never fail a landing, because the caller's exit code is computed first. |
| Sync inside the shared landing routine `pushToDev` (design: rejected) | REJECTED | Breaks `land.ts`'s "main checkout never touched" invariant, still misses `landPr`, `closePr`, `landEmptyOwnCommits` and the plain push, and a throw inside its `try` turns a landed ship close into `EXIT_FLUSH_FAILED`. |
| A trailing `branches sync-dev` step in each workflow (design: rejected) | REJECTED | Relies on prose ordering across five workflows and their Failure Paths, the class of slip that caused this issue (ship Step 11 ran before the last landing). |
| Call the sync once at the end of `pushOwnCommits` (design) | REPLACED by a call in `pushBranch` for every push of `dev` (plus `ciDispatchGate` after `landEmptyOwnCommits`) | `pushBranch` also reaches a plain `git push origin dev` without a shared-checkout record and the "no run commits to push" skip, which `pushOwnCommits` never sees; one call in `pushBranch` covers `branches push --mode=dev`, the `runs dispatch` non-empty re-trigger, and passthrough `null` for feature-only callers (`branches force-build`, abort-mode handover), while `ciDispatchGate` wires the empty re-trigger path (`landEmptyOwnCommits`). Recorded as decision `849-sync-in-pushbranch-for-dev`. |
| Extend `fastForwardDev` in place in `branches.ts` | REJECTED | `branches.ts` imports `appendFeature` from `roadmap.ts`, and `roadmap mirror` must call the sync, so a `roadmap.ts` → `branches.ts` import would close a cycle. The routine moves into a new `local-dev.ts` that both import. Recorded as decision `849-local-dev-module-avoids-cycle`. |
| `git update-ref refs/heads/dev <new> <old>` compare-and-swap as the move (design: rejected) | REJECTED | It does not refuse when `dev` is checked out in another worktree, so it would move that worktree's branch under its files; the non-forced `fetch . <tip>:refs/heads/dev` and `merge --ff-only` refuse both that and any non-fast-forward. |
| Classify `blocked` from git's stderr text, or run git under `LC_ALL=C` (design: rejected) | REJECTED | The design's spike showed both refusals falling through under a German git and a quiet non-fast-forward printing nothing; git state (`worktree list --porcelain`, path overlap) holds in every locale. |
| Copy classification (`git cherry`, "N of M already on GitHub") in the line (design) | DROPPED by the issue's Scope decision | It needs WS-1. The routine debug-on-dev line uses `replayedOwn` from `pushOwnCommits`, which is exact without classifying commits. |
| Exit 0 plus a `friction` row on install failure after a fast-forward (design recommended C) | REPLACED by exit 0 and the line only | The issue comment answered it: no Failure Path and no `friction` row; standalone `sync-dev` keeps exit 16. Recorded as decision `849-close-exit-0-on-install-failure`. |
| Re-order design / plan so `branches land` runs before `workflows close --final-return` (design: rejected) | REJECTED | Touches lock release and worktree teardown; holding `localDev.line` as `LOCAL_DEV_LINE` and showing it after `{FINAL_RETURN}` has precedent at `bkit-debug.md:926` and `:935`. |
| A render-snapshot assertion for the workflow display (design) | REPLACED by `workflow-shape.test.ts` assertions | A snapshot regenerated with `-u` passes by construction and cannot fail first; a markdown-invariant assertion on the source can, and `docs/testing.md` § Tiers already places workflow-shape checks there. |

**Recommendations for a future phase:**

- If divergence that needs a tool keeps happening after this ships, open a new issue with the real cases attached (the issue's Scope decision); the recovery design (WS-1 to WS-4) is recorded as deferral `849-local-dev-recovery-tool`.
- Telemetry on how often the sync ends `blocked` or `divergent` (deferral `849-local-dev-sync-outcome-telemetry`) would show whether that issue is needed.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| The recovery tool for an already-diverged local `dev`: `bkit branches dev-status`, `bkit branches dev-reconcile`, `@bkit-utility-sync-dev`, copy classification, replay of unpublished commits, `dev-backup/*` branches, the hold ref (design WS-1 to WS-4, P-1) | The issue's Scope decision (2026-11-10) cuts it; no Success Criterion needs it, because the ahead / divergent line names a manual step instead. | A new issue with real cases, if divergence needing a tool keeps happening (deferral `849-local-dev-recovery-tool`). |
| Refusal tests under a non-English git locale (design WS-6) | The issue's Scope decision lists them among cases nobody has seen; `blocked` reasons come from porcelain git state, so a locale can only degrade a reason to `git-refused`, never the state or exit code. | Deferral `849-local-dev-locale-tests`. |
| Telemetry on how often the sync ends `blocked` or `divergent` | Declared out of scope by the design (WS-6); the line reports each case, and no criterion asks for counts. | Deferral `849-local-dev-sync-outcome-telemetry`. |
| Making debug-on-`dev` prefer the plain push so it stops creating copied commits | Declared out of scope by the design (WS-7); the plan reports the resulting divergence with the routine `replayedOwn` line. | Deferral `849-debug-on-dev-prefer-plain-push`. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| The engine journal dirties a tracked `status.jsonl` in the main checkout | `docs/failures.jsonl` `engine-journal-misattributes-calls-to-stale-run` (TRIAGED) | It blocked fast-forwarding `dev`; after this plan it shows up as a routine `blocked: edited-files` line from `syncLocalDev` (Tasks 2 and 3) | Keep separate. When a close reports `blocked: edited-files` on a `status.jsonl` path, check this row before treating it as the owner's own edit. |
| One rule for how tests spawn `bkit` | `plan-review-1` (out-of-scope note) | `docs/testing.md` § Spawning `bkit` from tests (`:1095`) asks for `tsx`, but integration tests, `close-squash.integration.test.ts` among them, spawn `dist/cli.js` | Keep separate; pick one rule and make the doc and those tests agree in their own change. This plan works with the `dist/` rule by rebuilding in every engine task. |
| Rollback path for shipped workflow changes; dev checks | #813 (open), deferral `per-workflow-rollback-path-for-shipped-bkit-workflow-changes` (TRIAGED) | `bkit-ship.md` step list (Task 10) | Keep separate; needs a design decision. |
| A refused ship FAILED record is lost in an ephemeral cloud container | deferral `639-refused-ship-failed-record-lost-in-cloud-container` (OPEN; #811 and #1042 landed the `ship-failed/{FID}` PR fallback) | `landFailedRecord` / `handoverVerb` in `workflows.ts` (Task 7) | Keep separate for deferral closure; Task 7 wires `syncLocalDev` onto the landed `ship-failed/{FID}` PR fallback (merged and open) without changing the refused-PR error path. |
| Pre-push timeout on `workflows handover --push on dev hands the landed record back, so local dev fast-forwards onto it` | `docs/failures.jsonl` (OPEN, `testing`) | The existing test Task 7 updates (`workflows.test.ts:3531`), beside the new handover tests | Fold in only if Task 7's update trips the 30 s timeout: move the test onto `useGateRunner` (already the plan's landing fixture, and where Task 7's new handover tests start) so the hook gate stays out of its path. |
| Necessity and simplicity across design and review | #885 (open) | The design's narrowed scope, which this plan follows | No action; this plan is one of its worked examples. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database.
- [ ] **Role-Gated Mutation** — not applicable: no role model.
- [ ] **User Input** — not applicable: no new flag or input; the sync's git arguments are the fetched `origin/dev` SHA and fixed ref names, passed as argv, never through a shell.
- [ ] **PII** — not applicable: the line and logs carry short SHAs, counts and the local checkout path that holds `dev`; no commit subject (untrusted text, `docs/security.md` § Untrusted Content) is printed.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

None — no new routes, DB writes, secrets, or user input. The sync only fast-forwards `refs/heads/dev` with non-forced git commands that refuse to overwrite edits or a checked-out branch, and never pushes, resets or stashes (`.agents/rules.md` § Destructive git).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** No package is added. `node:child_process`, `node:fs` and `node:path` are built-ins, and the reachability test uses `prettier` and `prettier/plugins/typescript`, which `package.json` already declares (precedent: `.bkit/core/engine/audits/repo/json-parse-owner.test.ts`). `package.json` and `pnpm-lock.yaml` stay unchanged.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-11-10) lists `oxlint-tsgolint` 7.0.2004 → 7.0.2005, `@vitest/coverage-v8` 5.0.5 → 5.1.0, `oxlint` 1.89.0 → 1.90.0, `vitest` 5.0.5 → 5.1.0, `@types/node` 24.19.2 → 26.6.6 and `vite` 6.4.5 → 8.3.5, all dev-only; none blocks this build. Toolchain: git 2.56.0, Node v24.16.0, pnpm 10.34.7. Every git command the plan uses (`merge --ff-only`, `fetch . <sha>:refs/heads/dev`, `worktree list --porcelain`, `rev-list --left-right --count`, `diff --name-only`, `ls-files --others --exclude-standard`) exists in git 2.31, the floor the engine assumes (`.bkit/core/engine/commands/land.ts:101`).
- [ ] **Existing-Solution Search (reuse over duplicate):** The in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** Read access to every file the runbook names was confirmed this session. Missing user information: none. The owner answered the three original open questions (follow the issue's narrowed scope and leave the design file as it is; renumber ship's Close Workflow with no gap — originally Step 14 → Step 13 under decision `849-ship-close-renumbered-step-13`, now Step 12 → Step 11 after #911 under decision `849-refresh-plan-fold-publish-dev-advice`; and write no `friction` row on the sync catch-all under decision `849-sync-catch-all-no-friction-row`) and approved folding the four "publish `dev`" advice rewordings (`849-publish-dev-advice-stays-with-842`) into this plan (2026-11-16 issue comment, decision `849-refresh-plan-fold-publish-dev-advice`).
- [ ] **Project Context:** Read: decisions `ship-sync-dev-fast-forward-only-never-push-local-dev`, `ship-close-removes-worktree-after-landing`, `467-ship-step-names-frozen`, `849-ship-close-renumbered-step-13`, `849-refresh-plan-fold-publish-dev-advice`; deferrals `849-local-dev-sync-outcome-telemetry`, `849-debug-on-dev-prefer-plain-push`, `849-publish-dev-advice-stays-with-842` (closed by Task 4); failure row `.bkit/core/engine/commands/workflow/workflows.test.ts bkit workflows handover > --push on dev hands the landed record back, so local dev fast-forwards onto it` (a pre-push timeout on a test Task 7 extends). `docs/knowledge.jsonl` holds no row on local `dev` sync.
- [ ] **Testing & Quality:** Tiers follow `docs/testing.md` § Tiers: engine logic against real temporary git repositories is Unit (boundary: real temp git repo); the full workflow close is Integration, and runs `bkit branches land` from the repo's built `dist/cli.js` (`close-squash.integration.test.ts:23`), so every task that edits `.bkit/core/engine/**/*.ts` rebuilds `dist/` with `pnpm build` before its tests count as passing; markdown and source-shape assertions are Unit. Landing tests use `useGateRunner` from `vitest.gate-fixture.ts` (`docs/testing.md` § Stack, Package-runner fixtures), which also keeps the extended handover test inside its timeout.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable: no new secret or env var. `BKIT_LOCK_WAIT_S` and `LOCAL_STACK_LOCK_WAIT_S` are read as today.
- [ ] **Schema State:** Not applicable: bkit has no database; `docs/data-schema.md` holds only its managed header and no table.
- [ ] **Architecture & UI:** `local-dev.ts` sits in `.bkit/core/engine/commands/workflow/`, beside the other workflow-command helpers (`step-table.ts`, `test-blocks.ts`), where `docs/architecture.md` § Package Boundaries places `bkit <noun> <verb>` workflow command code. The reachability test sits in `.bkit/core/engine/audits/repo/`, which `docs/architecture.md` places as tests only. No UI.
- [ ] **Observability:** The sync logs through the calling verb's `ctx.log`, so lines carry the caller's `[bkit-<noun>]` prefix on stderr (`docs/observability.md` § Log Format: reuse the owning module's prefix). A new `### Local dev sync lines` subsection lists the grep patterns.
- [ ] **Notifications:** Not applicable: no alert or toast; the line is part of the workflow's final message.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Data Schema Integration

None — bkit has no database. The change touches engine result types (`LocalDevSync`), git refs (`refs/heads/dev` only, moved by fast-forward) and verb output JSON; none is a `docs/data-schema.md` table.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Fast-forward-only move of local `dev` with an honest result (`syncLocalDev`, `LocalDevSync`), including its ahead / behind count | `.bkit/core/engine/commands/workflow/local-dev.ts` | `grep -rln -e syncLocalDev -e LocalDevSync .bkit/core/engine` (no hit); `grep -n -e fastForwardDev -e devLocal` in `.bkit/core/engine` (callers `syncDevVerb` `branches.ts:2832`, `landVerb` `:3355`); `docs/capabilities.md` (no local-`dev` row); imports of `branches.ts` and `roadmap.ts` read; for the count, `grep -rln -e '--left-right' .bkit/core/engine --include='*.ts'` (no hit) and `grep -n 'rev-list'` in `branches.ts` (`unpushedDevCause` counts one side only) | `fastForwardDev` (`branches.ts:3248`) — covers the two move commands; missing the counts, `blocked` reasons, `pending` / `not-applicable` / `unavailable`, the line and the never-throw wrapper. `unpushedDevCause` (`branches.ts:3299`) — a one-sided `rev-list --count`; WS-1's classifier is dropped | NEW | Reason (b): extending it in `branches.ts` breaks the module contract for its new caller — `branches.ts:79` imports `appendFeature` from `roadmap.ts`, and `mirror` in `roadmap.ts` must call the sync, so a `roadmap.ts` → `branches.ts` import closes a cycle. Its move commands are carried over, and `fastForwardDev` is deleted (`Supersession Inventory`). The count is one `git rev-list --left-right --count dev...<tip>` inside `syncLocalDev`, per the issue; `unpushedDevCause`'s advice wording is updated in place (Task 4). |
| Frozen install after a move under the main checkout | `.bkit/core/engine/commands/workflow/branches.ts` | `grep -n -e 'function install' -e 'install(ctx'` in `.bkit/core/engine/commands/workflow/branches.ts`; `installCommand` / `COULD_NOT_RUN_EXIT_CODES` in `.bkit/core/engine/shared/package-manager.ts` | `install` (`branches.ts:2840`) — exactly the behaviour needed; its only caller is `syncDevVerb` | EXTEND | The `[MODIFY]` of `branches.ts` moves it into `local-dev.ts` (Task 1; `Supersession Inventory` `DELETE (moved)`), with its signature changed from `ctx` to a `log` callback so the sync can call it; `syncDevVerb` reads `installed` from `LocalDevSync`. |
| `occupied` detection from git state | `.bkit/core/engine/commands/workflow/worktrees.ts` | `grep -rn 'worktree", "list", "--porcelain"' .bkit/core/engine` (hits: `branchTree` `branches.ts:3069`, `worktreeHolding` `worktrees.ts:1674` via `cleanupRead` `:1675`); `grep -n 'branchTree('` in `commands/workflow/*.ts` (callers `branches.ts:3088`, `:3132`); imports of `worktrees.ts` read (no `branches.ts` or `roadmap.ts`) | `worktreeHolding(root, branch)` (`worktrees.ts:1674`) — fail-closed, throws `CommandError(EXIT_REMOVE)` when git fails (for destructive branch deletion); `branchTree(root, branch)` (`branches.ts:3069`) — fail-open, returns `null` when git fails | EXTEND | Move `branchTree` into `worktrees.ts` and export it beside `worktreeHolding` (sharing the porcelain-parsing helper if desired, while keeping `worktreeHolding`'s fail-closed throw vs `branchTree`'s fail-open `null` return distinct); `branches.ts` and `local-dev.ts` both import `branchTree` there without closing an import cycle. |
| Reworded "publish `dev`" refusal and help strings | `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep -n 'assertShipEligible\|inheritedDevRefusal\|unpushedDevCause\|Publish .* separately\|publish dev' .bkit/core/engine/` | `unpushedDevCause` (`branches.ts:3299`), `assertShipEligible` (`worktrees.ts:381`), `inheritedDevRefusal` (`worktrees.ts:396`), `setup` `EXIT_REFUSED` help (`worktrees.ts:1940`) | EXTEND | Reword all four strings in place (Task 4) so none blindly advises `git push origin dev` / `publish dev`, closing deferral `849-publish-dev-advice-stays-with-842`. |
| Fetch with ref-lock retry | `.bkit/core/engine/shared/timeouts.ts` | `grep -n '^export' .bkit/core/engine/commands/land.ts`; `grep -n 'LAND_ATTEMPTS' .bkit/core/engine/shared/timeouts.ts` | `fetchDev`, `devRefRace`, `landBackoffMs`, `sleep` in `land.ts` — the landing's fetch and backoff; `TIMEOUTS` in `timeouts.ts` — the landing's bounds | EXTEND | Add `TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS` beside `LAND_ATTEMPTS` (Task 1). `land.ts` is used unchanged: `syncLocalDev` imports its fetch and backoff. |
| `localDev` on every `dev`-pushing verb's output | `.bkit/core/engine/commands/workflow/branches.ts` | `grep -n 'from "./branches.js"'` in `commands/workflow/*.ts` (callers `runs.ts:69`, `workflows.ts:84`, `tasks.ts:20`); `PushOutcome` (`branches.ts:973`) and `DispatchResult` (`runs.ts:779`) read | `PushOutcome.out` (the shared push result every `pushBranch` caller spreads or forwards) | EXTEND | Add a nullable `localDev: LocalDevSync` to `PushOutcome.out` (Task 5). |
| `localDev` on the `runs dispatch` re-trigger | `.bkit/core/engine/commands/workflow/runs.ts` | `DispatchResult` (`runs.ts:779`), `landEmptyOwnCommits` (`:815`, called at `:1140`), `ciDispatchGate`'s fallback `pushBranch` (`:1148`) and `pushCurrentBranch` (`:797`, off shared branches per `:1218`) read | `DispatchResult` — the dispatch verb's result | EXTEND | `DispatchResult` gains a nullable `localDev`, set from `syncLocalDev` after `landEmptyOwnCommits` lands on `dev` or from the fallback `pushBranch`'s `out.localDev` (Task 7). |
| `localDev` on `roadmap mirror` | `.bkit/core/engine/commands/workflow/roadmap.ts` | `grep -n -e 'pushToDev' -e 'mirrored'` in `roadmap.ts` (`done(mirrored, skipped)` at `:483`, emit at `:486`) | `mirror`'s `done` emitter | EXTEND | `mirror` calls `syncLocalDev` when `mirrored` and emits `localDev` through `done` (Task 7); it imports `local-dev.ts`, never `branches.ts`. |
| Ship close appends the line to its final message | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n -e 'finalReturnText(' -e 'shipClose('` in `workflows.ts` (`:3045`, `:3052`, `:3058`) | `shipClose`, `closePr` and `finalReturnText` — the close's own result and final message | EXTEND | `closePr` returns `prNumber` alongside `{ ref, via, sha }`; `shipClose` returns `localDev`; the `close` verb's `run` passes `localDev.line` into `finalReturnText`, which appends it after the summary parts. |
| Background disk clean-up after ship's close | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n maybePruneDisk .bkit/core/engine` (definition, and two callers: `syncDevVerb`, `landVerb`); `git grep -n 'sync-dev\|branches land\|disk prune' .bkit/core/workflows/bkit-ship.md` (only Step 11's `branches sync-dev` starts it); the `./branches.js` import in `workflows.ts` read | `maybePruneDisk` — best-effort, detached, never throws | EXTEND | Export it and call it from `shipClose` (Task 6). `workflows.ts` already imports from `branches.ts`, so no import cycle is added. |
| Retired step key mapping | `.bkit/core/engine/commands/workflow/step-table.ts` | `grep -n 'RETIRED_STEPS'` in `step-table.ts` (build challenge precedent at `:203`) | `RETIRED_STEPS` — maps a retired key to the step a resume continues at | EXTEND | Add `ship: { "ship-switch-to-dev": "ship-close-workflow" }`. |
| Old ship logs that hold the retired key still validate | `.bkit/core/engine/checks/status-holes.ts` | `grep -n -e SHIP_STEP_ORDER -e ship-switch-to-dev` in `status-holes.ts` and its test | `SHIP_STEP_ORDER` (`:43`) and the universe `detectHoles` (`:1005`) builds from it | EXTEND | Drop the key from the mandatory order and accept it as a known retired key. |
| Workflow display of `localDev.line` (`LOCAL_DEV_LINE`, Failure Path lines) | `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-ship.md` | `grep -n -e 'FINAL_RETURN' -e 'workflows handover'` in the five workflows; `grep -rn -e LOCAL_DEV_LINE -e localDev .bkit/core/workflows` (no hit); `bkit-debug.md:926`, `:935` read (an engine line shown after `{FINAL_RETURN}`) | The existing `{FINAL_RETURN}` display steps and the Failure Path / Stop messages; `bkit-debug.md:926`, `:935` as the precedent for a line after `{FINAL_RETURN}` | EXTEND | Each workflow's close step and Failure Path / Stop route show the verb's `localDev.line` (Task 9); ship's Step 11 goes (Task 10). |
| Workflow display assertions | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `grep -n -e sync-dev -e FINAL_RETURN` in `workflow-shape.test.ts` (`:1806` asserts ship's sync step) | `workflow-shape.test.ts` — markdown-invariant tests per workflow | EXTEND | New `it` cases for design, plan, debug and the Failure Paths / Stop routes. |
| Guard that a new `dev`-pushing verb cannot skip the sync | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` | `grep -rln -e callers -e reachab .bkit/core/engine/audits --include='*.ts'` (hits only string lists and CLI flags, no call-graph walk); `ls .bkit/core/engine/audits/repo/`; `grep -rln 'prettier/plugins/typescript' .bkit/core/engine` (only `json-parse-owner.test.ts`); `docs/capabilities.md` (module graph only, no call edges); TypeScript 7 ships no JS compiler API (`json-parse-owner.test.ts:8`) | None — no test walks callers; `json-parse-owner.test.ts` shows the parser to reuse | NEW | Reason (a): the searches find no call-graph guard. The parser setup follows `json-parse-owner.test.ts`. |
| Unit tests for the sync | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | `ls .bkit/core/engine/commands/workflow/local-dev*` (none); `docs/testing.md` § Tiers (tests sit beside their module) | `branches.test.ts` sync-dev block (`:3931-4004`) — verb-level only | NEW | Reason (a) for the module's own test file: `local-dev.ts` is new, and `docs/architecture.md` places a module's unit test beside it. The verb-level `sync-dev` tests stay in `branches.test.ts`. |

## Architecture & Component Changes

One engine routine, `syncLocalDev`, in a new module both `branches.ts` and `roadmap.ts` can import. Every verb that pushes `dev` calls it once after its landing, outside the code that computes its exit code, and emits the result as `localDev`. Workflows only display `localDev.line`. Ship's separate sync step goes.

```text
landing verb ──(landed sha, exit code fixed)──▶ syncLocalDev(root, opts, log)
                                                   │ pending? / not-applicable? → no fetch
                                                   │ fetchDev + ref-lock retry (LOCAL_DEV_FETCH_ATTEMPTS)
                                                   │ rev-list --left-right --count dev...<fetched tip>
                                                   │ behind > 0 && ahead == 0 → merge --ff-only | fetch . <tip>:refs/heads/dev
                                                   │ refused → re-read once → occupied | edited-files | git-refused
                                                   │ moved under the main checkout → frozen install
                                                   ▼
                                           LocalDevSync { state, reason, ahead, behind, from, to, target, installed, line }
                                                   ▼
                                     verb JSON `localDev` ──▶ workflow final message
```

**Ledger rows:** `849-sync-local-dev-after-every-dev-push`, `849-sync-in-pushbranch-for-dev`, `849-local-dev-module-avoids-cycle`, `849-blocked-reasons-from-git-state`, `849-close-exit-0-on-install-failure`, `849-retire-ship-switch-to-dev`, `849-ship-close-renumbered-step-13`, `849-refresh-plan-fold-publish-dev-advice`, `849-sync-catch-all-no-friction-row`, `ship-sync-dev-fast-forward-only-never-push-local-dev`, `467-ship-step-names-frozen`, `849-local-dev-recovery-tool`, `849-publish-dev-advice-stays-with-842`, `849-local-dev-locale-tests`, `849-local-dev-sync-outcome-telemetry`, `849-debug-on-dev-prefer-plain-push`

### Database Migrations

None — bkit has no database.

### Engine: sync core

#### [NEW] `.bkit/core/engine/commands/workflow/local-dev.ts`

- **Reuse Check:** `Reuse Inventory` row "Fast-forward-only move of local `dev` with an honest result", reason (b): extending `fastForwardDev` in `branches.ts` would force `roadmap.ts` to import `branches.ts`, which imports `roadmap.ts` (`branches.ts:79`). Imports only `../lib.js`, `../land.js`, `../../shared/*` and `./worktrees.js`, none of which import it back.
- **Types:** `LocalDevState` = `equal | fast-forwarded | ahead | divergent | blocked | unavailable | pending | not-applicable`; `LocalDevReason` = `occupied | edited-files | git-refused | fetch-failed | internal | close-pr-open | no-local-dev | no-dev-push-runtime`; `LocalDevSync` = `{ state, reason, ahead, behind, from, to, target, installed, line }` (the design's Data Model without `copies` / `copiesExact`, which the issue drops).
- **`syncLocalDev(root, o, log): Promise<LocalDevSync>`**, `o` = `{ runtimeDevPushes: boolean; pendingPr?: number; landed?: string; replayedOwn?: number; routine?: "failure-handover"; fetched?: boolean }`:
  1. `pendingPr` set → `pending: close-pr-open`, no fetch. `runtimeDevPushes` false → `not-applicable: no-dev-push-runtime`. No `refs/heads/dev` → `not-applicable: no-local-dev`.
  2. `fetched: true` (the caller fetched `origin/dev` successfully after its landing) → no second fetch. Otherwise `fetchDev(root)`; on a `devRefRace` stderr, retry with `landBackoffMs` up to `TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS`; still failing → `unavailable: fetch-failed`. This keeps the design's "one fetch after the landing" on every path.
  3. Target = the fetched `origin/dev` tip (never the landed SHA). Counts from `git rev-list --left-right --count dev...<target>`.
  4. `ahead == 0 && behind == 0` → `equal`. `ahead > 0` → `ahead` or `divergent`, never moved.
  5. `behind > 0 && ahead == 0` → `git merge --ff-only -q <target>` when the main checkout is on `dev`, else non-forced `git fetch -q . <target>:refs/heads/dev`. Refused → re-read local `dev` once (a parallel close may have moved it to or past the target → `equal`), else `blocked` with the reason from git state in this order: `occupied` (`branchTree(root, "dev")` names a checkout other than the main one), `edited-files` (`git diff --name-only HEAD` or `git ls-files --others --exclude-standard` intersects `git diff --name-only <from> <target>`), else `git-refused`. Never parses stderr.
  6. Moved under the main checkout → `install(root, log)`; `false` → `installed: false`, state stays `fast-forwarded`.
  7. A catch-all around steps 2-6 → `unavailable: internal`, the stack logged at warn level through `log`. The function never throws, writes no ledger row and never changes a caller's exit code.
- **`line`:** one plain sentence, prefixed with `Your work landed on origin/dev (<landed short sha>).` when `landed` is set. Wordings:
  - equal: `Local dev: level with origin/dev (abc1234).`
  - fast-forwarded: `Local dev: synced to origin/dev (abc1234).`; install failed: `Local dev: synced to origin/dev (abc1234), but the dependency install failed — run the frozen install by hand: <installCommand({ frozen: true })>.`
  - ahead: `Local dev: not moved — 2 ahead of origin/dev. See them with git log --oneline origin/dev..dev, then bring local dev level by hand.`
  - divergent: `Local dev: not moved — 19 ahead / 1 behind origin/dev (divergent). See the local-only commits with git log --oneline origin/dev..dev, then bring local dev level by hand.`
  - divergent with `replayedOwn` equal to `ahead` (routine, debug on `dev`): `Local dev: 3 ahead / 1 behind origin/dev — the 3 are this run's own commits, already on GitHub as copies (expected after a debug run on dev). See them with git log --oneline origin/dev..dev, then bring local dev level by hand.`
  - blocked occupied: `Local dev: not moved — 2 behind; dev is checked out in <path>. Run bkit branches sync-dev there or after it is free.`
  - blocked edited-files: `Local dev: not moved — 2 behind; an uncommitted edit touches a file the update changes. Commit or move it, then run bkit branches sync-dev.`; with `routine: "failure-handover"`: `Local dev: not moved — the failure record's edits touch files the update changes (expected after a failure handover on dev). Run bkit branches sync-dev once they are committed or moved.`
  - blocked git-refused: `Local dev: not moved — 2 behind; git refused the fast-forward. Run bkit branches sync-dev to see why.`
  - pending: `Local dev: not checked — landing pending on close PR #123; run bkit branches sync-dev after it merges.`
  - unavailable: `Local dev: not checked — fetching origin/dev failed; run bkit branches sync-dev.` / `Local dev: not checked — the sync hit an internal error (logged); run bkit branches sync-dev.`
  - not-applicable: `Local dev: not applicable — this runtime does not push dev.` / `Local dev: not applicable — this clone has no local dev branch.`
  - No line names `git pull --rebase`, `git reset` or a push command.
- **`install(root, log): boolean | null`:** moved from `branches.ts:2840`, its `ctx` parameter replaced by a `log` callback; behaviour unchanged.

#### [MODIFY] `.bkit/core/engine/shared/timeouts.ts`

- **Existence Check:** exists; holds `LAND_ATTEMPTS`, `LAND_BACKOFF_START_S`, `LAND_BACKOFF_CAP_S`.
- Add `LOCAL_DEV_FETCH_ATTEMPTS: 3` with a one-line doc comment.

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** exists; imports neither `branches.ts` nor `roadmap.ts`.
- Receive `branchTree(root, branch)` moved from `branches.ts:3069`, exported beside `worktreeHolding(root, branch)` (`:1674`), keeping the throw-vs-null distinction explicit (`worktreeHolding` throws `CommandError(EXIT_REMOVE)` on git failure for destructive branch deletion; `branchTree` returns `null` for non-destructive checks / `syncLocalDev`; both may share the porcelain parser helper).
- Reword the three "publish `dev`" advice strings (Task 4, closing `849-publish-dev-advice-stays-with-842`):
  - `assertShipEligible` (`:381`, text at `:391`): drop `Publish ${DEV} separately (git push origin ${DEV})` and advise inspecting them with `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them) before re-running ship.
  - `inheritedDevRefusal` (`:396`, text at `:404`): drop `Publish ${DEV} (git push origin ${DEV})` and advise inspecting them with `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them), then re-running.
  - `setup` `EXIT_REFUSED` help text (`:1940`): replace `(publish dev, then re-run)` with `(bring local dev level with origin/dev by hand, then re-run)`.

### Engine: callers

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** exists.
- **[DELETE] `fastForwardDev`** (`:3248`) and its `git pull --rebase` advice (`:3266`); replaced by `syncLocalDev`.
- Remove `install` (`:2840`, moved to `local-dev.ts`) and `branchTree` (`:3069`, moved to `worktrees.ts`); import both.
- `syncDevVerb` (`:2825`): becomes async and runs no fetch of its own; `localDev` `unavailable: fetch-failed` maps to `EXIT_FETCH_FAILED`, so the exit is unchanged; keeps its `maybePruneDisk(root, ctx.log)` call after the sync, except on a failed fetch, as today; emits `{ localDev, branch, installed }` where `localDev` is the `LocalDevSync`; `installed === false` keeps exit 16. Spec `output`: `devLocal` (`:3974`) → `localDev`; spec `use` (`:3971`): `workflow` → `by-hand`, because no workflow step runs it after Task 10 and every retry line names it.
- `landVerb` (`:3320`): delete the `fastForwardDev(root, landed.sha, …)` call at `:3355` inside the `try`. Call `syncLocalDev(root, { runtimeDevPushes: devPushes, landed: landed.sha, fetched: <the audit's fetchDev(root).ok> }, ctx.log)` after the audit, the cross-check and the worktree removal, outside the `try`, once the exit code is fixed. The audit's `fetchDev(root)` (`:3354`) stays and is the one fetch. An audit `Stop(EXIT_LANDED_UNVERIFIED)` exits before the sync, so no install runs under a landing the audit rejected; that workflow's Failure Path then runs `workflows handover --push`, which reports `localDev`. `landVerb` keeps its own `maybePruneDisk(root, ctx.log)` call. Spec `output.localDev` (beside `landedSha` at `:4019`) describes the object.
- `unpushedDevCause` (`:3299`, text at `:3304`): drop `publish ${DEV} (git push ${REMOTE} ${DEV})` and point at inspecting them with `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them) before `${then}` (Task 4).
- `PushOutcome.out` (`:973`): add `localDev: LocalDevSync | null`; `notPushed` defaults it to `null`.
- `pushBranch` (`:1018`): when the current branch is `dev` and the route reached `pushOwnCommits` or the shared plain push (pushed, skipped as `no-run-commits`, or failed), set `out.localDev` from `syncLocalDev(topLevel, { runtimeDevPushes: true, landed: out.sha ?? undefined, replayedOwn }, log)`; every refusal before that (detached, not `dev`, no record, skip-ci) and every non-`dev` branch keeps `null`. `replayedOwn` = the number of the run's commits the record lists as pushed as copies, when `out.replayed`.
- `pushOwnCommits` (`:1285`, replay log at `:1382`): drop `resync with: git pull --rebase origin dev`; say local `dev` still holds the originals and that the `localDev` line reports what to do.
- `pushVerb` (`:1415`) spreads `r.out`, so it emits `localDev`; `forceBuildVerb` (`:1876`) refuses `dev`/`main` (`isSharedBranch` → `EXIT_NOTHING_TO_PUSH`, `:1893-1896`) before calling `pushBranch(..., { mode: "feature", requireCi: true })` (`:1943`), and emits `localDev: pushed.out.localDev` (always `null`). Both spec `output` blocks gain `localDev`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** exists.
- `closePr` (`:1883`, shared by `shipClose` and #811's `landFailedRecord`, including #1042's leftover-branch merge and open-PR reuse): return `prNumber: number` alongside `{ ref, via, sha }` (`:1963`), so both callers can pass `pendingPr: pr.prNumber` to `syncLocalDev` when `via === "close-pr-open"`.
- `shipClose` (`:1975`): after `releaseLock` (`:2071`) succeeded (so a failing fetch never holds the workflow lock through the retry backoff), `syncLocalDev(root, { runtimeDevPushes: true, landed }, ctx.log)`. `landed` is the `pushToDev` result's `sha` on a head-push landing (`res.kind === "landed"`); a merged close PR (`via === "close-pr"`, including #1042's reused open PR) passes no `landed` and `fetched: true` when its existing `fetchDev(root)` (`:2060`) succeeded. An open close PR (`via === "close-pr-open"`) → `syncLocalDev(root, { runtimeDevPushes: true, pendingPr: pr.prNumber }, …)`. Result returned beside the existing output; the exit code is computed before it. Then `maybePruneDisk(root, ctx.log)`, exported from `branches.ts`: `shipClose` lands through `pushToDev`, which skips git hooks, and never through `landVerb`, so with Step 11 gone nothing else in ship starts the clean-up.
- The `close` verb's `run` (`:3014`, calling `finalReturnParts` at `:3042`, `shipClose` at `:3045`, `finalReturnText` at `:3052` / `:3058`): passes `localDev.line` into `finalReturnText` (`:2397`) and `finalReturnParts` (`:2349`), which place it after the summary parts (summary, `--line`s, issue link) and before `## Suggested Replies` (`:2374`); emits `localDev`. A `not-applicable` result is emitted but its line is never folded. Non-flush closes for `build` and `debug` derive `runtimeDevPushes` from the run's `runtime-resolved` status row when present, falling back to `classifyAt(root)` (`runtime.ts:132`: `LOCAL | GITHUB_ACTION | CLOUD_CURSOR`, never calling `detect()` so `close` does not spawn `gh auth status`), re-observe with `syncLocalDev(root, { runtimeDevPushes }, ctx.log)` (no landing of their own), fold its line the same way and emit `localDev` — EXCEPT held local-only `build` closes (`input.publish === false || input.ending === "held"`, `bkit-build.md:1335-1340`), which skip `syncLocalDev` and emit `localDev: null` so they push and fetch nothing; design / plan / ship non-flush closes also emit `localDev: null`.
- `landFailedRecord` (`:918`) and `handoverVerb` (`:1061`):
  - `landFailedRecord` carries `via` and `prNumber` from #811's `closePr` fallback (`ship-failed/{FID}` at `:967`, including #1042's leftover-branch merge and PR reuse) alongside its direct `pushToDev` result.
  - In `handoverVerb`, hoist `let landedSha: string | undefined` whenever `r.sha !== undefined` (independent of `r.carried`, because `landFailedRecord` only populates `carried` when `o.shared === true` (`:977-989`), whereas ship's direct-push `--flush` from a feature worktree has `shared === false` and still sets `r.sha` at `:1019`); keep `handed` (`r.sha !== undefined && r.carried !== undefined`) strictly for `handBack` (`:1164-1166`).
  - `handoverVerb` can land twice: when posting the comment adds a row to the status log (`statusChangedByPost`), a second `landFailedRecord` (`receipt`) lands it after the first `handBack`. A receipt with `code` 0 and `pushed` true replaces `landedSha`, `via` and `prNumber` with its own values. A receipt that failed or had nothing to land leaves the first landing's values.
  - Once, after the last `handBack` (the receipt's when there is one) and `removeRecord` (`:1168`):
    - Direct `pushToDev` landing (`landedSha !== undefined`): `syncLocalDev(root, { runtimeDevPushes: true, landed: landedSha, routine: shared ? "failure-handover" : undefined }, ctx.log)`. The routine wording applies only when the handover ran from the shared `dev` checkout, because only there are the record's edits in the main checkout; ship's `--flush` from a feature worktree uses the plain wordings. For an `IN_PROGRESS` debug Stop on `dev` (#971, `appendRunCommits` / `writeParkedCommits` at `:1104-1105`), when local `dev` holds pre-Stop fix commits, `syncLocalDev` observes `divergent` (never moving local `dev` or touching the parked copy), so the resumed debug run still pushes those commits.
    - Merged `ship-failed/{FID}` PR (`r.via === "close-pr"`): `syncLocalDev(root, { runtimeDevPushes: true }, ctx.log)` (plain wording, no `landed` SHA).
    - Open `ship-failed/{FID}` PR (`r.via === "close-pr-open"`): `syncLocalDev(root, { runtimeDevPushes: true, pendingPr: r.prNumber }, ctx.log)` → `pending: close-pr-open`, no fetch.
  - The abort-mode `pushBranch` route (`:1126`, a feature branch) forwards `r.out.localDev`, which is `null`; emits `localDev` (null when nothing reached `dev`). Exit code unchanged.
- `handover` and `close` spec `output` blocks gain `localDev`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/roadmap.ts`

- **Existence Check:** exists; imports `pushToDev` from `../land.js`, nothing from `branches.ts`.
- `mirror` (`:476`): when `mirrored` is true, `syncLocalDev(root, { runtimeDevPushes: true, landed: <landed sha> }, ctx.log)`; otherwise `null` (including "on dev", where the run's own `branches push` reports). Emits `localDev`; spec `output` gains it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/runs.ts`

- **Existence Check:** exists.
- `DispatchResult` (`:779`): add `localDev: LocalDevSync | null`.
- `ciDispatchGate` (`:913`): when re-triggering on `dev` (`rec !== null`), capture `localDev` from BOTH re-trigger push paths:
  - `landEmptyOwnCommits` (`:815`, direct push at `:854`, called at `:1140`): when `branch === DEV` and `empties.kind === "landed"`, run `syncLocalDev(repoRoot(o.cwd), { runtimeDevPushes: true, landed: empties.sha }, deps.log)` and store it on `res.localDev`.
  - `pushBranch` fallback (`:1148`, when `empties.kind === "not-empty"`): store `out.out.localDev` on `res.localDev`.
  - Otherwise `null`. `pushCurrentBranch` (`:797`, called at `:1119` when `rec === null`) only runs off shared branches (`if (shared && rec === null)` returns at `:1218`), so it gets no call.
- Both manual `ctx.emit({ … })` sites in `dispatchVerb` (`:2280` on cross-check failure, `:2302` on normal exit) emit `localDev: r.localDev`.
- The `dispatch` verb's spec `output` gains `localDev`.

### Engine: ship step retirement

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** exists.
- Remove `{ step: "ship-switch-to-dev", number: 11, title: "Update Local Dev" }` (`:193`); `ship-close-workflow` (`:194`) becomes number 11; add `ship: { "ship-switch-to-dev": "ship-close-workflow" }` to `RETIRED_STEPS` (precedent: build challenge keys, `:203-208`).

#### [MODIFY] `.bkit/core/engine/checks/status-holes.ts`

- **Existence Check:** exists.
- Drop `"ship-switch-to-dev"` (`:54`) from `SHIP_STEP_ORDER` (`:43-56`) and accept it as a known retired key, so a new run reports no missing step and an old log that holds it reports nothing unexpected.

### Tests

#### [NEW] `.bkit/core/engine/commands/workflow/local-dev.test.ts`

- **Reuse Check:** `Reuse Inventory` row "Unit tests for the sync", reason (a).
- Unit (boundary: real temp git repo) with a bare `origin`, a main checkout and linked worktrees; `useGateRunner` for any landing.

#### [NEW] `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`

- **Reuse Check:** `Reuse Inventory` row "Guard that a new `dev`-pushing verb cannot skip the sync", reason (a).
- Parses every non-test `.ts` under `.bkit/core/engine/commands/` with prettier's TypeScript parser (as `json-parse-owner.test.ts` does); starts at `pushToDev`, `runPush` and every `runGit(…, ["push", …])` call (which includes `runs.ts:854` `landEmptyOwnCommits` → reaches `runs dispatch`); walks callers up to each verb spec (`run: <fn>` or an inline `run`); asserts each reached verb's `output` declares `localDev` (`branches force-build` is reached via `pushBranch` at `branches.ts:1943` and passes through `pushed.out.localDev`, always `null` because `isSharedBranch` refuses `dev`/`main` at `:1893-1896`). Named exemptions, each asserted against its guard in source: `pushCurrentBranch` (`runs.ts:797`, `shared && rec === null` returns first at `:1218`), `pushPlain` (`branches.ts:1162`, refuses shared branches), `closePr` (`workflows.ts:1883`, pushes only `ship-close/*` or `ship-failed/*` per #811 / #1042, never `dev`), `deleteBranch` remote-branch delete (`worktrees.ts:1715`).

#### [MODIFY] existing test files

- `.bkit/core/engine/commands/workflow/branches.test.ts`: `sync-dev` block (`:3931-4004`) moves from `devLocal` strings to `localDev` objects; the exact-shape `toEqual` push assertions at `:1789` (feature push) and `:1952` (abort push, exit 7) gain `localDev: null`; the replay-log assertion at `:2065` (`git pull --rebase origin dev`) and the `unpushedDevCause` assertion at `:4280` update to the reworded advice; new `land`, `push`, `force-build`, `unpushedDevCause` and replay-log cases.
- `.bkit/core/engine/commands/workflow/worktrees.test.ts` and `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: new unit tests for `assertShipEligible` and `setup`'s `EXIT_REFUSED` help text; update `worktrees.integration.test.ts:796` (`inheritedDevRefusal`) and add the reworded-advice assertion.
- `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: the case asserting stderr "local dev not fast-forwarded" (`:147`, `:156`) drops that retired stderr line; new cases assert `localDev` `blocked: edited-files` and the install.
- `.bkit/core/engine/commands/workflow/workflows.test.ts`: `repo()` (`:79-95`, used by `closable()` at `:4832` and ~38 `wf("close", "build"|"debug", …)` calls across `:1827-2469`, `:4423`, `:4853-4970`) sets `origin` to `https://github.com/cbartens/bkit.git` with no `BKIT_RUNTIME` override; keep those existing non-sync close tests offline and deterministic (set `BKIT_RUNTIME=CLOUD_CLAUDE` in `repo()` / `closable()` or point `origin` at a local bare remote) so zero unit tests ever hit live GitHub, and use a local bare remote fixture with `BKIT_RUNTIME=LOCAL` for the new `syncLocalDev` cases (including held local-only build close, #811 / #1042 `ship-failed/{FID}` PR merged & open, and #971 debug Stop handover on `dev`); the `close --final-return` assertions at `:4875` (exact `toBe`), `:4897` and `:4916` (`startsWith`) stay deterministic (expecting no `Local dev:` line under `CLOUD_CLAUDE` or the fixture's `Local dev:` line under `LOCAL` before `## Suggested Replies`); the existing handover test at `:3531` keeps passing, and the new handover tests beside it assert the emitted `localDev`.
- `.bkit/core/engine/commands/workflow/roadmap.test.ts`, `runs.test.ts`: new `localDev` cases (covering both `landEmptyOwnCommits` and `pushBranch` re-trigger paths in `runs.test.ts`).
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: display cases; the ship step-list assertion at `:1769-1780` (`:1777-1779`: `[1..11]`, `Step 11 — /` → `Close Workflow`, drop `Update Local Dev`) updated; the ship Step 11 `branches sync-dev` case (`:1806-1810`) is replaced; the `Step 12 — Close Workflow` section patterns at `:1783`, `:1790`, `:1797` and `:1831` become `Step 11 — Close Workflow`.
- `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: `CANONICAL_SHIP_STEP_KEYS` (`:337-350`, 11 keys), the `dev` writes test (`:691-698`), the `Step 12.3` / `Step 12 — Close Workflow` case at `:934-935`, and the `Step 12 — ` red squash capstone case at `:1120`.
- `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: the ship `--flush` progress line at `:496` becomes `Step 11/11 Close Workflow` (`:468` is `design`, which stays `Step 12/12`), `:522` and `:535` become `Progress: ███░░░░░░░ 27% · Step 3/11 Base Check`, and `:536` becomes `Progress: ████████░░ 82% · Step 9/11 Re-validate`.
- `.bkit/core/engine/commands/workflow/step-table.test.ts`: update the ship `/12` progress assertions (`:62-64`, `:158`, `:161`, `:163` `83% · Step 10/12` → `91% · Step 10/11`, `:120` `ship: 12` → `11`, `:131` `25% · Step 3/12` → `27% · Step 3/11`, `:134` `75% · Step 9/12` → `82% · Step 9/11`) and add the retired-key resume test.
- `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts` (`:173`), `.bkit/core/engine/checks/status-holes.test.ts`: ship step changes.
- Test fixtures that push `dev` through `pushBranch` (`branches.test.ts` push cases, `runs.test.ts` dispatch, `workflows.test.ts` handover) run under `useGateRunner` or without a `package.json`, so the new sync never spawns a real `pnpm install`.

### Workflows

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`

- The close step that runs `branches land` (design `:587`, plan `:496`) holds `localDev.line` as `LOCAL_DEV_LINE`; the final-return step (design `:608`, plan `:517`) displays `{FINAL_RETURN}` then `{LOCAL_DEV_LINE}` on its own line when set.
- Failure Path STOP (after `workflows handover --push`, design `:104` / `:109`, plan `:104` / `:109`): the final message ends with the handover's `localDev.line` when it is not null.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- The in-place `branches push --mode=dev` (`:799`) holds `LOCAL_DEV_LINE`; a later in-place `runs dispatch` (`:864`) that re-triggered replaces it with its own non-null `localDev.line`; the final return (`:935`) displays it after `{FINAL_RETURN}`, which already ends with the close's re-observed line. Failure Path (`:129` / `:134`) and Loop Question Stop (`:187` / `:194`, which delegates routing to Failure Path step 5) end with the handover's `localDev.line` when not null.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- Failure Path (`:156` / `:161`) and Decision Pause Stop (`:394` / `:401`) STOPs after `workflows handover --push` end with its `localDev.line` when not null. The close's line arrives inside `{FINAL_RETURN}`, so the final-return step is unchanged.

#### [MODIFY] `.bkit/core/workflows/bkit-ship.md`

- **[DELETE] Step 11 — Update Local Dev** (`:872-885`) and its checklist item. Close Workflow becomes Step 11 (`Gate 11`, `--number=11`); the "`state` = MERGED → Step 11" routes (`:326`, `:789`) now reach Close Workflow unchanged; the header lines (`:50`, `:52`) and references to Step 12 (`:889`, `:905`, `:920`) are renumbered. The close's line arrives inside `{FINAL_RETURN}`.
- Failure Path (`:118` / `:123`, `--flush`) and the Merge Question Stop route (`:855` / `:858`, `--push`) end the final message with the handover's `localDev.line` when not null.

### Docs and generated files

- `.bkit/core/.bkit/workflows.md` (`:29`, `:146`, `:154`, `:155`, `:222`, `:224`, `:271`, `:316`, `:714`, `:834`, `:1106`, `:1162`, `:1163`, `:1164`, `:1419`, `:1454`, `:1465`, `:1467`, `:1540`, `:1565`, `:1634`), `.bkit/core/.bkit/pipeline.md` (`:267`), `docs/observability.md`, `docs/testing.md`, `docs/decisions.jsonl` (supersede `849-ship-close-renumbered-step-13`; `ship-sync-dev-fast-forward-only-never-push-local-dev` is already `SUPERSEDED` at `:595`), `docs/deferrals.jsonl` (close `849-publish-dev-advice-stays-with-842`), `.bkit/core/.bkit/cli.md` (through `pnpm cli:sync`): see `Documentation Updates`.
- `dist/` rebuilt with `pnpm build` in every task that edits `.bkit/core/engine/**/*.ts`; host mirrors refreshed with `pnpm tsx .bkit/core/engine/cli.ts upgrade` once in Task 11; the render snapshots of the edited workflows (`bkit-ship.none.txt` and its siblings) regenerated with `-u` in the task that edits each workflow (Tasks 9 and 10).
- `.bkit/instructions.md`: the `- source:` blocks of `bkit-build.md` (`:10308`), `bkit-debug.md` (`:10671`), `bkit-design.md` (`:10840`), `bkit-plan.md` (`:10909`) and `bkit-ship.md` (`:10965`, its retired Step 11 sync entries at `:11070-11071`) hand-edited to the new standing lines in Tasks 9 and 10, because `pnpm instructions:sync` never drops an entry whose line is gone.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `fastForwardDev` in `.bkit/core/engine/commands/workflow/branches.ts` (`:3248`) | `syncLocalDev` in `.bkit/core/engine/commands/workflow/local-dev.ts` | DELETE | Its two move commands are carried over; its `skipped` result and `git pull --rebase` advice are what the issue removes. Its callers (`syncDevVerb`, `landVerb`) move to `syncLocalDev` in Task 3. |
| `install` in `branches.ts` (`:2840`) | `install` in `local-dev.ts` | DELETE (moved) | Same behaviour, one copy; the sync needs it and cannot import `branches.ts`. |
| `branchTree` in `branches.ts` (`:3069`) | exported `branchTree` in `.bkit/core/engine/commands/workflow/worktrees.ts` | DELETE (moved) | Same behaviour, one copy; `local-dev.ts` needs it without importing `branches.ts`. |
| Ship Step 11 — Update Local Dev in `.bkit/core/workflows/bkit-ship.md` (`:872-885`), its checklist item, its `step-table.ts` entry (`:193`) and its `SHIP_STEP_ORDER` key (`:54`) | the sync and the `maybePruneDisk` call inside `workflows close --flush` (`shipClose`) | DELETE | It ran before the last landing, which is the bug. The key stays readable only as a `RETIRED_STEPS` entry, so old logs validate; no `@deprecated` copy is kept. |
| `sync-dev` output field `devLocal` | `localDev` | DELETE | Renamed to one field name on every verb; no reader outside the removed ship step (`Breaking Changes`). |
| `land` output `localDev` string values | `LocalDevSync` object | DELETE | Replaced in place; no reader. |
| Decision `ship-sync-dev-fast-forward-only-never-push-local-dev` | decisions `849-retire-ship-switch-to-dev`, `849-sync-local-dev-after-every-dev-push` | DELETE (already `SUPERSEDED` at `docs/decisions.jsonl:595`) | Its step is removed; its never-push rule carries over. Already marked `SUPERSEDED` on `c12808aa7`; Task 10 verifies it stays `SUPERSEDED`. |
| Decision `849-ship-close-renumbered-step-13` (pre-#911 step number; still `ACTIVE` on `c12808aa7`) | decision `849-refresh-plan-fold-publish-dev-advice` | SUPERSEDE (superseded row appended in Task 10) | #911 reduced Ship from 14 to 12 steps, so retiring `ship-switch-to-dev` now renumbers Close Workflow from Step 12 → Step 11 (`--number=11`), keeping the same no-gap renumbering rule. Task 10 appends its `SUPERSEDED` row in `docs/decisions.jsonl` via `bkit ledgers append`. |
| Test assertions on the old behaviour: `branches.test.ts` replay log (`:2065`), `sync-dev` block (`:3931-4004`) and `unpushedDevCause` (`:4280`), `worktrees.integration.test.ts:796`, `close-squash.integration.test.ts:156` stderr "local dev not fast-forwarded", `workflow-shape.test.ts` (`:1777-1779`, `:1806`), `ship-invariants.test.ts` (`:337-350`, `:691-698`), `step-table.test.ts` (`:62-64`, `:120`, `:131`, `:134`, `:158`, `:161`, `:163`), `progress.integration.test.ts` (`:496`, `:522`, `:535-536`), `skip-ci-subject-audit.test.ts:173`, `status-holes.test.ts` fixtures | the new assertions in Tasks 3, 4, 9 and 10 | DELETE (rewritten) | They pin the behaviour this plan replaces. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None — no incident or gotcha; the decisions carry the why. |
| `docs/decisions.jsonl` | Rows written by this plan (`**Ledger rows:**`, including `849-refresh-plan-fold-publish-dev-advice`); Task 10 appends a `SUPERSEDED` row for `849-ship-close-renumbered-step-13` (still `ACTIVE` on `c12808aa7`; `ship-sync-dev-fast-forward-only-never-push-local-dev` is already `SUPERSEDED` at `:595`) via `bkit ledgers append --ledger=decisions`. |
| `docs/deferrals.jsonl` | Task 4 appends a `CLOSED` row for `849-publish-dev-advice-stays-with-842` via `bkit ledgers append` once all four "publish `dev`" advice sites are reworded. |
| `docs/architecture.md` | None — `local-dev.ts` sits in `commands/workflow/` beside the other workflow-command helpers and the reachability test in `audits/repo/`, both kinds it already places. |
| `docs/technology.md` | None — no new library; `prettier`'s TypeScript parser is already used by a test. |
| `docs/data-schema.md` | None — no database. |
| `docs/design.md` | None — no UI. |
| `docs/testing.md` | Add rows for `commands/workflow/local-dev.test.ts` (Unit, boundary: real temp git repo) and `audits/repo/local-dev-reachability.test.ts` (Unit, source parse); update the `branches.test.ts` row (`:973`: `sync-dev` emits `localDev`, `land` / `push` / `force-build` report `localDev`, `unpushedDevCause` reworded), the `ship-invariants.test.ts` text and row (`:852`, `:864`: canonical 11 step keys, no `branches sync-dev`, the close brings local `dev` level, Step 11 label calls), the `workflow-shape.test.ts` row (`:989`: ship no longer runs `branches sync-dev`; design / plan / debug / Failure Paths show `localDev.line`) and the `workflows.test.ts` / `runs.test.ts` rows (`:970`, `:978`: `localDev` coverage). |
| `docs/observability.md` | New `### Local dev sync lines` subsection under § Log Format: the sync logs through the calling verb's prefix (`[bkit-branches]`, `[bkit-workflows]`, `[bkit-roadmap]`, `[bkit-runs]`); grep patterns `Local dev:` for the result line and `local dev sync` for the warn-level refusal and stack lines. |
| `.bkit/core/.bkit/workflows.md` | `:29` (`12 steps` → `11 steps`), `:146` (ship no longer runs `branches sync-dev`; Step 11 Close Workflow syncs after `ship DONE`), `:154` (drop stale "and the Step 12 fix commit"), `:155` / `:834` (Failure Path handovers report `localDev.line`), `:222` (every `dev`-pushing verb reports `localDev`; the final message shows the line), `:271` (`Close squash` row: retire `git push origin dev` and old `fastForwardDev` / `current` / `skip it with a log line` wording in favour of `syncLocalDev` / `localDev` and the reworded advice), `:714` (`83% · Step 10/12` → `91% · Step 10/11`), `:1106` (`### /bkit-ship — 12 steps` → `11 steps`), `:1163` / `:1164` (step table: Step 11 removed, Close Workflow = 11, and `Gate 12 reads status from dev` → `Gate 11 reads status from dev`), and every ship Step 12 reference at `:224`, `:316`, `:1162`, `:1419`, `:1454`, `:1465`, `:1467`, `:1540`, `:1565`, `:1634` → Step 11. |
| `.bkit/core/.bkit/pipeline.md` | `:267`: drop "update local dev (`bkit branches sync-dev`, which never checks out `dev`)" from the orchestrator-only ship steps. |
| `.bkit/core/.bkit/templates.md` | § Disk prune, the `Wiring` bullet: name `bkit workflows close --flush` beside `bkit branches sync-dev` / `bkit branches land` as a command that starts the detached `min` clean-up (Task 6). |
| `.bkit/core/.bkit/cli.md` | Regenerated with `pnpm cli:sync` from the verb specs: the `sync-dev` row's use becomes `by hand` (Task 3), and Task 8 regenerates it after the output specs change. |
| `.bkit/instructions.md` | The `- source:` blocks of the five edited workflows hold their new standing lines, and the retired ship Step 11 entries (`:11070-11071`) go (Tasks 9 and 10). |
| `.agents/docs.md` | None — no new doc. |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — bkit has no database. | — |
| **Code** | `git revert {COMMIT}` of the squash on `dev`, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` so `dist/` and the host mirrors match. | Ship logs written after this change hold no `ship-switch-to-dev` row; the reverted `status-holes.ts` then reports that step missing on those runs, which is a report only, not a failure of any later run. |
| **Risk window** | None — consumers get the change only through a bkit release, and the revert ships the same way. | — |

## Agent Execution Runbook

Build order: the sync core (Group 1), then the two existing sync verbs and the replay log (Group 2), then every other engine caller and the contract test (Group 3), then the workflow prose, ship's step retirement and the generated files (Group 4). One PR for all tasks is fine. Every task that edits `.bkit/core/engine/**/*.ts` ends with `pnpm build`, so a commit of any group carries its `dist/` (`.agents/rules.md` § Engine builds), and the integration tests that run `dist/cli.js` see the task's code.

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Sync core

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Create `syncLocalDev` with its states, counts, fast-forward move and lines
  - **CREATE:** `.bkit/core/engine/commands/workflow/local-dev.ts`: `LocalDevState`, `LocalDevReason`, `LocalDevSync`, `syncLocalDev(root, o, log)` steps 1-6 of `Architecture & Component Changes` (refused moves report `blocked: git-refused` until Task 2), and the `line` wordings for `equal`, `fast-forwarded`, `ahead`, `divergent`, `pending`, `unavailable: fetch-failed` and `not-applicable`, with the "Your work landed on origin/dev (…)" prefix
  - **CREATE:** `.bkit/core/engine/commands/workflow/local-dev.test.ts`: Unit (boundary: real temp git repo) fixture with a bare `origin`, a main checkout and a second clone that advances `origin/dev`
  - **UPDATE:** `TIMEOUTS` in `.bkit/core/engine/shared/timeouts.ts`: add `LOCAL_DEV_FETCH_ATTEMPTS: 3`
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/branches.ts`: move to `local-dev.ts` with a `log` callback in place of `ctx`; `syncDevVerb` calls the moved copy
  - **READ:** `fastForwardDev` in `.bkit/core/engine/commands/workflow/branches.ts`: the two move commands to carry over
  - **READ:** `fetchDev` in `.bkit/core/engine/commands/land.ts`: the fetch of `origin/dev`
  - **READ:** `devRefRace` in `.bkit/core/engine/commands/land.ts`: the ref-lock race that is retried
  - **READ:** `landBackoffMs` in `.bkit/core/engine/commands/land.ts`: the retry backoff
  - **READ:** `installCommand` in `.bkit/core/engine/shared/package-manager.ts`: the frozen install argv
  - **READ:** `COULD_NOT_RUN_EXIT_CODES` in `.bkit/core/engine/shared/package-manager.ts`: "could not run" exits
  - **DONE WHEN:** `local-dev.ts` exports `syncLocalDev(root, o, log): Promise<LocalDevSync>`; `install` exists only in `local-dev.ts`; the 9 tests below pass; the rest of `branches.test.ts` passes; `pnpm typecheck` passes; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > equal: local dev matches origin/dev, nothing moves` fails on the state "equal" not being reported
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > behind with the main checkout on another branch moves only the dev ref` fails on local `dev` staying behind or the checked-out branch changing
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > behind with the main checkout on dev fast-forwards and runs the frozen install` fails on `installed` not being true after the move
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > ahead: reports the count and a manual step, keeps local commits` fails on the line lacking "git log --oneline origin/dev..dev" or naming `git pull --rebase`
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > divergent: reports both counts and never moves` fails on the state "divergent" not being reported or local `dev` moving
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > a failed fetch reports unavailable: fetch-failed` fails on the reason "fetch-failed" not being reported
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an open close PR reports pending and fetches nothing` fails on the reason "close-pr-open" not being reported, or `origin/dev` being fetched
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > not-applicable for a runtime that cannot push dev and for a clone without local dev` fails on the reason "no-dev-push-runtime" or "no-local-dev" not being reported
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > targets the fetched origin/dev tip, not the landed SHA, and says the work landed` fails on local `dev` stopping at the landed SHA or the line lacking "Your work landed on origin/dev"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Read `blocked` reasons from git state, report install failure, never throw, and pin the routine wordings
  - **UPDATE:** `syncLocalDev` in `.bkit/core/engine/commands/workflow/local-dev.ts`: on a refused move re-read local `dev` once, then `occupied` → `edited-files` → `git-refused` from git state; `installed: false` with the re-run line; the catch-all → `unavailable: internal` with a warn-level stack log; the `replayedOwn` debug wording and the `routine: "failure-handover"` wording
  - **UPDATE:** `branchTree` in `.bkit/core/engine/commands/workflow/branches.ts`: move into `.bkit/core/engine/commands/workflow/worktrees.ts` as an export beside `worktreeHolding` (`:1674`), preserving the throw-vs-null distinction (`worktreeHolding` throws `CommandError(EXIT_REMOVE)` on git failure for destructive branch deletion; `branchTree` returns `null` for non-destructive checks / `syncLocalDev`; both may share the porcelain parser helper); `branches.ts` imports `branchTree`
  - **READ:** `worktreeHolding` in `.bkit/core/engine/commands/workflow/worktrees.ts`: existing porcelain worktree lookup (`:1674`) whose fail-closed throw contract stays distinct from `branchTree`'s fail-open `null`
  - **UPDATE:** `docs/observability.md`: add `### Local dev sync lines` under § Log Format (caller prefixes; grep `Local dev:` and `local dev sync`)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `branchTree` is defined only in `worktrees.ts`; no code path in `local-dev.ts` reads git's stderr to pick a reason; `syncLocalDev` has no `throw`; the 10 tests below pass; `pnpm bkit:slop:delta` passes (the catch-all logs its stack at warn level); `docs/observability.md` has the subsection; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > dev checked out in another worktree reports blocked: occupied` fails on the reason "occupied" not being reported
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index` fails on the reason "edited-files" not being reported, or the edit or index changing
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an untracked file at a path the update adds reports blocked: edited-files` fails on the untracked file being overwritten or a reason other than edited-files
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an edit to an unrelated file still fast-forwards and keeps the edit` fails on the move being refused or the edit lost
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > a staged change to an unrelated file still fast-forwards and keeps the index` fails on the move being refused or the staged change leaving the index
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > a failed frozen install keeps fast-forwarded and names the re-run` fails on the line lacking "the dependency install failed", or on a `friction` row being written
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an exception inside the sync reports unavailable: internal and does not throw` fails on the call rejecting or the reason "internal" not being reported
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > the routine debug-on-dev wording counts the run's replayed commits` fails on the line lacking "expected after a debug run on dev"
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > the routine failure-handover wording for edited-files` fails on the line lacking "expected after a failure handover on dev"
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > two concurrent syncs in one clone end level and never move dev backwards` fails on local `dev` ending behind `origin/dev` or on either call reporting a refusal after the other moved it; the test forces the interleaving (both calls fetch before either moves `dev`, for example through a hook between the fetch and the move), so it cannot pass on Task 1's code

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: The two existing sync verbs and stale advice rewording

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Move `branches sync-dev` and `branches land` onto `syncLocalDev` and delete `fastForwardDev`
  - **UPDATE:** `syncDevVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: async; no fetch of its own; `localDev` `unavailable: fetch-failed` maps to `EXIT_FETCH_FAILED`; keeps the `maybePruneDisk` call after the sync, except on a failed fetch; emits `{ localDev, branch, installed }`; `installed === false` keeps `EXIT_INSTALL_FAILED` (16)
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: delete the `fastForwardDev` call inside the `try` (`:3355`); call `syncLocalDev(root, { runtimeDevPushes: devPushes, landed: landed.sha, fetched }, ctx.log)` after the audit, the cross-check and the worktree removal, outside the `try`, once the exit code is fixed; `fetched` is the result of the audit's `fetchDev(root).ok` (`:3354`), which stays as the one fetch; an audit `Stop(EXIT_LANDED_UNVERIFIED)` exits before the sync
  - **UPDATE:** `devLocal` in `.bkit/core/engine/commands/workflow/branches.ts`: the `sync-dev` spec's `output.devLocal` (`:3974`) becomes `output.localDev`
  - **UPDATE:** `use` in `.bkit/core/engine/commands/workflow/branches.ts`: the `sync-dev` spec's `use: "workflow"` (`:3971`) becomes `use: "by-hand"`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync` (the `sync-dev` row reads `by hand`)
  - **UPDATE:** `landedSha` in `.bkit/core/engine/commands/workflow/branches.ts`: in the `land` spec's `output` beside it (`:4019`), `localDev` describes the `LocalDevSync` object
  - **DELETE:** `fastForwardDev` in `.bkit/core/engine/commands/workflow/branches.ts`: replaced by `syncLocalDev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: the `branches sync-dev` block (`:3931-4004`) asserts `localDev` objects in place of `devLocal` strings; the `branches land` cases asserting a `localDev` string assert the object
  - **UPDATE:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: the existing case `bkit-design.md local close squash > lands past another session's uncommitted edit to a file the close changes, and keeps the edit` (`:147`) drops its stderr assertion "local dev not fast-forwarded" (`:156`), which `fastForwardDev`'s removal retires, and keeps asserting the landing and the kept edit
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `grep -n 'fastForwardDev\|devLocal' .bkit/core/engine/commands/workflow/branches.ts` finds nothing; `sync-dev` and `land` emit a `LocalDevSync`; `.bkit/core/.bkit/cli.md` lists `sync-dev` as `by hand` and `pnpm cli:sync` leaves no diff on a second run; `pnpm build` has rebuilt `dist/` before the integration test runs; the 8 tests below, the rest of `branches.test.ts` and the rest of `close-squash.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches sync-dev > emits localDev and keeps exit 16 when the install fails` fails on `devLocal` still being emitted or the exit not being 16
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches sync-dev > ahead: reports the counts and no git pull --rebase advice` fails on stderr or the line naming `git pull --rebase`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches land > fast-forwards local dev to the fetched origin/dev tip and emits localDev` fails on local `dev` stopping at the landed SHA when `origin/dev` moved after the landing
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches land > a runtime that cannot push dev emits localDev not-applicable` fails on `localDev` being `null` instead of the reason "no-dev-push-runtime"
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches land > a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false` fails on a non-zero exit, `localDev.installed` not being false, or the line lacking "the dependency install failed"
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches land > the landPr fallback on a runtime that pushes dev emits localDev` fails on the PR-route landing emitting no `localDev` or leaving local `dev` behind the merged tip
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `bkit-design.md local close squash > the close JSON reports localDev blocked: edited-files and exits 0` fails on the close's JSON lacking `localDev` `blocked` with reason "edited-files", or a non-zero exit
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `bkit-design.md local close squash > a close that moves local dev under the main checkout runs one frozen install` fails on the gate fixture's `fixture-install-runs` not holding exactly one run, or its args lacking `--frozen-lockfile`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Drop `git pull --rebase` from the own-commit replay log, reword the four "publish `dev`" advice sites, and close deferral `849-publish-dev-advice-stays-with-842`
  - **UPDATE:** `pushOwnCommits` in `.bkit/core/engine/commands/workflow/branches.ts`: the `landed` replay log (`:1382`) says local `dev` still holds the originals and that the `localDev` line reports what to do; no `git pull --rebase`
  - **UPDATE:** `unpushedDevCause` in `.bkit/core/engine/commands/workflow/branches.ts`: drop `publish ${DEV} (git push ${REMOTE} ${DEV})` (`:3304`) and point at `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them) before `${then}`
  - **UPDATE:** `assertShipEligible` in `.bkit/core/engine/commands/workflow/worktrees.ts`: drop `Publish ${DEV} separately (git push origin ${DEV})` (`:391`) and advise inspecting them with `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them) before re-running ship
  - **UPDATE:** `inheritedDevRefusal` in `.bkit/core/engine/commands/workflow/worktrees.ts`: drop `Publish ${DEV} (git push origin ${DEV})` (`:404`) and advise inspecting them with `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them), then re-running
  - **UPDATE:** `EXIT_REFUSED` in `.bkit/core/engine/commands/workflow/worktrees.ts`: in the `setup` spec's `exitCodes[EXIT_REFUSED]` help text (`:1940`), replace `(publish dev, then re-run)` with `(bring local dev level with origin/dev by hand, then re-run)`
  - **UPDATE:** `docs/deferrals.jsonl`: close `849-publish-dev-advice-stays-with-842` by appending a `status: "CLOSED"` row with `bkit ledgers append --ledger=deferrals`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update the `Close squash` row at `:271` to retire `git push origin dev` and the old `fastForwardDev` / `current` / "skip it with a log line" wording in favour of `syncLocalDev` / `localDev` and the reworded advice
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: update the existing replay-log assertion at `:2065` (`push after a replay reports the pushToDev sha not HEAD`, which asserts `git pull --rebase origin dev`) and the existing `unpushedDevCause` assertion at `:4280` (`publish dev (git push origin dev)`) to the reworded advice
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: update the existing `inheritedDevRefusal` assertion at `:796` from `git push origin dev` to the reworded advice
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `grep -n 'pull --rebase' .bkit/core/engine/commands/workflow/branches.ts` finds nothing; `grep -nE 'git push .*\$\{DEV\}|publish \$\{DEV\}|Publish \$\{DEV\}|publish dev, then re-run' .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/worktrees.ts` finds nothing; `bkit ledgers query --ledger=deferrals --key=849-publish-dev-advice-stays-with-842` shows `CLOSED`; the 5 tests below and the rest of `branches.test.ts`, `worktrees.test.ts` and `worktrees.integration.test.ts` pass; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > the own-commit replay log names a manual step, not git pull --rebase` fails on stderr naming `git pull --rebase`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches land > unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev` fails on stderr still naming `git push origin dev` or lacking `git log --oneline origin/dev..dev`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `assertShipEligible > advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev` fails on the thrown refusal still naming `git push origin dev` or lacking `git log --oneline origin/dev..dev`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `bkit worktrees setup --help > EXIT_REFUSED help drops publish dev, then re-run for manual level-up` fails on the help text still reading `publish dev, then re-run`
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `worktrees setup > inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev` fails on stderr still naming `git push origin dev` or lacking `git log --oneline origin/dev..dev`

<!-- bkit:task 4 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Every other `dev`-pushing verb reports `localDev`

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Sync after every push of `dev` in `pushBranch`, and report `localDev` from `branches push` and `branches force-build`
  - **UPDATE:** `PushOutcome` in `.bkit/core/engine/commands/workflow/branches.ts`: `out.localDev: LocalDevSync | null` (`:973`); `notPushed` defaults it to `null`
  - **UPDATE:** `pushBranch` in `.bkit/core/engine/commands/workflow/branches.ts`: when the branch is `dev` and the route reached `pushOwnCommits` or the shared plain push (`:1018`), set `out.localDev` from `syncLocalDev(…, { runtimeDevPushes: true, landed, replayedOwn }, log)` after the outcome's code is fixed
  - **UPDATE:** `forceBuildVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: emit `localDev: pushed.out.localDev` (`:1876`, `:1944-1952`; always `null` on a feature branch because `isSharedBranch` refuses `dev`/`main` with exit 21 at `:1893-1896`)
  - **READ:** `pushOwnCommits` in `.bkit/core/engine/commands/workflow/branches.ts`: the record's `pushed` list that gives `replayedOwn` (`:1285`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: the exact-shape `toEqual` assertions on the `branches push` JSON at `:1789` (feature push) and `:1952` (abort push, exit 7) gain `localDev: null`, because `toEqual` does not ignore a `null` field; the push cases that push `dev` run under `useGateRunner` or a fixture without `package.json`, so the new sync never spawns a real `pnpm install` or exceeds its timeout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: any exact-shape assertion on the handover-abort JSON (`workflows.ts:1126`) or the land PR-branch pushes (`branches.ts:3103`, `:3164`) that spreads `PushOutcome.out` gains `localDev`; the handover cases that push `dev` follow the same fixture rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.test.ts`: any exact-shape assertion on the dispatch JSON that spreads `PushOutcome.out` (`runs.ts:1148`) gains `localDev`; the dispatch cases that push `dev` follow the same fixture rule
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `branches push` on `dev` emits a `LocalDevSync`; a feature-branch `branches push` and `branches force-build` emit `localDev: null`; exit codes are unchanged; the 5 tests below pass; the rest of `branches.test.ts`, `workflows.test.ts` and `runs.test.ts` pass; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > --mode=dev replay emits localDev with the routine debug wording` fails on `localDev` missing or its line lacking "expected after a debug run on dev"
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > --mode=dev plain push emits localDev equal` fails on `localDev` missing or not "equal"
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > --mode=dev with nothing to push still emits localDev` fails on the "no-run-commits" skip emitting no `localDev`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches force-build > emits localDev null on a feature branch` fails on the force-build JSON lacking `localDev: null`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > a feature-branch push emits localDev null and fetches no dev` fails on a sync running for a feature branch

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Sync in ship's close after `ship DONE`, start the disk clean-up there, re-observe in published build / debug closes (skipping held local-only builds), and fold the line into `finalReturn`
  - **UPDATE:** `closePr` in `.bkit/core/engine/commands/workflow/workflows.ts`: return `prNumber: number` alongside `{ ref, via, sha }` (`:1883`, `:1963`), covering both fresh PRs and #1042's reused open PRs after leftover-branch merges
  - **UPDATE:** `shipClose` in `.bkit/core/engine/commands/workflow/workflows.ts`: after `releaseLock` (`:2071`) succeeded, `syncLocalDev(…, { runtimeDevPushes: true, landed })`, where `landed` is the `pushToDev` result's `sha` on a head-push landing and absent for a merged close PR (including #1042's reused open PR, passing `fetched: true` when its `fetchDev(root)` at `:2060` succeeded); an open close PR → `pendingPr: pr.prNumber`; return `localDev` beside the existing output, exit code computed first; then call `maybePruneDisk(root, ctx.log)` whatever the sync's `state` is
  - **UPDATE:** `maybePruneDisk` in `.bkit/core/engine/commands/workflow/branches.ts`: export it, behaviour unchanged
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: § Disk prune, the `Wiring` bullet names `bkit workflows close --flush` beside `bkit branches sync-dev` / `bkit branches land`
  - **READ:** `.bkit/core/engine/commands/workflow/branches-sync.test.ts`: `schedules a detached disk prune sweep when step files exist without blocking sync-dev`, the environment and stamp assertions the new ship test reuses
  - **UPDATE:** `finalReturnText` in `.bkit/core/engine/commands/workflow/workflows.ts`: take an optional `localDevLine` (`:2397`) and place it after the summary parts (summary, `--line`s, issue link) and before `## Suggested Replies`; never fold a `not-applicable` line
  - **UPDATE:** `finalReturnParts` in `.bkit/core/engine/commands/workflow/workflows.ts`: at its call in the `close` verb's `run` (`:3042`, `:3052`, `:3058`), pass ship's `localDev.line`; for non-flush `build` / `debug` closes derive `runtimeDevPushes` from the run's `runtime-resolved` status row when present, falling back to `classifyAt(root)` (`runtime.ts:132`: `LOCAL | GITHUB_ACTION | CLOUD_CURSOR`, never calling `detect()` so `close` does not spawn `gh auth status`), run `syncLocalDev(root, { runtimeDevPushes })` and pass its line — EXCEPT when `input.publish === false || input.ending === "held"` (a held local-only build close, `bkit-build.md:1335-1340`), which skips `syncLocalDev` so it pushes and fetches nothing and emits `localDev: null`; design / plan / ship non-flush closes also emit `localDev: null`
  - **READ:** `classifyAt` in `.bkit/core/engine/commands/workflow/runtime.ts`: runtime classification without spawning `gh auth status` (`:132`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: keep existing `repo()` (`:79-95`) / `closable()` (`:4832`) non-sync `build` / `debug` close tests (~38 calls across `:1827-2469`, `:4423`, `:4853-4970`, whose `origin` points at `https://github.com/cbartens/bkit.git` with no `BKIT_RUNTIME` override) offline and deterministic (set `BKIT_RUNTIME=CLOUD_CLAUDE` in `repo()` / `closable()` or point `origin` at a local bare remote) so zero unit tests ever hit live GitHub; use a local bare remote fixture with `BKIT_RUNTIME=LOCAL` for the new `syncLocalDev` close tests; keep the `close --final-return` assertions at `:4875` (exact `toBe` sequence), `:4897` (`startsWith("# Build Summary\n\nAll green.\n\n## Suggested Replies\n\n")`) and `:4916` (`startsWith("…First.\n\nSecond.\n\n## Suggested Replies")`) deterministic (no `Local dev:` line when `CLOUD_CLAUDE` yields `not-applicable`, or the fixture's `Local dev:` line under `LOCAL` before `## Suggested Replies`)
  - **DEPENDS ON:** 5
  - **DONE WHEN:** a ship close's `finalReturn` holds a `Local dev:` line after its summary parts and before `## Suggested Replies`; a held local-only build close (`--publish=false` / `--ending=held`) fetches nothing, emits `localDev: null` and adds no `Local dev:` line; a blocked sync or failed install leaves the close's exit 0; a ship close starts the detached `min` disk clean-up; the 8 tests below and the rest of `workflows.test.ts` pass; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --flush (ship) > fast-forwards local dev after ship DONE and ends finalReturn with the line` fails on local `dev` staying behind the `ship DONE` commit or `finalReturn` lacking "Local dev: synced to origin/dev"
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --flush (ship) > close PR (dev refused the push) > an unmerged close PR reports localDev pending and fetches nothing` fails on the reason "close-pr-open" not being reported
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --flush (ship) > a blocked local dev sync still exits 0` fails on the close exiting non-zero or `localDev` not `blocked`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --flush (ship) > a failed frozen install after the fast-forward exits 0 and names the re-run` fails on exit 16 or the line lacking "the dependency install failed"
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > starts the detached min disk clean-up after the close` fails on no `disk-prune-min-*.stamp` in the test's cache folder, or stderr lacking "disk prune"
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a build close re-observes local dev and adds its line to finalReturn` fails on `finalReturn` lacking a "Local dev:" line, or holding it after `## Suggested Replies`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a held local-only build close skips syncLocalDev and emits localDev null` fails on `localDev` not being `null`, `origin/dev` being fetched, or `finalReturn` carrying a `Local dev:` line
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a debug close re-observes local dev and adds its line to finalReturn` fails on a debug close's `finalReturn` lacking a "Local dev:" line, or holding it after `## Suggested Replies`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Report `localDev` from failure-record handovers (including #811/#1042 `ship-failed` PRs and #971 debug Stop), `roadmap mirror` and the `runs dispatch` re-trigger
  - **UPDATE:** `landFailedRecord` in `.bkit/core/engine/commands/workflow/workflows.ts`: return `via` and `prNumber` from #811's `closePr` fallback (`ship-failed/{FID}` at `:967`, including #1042's leftover-branch merge and PR reuse) alongside its direct `pushToDev` result
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: hoist `landedSha` whenever `r.sha !== undefined` (independent of `r.carried`, because `landFailedRecord` only populates `carried` when `o.shared === true` at `:977-989`, whereas ship's direct-push `--flush` from a feature worktree sets `r.sha` with `carried === undefined` at `:1019`) and keep `handed` strictly for `handBack` (`:1164-1166`); a second `landFailedRecord` (`receipt`, run when posting the comment changed the status log) with `code` 0 and `pushed` true replaces `landedSha`, `via` and `prNumber` with its own; once, after the last `handBack` and `removeRecord` (`:1168`): on direct landing (`landedSha !== undefined`), call `syncLocalDev(…, { runtimeDevPushes: true, landed: landedSha, routine: shared ? "failure-handover" : undefined })` (so ship's `--flush` from a feature worktree gets the plain wordings, and an `IN_PROGRESS` debug Stop on `dev` under #971 leaves pre-Stop fix commits and the parked copy intact); on a merged `ship-failed/{FID}` PR (`r.via === "close-pr"`), call `syncLocalDev(…, { runtimeDevPushes: true })`; on an open `ship-failed/{FID}` PR (`r.via === "close-pr-open"`), call `syncLocalDev(…, { runtimeDevPushes: true, pendingPr: r.prNumber })`; the abort-mode `pushBranch` route (`:1126`) forwards `r.out.localDev`; emit `localDev`
  - **UPDATE:** `mirror` in `.bkit/core/engine/commands/workflow/roadmap.ts`: when `mirrored`, `syncLocalDev(root, { runtimeDevPushes: true, landed })`; else `null`; emit `localDev`
  - **UPDATE:** `DispatchResult` in `.bkit/core/engine/commands/workflow/runs.ts`: a nullable `localDev` field (`:779`)
  - **UPDATE:** `ciDispatchGate` in `.bkit/core/engine/commands/workflow/runs.ts`: set `res.localDev` from `syncLocalDev(repoRoot(o.cwd), { runtimeDevPushes: true, landed: empties.sha }, deps.log)` when `landEmptyOwnCommits` (`:815`, called at `:1140`) lands on `dev`, or from the fallback `pushBranch` (`:1148`)'s `out.localDev`, and `null` otherwise; emit `localDev: r.localDev` at BOTH manual `ctx.emit({ … })` sites in `dispatchVerb` (`:2280` on cross-check failure and `:2302` on normal exit)
  - **READ:** `handBack` in `.bkit/core/engine/commands/workflow/workflows.ts`: what is handed back before the sync (`:847`)
  - **READ:** `landEmptyOwnCommits` in `.bkit/core/engine/commands/workflow/runs.ts`: the direct `push` to `dev` for empty re-trigger commits (`:815`, `:854`)
  - **READ:** `useGateRunner` in `vitest.gate-fixture.ts`: the landing fixture the new handover tests run under from the start, so the hook gate stays out of their 30 s budget (open failure row on the existing test at `:3531`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the existing case `bkit workflows handover > --push on dev hands the landed record back, so local dev fast-forwards onto it` (`:3531`) keeps passing: its own fetch and `merge --ff-only` become no-ops once the engine has levelled local `dev`; new `handover` cases go beside it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/roadmap.test.ts`: new `mirror` case for `localDev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.test.ts`: new `dispatch` cases for both re-trigger paths' `localDev`
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `workflows handover`, `roadmap mirror` and `runs dispatch` emit `localDev`; a handover that lands twice syncs once, after the second landing; their exit codes are unchanged; the 10 tests below and the rest of `workflows.test.ts`, `roadmap.test.ts` and `runs.test.ts` pass; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing` fails on the handover JSON lacking `localDev` "fast-forwarded", local `dev` stopping at the first landing, or the line naming the first landing's SHA
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0` fails on the line lacking "expected after a failure handover on dev" or a non-zero exit
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --flush from a feature worktree emits localDev with the plain wording` fails on the handover JSON lacking `localDev`, or its line naming "expected after a failure handover on dev"
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --flush via merged ship-failed PR emits localDev fast-forwarded` fails on a merged `ship-failed/{FID}` PR (including a #1042 reused leftover PR) emitting no `localDev` or leaving local `dev` behind
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --flush via unmerged ship-failed PR emits localDev pending and fetches nothing` fails on an open `ship-failed/{FID}` PR not reporting reason "close-pr-open" or fetching `origin/dev`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched` fails on `localDev` not reporting "divergent", or local `dev` or the parked commits file changing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > abort-mode --push on a feature branch emits localDev null` fails on the handover JSON lacking the `localDev` field or a sync running for the feature branch
    - `.bkit/core/engine/commands/workflow/roadmap.test.ts` `bkit roadmap mirror > emits localDev after landing the row` fails on the mirror JSON lacking `localDev`
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `bkit runs dispatch on dev (a debug run in place) > empty re-trigger via landEmptyOwnCommits emits localDev` fails on the dispatch JSON lacking `localDev` after `landEmptyOwnCommits` lands on `dev`
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `bkit runs dispatch on dev (a debug run in place) > non-empty re-trigger via pushBranch emits localDev` fails on the dispatch JSON lacking `localDev` after the `pushBranch` fallback

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Add the reachability contract test and declare `localDev` in every reached verb's output spec
  - **CREATE:** `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`: parse `.bkit/core/engine/commands/**/*.ts` (tests excluded) with prettier's TypeScript parser; walk callers up from `pushToDev`, `runPush` and every `runGit(…, ["push", …])` call (which reaches `landEmptyOwnCommits` → `runs dispatch` too) to verb specs; assert each reached verb's `output` has `localDev` (`branches force-build` is reached via `pushBranch` at `branches.ts:1943` and passes through `localDev: pushed.out.localDev`, always `null` due to its `isSharedBranch` guard at `:1893-1896`); named exemptions (`pushCurrentBranch` at `runs.ts:797`, `pushPlain` at `branches.ts:1162`, `closePr` at `workflows.ts:1883` pushing `ship-close/*` or `ship-failed/*` only, `deleteBranch` remote-branch delete at `worktrees.ts:1715`), each checked against its guard in source and against still existing
  - **READ:** `.bkit/core/engine/audits/repo/json-parse-owner.test.ts`: the parser setup
  - **UPDATE:** `pushBranch` in `.bkit/core/engine/commands/workflow/branches.ts`: the `push` and `force-build` verb specs that report it gain `output.localDev`
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the `handover` and `close` verb specs gain `output.localDev`
  - **UPDATE:** `mirror` in `.bkit/core/engine/commands/workflow/roadmap.ts`: its verb spec gains `output.localDev`
  - **UPDATE:** `ciDispatchGate` in `.bkit/core/engine/commands/workflow/runs.ts`: the `dispatch` verb spec gains `output.localDev`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync`
  - **DEPENDS ON:** 7
  - **DONE WHEN:** the 2 tests below pass; `pnpm cli:sync` leaves no diff on a second run; `pnpm vitest run .bkit/core/engine/commands/conventions.test.ts` passes; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` `local dev reachability > every verb reachable from a push to dev declares localDev in its output spec` fails on push, force-build, handover, close, mirror or dispatch missing `localDev` in its spec
    - `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` `local dev reachability > the walk reaches the known dev pushes` fails on the walk not reaching `branches land`, `roadmap mirror`, `branches push` and `runs dispatch`

<!-- bkit:task 8 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Workflow display, ship Step 11 retirement and generated files

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Show `localDev.line` in the workflows' final messages and Failure Paths
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: hold `branches land`'s `localDev.line` as `LOCAL_DEV_LINE` (`:587`); the final-return step (`:608`) displays `{FINAL_RETURN}` then `{LOCAL_DEV_LINE}` when set; the Failure Path STOP (`:104`, `:109`) ends with the handover's `localDev.line` when not null
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same three changes as `bkit-design.md` (`:496`, `:517`, `:104`, `:109`)
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the in-place `branches push --mode=dev` (`:799`) holds `LOCAL_DEV_LINE`; a re-triggering in-place `runs dispatch` (`:864`) replaces it with its non-null `localDev.line`; the final return (`:935`) displays it after `{FINAL_RETURN}`; Failure Path (`:129`, `:134`) and Loop Question Stop (`:187`, `:194`, which delegates routing to Failure Path step 5) end with the handover's `localDev.line` when not null
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Failure Path (`:156`, `:161`) and Decision Pause Stop (`:394`, `:401`) STOPs after `workflows handover --push` end with its `localDev.line` when not null
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the Failure Path after `workflows handover --flush` (`:118`, `:123`) and the Merge Question Stop route after `--push` (`:855`, `:858`) end with its `localDev.line` when not null
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: `:222` (every `dev`-pushing verb reports `localDev`; the final message shows its line), `:155` and `:834` (the handover's line)
  - **UPDATE:** `.bkit/instructions.md`: before editing each workflow's sentences, run `pnpm instructions:show --file {basename}`; then hand-edit the `- source:` blocks of `bkit-build.md` (`:10308`), `bkit-debug.md` (`:10671`), `bkit-design.md` (`:10840`), `bkit-plan.md` (`:10909`) and `bkit-ship.md` (`:10965`) so every standing line Task 9 rewrites is quoted as it now reads
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerated with `pnpm vitest run .bkit/core/engine/render -u`, then confirmed by a plain re-run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated by the same run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerated by the same run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated by the same run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerated by the same run
  - **READ:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: how it extracts the `branches land` line from the Close Workflow block of `bkit-design.md` / `bkit-plan.md` (`:2-4`), so holding `localDev.line` as `LOCAL_DEV_LINE` keeps that line extractable
  - **DEPENDS ON:** 8
  - **DONE WHEN:** each named workflow names `localDev.line` where described; `grep -n 'localDev' .bkit/core/.bkit/workflows.md` finds the `:155`, `:222` and `:834` edits; `pnpm vitest run .bkit/core/engine/audits/workflows` passes (fence syntax and shape audits); `pnpm vitest run .bkit/core/engine/audits/workflows/close-squash.integration.test.ts` passes (the `branches land` extraction still works); `pnpm vitest run .bkit/core/engine/tools/instructions-coverage.test.ts` passes; `pnpm vitest run .bkit/core/engine/render` passes with no snapshot update; the 3 tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan close > shows the landing's localDev line after FINAL_RETURN` fails on `bkit-design.md` or `bkit-plan.md` lacking `LOCAL_DEV_LINE` after `{FINAL_RETURN}`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug on dev > shows the last dev-pushing verb's localDev line after the close's` fails on `bkit-debug.md` lacking `LOCAL_DEV_LINE` at the push, dispatch and final return
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Failure Path > every handover that pushes the record ends the final message with its localDev line` fails on a design, plan, build, debug or ship Failure Path or Stop handover omitting `localDev.line`

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Retire ship Step 11 and renumber Close Workflow to Step 11
  - **DELETE:** `.bkit/core/workflows/bkit-ship.md`: Step 11 — Update Local Dev, its Gate 11 (`:872-885`) and its checklist item
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: Close Workflow → Step 11 / Gate 11, `--number=11`; references to Step 12 (`:50`, `:52`, `:889`, `:905`, `:920`) renumbered; the "`state` = MERGED → Step 11" routes (`:326`, `:789`) kept (they now reach Close Workflow). Follows decision `849-refresh-plan-fold-publish-dev-advice` (superseding `849-ship-close-renumbered-step-13`'s pre-#911 step number)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.ts`: remove the `ship-switch-to-dev` entry (`:193`); `ship-close-workflow` (`:194`) becomes number 11
  - **UPDATE:** `RETIRED_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: add `ship: { "ship-switch-to-dev": "ship-close-workflow" }` (`:203`)
  - **UPDATE:** `SHIP_STEP_ORDER` in `.bkit/core/engine/checks/status-holes.ts`: drop `"ship-switch-to-dev"` (`:54`) from the mandatory order (`:43-56`) and accept it as a retired key
  - **UPDATE:** `CANONICAL_SHIP_STEP_KEYS` in `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: 11 keys (`:337-350`)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update the ship step-list case at `:1769-1780` (`:1777-1779`: `[1..12]` → `[1..11]`, `Step 12 — /` → `Step 11 — /` containing `Close Workflow`, drop `Step 11 — /` `Update Local Dev`); `ship > brings local dev level through branches sync-dev, never a checkout` (`:1806`) asserts the close brings it level instead; the `Step 12 — Close Workflow` section patterns at `:1783`, `:1790`, `:1797` and `:1831` become `Step 11 — Close Workflow`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts`: `ship brings local dev level through bkit branches sync-dev` (`:173`) asserts the close does instead
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: fixtures that list `ship-switch-to-dev`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: the `Step 12.3 labels skip when ISSUE_ID is empty` case (`:934-935`) reads `Step 11.3` from the `Step 11 — Close Workflow` section, and the red squash capstone case (`:1120`) reads `Step 11 — `
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: update the ship `/12` progress assertions (`:62-64`, `:158`, `:161`, `:163` `83% · Step 10/12` → `91% · Step 10/11`, `:120` `ship: 12` → `11`, `:131` `25% · Step 3/12` → `27% · Step 3/11`, `:134` `75% · Step 9/12` → `82% · Step 9/11`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: the ship `--flush` progress line at `:496` becomes `Progress: ██████████ 100% · Step 11/11 Close Workflow` (`:468` is `design` and stays `Step 12/12`), `:522` and `:535` become `Progress: ███░░░░░░░ 27% · Step 3/11 Base Check`, and `:536` becomes `Progress: ████████░░ 82% · Step 9/11 Re-validate`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: `:29` (`12 steps` → `11 steps`), `:146`, `:154` (drop stale "and the Step 12 fix commit"), `:714` (`83% · Step 10/12` → `91% · Step 10/11`), `:1106` (`### /bkit-ship — 12 steps` → `11 steps`), `:1163`, `:1164` (`12 — Close Workflow` → `11 — Close Workflow` and `Gate 12 reads status from dev` → `Gate 11 reads status from dev`), and ship Step 12 → Step 11 at `:224`, `:316`, `:1162`, `:1419`, `:1454`, `:1465`, `:1467`, `:1540`, `:1565`, `:1634`
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: `:267` drops ship's update-local-dev step
  - **UPDATE:** `docs/decisions.jsonl`: append a `status: "SUPERSEDED"` row for `849-ship-close-renumbered-step-13` (superseded by `849-refresh-plan-fold-publish-dev-advice`) via `bkit ledgers append --ledger=decisions` (`ship-sync-dev-fast-forward-only-never-push-local-dev` is already `SUPERSEDED` at `:595`)
  - **UPDATE:** `.bkit/instructions.md`: after `pnpm instructions:show --file bkit-ship.md`, hand-edit the `bkit-ship.md` `- source:` block (`:10965`): drop the two retired Step 11 entries at `:11070-11071` (the "Fast-forward local `dev` to `origin/dev`, then finish:" step line and the "Local `dev` synced (`branches sync-dev`)" checklist line) and quote any renumbered Close Workflow lines as they now read
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerated with `pnpm vitest run .bkit/core/engine/render -u`, then confirmed by a plain re-run
  - **DEPENDS ON:** 6, 9
  - **DONE WHEN:** `grep -n 'sync-dev\|ship-switch-to-dev' .bkit/core/workflows/bkit-ship.md` finds nothing; `grep -n 'Step 12' .bkit/core/workflows/bkit-ship.md` finds nothing and `.bkit/core/.bkit/workflows.md` has no ship Step 12 reference; `bkit ledgers query --ledger=decisions --key=849-ship-close-renumbered-step-13` and `--key=ship-sync-dev-fast-forward-only-never-push-local-dev` both show `SUPERSEDED`; `pnpm vitest run .bkit/core/engine/tools/instructions-coverage.test.ts` passes; `pnpm vitest run .bkit/core/engine/render` passes with no snapshot update; `pnpm build` has rebuilt `dist/`; the 4 tests below and the updated tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `detectHoles > an old ship log that recorded ship-switch-to-dev reports no unexpected step` fails on "ship-switch-to-dev" being reported unexpected once the key leaves the order
    - `.bkit/core/engine/checks/status-holes.test.ts` `detectHoles > a new ship run without ship-switch-to-dev reports no missing step` fails on "ship-switch-to-dev" being reported missing
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `bkit status resume > a ship stopped after ship-switch-to-dev resumes at Close Workflow (Step 11)` fails on the resume pointing at a step numbered 12
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship.md — dev writes live in commands > no fence runs branches sync-dev; the close and the flush bring local dev level` fails on `bkit-ship.md` still running `branches sync-dev`

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Update `docs/testing.md`, rebuild `dist/`, refresh mirrors and snapshots, and run the static gates
  - **UPDATE:** `docs/testing.md`: rows for `local-dev.test.ts` and `local-dev-reachability.test.ts`; the `ship-invariants.test.ts` (`:852`, `:864`), `workflows.test.ts` (`:970`), `branches.test.ts` (`:973`), `runs.test.ts` (`:978`) and `workflow-shape.test.ts` (`:989`) text, per `Documentation Updates`
  - **UPDATE:** `.bkit/workflows.md`: mirror refreshed by `pnpm instructions:sync`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade` once, which also refreshes the host workflow copies
  - **UPDATE:** `.agents/skills/bkit-ship/SKILL.md`: refreshed by the same `upgrade` (it names `ship-switch-to-dev` today)
  - **UPDATE:** `.agents/plugins/bkit/skills/bkit-ship/SKILL.md`: refreshed by the same `upgrade`
  - **DEPENDS ON:** 10
  - **DONE WHEN:** `pnpm build` has rebuilt `dist/` and `pnpm bkit:check:dist` passes; `pnpm bkit:gate:static` passes; `pnpm instructions:sync` exits 0; `pnpm vitest run .bkit/core/engine/render` passes with no snapshot update; `pnpm bkit check` reports no mirror drift; `grep -rln 'ship-switch-to-dev' .agents/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md` finds nothing; `docs/testing.md` names both new test files
  - **TEST FIRST:** n/a — docs, a regenerated build, regenerated mirrors and snapshots; no behaviour change of its own

<!-- bkit:task 11 end -->

<!-- bkit:group 4 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, and the full suite passes.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** refusals and the internal-error stack are logged through the caller's prefix as `docs/observability.md` § Local dev sync lines describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (the deepest declared gate that runs without a deployed boundary) and `pnpm bkit check` pass.
- [ ] **Test Synchronization:** No E2E tier exists in bkit. Existing tests updated alongside: the `branches sync-dev` (`:3931-4004`), `branches land`, replay log (`:2065`), `unpushedDevCause` (`:4280`) and exact-shape push assertions (`:1789`, `:1952`) in `branches.test.ts`, the `inheritedDevRefusal` assertion (`:796`) in `worktrees.integration.test.ts`, the edited-file case (`:147`, `:156`) in `close-squash.integration.test.ts`, the `repo()` / `closable()` offline runtime isolation and `close --final-return` assertions (`:4875`, `:4897`, `:4916`) in `workflows.test.ts`, `workflow-shape.test.ts` (`ship` step list at `:1777-1779`, `sync-dev` case at `:1806`, `Step 12` patterns at `:1783`, `:1790`, `:1797`, `:1831`), `ship-invariants.test.ts` (11 step keys, `dev` writes, `:934-935`, `:1120`), `step-table.test.ts` (`:62-64`, `:120`, `:131`, `:134`, `:158`, `:161`, `:163`), `progress.integration.test.ts` (`:496`, `:522`, `:535-536`), `skip-ci-subject-audit.test.ts:173`, the `status-holes.test.ts` fixtures, and `instructions-coverage.test.ts` through the `.bkit/instructions.md` edits.
- [ ] **Build Configuration:** Test files stay out of `dist/`: `tsconfig.json`'s exclude already drops `*.test.ts`, and `pnpm bkit:check:dist` shows no test file in `dist/`.
- [ ] **Unit, boundary: real temp git repo (`.bkit/core/engine/commands/workflow/local-dev.test.ts`):** the 19 `syncLocalDev` cases; each test builds its own bare `origin` and checkouts under `os.tmpdir()` and removes them after.
- [ ] **Unit (`branches.test.ts`, `worktrees.test.ts`, `workflows.test.ts`, `roadmap.test.ts`, `runs.test.ts`):** the verb-level `localDev` and advice-rewording cases of Tasks 3-7, landing under `useGateRunner`.
- [ ] **Unit, source parse (`.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`):** every verb reached from a push to `dev` declares `localDev`.
- [ ] **Unit, markdown-invariant (`workflow-shape.test.ts`, `ship-invariants.test.ts`), `status-holes.test.ts`, `step-table.test.ts`:** display and ship-step cases of Tasks 9 and 10.
- [ ] **Integration (`.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`, `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`):** a real design / plan close, whose `bkit branches land` runs from the repo's built `dist/cli.js`, against a bare remote reports `localDev` `blocked: edited-files` and exits 0; a close that moves local `dev` under the main checkout runs one frozen install; and `worktrees setup` prints the reworded `inheritedDevRefusal` advice.
- [ ] **Apply local migrations:** Not applicable — no database.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass; `pnpm bkit:check:dist` passes.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** With the main checkout on `dev`, clean, and one commit behind (`git fetch origin && git status -sb` shows `behind 1`), run `pnpm bkit branches sync-dev --json` → `localDev.state` is `fast-forwarded`, and `git rev-parse dev origin/dev` prints the same SHA twice.
- [ ] **Step 2:** Make one local commit on `dev` and run `pnpm bkit branches sync-dev --json` → `localDev.state` is `ahead` (or `divergent` if `origin/dev` moved), the line names `git log --oneline origin/dev..dev`, and `git rev-parse dev` is unchanged.
- [ ] **Step 3:** Ship a small feature with `/bkit-ship` → the step list has no Update Local Dev step; the final message ends its summary with `Local dev: synced to origin/dev (…)`, and `git rev-parse dev` equals `git rev-parse origin/dev` after the run.
- [ ] **Step 4:** Run `/bkit-plan` on another feature while `dev` is checked out in a linked worktree → the final message shows `Local dev: not moved — … dev is checked out in <path>…`, and the close reported success.
