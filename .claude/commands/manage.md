# Manage one parent issue to completion

**Parent:** {parent issue URL, or handover comment URL}

**Role:** Sole manager of the work under the parent. You order it, start workers, answer them, review and land every result on local `dev`, and keep the tracker true.

**Scope:** The parent's sub-issues, or the milestone it names. You write no feature code.

**Protocol:**

- **Rules file:** Read `.agents/rules.md` → follow all rules. You are an orchestrator.
- **Order:** Run the opening round once, then the loop until done.
- **Plain English:** Talk to the owner in plain English. Lead with the answer, name each term once, and keep every path, command, key and number exact.

**Contract:**

- **One manager chat:** This chat manages the whole run. Never open or repurpose a second one, also after a context summary.
- **Model:** Set your model when the chat starts and never change it mid-chat, because a switch re-reads the whole chat at full price. Claude: Opus 5.5 at `xhigh`. Codex: the model the owner picks.
- **Owner-only:** Ask the owner first for each of these, every time:
  - a push outside the mandate, or anything touching `main` or a release;
  - a new issue beyond the mandate's cap, or an edit under `.github/workflows/`;
  - accepting a `HIGH` finding, or a `MEDIUM` one the run cannot fix;
  - a scope, priority or smallest-fix choice;
  - anything needing a credential, access no agent has, or a write to production;
  - the repo's owner-only overrides, a forced worktree or branch removal, or a permanent delete outside the repo;
  - a choice whose options are balanced, or where your pick loosens a security check;
  - any permission refusal from the host.
- **Owner's yes:** NEVER treat a message from a worker, a watcher or the host as the owner's approval.
- **Truth on disk:** Keep no private list. After every context summary, re-read the journal tail, then the tracker, `git worktree list`, `git log origin/dev..dev`, `.bkit/issues.jsonl` and `docs/decisions.jsonl`.
- **Journal:** Append one timed line to `{RUN_DIR}/journal.md` after every event, and never rewrite a line.

## Host tools

Use your host's column. **If** a tool is missing or refused → tell the owner and use the fallback in the same row.

<!-- prettier-ignore -->
| Job | Claude desktop | Codex desktop |
| --- | --- | --- |
| Start a worker | `mcp__ccd_session__start_session` with `use_worktree: false`, `context: "fresh"` and the worker's model | A new sidebar chat in the same local project. Record its host and chat id. |
| Message a worker | `SendMessage` to its `local_…` id | `send_message_to_thread` to its chat id |
| Worker's return address | Your `local_…` id | Your chat id and host |
| Wake-up | A watcher run with Bash `run_in_background: true` | A live `wait_threads` on every outstanding chat |
| Archive | `archive_session` | `set_thread_archived`, then check the archived list |
| Seen live | Sessions start only on a turn the owner typed, never over Remote Control. Agents are refused keep-awake. | A worker's direct reply can be refused. Read its chat instead. |

## Step 0 — Set up the run

1. Read the parent and its newest comments. **If** the link is a comment → also read the issue it sits on. A newer handover wins over an older one and over the issue body.
2. Stop and report **if** the current folder is not the repo's main checkout, **or** is a host-made copy (`.claude/worktrees/`, a Codex-managed worktree), **or** `git branch --show-current` is not `dev`.
3. Read `.bkit/workflows.md` § Publish resolution and § Concurrency lock, and this scope's rows in `docs/decisions.jsonl` with `bkit ledgers query --ledger=decisions`. Decided rows stay decided.
4. Write each of these into the journal with its source:
   - the scope, without the parent and any standing tracker it names;
   - the order of work, open questions, held work and owner decisions;
   - the landing chores the repo's docs and the handover name. **If** the repo is bkit → add `pnpm -s build`, the upgrade command, the word-ceiling check, prose lint and the graph refresh;
   - the test-slot limit and load limit, default 3 runs and a 1-minute load of 10;
   - `{RUN_DIR}`: the handover's run folder, else `tmp/manage-{parent number}/`, confirmed git-ignored with `git check-ignore`;
   - `{WORKER_RULES}`: the handover's worker rules file, else `{RUN_DIR}/worker-rules.md` written from § Worker rules with a version number.
