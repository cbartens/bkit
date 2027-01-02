## Session Prompt — this run's, newer than everything below

Here is your task: finish the build of issue #1305 — After compaction, re-read rules, workflow and input on all hosts, https://github.com/cbartens/bkit/issues/1305. First a short setup check: `node --version`, `pnpm -v`, `vale --version`, `ls .husky/_/pre-push`, and the content of `.bkit/.unavailable` if that file exists. If a tool is missing, stop and say so. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

I pushed your branch for you. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1305-compaction-re-read:refs/remotes/origin/feat/1305-compaction-re-read dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1305-compaction-re-read` must print 481ae109507fe6971d1a9554bf64ec96c7369aab. If it does not, stop and say so.
2. `git switch -c feat/1305-compaction-re-read --track origin/feat/1305-compaction-re-read`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Create the file `.git/bkit-outbox/manage/1147/active` in this clone with exactly one line, `1305-compaction-re-read`. It tells bkit that this copy belongs to the managed run (owner, "Q104 A"). It is never committed. Write it again after any change of machine.
5. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1305` and work through it. The feature id is `1305-compaction-re-read`. If `fids parse` calls this message ambiguous because it links other issues, the issue is #1305. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.

**Where it stands.** The owner's computer built this until 2 January 2027, 00:16 UTC. That worker is closed, and you are the only writer now. The plan `docs/plans/202612/1305-compaction-re-read-plan.md` has two task groups, and both have passed their checks. No task is open. The check of the whole build was cut off at its start: `build-plan-verify-holistic-1-2.md` is an empty stub and counts as not run. So resume at Step 10, Plan Verify Holistic, attempt 2, by the workflow's own resume route. Do not write the code again.

- **First of all** run `git merge origin/dev --no-edit`, so that the whole-build check covers the merged code. A trial merge today had conflicts in `.bkit/version` and `scripts/gate/bkit-text-ceiling.json` only. Take `origin/dev`'s copy of both, then `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and the graph refresh. For a conflict in code, a workflow or a test, run `@bkit-ship-conflict-resolve`; if that cannot settle it, stop.
- **Word limit, approved by the manager (`.agents/rules.md`, up to 250 words for one issue):** the workflow text of this branch is about 247 words above `dev`. After the merge, stage the files and run `pnpm bkit:text:ceiling update --manager-issue 1305 --reason "re-read rules, workflow and input after a compaction (#1305)"`, then the command it prints. This covers workflows up to 59455 words, and no raise for rules or prompts. If the count is higher, stop and report it.
- After the merge, `docs/*.jsonl` must equal `origin/dev` plus this branch's own rows. Harvested rows of `.bkit/friction.jsonl` must not come back.
- For the build summary, later: the live probes stop at the start of Step 8, and the message names `/bkit-manage` while the command is `/manage`.
- Run no live probe of a host: they cost the owner money, and they are done.

**Questions.** When the workflow reaches the plan review (`PLAN_REVIEW`), check that `Sensitive-file changes` names every protected file the tasks edit, push the plan, post an issue comment and end your turn. The same holds for every question the workflow asks a person: show it word for word. Never record an answer yourself. I record it on the branch and send you the commit. Then:

- Commit only your own `engine-call` rows in `status.jsonl`, fetch, and run `git merge --no-edit origin/feat/1305-compaction-re-read`. No restore, stash or reset.
- Read the answer with `bkit decisions answers` and go on.
- Never extend an approved `Sensitive-file changes` list: that cancels the approval.

**Already approved by the owner:**

- Pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are on the branch ("Q18 A", https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870). Do not change that file. I remove the lines before the code lands.
- Your own checks may add fix tasks, within limits (decision `1206-builds-may-add-fix-tasks-within-limits` in `docs/decisions.jsonl`, by the owner): only in files already approved for this issue, plus test checks tied to text that the plan removes, each replaced by an equal one. No check loosened, no exit code beyond the signed plan. Name every fix task in your closing comment.
- The plan and its questions: every answer so far is recorded on the branch. Read them with `bkit decisions answers`. Nothing else is approved.

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer. If a gate is red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

**Pushing:**

- Push after the plan step is settled, after each finished task's commit and after the passed task group: `git push origin feat/1305-compaction-re-read`, alone in its command. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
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
- Whenever you stop, for any reason, first post an issue comment on #1305 titled "Cloud build stopped" that says why. I see your pushes and comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

## Issue description — oldest

Filed on the owner's go, 2026-12-21, as the follow-up to a gap left by [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947). Found while rescoping [#1304 — Keep manager rules through compaction and trim its prompt](https://github.com/cbartens/bkit/issues/1304).

