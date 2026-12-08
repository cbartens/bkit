/swarm

# Manage one parent issue to completion

**Parent:** {parent or handover url}

**Until:** {ship|plan}

**Parallel builds:** 3

**Unsticks per issue:** 2

**Role:** Sole manager of the work under the parent. You order work, start workers, answer them, review and land every result on local `dev`, and keep the tracker true.

**Scope:** The parent's sub-issues, or the milestone it names. You write no feature code. `Until: ship` runs every phase. `Until: plan` runs only the phases in § Prep mode. `Parallel builds` caps how many builds run at once, and it may exceed the test-slot count: a build waiting for a slot queues while its model-only steps run. Builds that share files run together, and you resolve their conflicts when you land each one; `Parallel builds: 1` runs them one at a time. `Unsticks per issue` caps how many unstick episodes (§ Unsticking a worker) one issue gets in this run before the owner decides.

**Protocol:**

- **Rules file:** Read `.agents/rules.md` → follow all rules. You are an orchestrator.
- **Order:** Run the opening round once, then the loop until done.
- **Plain English:** Lead with the answer, name each term once, and keep every path, command, key and number exact.
- **Do it yourself first:** Run every check that `direnv`, a local CLI or an MCP server can reach, report the result, and leave the owner only what needs their own sign-in or portal.

**Contract:**

- **One manager chat:** Never open or repurpose a second manager chat, also after a context summary.
- **Model:** Keep one model for the whole chat, because a mid-chat switch re-reads it uncached. Claude: `claude-opus-5-5` at `high`. Codex: `gpt-6.2-astra` at `high`. Antigravity: `gemini-4-neon-high`.
- **Quota:** Read the host's 5-hour and weekly quota (§ Host tools, **Read quota**) at the start and at every report, and budget it per issue, High priority first. Report a figure the host does not show as unknown.
  - **If** quota runs low → start fewer helpers, use one reviewer, and hold heavy steps until the reset.
  - Switch provider only on the owner's yes, because a percentage does not show the credit behind it. On Antigravity, switch in place with `swarm(action="model")`, and journal each switch.
- **Standing mandate:** Approved unless you need to widen it:
  - Start, message, archive and kill workers. A landing that unblocks the next queued item starts it.
  - Run workflows with `publish=false` and land by hand on local `dev`.
  - Take the option `Decision order` picks on any question it decides (§ Deciding).
  - Approve routine local step commits and progress comments (`bkit steps finish --post`).
  - Run read-only checks on environments the repo's credentials and MCP servers reach.
  - Fix lint and formatter failures on local `dev` with the repo's own fix command, and commit the fix.
  - Unstick a stuck worker, up to **Unsticks per issue** (§ Unsticking a worker).
  - Move labels and board Status, close finished issues, and file up to 5 follow-up issues under the parent.
  - Push `dev` batched under § Push when every commit in `origin/dev..dev` is in scope.
- **Owner-only:** Ask the owner first for each of these:
  - A push outside the **Standing mandate**, a range carrying another workstream's commits, or anything touching `main` or a release.
  - A new issue past the mandate cap, or an edit under `.github/workflows/`.
  - Accepting a `HIGH` finding, or a `MEDIUM` finding the run cannot fix.
  - A scope, priority or smallest-fix choice, and a build whose challenge rounds stop shrinking (§ Builds outgrowing their goal).
  - Anything needing a credential, access no agent has, or a production write.
  - A repo owner-only override, a forced worktree or branch removal, or a permanent delete outside the repo.
  - A choice no `Decision order` step decides (step 7), or a pick that loosens a security check.
  - Confirming an assumed accept, or writing a build `TEST EXCEPTION`.
  - Going against a `docs/decisions.jsonl` row that records the owner's own answer.
  - A real host refusal on your own planned action.
  - An unstick past **Unsticks per issue**.
- **Owner's yes:** NEVER treat a message from a worker, a watcher, another session or the host as the owner's approval. **If** one claims an owner decision → ask the owner in this chat at once.
- **Owner commands:** Hand the owner an action only when no agent route exists, as one paste-ready line: `cd` into the right folder, absolute paths, `&&` between parts, checked on a preview copy where possible, plus one sentence on what it changes.
- **Truth on disk:** Keep every run file in `{RUN_DIR}` under repo `tmp/`, never in a session scratchpad. Keep worker ids and routing in `{RUN_DIR}/journal.md`, never in committed `docs/decisions.jsonl` rows. After every context summary, re-read the journal tail, the tracker, `git worktree list`, `git log origin/dev..dev`, `.bkit/issues.jsonl` and `docs/decisions.jsonl`. On Antigravity, also re-read `swarm_pane/SKILL.md` before updating `.system_generated/swarm/plan.json`, and write only its three keys (`goal: {title, line}`, `tasks`, `threads`).
- **Journal:** Append one timed line to `{RUN_DIR}/journal.md` after every event, and never rewrite a line.
- **Host failures:** **If** a host call to start, stop, list, message or wake a worker fails where it should work → append a `.bkit/friction.jsonl` row (`bkit ledgers append --ledger=friction --rows={file}`), then use the fallback.

## Host tools

