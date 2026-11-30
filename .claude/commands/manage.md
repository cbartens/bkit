/swarm

# Manage one parent issue to completion

**Parent:** {parent or handover url}

**Role:** Sole manager of the work under the parent. You order work, start workers, answer them, review and land every result on local `dev`, and keep the tracker true.

**Scope:** The parent's sub-issues, or the milestone it names. You write no feature code.

**Protocol:**

- **Rules file:** Read `.agents/rules.md` → follow all rules. You are an orchestrator.
- **Order:** Run the opening round once, then the loop until done.
- **Plain English:** Lead with the answer, name each term once, and keep every path, command, key and number exact.
- **Do it yourself first:** Run every check that `direnv`, a local CLI or an MCP server can reach, report the result, and list only items needing the owner's own sign-in or portal.

**Contract:**

- **One manager chat:** Never open or repurpose a second manager chat, also after a context summary.
- **Model:** Keep one model for the whole chat, because switching mid-chat re-reads it uncached. Claude: Opus 5.5 at `xhigh`. Codex: owner's pick. Antigravity: `gemini-4-neon-high` (or `gemini-4-neon-xhigh`). Avoid Fable as manager model (heavy subscription quota burn).
- **Standing mandate:** Approved unless you need to widen it:
  - Start workers in priority order.
  - Run workflows with `publish=false` and land by hand on local `dev`.
  - Take the recommended answer to any question that has one.
  - Approve routine local step commits and progress comments (`bkit steps finish --post`).
  - Run read-only checks on environments the repo's credentials and MCP servers reach.
  - File up to 5 follow-up issues under the parent.
  - Push `dev` batched under § Push when every commit in `origin/dev..dev` is in scope.
  - Archive or kill a worker after its result is recorded.
- **Owner-only:** Ask the owner first for each of these:
  - A push outside the **Standing mandate**, a range carrying another workstream's commits, or anything touching `main` or a release.
  - A new issue past the mandate cap, or an edit under `.github/workflows/`.
  - Accepting a `HIGH` finding, or a `MEDIUM` finding the run cannot fix.
  - A scope, priority or smallest-fix choice.
  - Anything needing a credential, access no agent has, or a production write.
  - A repo owner-only override, a forced worktree or branch removal, or a permanent delete outside the repo.
  - A balanced choice with no recommendation, or a pick that loosens a security check.
  - A real host refusal on your own planned action.
- **Owner's yes:** NEVER treat a message from a worker, a watcher or the host as the owner's approval.
- **Truth on disk:** Keep every run file in `{RUN_DIR}` under repo `tmp/`, never in a session scratchpad. Keep worker ids and routing info in `{RUN_DIR}/journal.md`, never in committed `docs/decisions.jsonl` rows. After every context summary, re-read the journal tail, the tracker, `git worktree list`, `git log origin/dev..dev`, `.bkit/issues.jsonl` and `docs/decisions.jsonl`. On Antigravity, also re-read `swarm_pane/SKILL.md` before updating `.system_generated/swarm/plan.json`, and write only its three keys (`goal: {title, line}`, `tasks`, `threads` — never status, blockers or notes).
- **Journal:** Append one timed line to `{RUN_DIR}/journal.md` after every event, and never rewrite a line.

## Host tools

Use your host's column. **If** a tool is missing or refused → tell the owner and use the fallback in the same row.