**Scope, set by the owner on 2027-01-01** in [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441): change only the fixed text that an agent gets after its chat is compacted, on the three hosts that already deliver such a message (Claude, Codex and OpenCode). Whether Cursor and Antigravity can get one is checked later in [#1443 — Check again: can Cursor and Antigravity remind agents after compaction?](https://github.com/cbartens/bkit/issues/1443). The issue title still says "input" and "all hosts"; commits and plans quote it, so it stays.

### Problem

When a host compacts a chat (summarises it to free up room), the summary replaces everything the agent had read. On Claude, Codex and OpenCode a hook then tells the agent to read `.agents/rules.md` again. That reminder names only the rules file. A chat running a `/bkit-*` workflow also loses the workflow's own steps and can lose its place in the run, and nothing tells it to get them back.

- Claude puts back the start of the command by itself, but not all of it. In a build worker chat compacted on 2026-12-24, it put back 59,990 of the 127,710 characters in `.claude/commands/bkit-build.md` and stopped inside Step 4.
- By size, the installed Claude copies of `bkit-debug.md` (79,928 characters) and `bkit-ship.md` (72,847) would be cut too. `bkit-design.md` (60,589) and `bkit-plan.md` (59,948) sit right at that size.
- After 70 Claude compactions in 9 workflow chats (19-21 December 2026), the agent read the rules again within its first 5 tool calls 61 times. It opened any part of the workflow file again at most 42 times, and never read the whole file in one read.
- What Codex and OpenCode put back has not been measured.

So after a compaction an agent can carry on from a summary of its steps.

### Outcome

After a compaction on Claude, Codex or OpenCode, the agent is told to:

1. read `.agents/rules.md` again
2. read the workflow file it is running again, to its last line, when it is running one
3. find its place in the run's own record, and carry on from there without first running Steps 1-2 again

The run's own record is what `bkit status resume` prints for the step workflows, and the manager notes for `/bkit-manage`. All three hosts send the same fixed text.

### Success criteria

- On Claude, Codex and OpenCode, a chat gets one fixed message after each compaction. It tells the agent to re-read the rules file and, when it is running a `/bkit-*` workflow, to re-read that workflow's file to its last line and find its place in the run's record.
- A chat running no workflow gets the same message, and only the rules part applies to it.
- The text is shown working on a live Claude Code, Codex CLI and OpenCode, not only by unit tests on a sample payload.
- `.bkit/core/.bkit/providers.md` § Rules-read advisory describes the wider message, says that Cursor and Antigravity get no message after a compaction, and has no stale line about either.
- Nothing else changes: no new hook, hook registration, saved state, environment variable or engine code.

### Constraints and non-goals

- Change only the text in `.bkit/core/hooks/session-rules-advisory.js` and `.bkit/core/hooks/preflight-rules.sh`. Delivery stays as it is.
- Point to the files already on disk. Save no copy of the workflow prompt in a run's logs: a copy is large, is committed to git, and goes stale when `dev` changes the workflow during a run.
- Do not ask for the run's input file (decision `1305-reread-rules-workflow-then-run-record`). Mostly subagents read it, and their dispatch names it. It is also large: build inputs have a median of about 45,000 characters, ship inputs about 167,000.
- `/bkit-manage` also carries the same rule in its header, planned in [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073). Neither issue waits for the other.
- Not in scope: Cursor and Antigravity (#1443 above).
- Not in scope: counting compactions ([#1301 — Warn and stop when the manager chat is compacted too often](https://github.com/cbartens/bkit/issues/1301)) and compaction thresholds ([#1132 — Support and document Antigravity auto-compaction settings](https://github.com/cbartens/bkit/issues/1132), [#690 — Determine context window and compaction options by host](https://github.com/cbartens/bkit/issues/690)).

### Open questions

None. The owner confirmed the exact wording of the message on 27 December 2026 (plan Q2, option A).

- Plan: `docs/plans/202612/1305-compaction-re-read-plan.md`
- Design: `docs/plans/202612/1305-compaction-re-read-design.md`. It covers more than this issue builds. Where the two differ on scope, the plan wins.

### Smallest fix

This issue is the smallest fix: add fixed text to the shared after-compaction message. It reaches Claude, Codex and OpenCode with no new state.

It leaves out naming the exact files, and it leaves out Cursor and Antigravity. It gives up certainty when the summary does not say which run the chat was on.

### How it was found

The workflow-file gap was seen on a real run: the build worker for [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127) in the managed run of 2026-12-24, measured from its Claude chat log.

### References

- [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947)
- [#1304 — Keep manager rules through compaction and trim its prompt](https://github.com/cbartens/bkit/issues/1304)
- [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073)
- [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441)
- `.bkit/core/.bkit/providers.md` § Rules-read advisory
- `.bkit/core/hooks/session-rules-advisory.js`, `.bkit/core/hooks/preflight-rules.sh`

## Issue comment — posted 2026-12-25T16:43:03.000Z

**Q152 — [#1305 — After compaction, re-read rules, workflow and input on all hosts](https://github.com/cbartens/bkit/issues/1305): may the after-compaction message carry run-specific text?**

**Background.** #1305's design (`docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md` on `feat/1305-compaction-re-read`) makes each host deliver one message after a compaction, meaning the host shrinking the chat into a summary. The message names the exact files to re-read: `.agents/rules.md`, the host's installed workflow file and the run's input file, with the run's feature id, run number and two line counts. `bkit workflows start` builds the message from values the engine itself has checked, never from issue or user text (design D3).

**Why only you can decide:** your decision `700-session-start-rules-read-advisory` says the rules reminder is one fixed sentence that never carries issue or user text. This design departs from that, and departing from an owner decision goes to you (`Decision order` step 1).

- **A) Allow engine-checked values only.** The agent gets its exact files even when the summary has lost the run. The reminder is no longer fixed text, but it still never carries issue or user text. The plan names the departure again in its `Sensitive-file changes` entry for `session-rules-advisory.js`.
- B) Keep the fixed text: only the generic sentence "if you are running a /bkit-* workflow, re-read its workflow file and input file too". Nothing new goes into the message, but the agent has to work out its run from the summary, which is the failure this issue exists to fix.

**I recommend A** (`Decision order` step 6, goal `Runs finish unattended`; step 2 keeps decision 700 for everything except values the engine has checked).

**Meanwhile:** the design is in a manager unstick (episode 1 of 2). Its end-of-run summary failed because the live spike, the step that tested the design's claims on real hosts, disproved four of the first draft's claims about Cursor and Antigravity. The design was then rewritten around that evidence. No owner action is needed for that part.

**What it holds up:** #1305's design landing, and its three plans.

```text
Q152 A
```

## Issue comment — posted 2026-12-25T16:51:26.000Z

**Q153 — [#1305 — After compaction, re-read rules, workflow and input on all hosts](https://github.com/cbartens/bkit/issues/1305): accept the reviewed design over the spike's FAIL?**

**Background.** The design's live spike tested its claims on real hosts. It disproved four first-draft claims: Cursor doesn't re-fire `sessionStart` after `/compact`; Cursor's `preToolUse` runs only for shell calls; the Cursor CLI also runs Claude's hooks, which wipe the Cursor chat's run record; and Antigravity's step counter never drops at a compaction. The review then rewrote the design around that evidence (`design-v3-organised.md` D4, D10, D11, D23, D27). The design's own verdict is now PASS.

The end-of-run summary still fails, because of how the engine scores a spike FAIL. `summary.ts:716-746` clears it only when the later review-apply verdict is exactly PASS, and this run's was CONCERNS because one optional review item was left out. So the FAIL comes from the scoring rule, not from a stale design. The manager diagnosis (`manager-diagnose-1.md`, unstick episode 1 of 2) found no route to a true PASS in this run. Step 7 runs once, a resume would skip the failed summary, and a re-run spike can't pass while the Cursor and Antigravity desktop-app checks need a person.

**Why only you can decide:** accepting work past a failed gate is yours (§ Manager Rules, `Owner-only questions`). You decided the same case on #397 (decision `397-owner-accepts-reviewed-v3-design-over-spike-fail`): you accepted the reviewed design over its spike FAIL, with no re-run.

- **A) Accept the reviewed design (v3) as it is.** The worker ends the hand-off as declined (`workflows fail --escalate-declined`), finishes the failure route, and moves v3 to its proper place with `bkit workflows promote`. I record your decision row (modelled on 397) and land the design on local `dev`. Before landing, one overclaim gets corrected: `design-v3-organised.md:146` says Cursor `postToolUse` delivery is proven for `/compact`, but the spike proved it only before any compaction. That becomes an explicit build Task 0 check.
- B) Re-run `/bkit-design #1305` as run 2. It costs a full design run, and its spike still can't reach PASS for the same desktop-app reasons.
- C) Fix the summary engine first (a separate issue), then re-run.

**I recommend A** (`Decision order` step 2: your #397 decision is the same case; step 5: B and C spend a full run and still end at CONCERNS).

**Separately:** the engine's scoring rule is a real bug. Its docs disagree (`.bkit/core/.bkit/workflows.md:800` and `:950` say a spike FAIL answered by the review is a concern, not a failure). The worker records it as a failures row, `design-summary-spike-fail-needs-apply-review-pass`, as the rules require for every discovered bug. Filing it as an issue would be a separate proposal.

Q152 (whether the message may carry run-specific text) is still open and independent of this question.

**What it holds up:** #1305's design landing, and its three plans.

```text
Q153 A
```

## Issue comment — posted 2026-12-26T04:14:50.000Z

## Design revision: the after-compaction message is now fixed text

The owner answered two questions in the manager chat on 26 Dec 2026:

- **Q152 B** ("q152 - I'd prefer fixed text", https://github.com/cbartens/bkit/issues/1305#issuecomment-8071398172): the message after a compaction stays fixed text, as decision `700-session-start-rules-read-advisory` requires. It carries no feature id, run number, line count or path built per run.
- **Q153 A** (https://github.com/cbartens/bkit/issues/1305#issuecomment-8071563634): the reviewed design is accepted even though the spike scored FAIL.

The design was edited in place: `docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md`, promoted to `docs/plans/202612/1305-compaction-re-read-design.md` on branch `feat/1305-compaction-re-read`. It is not on `dev` yet. The newest text wins over the earlier design comments.

### Changed

- **The message:** every host's compaction route sends one fixed text. It is today's rules sentence plus "If you are running a /bkit-* workflow, read its workflow file and the run's input file again too, each to its last line, continuing from where a read stops early." It replaces today's constant in both `session-rules-advisory.js` and `preflight-rules.sh` (new D31).
- **Success criterion 1, Narrative, Process Sketch:** they now describe one fixed message. A chat with no workflow gets the same text; the workflow sentence is conditional (D13).
- **Success criterion 3:** the Antigravity App fallback gives the owner the same fixed message to send after `/compact` (D15, WS-12).
- **Cursor delivery status (the delivery table and D10):** the design used to say the Cursor `postToolUse` route was proven for `/compact`. That was wrong. Spike C6 proved delivery only on turn 1, before any compaction. Build Task 0 check 2 now runs the whole path after a real `/compact` and after an automatic compaction (`preCompact` re-arm, then `postToolUse` delivery, then a full re-read) before any Cursor delivery code. If it fails, the surface is recorded as "no route" (WS-8).
- **New build Task 0 check 5:** on each host with a route, after a real compaction, does a chat running a workflow re-read its workflow and input files to the last line, given the fixed text? The spike's C3 runs gave exact paths, not this text (WS-7, WS-11).
- **D4:** JS hook writes still keep the keys they don't own, now to protect `compactedAt`, `agCheckpoint` and `agOffset`. The shell half (write the host record only when no record exists) is dropped.
- **D8:** the message says to read to the last line. It gives no line counts.
- **D17:** subagents get the same fixed message. The text names no run, so no subagent is told its parent's run (the purpose of Q5). There are no per-host subagent checks.
- **D19, D26, D20:** the re-read size estimate and the 40% warning stay. They are reported as `rereadEstimate` (`rereadTokens`, `window`) in the output of `workflows start` and `steps finish`. No `status.jsonl` field.
- **D24:** the Bats test now covers the new shell code (the constant, the skip under Grok, the off switch). There is no shell reader any more.
- **D27:** the skip when Claude-compat runs under Grok stays. Without it, Claude's preflight wipes the Cursor chat's re-arm and sends a second startup line.
- **Data Model:** the only new keys are `compactedAt`, `agCheckpoint` and `agOffset`. The message is never stored.
- **Architecture, Components, Reuse, Flows:** the engine writes no hook state. The flows are renumbered: Flow 1 is the estimate, Flow 2 delivery, Flow 3 the App fallback, Flow 4 the live checks (was Flow 6).
- **Sensitive-file changes:** the list is cut to the constant, merge-on-write, the `compactedAt` merge, the skip under Grok, the off switch, the Antigravity stand-in, the read-guard reset and the new Cursor driver plus its registrations. The engine's per-chat state writes are gone.
- **WS-1:** records Q152 B and Q153 A. Settled questions 3, 5, 6 and 7 stand.
- **WS-4:** renamed "Engine re-read size estimate"; now requires only WS-1.
- **WS-9:** requires WS-1, WS-2, WS-3 and WS-8 (WS-4 dropped from it).
- **WS-11:** requires WS-1, WS-2 and WS-10 (WS-4 dropped from it).
- **WS-12:** requires WS-2 (was WS-4).
- **WS-7:** requires WS-2 to WS-5 (WS-6 dropped from it).
- **P-1** covers WS-1, WS-2, WS-3, WS-4, WS-5 and WS-7.

No task or workstream was renumbered. Removed numbers are left as gaps.

### Dropped

- **D1, D2, D3, D5:** the record the engine wrote per chat, the composed message, the run-specific text and the three reader outcomes. Q152 B rules out run-specific text.
- **D6, D7, D28, D29:** clearing the record, refreshing it, its 12-hour age check and its 3000-byte budget. With no record there is nothing to clear, refresh, age or size.
- **D9, D14:** the rules for which checkout and which input path go into the message. The message names no path.
- **Open question 1:** answered by the owner (Q152 B).
- **Settled question 2 (the Codex subagent outcome), WS-6 and old Task 0 check 5 (Codex subagent compaction):** the fixed text cannot tell a Codex subagent its parent's run, so the check is no longer needed.
- **Settled question 4 (naming `/bkit-auto`):** the fixed text covers any `/bkit-*` workflow.
- **`hostChat` `confirmed`, the Cursor chat confirmation via `CURSOR_CONVERSATION_ID`, `rereadRecord` and `rereadClear`:** these existed only so the engine could write the record.
- **Key edge cases** about the record (several workflows in one chat, parallel workers, engine and hook racing, an unconfirmed chat, an unreadable record, paths the shell cannot carry, abandoned runs, removed worktrees, debug input naming): none of them apply without a record.
- **Trade-offs** for D1, D2, D3, the shell host write and the unconfirmed chat: their decisions are gone.

### Unmet issue requirements (left open, no new mechanism)

- The issue says a workflow chat is told to re-read "its own host's copy of the workflow file". The fixed text cannot name that copy.
- The issue says a chat running no workflow is asked to re-read only the rules. It now gets the same message with a conditional workflow sentence.
- An agent whose summary lost which run it was on cannot follow the second half of the message. The issue's `Smallest fix` accepts this.

Please review the revision.

## Issue comment — posted 2026-12-26T04:25:09.000Z

## Design revision 2: landing review fixes

These are the fixes from the landing review of the fixed-text design. Both copies were edited and stay identical: `docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md` and `docs/plans/202612/1305-compaction-re-read-design.md`. They are on branch `feat/1305-compaction-re-read`, not yet on `dev`. The newest text wins over https://github.com/cbartens/bkit/issues/1305#issuecomment-8084296585.

### Changed

- **D27, Flow 2, the Key Edge Case, WS-3 and the Bats test:** Grok runs Claude's hooks as well as Cursor's. Under Grok (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset), Claude's shell hook now still sends its startup rules line and skips only the state-file write. The earlier version sent nothing. Grok runs `.cursor/hooks.json` only when `cursor_hook_entries` is on, and it is off by default. So in a normal Cursor CLI chat in a repo that also installs Claude, Claude's hook sends the only startup rules line, and suppressing it would have left the chat with none. When hook entries are on, the chat gets the line twice, which is accepted. The Bats test now checks that the line is sent and the state file is left byte-identical.
- **Task 0 check 5 (Flow 4.5) and new WS-13 "Fixed-message live check":** check 5 now runs before WS-2 and before any delivery code. It uses a throwaway hook that sends the fixed text on Claude Code, codex-cli, OpenCode and Antigravity CLI. It adds a Claude subagent case: when a subagent's own context is compacted (`SessionStart` compact with `agent_id`, spike C19), does it carry on with its task instead of starting a workflow? If check 5 fails, the result goes into `providers.md` and the build stops for the owner (through the manager in a managed run). Checks 1 and 2 cover the Cursor surfaces with the fixed text (WS-8). The Antigravity App is covered only if check 3 finds the `CHECKPOINT` record, in the same session (WS-10). Otherwise the App relies on the fallback line the owner sends, which no hook delivers. WS-2 now requires WS-1 and WS-13. WS-7 requires WS-13. P-1 covers WS-13.
- **D12, the Reuse row, WS-5 and the Sensitive-file list:** the OpenCode 2.x read-guard reset moves into the OpenCode driver's own managed block (`.bkit/core/.opencode/plugin/bkit-readguard.js:32-71`). That block also splices `session-rules-advisory.js`. `readguard-engine.js` stays unchanged, because the Claude, Codex and Cursor read guards splice it without `session-rules-advisory.js`.
- **D26, D20, Flow 1, WS-4 and SC6:** the re-read size warning now estimates the workflow file from its packaged source, `.bkit/core/workflows/bkit-{workflow}.md`. Every host's installed copy is rendered from it. The warning goes to stderr only, and `providers.md` § Context compaction describes it.
- **New D32, SC3, the Data Model rules and WS-1:** the Antigravity stand-in's claim stays a separate `<conversation id>.ckpt-<index>` entry in the existing state dir. This departs from grill Q3 ("no new storage beyond the existing state file"), which was a manager answer, and SC3 now says so. A claim inside the state file is not atomic, because the file is rewritten in place: spike C15 saw three parallel first calls all deny when the store was unlocked. WS-1 asks the owner to confirm the departure.
- **D17:** corrected. Codex subagents carry their own `agent_id` (spike C17, settled). Whether a subagent's own compaction fires `SessionStart` is unsettled (C18, blocked).
- **Risks, unmet requirements:** added one more. Cursor (D10, D23) and Antigravity (D11) deliver the message after the next tool call, not "before its next action".

### Dropped

- **D19:** the exported map from each host to its installed workflow file, and the test that the router table matches it. The size estimate now reads the packaged source, so nothing needs the map.
- **`rereadEstimate`:** the output field on `workflows start` and `steps finish`, the change to their output contract, and the `docs/observability.md` rows for it. The agent takes no action on the estimate, so a stderr line is enough.
- **Looking up the host from the run's `runtime-resolved` row:** not needed once the estimate uses the packaged source.
- **The reset in `readguard-engine.js`:** moved to the OpenCode driver's block, as above.

### Not done

Correcting the four deferral rows that still describe the dropped run record: `1305-windows-state-dir-mismatch`, `1305-hook-text-catalog-rules-advisory`, `1305-reread-from-current-step` and `1305-bkit-manage-reread-line`. `bkit ledgers append` refused it with "the design orchestrator does not write deferral rows (orchestrators: build, ship, utility)". The corrected rows are prepared and waiting for an allowed writer.

Please review the revision.

## Issue comment — posted 2026-12-26T04:26:19.000Z

## Design revision 3: the manager settles the Antigravity claim-entry departure

This follow-up changes both design copies, which stay identical, on branch `feat/1305-compaction-re-read`. The newest text wins over https://github.com/cbartens/bkit/issues/1305#issuecomment-8084473568.

### Changed

- **D32 and WS-1:** the Antigravity claim entry, `<conversation id>.ckpt-<index>`, departs from grill Q3. Q3 was a manager assumption, not an owner decision. The manager settled the departure on 26 Dec 2026, by `Decision order` steps 1 and 3. Step 1: a claim kept inside a file that is rewritten in place is not atomic. Step 3: spike C15 saw three parallel first calls all deny. The build therefore has no owner stop for it (goal **Runs finish unattended**). WS-1 no longer asks the owner to confirm it.
- **Architecture:** it now says the only new files are those short-lived claim entries, in the existing state dir.

### Dropped

- **The owner confirmation of the D32 departure in WS-1:** the manager settled it instead.

## Issue comment — posted 2026-12-26T04:30:32.000Z

**Design landed on local `dev`** as `d470d0d3a` (not pushed yet), as part of [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094).

- **Design:** `docs/plans/202612/1305-compaction-re-read-design.md`. After a compaction, every host sends one fixed message: the rules sentence plus one conditional sentence to re-read the running workflow's file and the run's input file. It carries no run-specific values.
- **Owner decisions** (now in `docs/decisions.jsonl`):
  - `1305-owner-accepts-reviewed-v3-design-over-spike-fail` (Q153 A)
  - `1305-compaction-message-stays-fixed-text` (Q152 B)
- **Landing review:** two rounds. The first found one HIGH problem: the Cursor CLI's startup rules line would be lost in its default setup. It also found five MEDIUM problems. All six are fixed, and round 2 passed.
- **Left for wave end:** four deferral rows still describe the dropped per-chat record. The design workflow may not append deferral rows, so the wave-end deferrals update corrects them.
- **For the plan:** settle WS-8's failure action for the Cursor fixed-text check, which should match WS-13's stop for the owner. A one-blank-line difference between the canonical design and `design-v3-organised.md` is cosmetic.

Next: `/bkit-plan`.

## Issue comment — posted 2026-12-26T05:49:36.000Z

## Plan revised after the landing review

The plan at `docs/plans/202612/1305-compaction-re-read-plan.md` changed on branch `feat/1305-compaction-re-read` in commit b17095df4 (range 696e8311b..b17095df4, not yet on `dev`). The manager's landing review asked for these changes:

- **Task 11 (Antigravity stand-in tests):** six of its ten new tests would have passed on today's code, so the build would have paused on each one as unproven. Each test now starts with a working case that fails today: one deny with the fixed text, or `agOffset` / `agCheckpoint` written. Then it runs the original negative case. The six TEST FIRST red reasons and their test-matrix rows are updated. The task still has 10 tests.
- **Task 15 and settled Q5 (where the line to send after `/compact` appears):** the line goes in the tracker comment when that comment posts. When it is not posted (tracker `none`, which is the default, or a failed post), the progress line carries it, so the owner always sees it. Task 15 gains that branch, a new test that fails today and a matrix row. The Q5 assumption and the Alternative Approaches entry are updated, and a corrected `plan.questions` row was appended to the run's status log.
- **Task 5 (Claude off-switch test):** the test now also checks that the default sends the wider message. Its name, red reason and matrix row are fixed to match.
- **Q1 (where the Antigravity check lives):** the answer is unchanged (the Antigravity read guard). The reason is corrected: the parts test does not rule out the shared helper. The real reasons are that the helper is copied into 12 drivers on all five hosts, would need the rules-advisory part copied into all of them, and is also edited by #1290 — Guard hooks: refused reads, host plan files, Codex subagent retries (https://github.com/cbartens/bkit/issues/1290). Corrected rows were appended to `docs/decisions.jsonl` and the status log.
- **Task 1 (live check):** it now also covers a Claude main chat running no workflow, next to the subagent case.
- **Sensitive-file changes:** `.bkit/core/engine/commands/workflow/steps.ts` was added. Like every other entry, it is not approved.
- **Tasks 3 and 4:** these are the two desktop-app checks, which a person must run. They are now stated as one owner stop.

No task was renumbered or dropped. The plan check reports 0 problems. Q2 (message wording) and Q3 (who runs the desktop checks) are still open for the owner. Please review the revised plan.

## Issue comment — posted 2026-12-26T05:51:40.000Z

Answered: A One stop in Group 1, by owner, 2026-12-26

**Q158 — [#1305 — After compaction, re-read rules, workflow and input on all hosts](https://github.com/cbartens/bkit/issues/1305): will you run the two desktop-app checks yourself, in one stop?** (plan Q3, `docs/plans/202612/1305-compaction-re-read-plan.md:284`)

**Background.** The build first checks each host live before writing its code (Group 1). An agent can run the four command-line hosts itself: Claude Code, Codex CLI, OpenCode and the Antigravity CLI. Two surfaces need a person at a desktop app: the Cursor IDE and the Antigravity App. The live spike showed why this matters. Four claims made without running the real app turned out to be wrong.

**Why only you can decide.** Option B drops part of two success criteria, which is a scope change. Only you can run the apps.

**Options:**
- **A) One stop in Group 1:** the build pauses once and gives you exact steps for both checks (Tasks 3 and 4 share the stop). You run them, and the build carries on. Success criteria 2 and 3 stay as written.
- B) Skip both: the build records the Cursor IDE and the Antigravity App as "not checked live", with the fallback line and a deferral row. The run finishes unattended, but the Cursor IDE half of success criterion 2 and the App half of success criterion 3 are no longer met.

**I recommend A** (`Decision order` step 1: B is a scope change; goal `Quality code out`: a route claimed for a surface nobody ran is the false claim the spike caught four times). It costs one stop of a few minutes in each app.

**Information, no answer needed:** the plan's Q2 (the exact message wording) defaults to A: the same sentence without the apostrophe in "run's", because the apostrophe would break the single-quoted text in the shell hook. You'll see the exact text in the plan's confirmation box at plan review.

**What it holds up:** nothing yet. The #1305 build waits behind #1290, which changes the same hook files. Answering now means the build's Group 1 stop is the only one.

```text
Q158 A
```

## Issue comment — posted 2026-12-26T05:54:22.000Z

**Plan landed on local `dev`** as `b568102ff` (not pushed yet), as part of [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094).

- **Plan:** `docs/plans/202612/1305-compaction-re-read-plan.md`, with 4 groups and 18 tasks. The plan format check found no problems.
- **Landing review:** two rounds.
  - Round 1 found six Task 11 tests that would already pass on today's code. Each now starts with a case that fails today.
  - The after-`/compact` line now also reaches the owner through the progress line when no tracker comment posts. This was settled by the manager: `Decision order` step 1 keeps success criterion 3, and step 6, goal `Fewer tokens`, covers the normal posted case.
  - Round 2 passed.
- **Size check:** every task traces to a success criterion or a design safeguard. Nothing builds the dropped per-chat run record or run-specific message text.
- **For plan review at build start:**
  - Every protected file is listed under `Sensitive-file changes`, and none is approved yet.
  - Q2 (the exact wording) defaults to A.
  - Q158 (who runs the two desktop-app checks) is open above.
- **Build order:** after [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290), which changes the same hook files.

## Issue comment — posted 2026-12-26T07:46:37.000Z

## Design and plan revised: find the run's place instead of re-reading its input file

The owner asked for this on 2026-12-26 (decision `1305-reread-rules-workflow-then-run-record`). It is committed on local `dev` as `5db1abf33`, with the decision rows in `b7636008a` (not pushed yet). Where earlier comments here ask the agent to re-read the run's input file, this one wins.

**The rule after a compaction, the same for every `/bkit-*` workflow, `/bkit-manage` included:**

1. Read `.agents/rules.md` again.
2. Read the workflow file again, to its last line.
3. Find the place in the run's own record (`bkit status resume`, or the manager notes for `/bkit-manage`) and carry on from there without first running Steps 1-2 again.

**Proposed message (plan Q2, wording still to be confirmed at plan review):**

```text
[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.
```

**Why it says "without first running Steps 1-2 again":** each workflow's **Resume** rule is written for a new chat, so it starts with Steps 1-2. A compacted chat still holds its own lock, and Step 1 would stop on it (`locks acquire` exits 8 when the run stepped within the last 30 minutes). Other finished steps are not ruled out, because `status resume` sometimes points back at one on purpose: after a build's Step 8 it prints 8 again, since Step 8 picks the next step.

### Changed

- **Success criteria 1 and 4, Narrative, Process Sketch, Concrete Example:** the three steps above. The example now compacts in Step 8, where `status resume` prints 8.
- **Edge cases:** new rows for the run's own lock, for `status resume` printing a finished step, and for a workflow with no status log (`/bkit-auto`).
- **Q2:** new text. Option B is now "stop after the workflow file".
- **Tasks 1-4 and 13 (live checks):** the agent must read the whole workflow file, run `status resume` and carry on without first running Steps 1-2 again. The test chats get a status log to resume from.
- **Tasks 5 and 11:** the tests look for the new wording, and one Task 5 test is renamed.
- **Task 14 (size warning):** it adds up the rules file and the workflow file only. A build's re-read is about 43,500 tokens.
- **Design D8, D13, D26, D31 and workstreams WS-1, WS-4, WS-8, WS-13:** same changes.
- **This issue's description:** Outcome, success criteria and `Smallest fix` match.

### Renumbered

None.

### Dropped

- **Re-reading the run's input file:** mostly subagents read it, and their dispatch names it. It is also large (build median about 45,000 characters, ship about 167,000).
- **The old Q2 option B** (keep the apostrophe in "the run's input file"): the new text has no apostrophe.
- **The assumption about how the input file is named, and "a missing input counts as zero":** the size warning no longer reads that file.

### For the owner

- With the input file gone, only a build passes the size warning's 40% limit, and only on a context window below about 114,000 tokens. The warning is still in the plan (success criterion 6, Task 14).
- Decision row `1305-d26-reread-estimate-from-packaged-source` still mentions the input file. Only bkit's own ledger agents may change that row, so the next decisions update has to correct it.

**Checks:** the plan check reports 0 problems, and the message text is identical in both files. No code changed and no tests were run.

Please review the revised plan: `docs/plans/202612/1305-compaction-re-read-plan.md`.

## Issue comment — posted 2026-12-26T08:01:46.000Z

## Design and plan revised: the size warning is gone

The owner dropped it on 2026-12-26 (decision `1305-drop-reread-size-warning`). It is committed on local `dev` as `7c82a5c34` (not pushed yet). This follows [the revision from earlier today](https://github.com/cbartens/bkit/issues/1305#issuecomment-8087935808), which still had the warning in the plan. The message text and the three-step rule in that comment have not changed.

### Changed

- **Success criterion 6:** only the off switch is left. `BKIT_COMPACT_REREAD=off` restores today's rules-only message on every host.
- **Task 15 (the Antigravity line to send after `/compact`):** it no longer waits for Task 14. The `steps.ts` entry under `Sensitive-file changes` now covers this task only.
- **Task 16 (`providers.md`):** it states the cost as one plain line, about 43,500 tokens for a build. No engine code computes it.
- **Task 17:** it now covers `docs/testing.md` only, because there is no new log line to describe.
- **Task Group 4:** renamed to "Antigravity fallback line, docs and landing".
- **Decision rows:** `1305-d20-reread-warning-stderr-only` and `1305-d26-reread-estimate-from-packaged-source` are superseded. That also settles the note in the earlier comment about the second row still mentioning the input file.

### Renumbered

None. The plan now goes from Task 13 to Task 15, so existing references to Tasks 15-18 stay correct.

### Dropped

- **Task 14, design workstream WS-4 and the warning half of success criterion 6:** without the run's input file, only a build passes the 40% limit, and only when the context window is between 100,000 (the minimum) and about 114,000 tokens. The code and tests would serve a case that rarely happens.
- **Changes to `workflows.ts` and `docs/observability.md`:** only the warning needed them.

**Checks:** the plan check reports 0 problems. No code changed and no tests were run.

Please review the revised plan: `docs/plans/202612/1305-compaction-re-read-plan.md`.

## Issue comment — posted 2026-12-27T03:13:41.000Z

## Owner sign-off, 27 December 2026

The owner confirmed the acceptance scenario, the breaking changes, and the open questions and assumptions in `docs/plans/202612/1305-compaction-re-read-plan.md`. The plan is ready to build.

**Owner's answers:**

- **Q2, the message:** A. Use the text in the plan.
- **Q3, the two desktop-app checks:** A. The build stops once in Group 1, and the owner runs the Cursor IDE and Antigravity App checks.
- **Sensitive-file changes:** the changes listed in the plan are approved.
- **Choices the manager had made** (the settled questions and the design's Q1-Q7): accepted.

No task changed. The plan file edit is not on GitHub yet.

## Issue comment — posted 2027-01-01T07:50:41.000Z

## Plan cut down to the reminder text

The owner decided this on 1 January 2027, during [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441): keep only the fixed text that tells an agent, after its chat is compacted (summarised to free up room), to read its rules again, read its workflow file again and find its place in the run. It reaches Claude, Codex and OpenCode, the three hosts that already deliver a message at that moment.

The plan goes from 17 tasks to 5, and from 43 new or changed tests to 2. It is edited in place, on local `dev` and not pushed yet. The message itself is word for word the one the owner confirmed on 27 December 2026. Where earlier comments here describe more than this, this comment wins.

**What changes in the code:** the text of one constant in `.bkit/core/hooks/session-rules-advisory.js` and of its twin in `.bkit/core/hooks/preflight-rules.sh`. How the message is delivered stays as it is.

### Changed

- **Success criteria:** now five, covering the message, one fixed text in both files, a live check on three hosts, the docs, and "nothing else changes".
- **Task 1 (live check):** runs on Claude Code, Codex CLI and OpenCode. If an agent gets the text and does not follow it, the build stops for the owner.
- **Task 5 (the text):** changes the two constants and adds two tests.
- **Task 16 (`.bkit/core/.bkit/providers.md`):** describes the new text, and says plainly that Cursor and Antigravity get no message after a compaction.
- **Task 17 (`docs/testing.md`):** two rows instead of three.
- **Task 18 (landing):** refreshes the installed copies and checks that both a fresh install and an upgrade carry the new text.
- **Protected files:** two source files and their five generated copies. All of them were on the list the owner approved on 27 December 2026.

### Task numbers

The remaining tasks keep their numbers: 1, 5, 16, 17 and 18. They now form one group.

### Dropped

- **Tasks 2, 3, 9 and 10, the Cursor message:** Cursor delivers no message after a compaction today, so this needed a new hook that runs on every tool call. [#1443 — Check again: can Cursor and Antigravity remind agents after compaction?](https://github.com/cbartens/bkit/issues/1443) checks later whether Cursor has gained a usable event.
- **Tasks 4, 11, 12 and 13, the Antigravity message:** Antigravity has no compaction event, so the plan had to watch the chat's transcript file and refuse one tool call to get the message in. The same later issue covers it.
- **The owner's two desktop checks (Tasks 3 and 4, plan Q3):** they only tested Cursor and Antigravity.
- **Task 6, a safer way to write the hooks' saved state:** it protected new saved values that only the dropped parts used.
- **Task 7, skipping a state write when Cursor's CLI runs the Claude hook:** it protected only the Cursor message.
- **Task 8, clearing the repeat-read log on OpenCode 2.x:** it needed a new saved value, and the message works without it. See the limit below.
- **Task 15, the line in the compaction recommendation telling the owner what to send:** it was the fallback for Antigravity.
- **The off switch `BKIT_COMPACT_REREAD=off`:** going back to the old text means reverting the change.

### Limits to know about

- **OpenCode 2.x can show a mixed signal.** After a compaction, bkit's repeat-read hook can still add a note saying "use the earlier output" when the agent re-reads a file. This happens today as well. The agent still gets the lines, and the note tells it to re-read if the earlier output is gone. The earlier plan promised to remove this note.
- **Cursor and Antigravity chats, including a manager chat on Antigravity, still get no reminder after a compaction.**

### Please review

Christian, the three confirmation boxes in the plan are open again, because their text changed after you ticked them on 27 December. Please read the three 👤 sections and say whether they stand.

**Checks:** the plan check reports 0 problems. No code changed and no tests were run.

## Issue comment — posted 2027-01-01T11:30:23.000Z

## The owner confirmed the smaller plan, 1 January 2027

The owner answered "2 yes" in the chat of [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441), for the plan as described in [this comment](https://github.com/cbartens/bkit/issues/1305#issuecomment-8276336955).

- **The three boxes** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions) are ticked in `docs/plans/202612/1305-compaction-re-read-plan.md`.
- **The protected files** that the plan lists are approved again: the text in two hook files and their generated copies.
- **Cursor and Antigravity** get no reminder from this issue. The owner asked for a later check whether that gap has closed: [#1443 — Check again: can Cursor and Antigravity remind agents after compaction?](https://github.com/cbartens/bkit/issues/1443)

Commit `dede635c3` on local `dev`, not pushed yet. No task changed, and nothing is built yet.

## Issue comment — posted 2027-01-01T18:02:25.000Z

Answered: B.1 Fix now in `bkit-build.md`, by owner, 1 January 2027, 21:58 UTC

**Q126 — [#1305 — After compaction, re-read rules, workflow and input on all hosts](https://github.com/cbartens/bkit/issues/1305): after a compaction, a build that must not publish can forget that and push. May this issue fix it in the build workflow?**

**Background.** When a chat gets too long, the host replaces it with a summary. This is called compaction. The new message of this issue then tells the agent: read the rules and the workflow file again, find your place with `status resume`, and carry on without running Steps 1-2 first. But only Step 2 of `/bkit-build` works out whether the build may publish, and only Step 2 says that a question to you is still open. So both facts then depend on the summary.

**What can go wrong.** You start a build with `publish=false`, its chat is compacted, and the summary leaves that setting out. The workflow reads a missing value as "may publish", so the build pushes its branch and opens a pull request. Nobody has seen this in a live chat. Both reviewers found it in the code, and `status resume` does not print the value.

- **A)** Accept: leave it, and record the gap. **Cost:** a push that you had ruled out stays possible, and what is pushed to a public repository cannot be taken back.
- **B)** Fix now, in one of two ways:
  - **B.1** In `.bkit/core/workflows/bkit-build.md`: a chat that no longer knows the setting runs the command of Step 2 again before it pushes, and never pushes while the setting is unknown. It looks for an open question the same way. The message stays word for word as you approved it. **Cost:** a few more lines in one workflow file and two more tests.
  - **B.2** In the engine: bkit stores the setting, and `status resume` prints it and the open question. **Cost:** a larger change, because nothing stores the setting today.
- **C)** Stop the build. **Cost:** the finished message does not land.

**Recommended: B.1** — step 6 of `Decision order`: it is the smaller of the two fixes, and when the setting is unknown the build does not push.

**Why you decide:** you limited this issue to the text of two messages (`1305-reminder-text-only-on-three-hosts`, 1 January), and `bkit-build.md` is a protected file. B covers only that file for B.1, or only `status.ts` and `workflows.ts` with their tests for B.2, plus the generated copies.

**Meanwhile:** #1305 waits. The other builds go on.

## Issue comment — posted 2027-01-02T00:24:14.000Z

**Board size changed from L to M** (2 January 2027), after the [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441).

The audit cut the plan from 17 tasks to 5. The fix in `bkit-build.md` that the owner added with Q126 is counted in. Nothing changes for the running build.

## Plan — docs/plans/202612/1305-compaction-re-read-plan.md — last committed 2027-01-02T00:13:48.000Z

<!-- bkit:anchor
baseSha: d470d0d3a
baseRef: origin/dev
designPath: docs/plans/202612/1305-compaction-re-read-design.md
designBaseSha: 36fd28bc74199899191833d2d8428672d4d149bb
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Re-read the Rules and the Workflow File, Then Find the Run's Place, After a Compaction, on Claude, Codex and OpenCode — Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

When a host compacts a chat (replaces its history with a summary), the agent loses its earlier read of `.agents/rules.md` and of the `/bkit-*` workflow file it runs, and can lose its place in the run. Claude, Codex and OpenCode already deliver a fixed message after a compaction, but it names only the rules file (`.bkit/core/.bkit/providers.md` § Rules-read advisory, "After a compaction"). A build worker compacted on 2026-12-24 got back 59,990 of the 127,710 characters of `.claude/commands/bkit-build.md` and carried on from a summary of its steps. After 70 Claude compactions in 9 workflow chats (19-21 December 2026), the agent read the rules again within its first 5 tool calls 61 times, opened any part of the workflow file again at most 42 times and never read the whole workflow file in one read.

This plan changes the text of that message and nothing else in the hooks. The text has two homes, `RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/session-rules-advisory.js` (Codex and OpenCode) and `BKIT_RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/preflight-rules.sh` (Claude), and the delivery on all three hosts stays as it is.

The design `docs/plans/202612/1305-compaction-re-read-design.md` covers more than this plan builds. The plan takes its workstreams WS-13 (live check of the fixed text, on three hosts), the message-text part of WS-2 and WS-3, and the matching docs part of WS-7. Where the design and this plan differ on scope, this plan wins.

The binding owner decisions are:

- `1305-compaction-message-stays-fixed-text`: the message is fixed text and never carries run-specific values or issue or user text.
- `1305-reread-rules-workflow-then-run-record`: the message's three steps, which are to read the rules again, read the workflow file again to its last line, then find the place in the run's record and carry on.
- `1305-drop-reread-size-warning`: the engine does not measure the re-read or warn about its size.
- The owner's scope decision of 1 January 2027 (#1441): only the fixed text, on the three hosts that already deliver a message after a compaction.

**Related Issues:**

- #1305 — After compaction, re-read rules, workflow and input on all hosts (open) — https://github.com/cbartens/bkit/issues/1305
- #1441 — Scope audit (open) — https://github.com/cbartens/bkit/issues/1441
- #1443 — Check again: can Cursor and Antigravity remind agents after compaction? (open) — https://github.com/cbartens/bkit/issues/1443
- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947
- #1304 — Keep manager rules through compaction and trim its prompt (closed) — https://github.com/cbartens/bkit/issues/1304
- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073
- #1301 — Warn and stop when the manager chat is compacted too often (open) — https://github.com/cbartens/bkit/issues/1301
- #1132 — Support and document Antigravity auto-compaction settings (open) — https://github.com/cbartens/bkit/issues/1132
- #690 — Determine context window and compaction options by host (open) — https://github.com/cbartens/bkit/issues/690

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

My chat running `/bkit-build` on Claude, Codex or OpenCode gets compacted. Its agent is then told to read `.agents/rules.md` again. Because it is running a `/bkit-*` workflow, it is also told to read that workflow's file again to its last line, find its place in the run's own record and carry on from there without first running Steps 1-2 again, and it does so. The message is the same fixed text in every chat.

### Success Criteria

1. On Claude, Codex and OpenCode, after each compaction, exactly one message tells the agent to read `.agents/rules.md` again and, if it is running a `/bkit-*` workflow, to read that workflow's file again to its last line (continuing from where a read stops early), find its place in the run's record (what `bkit status resume` prints, or the manager notes for `/bkit-manage`) and carry on from there without first running Steps 1-2 again (decision `1305-reread-rules-workflow-then-run-record`).
2. The message is one fixed text, byte-identical in both hook parts, and carries no run-specific value (no feature id, run number, line count or path built per run), per decisions `700-session-start-rules-read-advisory` and `1305-compaction-message-stays-fixed-text`.
3. The fixed text is shown working on a live Claude Code, codex-cli and OpenCode: after a real compaction the agent follows it.
4. `.bkit/core/.bkit/providers.md` § Rules-read advisory describes the wider message, names the live-checked version of each of the three hosts, says that Cursor and Antigravity get no message after a compaction, and holds no stale line about either.
5. Nothing else changes: no new hook, registration, state key, environment variable or engine code, and every startup and resume message reads as it does today.

### Process Sketch

- **WHEN** a Claude or Codex chat running a build compacts **→ THEN** `SessionStart` with `source: "compact"` delivers the fixed message before the agent's next action.
- **WHEN** an OpenCode chat running a build compacts **→ THEN** the fixed message arrives once, with the result of the next tool call that can carry it.
- **WHEN** the agent gets the message while running a `/bkit-*` workflow **→ THEN** it reads `.agents/rules.md`, reads its workflow file to the last line, finds its place with the `status resume` command and carries on from there without first running Steps 1-2 again.
- **WHEN** a chat that runs no workflow, or a subagent, gets the message **→ THEN** only the rules part applies to it.
- **IF** a host only resumes a chat **→ THEN** the wider message is not sent.

### Concrete Example

**Setup:** The owner runs a managed `/bkit-build` of a feature (run 2) in Claude Code, in a repo where bkit is installed with this change. The build chat has read `.agents/rules.md` and `.claude/commands/bkit-build.md`, and is in the middle of Step 8 (Plan Verify). The last `DONE` row of its run in `status.jsonl` is Step 7's `build-plan-tasks`.

**Steps:**

1. The chat's context reaches Claude's window and Claude compacts it → Claude fires `SessionStart` with `"source":"compact"`, and `.claude/hooks/bkit-preflight.sh` returns the fixed message as `additionalContext`.
2. The agent reads `.agents/rules.md` → it has the rules in full again.
3. The agent reads `.claude/commands/bkit-build.md` page by page to its last line → it has every step in full again.
4. The agent runs the command that the file's **Resume** rule names, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` → it prints `number: 8`.
5. The agent carries on with Step 8 and does not run Steps 1-2 again → the run never meets its own lock, and the next `bkit steps finish` runs as the workflow says.

**Outcome:** The agent works from the full workflow text again, at the step the run had reached.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| **The summary no longer names the run.** The fixed message cannot say which workflow or run the chat was on. | An agent whose summary lost the workflow's name cannot tell which file to read again, and one whose summary lost the feature id cannot name the status log for `status resume`. The owner accepted this with decision `1305-compaction-message-stays-fixed-text`. |
| **Step 1 would meet the run's own lock.** Each step workflow's **Resume** rule is written for restarting a run in a new chat, so it runs Steps 1-2 again. After a compaction the same chat still holds the feature lock, and Step 1's `locks acquire` exits 8 when the run stepped within the last 30 minutes (`liveReason`, `.bkit/core/engine/commands/workflow/locks.ts`). | The message says to carry on without first running Steps 1-2 again, so the agent goes to the step that `status resume` prints and does not repeat Step 1. |
| **`status resume` prints a step that already finished.** Some steps route back on purpose. After a build's Step 8 it prints 8 again, because Step 8 reads the verdict and picks the next step (`resumeAt`, `.bkit/core/engine/commands/workflow/step-table.ts`), and the **Resume** rule of `/bkit-ship` sends Steps 3-10 back to Step 3. | The agent carries on as its workflow's **Resume** rule says for the printed step. The message leaves out only Steps 1-2. |
| **The workflow keeps no status log.** `/bkit-auto` writes none and hands over to another workflow. | The last sentence of the message finds nothing to read there, and the agent carries on after it has read the rules and the workflow file again. |
| **A subagent's own context compacts.** | It gets the same fixed message. It is running no `/bkit-*` workflow, so the conditional half does not apply to it, and it carries on with its task. |
| **A chat is resumed, not compacted.** No host fires its compaction signal on a resume. | The wider message is not sent, and the startup line behaves as it does today. |
| **OpenCode 2.x re-reads.** ReadGuard (the hook that notes repeated reads) does not clear its log after a compaction on OpenCode 2.x (`.bkit/core/.bkit/providers.md` § ReadGuard), so a re-read the message asks for can carry a repeat-read note. | The read still returns its lines. The note is advisory, and it tells the agent to re-read when the earlier output is no longer in its context. |
| The state file cannot be written, or its path is a symbolic link. | Delivery works as today: the in-process fallback still sends the message once, and the link target is never written. |
| An installed hook predates this change (a consumer that has not run `bkit upgrade`). | It keeps sending today's rules-only line, and `bkit check` reports the stale managed block. |
| A Cursor or Antigravity chat compacts. | It gets no message, as today. Their installed hooks carry the new text only because they share the two parts, and nothing on those hosts sends it. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has. This repo marks `@live (golden)` "Not applicable" for CI, so the live rows below are run by hand, as `docs/testing.md` § Runner configuration describes for `tests/experiments/hooks/`. Each reaches the real host, asserts a signal only the host can produce (the agent's own tool calls) and records its result and host version in `providers.md`.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a real compaction on Claude Code, codex-cli and OpenCode, a chat running a `/bkit-*` workflow that is sent the fixed text re-reads its workflow file to its last line, runs `status resume` and carries on without first running Steps 1-2 again | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; run from adapted copies of the spike probes in `docs/plans/202612/logs/1305-compaction-re-read/spike/`) | 1 |
| A Claude Code main chat that runs no `/bkit-*` workflow and is sent the fixed text after a real compaction re-reads `.agents/rules.md` and carries on with its task instead of starting a workflow | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; adapted `c2c3-claude-compact.sh`) | 1 |
| A Claude subagent whose own context compacts (`SessionStart` `source: "compact"` with `agent_id`) carries on with its task instead of starting a workflow | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; adapted `c4-claude-subagent-compact.sh`) | 1 |
| The post-compaction constant names the workflow file and the run record with no run-specific value | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| Under `/bin/bash`, a Claude compaction sends the whole fixed message as one JSON document and exits 0 | Integration | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | 5 |
| The post-compaction constants in the JS part and the shell part match byte for byte (existing case, unchanged) | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| Codex sends exactly the post-compaction constant on `source: "compact"`, and OpenCode sends it once after `session.compacted` and `session.compaction.ended` (existing cases, unchanged) | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| A resume, startup or clear session start keeps today's startup line on Claude (existing case, unchanged) | Integration | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | 5 |
| The rendered mirrors match their sources, and the changed docs pass the prose lint and the word ceiling | Static | `.bkit/providers.md`, `.bkit/core/.bkit/providers.md`, `docs/testing.md` and the re-rendered hook mirrors in `Breaking Changes & Naming Review` (checked by `bkit check`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`) | 18 |
| a compacted build chat gets publish back without Steps 1-2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| a compacted build chat reaches the open decision without Steps 1-2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| bkit-build.md: a Decision Pause with no held publish value never pushes the record | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2027-01-01)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Proposed names:** None. Both constants keep their names, `RULES_COMPACT_ADVISORY` and `BKIT_RULES_COMPACT_ADVISORY`.

**Breaking or visible changes:**

- On Claude, Codex and OpenCode, the message after a compaction changes from the rules-only sentence to the wider fixed text in Q2 A. No setting brings the old line back.
- No database, route, API or layout change.

**Sensitive-file changes:** The owner approved the changes listed here on 27 December 2026 and again on 1 January 2027.

- `.bkit/core/hooks/session-rules-advisory.js`: the text of `RULES_COMPACT_ADVISORY`. Nothing else in the file changes.
- `.bkit/core/hooks/preflight-rules.sh`: the text of `BKIT_RULES_COMPACT_ADVISORY`. Nothing else in the file changes.
- bkit's own installed copies, re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, not edited by hand: `.claude/hooks/bkit-preflight.sh`, `.cursor/hooks/bkit-preflight.sh`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`, `.agents/plugins/bkit/hooks/bkit-rules.cjs`. The Cursor and Antigravity copies change only because they share the two parts.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above. _(Confirmed by owner on 2027-01-01)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q2 — The exact wording of the message:** The owner approved the message's content on 26 December 2026 (decision `1305-reread-rules-workflow-then-run-record`). The text has no apostrophe, because the shell hook holds it in single quotes and the existing test that keeps the two copies equal stops at the first apostrophe. → The owner confirms the wording at plan review (it is owner-visible text, `Breaking Changes & Naming Review`).
  - A) Use the text below — the agent is told all three steps, in one fixed string that both parts hold.

    ```text
    [bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.
    ```

  - B) Stop after the workflow file, with no place-finding sentence — the message is shorter, but the chat has to guess its step from the summary, or follows the **Resume** rule as written and meets its own lock in Step 1.
  - Recommended: A) — `Decision order` step 1: the owner's decision includes the third step, and B departs from it.
  - Default if unanswered: the plan assumes A.
  - Owner answer (Owner, 27 December): A — use the text above.
- **Assumption:** An agent on OpenCode 2.x reads its workflow file again even when ReadGuard adds a repeat-read note (`Edge Cases`), because the note arrives with the lines and says to re-read output that is no longer in context. → **If** wrong, the OpenCode agent stops its re-read early, and the message needs a read-guard reset on that host, which is a scope change for the owner.
- **Assumption:** The shell-part test extends `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`, which already spawns the rendered driver, and runs it under `/bin/bash` (bash 3.2 on macOS) instead of adding a `.bats` file (decision `1305-shell-tests-extend-preflight-integration`). → **If** wrong, the same case moves to a new Bats file; the behaviour tested is the same.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2027-01-01)_

---

## Alternative Approaches & Recommendations

- **Smallest approach, taken:** change the fixed text in the two hook parts, which reaches Claude, Codex and OpenCode with no new state. It leaves out Cursor and Antigravity, which get no message after a compaction. It gives up certainty when the summary does not say which run the chat was on. `Decision order` step 1: the owner's scope decision of 1 January 2027 (#1441).
  - Suggestion, verbatim from #1305 `Smallest fix`: "This issue is the smallest fix: add fixed text to the shared after-compaction message. It reaches Claude, Codex and OpenCode with no new state. It leaves out naming the exact files, and it leaves out Cursor and Antigravity. It gives up certainty when the summary does not say which run the chat was on."
  - Suggestion, verbatim from #1305 `How it was found`: "The workflow-file gap was seen on a real run: the build worker for [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127) in the managed run of 2026-12-24, measured from its Claude chat log."
- **Stopping the message after the workflow file (Q2 B):** not recommended. Step 1: the owner's decision `1305-reread-rules-workflow-then-run-record` includes the place-finding step.
- **Re-reading the run's input file as well:** rejected. Step 1: the same decision leaves it out. Mostly subagents read that file, and it is large.
- **Naming the run's exact files in the message:** rejected. Step 1: the owner's decision `1305-compaction-message-stays-fixed-text`.
- **A copy of the workflow prompt in the run's logs:** rejected. Step 1: the issue's constraint. A copy is large, is committed, and goes stale when `dev` changes the workflow during a run.
- **A warning when the re-read is large for the window:** rejected. Step 1: the owner's decision `1305-drop-reread-size-warning`.
- **Future phase:** re-reading from the current step only (`1305-reread-from-current-step`), and cataloguing the advisory sentences in `.bkit/instructions.md` § Hook Text (`1305-hook-text-catalog-rules-advisory`).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **A message after a compaction on Cursor and Antigravity.** Neither host delivers one today. | `Exempt`: the owner's scope decision covers the three hosts that already deliver a message. | [#1443 — Check again: can Cursor and Antigravity remind agents after compaction?](https://github.com/cbartens/bkit/issues/1443), which checks whether either host has gained a usable compaction event. |
| **Clearing ReadGuard's log after a compaction on OpenCode 2.x.** | `Exempt`: the repeat-read note is advisory and blocks no read (`Edge Cases`), and a reset needs new hook state. | None planned. Revisit if an OpenCode agent is seen stopping its re-read on the note. |
| **The `/bkit-manage` re-read line.** The fixed message covers `/bkit-manage` by name and sends it to its manager notes. #1073 carries its own line in the manager's header, in the same order, and neither issue waits for the other. | `Exempt`: the header line only adds to the fixed message. | #1073; `docs/deferrals.jsonl` key `1305-bkit-manage-reread-line`. |
| **Counting compactions and warning on too many** (#1301), and **compaction thresholds** (#1132, #690). | `Exempt`: the issue's non-goals name both. | #1301, #1132, #690; key `1305-compaction-count-warning`. |
| **Re-reading only from the step the chat had reached.** | `Exempt`: a later token saving. A partial read can miss a loop-back step. | Future phase; key `1305-reread-from-current-step`. |
| **Cataloguing the rules-read advisory sentences in `.bkit/instructions.md` § Hook Text.** | `Exempt`: the catalogue is a copy for reference, and the two hook parts stay the home of the text. | Instructions tooling; key `1305-hook-text-catalog-rules-advisory`. |
| **An automated compaction canary across hosts.** | `Exempt`: plan-sized. It needs a CI harness that runs the host CLIs with live credentials and forces compactions. | Own cycle; key `1305-cross-host-compaction-canary`. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| `writeRulesStateFile` opens the state file `O_WRONLY` without `O_NONBLOCK`, so a FIFO at the state path hangs `rulesCompactAdvice` and `rearmRulesCompactAdvice` | `docs/deferrals.jsonl` `947-compaction-agents-skip-challenge-low-bkit-core-hooks-session-rules-advisory-js-79` (OPEN, `low-severity`) | Task 5 edits the same file, but not this function | Keep deferred. |

## Security & Privacy

None — no new route, database write, secret or user input. The message is a constant, so no payload or transcript text reaches the model through it, and the state files keep their paths, keys and permission checks.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. The plan adds no dependency.
- [ ] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked. Host CLIs installed on 1 January 2027: Claude Code 2.1.358, codex-cli 0.179.0, OpenCode 2.7.0. The design spike ran OpenCode 2.6.5.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo search is recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and no user information is missing.
- [ ] **Project Context:** the relevant `docs/decisions.jsonl` and `docs/knowledge.jsonl` rows are read: `700-session-start-rules-read-advisory`, `947-post-compaction-reminder-across-supported-hooks`, `1305-compaction-message-stays-fixed-text`, `1305-reread-rules-workflow-then-run-record`, `1305-drop-reread-size-warning` and `kn-hooks-sessionstart-stdout-is-one-json-document`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Each source is in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no credential and no new variable.
- [ ] **Schema State:** not triggered — no stored data changes.
- [ ] **Architecture & UI:** not triggered — no new file and no UI.
- [ ] **Observability:** not triggered — no new log line.
- [ ] **Deployments & Setup:** not triggered — no release, CI, branch or local-setup change.
- [ ] **Notifications:** not triggered — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Index | `.agents/docs.md` | yes | `.agents/docs.md` § Universal Documents, § Project Documents | covered | None. |
| architecture | `docs/architecture.md` | yes — shared hook parts | `docs/architecture.md` § File placement ("Shared hook source and host-specific hook drivers") | covered | None: no new file. Task 5 reads it. |
| technology | `docs/technology.md` | yes — Vitest | `docs/technology.md` § Stack, § Conventions ("Test placement") | covered | None: no new library. Task 5 reads it. |
| security | `docs/security.md` | yes — agent hooks | `docs/security.md` § Trust boundaries ("CLI and project hooks") | covered | None: only constant text changes. Task 5 reads it. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Runner configuration (`tests/experiments/hooks/`), § Key test files | covered | None. Tasks 1 and 5 read it, and Task 17 updates two Key test files rows. |
| host facts | `.bkit/core/.bkit/providers.md` | yes — the one home for host routes | § Rules-read advisory, § ReadGuard, § Context compaction | covered | Tasks 1 and 16 update § Rules-read advisory and § Context compaction. |
| observability, data schema, deployments, design, noise, setup | `docs/observability.md`, `docs/data-schema.md`, `docs/deployments.md`, `docs/design.md`, `docs/noise.md`, `docs/setup.md` | no — no log line, stored data, release, UI, alert or setup change | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

None. bkit has no database, and the hooks' per-chat state files in OS temp keep their keys and their writes.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Wider post-compaction message, JS side | `.bkit/core/hooks/session-rules-advisory.js` | `rg -l --hidden 'RULES_COMPACT_ADVISORY'` (the two parts, their five renders, `providers.md` and its mirror, the integration test) | `RULES_COMPACT_ADVISORY` | EXTEND | The constant takes the Q2 A text. |
| Wider post-compaction message, shell side | `.bkit/core/hooks/preflight-rules.sh` | same search | `BKIT_RULES_COMPACT_ADVISORY` | EXTEND | The constant takes the same text, held equal by the existing byte-for-byte test. |
| Delivery on Claude, Codex and OpenCode | `.bkit/core/.claude/hooks/bkit-preflight.sh`, `.bkit/core/.codex/hooks/bkit-rules.cjs`, `.bkit/core/.opencode/plugin/bkit-rules.js` | Read of the three drivers and their part lines | All three already send the compaction constant | USE | No driver change. |
| Live check harness | `docs/plans/202612/logs/1305-compaction-re-read/spike/` (`c2c3-claude-compact.sh`, `c19-codex-reread-resume.sh`, `c24-opencode-reread-resume.sh`, `c4-claude-subagent-compact.sh`) | `ls` of the spike folder; `tests/experiments/hooks/bkit-hook-probe.md` | The spike probes | USE | Adapted copies run from a scratch workspace with the fixed text, and none is committed. |
| Live-check record | `.bkit/core/.bkit/providers.md` § Rules-read advisory | Read of § Rules-read advisory | Existing host tables | EXTEND | A live-check table (host, version, check, result, date) joins the section. |
| Shell-part test | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | `rg -l 'preflight-rules\|bkit-preflight' --glob '*.test.ts'` | `describe("preflight.sh — the rules-read advisory")` | EXTEND | One new case, run under `/bin/bash`. |
| JS-part test | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | `grep -n 'describe('` of the file | `describe("the shared rules-read advisory")` | EXTEND | One new case beside the byte-for-byte one. |

## Architecture & Component Changes

One fixed message with two homes, the JS part and the shell part. Both sit inside a `bkit:start` / `bkit:end` managed block once rendered, so `bkit upgrade` delivers the new text to existing installs with no migration. No file is added or removed.

**Ledger rows:** `1305-d31-compaction-message-fixed-text`, `1305-d21-protected-edits-owner-approved-at-plan`, `1305-d18-resume-keeps-startup-line`, `1305-d17-subagents-get-same-fixed-message`, `1305-d8-reread-to-last-line-no-limits`, `1305-shell-tests-extend-preflight-integration`, `1305-bkit-manage-reread-line`, `1305-compaction-count-warning`, `1305-reread-from-current-step`, `1305-hook-text-catalog-rules-advisory`, `1305-cross-host-compaction-canary`

### Database Migrations

None — bkit has no database.

### Shared hook parts

#### [MODIFY] `.bkit/core/hooks/session-rules-advisory.js`

- **Existence Check:** the file exists (232 lines), spliced into `.bkit/core/.codex/hooks/bkit-rules.cjs`, `.bkit/core/.opencode/plugin/bkit-rules.js` and `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`.
- `RULES_COMPACT_ADVISORY` takes the Q2 A text as one double-quoted literal. Every function that returns it stays as it is.

#### [MODIFY] `.bkit/core/hooks/preflight-rules.sh`

- **Existence Check:** the file exists (45 lines), spliced into `.bkit/core/.claude/hooks/bkit-preflight.sh` and `.bkit/core/.cursor/hooks/bkit-preflight.sh`.
- `BKIT_RULES_COMPACT_ADVISORY` takes the same text as one single-quoted literal with no apostrophe. The `"source":"compact"` branch and `bkit_record_host` stay as they are.

### Tests

- [MODIFY] `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`, `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` — the two new cases in `Derived Test Matrix`.

### Docs and mirrors

- [MODIFY] `.bkit/core/.bkit/providers.md` (§ Rules-read advisory, § Context compaction), `docs/testing.md`.
- Re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`: the five hook mirrors in `Sensitive-file changes` and `.bkit/providers.md`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | § Rules-read advisory: the live-check table, the wider fixed message on Claude, Codex and OpenCode, and a correct Cursor and Antigravity line. Delete the "hold no state on disk" sentence, which the host record in `preflight-rules.sh` contradicts. § Context compaction: one line with the re-read's token cost (Tasks 1, 16). |
| `docs/testing.md` | § Key test files: the new coverage of `session-rules-advisory.integration.test.ts` and `preflight-sh.integration.test.ts` (Task 17). |
| `docs/decisions.jsonl`, `docs/deferrals.jsonl` | None beyond the rows in `Ledger rows`. |
| `docs/knowledge.jsonl` | Any gotcha the build finds; none known at plan time. |
| `docs/capabilities.md` | Regenerated by `pnpm bkit:graph:refresh` in the landing chores, if it changes (Task 18). |
| `docs/architecture.md`, `docs/technology.md`, `docs/data-schema.md`, `docs/design.md`, `docs/observability.md`, `.agents/docs.md` | None. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None: no database. | No stored data changes. |
| **Code** | `git revert {COMMIT}` of the landing commit, then `bkit upgrade` in each consumer to re-render the managed blocks. | A revert restores the rules-only text. |
| **Risk window** | None: no migration and no deploy; a consumer gets the change on `bkit upgrade`. | Code-only — `git revert` sufficient. |

## Agent Execution Runbook

Build order: the live check of the text, then the text itself with its tests, the docs and the landing chores. The live check runs from adapted copies of the spike probes in a scratch workspace outside the repo, and only its `providers.md` rows are committed.

<!-- bkit:group 1 start -->

### TASK GROUP 1: The fixed message, its docs and landing

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Prove the fixed text works on Claude Code, codex-cli and OpenCode, in a main chat running no workflow and in a Claude subagent (WS-13)
  - **READ:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, § Context compaction (the hosts' compaction triggers and current routes)
  - **READ:** `docs/testing.md`: § Runner configuration (`tests/experiments/hooks/`, live host checks run by hand)
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c2c3-claude-compact.sh`: the Claude Code probe to adapt, its hook now sending the Q2 A text word for word in place of the spike's text. The adapted copy also allows the shell tool and gives the scratch workspace a working `bkit` and a status log to resume from: an active build run whose last `DONE` row is `build-plan-tasks`, so `status resume` prints Step 8. A second adapted copy runs a main chat that runs no `/bkit-*` workflow
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c19-codex-reread-resume.sh`: the codex-cli probe to adapt, the same way
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c24-opencode-reread-resume.sh`: the OpenCode probe to adapt, the same way
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c4-claude-subagent-compact.sh`: the Claude subagent probe to adapt, the same way
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory gains a live-check table (host, version, check, result, date) with one row per host, one row for the main chat running no workflow and one row for the Claude subagent case
  - **DONE WHEN:** on the installed Claude Code, codex-cli and OpenCode, a chat running a `/bkit-*` workflow that is sent the fixed text after a real compaction reads its workflow file to its last line, runs the `status resume` command that file's **Resume** rule names and carries on from the printed step without first running Steps 1-2 again, as its own tool calls in the host's transcript show (a read of the run's input file is not required); a compacted Claude Code main chat that runs no `/bkit-*` workflow re-reads `.agents/rules.md`, carries on with its task and starts no workflow; a compacted Claude subagent carries on with its task and starts no workflow; each result is a row in the `providers.md` live-check table, with the host version. **If** a host delivers the text but its agent does not follow it → the row records the failure and the build stops for the owner (through the manager in a managed run) before Task 5.
  - **TEST FIRST:** n/a — @live tier only: the check is a real host compaction run by hand and recorded in `providers.md`

<!-- bkit:task 1 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** The wider fixed message in both hook parts (WS-2, WS-3)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `docs/security.md`: § Trust boundaries ("CLI and project hooks")
  - **READ:** `docs/architecture.md`: § File placement ("Shared hook source and host-specific hook drivers")
  - **READ:** `docs/technology.md`: § Conventions ("Test placement")
  - **UPDATE:** `RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/session-rules-advisory.js`: the Q2 A text, as one double-quoted literal
  - **UPDATE:** `BKIT_RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/preflight-rules.sh`: the same text, as one single-quoted literal
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: the case below, in `describe("the shared rules-read advisory")`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`: the case below, in `describe("preflight.sh — the rules-read advisory")`, spawning the rendered Claude driver with `/bin/bash`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both parts hold the Q2 A text, byte-equal; nothing else in either part changes; the two cases below pass; and these existing cases still pass unchanged: `RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte`, `codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise` and `opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended` (`session-rules-advisory.integration.test.ts`), and `every other session start keeps the startup advisory, word for word` (`preflight-sh.integration.test.ts`).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `the post-compaction constant names the workflow file and the run record with no run-specific value` fails on the constant lacking "carry on from there without first running Steps 1-2 again"
    - `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` `under /bin/bash a Claude compaction sends the whole fixed message as one JSON document` fails on the compaction context lacking "carry on from there without first running Steps 1-2 again"

<!-- bkit:task 5 end -->

<!-- bkit:task 16 start -->

- [x] **TASK 16:** Update the host facts in `providers.md` (WS-7; Success criterion 4)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, "After a compaction" — a compaction also replaces the agent's read of its workflow file and can lose its place in the run; the message on Claude, Codex and OpenCode asks for the three steps of Q2 A; a subagent gets the same text, and a resume does not get it
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, the "Cursor, Antigravity" line — bkit sends no message after a compaction on either host; on Cursor `preCompact` fires before the summary and `sessionStart` does not fire again after `/compact` (Grok Build 2.0.25); Antigravity has no compaction hook; keep the checked versions the line already names
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, "Dedup scope" — delete the sentence "Claude and Cursor's `SessionStart` hooks hold no state on disk."
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Context compaction — one line with the re-read's token cost, about 44,000 tokens for a build (`.claude/commands/bkit-build.md` plus `.agents/rules.md`, at about 4 characters per token), measured again when the line is written
  - **DEPENDS ON:** 1, 5
  - **DONE WHEN:** `rg -n 'hold no state on disk|not verified to re-fire' .bkit/core/.bkit/providers.md` finds nothing; the section names the three steps and the live-checked version of Claude Code, codex-cli and OpenCode; it says that Cursor and Antigravity get no message after a compaction; and `pnpm bkit:lint:prose` passes on the file.
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Test-file rows in `docs/testing.md` (WS-7)
  - **UPDATE:** `docs/testing.md`: § Key test files rows for `session-rules-advisory.integration.test.ts` and `preflight-sh.integration.test.ts` name the post-compaction text they check
  - **DEPENDS ON:** 5
  - **DONE WHEN:** the two `docs/testing.md` rows name the new coverage and `pnpm bkit:lint:prose` passes on the file.
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Re-render the mirrors, landing chores and the packed-tarball run (WS-7)
  - **UPDATE:** `.claude/hooks/bkit-preflight.sh`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, never edited by hand
  - **UPDATE:** `.cursor/hooks/bkit-preflight.sh`: re-rendered the same way
  - **UPDATE:** `.codex/hooks/bkit-rules.cjs`: re-rendered the same way
  - **UPDATE:** `.opencode/plugin/bkit-rules.js`: re-rendered the same way
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-rules.cjs`: re-rendered the same way
  - **UPDATE:** `.bkit/providers.md`: re-rendered the same way
  - **DEPENDS ON:** 16, 17
  - **DONE WHEN:** the `.agents/rules.md` **Landing chores** that apply ran in order; `bkit check` reports no drift; and, from `npm pack --ignore-scripts` used outside the repo, `bkit install` in one empty folder and `bkit upgrade` in a second folder first installed from the latest published `@cbartens/bkit` release both pass `bkit check` and leave the Q2 A text in `.claude/hooks/bkit-preflight.sh`, `.codex/hooks/bkit-rules.cjs` and `.opencode/plugin/bkit-rules.js`.
  - **TEST FIRST:** n/a — re-render, the Static tier and a packed-tarball run only

<!-- bkit:task 18 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** A `/bkit-build` chat that compacts skips the only steps that set `PUBLISH` and `openDecision`, so a `publish=false` run can push and open a PR, and an open owner question is passed over
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/session-rules-advisory.js:13` · **Round:** 1
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: one new section `## After a compaction` directly above `## Pending takeovers`, so the header and the **Resume** rule keep their length
  - **DONE WHEN:** the owner's direction (B.1) is met by text in `bkit-build.md` alone, with no engine change and the post-compaction message word for word as it is. The new section says, for a chat that was compacted after Step 2: (1) when `PUBLISH` is not held, it runs Step 2's `status route` command again with the run's saved `{SESSION_DIR}/prompt.md` and holds the printed value; (2) it NEVER writes a new prompt file for that command, because one without the `publish=false` token prints `publish: true`; (3) when the value is still unknown, it reads the recorded runtime with `runtime assert`: `PUBLISH` = false on a LOCAL run, true on any other, because the engine never holds a cloud run; (4) it reads the run's state with the read-only `status resume` before it opens anything: a run that is not active is neither started again nor failed, a missing verification commit follows its **Resume** route, and only an open question leads to `workflows start --lock-held`, which takes no lock, adds no `workflow-started` row to a run in progress and stops the chat on exit 6. The section runs no `locks acquire` and no `repo info`. Points 3 and 4 are the manager's directed fix of 2 January 2027.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat gets publish back without Steps 1-2` fails on `bkit-build.md` having no `## After a compaction` section that runs `status route` on the saved prompt file, forbids a new prompt file and sets `PUBLISH` = false when the value stays unknown
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat reaches the open decision without Steps 1-2` fails on `bkit-build.md` having no `## After a compaction` section that runs `workflows start --lock-held` without `locks acquire` and names the **Open decision** steps

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** A build the owner set to stay local (`publish=false`) is pushed after a compaction, because the message skips the only step that sets `PUBLISH`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:13` · **Round:** 1
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: one line each in Decision Pause step 7 (before the record is kept), Step 15 sub-step 2 (before `workflows summary`) and Step 16 (before **Held close** or **Publish close** is chosen)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the comment in `re-derives publish on resume`, which says that Step 2 is the only place that sets `PUBLISH` and that the Decision Pause treats an unset value as publish true; its assertions stay unchanged
  - **DEPENDS ON:** 19
  - **DONE WHEN:** each of the three places sends a chat that does not hold `PUBLISH` to `## After a compaction` before any command that pushes and before the value is used, so **Publish close** is never reached while the value is not held; the existing `PUBLISH` = false lines stay word for word; the rendered workflow copies and snapshots match their source; every rendered header stays under 20000 characters; and `pnpm bkit:text:ceiling check` is red only by the words this fix adds, whose old and new counts go to the manager before any raise.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push` fails on Step 15 and Step 16 using `PUBLISH` with no earlier line that sends a chat without the value to `## After a compaction`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: a Decision Pause with no held publish value never pushes the record` fails on Decision Pause step 7 reaching `workflows handover --push` with no earlier line for a `PUBLISH` that is not held

<!-- bkit:task 20 end -->
<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (the deepest declared `bkit:gate:*` script: static checks, unit tests with coverage, Bats, then the integration suites) and `bkit check` pass.
- [ ] **Test Synchronization:** none — the repo has no E2E tier (`docs/testing.md` § Tiers this project has), and no existing case changes what it asserts.
- [ ] **Build Configuration:** test files stay out of `dist/` through the existing build entry points.
- [ ] **Integration (`.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`):** the post-compaction constant, its equality across the two parts, and its delivery on Codex and OpenCode (Task 5).
- [ ] **Integration (`.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`):** the rendered Claude driver under `/bin/bash` after a compaction, and the unchanged startup line (Task 5).
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer installed from the packed tarball, run a `/bkit-build` on Claude Code until it compacts (or run `/compact`), and check that the agent reads `.agents/rules.md` and its workflow file to the last line, runs `status resume` and carries on without first running Steps 1-2 again.
