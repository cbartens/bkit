# Design Recheck

A check of `design-v3-organised.md` against every item under `Design Impact` in `design-spike.md`, run after the owner accepted the reviewed design. Every invalidated element (C1, C2, C3, C4, C8, C11, C14, C16) is revised in the design. Two of the revisions do not hold together with the measured results (RC-1, RC-2). RC-3 corrects the rule that RC-1 added. RC-4 is an owner decision taken during the recheck.

## CRITICAL

- **RC-1. A missing tool cannot be reported by a push that needs the same tool.**
  - **Where:** § Key Edge Cases **The host environment lacks a tool the push checks need**, § Architecture components table (**Clone adoption in the branch route**), F3 steps 1 (setup check), 5 and 7, F5 steps 3 and 4, D25, § Data Model `cloud-gap` row, WS-4, WS-9, WS-10 and, for Claude, WS-14.
  - **What the design says:** when the setup check finds that vale, the husky hook or the `bkit` binary is missing, the worker appends `cloud-gap`, pushes and stops, "so a missing tool costs one start".
  - **Why it does not hold:**
    - Vale missing: every gate the hook can choose runs `bkit:lint:prose`, `bkit:gate:min` included, and that exits 6 without vale. In the live test, push 1 changed only docs and was refused for exactly this reason (`design-spike.md` C16). The `cloud-gap` push is refused the same way, F3 step 5 classes it as permanent, and the manager sees only silence: at least 45 minutes and up to 3 nudges.
    - The `bkit` binary missing: the engine that would run the check and write the row is the thing that is missing. The live Cursor clone was in this state (`design-spike.md` C11).
  - **What the revision must give:**
    - The worker still tries the `cloud-gap` push, because it works for a gap that does not block the hook.
    - When no row can reach the branch, the manager learns of the stop from the host's session or run state that F5 step 3 already reads. A session that the host reports as ended, on a branch with no open pause and no terminal row, is fenced at once with reason `cloud-gap`, with no nudge and no wait for `--silent-after`. A local worker continues.
    - On a host whose session state the manager cannot read, the silence path stays the fallback, and the design says so plainly. The Claude session-state probe in WS-13 already settles whether Claude is such a host.
    - Do not add a hook exception or skip a check for the `cloud-gap` push: that loosens a gate, and the owner has approved no such change (`Decision order` step 1). Never use `--no-verify`.
    - Every statement that promises a pushed `cloud-gap` row for each missing tool, or one start as the cost on every host, is revised to match.

- **RC-2. The clone preparation must name the full fetch refspecs.**
  - **Where:** § Architecture components table (**Clone adoption in the branch route**, **Engine pushes in the branch route**), F3 step 1 (item 2) and step 2, D22, WS-4.
  - **What the design says:** "Fetch `origin/dev` and unshallow the clone (`git fetch --unshallow origin` when the clone is shallow)", and "fetches `origin/feat/{FID}`" before each push.
  - **Why it does not hold:** the live Claude clone holds one branch. In a single-branch clone, `git fetch origin dev` writes only `FETCH_HEAD` and creates no `refs/remotes/origin/dev`. This was reproduced in a throwaway shallow single-branch clone on 2026-12-26: the plain fetch left no `origin/dev`, and the full refspec created it. The spike's working sequence used the full form (`design-spike.md` C14 cases 5 and 7, C16 push 3). With the plain form, `pushBase` still finds no base and the full gate runs, and a fence check that reads `refs/remotes/origin/feat/{FID}` can read a stale tip.
  - **What the revision must give:** name the commands once in F3 step 1, in this order: `git fetch origin dev:refs/remotes/origin/dev`, then `git fetch --unshallow origin` when the clone is shallow, then point `refs/heads/dev` at `baseSha`. State that the per-step fetch updates `refs/remotes/origin/feat/{FID}` by its full refspec too. The other places refer to F3 step 1 instead of repeating the commands.