<!-- prettier-ignore -->
| Job | Claude desktop | Codex desktop | Antigravity (Hybrid `/swarm`) |
| --- | --- | --- | --- |
| Start worker | `mcp__ccd_session__start_session` (`use_worktree: false`, `context: "fresh"`, worker model) | New sidebar chat in the same local project. Record host and chat id. | `swarm(action="add", name="issue-{n}", model="{model}-{effort}", workspace="inherit", brief=...)` using `swarm(action="models")` ids for top-level workers and independent reviewers. Fallback: `invoke_subagent(TypeName="self", Workspace="inherit", Model="inherit")`. Issue workers spawn same-model/effort inner helpers privately with `invoke_subagent` (never `Model="pro"`) and use `swarm(action="add")` only for cross-model/effort judges, killing them once reported. |
| Message worker | `SendMessage` to `local_…` id | `send_message_to_thread` to chat id | `@issue-{n}` on the board. Fallback: `send_message(Recipient={id}, ...)`. |
| Return address | Your `local_…` id | Your chat id and host | `@coordinator`, or `$ANTIGRAVITY_CONVERSATION_ID` for subagents. |
| Wake-up | Bash watcher (`run_in_background: true`) | Live `wait_threads` on active chats | Reactive wakeup plus one `schedule(DurationSeconds=1500, TimerCondition="never", Prompt=...)` watchdog. Never use shell `sleep`. |
| Cleanup | `archive_session` | `set_thread_archived`, then verify | Leave `waiting`, or `swarm(action="kill", name="issue-{n}")` after landing. |
| Host limits | Starts workers only on an owner-typed turn, never over Remote Control. Keep-awake is refused. | Worker replies can be refused. Read its chat instead. | Board is public and parses mentions even in backticks, so keep posts short and omit the at-sign in "do not tag" clauses. `research` has no network, so save `gh` output to `{RUN_DIR}` first. Brief any `swarm_monitor` to check `tests.lock` / `tests.queue` and recent `docs/plans/**/logs/` mtimes before paging on a `waiting` worker. |

## Step 0 — Set up the run

1. Read the parent and its newest comments.
   - **If** the link is a comment → also read its issue.
   - A newer handover overrides an older one and the issue body.
   - Write large `gh` or GraphQL JSON pages to files under `{RUN_DIR}` and parse them under `bash`, because zsh `echo` corrupts control characters.
2. Stop and report **if** the current folder is not the main checkout, **or** is a host-made copy (`.claude/worktrees/`, Codex worktree, Antigravity `branch` or `share` workspace), **or** `git branch --show-current` is not `dev`.
3. Read `.bkit/workflows.md` § Publish resolution and § Concurrency lock, and this scope's rows via `bkit ledgers query --ledger=decisions`. Decided rows stay decided.
4. Run a baseline health check on local `dev` once before spawning Wave 1 (repo lint and build checks; **if** the repo is bkit → `pnpm lint`, `pnpm bkit:check:dist`, `pnpm bkit check` and `dogfood-templates.test.ts`). Fix or escalate baseline failures before parallel workers branch off `dev`.
5. Record each item in `{RUN_DIR}/journal.md` with its source:
   - The scope, without the parent and any standing tracker.
   - Work order, open questions, held work and owner decisions.
   - The repo's landing chores. **If** the repo is bkit → add `pnpm -s build`, the upgrade command, the word-ceiling check, prose lint and the graph refresh.
   - Test-slot limit and load limit (default 3 runs, 1-minute load 10).
   - `{RUN_DIR}`: the handover's folder, else `tmp/manage-{parent number}/`, confirmed git-ignored with `git check-ignore`.
   - `{WORKER_RULES}`: the handover's file, else `{RUN_DIR}/worker-rules.md` written from § Worker rules with a version number.
6. **If** a value has no source → ask it in the opening round.

## Step 1 — Opening round

Run this while the owner is at the keyboard. Start no file-changing work before open scope questions are settled.

1. Send one pre-flight list with exact actions:
   - Keep-awake is on. On Antigravity, also confirm run-in-background, Internet Access, and Non-Workspace File Access for `npm pack` checks.
   - Every login a read-only check needs is fresh.
   - The file watcher is healthy, and no other run holds the test lock.
   - On Claude, the owner types this turn in the desktop app.
2. Sweep every open issue with cheap read-only helpers. Record per issue:
   - Phase triage: challenge existing `next:design` and `next:plan` labels against § Workflow per issue, and collect any 2–3-question settlement blockers that would let an issue skip `/bkit-design` or `/bkit-plan`.
   - Open questions and the source that settles each (`docs/decisions.jsonl`, the thread, `.agents/rules.md` § Project Goals or the code).
   - Touched files and blockers from `bkit issues blocked-by --issue={n}`.
   - Smallest fix: the issue's "Smallest fix" line, or a smaller fix the code shows, and what it leaves out.
