# Brief: group 3 — Challenge round 2 findings (tests)

Plan: Re-read the Rules and the Workflow File, Then Find the Run's Place, After a Compaction, on Claude, Codex and OpenCode — Implementation Plan

## Why and what

### Context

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

### Narrative

My chat running `/bkit-build` on Claude, Codex or OpenCode gets compacted. Its agent is then told to read `.agents/rules.md` again. Because it is running a `/bkit-*` workflow, it is also told to read that workflow's file again to its last line, find its place in the run's own record and carry on from there without first running Steps 1-2 again, and it does so. The message is the same fixed text in every chat.

### Success Criteria

1. On Claude, Codex and OpenCode, after each compaction, exactly one message tells the agent to read `.agents/rules.md` again and, if it is running a `/bkit-*` workflow, to read that workflow's file again to its last line (continuing from where a read stops early), find its place in the run's record (what `bkit status resume` prints, or the manager notes for `/bkit-manage`) and carry on from there without first running Steps 1-2 again (decision `1305-reread-rules-workflow-then-run-record`).
2. The message is one fixed text, byte-identical in both hook parts, and carries no run-specific value (no feature id, run number, line count or path built per run), per decisions `700-session-start-rules-read-advisory` and `1305-compaction-message-stays-fixed-text`.
3. The fixed text is shown working on a live Claude Code, codex-cli and OpenCode: after a real compaction the agent follows it.
4. `.bkit/core/.bkit/providers.md` § Rules-read advisory describes the wider message, names the live-checked version of each of the three hosts, says that Cursor and Antigravity get no message after a compaction, and holds no stale line about either.
5. Nothing else changes: no new hook, registration, state key, environment variable or engine code, and every startup and resume message reads as it does today.

### Out of Scope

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

### Sensitive-file changes

**Sensitive-file changes:** The owner approved the changes listed here on 27 December 2026 and again on 1 January 2027.

- `.bkit/core/hooks/session-rules-advisory.js`: the text of `RULES_COMPACT_ADVISORY`. Nothing else in the file changes.
- `.bkit/core/hooks/preflight-rules.sh`: the text of `BKIT_RULES_COMPACT_ADVISORY`. Nothing else in the file changes.
- bkit's own installed copies, re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, not edited by hand: `.claude/hooks/bkit-preflight.sh`, `.cursor/hooks/bkit-preflight.sh`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`, `.agents/plugins/bkit/hooks/bkit-rules.cjs`. The Cursor and Antigravity copies change only because they share the two parts.

## Where it fits

- Group 1: The fixed message, its docs and landing — done
  - TASK 1: Prove the fixed text works on Claude Code, codex-cli and OpenCode, in a main chat running no workflow and in a Claude subagent (WS-13) — done
  - TASK 5: The wider fixed message in both hook parts (WS-2, WS-3) — done
  - TASK 16: Update the host facts in `providers.md` (WS-7; Success criterion 4) — done
  - TASK 17: Test-file rows in `docs/testing.md` (WS-7) — done
  - TASK 18: Re-render the mirrors, landing chores and the packed-tarball run (WS-7) — done
- Group 2: Challenge round 1 findings — done
  - TASK 19: A `/bkit-build` chat that compacts skips the only steps that set `PUBLISH` and `openDecision`, so a `publish=false` run can push and open a PR, and an open owner question is passed over — done
  - TASK 20: A build the owner set to stay local (`publish=false`) is pushed after a compaction, because the message skips the only step that sets `PUBLISH` — done
- Group 3: Challenge round 2 findings — this group
  - TASK 21: A published local build that compacts after its close commit and no longer holds `PUBLISH` always gets `false` back, so it closes a second time as "Built locally, not published" and never opens its PR — open
  - TASK 22: A cloud build that compacts, no longer holds `PUBLISH` and then fails leaves its commits and its record unpushed in a container that is thrown away, and reports nothing — open

### Skills to read

None.

## The work

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** A published local build that compacts after its close commit and no longer holds `PUBLISH` always gets `false` back, so it closes a second time as "Built locally, not published" and never opens its PR
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:751` · **Round:** 2
  - **DONE WHEN:** only § After a compaction of `.bkit/core/workflows/bkit-build.md` changes, plus its rendered copies. A chat whose build run has ended takes `PUBLISH` first from that run's own last `workflow-done` row: `ending` `done` = published, `held` = not published. A `workflow-done` row of a design or plan run, or of an earlier build run, never counts. The rest of the order stays: the saved prompt file, then the recorded runtime. The existing tests of the section stay unchanged, and no engine file, post-compaction message or protected file changes (manager, 2027-01-02). Use as few words as the fix needs, and cut no other text to make room.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat takes the publish value of an ended run from its workflow-done row` fails on § After a compaction naming neither `workflow-done` nor `ending` with its `done` and `held` values ahead of its `status route` block

<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** A cloud build that compacts, no longer holds `PUBLISH` and then fails leaves its commits and its record unpushed in a container that is thrown away, and reports nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:195` · **Round:** 2
  - **DONE WHEN:** only the Failure Path of `.bkit/core/workflows/bkit-build.md` changes, plus its rendered copies. A chat that does not hold `PUBLISH` reads it again with `status route` before the Failure Path's first command, because `workflows fail --session-dir` deletes the saved prompt. A read that fails leaves `PUBLISH` not held, pushes nothing and goes on with the Failure Path, never back into it. The Failure Path never runs `runtime assert`. The line that NEVER passes `--push` stays word for word. No engine file, post-compaction message or protected file changes (manager, 2027-01-02). Use as few words as the fix needs, and cut no other text to make room.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: a Failure Path after a compaction reads publish back before workflows fail deletes the saved prompt` fails on the Failure Path holding no `status route` on the saved prompt file, for a `PUBLISH` that is not held, ahead of its `workflows fail` block

<!-- bkit:task 22 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| a compacted build chat gets publish back without Steps 1-2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| a compacted build chat reaches the open decision without Steps 1-2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| bkit-build.md: a Decision Pause with no held publish value never pushes the record | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| a compacted build chat takes the publish value of an ended run from its workflow-done row | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| bkit-build.md: a Failure Path after a compaction reads publish back before workflows fail deletes the saved prompt | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |

## Deviations

Run instructions from the manager for group 3 (tasks 21 and 22), word for word:

1. Task 21: only § After a compaction in `.bkit/core/workflows/bkit-build.md`. An ended run takes the value from its own last `workflow-done` row first: `ending` `done` = published, `held` = not published. The rest of the order stays.
2. Task 22: only the Failure Path of the same file. It reads the setting again with `status route` before its first command. A failed read leaves the setting unknown, pushes nothing and goes on. The line that NEVER passes `--push` stays word for word.
3. No engine change, no change to the post-compaction message, and no other protected file. If a fix needs one, stop and ask.
4. Use as few words as the fix needs, but do not cut other text to make room.

Limits for every agent: never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`. Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started. Delete only by a full literal path, never through a variable. Never change `.husky/pre-push`. Do not commit, push, stash, reset or clean. Run no live probe of a host. Do not run `pnpm bkit:text:ceiling update`: the orchestrator runs it once.
