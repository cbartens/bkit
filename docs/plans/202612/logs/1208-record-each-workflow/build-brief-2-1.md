# Brief: group 2 — Prove the harvest output is unchanged by the move

Plan: Record each workflow's host, model and effort from one chat reader Implementation Plan

## Why and what

### Context & Goals

After a workflow run, bkit often cannot say which host (Claude Code, Codex, Cursor, OpenCode or Antigravity) ran it, which model did the work, or at what effort. Three gaps cause this: only Claude Code and Antigravity get a `session` row; the Claude Code check can name the wrong host when a host launches another from its shell; and the `outcome` row holds no host, model or effort. This plan builds one shared chat reader (`.bkit/core/engine/shared/chats.ts`) out of the harvest's readers, moves the harvest and the close's context-size readers onto it, records the host on all five hosts (or `unknown`), and records host, model and effort for the main chat and each subagent prompt in the `outcome` row. Gaps are accepted: a value a host's files do not hold is left empty or marked `configured`, never guessed.

**Related Issues:**

- #1208 — Record each workflow's host, model and effort from one chat reader (Ready, `next:build`) — https://github.com/cbartens/bkit/issues/1208
- #836 — Record which host and model ran each workflow, on every host (closed as not planned; stopped branch `feat/836-record-host-model`) — https://github.com/cbartens/bkit/issues/836
- #1207 — Ship the harvest as bkit harvest stats and bkit harvest friction (waits on this issue) — https://github.com/cbartens/bkit/issues/1207
- #1201 — Record live subscription quota and usage on every workflow run (reads tokens through `shared/chats.ts`) — https://github.com/cbartens/bkit/issues/1201
- #526 — Telemetry: record per-workflow OpenCode cost in stats.jsonl — https://github.com/cbartens/bkit/issues/526
- #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity — https://github.com/cbartens/bkit/issues/1046

---

### Narrative

A maintainer or consumer runs a bkit workflow on any of the five hosts. When the run closes, `.bkit/stats.jsonl` names the host that ran it, and the model and effort that did the work, for the main chat and for each subagent prompt, and `bkit stats` shows them per run.

### Success Criteria

- A run on each of the five hosts writes a `session` row naming that host, with a chat fingerprint whenever the host gives a chat id. A host that can't be told apart writes `platform: "unknown"`.
- A Codex, Cursor or OpenCode run started from a Claude Code shell, including through `bkit cursor` / `bkit opencode`, is recorded as that host, not `claude-code`.
- The `session` row lookup used at close filters by workflow and run, so one run never takes another run's host.
- The `outcome` row lists host, model and effort for the main chat and for each subagent prompt, each marked read, matched by time or configured. Fields the host doesn't keep are empty. `bkit stats` shows host, model and effort per run.
- The harvest, the close and the context-size readers all use `shared/chats.ts`; no other code in the engine or the harvest opens a host's chat files. The harvest's `harvest/stats.md` output is unchanged by the move, except these intended fixes:
  - A Codex subagent's counts no longer include the parent history Codex copies into the start of the subagent's file.
  - Antigravity and Cursor CLI subagents are listed under the chat that started them, not as main chats of their own.
  - Antigravity thinking tokens (`1.4.9`) are recorded on their own; output stays `1.4.3`, which already includes them. Antigravity cache-write, which the files never hold, is left empty instead of 0.
  - Antigravity model calls gain their effort and their time.
  - `openDb` no longer uses immutable mode, so rows still in a host database's `-wal` file are counted.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Per-agent-call snapshot lines in the workflows | `Exempt`: the close-time reader meets the goal | #836 re-scope comment |
| A `bkit-host` commit trailer | `Exempt`: the `session` row and `outcome.models` meet the goal | Future phase |
| Reading chat files during the run, with checkpoints, a cache or crash handling | `Exempt`: the close reads once | Future phase |
| An exact match of every model to the single agent call that used it | `Exempt`: the agent name is still recorded wherever the host's files give it | Future phase |
| Shipping the rest of the harvest (`bkit harvest stats`, `bkit harvest friction`) | `Exempt`: `shared/chats.ts` is built so it can serve it | #1207 |
| Run cost and idle time | `Exempt`: they read the records this plan returns | #526, #1046 |
| Quota and usage tokens per workflow | `Exempt`: reads tokens through `shared/chats.ts` | #1201 |

## Where it fits

- Group 1: One shared chat reader — done
  - TASK 1: Create `shared/chats.ts` with the format helpers and the Claude Code and Codex readers — done
  - TASK 2: Add the OpenCode and Cursor readers and link chats to a run — done
  - TASK 3: Add the Antigravity reader — done
  - TASK 4: Point the harvest at `shared/chats.ts`, with `harvest/stats.md` changed only by the listed fixes — done
  - TASK 5: Move the close's context-size readers onto `shared/chats.ts` — done