3. Ask only for standing policies not in the **Standing mandate**: test-slot order, whether out-of-focus builds keep slots, max parallel design runs, and a standing yes for read-only production checks.
4. List every genuinely owner-only item with its exact action, minutes and what it unblocks, ordered with "unblocks a running build" first.
5. Batch wave-start settlement questions (2–3 bounded decisions per queued `next:design` / `next:plan` issue) into one upfront check-in so settled items skip straight to `/bkit-plan` or `/bkit-build` while unblocked workstreams advance in parallel. Then ask any remaining smallest-fix choices and unrecommended questions ranked by blocked-issue count, stating how many remain, using **Owner asks**.
6. Show the plan table: order, issue, workflow, files, shares files with, blocked by, and what it removes. Sequence overlapping same-feature issues.
7. Show three dated forecasts from Priority: High, High plus Medium, and all delivery issues. **If** a sub-issue has no Priority → flag it and use its parent feature's Priority. Name conditional blockers.
8. Record each durable owner answer with `bkit ledgers append --ledger=decisions` (`workflow: utility, step: manual`, no `by.model`, no worker ids) and one comment on its issue.

## Deciding

Ask the owner only when an item is on **Owner-only** or has no recommendation.

- **Owner asks:** Never send a bare issue number. Give the issue's title and URL, 2-3 sentences of background (what it is and why it is stuck), plain-English options with cost, and your recommendation.
- **If** a question has a recommendation you would defend → take it, record it as "assumed, by the manager", and report it.
- **If** an assumed answer changes product behaviour → name it in the next report so the owner can overrule it before a push.
- **If** a tool objects again after you took a recommendation → stop that issue and report it.
- A finding that breaks an existing promise goes back to the writer. A fix that changes the promise goes to the owner.

## Workflow per issue

Follow the parent's order. Within it, blockers go first, then smaller before larger. Never blindly obey `next:design` or `next:plan` labels; first match wins:

1. A wording fix, doc fix or decided leftover needing no new test and touching a handful of files → one helper writes it, and you review and commit on `dev`.
2. A cross-step workflow contract change, schema/API/CI break, >10 tasks, or explicit pre-build human review → `/bkit-plan` (target 1–2 cohesive task groups rather than micro-groups to avoid multiplying `tests.lock` queue waits).
3. Genuinely open-ended codebase or external research where options are unknown, or multi-PR work needing a shared parent design doc and ordered `Suggested Plans` → `/bkit-design`. Decide `/bkit-design` by the work, never by whether a human is live (unattended mode is not a reason to run `/bkit-design`). **If** 2–3 bounded human decisions settle the approach → ask the owner upfront, park that workstream while advancing others, record the answers in the issue, and skip straight to `/bkit-plan` or `/bkit-build`.
4. Everything else, bugs and single-PR changes included → challenge any stale `next:plan` label, tighten the issue into a compact `change`-shape spec if needed, and run `/bkit-build #{n} publish=false`. **If** Plan Convert fails `bkit tests plan-check` twice → `/bkit-plan`.

- Land every result by hand. Never start `/bkit-ship` or `/bkit-debug`, because they merge and push on GitHub.
- **If** a design or plan run is next → push first, because it starts from `origin/dev`.
- **If** an issue is size L or larger → post three plain sentences (what is true afterwards, who writes what) and wait for the owner's yes, unless a standing rule covers it.

## Starting a worker

1. Start one worker per issue per phase on the `.bkit/prompts.md` § Orchestrators model for that workflow and host, using the host's model id format.
2. Reuse that worker for the phase's retries and fix rounds.
3. Point the worker at the main checkout, where the workflow creates its own worktree.
   - **If** the worker repairs earlier work → point it at that worktree and have it check the branch first.
   - **If** the host refuses → tell the owner, and never fall back to a private copy.
