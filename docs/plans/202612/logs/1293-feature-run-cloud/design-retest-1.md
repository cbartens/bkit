# Live Retest 1: Starting a Claude Cloud Worker From the Manager's Chat

Run on 2026-12-26 from 13:37 to 13:44 UTC by the orchestrator, in the owner's chat and with the owner's approval ("yes run the live test now"). It answers Q-C and Q-E, and part of Q-D and WS-13. It replaces C1's conclusion that no unattended Claude start was proven; `claude --cloud "<task>"` itself still needs a terminal.

## Route Tested

`RemoteTrigger`, the Claude Code tool behind `/schedule`, called from a Claude desktop chat (Claude Code 2.1.358, permission mode bypass). The login is the chat's own claude.ai login, so no trigger token and no visit to claude.ai were needed. The saved task used the existing `bkit` cloud environment and `claude-sonnet-5-6`. Its work branch was `feat/1293-spike-task`, cut from `origin/dev`.

## Results

<!-- prettier-ignore -->
| Claim | Result | Evidence |
| --- | --- | --- |
| A Claude chat creates and starts a cloud session with no person at a terminal | `SETTLED` | `create` and then `run` each returned HTTP 200. `run` returned the session id at once. The session was working 26 s after the start |
| The session clones from GitHub and does not hold this machine's unpushed work | `SETTLED` for this route | `origin` was github.com. `git cat-file -t` on local `dev` commit `411d2c1e4`, which is not on GitHub, failed with exit 128 before any fetch |
| A script wakes a session that another Claude Code session started | `SETTLED` | `claude -p "<message>" --cloud <session-id> --output-format json` returned `ok: true` with exit 0 in 5 s, 3 s of it waiting for stdin. The message "a program can't drive a cloud session if another Claude Code session started it" did not appear |
| A woken session reads an answer pushed while it waited (C17, Q-E) | `SETTLED` | Commit `259b36317` held the code `heron-42`. The woken session rebased onto it and quoted the code in `2dbd923d3` |
| The session pushes to the named branch | `SETTLED` | `2dbd923d3` on `feat/1293-spike-task` through the pre-push hook. No `claude/` branch reached GitHub |
| The manager reads the session's state | `SETTLED` for this route | `list_runs` returned `worker_status`. `get_run_log` returned each command, its result and the reason the first push failed |
| No Actions run and no PR | `SETTLED` | None listed for the branch |

## What the Design Must Take From This

- **Connectors:** `create` attached ten claude.ai connectors, Gmail, Google Drive, Supabase and Vercel among them, although none was asked for. An `update` with `clear_mcp_connections: true` emptied the list before the run. A bkit start must always clear them.
- **Starting branch:** the session started on `main` at `4b9096ed` (release 6.3.0) in a shallow clone with no `dev`. The worker must check out `feat/{FID}` first and read the workflow from there. Not tested: whether the host then uses that branch's hooks, skills and dependencies.
- **Run status is not a result:** `last_run.status` was `SUCCEEDED` after the first push had been refused. Only the branch shows that work is done.
- **Unpinned prose rules:** the first push was refused by 3 `write-good` errors in files the push did not touch, because `.vale.ini` names no version. It passed after the worker installed v0.4.1. This blocks cloud builds in this repo until it is pinned.
- **Guard holds:** the guard held the first branch switch and the first push, and each identical retry ran. A command that read `core.hooksPath` was refused outright.
- **Saved tasks cannot be deleted by the tool:** reuse one task per repo instead of creating one per build. Not tested: changing a task's prompt and running it again.

## Not Tested

- The same tool from the CLI and in other permission modes. The docs say that creating, changing or running a task needs permission.
- Waking a session after its machine was reclaimed (C13).
- Stopping a session.
- Several sessions at once.

## Limits From the Docs

30 starts per hour per task and 100 per hour per account (https://code.claude.com/docs/en/routines, § Usage and limits). The feature is a research preview, so it may change.
