# Sentence Check Before the Last Fix Round

Seven read-only helpers compared every sentence this build added or changed with the code, at commit `1647fb3c4`. Each section is one helper's report. Nothing is corrected yet.

## Helper A

### Report A: `.bkit/core/.bkit/workflows.md`, changed lines up to 800

`W` = `.bkit/core/.bkit/workflows.md`; code paths are under `.bkit/core/engine/commands/workflow/`. Kind is `text` everywhere.

#### Untrue or misleadingly incomplete, in changed lines

1. **Where:** W:117
   - **False part:** "Step 1's rebase onto `origin/dev` rewrites SHAs"
   - **Proof:** `worktrees.ts` setup rebases only when `mode === "resumed" && workflow !== "ship"`, and its `workflow === "debug"` arm logs "no rebase". The target is `worktreeBase` (516-533): local `dev` for build while it is ahead of `origin/dev`.
   - **Since:** before (only the step number changed)
   - **Fix:** "Step 1 rebases a resumed design, plan or build worktree onto its base, which rewrites SHAs, so a plain push is non-fast-forward."
2. **Where:** W:117
   - **False part:** "This mirrors `rules.md` § Force push."
   - **Proof:** `.agents/rules.md:113` and `.bkit/core/.agents/rules.md:113` say the opposite: never force-push any branch, `--force-with-lease` included. `branches.ts` `pushBranch` passes `--force-with-lease` on every non-shared branch. The line also omits `--mode=plain` (ship), which never forces a feature branch (`pushPlain`).
   - **Since:** before
   - **Fix:** "`--mode=plain` (ship) never forces. Only this command may push with a lease: agents never force-push (`rules.md` § Force push)."
3. **Where:** W:162
   - **False part:** "a `FID` the prompt names (slug, ...)", and the missing question before the mint
   - **Proof:** `fids.ts:430-451` `namedFid` takes a bare slug only when a `logs/{slug}/` folder exists. `fids.ts:756-767`: a prompt with only a bare number returns `bare-number`, which `workflows.ts` turns into `route: ask`, not a mint.
   - **Since:** before
   - **Fix:** "a `FID` the prompt names (a slug that already has a log folder, `feat/{FID}`, or a `docs/plans/` path), ... (several → exit 4), a mint (a prompt with only a bare number asks for the issue instead), a free `-b`, ..."
4. **Where:** W:175
   - **False part:** "mint mode (`RUNTIME_WORKTREES=true`): `.worktrees/{FID}`, adopt mode (`RUNTIME_WORKTREES=false`): `$REPO_ROOT`"
   - **Proof:** `worktrees.ts` setup: `mint = worktrees && session !== target && !adoptDetached`; an adopted run on the target branch uses `sessionCheckout(ctx.cwd)`, which can be a linked worktree the host made, also with `RUNTIME_WORKTREES=true`. Minting uses `resolveFeatureWorktree`, so a registered worktree elsewhere that holds the branch wins.
   - **Since:** before
   - **Fix:** "normally `.worktrees/{FID}` in mint mode and `$REPO_ROOT` in adopt mode; a linked worktree that already holds the branch is used where it is"
   - **Also:** W:158 "with `WORKTREE_PATH=$REPO_ROOT`"
5. **Where:** W:218
   - **False part:** "`{phase}-prepare-input` step committed on `feat/{FID}`"
   - **Proof:** ship has no such step: `bkit-ship.md` Step 2 sub-step 6 runs `steps finish --step=ship-verify-pr --commit=none`. Debug commits on the adopted branch (`bkit-debug.md:60`), which can be `dev`.
   - **Since:** this build
   - **Fix:** "design / plan / build / debug: `{phase}-prepare-input` step committed on the run's branch; ship: `ship-verify-pr` step, no commit"
6. **Where:** W:228
   - **False part:** "on the originating branch (often `dev`)"
   - **Proof:** `workflows.ts` calls `commitDirtyCoreLedgers({ root, ... })` with `root = repoRoot(ctx.cwd)`, the main checkout. A start from a linked worktree commits on the main checkout's branch, not on the branch it came from.
   - **Since:** before (the engine now does it: this build)
   - **Fix:** "in the main checkout, on the branch checked out there (often `dev`)"
7. **Where:** W:230
   - **False part:** "Work happens in `.worktrees/{FID}` on `feat/{FID}`, which Step 1 cuts from, or rebases onto, its base" under "in every phase"
   - **Proof:** setup's rebase block excludes ship and debug (entry 1); `addWorktree(..., workflow !== "debug", ...)` never creates a branch for debug; an adopted branch is not rebased in any workflow. Ship and debug may work on a branch with another name (`shipBranch`, `named`).
   - **Since:** before
   - **Fix:** "Work normally happens in `.worktrees/{FID}` on `feat/{FID}`. For design, plan and build, Step 1 cuts a new branch from its base and rebases a resumed worktree onto it. Ship and debug take the existing branch with no rebase:"
8. **Where:** W:233 (unchanged line, same subject)
   - **False part:** "`build` / `ship`: the base is local `dev` ... The run narrates the unpushed count, so publish `dev` before the feature PR."
   - **Proof:** ship never rebases in Step 1, and `assertShipEligible` (`worktrees.ts:595-608`, called in setup) refuses a ship branch that carries unpushed `dev` commits; `workflows start` returns that as exit 3. Ship Step 4 merges `origin/dev`.
   - **Since:** before
   - **Fix:** "`build`: the base is local `dev` ..." plus a new bullet "`ship`: Step 1 takes the existing branch with no rebase and refuses one that carries unpushed `dev` work (exit 3). Steps 2-4 merge remote changes in."
   - **Also:** W:236 "a `build` / `ship` branch has them published before its PR" → "a `build` branch can carry them, and ship refuses it until they are published"
9. **Where:** W:248 (`ask` row)
   - **False part:** "No status row exists yet."
   - **Proof:** the call asks before it locks and opens the run, so it has written none, but a feature with earlier runs already has rows (`recoverBranchFid` and `namedFid` read a logged feature before the later branch question).
   - **Since:** this build
   - **Fix:** "The call has written no status row."
10. **Where:** W:249 (`stop` row)
    - **False part:** the list of causes is incomplete
    - **Proof:** `workflows.ts`, after the worktree setup: when `readHolder(lockFile)?.token !== token` the call returns `stop("the workflow lock for {fid} is no longer this run's ...")`. W:520 does name this stop.
    - **Since:** this build
    - **Fix:** add "the lock was taken over or removed during the setup"
11. **Where:** W:252
    - **False part:** "the tracker MCP writes the facts (`blocked-by` into ...)"
    - **Proof:** the MCP only reads; the agent writes the files (`bkit-build.md` Step 1 sub-step 2). `issue-fetch` needs three files, which `fetchIssueForSession` (`issues.ts:833`) requires together; the sentence names none of them.
    - **Since:** this build
    - **Fix:** "`issue-fetch` or `blocked-by` → read them through the tracker MCP and write them into `{SESSION_DIR}`: `issue-description.md`, `issue-comments.json` and `issue-facts.json`, or `issue-blockers.json`."
12. **Where:** W:255
    - **False part:** "moved past the setup steps to Step 3 for a new run"
    - **Proof:** the end of `startFromPrompt` replaces any `resume.number <= 2` with Step 3, whether or not the run is new. A resumed run that stopped in Step 1 or 2 gets Step 3 too.
    - **Since:** this build
    - **Fix:** "`resume` is the `status resume` fold of the opened run; where that names Step 1 or 2 (a new run, or one that stopped there), it names Step 3."