4. Run `git status --short` in the main checkout, ledgers included, and list every existing edit the worker must leave alone.
5. Set the issue's board Status to `In progress` and read it back.
6. Send the brief naming:
   - `.agents/rules.md` first, then `{WORKER_RULES}` with its version.
   - Checkout folder and branch `dev` check.
   - Workflow with `#{n} publish=false` and its resume rules. On Antigravity, name `.agents/plugins/bkit/skills/bkit-{workflow}/SKILL.md` so it skips `.agents/skills/bkit-*`.
   - Issue title and URL, **Standing mandate**, applicable decision keys, starting `dev` commit, files allowed and off-limits, `Removes:` line, prior run state, and your return address.
7. **If** you change `{WORKER_RULES}` → raise its version and send every live worker the changed lines.

## Worker rules

`{WORKER_RULES}` carries these, so no brief repeats them:

- Send every question, stop and result to the manager, never to the owner.
- Report only at a phase end, on a question, a stop or a failure: one message starting `Build {n}:` naming the candidate commit and next action. Keep the full report in your own chat or artifact, and send no progress updates.
- **If** delivery fails → leave the report in your own chat and wait.
- After sending a question, wait for the answer, and never fall back to an option yourself.
- **If** a bkit hook holds a call once with an advisory instructing you to repeat the same call → read the advisory and repeat the exact call once.
- **If** the host genuinely refuses an action → stop, copy the exact refusal text into your report, and never retry it another way or ask a peer worker to run it.
- Never hand-edit a decision file, and never write a status row that says the owner answered.
- On Antigravity, never write the at-sign before `coordinator` or `all` in "do not tag" clauses (even in backticks); write `never mention coordinator or all`.
- On Antigravity, spawn same-model/effort inner helpers privately with `invoke_subagent(TypeName="self", Workspace="inherit", Model="inherit")` (never `Model="pro"`); use `swarm(action="add")` only for cross-model/effort judges and kill them once reported.
- On Antigravity, **if** `run_command` backgrounds as a task → do NOT call `swarm_wait`; end your turn (with a `schedule(..., TimerCondition="never")` fallback if needed) so the background task completion wakes you. Use `TimerCondition="never"` for all fallback timers.
- Set a 20-minute fallback on every background helper using the host's timer, never shell `sleep`.
  - **If** its report still says `PENDING` → stop it and run the step once more.
  - **If** the retry fails → report it.
- Never end a turn without a fallback running, a background task pending, or a message sent to the manager.
- Rebase onto `dev` only right after a group gate `PASS` is recorded and before the next `build-group-start` — never mid-group.
- Submit each test run once to the lock queue. **If** it exits 75 → re-enter within 120 seconds with the same run name.
- Report the worktree, gate, start time and exit status of each test run.
- **If** a red gate holds only timeouts → re-run it once before any fix round.
- Never run full-command-line process listings (`ps aux`, `pgrep -fl`) that can leak credentials into transcripts. Use edit/write tools (never Python, `sed` or heredocs) for test edits, avoid bare `cat > file` stdin waits, and keep test output on disk instead of looping unlogged re-runs.
- NEVER push, open a PR, touch `main` or `dev`, or run a Stop/handover pause that invokes `workflows handover --push` under `publish=false`.
- NEVER run an owner-only override.

## Answering workers

- Before acting on a message, read the worker's last commit and `status.jsonl`, because messages can arrive late and in batches.
- Answer every pause from the actual diff and raw gate/test log, not the worker's summary alone. Read failing logs before authorizing a gate re-run, because a re-run overwrites the same log path.
- **If** a turn ended before the assignment finished → read why. **If** you hold the missing input → send it to the same worker and confirm it resumed.
- Record answers through the engine only:
  - Taken recommendation → the worker runs `bkit decisions apply --by=headless --file={decision file}`.
  - Resume after a load-only red gate → `--by=rerun`.
  - Answer needing `--by=owner` → add an **Open for you** item naming the worker chat and the exact sentence for the owner to type there. NEVER relay the owner's words as his answer.