- Group 2: Prove the harvest output is unchanged by the move — this group
  - TASK 11: Compare `harvest/stats.md` from a five-host fixture home before and after the move, and settle the Codex count change — open
- Group 3: Host, model and effort per run — next
  - TASK 6: Detect the host at workflow start and resume, `unknown` included — open
  - TASK 7: Let each host's session-start hook confirm its own host — open
  - TASK 8: Add the `outcome.models` entries and the configured-value reader — open
  - TASK 9: Record host, model and effort for the main chat and each subagent prompt at close — open
  - TASK 10: Show host, model and effort per run in `bkit stats`, and update the docs — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Compare `harvest/stats.md` from a five-host fixture home before and after the move, and settle the Codex count change
  - **DEPENDS ON:** 4
  - **CREATE:** `scripts/harvest/fixtures/five-hosts/`: a fixture home with at least one main chat and one subagent chat for each of Claude Code, Codex, OpenCode, Cursor and Antigravity; Codex includes a `sessions/` rollout, its `.jsonl.zst` copy and an `archived_sessions/` rollout. Fixture data only: no real-home numbers, paths or chat ids.
  - **CREATE:** `scripts/harvest/fixtures/five-hosts-stats.md`: the pre-move `harvest/stats.md` of that fixture home, built by running `scripts/harvest/bkit-harvest.mjs` as it stood at the group 1 start commit, committed beside the fixture as the expected snapshot.
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: build `harvest/stats.md` from the fixture home with the current harvest and compare it to the snapshot; every differing line must match a fix listed in § Success Criteria.
  - **UPDATE:** `listCodex` in `.bkit/core/engine/shared/chats.ts`: find why the harvest's Codex count rose after the move (seen on a real home; record no real numbers). **If** it is a double count or a wrong fold → fix it there. **If** it is a fix (a chat or call the old scanner missed) → add it, with the reason, to § Success Criteria's listed fixes.
  - **DONE WHEN:** the fixture comparison is committed as a passing test; the Codex count change is either fixed or listed in § Success Criteria with its reason; no tracked file holds a real-home number or path.
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes` fails on the fixture home and its snapshot not existing
    - `scripts/harvest/bkit-harvest.test.mjs` `the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent` fails on a Codex chat or call counted more than once

<!-- bkit:task 11 end -->

### Earlier tasks this group depends on

- TASK 4 (group 1, done): Point the harvest at `shared/chats.ts`, with `harvest/stats.md` changed only by the listed fixes — `scripts/harvest/bkit-harvest.mjs`, `scripts/harvest/bkit-harvest.test.mjs`, `package.json`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One reader for every host's chat files | `.bkit/core/engine/shared/chats.ts` | `rg -l -e 'subagents or \.gemini or antigravity or rollout- or opencode\.db or state\.vscdb'` over `.bkit/core/engine` and `scripts` (non-test files); `grep -n 'function listClaude' and the other list and scan functions in scripts/harvest/bkit-harvest.mjs`; `docs/capabilities.md` | `scripts/harvest/bkit-harvest.mjs` — covers all five hosts, not shipped; `run-facts.ts` `claudeContextBlock` / `antigravityContextBlock` — two hosts, context only | NEW | (c): the harvest's list and read functions and the close's readers are Supersession Inventory `DELETE`s; the code moves into the new module |
| Link a chat to a run, and the issues a chat names | `.bkit/core/engine/shared/chats.ts` | `grep -n 'function chatRuns or function issueRef' scripts/harvest/bkit-harvest.mjs` | `scripts/harvest/bkit-harvest.mjs` `chatRuns`, `issueRef` | NEW | (c): both are Supersession Inventory `DELETE`s, moved into `shared/chats.ts` |
| Five-host fixture home for the harvest | `scripts/harvest/fixtures/five-hosts/` | `ls scripts/harvest/`; `rg -l 'fixtures' scripts/harvest` | None — the harvest tests build small temporary homes per test | NEW | (a): the before-and-after comparison needs one fixed home of all five hosts that both harvest versions read |
| Pre-move `harvest/stats.md` snapshot | `scripts/harvest/fixtures/five-hosts-stats.md` | `ls scripts/harvest/` | None — the old scanners are deleted, so the pre-move output exists only as a snapshot | NEW | (a): the comparison test needs the old harvest's output of the fixture home, built once at the group 1 start commit |

### Architecture entries

#### [new] `.bkit/core/engine/shared/chats.ts`

- **Reuse Check:** `Reuse Inventory` rows 1 and 3, reason (c).
- `listChats`, `readChat`, `ChatRecord`, `chatRuns`, `issueRef`, `chatIssues` and the format helpers; the only code that opens a host's chat files.

#### [MODIFY] `scripts/harvest/bkit-harvest.mjs`, `scripts/harvest/bkit-harvest.test.mjs`, `package.json`

- **Existence Check:** each file exists. The harvest imports `shared/chats.ts` TypeScript source (Task 4).