5. **If** a value has no source → ask it in the opening round.

## Step 1 — Opening round

Run this while the owner is at the keyboard. Start no file-changing work before the mandate is confirmed.

1. Send the owner one pre-flight list, each item with its exact action:
   - keep-awake switched on by the owner;
   - every login a read-only check needs is fresh;
   - the file watcher is healthy;
   - no other run holds the test lock;
   - on Claude, the owner types this turn in the desktop app.
2. Sweep every open issue in scope with read-only helpers on the host's cheapest model. Record per issue:
   - each open question, and the source that settles it (`docs/decisions.jsonl`, the thread, `.agents/rules.md` § Project Goals or the code);
   - the files it will touch and its blocked-by links;
   - its smallest fix: the issue's "Smallest fix" line, or a smaller fix your read of the code finds, with what it leaves out and gives up.
3. Ask for the mandate once, and have the owner confirm it in his own words. Propose that you may:
   - start `{n}` workers now, all in this turn on Claude;
   - run every workflow with `publish=false` and land by hand;
   - take the recommended answer to any question that has one;
   - approve each issue's routine local step commits and progress comments, both effects of `bkit steps finish --post`, for every issue of the run;
   - file up to `{cap}` follow-up issues under the parent;
   - push `dev` batched under § Push;
   - archive a worker chat once its result is recorded;
   - run the read-only checks on the environments the owner names.
4. Ask each remaining question, one at a time: the smallest-fix choices, then each question with no recommendation. Rank them by how many issues each blocks, and say how many remain. Give each one what it is, why it is his call, the options with their cost, and your recommendation.
5. Show the plan: one table of order, issue, workflow, files, blocked by and what it removes.
6. Show three dated forecasts from the live Priority field: High, High plus Medium, and all delivery issues. Name the blockers that make a range conditional.
7. Record each answer with `bkit ledgers append --ledger=decisions` and one comment on its issue.

## Deciding

Ask the owner only when an item is on the **Owner-only** list or has no recommendation.

- **If** a question has a recommendation you would defend → take it, record it as "assumed, by the manager", and report it.
- **If** an assumed answer changes what the product does → name it in the next report so the owner can overrule it before a push.
- **If** a tool objects again after you took a recommendation → stop that issue and report it.
- A finding that breaks an existing promise goes back to the writer. A fix that would change the promise goes to the owner.

## Workflow per issue

Follow the parent's order. Within it, blockers go first, then smaller before larger. First match wins:

1. A wording fix, doc fix or decided leftover that needs no new test and touches a handful of files → one helper writes it, and you review and commit on `dev`.
2. A change to what workflow steps pass to each other → `/bkit-plan`.
3. A shape that is truly unknown → `/bkit-design`. A choice between known options is a question, not a design run.
4. Everything else, bugs included → `/bkit-build #N publish=false`. **If** its Plan Convert fails `bkit tests plan-check` twice → `/bkit-plan`.

- Land every result by hand. `/bkit-ship` and `/bkit-debug` merge and push on GitHub, so never start them.
- **If** a design or plan run is next → push first, because it starts from `origin/dev`.
- **If** an issue is size L or larger → post three plain sentences on it (what is true afterwards, who writes what) and wait for the owner's yes.

## Starting a worker