13. **Where:** W:277
    - **False part:** "after Step 2 the run continues there", listed for all five
    - **Proof:** `bkit-ship.md:48`: for `resume.number` 3 through 10, ship returns to Step 3 instead.
    - **Since:** before (ship's exception was missing there as well)
    - **Fix:** "after Step 2 the run continues there (ship: a number from 3 to 10 goes back to Step 3)"
14. **Where:** W:300
    - **False part:** "an error exit (...) prints no `route`"
    - **Proof:** the subject is `workflows start`, whose `run` sets `run.out.route = null` on every non-zero code and emits the object; its help says "null on a non-zero exit". Only `locks acquire` prints no route.
    - **Since:** this build
    - **Fix:** "an error exit (...) prints `route` null"
15. **Where:** W:300
    - **False part:** "any other holder (`DONE` / `FAILED`, idle `IN_PROGRESS`, no run in the log) is reclaimed as soon as it is idle"
    - **Proof:** `locks.ts` `liveReason` / `tryAcquireWorkflowLock`: a finished or missing run is reclaimed at once, with no idle check. W:523 says it correctly ("at once").
    - **Since:** before
    - **Fix:** "is reclaimed at once"
16. **Where:** W:300, and W:521
    - **False part:** "Released in Close Workflow (`bkit locks release --token=`)"
    - **Proof:** only build and debug do that (`bkit-build.md:1408`, `bkit-debug.md:782, 884`). Design and plan release in `bkit branches land --token=` (`branches.ts:3755`), ship in `bkit workflows close --flush --token=` (`workflows.ts:4117`).
    - **Since:** before
    - **Fix:** "Released in Close Workflow (design / plan: `bkit branches land --token=`; build / debug: `bkit locks release --token=`; ship: `bkit workflows close --flush --token=`)"
17. **Where:** W:370, and W:688 ("unless the latest run is this workflow `IN_PROGRESS`")
    - **False part:** "appends only when the latest run is not this workflow `IN_PROGRESS`"
    - **Proof:** `openRun` uses `lastRun(fold(...), workflow)`, the latest run OF THIS WORKFLOW (`ledgers/status.ts:1105`), as does `runNumber` (1171). `fold` leaves a build run `IN_PROGRESS` when a debug run starts after it, so a later build start appends no row although the latest run is debug's.
    - **Since:** before
    - **Fix:** W:370 "appends only when this workflow's latest run is not `IN_PROGRESS`"; W:688 "plus 1 unless this workflow's latest run is `IN_PROGRESS`"
18. **Where:** W:492, and W:498 ("`counters run` (`DEBUG_ATTEMPT`)")
    - **False part:** "`counters run`" as the command that gives `{RUN}` at Step 1
    - **Proof:** no workflow file calls `counters run` (`git grep` over `.bkit/core/workflows` finds none). `{RUN}` is `run` and `DEBUG_ATTEMPT` is `debugAttempt`, both printed by `workflows start`.
    - **Since:** this build for `{RUN}`; before for `DEBUG_ATTEMPT`
    - **Fix:** W:492 "`workflows start` (`run`; debug `debugAttempt`); by hand `counters run`; debug Step 2 records it with ..."; W:498 "`workflows start`'s `debugAttempt`"
19. **Where:** W:749
    - **False part:** "generate subagents have no `Bash`, so they can't compute a SHA"
    - **Proof:** both `.bkit/core/prompts/bkit-design-generate.md` and `bkit-plan-generate.md` list `Bash` under `tools:`.
    - **Since:** before
    - **Fix:** "the orchestrator owns the block, never a generate subagent."
20. **Where:** W:749
    - **False part:** "reads it back at Close Workflow (`bkit runtime assert`), and stamps the canonical with `bkit branches anchor-stamp` (idempotent; plan adds `--design=`)"
    - **Proof:** no workflow calls either command there. Close runs `bkit workflows promote` (`bkit-design.md` Step 12), and `promoteVerb` (`workflows.ts:4151-4188`) reads the `runtime-resolved` row, stamps the final version and copies it to the canonical; for plan it finds the design itself.
    - **Since:** before
    - **Fix:** "At Close Workflow `bkit workflows promote` reads it back and stamps the final version, which it copies to the canonical (plan: with the design's commit)."

#### Other sentences on the same subject (unchanged lines)

21. **Where:** W:137
    - **False part:** "design Step 3 holds it as `{RUNTIME_HEADLESS}`"
    - **Proof:** Step 1 of all five workflows now holds `runtimeHeadless` as `RUNTIME_HEADLESS` from `workflows start` (`bkit-design.md:148`, `bkit-plan.md:148`, `bkit-build.md:456`, `bkit-debug.md:259`, `bkit-ship.md:168`).
    - **Since:** this build made it incomplete
    - **Fix:** "every phase holds it at Step 1 as `{RUNTIME_HEADLESS}`"
22. **Where:** W:158
    - **False part:** "`RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on ... and refuses outright if that branch is `dev`", with debug as the only exception
    - **Proof:** `worktrees.ts` setup: an adopted ship runs `git switch` to its target branch, so it also starts from `dev`.
    - **Since:** before
    - **Fix:** add "`/bkit-ship` switches the checkout to the branch it ships."
23. **Where:** W:160
    - **False part:** "`bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` ... read them back"
    - **Proof:** in a run, `workflows start` writes and reads back `runtime-resolved` itself (`writeRuntimeRow`, `assertRuntime`); no workflow calls `runtime row`.
    - **Since:** this build made it incomplete
    - **Fix:** "`bkit workflows start` (or `bkit runtime row` alone) and `bkit prs transport-row` write them"

#### Unsure

- W:186 "never change a label on close. GitHub: no-op" conflicts with W:221 and with the closes that run `issues labels --write --next=...` (`bkit-design.md` Step 12, `bkit-debug.md` Step 11). Outside the subject of the changed lines, so I did not trace it further.
- W:232 "A resumed or adopted branch ... is refused": the check also covers a new worktree made for an existing branch. True as written, only narrower.

#### Coverage

- Read: all 37 non-empty `+` lines up to line 800 (of 66 in the diff), each as a whole line. Lines 875 and later belong to the other helper.
- W:234 taken as true, as told. No other line of the changed part was found false.
- By reading only; the one command run on the engine was `workflows start --help`. No tool call was refused.
- Not checked: the same sentences in files outside `workflows.md`.

## Helper B

### Report B: `.bkit/core/.bkit/workflows.md`, line 801 to the end

All "Where" lines are in `.bkit/core/.bkit/workflows.md`. Code files without a folder are in `.bkit/core/engine/commands/workflow/`. Workflow files are in `.bkit/core/workflows/`.

#### A. Findings on the changed lines and their paragraphs

##### 1. Debug starts no rebase (the known gap)
- **Where:** 898
- **False part:** "`/bkit-build`, `/bkit-debug`, `/bkit-design`, `/bkit-plan` Step 1 rebase a resumed feature worktree" and "for build / debug `origin/dev` or local `dev`"
- **Proof:** `worktrees.ts:2631-2632` logs "debug resume: preserving branch history for CI evidence; no rebase"; the rebase block runs only when `workflow !== "debug"`. A rebase already in progress is the exception: that check comes first, for debug too, and sets `conflict: true`, which `workflows.ts` `startFromPrompt` answers with `finishRebase`. Line 1448 is already right.
- **Since:** before
- **Fix:** "`/bkit-design`, `/bkit-plan` and `/bkit-build` Step 1 (`bkit workflows start`) rebase a resumed feature worktree onto its base: `origin/dev` for design / plan, and for build `origin/dev` or local `dev` when it is ahead. `/bkit-debug` starts no rebase, because it keeps the branch history as CI evidence; it only finishes a rebase that an earlier run left in progress. `/bkit-ship` never rebases its branch: Step 4 merges `origin/dev` into it locally (`bkit branches sync --merge`) and pushes plain. Recovery has three tiers:"
- **Kind:** text

##### 2. A refused rebase in Step 1 gets no handover
- **Where:** 905 (Tier 3, Mechanism of recovery), 917, 919, and 882
- **False part:** 905 "→ Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`)"; 917 "so they get the sentinel and a handover only"; 919 "a rebase sentinel → conditional handover via `@bkit-debug-abort-handover` ... It is never a silent stop"; 882 "because the failure came before the run had a tree and no row was written"
- **Proof:** a refused rebase throws `EXIT_START_SETUP` in `startFromPrompt`; the `start` verb's catch calls `releaseStartLock`, which sets `lockToken` to null (`workflows.ts:605-609`). `logDir` and `worktreePath` are put in the output only after a good setup, so they print null. The Failure Path then runs without a token, and `failVerb` reports `handoverNeeded` only when `token !== undefined`. Result: no handover, no `workflow-failed` row, no kept record; the sentinel stays in the worktree until the next setup removes it. What is left is the failure comment and the `bkit:failed` label. Line 894 also says design and plan never run a handover agent. Ship still holds its lock in Steps 2-4, so its sentinel does lead to a handover.
- **Since:** this build (at the base, the workflow ran `branches rebase` with the lock held, so `fail` saw the sentinel)
- **Fix:**
  - 905: "`bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed`. In Step 1, `workflows start` does the same, releases the lock and exits 3 → Failure Path without a token: failure comment and `bkit:failed`, no handover. In ship, which still holds its lock, the sentinel → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`)"
  - 917: "`/bkit-build` works on an isolated feature branch, where conflicts are rarer and point to deeper problems, so a refused rebase stops its Step 1 with exit 3 and the refused path as the reason. `/bkit-debug` starts no rebase."
  - 919: "**Failure Path routing:** a rebase sentinel in a run that holds its lock (ship) → conditional handover via `@bkit-debug-abort-handover` (the same as max-retry) → handover doc, `bkit:failed` label, `In Review`. A rebase refused in Step 1 → failure comment and `bkit:failed` label, no handover. It is never a silent stop."
  - 882: "skipped only when `{WORKTREE_PATH}` is not set, because the run failed before `workflows start` had a worktree ready and opened the run"
- **Kind:** text. The plan decided that the lock is released on a refusal (`docs/plans/202612/1004-workflows-one-start-plan.md` lines 108 and 139). It does not name the lost handover. If the manager wants the handover back, that is a `choice` and a code change.

##### 3. `workflows fail` aborts a rebase only with a token
- **Where:** 915
- **False part:** "the Failure Path's `bkit workflows fail` aborts any rebase or merge still in progress"
- **Proof:** `abortRebase` is called only from `failState`, which `failVerb` skips when `token` or `fid` is missing.
- **Since:** before (it matters more now, because a Step 1 refusal has no token)
- **Fix:** "the Failure Path's `bkit workflows fail` aborts any rebase or merge still in progress when it gets the lock token."
- **Kind:** text

##### 4. Four copies in four workflows
- **Where:** 913
- **False part:** "inline, it would be four copies of ~150 lines across four workflows"
- **Proof:** no workflow file calls the rebase any more; `workflows start` calls `finishRebase` (`branches.ts:937`) in process, in one place.
- **Since:** this build
- **Fix:** "**Why Tier 2 is a command, not inline bash:** `workflows start` and `bkit branches rebase` share one function, so no workflow carries the ~150 lines. It is not a subagent, because it is mechanical, deterministic git plumbing with no judgement."
- **Kind:** text

##### 5. Labels and output of `workflows fail`
- **Where:** 875
- **False part:** "It always prints `labels` (... otherwise clearing queue labels ...)"
- **Proof:** in `failedSet`, `if (!debug && token === undefined) return labels;` keeps the waiting `next:*` without a token; lines 1527 and 1551 say so. "Always" is also wrong: in a managed run with a token the call can print only the hand-off and exit 8, or stop with exit 17, before any state, label or comment (`failVerb`, hand-off gate). `labels` is null when the current labels cannot be read (line 1517).
- **Since:** before
- **Fix:** "Unless a managed run hands off first (exit 8, or 17 for a missing escalate setting; nothing is recorded), it prints `labels` (the current phase plus `bkit:failed`; `next:debug` in place of other `next:*` only when `--next-step` targets `/bkit-debug`; otherwise a call with a token clears `next:*` and a call without one keeps it; a ship whose `--pr` already MERGED also moves to `bkit:merged`; null when the labels cannot be read), `trackerState`, `handoverNeeded` (only with a token: `--max-exceeded`, a sentinel existed, or a debug run in `SOAK`), and the `### Workflow Failure` `comment`."
- **Kind:** text

##### 6. A held lock is not "exit 8" in Step 1
- **Where:** 861 (Lock idle threshold)
- **False part:** "→ refused (exit 8), the run stops without the Failure Path"
- **Proof:** `startFromPrompt`: `if ("heldBy" in lock)` → `return stop(heldMessage(...))`, which returns `EXIT.OK`. Exit 8 is now only the standalone `locks acquire` (`locks.ts`, `EXIT_LOCK_BUSY`).
- **Since:** this build
- **Fix:** "holder `IN_PROGRESS` with last-step age <30min → `workflows start` returns `route` = `stop` (exit 0; `locks acquire` alone exits 8), the run stops without the Failure Path; any other holder reclaimed at once"
- **Kind:** text

##### 7. Which branch `PUSH_MODE` looks at, and the step numbers of the marker
- **Where:** 957, the two table rows 962 and 963, and 967
- **False part:** 957 "`PR` when the branch has an open PR, else `LOCAL`"; 962 "(Step 6 `fix`, Step 7 `soak`, Step 9 `summary`, Step 10 `close-workflow`, Step 10 `create-pr`)" and the `VERBOSE_SUFFIX=""; [ "$PUSH_MODE" ...` shell; 963 "Step 8 (Push Remediation) runs `gh pr edit --title`" and "Step 10 (Close Workflow) sub-step 1 strips it via `sed` + `gh pr edit`"; 967 "`bkit prs probe --head="{BRANCH}" --base=dev`" and "`PUSH_MODE` only hints where the marker goes"
- **Proof:** `startFromPrompt` probes `{ head: branch }`, where `branch` is the session's current branch before the setup, not the adopted `feat/{FID}` or a named branch; on `dev` / `main` it does not probe and prints `LOCAL`. `bkit-debug.md` numbers are 7 fix, 8 soak, 9 push, 10 summary, 11 close and create-pr. The suffix comes from `--verbose-ci-local` (`steps.ts:2901-2905`, `workflows.ts:3685`) and, for create-pr, from the literal message (`bkit-debug.md:824`). The title is set in Step 9 and cleared in Step 11 sub-step 2 by `bkit prs verbose-ci` (`bkit-debug.md:673`, `:767`). Step 11 sub-step 1 probes any base (`bkit-debug.md:732`) and sets `PUSH_MODE` again.
- **Since:** before (the first sentence is reworded by this build)
- **Fix:**
  - 957: "`PUSH_MODE` decides where the marker goes. Step 1's `workflows start` sets it from the session's branch (`PR` when that branch has an open PR, else `LOCAL`; `dev` / `main` are always `LOCAL`), and Step 11 sets it again from a live probe of `{BRANCH}`:"
  - 962: "` bkit [verbose ci]` is added by `--verbose-ci-local` when the run's recorded push mode is `LOCAL` (Step 7 `fix`, Step 8 `soak`, Step 10 `summary`, Step 11 `close-workflow`), and is part of the Step 11 `create-pr` message."
  - 963: "Step 9 (Push Remediation) runs `bkit prs verbose-ci --state=on` ... before the push. Step 11 (Close Workflow) sub-step 2 strips it with `bkit prs verbose-ci --state=off` ..."
  - 967: drop `--base=dev` from the probe.
- **Kind:** text

##### 8. The setup is not identical apart from the branch
- **Where:** 1442
- **False part:** "`--detect [--branch=]`" as the whole call, and "identical across 5 phases except branch choice"
- **Proof:** `startFromPrompt` also passes `issue` for ship. `worktrees.ts`: design, plan and build rebase a resumed worktree, debug and ship do not; the base differs (`worktreeBase`, `:516`); design and plan refuse inherited `dev` commits; only debug works in place on `dev`; only ship switches the checkout. Line 1448 contradicts it.
- **Since:** before
- **Fix:** "**Worktree setup** (inside Step 1's `workflows start`) = `bkit worktrees setup --workflow= --fid= --month= --detect [--branch=] [--issue=]` (... ; `--branch` is ship or debug only, `--issue` ship only). The five phases share it and differ in the branch, the base and the resume rebase (table below)."
- **Kind:** text

##### 9. No push-remediation commit
- **Where:** 1602
- **False part:** "push-remediation attempt N / max" as a `chore` commit, and "All per-step workflow commits"
- **Proof:** debug Step 9 finishes with `--commit=none` (`bkit-debug.md:669`). Debug Steps 7 and 8 commit as `fix({FID}): ...` (`:623`, `:650`).
- **Since:** before
- **Fix:** "Per-step workflow commits (prepare-input, summary, close-workflow, etc.; debug's fix and soak commits are `fix`) + pre-worktree carry-over"
- **Kind:** text

##### 10. Tags of the per-step commits
- **Where:** 1621
- **False part:** "none" for `prepare-input` and `create-pr`; the slugs "ship `merge-pr attempt N`, ship `prune-skills`, ship `update-docs-summary`"; "never visible to CI on `dev`"
- **Proof:** build's message is `chore({FID}): prepare-input bkit [skip ci]` (`bkit-build.md:522`); only design, plan and debug have none. The only `create-pr` commit is debug's, with `bkit [verbose ci]` (`bkit-debug.md:824`, own row below). Ship Steps 6, 7 and 10 make no such commit: its steps finish with `--commit=none` (for example `bkit-ship.md:568`), and a search for the three subjects finds no message. Debug in place on `dev` pushes its commits to `dev` (`bkit-debug.md:794`), and its summary carries `bkit [verbose ci]` in LOCAL mode (`:704`).
- **Since:** before for ship, `create-pr` and `dev`; for build's `prepare-input` also before (`worktree-setup bkit [skip ci]`), renamed by this build
- **Fix:** "`chore({FID}): {step-slug}` for per-step in-worktree commits (e.g. design / plan / debug `prepare-input`, `branch-sync`, `install-skills`, `plan-tests group N attempt M`, `plan-execute group N attempt M`, `plan-verify group N attempt M`, `failure-diagnose attempt N`, `build-challenge attempt N`, build / debug `summary`); ship makes none" with tags "none, except build's `prepare-input` (`bkit [skip ci]`) and debug's LOCAL-mode `summary` (`bkit [verbose ci]`)"
- **Kind:** text

##### 11. Build pushes nothing at prepare-input
- **Where:** 1711, and the same subject in 1723
- **False part:** 1711 "bkit pushes `[skip ci]` along the way (build `prepare-input`)"; 1723 "All intermediate workflow commits keep `bkit [skip ci]`. Only the trailing `close-workflow` (debug LOCAL: `create-pr`) is unmarked."
- **Proof:** build Step 2 only commits. Its first push is Step 15 sub-step 4 (`bkit-build.md:1287`), with the unmarked `chore({FID}): summary` on top (`:1272`). `[skip ci]` heads that are pushed on purpose: the record of a failed or paused run (`workflows handover --push`) and ship Step 8 (`bkit-ship.md:586-591`). Most intermediate commits carry no marker (finding 10).
- **Since:** before
- **Fix:**
  - 1711: "Rationale: the invariant depends on context, because bkit pushes `[skip ci]` heads on purpose: a failed or paused run's record, ship Step 8's bookkeeping, and the status bookkeeping on `dev`. ..."
  - 1723: "Most intermediate workflow commits carry no marker. The trailing `close-workflow` (debug LOCAL: `create-pr`) must be free of `bkit [skip ci]`. It is the last commit before the final push, and every close pushes it explicitly."
- **Kind:** text

##### 12. Exit code of the format check, and `source`
- **Where:** 1779 (same section as the changed 1771)
- **False part:** "The format check then runs on the result (exit 1)" and "`source` says which link won", read as `workflows start`, which the section now names as the call
- **Proof:** `startFromPrompt`: `found.kind === "invalid"` throws `EXIT_START_SETUP` (3). `startOutput` has no `source` key, and `delete out.source` drops the only one. Exit 1 and `source` belong to `bkit fids resolve`.
- **Since:** this build
- **Fix:** "The format check then runs on the result (`workflows start` exits 3, `fids resolve` exits 1): with `--issue` the FID must embed that issue, else any slug passes. `fids resolve` prints `source`, the link that won."
- **Kind:** text

##### 13. The two Action-needed questions
- **Where:** 1781 and 1787
- **False part:** 1787 "A non-slug suffix (`feat/Fix_CI`) with no `FID` named in the prompt → `route` = `ask`"; both: "the run waits for "continue""
- **Proof:** the branch check sits in the `else` of `if (tracker === "none")`, so with no tracker wired nothing is asked and a FID is minted. In both cases `ask()` returns `stop` when `classifyAt` is `GITHUB_ACTION`.
- **Since:** this build
- **Fix:** 1787: "On a wired tracker, a non-slug suffix (`feat/Fix_CI`) with no issue and no `FID` named in the prompt → `route` = `ask` ... and the run waits for "continue" (`GITHUB_ACTION`: `route` = `stop`); never the Failure Path. With no tracker, a `FID` is minted." 1781: add the same "(`GITHUB_ACTION`: `route` = `stop`)".
- **Kind:** text

##### 14. Not the only way to continue an issue-less run
- **Where:** 1801
- **False part:** "Naming the issue-less `FID` in the next prompt is the only way to continue an earlier run"
- **Proof:** `fids.ts` `resolveWorkflowFid`: on `feat/{FID}` with no issue, the branch's `FID` is taken (`if (issue === "" || onBranch.startsWith(prefix))`). `freeFid` (`:149`) also returns a minted name whose last run of that workflow is `IN_PROGRESS`, so the same prompt again continues it.
- **Since:** before
- **Fix:** "To continue an earlier issue-less run, name its `FID` in the next prompt or start from its `feat/{FID}` branch (logs and attempt counter continue, as under `none`); the same prompt again also continues a run that is still `IN_PROGRESS`."
- **Kind:** text

##### 15. Where the carry-over commit ends up
- **Where:** 1952 (under the changed heading 1944-1946)
- **False part:** "Carries workflow log + ledger rows into the new worktree branch." and "Every site passes `--root` = the main checkout explicitly"
- **Proof:** the commit goes to the main checkout's current branch (`commitDirtyCoreLedgers`, `ledgers.ts:1765`, `root` from `repoRoot`). Design and plan cut their branch from `origin/dev` (`worktrees.ts:516-533`), so their worktree does not hold it. Build's worktree holds it only when the main checkout is on `dev` and local `dev` is a fast-forward of `origin/dev` (`devBase`). There is one site left, `workflows start`.
- **Since:** first part before; second part this build
- **Fix:** "Keeps workflow log + ledger rows on the main checkout's branch, normally local `dev`. A build cut from a local `dev` that is ahead of `origin/dev` carries them into its worktree branch; design and plan are cut from `origin/dev` and do not. ... `workflows start` always commits in the main checkout, so the commit never runs wherever the shell happens to be (a subfolder or another checkout)."
- **Kind:** text

##### 16. Ledger sweep roots (line 2024)
- **Where:** 2024, and 2023 for ship
- **False part:** "`$WT` at close, `$BOOK_ROOT` in ship Step 1 / **Failure Path**" and "Ship's worktree→`BOOK_ROOT` reconciliation (`bkit ledgers union`)"
- **Proof:** ship Step 1 commits no ledger: `startFromPrompt` skips `commitDirtyCoreLedgers` for ship, and its only `ledgers commit` is Step 8 (`bkit-ship.md:586`). Ship's close and failure flush commit in a throwaway `origin/dev` checkout (`root: dir`, `workflows.ts:2177` and `:4032`), and so does the design / plan landing (`branches.ts:3305`). `BOOK_ROOT` is the worktree itself (`bkit-ship.md:51`; `bookRoot: worktree` in `startFromPrompt`), so nothing is reconciled into it. `carryBook` → `unionLedgers` (`workflows.ts:1906-1908`) carries the rows from `BOOK_ROOT` into that throwaway checkout; no workflow calls `bkit ledgers union`.
- **Since:** before
- **Fix:** "Sweep root: `$REPO_ROOT` for the pre-worktree commit in `workflows start`, `$BOOK_ROOT` (= the worktree) for ship Step 8, and a throwaway `origin/dev` checkout for the design / plan landing, ship's close and ship's **Failure Path** flush." and "Ship's close and flush carry the same swept set from `BOOK_ROOT` into that checkout row-wise (`unionLedgers`, as `bkit ledgers union` does; append-only NDJSON, never copy over; never `.bkit/issues.jsonl`)."
- **Kind:** text

#### B. Same subject, other lines

##### 17. Ship Step 4's push carries no skip token
- **Where:** 1651
- **False part:** "(Path B's Step 4 push of the local `origin/dev` merge) carries `[skip ci]`, so no `pull_request` run fires and the probe dispatches one"
- **Proof:** `bkit-ship.md` Step 4 sub-step 1: "No commit carries a skip token, so sub-step 3 starts CI at the merged head"; lines 925 and the ship Step 4 row of the tag table say the same.
- **Since:** before
- **Fix:** "The head move it follows (Path B's Step 4 push of the local `origin/dev` merge) carries no skip token, so a `pull_request` run normally fires and the probe finds and reuses it; the probe dispatches one only when none shows up; ..."
- **Kind:** text

#### Checked and right

Tier 2 row 904 (conflict classes, messages, kept copies, the in-process resolve, the repeat of the setup, exit 3, the `engine-action` row), 1136, 1527, 1551, 1560, 1569, 1579, 1580, 1620, 1771, 1793, 1795, 1929, 2039 and 2040.

#### Unsure

- **1015:** "`false` there prints the advisory `bkit-build-publish-remote`": the advisory comes from the preflight check (`.bkit/core/engine/checks/before/repo.ts:154`), not from `workflows start`. The sentence does not say who prints it. Safer: "so `bkit check` reports `false` there as the advisory `bkit-build-publish-remote`, and it resolves `true`".
- **1137:** "`owner-answer` with `by: manager` once the status log starts": the five Step 1 texts write no status row for this question, and I found no code that records the answer later. It may be meant as a rule for the manager.

#### Coverage

- `+` lines read: 30 (one is blank), lines 875 to 2040, all of them read. Of the unchanged lines I checked only those on the same subjects, not the whole file.
- Not run: no tests and no live `workflows start`; every proof is from reading code. Two long parts got a sample, not a claim-by-claim proof: the ship `branches sync` half of row 905 (an unchanged line), and in 1929 the "install and upgrade write the defaults" and "prompts name no cap value" claims.

## Helper C

### Report C: small.diff

Paths: `R/` = `.bkit/core/.bkit/`, `W/` = `.bkit/core/engine/commands/workflow/`. Every `R/x.md` has a rendered copy `.bkit/x.md` with the same sentence; the normal sync has to refresh it.

#### Findings in lines this build added or changed

##### C1. The plan branch is never cut from local `dev`
- **Where:** `R/README.md:26`. Same error: `R/workflows.md:1477` (table row that names `/bkit-design`, `/bkit-plan`, `/bkit-build` together).
- **False part:** "or from local `dev` when that branch holds unpushed commits on top"
- **Proof:** `W/worktrees.ts:506-533`: `DOCS_ONLY_WORKFLOWS = ["design", "plan"]`, and `worktreeBase` returns `origin/dev` for them even when local `dev` is ahead. `addWorktree` (`:670`) cuts from it. Only the other workflows use `devBase` (`:517`).
- **Since:** before
- **Fix (README):** "The call cuts the branch from `origin/dev`; `/bkit-build` cuts from local `dev` instead when that branch holds unpushed commits on top."
- **Fix (workflows.md:1477):** "else cut off `origin/dev` (build: local `dev` when it is ahead)"
- **Kind:** text

##### C2. The example's feature id is not what bkit mints
- **Where:** `R/README.md:26` (twice) and `:31`: `issue-123-add-feature`
- **False part:** `issue-123-add-feature` for the title "Add feature X" (`:21`)
- **Proof:** `W/fids.ts:210-219`: the slug is the first 3 words of the title. "x" is not in `STOPWORDS` (`:182-195`), so the result is `issue-123-add-feature-x`.
- **Since:** before (`:31` is a new line that repeats it)
- **Fix:** write `issue-123-add-feature-x` in all three places. `:33` and `:34` use `issue-123-…` and stay right.
- **Kind:** text

##### C3. Offline can still show the outdated warning
- **Where:** `R/README.md:221`
- **False part:** "Offline, there is no warning."
- **Proof:** `.bkit/core/engine/shared/bkit-latest.ts`, `bkitVersionStatus`: a cached version younger than 24 h (`timeouts.ts:28`) is used without a lookup, so the warning still shows offline.
- **Since:** before
- **Fix:** "Offline, with no answer cached in the last day, there is no warning."
- **Kind:** text

##### C4. Adopt mode can install
- **Where:** `R/cli.md:37`
- **False part:** "(adopt mode never installs)"
- **Proof:** `W/worktrees.ts:2697-2705`: `done` is also true in `adopted` mode when the checkout is not the main checkout (a linked worktree a host made), and then the copy and the install run. Only adopting the main checkout skips them.
- **Since:** before
- **Fix:** "(adopting the main checkout never installs)"
- **Kind:** text

##### C5. One flag refuses a placeholder with exit 6, not 2
- **Where:** `R/cli.md:37`
- **False part:** "Every command refuses (exit 2) a flag value still carrying a literal `{UPPER}` placeholder"
- **Proof:** `commands/lib.ts:336` uses `spec.placeholderExit ?? EXIT.USAGE`; `W/workflows.ts:4979` sets it to `EXIT_NEXT_STEP_REFUSED` (6, `:1437`) for `workflows fail --next-step`.
- **Since:** before
- **Fix:** "Every command refuses (exit 2; `workflows fail --next-step` exit 6) a flag value …"
- **Kind:** text

##### C6. Values are held from text output, not JSON
- **Where:** `R/cli.md:37`
- **False part:** "is held from the command's JSON by key"
- **Proof:** `start` is called without `--json` in all five workflows (`bkit-plan.md:142`, `bkit-design.md:142`, `bkit-build.md:449`, `bkit-debug.md:252`, `bkit-ship.md:162`), so it prints `key: value` text (`commands/lib.ts` `renderText`). `R/cli.md:22` says the same.
- **Since:** before
- **Fix:** "is held from the command's output by key"
- **Kind:** text

##### C7. A prompt with only a bare number does not run issue-less, and two issues are asked about
- **Where:** `R/trackers.md:134`, row `issue-id-extraction`
- **False part:** "none → `ISSUE_ID=""`, no-issue warning, issue-tied calls skipped" (stated without exception). The row also leaves out the question for several issues.
- **Proof:** `W/workflows.ts:853-859`: when the prompt holds only a bare number (no words, no FID, no usable branch), `start` asks `issue-reference`. `:745-755`: more than one issue → asks `issue-ambiguous`. `:679-681`: in a GitHub Actions run each of these questions, the rename included, becomes `route: stop`.
- **Since:** before for the two missing cases; the GitHub Actions stop matters since this build, which changed "stop" to "asks for a rename".
- **Fix:** "it reads the session prompt. Several issues → asks which one. No match → … ; none → `ISSUE_ID=""`, no-issue warning, issue-tied calls skipped, but a prompt with only a bare number → asks for the issue; non-slug branch suffix with no named `FID` → asks for a rename. In a GitHub Actions run each question stops the run instead. Never creates an issue"
- **Kind:** text

##### C8. No workflow block opens with `cd "{WORKTREE_PATH}" || exit 1` any more
- **Where:** `R/providers.md:176`; same wording in the comment at `.bkit/core/engine/render/hosts.ts:669-671`
- **False part:** "each block that opens with `cd "{WORKTREE_PATH}" || exit 1`"
- **Proof:** a search of `.bkit/core/workflows/*.md` finds 0 such blocks (ship had 1 at the base commit). The blocks already use `cd "{WORKTREE_PATH}" && …`. The rule at `hosts.ts:725-728` therefore matches nothing.
- **Since:** this build
- **Fix:** "The `cd "{WORKTREE_PATH}" && …` prefix goes on the `**Worktrees:**` line, the `Context:` line and the start-workflow `steps done` row."
- **Kind:** text for the sentence. Removing the unused rule in `hosts.ts` is a separate code clean-up: choice. If the rule stays, the sentence is a true description of a rule with no current match.

##### C9. The list of ship steps without a subagent is incomplete
- **Where:** `R/pipeline.md:272`
- **False part:** "Orchestrator-only ship steps: PR verification, merge, skill pruning and close" (reads as the full list)
- **Proof:** `bkit-ship.md` invokes subagents for its normal work only in Step 4 (`:405`), Step 5 (`:469`) and Step 6 (`:512`). Besides the four named, Step 1 Start Workflow (`:153`), Step 3 Base Check (`:358`), Step 8 Commit + Push Bookkeeping (`:581`) and Step 9 Re-validate (`:606`) have none either.
- **Since:** before (the old list was incomplete too)
- **Fix:** "Orchestrator-only ship steps: start, PR verification, base check, skill pruning, bookkeeping push, re-validation, merge and close (which …)."
- **Kind:** text

#### Findings in other lines of the same files

##### C10. Routine steps do not each get a new comment
- **Where:** `R/README.md:32`; same claim in `DETAILS.md:256` ("Every step appends one new comment and never edits older ones")
- **False part:** "posts each completed step as a new tracker comment"
- **Proof:** `W/tracker.ts:1871-1877`: a routine report is added to the session's own progress comment by an edit (`postComment` with `commentId` → `PATCH`, `:617`). A new comment is the fallback, and the rule for attention and terminal reports. `R/trackers.md:45` says this correctly.
- **Since:** before
- **Fix (README):** "The engine adds each completed step to the run's progress comment on the issue."
- **Fix (DETAILS):** "The engine adds each step to its own progress comment; questions and final reports are new comments"
- **Kind:** text

##### C11. Not every step with a `step-done` row ends in `steps finish`
- **Where:** `R/cli.md:41`
- **False part:** "a step that writes a `step-done` row ends in one `bkit steps finish` call", and the list "a gate with no finish (Step 1, closes, Step 3 / 9 of ship)"
- **Proof:** Step 1 of all five workflows writes its row with `steps done` (`bkit-plan.md:177`, `bkit-design.md:175`, `bkit-build.md:485`, `bkit-debug.md:287`, `bkit-ship.md:198`); so do `bkit-build.md:705`, `:1442` and `bkit-debug.md:806`. Debug Step 4 records with `context finalise` (`bkit-debug.md:490`), and its gate runs `steps gate` (`:502`) but is not in the list.
- **Since:** before
- **Fix:** "most steps that write a `step-done` row end in one `bkit steps finish` call (Step 1, build's group start and PR step, and debug's close use `steps done`; debug Step 4 uses `context finalise`): it reads …" and "(Step 1, closes, debug Step 4, Step 3 / 9 of ship)"
- **Kind:** text

##### C12. Exit 80 is not only about `gh`
- **Where:** `R/cli.md:27`
- **False part:** "Do it via MCP (`runtimeGithubCli=false`)"
- **Proof:** `W/workflows.ts:687-692`: `start` exits 80 when a tracker read fails (`issue-fetch`, `blocked-by`), on Linear and Jira too and whatever `runtimeGithubCli` is.
- **Since:** before
- **Fix:** "Do it via MCP (`gh` or the tracker cannot be reached)"
- **Kind:** text

##### C13. Audit paths are read from anywhere, not only from their line
- **Where:** `R/trackers.md:212` ("Nothing else in References is fetched") with `:219` (the `**Audit reports:**` row)
- **False part:** "Nothing else in References is fetched"
- **Proof:** `W/fids.ts:492-498`: `auditPaths` takes every `docs/audits/{YYYYMM}/*.md` path in the description and the prompt, with or without the `**Audit reports:**` line. `:809-812`: one that is not a file ends the start with exit 7.
- **Since:** before
- **Fix:** "Nothing else in References is fetched, except that plan reads every `docs/audits/{YYYYMM}/*.md` path in the body or the prompt."
- **Kind:** text

##### C14. `fids resolve` also looks in the checkouts
- **Where:** `R/cli.md:204` (generated: the source is the `resolve` summary in `W/fids.ts`, then `pnpm cli:sync`)
- **False part:** "a FID logged for the issue on dev"
- **Proof:** `W/fids.ts:749-752`: log folders in the current tree and the main checkout count too, next to those on `origin/dev`.
- **Since:** before
- **Fix:** "a FID logged for the issue (this checkout, the main checkout or dev)"
- **Kind:** text

#### Unsure

- `R/providers.md:64`: a read-only `.git` probably stops the run earlier than `git worktree add`. Step 1's first call, `repo info`, already creates a folder in `.git/bkit-outbox/sessions` (`W/repo.ts:113-115`). The sentence is true about `git worktree add`, but the first visible error may be another. Missing: a run in that sandbox. Before.
- `R/trackers.md:154`, `:221`, `:222` name `bkit issues text` as the reader of the issue. Only debug calls that command (`bkit-debug.md:329`); all five workflows read the issue through `workflows input` (`W/workflows.ts:4560-4575`). `workflows input` uses `issueParts` (`W/issues.ts:167`), which applies the same two rules (the cut marker, generated comments dropped), so the effect named in the rows is right and only the reader's name is incomplete. A person may find that too small to change. Before.

#### Checked and found true

- `R/cli.md:25`, `:31`, `:34`, `:39`, `:440`, `:456`; `R/trackers.md:217`, `:218`; `R/README.md:25`, and the step counts in the phase table (12 / 8 / 16 / 11 / 11).
- `R/README.md:27-30`: the copy, link, `direnv` and install bullets match `W/worktrees.ts:1624-1745` and `:2697-2705`.

#### Coverage

- 20 `+` lines in `small.diff`, all 20 read.
- Not checked: the three `DETAILS.md` graph numbers (3199, 704, 632) against the code. They come from a generator that writes files, so I did not run it. They equal the numbers in `docs/capabilities.md:131`, `:143`, `:144`.
- I searched the rest of each file for the same subjects, but did not check every other sentence of those files.

## Helper D

### Report D — docs/testing.md, observability.md, deployments.md, capabilities.md, ledger rows

`WF` = `.bkit/core/engine/commands/workflow/workflows.ts`, `AUD` = `.bkit/core/engine/audits/workflows`.

#### Findings

##### 1. Exit codes of the runtime read-back
- **Where:** `docs/observability.md:381`
- **False part:** "the same call and `bkit runtime assert` read it back (exit 4 no row, 5 an unresolved field)"
- **Proof:** the codes are only `runtime assert`'s (`runtime.ts`, `EXIT_NO_RUNTIME_ROW` = 4, `EXIT_UNRESOLVED` = 5). `startFromPrompt` turns both into exit 3 (`WF:1042-1046`: `EXIT_START_SETUP`, "the runtime record did not resolve"). In `workflows start`, 4 = several FIDs (`WF:273`) and 5 = no free FID (`WF:275`).
- **Since:** this build
- **Fix:** "… and appends it. The same call reads it back and exits 3 when it does not resolve; `bkit runtime assert` reads it back later (exit 4 no row, 5 an unresolved field)."
- **Kind:** text

##### 2. "once"
- **Where:** `docs/observability.md:381`
- **False part:** "records the runtime capability table once"
- **Proof:** `writeRuntimeRow` (`runtime.ts`) always appends, and `startFromPrompt` calls it on every call that reaches the opened run. Steps 1-2 run again on every resume (`bkit-debug.md` **Resume:**), so a resumed run holds several rows; `latestRuntimeRow` takes the last.
- **Since:** before
- **Fix:** "Step 1 of each phase workflow records the runtime capability table as a `runtime-resolved` `status.jsonl` row, again on each resume; the latest row counts:"
- **Kind:** text

##### 3. Advisories prefix
- **Where:** `docs/observability.md:215`
- **False part:** "Its `advisories` lines keep their `[bkit-{workflow}]` prefix."
- **Proof:** the no-issue warning is an advisory with no such prefix: `WF:868-873` `noIssueWarning` = "Warning: no issue named — running issue-less as …", passed to `advise()`, which pushes it into `advisories` and logs it. Only the bkit release, `behindDev` and ship preflight lines carry `[bkit-{workflow}]`. On stderr every line also gets `[bkit-workflows]` in front (`commands/lib.ts:1066`).
- **Since:** this build
- **Fix:** "Its `advisories` lines are logged too, behind the same prefix; each keeps its own `[bkit-{workflow}]` prefix, except the no-issue warning, which has none."
- **Kind:** text

##### 4. `resume` prints no previous-run warning
- **Where:** `docs/observability.md:217` (next to the changed line 215)
- **False part:** "`bkit workflows start` and `resume` print `[bkit-workflows] previous run …`"
- **Proof:** `previousRunWarning` has one caller, `openRun` (`WF:403`), used by `workflows start`. `workflows` has no `resume` verb, and `status resume` does not call it.
- **Since:** before
- **Fix:** "`bkit workflows start` prints `[bkit-workflows] previous run (…) was incomplete: …`, also when it resumes a run, when the previous run for the FID was holey; it warns and never blocks."
- **Kind:** text

##### 5. `[bkit-workflows]` section names only `close`
- **Where:** `docs/observability.md:202-206` (heading "`[bkit-workflows]` prefix", intro line); lines 215 and 217 sit under the `[bkit-status-holes]` heading
- **False part:** "Workflow lifecycle stderr (`bkit workflows close`)."
- **Proof:** `WF` logs under this prefix from `start` as well (finding 3); `logTag` (`commands/lib.ts:473`) and `lib.ts:1066` tag every `workflows` verb.
- **Since:** before (line 217 contradicted it already); line 215 makes it plainer
- **Fix:** "Workflow lifecycle stderr (`bkit workflows start`, `close` and the other `workflows` verbs)." Move lines 215 and 217 into this section.
- **Kind:** text

##### 6. Language-server row: which workflows the test covers, and the condition
- **Where:** `docs/testing.md:1037`
- **False part:** "Every phase workflow switches … in Step 1, only on the `languageServer.canSwitch` that `workflows start` prints"; "every close, handover, stop and Failure Path after a switch points it back"
- **Proof:** the row states what the test asserts. `AUD/language-server-switch.test.ts:4` sets `workflows = ["bkit-build", "bkit-debug", "bkit-ship"]`, and the Step 1 and restore tests loop over that list; only the "Existing project names" test covers all five. The workflows need two conditions: "verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch" (`bkit-design.md:169`, `bkit-plan.md:171`, `bkit-build.md:479`, `bkit-debug.md:281`, `bkit-ship.md:192`). (The routing itself is in all five workflows.)
- **Since:** this build (the base row said "Build, debug and ship")
- **Fix:** "Build, debug and ship may switch the language server to the worktree in Step 1, only with verified per-chat isolation and the `languageServer.canSwitch` that `workflows start` prints, and otherwise search the worktree as text; every close, handover, stop and Failure Path after a switch points it back at `{REPO_ROOT}`; none of the five phase workflows quotes the registered project names when activation fails."
- **Kind:** text

##### 7. Parent design and audit paths come from two sources
- **Where:** `docs/testing.md:1034`
- **False part:** "the parent design and audit paths that `workflows start` prints from the prompt file"
- **Proof:** `WF:893` calls `resolvePlanInputs(root, fid, …, [facts?.description ?? "", promptText])`; `fids.ts:785-814` reads the issue description first, then the prompt, else the feature's own design.
- **Since:** this build
- **Fix:** "the parent design and audit paths that `workflows start` prints from the issue description and the prompt"
- **Kind:** text

##### 8. Challenge attempt flag
- **Where:** `docs/testing.md:1034`
- **False part:** "challenge attempt via `--attempt-of`"
- **Proof:** `AUD/workflow-shape.test.ts:1384-1390` expects `--attempt=next` on the `build-challenge` row; `bkit-build.md:1048` passes `--attempt=next`.
- **Since:** before
- **Fix:** "challenge attempt via `--attempt=next`"
- **Kind:** text

##### 9. `lastDoneStep` and the integration test in the `workflows start` row
- **Where:** `docs/testing.md:1014`
- **False part:** (a) "`lastDoneStep` … on a resume", listed as something `bkit workflows start` shows; (b) "the integration test against the built CLI", in a row that names only `workflows.test.ts` and `workflows-close.test.ts`
- **Proof:** (a) `startOutput()` (`WF:493`) and the `output` list have no `lastDoneStep`. Only the internal `openRun` returns it (`WF:453`), and the tests read it through `openStart`; the command prints `resume`. (b) the test is in `workflows.integration.test.ts:1676` ("bkit workflows start through the built CLI").
- **Since:** this build
- **Fix:** (a) "`resume` (the step to continue at), `openRun`'s `lastDoneStep` and, as `openDecision` …"; (b) "held outputs; `workflows.integration.test.ts` runs the same call through the built CLI"
- **Kind:** text

##### 10. When ship's naming warning fires
- **Where:** `docs/testing.md:890`
- **False part:** "the naming warning fires when the branch lacks `{FID}` and `ISSUE_ID` is empty"
- **Proof:** `shipBranchWarning` (`worktrees.ts:2226`) warns when the branch names neither the FID nor the issue, so it also fires with an issue set. This test only checks that Step 1 emits a non-null `branchWarning`.
- **Since:** before
- **Fix:** "Step 1 emits the naming warning (`branchWarning`) that `workflows start` prints when the branch names neither the FID nor the issue"
- **Kind:** text

##### 11. "every gate exit code"
- **Where:** `docs/testing.md:878`
- **False part:** "covers every gate exit code (0/2/10/11/12/13/14/15/16/17/20/80)"
- **Proof:** `runs.ts` `GATE` also has `TITLE_SKIP: 18` and `STALE_BASE: 19`. `runs.test.ts` asserts 19 (lines 1161, 1196, 1201, 1216, 1256). A search for `toBe(18)`, `exitCode: 18` and `TITLE_SKIP` there found nothing.
- **Since:** before
- **Fix:** "covers the gate exit codes 0/2/10/11/12/13/14/15/16/17/19/20/80"
- **Kind:** text

##### 12. Which commits carry `[skip ci]`
- **Where:** `docs/deployments.md:683` (same subject as the changed rows 670 and 679)
- **False part:** "All other docs-only intermediates (start-workflow, summary, install-skills, update-docs, archive, worktree-cleanup) keep `bkit [skip ci]`. Only trailing `close-workflow` … are loud."
- **Proof:** there is no start-workflow commit (`--commit=none`: `bkit-design.md:175`, `bkit-plan.md:177`, `bkit-build.md:485`, `bkit-debug.md:287`, `bkit-ship.md:198`). Untagged messages: `install-skills` (`bkit-build.md:652`), build and debug `summary` (`bkit-build.md:1272`, `bkit-debug.md:704`), and design, plan and debug `prepare-input` (`bkit-design.md:208`, `bkit-plan.md:214`, `bkit-debug.md:362`). No workflow `--message` names update-docs, archive or worktree-cleanup.
- **Since:** before
- **Fix:** "`workflows start` makes no step commit. Step commits not listed above as `bkit [skip ci]` (such as `install-skills`, build and debug `summary`, and design, plan and debug `prepare-input`) carry no suppressor tag." Delete the "Only trailing … are loud" sentence: debug also pushes untagged commits before its close (`bkit-debug.md:677` and `708`), and the table above already names the loud heads.
- **Kind:** text

##### 13. Ledger: the resume-test failure is fixed but OPEN
- **Where:** `docs/failures.jsonl:656`, key `workflows-start-resume-test-depends-on-the-second-changing`
- **False part:** `status` OPEN; "The test appends a step-done row whose 'at' has milliseconds."
- **Proof:** `workflows.test.ts:7777` ("workflows start resumes the open run …") now strips the milliseconds (`.replace(/\.\d{3}Z$/, "Z")`, comment "Whole seconds, as the engine writes them"). (lines 7805-7806). The `stepped` helper (lines 400-401) does the same.
- **Since:** this build
- **Fix:** append a row with the same key and `status` `CLOSED`, naming the fix.
- **Kind:** choice

##### 14. Ledger: older reason in `test-suite-guard-reasons` (known)
- **Where:** `docs/decisions.jsonl:1380`, `rationale` (and the superseded row 1379, whose `summary` also still says "frozen ship step keys")
- **False part:** "Renaming a ship step key resets attempt counters across three repos and orphans the Tier-3 detector corpus.", given as the reason for a guard that no longer freezes the keys
- **Proof:** the row's own description says the keys follow the Step headings; `ship-invariants.test.ts` ("A key follows its Step heading, not its number"); decision `1004-step-2-names-match-its-title` (row 1152): "The ship step names are no longer frozen."
- **Since:** the text is from before; carried into both new rows by this build
- **Fix:** append a row whose rationale gives the current reason: agents invent step names, so the test checks that ship writes exactly the 10 canonical keys.
- **Kind:** choice

#### Unsure

- `docs/testing.md:890`, "a ship of `dev` / `main` prints the engine refusal, releases the lock and stops" and "`workflows start` takes the status path from the worktree": true of the engine (`WF` `stop()`; `openRun({ cwd: worktree })`). `ship-invariants.test.ts` only checks the Step 1 `stop` line, and that Step 1 holds `file` as `STATUS` and enters the worktree before the first `steps done`. The lock release is tested in `workflows.test.ts:7488`. Missing: whether the row may state behaviour that another test proves.
- `docs/capabilities.md`: the changed lines are generated numbers and edges, with no prose and no source comment behind them. The file was last written at `98a0c8fea`; `workflows.ts` and 13 other engine files (tests and snapshots included) changed after that. I could not tell whether a count is out of date, because recounting means running the generator, which writes. `pnpm bkit:graph:refresh` in the fix round settles it.
- `docs/failures.jsonl:657-658`: run history ("112 passed, 6 skipped", the EPIPE message) cannot be checked from code. The test names and `useGitWithoutCatFile` do exist.
- Long rows `docs/testing.md:878`, `1014` and `1034`: for the parts this build did not change, I matched most claims to test names, not to every assertion.

#### Outside my part, seen on the way

- `AUD/runtime-prose-audit.test.ts:8`: the comment says every phase workflow emits the row "through `bkit runtime row`". The workflows emit it through `bkit workflows start` (line 170 on of the same file says so). Kind: text.
- `docs/failures.jsonl` has a fourth new row, `tracker-failure-label-rule-misses-a-start-that-released-its-lock`, uncommitted and not in `docs.diff`. I compared it with line 91 of both rules files: the quote is right.

#### Coverage

77 `+` lines in `docs.diff`; all read. Correct as written: `docs/testing.md:845`, `docs/deployments.md:670` and `679`, and "canonical 10 step keys" in `docs/testing.md:878` and `890`.
No tool call was refused. No tests were run.

## Helper E

### Report E: the five workflow files and `.bkit/instructions.md`

Paths: `WF/` = `.bkit/core/workflows/`, `ENG/` = `.bkit/core/engine/commands/workflow/`, `GUIDE` = `.bkit/core/.bkit/workflows.md`.
Most gaps are in protected workflow files. E1, E3, E4, E5, E6, E7 and E9 also need text fixes in `.bkit/instructions.md` or `GUIDE`.

#### Findings

##### E1. Resume: "rows of steps this workflow no longer has are ignored"

- **Where:** `WF/bkit-build.md:50`, `WF/bkit-ship.md:48`. The same sentence is at `bkit-debug.md:49`, `bkit-design.md:49`, `bkit-plan.md:49` (true there). Clause master: `.bkit/instructions.md:2996`.
- **False part:** "rows of steps this workflow no longer has are ignored" (false for build and ship)
- **Proof:** `ENG/step-table.ts:204-211` (`RETIRED_STEPS`) and `:474`. A DONE `build-challenge-reconcile`, `-remediate` or `-tests` row places the resume at Run Tests; a DONE `ship-switch-to-dev` row places it at Close Workflow. Only other unknown rows are filtered out.
- **Since:** before
- **Fix:** "rows of steps this workflow no longer has are ignored, unless the engine maps them to a current step"
- **Kind:** protected (the clause master in `.bkit/instructions.md` is text; change both together)

##### E2. Debug resume: route on "exit 4"

- **Where:** `WF/bkit-debug.md:54`
- **False part:** "**If** exit 4 → **Failure Path**: the run continues after Step 3, but Step 3's test round cannot be read back."
- **Proof:** debug no longer runs `status resume`. `workflows start` runs it inside (`ENG/workflows.ts:1121-1123`) and turns its exit 4 (`ENG/status.ts:1275`) into exit 3, "the resume point is unreadable (4)". The run then takes the Failure Path in Step 1 and never reaches this route. Exit 4 of `workflows start` now means several FIDs (`EXIT_SEVERAL`, `ENG/workflows.ts:273`).
- **Since:** this build (the line did not change, but the command it routes on is gone)
- **Fix:** delete the bullet; Step 1's `**Else** (non-zero exit)` already covers it. Or: "**If** `workflows start` exits 3 because the resume point is unreadable → **Failure Path**: Step 3's test round cannot be read back."
- **Kind:** protected

##### E3. Build open decision: "Route on `status resume`"

- **Where:** `WF/bkit-build.md:66`; copy at `.bkit/instructions.md:11418`
- **False part:** "Route on `status resume`:"
- **Proof:** no block on this path runs `status resume` any more. The only call left is the conditional one at `WF/bkit-build.md:1009` (Step 11). `questions`, `counted` and `gateRerun` now come from the `resume` object that `workflows start` prints (`ENG/workflows.ts:1121-1131`).
- **Since:** this build
- **Fix:** "Route on the printed `resume`:"
- **Kind:** protected (the copy is text)

##### E4. Resume table row: test round and ship's continue point

- **Where:** `.bkit/instructions.md:11048`, `GUIDE:277`
- **False part 1:** "for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`)". Debug no longer calls `status resume`, so this names the wrong command for a debug run.
- **False part 2:** "after Step 2 the run continues there". Not for ship: for `resume.number` 3 through 10 it goes back to Step 3 (`WF/bkit-ship.md:48`). Debug sends 7 to Step 6 (`WF/bkit-debug.md:56`).
- **Proof:** `ENG/workflows.ts:1121-1131` prints the whole `status resume` output as `resume`; `ENG/status.ts` `resume` emits `...round`.
- **Since:** part 1 this build; part 2 before
- **Fix:** "after Step 2 the run continues there (ship goes back to Step 3 for 3 through 10, debug to Step 6 for 7); … for debug, `resume` also holds Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`)."
- **Kind:** text

##### E5. Locks: where the lock is released

- **Where:** `.bkit/instructions.md:11075`, `GUIDE:300`. Shorter form: `.bkit/instructions.md:11051`, `GUIDE:280`.
- **False part:** "Released in Close Workflow (`bkit locks release --token=`) and Failure Path". The short form "released at close and in Failure Path" is incomplete.
- **Proof, per workflow:**
  - build and debug close with `locks release`: `WF/bkit-build.md:1320`, `:1408`; `WF/bkit-debug.md:782`, `:884`.
  - design and plan close with `branches land`: `ENG/branches.ts:3755`.
  - ship closes with `workflows close --flush --token=`: `ENG/workflows.ts:4117`.
  - All five also release with `locks release` when the owner stops: `bkit-design.md:471`, `bkit-plan.md:394`, `bkit-build.md:424`, `bkit-debug.md:229`, `bkit-ship.md:828`.
- **Since:** before
- **Fix:** "Released in Close Workflow (build, debug: `bkit locks release --token=`; design, plan: `bkit branches land --token=`; ship: `bkit workflows close --flush --token=`), on an owner stop (`bkit locks release --token=`) and in the Failure Path (`bkit workflows fail --token=`, …)". Short form: "released at close, on an owner stop and in Failure Path".
- **Kind:** text
- **Same gap, protected:** the **Locks** lines `bkit-design.md:51`, `bkit-plan.md:51`, `bkit-build.md:80`, `bkit-debug.md:59`, `bkit-ship.md:50` do not name the owner stop either.

##### E6. `workflows fail`: labels, `handoff`, `handoverNeeded`

- **Where:** `.bkit/instructions.md:11196`, `GUIDE:875` (identical)
- **False part 1:** "otherwise clearing queue labels". `ENG/workflows.ts:1752` returns before the clear when there is no token, so a run without its lock keeps its `next:*`. `GUIDE:1527` already says this correctly.
- **False part 2:** "It always prints `labels`…", and "With a token, the call appends `workflow-failed`…". In a managed run with a token, exit 8 returns first (`ENG/workflows.ts:1648-1679`). It prints `handoff` and no `labels`, writes no row and keeps the lock. Exit 17 also stops before any state change.
- **False part 3:** "`handoverNeeded` (`--max-exceeded`, a sentinel existed, or a debug run in `SOAK`)". `ENG/workflows.ts:1829` requires a token too; without one it is always false.
- **Since:** before (the same line in the base file already said all three)
- **Fix:** "With a token, and unless a managed run hands off (exit 8) or lacks its escalate setting (exit 17), the call appends …". "Then it prints `labels` (… `next:debug` only when `--next-step` targets `/bkit-debug`, otherwise clearing queue labels; without a token the waiting `next:*` stays …), `trackerState`, `handoverNeeded` (with a token: `--max-exceeded`, …)".
- **Kind:** text

##### E7. Debug status branch: "no pushes"

- **Where:** `WF/bkit-debug.md:60`. Same words at `WF/bkit-build.md:81`. The table row `.bkit/instructions.md:11052` / `GUIDE:281` says "no mid-lifecycle pushes" for all five.
- **False part:** "per-step commits, no pushes"
- **Proof:** debug pushes the branch in Step 9 (`WF/bkit-debug.md:677`), Step 10 (`:708`) and Step 11 (`:783`, `:794`). Build pushes at `WF/bkit-build.md:1287` and `:1398`. Ship pushes its branch in Steps 2, 3, 4 and 8 (`WF/bkit-ship.md:241`, `:366`, `:419`, `:591`), all before its close.
- **Since:** before
- **Fix:** debug: "per-step commits; Steps 9 to 11 push". Build: "per-step commits; only Steps 15 and 16 push, and never on a held run". Table: "design, plan: no push before the close; build: Steps 15 and 16; debug: Steps 9 to 11; ship: from Step 2".
- **Kind:** protected (workflow lines); text (table row)

##### E8. Worktrees: what happens without mint mode, and in a host's worktree

- **Where:** `WF/bkit-ship.md:52`, `WF/bkit-design.md:53`, `WF/bkit-plan.md:53`, `WF/bkit-debug.md:61`. Build (`bkit-build.md:82`) has only the mint-mode part.
- **False part 1 (ship):** "**Else** → adopt current branch in place". Ship switches the checkout to the branch it ships when another one is checked out (`ENG/worktrees.ts`, `workflow === "ship" && … !== target` → `git switch`, `:2558`).
- **False part 2 (ship, design, plan, debug):** "`WORKTREE_PATH=$REPO_ROOT`" / "= main checkout". When the session is already on the target branch, `adoptRoot` is the session's own checkout, which can be a linked worktree a host made (`ENG/worktrees.ts:2489-2494`).
- **False part 3 (all five):** "**If** `runtimeWorktrees` = true → `.worktrees/{FID}`". `mint` also needs `session !== target` and no adopted detached worktree (`:2425`). A session already on the branch is adopted in place even in mint mode.
- **False part 4 (debug):** "Step 1 resumes `.worktrees/{FID}`; **Else** → adopts an existing `feat/{FID}`". Resuming also needs mint mode (`:2439`), and a branch the prompt names replaces `feat/{FID}` (`:2348`).
- **Since:** before
- **Fix:**
  - ship: "**Else**, or when the session is already on the ship branch → work in place in the printed `worktreePath`, switched to the ship branch"
  - design, plan, build: "**Else**, or when the session is already on `feat/{FID}` → adopt the current branch in place in the printed `worktreePath`"
  - debug: "When the runtime mints worktrees, Step 1 resumes `.worktrees/{FID}`, or adopts the named branch or an existing `feat/{FID}` into it; **Else** → adopts the session's current branch in place in the printed `worktreePath`"
- **Kind:** protected

##### E9. Labels fallback: "Step 1 `--label` snapshot"

- **Where:** `bkit-design.md:79`, `bkit-plan.md:79`, `bkit-build.md:108`, `bkit-debug.md:93`, `bkit-ship.md:78`; clause master `.bkit/instructions.md:5989`; also `GUIDE:1517` and `.bkit/core/.bkit/trackers.md:139`, `:140`, `:142`. Not a `+` line; found while searching for related sentences.
- **False part:** "else Step 1 `--label` snapshot"
- **Proof:** Step 1 passes no `--label` any more. `workflows start` reads the labels itself and prints `labels` (`ENG/workflows.ts`, the `writeStartLabels` block), which the workflow holds as `LABELS`.
- **Since:** this build
- **Fix:** "else the held `LABELS` plus `add` minus `remove`"
- **Kind:** protected (workflows); text (the other files)

#### Unsure

- **Exit 14 outside build.** The shared line "naming `fids` on exit 4 and `blockers` on exit 14" is in all five workflows (`bkit-design.md:159`, `bkit-plan.md:161`, `bkit-build.md:469`, `bkit-debug.md:271`, `bkit-ship.md:182`; `.bkit/instructions.md:6722`). Only build can exit 14 (`ENG/workflows.ts`, `issue !== "" && workflow === "build"`). In the other four it is a dead case, not a wrong action. Missing: a choice whether one shared clause may name it.
- **Reclaimed locks.** The list "`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run" leaves out an `IN_PROGRESS` run with no step row yet, which is also reclaimed (`liveReason` in `ENG/locks.ts` needs `lastAt`). So a second run can take the lock between the moment `workflows start` opens the run and the first `steps done`. I read this from the code and did not run it. If that is not wanted, it is a `code` gap.
- **No-issue warning twice.** The **No issue** line tells the agent to emit the warning, and `advisories` holds the same line (`ENG/workflows.ts:872`), which "Emit each `advisories` line" emits again. Both sentences are true; the owner may see the line twice.
- **Ship's refused push.** `bkit-ship.md:51` and `.bkit/instructions.md:12150` name only "a refused close push → close PR". A refused Failure Path push also opens a PR, `ship-failed/{FID}` (`landFailedRecord`, `ENG/workflows.ts:2100`). Incomplete, not false.

#### Checked and correct

- Every key the five Step 1 blocks hold is printed by `workflows start` (`startOutput`, `ENG/workflows.ts:493`), and `bkit` and `sessionDir` by `repo info` (`ENG/repo.ts:237-239`).
- `route` `go`, `ask`, `stop`, `mcpStep` `issue-fetch`, `blocked-by` (build only), `prs-probe` (debug only), and exits 4, 14 and 80 all exist.
- The `issue-facts.json`, `issue-comments.json`, `issue-description.md` and `issue-blockers.json` names and shapes match `ENG/issues.ts`.
- Step 2 names and numbers match `ENG/step-table.ts`.

#### Coverage

- `+` lines read: 448 (207 in `sources.diff`, 241 in `instructions.diff`). All of them.
- `retired` entries were not judged. Carrier lists and copied lines were checked against the code only where the sentence makes a claim about behaviour.
- Not run: no command was executed; everything above comes from reading the code. No tool call was refused.

## Helper F

### Report F: workflows.ts (`start`, `fail`)

All lines without a file name are in `.bkit/core/engine/commands/workflow/workflows.ts`.

#### Findings

##### 1. `fail --token` help
- **Where:** `workflows.ts:4940`
- **False part:** "without it nothing is written or released"
- **Proof:** without a token only `failState` and the outcome row are skipped (`:1687`, `:1709`). `fail` still rewrites the error and stderr files in place (`scrubFailureFiles`, called in `failVerb` before the token is used), posts the comment and writes the labels with `--post` (`postForVerb`, `writeWorkflowLabels`), writes `commentFile`, and deletes the `--session-dir` folder (`sessionRemoval`).
- **Since:** before (this build changed only the words in brackets)
- **Fix:** "the lock token Step 1 took; without it (the run holds no lock) no status row, rebase, lock or sentinel is touched; the files are still scrubbed, `--post` still writes the comment and labels, and `--session-dir` is still deleted"
- **Kind:** text

##### 2. `start` output `reason`
- **Where:** `:4848` (`reason`)
- **False part:** "why a non-zero exit happened"
- **Proof:** the returns of `EXIT_BLOCKED_BY` and `EXIT_SEVERAL` in `startFromPrompt` set `blockers` / `fids` and only log; `reason` stays null. It is set for 80 (`unread`, prs-probe), 5 (`no free FID`) and by the catch in `run` (3, 7, 13).
- **Since:** this build
- **Fix:** "why a non-zero exit happened; null on exit 4 (`fids`) and 14 (`blockers`)"
- **Kind:** text

##### 3. `start` outputs `labels` and `add`
- **Where:** `:4835` (`labels`), `:4836` (`add`)
- **False part:** "after --post the written set"; "the labels added"
- **Proof:** both are filled when the write failed too. `issues.ts:451-466` computes the set and then tries the write; after a failed read `labels` is null and `start` computes the set itself ("A failed label read prints none"). Only `labelsWrite.done` says whether it was written, and the workflows use the printed `labels` / `add` for the MCP fallback.
- **Since:** this build
- **Fix:** `labels`: "the issue's labels; with --post the full set to write (`labelsWrite` says whether it was)". `add`: "--post: the labels the write adds"
- **Kind:** text

##### 4. `start` exit 7
- **Where:** `:4890` (`[EXIT_SPLIT_BUCKET]`)
- **False part:** "a file the prompt names is missing"
- **Proof:** only `plan` calls `resolvePlanInputs`, and it reads the issue description first, then the prompt. `fids.ts:815-818` throws exit 7 for a linked parent design or a named audit report only. design, build, debug and ship never exit 7 for a missing file.
- **Since:** this build
- **Fix:** "the feature has logs in more than one month bucket; plan: the parent design or an audit report that the issue or the prompt names is missing"
- **Kind:** text

##### 5. `start --post` help
- **Where:** `:4802`
- **False part:** "write the phase labels and the Step 1 comment" (incomplete)
- **Proof:** `issues.ts:891-914` also passes `board: "progress"`; `labelsWrite` writes the Linear / Jira state with the labels and moves the GitHub project item (`issues.ts:459-479`). With no issue nothing is written (`facts !== null` guards the block).
- **Since:** this build
- **Fix:** "write the phase labels, the tracker state or board move, and the Step 1 comment to the issue; nothing without an issue"
- **Kind:** text

##### 6. Advisory line of `start --workflow=build`
- **Where:** `:669`
- **False part:** "feature branch is N commits behind dev"
- **Proof:** `behindDev(ctx.cwd)` counts from HEAD of the checkout where the command was called (`repo.ts:55-61`), before the worktree exists. Called from a local `dev`, the line calls `dev` the feature branch. The help of `behindDev` rightly says "session branch".
- **Since:** the words and the count are from before (workflow text); this build moved the line into the code
- **Fix:** "[bkit-build] session branch {branch} is N commits behind dev / {ago} since divergence" (`workflows.test.ts:7226` matches "1 commits behind dev", which stays)
- **Kind:** text

##### 7. `--session-dir` help, as printed by `start`
- **Where:** `:4428` (shared `SESSION_DIR_FLAG`: `start`, `fail`, `close`)
- **False part:** "deleted once this run ends" (misleading for `start`)
- **Proof:** `start` never calls `sessionRemoval`; only verbs that are given the flag at the end delete it. After `route` = `stop` no verb follows, so the folder stays until `newSessionDir` prunes it after 7 days (`repo.ts:100-125`). Without the flag `start` makes a new folder (`newSessionDir` in `startFromPrompt`), which the help does not say.
- **Since:** before (the shared text); wrong for `start` since this build widened what `start` does
- **Fix:** for `start` only: "the run's session folder (`repo info` sessionDir; default: a new one): holds start-state.json between calls; `fail` or `close` deletes it". Leave the shared text for `fail` and `close`.
- **Kind:** text

##### 8. Comment on `StartRun.lock`
- **Where:** the doc comment of `lock` in `interface StartRun` (`:599`)
- **False part:** "released on a failure before the run is open" (incomplete)
- **Proof:** `stop()` releases it too (`:673`), and exit 80 `prs-probe` (debug) returns without a release and prints `lockToken`, so that the re-run keeps the lock.
- **Since:** this build
- **Fix:** "The lock this call holds: released on a stop or a failure before the run is open, kept on exit 80."
- **Kind:** text

##### 9. Comment on `whereInTree`
- **Where:** `:316`
- **False part:** "start and close work in the current tree"
- **Proof:** `start` now passes the prepared worktree as `cwd` (`openRun({ cwd: worktree, ... })`, `:1008`), which is usually not the tree the command was called in.
- **Since:** this build (true before)
- **Fix:** "Where a run lives in the tree at `cwd`: `start` passes the prepared worktree, close its own checkout."
- **Kind:** text

##### 10. `start` output `message`
- **Where:** `:4809`
- **False part:** "stop: what to tell the owner" (incomplete)
- **Proof:** when the owner answers "stop", `start` returns `stop("")`: the message is empty.
- **Since:** this build
- **Fix:** "stop: what to tell the owner; empty when the owner's answer was stop"
- **Kind:** text

##### 11. `start` exit 3
- **Where:** `:4886`; same words in the comment on `EXIT_START_SETUP` (`:270`)
- **False part:** "the repo, worktree, run or runtime setup failed" (incomplete)
- **Proof:** the same exit also covers: ship's named branch does not exist, an invalid FID, a failed PR probe (debug), and an unreadable `issue-facts.json` or `issue-blockers.json`. The catch in `run` maps everything except 2, 7 and 13 to 3.
- **Since:** this build
- **Fix:** "anything else failed: the repo, branch, FID, issue files, PR probe, worktree, run or runtime (reason)"
- **Kind:** text

##### 12. Comment on `EXIT_ESCALATE_HANDOFF`
- **Where:** `:278`
- **False part:** "nothing written or released"
- **Proof:** `scrubFailureFiles` rewrites the error and stderr files before the hand-off gate; the help of exit 8 says so itself.
- **Since:** before
- **Fix:** "managed run hand-off to manager or owner; the error and stderr files are scrubbed, nothing else is written or released."
- **Kind:** text

##### 13. `fail` exit 3
- **Where:** `:5042`, `[EXIT_NO_STATUS]` in the exit codes of `fail`
- **False part:** "managed run: ..." and "lock, session dir, and status.jsonl stay untouched", as the only case
- **Proof:** in any run with a token, `failState` aborts the rebase (`:1221`), releases the lock (`:1236`) and clears the sentinels, and only then reads status.jsonl (`:1284`). An invalid file throws exit 3 there (`status.ts:152`), with the lock already gone and no comment or labels written.
- **Since:** before
- **Fix:** add: "; any other run: status.jsonl is invalid, found after the rebase was aborted, the lock released and the sentinels cleared; no row, comment or label was written"
- **Kind:** text (whether `fail` should read the file first is a question for the manager)

##### 14. `fail` output `handoverNeeded`, and `--max-exceeded`
- **Where:** `:5009`, `handoverNeeded` in the output of `fail`; `:4945`, the help of `max-exceeded`
- **False part:** "--max-exceeded, a sentinel existed, or a debug run in SOAK mode"; "(a handover is due)"
- **Proof:** `handoverNeeded` is `token !== undefined && (...)` in the emit of `failVerb`: without `--token` it is always false, also with `--max-exceeded`.
- **Since:** before
- **Fix:** "with --token: --max-exceeded, a sentinel existed, or a debug run in SOAK mode: write the abort handover; false without --token". Flag: "(with --token a handover is due)"
- **Kind:** text

##### 15. `fail --label`
- **Where:** `:4951`, the help of `label` in `fail`
- **False part:** "labels: those plus bkit:failed"
- **Proof:** `failedSet` also drops `bkit:question` (`issues.ts:267-270`), drops `next:*` when there is a token, sets `next:debug` for a `/bkit-debug` next step, and moves to `bkit:merged` for a merged PR. With `--post` the labels are read from the issue and `--label` is not used (comment at `:1849`).
- **Since:** before
- **Fix:** "a label the issue carries now, the base of `labels` / `add` / `remove`; with --post the issue's own labels are read instead"
- **Kind:** text

##### 16. `fail --step-number` and output `comment`
- **Where:** `:4961`, the help of `step-number`; `:5017`, the output `comment` of `fail`
- **False part:** "print the failure comment"; "(with --step-number)"
- **Proof:** `failVerb` builds the comment only when `--step-number` comes with `--step-title` or `--post`; `--step-number` alone gives null.
- **Since:** before
- **Fix:** flag: "the failed step's number: with --step-title or --post, print the failure comment". Output: "the failure comment body (--step-number with --step-title or --post), else null; ..."
- **Kind:** text

##### 17. `fail --issue`
- **Where:** `:4989`, the help of `issue` in `fail`
- **False part:** "the issue id when there is no --fid yet"
- **Proof:** `tracker.ts:189-196`: a given `--issue` always wins over the FID, and an empty one means no issue. The workflows pass it on every call, also with `--fid`.
- **Since:** before
- **Fix:** "with --post: the issue to write, instead of the one the FID names (empty = none)"
- **Kind:** text

##### 18. File header
- **Where:** `:1`
- **False part:** "start|fail|handover|close|promote|links|summary" (incomplete)
- **Proof:** the command also has the verbs `waiting` (`:4747`) and `input` (`:5364`); neither is in the list or described below it.
- **Since:** before
- **Fix:** add `waiting` and `input` to the list, with one line each: "waiting   read the current unanswered pause; changes no run data." and "input     write `{workflow}-input-{run}.md` from the prompt, issue, comments and plan files."
- **Kind:** text

#### Unsure

- `sessionDir` (`start`): "holding prompt.md and start-state.json". `start` writes only `start-state.json`; the workflow writes `prompt.md` there, and `--prompt-file` may point anywhere. True in all five workflows, not for a call by hand without `--session-dir`.
- `resume` (`start`): "as `status resume` prints it". For a fresh ship run Step 3 has no row name, so `first.step` is undefined and the key `step` would be missing from the JSON, where `status resume` prints null. Read from the code only (`:1131`, and ship's Step 3 in `step-table.ts`); not run. If it holds: kind `code`, fix `step: first.step ?? null`.
- Output on exit 2, and on 13 for a missing `--prompt-file`: the command throws before it prints, so there is no `route: null` object. "null on a non-zero exit" does not say so.

#### Checked and true

The rest of the `+` lines, among them: the `start` part of the file header, the summary, the other exit codes, `--open-pr`, `--no-fetch`, `mcpStep`, the `plan`, `build`, `debug` and `ship` keys, the question texts, the comment in `failVerb` at `:1684`, the "base commit Step 1 recorded" comment in `promote`, and "A resumed ship posts no second comment".

#### Coverage

943 `+` lines, all read. Nothing was run except `--help`; no tests. No tool call was refused.

## Helper G

### Report G: engine.diff and tests.diff

Paths: `W/` = `.bkit/core/engine/commands/workflow/`, `E/` = `.bkit/core/engine/`, `A/` = `.bkit/core/engine/audits/workflows/`. "Start" = `startFromPrompt` in `W/workflows.ts`.
No `choice`, `code` or `protected` finding: every planned `TEST FIRST` name matches its test and is true. All findings are `text`.

#### Engine

1. **Where:** `W/repo.ts:2`
   - False part: "`workflows start` reuses both in Step 1."
   - Proof: `W/workflows.ts:940` runs the preflight (`actionsPermissionsReadable`) only for ship; the other four reuse only the repo facts.
   - Since: this build (the base said "ship's Step 1 runs").
   - Fix: "`workflows start` reuses the repo facts in every Step 1, and the preflight in ship's."
   - Kind: text
2. **Where:** `W/repo.ts:86-89`
   - False part: "the runtime row already recorded `runtimeGithubCli`" (and "The Step 1 dispatch-permission preflight", which is ship's only)
   - Proof: Start runs the preflight at `W/workflows.ts:940` and writes the runtime row later, at `:1032`. At the base, ship ran `runtime assert` (line 244) before `repo preflight` (line 259).
   - Since: this build (the order); the missing "ship's" was there before.
   - Fix: "Ship's Step 1 dispatch-permission preflight: … gh missing or unauthed is not an error (`workflows start` records `runtimeGithubCli` in the runtime row it writes later, and the workflow falls back to MCP)."
   - Kind: text
3. **Where:** `W/fids.ts:786`
   - False part: "The plan's parent design, audit reports and workstreams that `texts` name"
   - Proof: `W/fids.ts:795-806` falls back to the feature's own design (`source: "fid"`) when no text names a parent. The help at `:1066` says so correctly.
   - Since: this build.
   - Fix: "The plan's parent design (the one `texts` link, else the feature's own), and the audit reports and workstreams that `texts` name (…)."
   - Kind: text
4. **Where:** `E/commands/comply.ts:134-135`
   - False part: "the ship close step's CI-Dispatch Gate is the deterministic guard"
   - Proof: ship has no CI-Dispatch Gate; that gate serves build and debug (`W/runs.ts:916`). Ship's guard is the Step 9 re-validate and the Step 10 merge gate.
   - Since: before (this build changed only `worktree-setup` to `prepare-input` in the same sentence).
   - Fix: "…; build's and debug's CI-Dispatch Gate, and ship's re-validate and merge gate, are the deterministic guards."
   - Kind: text
5. **Where:** `E/commands/comply.ts:134`
   - False part: "legitimate for prepare-input / create-pr commits"
   - Proof: the only `create-pr` commit subject is debug's `create-pr bkit [verbose ci]` (`.bkit/core/workflows/bkit-debug.md:824`), which carries no `[skip ci]`; build's `build-create-pr` makes no commit (`bkit-build.md:1442`, `--commit=none`). Only build's `prepare-input` carries the token.
   - Since: before for `create-pr`; `prepare-input` is this build's and is right for build.
   - Fix: "legitimate for build's prepare-input commit"
   - Kind: text
6. **Where:** `E/checks/status-holes.ts:15-17`
   - False part: the list "(base check, integrate, deferred-sweep, … merge-pr)" as "the entire middle"
   - Proof: `MERGED_ON_ENTRY_SKIP` (`:70-79`) also skips `ship-verify-pr`.
   - Since: before.
   - Fix: add "verify-pr's own row," at the start of the list.
   - Kind: text (minor)

#### Tests: names or comments that say something untrue

7. **Where:** `A/owner-wait-rows.test.ts:146` and `:159`
   - False part: "sits before workflows start"
   - Proof: both bodies now assert that the wait comes after the `workflows start` line (`waitAt > startAt`).
   - Since: this build.
   - Fix: "a pre-status wait sits on the ask route of workflows start and names no owner-pause row"; the same for "every pre-status wait in every workflow".
   - Kind: text
8. **Where:** `A/workflow-lock-snippet.integration.test.ts:169`
   - False part: "through bkit locks acquire"
   - Proof: the block asserts the workflows carry no `locks acquire`; Start takes the lock.
   - Since: this build.
   - Fix: "every phase takes its feature lock through workflows start"
   - Kind: text
9. **Where:** `A/workflow-lock-snippet.integration.test.ts:119`
   - False part: "every phase workflow carries the lookup"
   - Proof: `:120-123` asserts only the `workflows start` line; the lookup is in the engine.
   - Since: this build.
   - Fix: "every phase workflow starts through workflows start, which runs the lookup"
   - Kind: text
10. **Where:** `A/ship-invariants.test.ts:539`
    - False part: "through bkit status path"
    - Proof: the body checks that Step 1 holds `file` from `workflows start`; `status path` is no longer called.
    - Since: this build.
    - Fix: "Step 1 takes the status log from workflows start, inside the worktree"
    - Kind: text
11. **Where:** `A/ship-invariants.test.ts:540-541`
    - False part: "every status write runs after the `cd`"
    - Proof: Start itself writes status rows before the workflow's `cd` (`W/workflows.ts:1008` `openRun`, `:1032` `writeRuntimeRow`).
    - Since: this build.
    - Fix: "every status write of the workflow's own runs after the `cd`"
    - Kind: text
12. **Where:** `A/ship-invariants.test.ts:551-552`
    - False part: "straight after the lock" and "A failure after the lock then always has a book to keep its record in"
    - Proof: worktree setup runs between the lock and `openRun` (`W/workflows.ts:1008`); a failure there has no run and releases the lock. The body asserts only lock < openRun < labels.
    - Since: before (at the base `worktrees setup` also sat between, lines 215, 223, 241 of ship).
    - Fix: name "Step 1 opens the run in the worktree after the lock and before any tracker write"; comment "A failure from the first tracker write on then always has a book …"
    - Kind: text
13. **Where:** `A/runtime-prose-audit.test.ts:174-175`
    - False part: "are entered only after Step 1 has run"
    - Proof: Step 1's own "**Else** (non-zero exit)" route enters the Failure Path, also when Start failed before it wrote the runtime row.
    - Since: before (the same sentence is at base line 173).
    - Fix: "The Decision Pause is entered only after Step 1 has run; the Failure Path can also be entered from a failed Step 1."
    - Kind: text
14. **Where:** `E/tools/instructions.test.ts:244`
    - False part: "prints the fetched set when the read fails"
    - Proof: it prints the fetched labels with the phase change applied (`transitionLabels(facts.labels, { phase: workflow })`, `W/workflows.ts:1064`), not the set as fetched.
    - Since: this build.
    - Fix: "… and prints the fetched set with the phase change applied when the read fails."
    - Kind: text
15. **Where:** `E/tools/instructions.test.ts:1681`
    - False part: "the fids parse routes: hit, no issue, non-slug STOP"
    - Proof: the body asserts that the three `parse-*` clauses are retired and that the `route` clauses replace them.
    - Since: this build. The plan quotes the old name in an UPDATE line (632), not in `TEST FIRST`.
    - Fix: "the workflows start routes replace the fids parse routes"
    - Kind: text
16. **Where:** `A/workflow-shape.test.ts`, names that still credit the old command. In each, the body now checks the `workflows start` line, its held fields or the engine source. Since: this build. Kind: text.

<!-- prettier-ignore -->
    | Line | False part | Fix |
    | --- | --- | --- |
    | 798 | "with one `status route --prompt-file`" | "with one `workflows start --prompt-file`" |
    | 829 | "with `fids resolve`" | "with `workflows start`" |
    | 855 | "reads it with `fids parse`" | "passes it to `workflows start`" |
    | 1073 | "%s passes the repo root explicitly" (asserts the workflow has no such line) | "%s leaves the commit to `workflows start`, which passes the repo root" |
    | 2130 | "the Resume line calls `status resume`" | "the Resume line reads `resume` from `workflows start`" |
    | 2974 | "fids resolve and steps gate carry --issue" | "steps gate carries --issue, and `workflows start` resolves the FID" |
    | 3037 | "in the true block, with a Route for every exit" (checks neither) | "%s: `workflows start` recovers ISSUE_ID from the branch, with a line for every route" |
    | 3060 | "from `fids design`" | "from `workflows start`" |
    | 3489 | "through status route" | "through workflows start" |

    The plan quotes some of these old names in its task 4 UPDATE line (625), not in `TEST FIRST`.
17. **Where:** `A/workflow-shape.test.ts:3206`
    - False part: "only for a named issue"
    - Proof: the condition is `issue !== "" && workflow === "build"`, and `issue` can also be recovered from the branch (`recoverBranchFid`).
    - Since: this build.
    - Fix: "only when it has an issue"
    - Kind: text
18. **Where:** `A/question-option-format.test.ts:1144`
    - False part: "re-runs fids parse on the owner's answer file"
    - Proof: the body asserts `--answer-file="{SESSION_DIR}/owner-answer.md"`, a flag of `workflows start`.
    - Since: this build.
    - Fix: "… re-runs workflows start on the owner's answer file"
    - Kind: text
19. **Where:** `W/workflows.test.ts:419`
    - False part: "--lock-held checks the lock is ours"
    - Proof: the body expects exit 2 for `--lock-held` and `--token`, because the flags are gone; the same session gets its token back without them.
    - Since: this build.
    - Fix: "the same session gets its own lock back; --lock-held and --token are refused"
    - Kind: text
20. **Where:** `W/workflows.test.ts:437`
    - False part: "--branch refuses a checkout on another branch (exit 15)"
    - Proof: the body expects exit 2 for the unknown flag `--branch`.
    - Since: this build.
    - Fix: "--branch is refused as an unknown flag (exit 2), taking no lock and making no worktree"
    - Kind: text
21. **Where:** `W/workflows.test.ts:7969`
    - False part: "the checkout it would adopt"
    - Proof: the refusal is for a main checkout already on `feat/{fid}` under `--worktrees` (`W/worktrees.ts:2309`), where setup makes a worktree and adopts nothing.
    - Since: this build.
    - Fix: "exits 3, not 7, when the setup refuses a main checkout already on feat/{fid}"
    - Kind: text
22. **Where:** `W/worktrees.test.ts:124`, `:156`, `:205`
    - False part: "serena-check refuses"
    - Proof: no such verb exists any more; the tests call the function `serenaWorktreeCheck`.
    - Since: this build.
    - Fix: "the language-server check refuses …"
    - Kind: text
23. **Where:** `W/progress.integration.test.ts:556`
    - False part: "the ship base-check regression guard gate"
    - Proof: the test now gates `--step=ship-verify-pr`. (The line it expects, "Step 3/11 Base Check", comes from `--progress-number=3`.)
    - Since: this build.
    - Fix: "accepts a ship gate whose --progress-number names a later step"
    - Kind: text (minor)
24. **Where:** `E/render/trackers.test.ts:378`
    - False part: "The wired-only Step 1 call"
    - Proof: the call renders under `none` too; only `--post` is wired-only.
    - Since: this build.
    - Fix: "The wired-only flag of the Step 1 call: `--post` writes the tracker."
    - Kind: text (minor)

#### Unsure

- `E/commands/comply.ts:130` "the final commit before ship": with `headSha` set, the rule reads the subject of ship's squash (`GraderInput.headSha`, "ship's squash"). Missing: I did not read which callers set it.
- `W/worktrees.ts:7` and `:2304` "left in progress for `bkit branches rebase`" and "run `bkit branches rebase`, then re-run setup": true for the bare `worktrees setup`. Inside `workflows start`, `finishRebase` finishes the rebase itself. Missing: whether the header should name both.
- `W/tracker.ts:893` "One terminal judgement for every tracker … the name is never read": `isTerminalStateName` (`:904`) is a second judgement that reads the name. The sentence sits on `isTerminal`, for which it is true.
- `E/render/hosts.test.ts:1343` "standalone ship cd": ship's `cd` line is now the start-row line every workflow has. Missing: what "standalone" was meant to name.

Outside my part: `.bkit/instructions.md:7414-7415` still holds `worktrees serena-check` text, probably in a `retired` block; not checked.

#### Coverage

- `engine.diff`: 756 added lines, all read.
- `tests.diff`: 2,084 added lines, all viewed. As the brief says, only comments and test names were checked, not test logic.
- Nothing was run: each proof is from reading the code, not from a test run.
- No tool call was refused. This report is the only file changed in the repository.