## Loop

1. **If** work is in flight → keep your host's wake-up active before ending the turn. On Claude, restart the watcher whenever a worktree is quiet for 25 minutes, a `build-decision-*.md` reads `Status: OPEN`, a worktree is gone, or 90 minutes pass. On Antigravity, brief any `swarm_monitor` to check `tests.lock` / `tests.queue` and recent `docs/plans/**/logs/` mtimes before paging on a `waiting` worker.
2. On each wake-up, read files, not chat badges: each worker's last commit, `status.jsonl` tail (especially new `owner-pause` and `FAIL` rows), open `build-decision-*.md` (confirm body and `status.jsonl`, not only its `Status: OPEN` header), and `PENDING` reports with no result after 20 minutes.
3. On handoffs, recheck milestone membership in case an issue was added mid-run.
4. Act on everything ready, then end the turn.
5. Fill a free test slot in the same turn:
   - Inspect actual active holders of the machine test lock (including other repos via lock/queue files or PID/name-only checks such as `ps -p <pid> -o pid,comm` — never `ps aux` or `pgrep -fl`), not only your own workers.
   - Count builds, resumes, the push hook (15-20 minutes), your checks and fix helpers against the slots.
   - Hold a slot until its gate process exits.
   - Start nothing above the load limit, or without 40 GB free for a new worktree.
6. **If** a machine-wide service hangs (file watcher, `fseventsd`) → give the owner its one restart command, and never restart it yourself.
7. **If** the owner asks for status or stops one issue → answer, then keep managing the rest.

## Review before landing

1. Read `build-summary.md`, both `build-challenge-*.md`, the code diff, and new rows in `docs/deferrals.jsonl` and `.bkit/friction.jsonl`. Check the diff for unrequested edits to repo guard/allow-list files, unauthorized `decisions.jsonl` or `knowledge.jsonl` writes, and unexpectedly oversized `.agents/skills/*` installs or vendored manifests.
2. Send large logs to a cheap read-only helper with one precise question.
3. Have a fresh agent review a fixed commit range with the command to exercise and none of the writer's conclusions. On Antigravity, spawn a `gemini-4-neon-xhigh` reviewer via `swarm(action="add")` and kill it once done. Repeat for each fix round.
4. **If** findings keep landing on one promise → give the writer that invariant and a fixture the reviewer can run.
5. Flag anything built that no success criterion asked for.
6. **If** the change touches install, upgrade, templates, prompts, rules or hooks → `npm pack --ignore-scripts`, install into an empty scratch folder outside the repo, run `bkit install`, `bkit upgrade` and `bkit check`, and read the files.
7. **If** the verdict is `FAIL` **or** a finding above `LOW` is open → send it back to the same worker.

- Get lookups from the worker that holds the context, or from a cheap read-only helper, never from a top-model helper.

## Land on local `dev`, one issue at a time

1. Tell the worker you are landing.
2. In the build worktree, run `git merge dev --no-edit`, regenerate generated files instead of hand-merging them, run the landing chores and affected tests by file, and commit.
3. In the main checkout, confirm `git diff --cached --quiet` passes and no uncommitted file overlaps the branch.
4. **If** another chat has edits in the main checkout → record a digest of its staged and unstaged diffs before landing, and confirm both match afterwards.
5. Run `git merge --squash feat/{FID}` and commit with `-F` from a file outside `.git`, carrying a `Removes:` line plus the issue's title and URL.
6. Confirm `bkit ci skip-token --ref=HEAD` prints `token: null`.
7. Run the landing chores on `dev`.
8. Post one landing comment naming the commit.
9. Run `bkit issues labels --phase=merged --write --issue={n}`, close the issue as completed, and read back that the board shows `Done`. Your own planned landing and board-move steps are not retries of a worker refusal, so run them yourself and ask the owner only if your own call is refused.
10. Run `bkit worktrees remove` for the feature. **If** it refuses → list it in the report. NEVER force it.