- **RC-3. The ended-session fence can fire on a healthy worker.**
  - **Where:** F5 step 3 (the watcher-tick bullet), with F4 steps 7, 8 and 10, D24, and the workstreams that restate the rule (WS-9, WS-10, WS-14).
  - **What the design says:** on each tick, after that tick's `follow`, a session that the host reports as ended, on a branch with no open pause and no terminal row, is fenced at once.
  - **Why it does not hold:**
    - A worker ends its turn at every pause. The manager's answer push closes the pause (F4 step 7) before the wake is sent (F4 step 8). A tick between the two sees an ended session, no open pause and no terminal row.
    - `follow` runs before the host state is read. A worker that pushes `workflow-done` and ends between the two looks like one that stopped without a row. The fence push is then refused, fetched and retried (F5 step 6), so it lands on top of a finished build.
    - When the tick's fetch fails, the branch view is stale, so a missing row proves nothing.
  - **What the revision must give:**
    - Read the host state first, then run that tick's `follow`, so the branch view is at least as new as the state.
    - Skip the rule on a tick whose fetch failed.
    - Count a session as ended only when the run that ended is the one begun by the manager's newest start or wake. A pause whose answer is pushed but whose wake is not yet sent still counts as open.
    - A wake that the host refuses, or a session that cannot resume, keeps following F4 step 10 (a replacement session), not this fence.
    - State the rule in full once, in F5 step 3. The other places refer to it.

- **RC-4. A tracker comment tells the manager to check a stopped worker (owner decision, 2026-12-26).**
  - **Owner's words:** "What about using tracker comments as fallback? We already post them we could adjust the format and content to carry things we need", then, on the proposal, "Comments should just tell the manager something is wrong / needs checking and where to find details all else is on branch".
  - **Where:** § Architecture **One data path** (the bullet that says the engine never parses tracker comments) and the components table (`bkit branches follow`), § Reuse & Prior Art, § Data Model (report-file kinds), § Key Edge Cases, F3 (the stops), F5, D1, D15, D24, § Risks (probes), WS-1, WS-5, WS-7, WS-10, WS-12, WS-13, WS-14, and the P-1 deliverable only if it becomes wrong.
  - **What the revision must give:**
    - **When it is posted:** when a cloud worker stops and needs the manager to look: a failed setup check or `cloud-gap`, the push-failed stop, and a hand-off. The engine tries the push first, then posts the comment through the tracker adapter whether or not the push went through. A comment does not pass the pre-push hook, so it still reaches the manager when the push is refused. A fenced stop posts nothing, because the manager caused it.
    - **What it says:** the build's FID, that the worker stopped and needs checking, and where the details are: the branch when the row was pushed, else the cloud session. It is one fixed line that a program can match, inside the engine's normal generated comment. It carries no cause text, no answer, no log and no session URL (the manager notes hold the URL).
    - **What it never does:** it carries no state. Answers, progress, hand-off details and completion stay on the branch. It never closes a pause and never proves a build is done.
    - **How the manager reads it:** `follow` reads new comments with one request per tick for all workers (on GitHub, REST `repos/{owner}/{repo}/issues/comments?since=...`), and only while a bound worker has pushed nothing since the last tick. A match becomes one new report-file line of kind `check`, keyed by the comment id. It counts only when it names a bound FID, is newer than that worker's newest start or wake, and its author has write access to the repo, because anyone can comment on a public repo.
    - **What the manager does with `check`:** it looks at the branch first. A row there is handled as today. When the branch has no row that explains the stop, the manager fences with reason `cloud-gap` and a local worker continues, with no nudge and no silence wait.
    - **Order of signals:** the branch, then the comment, then the host's session state (the ended-session rule), then silence. The later ones stay as they are for the cases a comment misses: the `bkit` binary is missing so nothing posts it, the post fails, or the tracker is `none`.
    - **Trackers:** the read goes through the tracker adapter. GitHub, Linear and Jira each need it, or the design says which one falls back to the later signals.
    - **D1 and D15:** revise both. The branch stays the only record, and the reasons against tracker answers stand. What changes is that a comment may wake the manager's check, as a host message wakes a worker (`260-worker-line-file-is-the-report`: the message only wakes). One request for all workers answers the cost objection in D15.
    - **Probe:** each supported host posts this comment from its cloud machine while a push is refused. The engine's GitHub comment call uses REST, which the Claude proxy is expected to allow, but no live test has posted one from a cloud machine. Record which account the comment is posted as, because the author check depends on it.

## OPTIONAL

None.

## OUT OF SCOPE

None.