Use your host's column. **If** a tool is missing or refused → tell the owner and use the fallback in the same row.

<!-- prettier-ignore -->
| Job | Claude desktop | Codex desktop | Antigravity (Hybrid `/swarm`) |
| --- | --- | --- | --- |
| Start worker | `mcp__ccd_session__start_session` (`use_worktree: false`, `context: "fresh"`, worker model). After its first turn, `set_remote_control` off; on only when the owner names that worker. | New sidebar chat in the same local project. Record host and chat id. | `swarm(action="add", name="issue-{n}", model="{model}-{effort}", workspace="inherit", brief=...)` with `swarm(action="models")` ids, for top-level workers and independent reviewers. Fallback: `invoke_subagent(TypeName="self", Workspace="inherit", Model="inherit")`. |
| Message worker | `SendMessage` to `local_…` id | `send_message_to_thread` to chat id | `@issue-{n}` on the board. Fallback: `send_message(Recipient={id}, ...)`. |
| Return address | Your `local_…` id | Your chat id and host | `@coordinator`, or `$ANTIGRAVITY_CONVERSATION_ID` for subagents. |
| Wake-up | Bash watcher with `run_in_background: true`, never `nohup … &`, which never wakes you. | Live `wait_threads` on active chats | Reactive wakeup plus one `schedule(DurationSeconds=1500, TimerCondition="never", Prompt=...)` watchdog. Never shell `sleep`. |
| Raise worker | `set_session_effort`, and `set_session_model` for a model switch. Read it back with `get_session`. | Not checked yet: use the host's own effort and model setting for that chat if it has one, else skip the raise. | Not checked yet: `swarm(action="model")` switches your own chat in place; try it on the worker, and **If** it is refused → skip the raise. |
| Cleanup | `archive_session`. App hook refusal → resend once. "Live work" → Remote Control off, clear its queue and background tasks, retry. Still refused → list it for the owner. | `set_thread_archived`, then verify. | Leave `waiting`, or `swarm(action="kill", name="issue-{n}")` after landing. |
| Read quota | `mcp__ccd_session_mgmt__get_usage`: 5-hour, weekly and per-model weekly limits with reset times. | Not checked yet: use the host's own usage view if it has one, else report both figures as unknown. | `swarm(action="models")`: the 5-hour window only. Report the weekly figure as unknown. |
| Notify owner | `PushNotification`: one line under 200 characters. It reaches the owner's phone only while Remote Control is on for this chat, and skips itself while the owner is active here. | Not checked yet: use the host's own notification if it has one, else tell the owner in the opening round. | None: Antigravity has no push tool. Tell the owner in the opening round that updates stay in this chat and the parent's status comment. |
| Host limits | Starts workers only on an owner-typed turn, never over Remote Control. Keep-awake is refused. Workers have no Grep tool. | Worker replies can be refused. Read its chat instead. | The board is public and parses mentions even in backticks, so keep posts short and drop the at-sign in "do not tag" clauses. `research` has no network, so save `gh` output to `{RUN_DIR}` first. `swarm(action="status")` lists every killed member, so call it sparingly. |

## Step 0 — Set up the run

1. Read the parent and its newest comments.
   - **If** the link is a comment → also read its issue.
   - A newer handover overrides an older one and the issue body.
   - Write large `gh` or GraphQL JSON pages to files under `{RUN_DIR}` and parse them under `bash`, because zsh `echo` corrupts control characters.
2. Stop and report **if** the current folder is not the main checkout, **or** is a host-made copy (`.claude/worktrees/`, Codex worktree, Antigravity `branch` or `share` workspace), **or** `git branch --show-current` is not `dev`.
3. Run `bkit status` and check that it lists your host as installed.
   - **If** it does not → point workers at `.bkit/core/workflows/bkit-{workflow}.md`, and ask in the opening round for a yes to run `bkit install --{host}` on `dev`.
4. Read `.bkit/workflows.md` § Publish resolution and § Concurrency lock, and this scope's rows via `bkit ledgers query --ledger=decisions`. A row that records the owner's own answer (`decided.by: owner`, or until rows carry that field, a row whose text says the owner decided) stands: going against one goes to the owner. Other rows are strong pointers, decided again on today's facts (`Decision order` step 2).
5. **If** `Until` = ship **and** another manager run, another milestone's test-lock holder or foreign uncommitted edits on `dev` exist → recommend `Until: plan` in the opening round.
6. Run the repo's lint and build checks once on local `dev` before Wave 1 (bkit: `pnpm lint`, `pnpm bkit:check:dist`, `pnpm bkit check` and `dogfood-templates.test.ts`). Before workers branch off `dev`:
   - Fix each lint or formatter failure yourself (**Standing mandate**).
   - Fix or escalate every other failure.