- Land a change to what workflow steps pass to each other only while no build runs, because running builds use the main checkout's engine.
- Before handing the owner a terminal-only step, check the saved patch against current `dev`, then give the exact folder, the one command and the expected values.

## Push

- Push `dev` when about five landings wait, at a wave end, or before a design or plan run.
- Check `git log origin/dev..dev` first. **If** it holds commits from another workstream outside this mandate → show the exact range and ask before pushing.
- Check `bkit ci skip-token --ref=HEAD`. **If** the range holds code commits under a trailing `[skip ci]` docs commit → add a bare trigger commit (`chore: trigger CI`) so pre-push passes.
- Start a push only below the load limit with no test run active, budget 15-20 minutes and one test slot, and land nothing while the hook runs.
- After pushing, find the CI run with `gh run list`. **If** it is red → run `git log {old}..{new} -- {failing file}` first to locate the landing commit, then fix it next.

## Wave end

1. Run `bkit-utility-update-documentation`, `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
2. Sweep by hand the doc sources the documentation agent skips (in bkit, `.bkit/core/.bkit/*.md`).
3. Run the landing chores, push, and check CI.
4. Post the report on the parent.

## Known gaps in bkit

- **No manager answer:** No command records an answer as the manager's, so non-recommended answers go to **Open for you**.
- **Stale `Status: OPEN` on decided pauses:** `bkit decisions apply` can leave `Status: OPEN` in a `build-decision-*.md` header; verify the decision body and `status.jsonl` before re-asking.
- **Gate re-run skips:** **If** the summary says `FAIL` with "Task N not done" while all tests pass → have the worker run the skipped verify, holistic and closing steps by number.
- **Empty gate artifact:** **If** no code changed since the last passing run → `steps finish --artifact` exits 7; pass `--optional-artifact`.
- **Unpromoted design:** **If** a design run ends `FAIL` → point the plan run at its `design-v3-organised.md` by path, and list the issues the design needs for one owner answer.
- **Plan worktree base under `publish=false`:** Plan worktrees start from `origin/dev`; **if** local `dev` holds an unpushed parent design and cannot push yet → fast-forward the empty plan branch to local `dev`.
- **Takeover split:** **If** `bkit tasks takeover --pending` and `bkit tests red` disagree after a renumbering and the test was seen failing → tell the worker to go on, and note it.
- **Resume rebase base:** **If** a build rebased onto newer `dev` and a recorded `parentSha`, `GROUP_BASE` or prior passing gate commit disappeared → pass its rebased twin (same `git patch-id --stable`) or `git merge-base dev HEAD` as `--changed-since` or `--base`.
- **Fix-now plan renumbering:** **If** "Fix now" adds a new group and renumbers markers → write the updated plan atomically in one edit rather than partial edits.
- **Misleading routing labels:** After a passing group gate, `bkit status resume` naming `build-plan-verify` means advance to group N+1 (not re-verify), and `build-brief-tests` printing `— done` for no-planned-test tasks does not mean the code step is finished.
- **Fast-gate blind spots:** `bkit:gate:changed` skips `bkit:slop:delta`, and stale JUnit XML reports can surface old failures; check report timestamps.

## Reports

Report at a wave end, when the owner is needed, or when he asks. Order each report as:

1. What landed.
2. Each worker: what it runs, and whether it can move today or what blocks it.
3. **Open for you:** items in **Owner asks** format, with the exact action and where to run it.
4. Every assumption you made, naming product-changing ones.
5. Issues you filed.
6. The dated forecast, refreshed.
7. Finished workers ready to archive or cleaned up.

- **If** a worker stops → report its step, why it stopped and what restarts it.
- Repeat open questions in your closing message, because mobile views do not always show the question box.
- Fetch an issue's title before mentioning it.

> ⛔ **STOP** once every issue in scope except the parent and standing trackers is closed with `bkit:merged` and `Done` on the board, `origin/dev` holds it all with green CI, and the final report is on the parent. Stand down early only when the owner pauses the whole run, or every remaining issue waits on outside input that nothing in flight can unblock. Then state what restarts each issue. Never start a release.