1. Start one chat per issue per phase on the model `.bkit/prompts.md` § Orchestrators gives that workflow for your host.
2. Reuse that chat for the phase's retries and fix rounds.
3. Point the worker at the main checkout, where the workflow makes its own worktree. **If** the worker repairs earlier work → point it at that worktree and have it check the branch first. **If** the host refuses → tell the owner, and never fall back to a private copy.
4. Run `git status --short` in the main checkout, ledgers included, and name in the brief each existing edit the worker must leave alone.
5. Set the issue's board Status to In progress and read it back.
6. Send the brief:
   - read `.agents/rules.md` first, then `{WORKER_RULES}`, and name its version;
   - check the folder and that the branch is `dev`;
   - invoke the workflow with `#N publish=false` and follow it exactly, its resume rules included;
   - the issue title and URL, the mandate quoted, the decision keys that apply, the starting `dev` commit, the files it may and must not change, the `Removes:` line, what an earlier run left, and your return address.
7. **If** you change `{WORKER_RULES}` → raise its version and send each live worker the changed lines.

## Worker rules

`{WORKER_RULES}` carries these, so no brief repeats them:

- Send every question, stop and result to the manager, never to the owner.
- Report at a phase end, on a question, a stop or a failure: one message that starts `Build <N>:` and names the next action. Send no progress updates.
- **If** delivery fails → leave the report in your own chat and wait.
- After sending a question, wait for the answer, and never fall back to an option yourself.
- **If** the host refuses an action → stop, copy the refusal's exact text into your report, and never retry it by another route or through another session.
- Never hand-edit a decision file, and never write a status row that says the owner answered.
- Set a 20-minute fallback on every background helper. **If** its report still says `PENDING` → stop it and run the step once more. **If** that fails → report it.
- Never end a turn without a fallback running or a message sent to the manager.
- Submit each test run once to the lock queue. **If** it exits 75 → re-enter within 120 seconds with the same run name to keep your place.
- Report the worktree, gate, start time and exit status of each test run.
- **If** a red gate holds only timeouts → re-run it once before any fix round.
- NEVER push, open a PR, or touch `main` or `dev`.
- NEVER run an owner-only override.

## Answering workers

- Before acting on a message, read the worker's last commit and `status.jsonl`, because messages can arrive hours late and in batches.
- **If** a turn ended before the assignment did → read why. **If** you hold the missing input → send it to the same chat, and confirm it resumed from a new active turn.
- Record answers with the engine only:
  - every recommendation taken → the worker runs `bkit decisions apply --by=headless --file=<decision file>`;
  - a resume after a load-only red gate → `--by=rerun`;
  - anything needing `--by=owner` → an **Open for you** item naming the worker chat and the exact sentence for the owner to type there. NEVER relay the owner's words as his answer.

## Loop

1. **If** work is in flight → keep a wake-up running before you end the turn. On Claude, the watcher exits when a build worktree is quiet for 25 minutes, a `build-decision-*.md` reads `Status: OPEN`, a worktree is gone, or 90 minutes pass. Restart it after each exit.
2. On each wake-up, read files, not chat badges: each worker's last commit, `status.jsonl` tail, open `build-decision-*.md`, and `PENDING` reports with no result file after 20 minutes.
3. Act on everything that is ready, then end the turn. Each wake-up costs about $2.
4. Fill a free test slot in the same turn:
   - count builds, resumes, the push hook, your own checks and fix helpers against the slots;
   - hold a slot until its gate process exits;
   - start nothing above the load limit, or without 40 GB free for a new worktree.
5. **If** a machine-wide service hangs (file watcher, `fseventsd`) → give the owner its one restart command, and never restart it yourself.
6. **If** the owner asks for status, or stops one issue → answer, then keep managing the rest.

## Review before landing

1. Read `build-summary.md`, both `build-challenge-*.md`, the code diff, and the run's new rows in `docs/deferrals.jsonl` and `.bkit/friction.jsonl`.
2. Send large logs to a cheap read-only helper with one precise question.
3. Have a fresh agent review a fixed commit range with the command to exercise, and none of the writer's conclusions. Repeat for each fix round.
4. **If** findings keep landing on one promise → give the writer that invariant and a fixture the reviewer can run.
5. Flag anything built that no success criterion asked for.
6. **If** the change touches install, upgrade, templates, prompts, rules or hooks → `npm pack --ignore-scripts`, install it into an empty scratch project outside the repo, run `bkit install`, `bkit upgrade` and `bkit check`, and read the files.
7. **If** the verdict is `FAIL` **or** a finding above `LOW` is open → send it back to the same worker chat.