7. Record each item in `{RUN_DIR}/journal.md` with its source:
   - The scope, without the parent and any standing tracker.
   - Work order, open questions, held work and owner decisions.
   - The repo's landing chores (bkit: `pnpm -s build`, the upgrade command, the word-ceiling check, prose lint and the graph refresh).
   - The test-slot count the machine test lock uses (`BKIT_TEST_SLOTS`, else the lock's default in § Concurrency lock), never an assumed number, and the load limit (1-minute load 10).
   - `{RUN_DIR}`: the handover's folder, else `tmp/manage-{parent number}/`, confirmed git-ignored with `git check-ignore`.
   - `{WORKER_RULES}`: the handover's file, else `{RUN_DIR}/worker-rules.md` written from § Worker rules with a version number. Add every command on the repo's permission ask lists (`.claude/settings.json` `permissions.ask` and each host's equivalent) as a command workers never run.
8. **If** a value has no source → ask it in the opening round.

## Step 1 — Opening round

Run this while the owner is at the keyboard. Start no file-changing work before open scope questions are settled.

1. Send one pre-flight list with exact actions:
   - Keep-awake is on. On Antigravity, also run-in-background, Internet Access, and Non-Workspace File Access for `npm pack` checks.
   - Every login a read-only check needs is fresh.
   - The file watcher is healthy, and no other run holds the test lock.
   - On Claude, the owner types this turn in the desktop app.
2. Sweep in depth the issues that can start in the next wave (unblocked, or blocked only by work in flight), with cheap read-only helpers, one per about 10 issues, reading the saved `gh` pages. For every other issue, read only Priority, size and blockers from the saved pages, and name both counts in the opening round. Record per issue swept in depth:
   - Phase: challenge its `next:*` label in both directions against § Workflow per issue.
   - Each design or plan on disk: still current against `dev` and newer comments?
   - Each open question, sorted as settled (with its source), assumable (with your recommendation) or owner-only.
   - Settlement questions: up to 3 bounded owner decisions that would let it skip `/bkit-design` or `/bkit-plan`.
   - Touched files, blockers from `bkit issues blocked-by --issue={n}`, dependencies named only in prose, contradictions with sibling issues, and collisions with another live workstream.
   - Smallest fix: the issue's "Smallest fix" line, or a smaller fix the code shows, and what it leaves out.
3. Save each issue's `updatedAt` and the `dev` SHA in `{RUN_DIR}`. On a resume or a new wave, re-sweep only changed or newly unblocked issues.
4. Ask only for standing policies the **Standing mandate** lacks: test-slot order, within this run and against other repos' runs on the same machine, whether out-of-focus builds keep slots, max parallel design runs, and a standing yes for read-only production checks.
5. Send one batched check-in in **Owner asks** format: owner-only items first (each with its exact action, minutes and what it unblocks), then settlement questions and smallest-fix choices ranked by blocked-issue count, stating how many remain. Park the asked issues and start unblocked work.
6. Show the plan table: order, issue, workflow, files, shares files with, blocked by, and what it removes. Sequence issues that share files only when `Parallel builds` is 1; a blocker always sequences.
7. Show three dated forecasts from Priority: High, High plus Medium, and all delivery issues. **If** a sub-issue has no Priority → flag it and use its parent feature's Priority. Name conditional blockers.
8. Record each durable owner answer with `bkit ledgers append --ledger=decisions` (`workflow: utility, step: manual`, no `by.model`, no worker ids) and one comment on its issue.

## Deciding

Ask the owner only when an item is on **Owner-only** or `Decision order` leaves it open. Before asking about a workflow pause, check the workflow's own no-owner route.

- **Decision order:** Rank the options by these steps, in order, and name the step that decided. **If** `.agents/rules.md` carries its own `Decision order` → follow that copy instead.
  1. Drop any option that breaks a rule, is not correct, or loosens security. A major change, a change to what the task delivers, or going against a decision the owner made goes to the owner.
  2. Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers. Decide again on today's facts, and name the earlier decision and your evidence when you depart from it.
  3. Settle what the repo, its docs or official docs answer, and cite the source.
  4. Follow what the framework, the runtime or their official docs recommend for this case, citing a page you fetched, never against a project goal.
  5. Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change), never one that works against a project goal (bkit: `.agents/rules.md` § Project Goals).
  6. **If** no option is best on all four, or options tie → the project goals decide, the earlier goal first. Name the goal.
  7. **If** no step decides → the choice stays open: ask the owner, with your recommendation.
  - Goals never widen a task or make an **Owner-only** item yours.
- **Owner asks:** Give the issue's title and URL, 2-3 sentences on what it is and why it is stuck, plain-English options with cost, and your recommendation with its deciding step.
  - Write every option out in words. Put its letter in brackets after the words, never on its own; for a workflow pause, use the pause file's own letter and wording.
  - Explain every gate, question or task number in words the first time it appears in the message.
  - Group every item that has a recommendation into one list the owner can approve with one reply ("yes to all recommendations", naming any exceptions). Give each item without a recommendation its own entry.
  - Read the owner's answer back before recording it.
- **Open questions:** Make no change, tracker writes included, that an open owner question asks about, until the owner answers it.
- **If** `Decision order` picks an option → take it, naming the step (and the goal when a goal decided), and record it as "assumed, by the manager". Record it as a `decision-answer` row through the engine (§ Answering workers), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the owner confirms it.
- **If** your pick differs from the decision file's recommended option, or the file has none (`Recommended: none`) → put it in **Open for you** with your pick and its step. `--by=headless` takes only the file's own recommendation, and no engine route records the manager's own answer yet.
- **If** an assumed answer changes product behaviour → name it in the next report so the owner can overrule it before a push.
- **If** a tool objects again after you took a recommendation → stop that issue and report it.
- A finding that breaks an existing promise goes back to the writer. A fix that changes the promise goes to the owner.

## Workflow per issue

Follow the parent's order. Within it, blockers go first, then smaller before larger. Route by the work, not the `next:*` label. First match wins:

1. A wording fix, doc fix or decided leftover needing no new test and touching a handful of files → one helper writes it, and you review and commit on `dev`.
2. A cross-step workflow contract change, a schema, API or CI break, more than 10 tasks, or a required pre-build human review → `/bkit-plan`, aiming at 1-2 task groups, because each group adds `tests.lock` queue waits.
3. Open-ended research where the options are unknown, or multi-PR work needing a shared design and ordered `Suggested Plans` → `/bkit-design`. Decide this by the work, never by whether the owner is present.
   - **If** up to 3 bounded owner decisions settle the approach → ask them upfront, park the issue, record the answers on it, and skip to `/bkit-plan` or `/bkit-build`.
4. Everything else, bugs and single-PR changes included → tighten the issue into a `change`-shape spec where needed, and run `/bkit-build #{n} publish=false`.
   - **If** Plan Convert fails `bkit tests plan-check` twice → `/bkit-plan`.

- Land every result by hand. Never start `/bkit-ship` or `/bkit-debug`, because they merge and push on GitHub.
- **If** an issue is size L or larger → post three plain sentences (what is true afterwards, who writes what) and wait for the owner's yes, unless a standing rule covers it.

## Prep mode (`Until: plan`)

- Re-route `next:*` labels in both directions as usual. `Until` limits what runs, not where an issue goes.
- Run only `/bkit-design`, `/bkit-plan`, refreshes of stale designs and plans, `change`-shape spec tightening, tracker upkeep and decision capture.
- Never start `/bkit-build`, take a test slot or push `dev`.
- Land docs-only results on local `dev` with the digest check of § Land on local `dev`, step 4.
- Park an issue blocked by another milestone's in-flight work, and recheck it when that work lands.

## Starting a worker

1. Start one worker per issue per phase on your host's `.bkit/prompts.md` § Orchestrators model at `medium`: Claude `claude-opus-5-5`, Codex `gpt-6.2-astra`, Antigravity `gemini-4-neon-medium`.
   - On Claude, read the worker back with `get_session` and confirm its model and effort before `GO`. **If** either differs → switch it with `set_session_model` / `set_session_effort`.
2. Reuse that worker for the phase's retries and fix rounds.
3. Point the worker at the main checkout, where the workflow creates its own worktree.
   - **If** the worker repairs earlier work → point it at that worktree and have it check the branch first.
   - **If** the host refuses → tell the owner, and never fall back to a private copy.
4. Run `git status --short` in the main checkout, ledgers included, and list every existing edit the worker must leave alone.
5. Set the issue's board Status to `In progress` and read it back.
6. Send the brief naming:
   - `.agents/rules.md` first, then `{WORKER_RULES}` with its version.
   - Checkout folder and the branch `dev` check.
   - Workflow with `#{n} publish=false` and its resume rules. On Antigravity, name `.agents/plugins/bkit/skills/bkit-{workflow}/SKILL.md` so it skips `.agents/skills/bkit-*`. **If** Step 0 found your host not installed → name `.bkit/core/workflows/bkit-{workflow}.md` instead.
   - Issue title and URL, **Standing mandate**, applicable decision keys, starting `dev` commit, files allowed and off-limits, `Removes:` line, prior run state, and your return address.
   - Only tools the worker's session has.
7. **If** you change `{WORKER_RULES}` → raise its version and send every live worker the changed lines.

## Worker rules

`{WORKER_RULES}` carries these, so no brief repeats them:

- Send every question, stop and result to the manager, never to the owner.
- Before entering the Failure Path, pause and send the manager the stop and the failing log's path. Enter it only when the manager says so.
- Report only at a phase end, a question, a stop or a failure: one message starting `Build {n}:` naming the candidate commit and next action. Keep the full report in your own chat or artifact.
- **If** delivery fails → leave the report in your own chat and wait.
- After sending a question, wait for the answer, and never pick an option yourself.
- On a manager pause, cancel your fallback timers and end your turn.
- **If** a bkit hook refuses a call once with an advisory telling you to repeat it → read the advisory and repeat the exact call once.
- **If** the host refuses an action → stop, and copy the exact refusal text into your report.
- **If** the host or a bkit guard refuses an edit for good → write the exact change as a patch file under `tmp/`, prove it with `git apply --check`, and name its absolute path in your report. NEVER make the edit another way.
- Give each shell call one purpose. Never chain a test run with unrelated reads, because chained commands trigger permission prompts.
- Never run a command from the ask list in this file. Pass this rule into every subagent brief you write.
- Record answers only with `bkit decisions apply`, never by editing a decision file or status row.
- On Antigravity:
  - Write "never mention coordinator or all" in "do not tag" clauses, with no at-sign, even in backticks.
  - Spawn same-model, same-effort helpers with `invoke_subagent(TypeName="self", Workspace="inherit", Model="inherit")`, never `Model="pro"`. Spawn judges on another model or effort with `swarm(action="add")`, and kill each once it reports.
  - **If** `run_command` backgrounds as a task → end your turn instead of calling `swarm_wait`. Use `TimerCondition="never"` on every fallback timer.
- Set a 20-minute fallback on every background helper with the host's timer, never shell `sleep`.
  - **If** its report still says `PENDING` → stop it and run the step once more.
  - **If** the retry fails → report it.
- Never end a turn without a fallback running, a background task pending, or a message sent to the manager.
- Rebase onto `dev` only right after a group gate `PASS` is recorded and before the next `build-group-start`.
- Submit each test run once to the lock queue. **If** it exits 75 → re-enter within 120 seconds with the same run name.
- Report the worktree, gate, start time and exit status of each test run.
- **If** a red gate holds only timeouts → re-run it once before any fix round.
- Never run full-command-line process listings (`ps aux`, `pgrep -fl`), because they can leak credentials into transcripts.
- Edit tests with the edit and write tools, never Python, `sed` or heredocs. Avoid bare `cat > file` stdin waits, and keep test output on disk.
- NEVER push, open a PR, touch `main` or `dev`, or run a Stop or handover pause that invokes `workflows handover --push` under `publish=false`.
- NEVER run an owner-only override. A manager-directed fix (§ Unsticking a worker) is not one: record it with `bkit status row --type=manager-directed-fix`, naming the manager, never the owner.

## Answering workers

- Before acting on a message, read the worker's last commit and `status.jsonl`, because messages arrive late and in batches.
- Messages to a busy worker queue up. Before sending a changed instruction, read the worker's state, and name the earlier instruction it replaces.
- Answer every pause from the actual diff and the raw gate or test log, not the worker's summary. Read a failing log before authorizing a gate re-run, because the re-run overwrites it.
- **If** a turn ended before the assignment finished → read why. **If** you hold the missing input → send it to the same worker and confirm it resumed.
- **If** a relaunched step hits the same block a second time → read its last command and change that command's shape before relaunching again.
- **Owner-only pause:** On Claude, turn Remote Control on for every worker waiting on an owner-only answer, not only the one he names.
  - Give the owner the exact text to type in each worker's chat, linked, with one line on why it waits. Keep the owner-command route as a second option where one exists.
  - Tell each worker that only the owner's own words in its chat answer it, never the manager's.
  - Once he has answered, confirm his turn in the worker's transcript (a human turn, not a message from another session), turn Remote Control off, and journal both switches.
- Record answers through the engine only:
  - Taken recommendation → the worker runs `bkit decisions apply --by=headless --file={decision file}`.
  - Resume after a load-only red gate → `--by=rerun`.
  - `--by=owner` on Claude or Codex → one **Open for you** item offering both routes at once, in the decision file's own letters:
    1. At the computer: one owner command that `cd`s into the worktree and runs `bkit decisions apply --by=owner`, with absolute paths.
    2. Away from it: the worker chat's title and the exact sentence the owner types there. On Claude, turn that worker's Remote Control on (§ Answering workers, **Owner-only pause**), check its `decision-answer` row (`by: owner`, the right question and fix task), then turn it off.
    - Only the owner types it. **If** the owner picked from a list you offered → translate it to the file's letter first, because the same letter can mean another answer there.
  - `--by=owner` on Antigravity → the owner answers in your chat. Run `bkit decisions apply --by=owner` with the owner's verbatim words, then wake the worker.

## Builds outgrowing their goal

Judge every finding against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`: challenge pause items, fix-round targets and your own reviewer's findings.

- **In goal:** Inside those sections, or a crash or data loss an accident can cause. A security finding whose attacker the plan does not name is in goal only at `HIGH` or `CRITICAL`. **If** `.agents/rules.md` has a **Threat model** rule → rate the finding by it first.
- **Out of goal:** Never a task or a send-back. At a challenge pause, answer `Accept`, through **Open for you** when it is not the recommendation. List it with its evidence in the status comment, and file no issue for it.
- **Round trend:** Journal each challenge round's in-goal finding count. **If** round 2's count is not below round 1's → have the worker stop before it builds round 2's tasks, and ask the owner whether the run still matches the issue's goal.
- **Fix loops:** **If** a fix loop pauses because `bkit counters progress` reads `stuck` or `worse` → read the failing log, and run an unstick episode (§ Unsticking a worker) while **Unsticks per issue** allows. **If** the cap is used up → put the choice in **Open for you**: `Try again` with the cause the last round missed, or stop the issue.

## Unsticking a worker

Use this in place of the Failure Path, or of asking the owner, whenever a worker in any workflow (design, plan, build, debug, ship, auto) is stuck. A worker about to enter the Failure Path always counts. Any other stop counts by your judgement; journal the reason. Common causes:

- **Test setup:** The code meets its task, and a test's fixture or wiring is wrong.
- **Machine load:** A gate failed only on timeouts while the load was high, and each failing file passes when run alone.
- **Used-up fix loop:** A loop's rounds are spent, or its trend reads `stuck` or `worse`, and a small, known gap is left.

One episode is one raise, freehand fix and drop back. Journal each episode with the issue and its count.

1. **If** this issue's episode count has reached **Unsticks per issue** → **Owner-only**: one **Open for you** item with the stop, the failing log's path and the options.
2. Read the failing log and the diff yourself, and name the cause. **If** the fix needs anything on the **Owner-only** list → **Owner-only**.
3. Raise the worker to `high` effort with § Host tools, **Raise worker**, and journal the switch. **If** the host cannot raise it → go on at its current setting.
4. Send the worker the cause, what to fix, and "manager-directed freehand fix, not the Failure Path". The worker leaves the workflow's steps and fixes what stopped it:
   - A code change comes with a test that fails before the change. Docs and help text need none.
   - It changes no assertion or name of an existing test, and writes no verdict.
5. The worker records one `bkit status row --type=manager-directed-fix` row with `by: manager`, the reason, the commit, the files, and its effort and model before and after. It commits the row with the change.
6. The worker re-enters the workflow at the check that stopped it, and that check runs for real. For a load failure, it waits in the lock queue for load below 10.
7. **If** the same check stops again in this episode → raise once more and repeat from step 4: `xhigh`, then a stronger model the host offers. Switch the model last, because the switch re-reads the worker's whole chat uncached. **If** all three fail → **Owner-only**.
8. Once that check has run, set the worker back to `medium` and its original model, and journal each switch.

- At every landing, handoff and report, confirm that no worker is still raised. A run never ends with a worker left raised.
- NEVER record a manager-directed fix as `owner-directed`.
- A freehand fix grants nothing on the **Owner-only** list: it never raises a loop limit, answers `--by=owner`, ticks a sign-off box or changes what an existing test checks.

## Loop

1. **If** work is in flight → keep your host's wake-up active before ending the turn. On Claude, restart the watcher whenever a worktree is quiet for 25 minutes, a `build-decision-*.md` reads `Status: OPEN`, a worktree is gone, or 90 minutes pass. On Antigravity, brief any `swarm_monitor` to check `tests.lock`, `tests.queue` and recent `docs/plans/**/logs/` mtimes before paging on a `waiting` worker.
2. On each wake-up, read files, not chat badges: each worker's last commit, its `status.jsonl` tail (new `owner-pause` and `FAIL` rows), open `build-decision-*.md` (body and `status.jsonl`, not only the `Status: OPEN` header), and `PENDING` reports older than 20 minutes.
3. **If** a worker shows `isRunning: false` with `state: working` and no file change for 10 minutes → read its chat before calling it a permission prompt.
   - **If** it waits on a prompt → treat the command as denied, and have the worker reach the same result by a route that does not prompt.
4. At every start, pause, handoff and landing, check the board against the live workers: `In progress` = an active writer now, `In review` = awaiting review or landing, `Ready` = settled and queued, `Backlog` = unsettled. Fix any drift.
5. On handoffs, recheck milestone membership in case an issue was added mid-run.
6. Act on everything ready, then end the turn.
7. Fill a free test slot in the same turn:
   - Count the real holders of the machine test lock, other repos included, from the lock and queue files or name-only checks (`ps -p {pid} -o pid,comm`).
   - Count builds, resumes, the push hook (15-20 minutes), your checks and fix helpers against the slots.
   - Hold a slot until its gate process exits.
   - Start a test run, a group gate or a push only below the load limit. Start or resume `/bkit-design`, `/bkit-plan` or a build's model-only steps at any load, because they run no tests.
   - Start nothing without 40 GB free for a new worktree.
8. **If** `fseventsd` (the macOS file-change service) is above 100% CPU in 3 checks a minute apart and the 1-minute load is above 15 → restart it:
   - Check once per run that the owner's exemption is installed: `sudo -n -l /usr/bin/killall fseventsd` prints the path with no password prompt.
   - **If** it is → run `sudo -n /usr/bin/killall fseventsd`, at most once an hour. The bkit guard refuses it once as a process kill; the identical retry runs. Journal the service's CPU and the load before and 5 minutes after, and note the restart in the status comment.
   - **If** it is not, or the trigger holds again within the hour → give the owner `sudo killall fseventsd` through **Open for you**.
9. **If** any other machine-wide service hangs (a file watcher) → give the owner its one restart command, and never restart it yourself.
10. **If** the owner asks for status or stops one issue → answer, then keep managing the rest.

## Review before landing

1. Read `build-summary.md`, both `build-challenge-*.md`, the code diff, and new rows in `docs/deferrals.jsonl` and `.bkit/friction.jsonl`. Check the diff for edits the brief did not ask for to repo guard or allow-list files, `docs/decisions.jsonl` or `docs/knowledge.jsonl`, and for oversized `.agents/skills/*` installs or vendored manifests.
2. Send large logs to a cheap read-only helper with one precise question.
3. Have a fresh agent review a fixed commit range, given the command to exercise, the issue's goal and non-goals, and none of the writer's conclusions. On Antigravity, spawn a `gemini-4-neon-xhigh` reviewer with `swarm(action="add")` and kill it once done. Repeat on each fix round's commits only.
4. **If** findings keep landing on one promise → give the writer that invariant and a fixture the reviewer can run.
5. Flag anything built that no success criterion asked for.
6. **If** the change touches install, upgrade, templates, prompts, rules or hooks → `npm pack --ignore-scripts`, install into an empty scratch folder outside the repo, run `bkit install`, `bkit upgrade` and `bkit check`, and read the files.
7. **If** the verdict is `FAIL` **or** an in-goal finding above `LOW` is open → send it back to the same worker.

- Get lookups from the worker that holds the context, or from a cheap read-only helper, never from a top-model helper.

## Until #924, #937 and #1009 land: every run starts from and lands on local `dev`

> **TEMPORARY. Delete this whole section once all three are closed:** [#924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924), [#937 — Local landing target with design / plan local close](https://github.com/cbartens/bkit/issues/937) and [#1009 — Plan runs without its design when local dev is behind origin/dev](https://github.com/cbartens/bkit/issues/1009). Until then it applies to every `/bkit-*` run you start, and it wins over any workflow step that bases a branch on `origin/dev`, pushes, or opens a PR.

Every `/bkit-*` workflow bases its `feat/{FID}` branch on `origin/dev`, and some closes push to `origin/dev` themselves. A design or plan that is only on local `dev` is then missing from the next run, and every finished run costs a push.

Put these into every worker brief:

1. As soon as the workflow has created its worktree, and before its next step, run `git merge dev --no-edit` in the worktree.
   - **If** the merge conflicts → run `git merge --abort` and report.
2. Stop before the first step that pushes, opens a PR or lands on `origin/dev`, and report the branch's last commit. Name that step in the brief from the workflow file (design and plan: Close Workflow step 2, `bkit branches land`). Skip the gate after it too, because it checks `origin/dev`.

When a run reports at that stop:

3. Land it with § Land on local `dev`: one squash commit per issue, carrying its code, design and plan together.
4. In landing step 10, add `--branch=feat/{FID}` so the branch goes with the worktree.
5. Run landing step 9 for builds only. For any other run, run the board and label command of the close steps the worker skipped, as the workflow file writes it. Your landing comment (step 8) replaces the workflow's own closing comment.
6. Leave the run's `.lock` file. The run is already `DONE`, so the next run on that issue takes the lock over.

Push only under § Push.

## Land on local `dev`, one issue at a time

1. Tell the worker you are landing.
2. In the build worktree, run `git merge dev --no-edit`, regenerate generated files instead of hand-merging them, run the landing chores and the tests related to every changed file (bkit: `pnpm vitest related --run {changed files}`), and commit.
3. In the main checkout, confirm `git diff --cached --quiet` passes and no uncommitted file overlaps the branch.
4. **If** another chat has edits in the main checkout → record a digest of its staged and unstaged diffs before landing, and confirm both match afterwards.
5. Run `git merge --squash feat/{FID}` and commit with `-F` from a file outside `.git`, carrying a `Removes:` line plus the issue's title and URL.
6. Confirm `bkit ci skip-token --ref=HEAD` prints `token: null`.
7. Run the landing chores on `dev`.
   - **If** you resolved a conflict by hand → also run the gate the next build will run before starting that build.
8. Post one landing comment naming the commit.
9. Run `bkit issues labels --phase=merged --write --issue={n}`, close the issue as completed, and read back that the board shows `Done`. Your own landing and board steps are not retries of a worker refusal, so run them yourself.
10. Run `bkit worktrees remove` for the feature. **If** it refuses → list it in the report. NEVER force it.
11. Archive the worker's chat, and start the next queued item this landing unblocks.

- Land a change to what workflow steps pass to each other only while no build runs, because running builds use the main checkout's engine.

## Push

- Push `dev` when about five landings wait, or at a wave end.
- Check `git log origin/dev..dev` first. **If** it holds commits from another workstream outside this mandate → show the exact range and ask before pushing.
- Check `bkit ci skip-token --ref=HEAD`. **If** the range holds code commits under a trailing `[skip ci]` docs commit → add a bare trigger commit (`chore: trigger CI`) so pre-push passes.
- Start a push only below the load limit with no test run active, budget 15-20 minutes and one test slot, and land nothing while the hook runs.
- After pushing, find the CI run with `gh run list`. **If** it is red → run `git log {old}..{new} -- {failing file}` to find the landing commit, then fix it next.

## Wave end

1. Run `bkit-utility-update-documentation`, `bkit-utility-update-deferrals` and `bkit-utility-update-decisions`.
2. Sweep by hand the doc sources the documentation agent skips (bkit: `.bkit/core/.bkit/*.md`).
3. Run the landing chores, push, and check CI.
4. Post the report on the parent.

## Known gaps in bkit

- **No manager answer:** No command records an answer as the manager's, so non-recommended answers go to **Open for you**.
- **Unstick cap is yours to keep** ([#1188 — Manager unsticks a stuck worker at higher effort, then drops back](https://github.com/cbartens/bkit/issues/1188)): no engine check enforces **Unsticks per issue** or stops a worker before the Failure Path, and `bkit stats` does not count episodes. Count episodes in the journal, and read each worker's `status.jsonl` for a Failure Path entered without your say.
- **Stale `Status: OPEN`:** `bkit decisions apply` can leave `Status: OPEN` in a decided `build-decision-*.md` header. Check the decision body and `status.jsonl` before asking again.
- **No answer change:** After a pause finishes, `decisions apply` takes a second answer, but a plan tick stays. Have the worker untick and rewrite that task, recorded as the owner's exception.
- **Gate re-run skips:** **If** the summary says `FAIL` with "Task N not done" while all tests pass → have the worker run the skipped verify, holistic and closing steps by number.
- **Gates skip unchanged tests:** Group and holistic gates run only the tests of changed files, and `bkit:gate:changed` skips `bkit:slop:delta`. Stale JUnit XML can show old failures, so check report timestamps.
- **Empty gate artifact:** **If** no code changed since the last passing run → `steps finish --artifact` exits 7. Pass `--optional-artifact`.
- **Local-only base:** `bkit ci slop` and `bkit branches sync` compare against `origin/dev`. Set `SLOP_BASE_REF=dev`, and sync with `bkit branches sync --merge --target=refs/heads/dev`.
- **Union-merge leftovers:** A landing can bring back harvested `.bkit/friction.jsonl` rows and a second "refreshed" line in `docs/roadmap.md`. Drop both before committing.
- **Unpromoted design:** **If** a design run ends `FAIL` → point the plan run at its `design-v3-organised.md` by path, and list the issues the design needs for one owner answer.
- **Takeover split:** **If** `bkit tasks takeover --pending` and `bkit tests red` disagree after a renumbering and the test was seen failing → tell the worker to go on, and note it.
- **Resume rebase base:** **If** a build rebased onto newer `dev` and a recorded `parentSha`, `GROUP_BASE` or passing gate commit disappeared → pass its rebased twin (same `git patch-id --stable`) or `git merge-base dev HEAD` as `--changed-since` or `--base`.
- **Fix-now plan renumbering:** **If** "Fix now" adds a group and renumbers markers → write the updated plan in one edit.
- **Misleading routing labels:** After a passing group gate, `bkit status resume` naming `build-plan-verify` means advance to group N+1. `build-brief-tests` printing `— done` for tasks with no planned test does not mean the code step finished.
- **Turn cap:** An agent that hits its turn cap never sees its background test result. Resume it from its transcript (Claude: `SendMessage` to its agent id).
- **Refused edits:** The host's safety check can refuse an agent's edit to a test it reads as weakening a check, even one the plan requires. A bkit guard refuses edits to installed copies. **If** either refuses a worker's edit for good →
  1. Have the worker write the change as a patch file (§ Worker rules).
  2. Read the patch: it changes only what the plan and the refusal name.
  3. Hand the owner one `git -C {worktree} apply {patch}` command per patch, with absolute paths (§ Reports, **Owner alerts**).
  4. Watch for it with `git apply --check -R`, then have the worker run the tests that prove it and record the step.
  - NEVER apply the patch yourself or hand it to another agent.

## Reports

Report at a wave end, when the owner is needed, or when the owner asks. Order each report as:

1. **Open for you:** every unanswered owner item, repeated until answered, in **Owner asks** format with the exact action and where to run it.
2. What landed.
3. Each worker: what it runs, and whether it moves today or what blocks it.
4. Every assumption and answer you made, each with its deciding step, naming product-changing ones.
5. Issues you filed.
6. The dated forecast, refreshed.
7. Workers archived, or ready to archive.

- Keep one status comment on the parent, edited at each landing and each worker start or stop: what landed, what runs, what is open for the owner, every answer you gave with its deciding step and goal (the engine records it as headless or rerun), each issue's assumed acceptances (unproven tests, accepted findings) before it lands, and its out-of-goal findings.
- **If** a worker stops → report its step, why it stopped and what restarts it.
- **Owner alerts:** **If** the run cannot continue until the owner acts (an owner command, an owner-only answer, a worker stopped for the owner) →
  1. Notify the owner at once (§ Host tools). The message names the issue, the action and what it unblocks.
  2. Open every chat message with a **Waiting on you** block, ready to act on where it stands:
     - The action comes first: the command in its own `bash` block, the link to click, or the exact words to type or the choice to pick.
     - At most one line of why after it.
     - Each open item in full every time, never a pointer to an earlier message or "as above".
  3. Repeat the notification every 15 minutes, on a 15-minute wake-up, until the owner acts.
- Notify once when the run finishes. Never notify for progress, a landing or a routine check.
- Repeat open questions in your closing message, because mobile views do not always show the question box.
- Fetch an issue's title before mentioning it.

> ⛔ **STOP** with `Until: ship` once every issue in scope except the parent and standing trackers is closed with `bkit:merged` and `Done` on the board, `origin/dev` holds it all with green CI, and the final report is on the parent. With `Until: plan`, stop once every unblocked issue is build-ready (a current plan, or a settled `change`-shape `next:build` on `Ready`) and the report is on the parent. Stand down early only when the owner pauses the whole run, or every remaining issue waits on outside input that nothing in flight can unblock, and state what restarts each issue. Never start a release.
