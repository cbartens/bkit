# Brief: group 1 — The fixed message, its docs and landing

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

- Group 1: The fixed message, its docs and landing — this group
  - TASK 1: Prove the fixed text works on Claude Code, codex-cli and OpenCode, in a main chat running no workflow and in a Claude subagent (WS-13) — open
  - TASK 5: The wider fixed message in both hook parts (WS-2, WS-3) — open
  - TASK 16: Update the host facts in `providers.md` (WS-7; Success criterion 4) — open
  - TASK 17: Test-file rows in `docs/testing.md` (WS-7) — open
  - TASK 18: Re-render the mirrors, landing chores and the packed-tarball run (WS-7) — open

### Skills to read

- `.agents/skills/bash-scripting/SKILL.md`
- `.agents/skills/hook-development/SKILL.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Prove the fixed text works on Claude Code, codex-cli and OpenCode, in a main chat running no workflow and in a Claude subagent (WS-13)
  - **READ:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, § Context compaction (the hosts' compaction triggers and current routes)
  - **READ:** `docs/testing.md`: § Runner configuration (`tests/experiments/hooks/`, live host checks run by hand)
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c2c3-claude-compact.sh`: the Claude Code probe to adapt, its hook now sending the Q2 A text word for word in place of the spike's text. The adapted copy also allows the shell tool and gives the scratch workspace a working `bkit` and a status log to resume from: an active build run whose last `DONE` row is `build-plan-tasks`, so `status resume` prints Step 8. A second adapted copy runs a main chat that runs no `/bkit-*` workflow
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c19-codex-reread-resume.sh`: the codex-cli probe to adapt, the same way
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c24-opencode-reread-resume.sh`: the OpenCode probe to adapt, the same way
  - **READ:** `docs/plans/202612/logs/1305-compaction-re-read/spike/c4-claude-subagent-compact.sh`: the Claude subagent probe to adapt, the same way
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory gains a live-check table (host, version, check, result, date) with one row per host, one row for the main chat running no workflow and one row for the Claude subagent case
  - **DONE WHEN:** on the installed Claude Code, codex-cli and OpenCode, a chat running a `/bkit-*` workflow that is sent the fixed text after a real compaction reads its workflow file to its last line, runs the `status resume` command that file's **Resume** rule names and carries on from the printed step without first running Steps 1-2 again, as its own tool calls in the host's transcript show (a read of the run's input file is not required); a compacted Claude Code main chat that runs no `/bkit-*` workflow re-reads `.agents/rules.md`, carries on with its task and starts no workflow; a compacted Claude subagent carries on with its task and starts no workflow; each result is a row in the `providers.md` live-check table, with the host version. **If** a host delivers the text but its agent does not follow it → the row records the failure and the build stops for the owner (through the manager in a managed run) before Task 5.
  - **TEST FIRST:** n/a — @live tier only: the check is a real host compaction run by hand and recorded in `providers.md`

<!-- bkit:task 1 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** The wider fixed message in both hook parts (WS-2, WS-3)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `docs/security.md`: § Trust boundaries ("CLI and project hooks")
  - **READ:** `docs/architecture.md`: § File placement ("Shared hook source and host-specific hook drivers")
  - **READ:** `docs/technology.md`: § Conventions ("Test placement")
  - **UPDATE:** `RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/session-rules-advisory.js`: the Q2 A text, as one double-quoted literal
  - **UPDATE:** `BKIT_RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/preflight-rules.sh`: the same text, as one single-quoted literal
  - **UPDATE:** `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`: the case below, in `describe("the shared rules-read advisory")`
  - **UPDATE:** `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`: the case below, in `describe("preflight.sh — the rules-read advisory")`, spawning the rendered Claude driver with `/bin/bash`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both parts hold the Q2 A text, byte-equal; nothing else in either part changes; the two cases below pass; and these existing cases still pass unchanged: `RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte`, `codex bkit-rules.cjs emits compact advisory on SessionStart source compact and startup advisory otherwise` and `opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended` (`session-rules-advisory.integration.test.ts`), and `every other session start keeps the startup advisory, word for word` (`preflight-sh.integration.test.ts`).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `the post-compaction constant names the workflow file and the run record with no run-specific value` fails on the constant lacking "carry on from there without first running Steps 1-2 again"
    - `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` `under /bin/bash a Claude compaction sends the whole fixed message as one JSON document` fails on the compaction context lacking "carry on from there without first running Steps 1-2 again"

<!-- bkit:task 5 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Update the host facts in `providers.md` (WS-7; Success criterion 4)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, "After a compaction" — a compaction also replaces the agent's read of its workflow file and can lose its place in the run; the message on Claude, Codex and OpenCode asks for the three steps of Q2 A; a subagent gets the same text, and a resume does not get it
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, the "Cursor, Antigravity" line — bkit sends no message after a compaction on either host; on Cursor `preCompact` fires before the summary and `sessionStart` does not fire again after `/compact` (Grok Build 2.0.25); Antigravity has no compaction hook; keep the checked versions the line already names
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, "Dedup scope" — delete the sentence "Claude and Cursor's `SessionStart` hooks hold no state on disk."
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Context compaction — one line with the re-read's token cost, about 44,000 tokens for a build (`.claude/commands/bkit-build.md` plus `.agents/rules.md`, at about 4 characters per token), measured again when the line is written
  - **DEPENDS ON:** 1, 5
  - **DONE WHEN:** `rg -n 'hold no state on disk|not verified to re-fire' .bkit/core/.bkit/providers.md` finds nothing; the section names the three steps and the live-checked version of Claude Code, codex-cli and OpenCode; it says that Cursor and Antigravity get no message after a compaction; and `pnpm bkit:lint:prose` passes on the file.
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Test-file rows in `docs/testing.md` (WS-7)
  - **UPDATE:** `docs/testing.md`: § Key test files rows for `session-rules-advisory.integration.test.ts` and `preflight-sh.integration.test.ts` name the post-compaction text they check
  - **DEPENDS ON:** 5
  - **DONE WHEN:** the two `docs/testing.md` rows name the new coverage and `pnpm bkit:lint:prose` passes on the file.
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** Re-render the mirrors, landing chores and the packed-tarball run (WS-7)
  - **UPDATE:** `.claude/hooks/bkit-preflight.sh`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, never edited by hand
  - **UPDATE:** `.cursor/hooks/bkit-preflight.sh`: re-rendered the same way
  - **UPDATE:** `.codex/hooks/bkit-rules.cjs`: re-rendered the same way
  - **UPDATE:** `.opencode/plugin/bkit-rules.js`: re-rendered the same way
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-rules.cjs`: re-rendered the same way
  - **UPDATE:** `.bkit/providers.md`: re-rendered the same way
  - **DEPENDS ON:** 16, 17
  - **DONE WHEN:** the `.agents/rules.md` **Landing chores** that apply ran in order; `bkit check` reports no drift; and, from `npm pack --ignore-scripts` used outside the repo, `bkit install` in one empty folder and `bkit upgrade` in a second folder first installed from the latest published `@cbartens/bkit` release both pass `bkit check` and leave the Q2 A text in `.claude/hooks/bkit-preflight.sh`, `.codex/hooks/bkit-rules.cjs` and `.opencode/plugin/bkit-rules.js`.
  - **TEST FIRST:** n/a — re-render, the Static tier and a packed-tarball run only

<!-- bkit:task 18 end -->

Reuse Inventory rows left out: 5; Architecture entries left out: 2; Documentation Updates rows left out: 4 — read them in docs/plans/202612/1305-compaction-re-read-plan.md § Reuse Inventory, § Architecture & Component Changes and § Documentation Updates.
