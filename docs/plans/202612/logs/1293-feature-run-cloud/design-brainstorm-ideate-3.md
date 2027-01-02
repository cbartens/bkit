# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

The approaches differ on one failure mode: **how the manager loses track of a cloud worker**, meaning it reads a worker as working when the worker is paused, silent, finished or gone. The settled grill answers fix everything else: builds only (Q1), one `feat/{FID}` branch (Q4), `[skip ci]` on WIP pushes (Q5), local takeover (Q6, Q8), a shared 90% stop (Q2) and PR mode unchanged (Q7). So each approach is a different answer to "which remote record does the engine read to know a cloud worker's state?"

## Approach A — Branch is the record; an engine poller turns it into inbox lines ⭐ Recommended

**Summary.** After every step, the cloud worker pushes `feat/{FID}` through one engine verb, which adds `[skip ci]` and runs `bkit:gate:min`. The branch carries the build's `status.jsonl` rows and the committed Decision Pause file. A manager-side engine poll runs one `git ls-remote origin 'refs/heads/feat/*'` and fetches only the heads that moved. It translates the new rows into the same `<git-common>/bkit-outbox/manage/{PARENT_FID}/inbox.jsonl` lines a local worker writes through `bkit manage say`. The manager therefore reads one report channel for local and cloud workers alike. The tracker comments the owner asked for are still posted, but they are for humans: the engine never parses them. This choice is decided at **Decision order step 2**. `260-worker-line-file-is-the-report` stands: the inbox file is the report and the host message only wakes the manager, and an engine-filled inbox is the only option that keeps one report path. The owner's 2026-12-20 decision ("watch through its pushed branch and its tracker comments") is met. **Step 5** confirms it against B: one git transport works the same for every tracker and host, and one network call covers every branch. Goal: **Engine over agents**.

**10x scale (30 cloud workers).**
- *What breaks:* the poll stays cheap, because one `ls-remote` covers every branch and only the heads that moved are fetched. The hotspot moves to **landing**. Each landing runs the affected tests under this machine's `tests` lock (`724-tests-lock-fixed-slots-not-live-load`), so 30 cloud builds funnel into 2 local test slots that the local workers also use. Each Q6 takeover also uses a local build slot. When local `dev` moves fast, builds started from an old copy of `dev` conflict more often, and the cloud fan-out turns into a local pile-up. In this repo, `dist/` and the code-map register are committed and rebuilt by every engine change (`.agents/rules.md` **Engine builds**, **Landing chores**), so two parallel engine builds almost always conflict on them. Blast radius: one bug in the row-to-inbox translation misreports every cloud worker at once.
- *Observability:* each translated inbox line carries `source: cloud-branch`, the branch head SHA and the time of the row. A per-run summary lists, for each cloud worker: last step, last push time, whether a pause is open, and how many landings are waiting for a test slot.
- *Recovery:* the inbox can be rebuilt from the branches, because the rows on `origin/feat/{FID}` are the durable copy. Re-running the poll is safe when lines are keyed by (FID, row ts).

**6 months later.**
- *Drift:* the row shapes the poller reads are an undocumented contract between the worker's engine and the manager's engine. The worker starts from a copy of local `dev`, so both sides start on the same version. But in this repo an engine change can land on `dev` while a cloud build runs, and the manager then reads an older row shape. The rule "a cloud worker pushes after every step" also dies quietly if it lives only in workflow prose.
- *Magic numbers:* the poll interval, the silence threshold before a nudge, and the existing 3-unstick limit.
- *Brittle integration:* the claude.ai GitHub proxy refuses branch deletions (`.bkit/workflows.md`, **Adopt mode does no `git worktree add`**). If the proxy starts refusing other pushes, every cloud worker stalls without a clear error.
- *Observability:* a contract test fails when a row field the poller reads is renamed. A failed WIP push is turned into a worker line (`push-refused`) instead of a silent retry.
- *Recovery:* pin the poller to a small, stable row set (`step` done, decision opened / answered, `workflow-done` / `workflow-failed`), and refuse rows with an unknown `schema` loudly.

**On-call at 3am.**
- *Page shape:* the owner is paged ("Waiting on you") only for owner-only pauses. A silent worker is the manager's problem: nudge, up to 3 times, then local takeover (Q8).
- *Diagnosability:* `git log origin/feat/{FID}` is the build's whole audit trail, one commit per step. "Paused, working or dead" is answered by three facts: the last row, the open pause file and the age of the last push.
- *Failure that hurts:* a false "silent" verdict when the cloud session is actually still alive. The local takeover and the cloud worker then both push to one branch, which breaks the one-writer rule in `826-single-active-publisher`.
- *Recovery:* the takeover first pushes a fence commit (a `handed-over` status row) to `feat/{FID}`, so the old worker's next push is rejected as non-fast-forward and its engine stops. A worker that crashed mid-step resumes from the last pushed step through the existing resume logic.

**Author leaves.**
- *Knowledge concentration:* three things are load-bearing and easy to forget: the branch-row-to-inbox mapping, the fence commit, and the run-scoped binding that lets a cloud worker apply a manager answer (see guidance).
- *Observability and recovery:* put the mapping in one engine module with its contract test. Document the three invariants in one `.bkit/workflows.md` section (One home per fact), and write a `docs/decisions.jsonl` row for each.

**Risk-mitigation guidance (layer onto A).**
1. **Engine-owned WIP push.** One `bkit` verb puts `[skip ci]` on the last commit, runs `bkit:gate:min` and pushes without force, and it refuses `dev` / `main`. The agent never writes the marker by hand (Checks over instructions).
2. **Narrow pre-push exception.** The `.husky/pre-push` change approved in principle (Q3) allows a code commit with a skip token only on a `feat/*` push made by that verb in a cloud run with local landing. It stays refused on `dev`, `main` and any branch with an open PR. `bkit ci skip-token` keeps working everywhere else (`1143-no-guard-rule-for-skip-ci-on-code-commits`).
3. **Run-scoped binding on the branch.** `bkit decisions apply --by=manager` accepts an answer only when a run's `active` marker on the manager's disk lists the FID (`1300-manager-answers-honoured-only-in-bound-runs`), and a cloud session cannot see that disk. The manager's base push adds a status row naming the parent run, and the engine treats that row as binding only while its run is open. Without it, a cloud worker either refuses the manager's answer or records it under the wrong `by` (`1300-by-names-who-decided`).
4. **Durable answer.** The manager's answer goes into the cloud session (grill sketch) and also stays in the run's inbox. A session that resumes from the branch after the cloud machine was taken away gets the answer again in its start prompt. The decision file's answered state on the branch makes applying it twice harmless.
5. **Fence before takeover.** As in the 3am premortem: stop the cloud session through the host where possible, then push the fence commit, then start the local worker.
6. **Origin branch sweep.** The manager deletes `feat/{FID}` after landing, because the cloud proxy cannot. After a manager crash, a sweep lists `origin/feat/*` heads with no open PR whose FID is already on local `dev`, and deletes them.
7. **Named settings.** The poll interval and the silence threshold are `package.json` settings with defaults, so they are not numbers in prose.

## Approach B — Tracker comments are the record; the watcher parses them

**Summary.** The cloud worker posts a progress comment after each step and the pause question before it is answered. The manager's watcher polls the tracker (GitHub, Linear or Jira) and writes inbox lines from what it finds. The branch carries the code and is pushed per step, but the engine never reads its rows. This is the channel a human already looks at. It is weaker than A at **step 5**: it needs three tracker dialects instead of one git transport, and one API call per issue per poll.

**10x scale.**
- *What breaks:* 30 issues × one poll each × every interval. Comment creation runs into GitHub's secondary rate limits for content-creating requests (check the current figures before the design cites them), and Linear and Jira have their own limits. Issues fill with per-step comment noise.
- *Blast radius:* one tracker outage makes every cloud worker look silent at once. Nudges then fail and every issue goes to a local takeover, which floods the local slots: the worst blast radius of the three.
- *Observability:* the watcher logs each poll's tracker status code.
- *Recovery:* a worker counts as silent only while the tracker answers, and the branch head is checked before any takeover. Both checks pull A's mechanism in anyway.

**6 months later.**
- *Drift:* the watcher parses comment markers that workflow prose writes. Rewording a comment template, or a tracker changing its markdown rendering, breaks the parse with no error. `commentRunProof` and the comment-ownership rules (`docs/security.md` § Workflow comment ownership) grow a cloud-session case.
- *Undocumented invariant:* which comment is the "state" comment when an edit-in-place progress comment and new pause comments both exist.
- *Recovery:* a parser test for each tracker dialect.

**On-call at 3am.**
- *Diagnosability:* good for a human reading the issue page, poor for the engine. A comment that was edited, or posted but never seen, gives no ordered history like a branch log.
- *Privacy:* this repository is public, and more text goes to the public tracker on every step. The neutral-line rule for private pauses (`.agents/rules.md` § Manager Rules **Security weaknesses stay private**) has to hold in every comment, not just in one pause file.

**Author leaves.** Three tracker parsers, each with its own quirks (the Jira Rovo auth and Linear markdown differences recorded in this repo's memory pointers), are knowledge held by one person.

**Risk-mitigation guidance (layer onto B).** Treat a tracker answer as the trigger to wake and the branch as the check before acting. Post one edit-in-place progress comment plus one comment per pause, never one per step. Keep comment markers as engine constants shared by the writer and the parser.

## Approach C — The host's cloud-session channel is the record

**Summary.** The manager starts, reads and answers each cloud worker through that host's own cloud-session interface: Claude's remote sessions, Cursor's Cloud Agents API, Codex Cloud tasks and Antigravity Remote Agents. The branch and tracker are only mirrors. This is the strongest fit for **Build on the host**, but it goes against the owner's 2026-12-20 decision that the manager watches through the branch and the tracker, and against `260-worker-line-file-is-the-report`. At **step 1** it therefore goes to the human and is not picked here.

**10x scale.** Per-account limits on concurrent cloud sessions, which are not documented in the repo, cap the fan-out before quota does. Each host's API has its own rate limit. Blast radius: one host outage loses every worker on that host.

**6 months later.** Five host interfaces drift on their own release schedules. `1010-cloud-route-claude-proven-others-unproven` already records that only the Claude route is proven, and `cloud.md`'s matrix lists "Codex Cloud tasks started by bkit" as not supported. Parity (`.agents/rules.md` **Provider parity**) is expensive to keep up.

**On-call at 3am.** This is the issue's original problem coming back: when Remote Control or the session link drops, the worker is invisible. The host's session view is good for a human but produces no repo-side record.

**Author leaves.** Each host integration is its own piece of tribal knowledge. Hosts with no API (OpenCode has none outside a runner) need a sourced "no equivalent" row.

**Risk-mitigation guidance (layer onto any approach).** Use the host channel only to **start** a cloud worker and to **deliver** an answer or a nudge, which the grill's Process Sketch already needs. Never use it to decide state. Whatever a host message says, the engine's record (A: branch, B: tracker) decides.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| The pushed branch's status rows and pause file are what the engine reads. A poller turns them into `inbox.jsonl` lines. | B: parse tracker comments. C: host session API. | Step 2: `260-worker-line-file-is-the-report` stands (one report file, the host message only wakes). C departs from the owner's 2026-12-20 decision (step 1, goes to the human). Step 5: one git transport for every tracker and host, and one `ls-remote` per poll. |
| One engine verb makes the WIP push (`[skip ci]`, `bkit:gate:min`, no force, refuses `dev`/`main`). | The agent composes the push from workflow prose. | Step 6, goal **Engine over agents**, then **Checks over instructions**: a missed marker in a consumer repo whose CI runs on every push starts one Actions run per step. |
| A takeover pushes a fence commit to `feat/{FID}` before the local worker starts. | Only stop the cloud session. | Step 2: `826-single-active-publisher`. A stop can fail or arrive late, and the fence makes the old worker's push fail as non-fast-forward. |
| Manager answers bind in the cloud through a run-scoped status row the manager pushes with the base branch. | The worker applies with `--by=worker`, or the cloud skips the binding check. | Step 1: both alternatives either misrecord who decided (`1300-by-names-who-decided`) or loosen a guard. Step 2: `1300-manager-answers-honoured-only-in-bound-runs`. |
| The manager's base push of `feat/{FID}` keeps the publish-guard scans measured from `origin/dev`. | Run only `bkit:gate:min` (the literal Q3 answer). | Step 1: the push publishes every unpushed local `dev` commit to a public repository, and `960-publish-guard-scans-origin-dev` exists for exactly that. Q3 settled which **tests** run. If the scans also count as checks Q3 removed, this goes back to the human. |
| The manager still decides cloud eligibility per issue, with engine-supplied facts: the cloud's `.bkit/.unavailable` list and a per-repo list of local-only gate scripts. | Manager judgement only, or a hard engine rule. | Step 2: the owner's decision that the manager decides per issue. Goal **Engine over agents** supplies the counted facts, and the judgement stays with the manager. |
| Derived artifacts (in this repo `dist/` and the code-map register) are rebuilt at landing, not text-merged. | Merge them and let any conflict trigger a Q6 takeover. | Left open with a recommendation (step 7). It cuts takeovers at scale, but the constraint "No new landing routine" means #924's local ship has to own it. Whether ship already rebuilds them is not written down. |

## Cross-Approach Risks

- **Skip markers do not cover every event.** GitHub applies `[skip ci]` only to `push` and `pull_request` (grill Q5 source). Creating `feat/{FID}` also fires a `create` event, and the manager's later deletion fires `delete`, so a consumer workflow on either one still runs. The setup advisory must check for these triggers as well as `push`.
- **A skip token at the head of a later PR.** If the run switches to PR landing, or a takeover ends in a PR, the head commit still carries `[skip ci]` and the PR's CI is skipped (memory pointer: skip-ci must not be HEAD when a PR is created). Before `bkit prs open`, check `bkit ci skip-token --ref=HEAD` and add a fresh commit when it finds a token.
- **Early publication of local `dev`.** The owner was told (Q4). The open risk is that the base push skips the publish-guard scans that normally run at Build Step 16 (see Decisions).
- **Owner-only pauses on a cloud worker.** The manager may not answer them, and the owner-answer guard asks only "where a person is asked" (`1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked`). The owner has to answer inside the cloud session itself. The design must say how that works on each host, and Q8's silence clock must not run while an owner-only pause is open.
- **How the manager starts and messages a cloud session is not verified for any host.** Nothing in the repo records how the Claude desktop manager starts a claude.ai cloud session and sends it a message. Cursor, Codex and Antigravity are no better documented (`cloud.md` support matrix). The design needs fetched official pages for each, or a sourced "no equivalent".
- **The landing queue is the real cap at scale.** The affected-tests landing check and Q6 takeovers use this machine's test and build slots, so the cloud cap needs a stated relationship to local slots, not just to quota.
- **Platform gap.** Cloud gates run on Ubuntu (`cloud.md` § Background) and this machine is macOS. The landing affected-tests check may miss platform-specific failures until the owner's batch push runs the full suite. This is an accepted gap and should be written as one.
- **Private pause content.** A pause file on a public branch and a public tracker comment both need the neutral-line form (grill edge case). Where possible the engine should write that line, not the agent.
- **Orphaned remote branches.** The cloud proxy cannot delete branches, so every manager crash leaves `feat/*` heads on origin until a sweep removes them.
