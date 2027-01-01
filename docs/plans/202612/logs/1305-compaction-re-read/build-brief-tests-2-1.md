# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 19: A `/bkit-build` chat that compacts skips the only steps that set `PUBLISH` and `openDecision`, so a `publish=false` run can push and open a PR, and an open owner question is passed over — open
  - TASK 20: A build the owner set to stay local (`publish=false`) is pushed after a compaction, because the message skips the only step that sets `PUBLISH` — open

### Skills to read

None.

## The work

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** A `/bkit-build` chat that compacts skips the only steps that set `PUBLISH` and `openDecision`, so a `publish=false` run can push and open a PR, and an open owner question is passed over
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/session-rules-advisory.js:13` · **Round:** 1
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: one new section `## After a compaction` directly above `## Pending takeovers`, so the header and the **Resume** rule keep their length
  - **DONE WHEN:** the owner's direction (B.1) is met by text in `bkit-build.md` alone, with no engine change and the post-compaction message word for word as it is. The new section says, for a chat that was compacted after Step 2: (1) it looks for an open owner question with Step 2's `workflows start --lock-held` command, which takes no lock and adds no `workflow-started` row to a run in progress, and follows the **Resume** rule's **Open decision** steps when `openDecision` is not null; (2) when `PUBLISH` is not held, it runs Step 2's `status route` command again with the run's saved `{SESSION_DIR}/prompt.md` and holds the printed value; (3) it NEVER writes a new prompt file for that command, because one without the `publish=false` token prints `publish: true`; (4) when `SESSION_DIR` is not held, the saved file is missing or the command fails, the value is unknown, so `PUBLISH` = false and the chat says so. The section runs no `locks acquire` and no `repo info`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat gets publish back without Steps 1-2` fails on `bkit-build.md` having no `## After a compaction` section that runs `status route` on the saved prompt file, forbids a new prompt file and sets `PUBLISH` = false when the value stays unknown
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat reaches the open decision without Steps 1-2` fails on `bkit-build.md` having no `## After a compaction` section that runs `workflows start --lock-held` without `locks acquire` and names the **Open decision** steps

<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** A build the owner set to stay local (`publish=false`) is pushed after a compaction, because the message skips the only step that sets `PUBLISH`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:13` · **Round:** 1
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: one line each in Decision Pause step 7 (before the record is kept), Step 15 sub-step 2 (before `workflows summary`) and Step 16 (before **Held close** or **Publish close** is chosen)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the comment in `re-derives publish on resume`, which says that Step 2 is the only place that sets `PUBLISH` and that the Decision Pause treats an unset value as publish true; its assertions stay unchanged
  - **DEPENDS ON:** 19
  - **DONE WHEN:** each of the three places sends a chat that does not hold `PUBLISH` to `## After a compaction` before any command that pushes and before the value is used, so **Publish close** is never reached while the value is not held; the existing `PUBLISH` = false lines stay word for word; the rendered workflow copies and snapshots match their source; every rendered header stays under 20000 characters; and `pnpm bkit:text:ceiling check` is red only by the words this fix adds, whose old and new counts go to the manager before any raise.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push` fails on Step 15 and Step 16 using `PUBLISH` with no earlier line that sends a chat without the value to `## After a compaction`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: a Decision Pause with no held publish value never pushes the record` fails on Decision Pause step 7 reaching `workflows handover --push` with no earlier line for a `PUBLISH` that is not held

<!-- bkit:task 20 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| a compacted build chat gets publish back without Steps 1-2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| a compacted build chat reaches the open decision without Steps 1-2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| bkit-build.md: a Decision Pause with no held publish value never pushes the record | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