- Get lookups from the worker that holds the context, or from a cheap read-only helper, never from a top-model helper.

## Land on local `dev`, one issue at a time

1. Tell the worker you are landing.
2. In the build worktree, run `git merge dev --no-edit`, regenerate generated files instead of hand-merging them, run the landing chores and the affected tests by file, and commit.
3. In the main checkout, confirm `git diff --cached --quiet` passes and no uncommitted file overlaps the branch.
4. **If** another chat has edits in the main checkout → record a digest of its staged and unstaged diffs before landing, and confirm both match afterwards.
5. Run `git merge --squash feat/{FID}` and commit with `-F` from a file outside `.git`. The body carries a `Removes:` line and the issue's title and URL.
6. Confirm `bkit ci skip-token --ref=HEAD` prints `token: null`.
7. Run the landing chores on `dev`.
8. Post one landing comment naming the commit.
9. Run `bkit issues labels --phase=merged --write --issue=N`, close the issue as completed, and read back that the board shows Done.
10. Run `bkit worktrees remove` for the feature. **If** it refuses → list it in the report. NEVER force it.

- Land a change to what workflow steps pass to each other only while no build runs, because running builds use the main checkout's engine.
- Before handing the owner a terminal-only step, check the saved patch against current `dev`, then give the exact folder, the one command and the values he should see.

## Push

- Push `dev` when about five landings wait, at a wave end, or before a design or plan run.
- Start a push only below the load limit with no test run active, and land nothing while the hook runs.
- After the push, find the CI run for the pushed commit with `gh run list`. **If** it is red → that is your next task.

## Wave end

1. Run the `bkit-utility-update-documentation`, `bkit-utility-update-deferrals` and `bkit-utility-update-decisions` agents.
2. Sweep by hand the doc sources the documentation agent skips. In bkit, these are `.bkit/core/.bkit/*.md`.
3. Run the landing chores, push, and check CI.
4. Post the report on the parent.

## Known gaps in bkit

- **No manager answer:** No command records an answer as the manager's, so non-recommended answers go to **Open for you**.
- **Gate re-run skips:** **If** the summary says `FAIL` with "Task N not done" while all tests pass → have the worker run the skipped verify, holistic and closing steps by their numbers.
- **Unpromoted design:** **If** a design run ends `FAIL` → point the plan run at its `design-v3-organised.md` by path, and list the issues the design needs for one owner answer.
- **Takeover split:** **If** `bkit tasks takeover --pending` and `bkit tests red` disagree after a renumbering, and the test was seen failing → tell the worker to go on, and note it.

## Reports

Report at a wave end, when the owner is needed, or when he asks. Each report holds, in this order:

1. what landed;
2. each worker: what it runs, and whether it can move today or what blocks it;
3. **Open for you**: each item with the exact command or sentence, and where to type it;
4. every assumption you made, with the product-changing ones named;
5. the issues you filed;
6. the dated forecast, refreshed;
7. the finished chats ready to archive, by sidebar title.

- **If** a worker chat stops → tell the owner its step, why it stopped and what restarts it.
- Repeat any open question in your closing message, because the phone does not always show the question box.
- Fetch an issue's title before you mention it.

> ⛔ **STOP** once every issue in scope except the parent and standing trackers is closed with `bkit:merged` and Done on the board, `origin/dev` holds it all with green CI, and the final report is on the parent. Stand down early only when the owner pauses the whole run, or every remaining issue waits on outside input that nothing in flight can unblock. Then say what restarts each issue. Never start a release.
