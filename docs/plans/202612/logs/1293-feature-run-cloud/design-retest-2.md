# Live Retest 2: Codex Cloud With Push Access

Run on 2026-12-26 from 23:27 to 23:31 UTC by the orchestrator, in the owner's chat and with the owner's approval ("done, rerun the test"). It answers Q-G. It replaces the push result of C12 (`design-spike.md`), which was a 403.

## Setup

Codex CLI 0.179.0, `codex exec --cloud --json "<task>"`, with no `--env`, so no prepared cloud environment was used. The work branch was `feat/1293-spike-codex`. Before the run, the owner opened the GitHub app `ChatGPT Codex Connector` to give it access to this repo. The same push had been refused with a 403 before that step.

## Results

<!-- prettier-ignore -->
| Claim | Result | Evidence |
| --- | --- | --- |
| A script starts a Codex cloud session with no person at a terminal | `SETTLED` | Thread `6b304d6e-4534-83ec-ac15-a6ec9d000081`, exit 0 |
| The session pushes to the named branch | `SETTLED` | `ad01e7e76` on `feat/1293-spike-codex`, on the first attempt |
| A script wakes the same session, and it reads an answer pushed while it waited | `SETTLED` | `codex exec resume --cloud --json <thread-id> "<message>"` took 49 s. The session fast-forwarded onto `db6263bcd`, read the code `pelican-73` and pushed `6ec6287ba`. Its earlier checkout was still there |
| No Actions run, no PR and no stray branch | `SETTLED` | None listed for the branch, and no `codex/` branch on GitHub |
| bkit's agent hooks run in the session | `REFUTED` without a prepared environment | A command that reads `core.hooksPath`, which the guard refuses on this machine, ran. The first push was not held. No hook text reached the session |
| The start command can turn the hooks on | `REFUTED` | `--dangerously-bypass-hook-trust` with `--cloud` exits 1: `--cloud cannot apply local provider, profile, permission, or worktree options` |
| Git's pre-push hook runs in the session | `REFUTED` without a set-up environment | `core.hooksPath` was unset, and an earlier session that day had no `.husky/_`, `vale` or `node_modules/.bin/bkit` |

## What the Design Must Take From This

- **Push access is the owner's one-time step:** the 403 went away after the owner's visit to the GitHub app's settings. The 403 names the owner's login, not the app, so the warning for it must name the app.
- **The hooks are the only blocker found, and only on an unprepared machine:** start, push, wake and reading an answer all work from a script. This run says nothing about a session in a prepared environment.
- **Prepared environments come first:** [#1365 — Set up a bkit cloud environment for Claude, Codex and Cursor](https://github.com/cbartens/bkit/issues/1365) sets up one `bkit` environment per host and proves the hooks and push checks there. It blocks [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293).

## Not Tested

- A saved Codex cloud environment (`--env`) that installs dependencies and the git hook. It can bring back the pre-push checks. Codex trusts hooks declared in its machine policy file, `requirements.toml`, without a person's approval (https://learn.chatgpt.com/docs/hooks), so its install script may be able to turn the agent hooks on. The docs do not say whether a cloud session reads that file.
- Waking a session after its machine was reclaimed.
- Stopping a session, and several sessions at once.
