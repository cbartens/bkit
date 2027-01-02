<!-- bkit:anchor
baseSha: d470d0d3a
baseRef: origin/dev
designPath: docs/plans/202612/1305-compaction-re-read-design.md
designBaseSha: 36fd28bc74199899191833d2d8428672d4d149bb
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Re-read the Rules and the Workflow File, Then Find the Run's Place, After a Compaction, on Claude, Codex and OpenCode — Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

My chat running `/bkit-build` on Claude, Codex or OpenCode gets compacted. Its agent is then told to read `.agents/rules.md` again. Because it is running a `/bkit-*` workflow, it is also told to read that workflow's file again to its last line, find its place in the run's own record and carry on from there without first running Steps 1-2 again, and it does so. The message is the same fixed text in every chat.

### Success Criteria

1. On Claude, Codex and OpenCode, after each compaction, exactly one message tells the agent to read `.agents/rules.md` again and, if it is running a `/bkit-*` workflow, to read that workflow's file again to its last line (continuing from where a read stops early), find its place in the run's record (what `bkit status resume` prints, or the manager notes for `/bkit-manage`) and carry on from there without first running Steps 1-2 again (decision `1305-reread-rules-workflow-then-run-record`).
2. The message is one fixed text, byte-identical in both hook parts, and carries no run-specific value (no feature id, run number, line count or path built per run), per decisions `700-session-start-rules-read-advisory` and `1305-compaction-message-stays-fixed-text`.
3. The fixed text is shown working on a live Claude Code, codex-cli and OpenCode: after a real compaction the agent follows it.
4. `.bkit/core/.bkit/providers.md` § Rules-read advisory describes the wider message, names the live-checked version of each of the three hosts, says that Cursor and Antigravity get no message after a compaction, and holds no stale line about either.
5. Nothing else changes: no new hook, registration, state key, environment variable or engine code, and every startup and resume message reads as it does today.

### Process Sketch

- **WHEN** a Claude or Codex chat running a build compacts **→ THEN** `SessionStart` with `source: "compact"` delivers the fixed message before the agent's next action.
- **WHEN** an OpenCode chat running a build compacts **→ THEN** the fixed message arrives once, with the result of the next tool call that can carry it.
- **WHEN** the agent gets the message while running a `/bkit-*` workflow **→ THEN** it reads `.agents/rules.md`, reads its workflow file to the last line, finds its place with the `status resume` command and carries on from there without first running Steps 1-2 again.
- **WHEN** a chat that runs no workflow, or a subagent, gets the message **→ THEN** only the rules part applies to it.
- **IF** a host only resumes a chat **→ THEN** the wider message is not sent.

### Concrete Example

**Setup:** The owner runs a managed `/bkit-build` of a feature (run 2) in Claude Code, in a repo where bkit is installed with this change. The build chat has read `.agents/rules.md` and `.claude/commands/bkit-build.md`, and is in the middle of Step 8 (Plan Verify). The last `DONE` row of its run in `status.jsonl` is Step 7's `build-plan-tasks`.

**Steps:**

1. The chat's context reaches Claude's window and Claude compacts it → Claude fires `SessionStart` with `"source":"compact"`, and `.claude/hooks/bkit-preflight.sh` returns the fixed message as `additionalContext`.
2. The agent reads `.agents/rules.md` → it has the rules in full again.
3. The agent reads `.claude/commands/bkit-build.md` page by page to its last line → it has every step in full again.
4. The agent runs the command that the file's **Resume** rule names, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` → it prints `number: 8`.
5. The agent carries on with Step 8 and does not run Steps 1-2 again → the run never meets its own lock, and the next `bkit steps finish` runs as the workflow says.

**Outcome:** The agent works from the full workflow text again, at the step the run had reached.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| **The summary no longer names the run.** The fixed message cannot say which workflow or run the chat was on. | An agent whose summary lost the workflow's name cannot tell which file to read again, and one whose summary lost the feature id cannot name the status log for `status resume`. The owner accepted this with decision `1305-compaction-message-stays-fixed-text`. |
| **Step 1 would meet the run's own lock.** Each step workflow's **Resume** rule is written for restarting a run in a new chat, so it runs Steps 1-2 again. After a compaction the same chat still holds the feature lock, and Step 1's `locks acquire` exits 8 when the run stepped within the last 30 minutes (`liveReason`, `.bkit/core/engine/commands/workflow/locks.ts`). | The message says to carry on without first running Steps 1-2 again, so the agent goes to the step that `status resume` prints and does not repeat Step 1. |
| **`status resume` prints a step that already finished.** Some steps route back on purpose. After a build's Step 8 it prints 8 again, because Step 8 reads the verdict and picks the next step (`resumeAt`, `.bkit/core/engine/commands/workflow/step-table.ts`), and the **Resume** rule of `/bkit-ship` sends Steps 3-10 back to Step 3. | The agent carries on as its workflow's **Resume** rule says for the printed step. The message leaves out only Steps 1-2. |
| **The workflow keeps no status log.** `/bkit-auto` writes none and hands over to another workflow. | The last sentence of the message finds nothing to read there, and the agent carries on after it has read the rules and the workflow file again. |
| **A subagent's own context compacts.** | It gets the same fixed message. It is running no `/bkit-*` workflow, so the conditional half does not apply to it, and it carries on with its task. |
| **A chat is resumed, not compacted.** No host fires its compaction signal on a resume. | The wider message is not sent, and the startup line behaves as it does today. |
| **OpenCode 2.x re-reads.** ReadGuard (the hook that notes repeated reads) does not clear its log after a compaction on OpenCode 2.x (`.bkit/core/.bkit/providers.md` § ReadGuard), so a re-read the message asks for can carry a repeat-read note. | The read still returns its lines. The note is advisory, and it tells the agent to re-read when the earlier output is no longer in its context. |
| The state file cannot be written, or its path is a symbolic link. | Delivery works as today: the in-process fallback still sends the message once, and the link target is never written. |
| An installed hook predates this change (a consumer that has not run `bkit upgrade`). | It keeps sending today's rules-only line, and `bkit check` reports the stale managed block. |
| A Cursor or Antigravity chat compacts. | It gets no message, as today. Their installed hooks carry the new text only because they share the two parts, and nothing on those hosts sends it. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has. This repo marks `@live (golden)` "Not applicable" for CI, so the live rows below are run by hand, as `docs/testing.md` § Runner configuration describes for `tests/experiments/hooks/`. Each reaches the real host, asserts a signal only the host can produce (the agent's own tool calls) and records its result and host version in `providers.md`.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a real compaction on Claude Code, codex-cli and OpenCode, a chat running a `/bkit-*` workflow that is sent the fixed text re-reads its workflow file to its last line, runs `status resume` and carries on without first running Steps 1-2 again | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; run from adapted copies of the spike probes in `docs/plans/202612/logs/1305-compaction-re-read/spike/`) | 1 |
| A Claude Code main chat that runs no `/bkit-*` workflow and is sent the fixed text after a real compaction re-reads `.agents/rules.md` and carries on with its task instead of starting a workflow | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; adapted `c2c3-claude-compact.sh`) | 1 |
| A Claude subagent whose own context compacts (`SessionStart` `source: "compact"` with `agent_id`) carries on with its task instead of starting a workflow | @live (golden) | `.bkit/core/.bkit/providers.md` (live-check row; adapted `c4-claude-subagent-compact.sh`) | 1 |
| The post-compaction constant names the workflow file and the run record with no run-specific value | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| Under `/bin/bash`, a Claude compaction sends the whole fixed message as one JSON document and exits 0 | Integration | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | 5 |
| The post-compaction constants in the JS part and the shell part match byte for byte (existing case, unchanged) | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| Codex sends exactly the post-compaction constant on `source: "compact"`, and OpenCode sends it once after `session.compacted` and `session.compaction.ended` (existing cases, unchanged) | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | 5 |
| A resume, startup or clear session start keeps today's startup line on Claude (existing case, unchanged) | Integration | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | 5 |
| The rendered mirrors match their sources, and the changed docs pass the prose lint and the word ceiling | Static | `.bkit/providers.md`, `.bkit/core/.bkit/providers.md`, `docs/testing.md` and the re-rendered hook mirrors in `Breaking Changes & Naming Review` (checked by `bkit check`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`) | 18 |
| a compacted build chat gets publish back without Steps 1-2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| a compacted build chat reaches the open decision without Steps 1-2 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| bkit-build.md opens its run with bkit workflows start --workflow=build (existing case, updated: one call outside § After a compaction and one inside it) | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 19 |
| renders explicit invocation association at fileless and lifecycle posting sites (existing case, unchanged) | Unit | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 19 |
| bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| bkit-build.md: a Decision Pause with no held publish value never pushes the record | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| a compacted build chat takes the publish value of an ended run from its workflow-done row | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| bkit-build.md: a Failure Path after a compaction reads publish back before workflows fail deletes the saved prompt | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2027-01-01)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Proposed names:** None. Both constants keep their names, `RULES_COMPACT_ADVISORY` and `BKIT_RULES_COMPACT_ADVISORY`.

**Breaking or visible changes:**

- On Claude, Codex and OpenCode, the message after a compaction changes from the rules-only sentence to the wider fixed text in Q2 A. No setting brings the old line back.
- No database, route, API or layout change.

**Sensitive-file changes:** The owner approved the changes listed here on 27 December 2026 and again on 1 January 2027.

- `.bkit/core/hooks/session-rules-advisory.js`: the text of `RULES_COMPACT_ADVISORY`. Nothing else in the file changes.
- `.bkit/core/hooks/preflight-rules.sh`: the text of `BKIT_RULES_COMPACT_ADVISORY`. Nothing else in the file changes.
- bkit's own installed copies, re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, not edited by hand: `.claude/hooks/bkit-preflight.sh`, `.cursor/hooks/bkit-preflight.sh`, `.codex/hooks/bkit-rules.cjs`, `.opencode/plugin/bkit-rules.js`, `.agents/plugins/bkit/hooks/bkit-rules.cjs`. The Cursor and Antigravity copies change only because they share the two parts.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above. _(Confirmed by owner on 2027-01-01)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q2 — The exact wording of the message:** The owner approved the message's content on 26 December 2026 (decision `1305-reread-rules-workflow-then-run-record`). The text has no apostrophe, because the shell hook holds it in single quotes and the existing test that keeps the two copies equal stops at the first apostrophe. → The owner confirms the wording at plan review (it is owner-visible text, `Breaking Changes & Naming Review`).
  - A) Use the text below — the agent is told all three steps, in one fixed string that both parts hold.

    ```text
    [bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it. If you are running a /bkit-* workflow, read its workflow file again too, to its last line, continuing from where a read stops early. Then find your place with the `status resume` command its **Resume** rule names, or in the manager notes for /bkit-manage, and carry on from there without first running Steps 1-2 again.
    ```

  - B) Stop after the workflow file, with no place-finding sentence — the message is shorter, but the chat has to guess its step from the summary, or follows the **Resume** rule as written and meets its own lock in Step 1.
  - Recommended: A) — `Decision order` step 1: the owner's decision includes the third step, and B departs from it.
  - Default if unanswered: the plan assumes A.
  - Owner answer (Owner, 27 December): A — use the text above.
- **Assumption:** An agent on OpenCode 2.x reads its workflow file again even when ReadGuard adds a repeat-read note (`Edge Cases`), because the note arrives with the lines and says to re-read output that is no longer in context. → **If** wrong, the OpenCode agent stops its re-read early, and the message needs a read-guard reset on that host, which is a scope change for the owner.
- **Assumption:** The shell-part test extends `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`, which already spawns the rendered driver, and runs it under `/bin/bash` (bash 3.2 on macOS) instead of adding a `.bats` file (decision `1305-shell-tests-extend-preflight-integration`). → **If** wrong, the same case moves to a new Bats file; the behaviour tested is the same.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2027-01-01)_

---

## Alternative Approaches & Recommendations

- **Smallest approach, taken:** change the fixed text in the two hook parts, which reaches Claude, Codex and OpenCode with no new state. It leaves out Cursor and Antigravity, which get no message after a compaction. It gives up certainty when the summary does not say which run the chat was on. `Decision order` step 1: the owner's scope decision of 1 January 2027 (#1441).
  - Suggestion, verbatim from #1305 `Smallest fix`: "This issue is the smallest fix: add fixed text to the shared after-compaction message. It reaches Claude, Codex and OpenCode with no new state. It leaves out naming the exact files, and it leaves out Cursor and Antigravity. It gives up certainty when the summary does not say which run the chat was on."
  - Suggestion, verbatim from #1305 `How it was found`: "The workflow-file gap was seen on a real run: the build worker for [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127) in the managed run of 2026-12-24, measured from its Claude chat log."
- **Stopping the message after the workflow file (Q2 B):** not recommended. Step 1: the owner's decision `1305-reread-rules-workflow-then-run-record` includes the place-finding step.
- **Re-reading the run's input file as well:** rejected. Step 1: the same decision leaves it out. Mostly subagents read that file, and it is large.
- **Naming the run's exact files in the message:** rejected. Step 1: the owner's decision `1305-compaction-message-stays-fixed-text`.
- **A copy of the workflow prompt in the run's logs:** rejected. Step 1: the issue's constraint. A copy is large, is committed, and goes stale when `dev` changes the workflow during a run.
- **A warning when the re-read is large for the window:** rejected. Step 1: the owner's decision `1305-drop-reread-size-warning`.
- **Future phase:** re-reading from the current step only (`1305-reread-from-current-step`), and cataloguing the advisory sentences in `.bkit/instructions.md` § Hook Text (`1305-hook-text-catalog-rules-advisory`).

## Out of Scope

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

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| `writeRulesStateFile` opens the state file `O_WRONLY` without `O_NONBLOCK`, so a FIFO at the state path hangs `rulesCompactAdvice` and `rearmRulesCompactAdvice` | `docs/deferrals.jsonl` `947-compaction-agents-skip-challenge-low-bkit-core-hooks-session-rules-advisory-js-79` (OPEN, `low-severity`) | Task 5 edits the same file, but not this function | Keep deferred. |

## Security & Privacy

None — no new route, database write, secret or user input. The message is a constant, so no payload or transcript text reaches the model through it, and the state files keep their paths, keys and permission checks.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. The plan adds no dependency.
- [ ] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked. Host CLIs installed on 1 January 2027: Claude Code 2.1.358, codex-cli 0.179.0, OpenCode 2.7.0. The design spike ran OpenCode 2.6.5.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo search is recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and no user information is missing.
- [ ] **Project Context:** the relevant `docs/decisions.jsonl` and `docs/knowledge.jsonl` rows are read: `700-session-start-rules-read-advisory`, `947-post-compaction-reminder-across-supported-hooks`, `1305-compaction-message-stays-fixed-text`, `1305-reread-rules-workflow-then-run-record`, `1305-drop-reread-size-warning` and `kn-hooks-sessionstart-stdout-is-one-json-document`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Each source is in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no credential and no new variable.
- [ ] **Schema State:** not triggered — no stored data changes.
- [ ] **Architecture & UI:** not triggered — no new file and no UI.
- [ ] **Observability:** not triggered — no new log line.
- [ ] **Deployments & Setup:** not triggered — no release, CI, branch or local-setup change.
- [ ] **Notifications:** not triggered — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Index | `.agents/docs.md` | yes | `.agents/docs.md` § Universal Documents, § Project Documents | covered | None. |
| architecture | `docs/architecture.md` | yes — shared hook parts | `docs/architecture.md` § File placement ("Shared hook source and host-specific hook drivers") | covered | None: no new file. Task 5 reads it. |
| technology | `docs/technology.md` | yes — Vitest | `docs/technology.md` § Stack, § Conventions ("Test placement") | covered | None: no new library. Task 5 reads it. |
| security | `docs/security.md` | yes — agent hooks | `docs/security.md` § Trust boundaries ("CLI and project hooks") | covered | None: only constant text changes. Task 5 reads it. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Runner configuration (`tests/experiments/hooks/`), § Key test files | covered | None. Tasks 1 and 5 read it, and Task 17 updates two Key test files rows. |
| host facts | `.bkit/core/.bkit/providers.md` | yes — the one home for host routes | § Rules-read advisory, § ReadGuard, § Context compaction | covered | Tasks 1 and 16 update § Rules-read advisory and § Context compaction. |
| observability, data schema, deployments, design, noise, setup | `docs/observability.md`, `docs/data-schema.md`, `docs/deployments.md`, `docs/design.md`, `docs/noise.md`, `docs/setup.md` | no — no log line, stored data, release, UI, alert or setup change | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

None. bkit has no database, and the hooks' per-chat state files in OS temp keep their keys and their writes.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Wider post-compaction message, JS side | `.bkit/core/hooks/session-rules-advisory.js` | `rg -l --hidden 'RULES_COMPACT_ADVISORY'` (the two parts, their five renders, `providers.md` and its mirror, the integration test) | `RULES_COMPACT_ADVISORY` | EXTEND | The constant takes the Q2 A text. |
| Wider post-compaction message, shell side | `.bkit/core/hooks/preflight-rules.sh` | same search | `BKIT_RULES_COMPACT_ADVISORY` | EXTEND | The constant takes the same text, held equal by the existing byte-for-byte test. |
| Delivery on Claude, Codex and OpenCode | `.bkit/core/.claude/hooks/bkit-preflight.sh`, `.bkit/core/.codex/hooks/bkit-rules.cjs`, `.bkit/core/.opencode/plugin/bkit-rules.js` | Read of the three drivers and their part lines | All three already send the compaction constant | USE | No driver change. |
| Live check harness | `docs/plans/202612/logs/1305-compaction-re-read/spike/` (`c2c3-claude-compact.sh`, `c19-codex-reread-resume.sh`, `c24-opencode-reread-resume.sh`, `c4-claude-subagent-compact.sh`) | `ls` of the spike folder; `tests/experiments/hooks/bkit-hook-probe.md` | The spike probes | USE | Adapted copies run from a scratch workspace with the fixed text, and none is committed. |
| Live-check record | `.bkit/core/.bkit/providers.md` § Rules-read advisory | Read of § Rules-read advisory | Existing host tables | EXTEND | A live-check table (host, version, check, result, date) joins the section. |
| Shell-part test | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | `rg -l 'preflight-rules\|bkit-preflight' --glob '*.test.ts'` | `describe("preflight.sh — the rules-read advisory")` | EXTEND | One new case, run under `/bin/bash`. |
| JS-part test | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | `grep -n 'describe('` of the file | `describe("the shared rules-read advisory")` | EXTEND | One new case beside the byte-for-byte one. |

## Architecture & Component Changes

One fixed message with two homes, the JS part and the shell part. Both sit inside a `bkit:start` / `bkit:end` managed block once rendered, so `bkit upgrade` delivers the new text to existing installs with no migration. No file is added or removed.

**Ledger rows:** `1305-d31-compaction-message-fixed-text`, `1305-d21-protected-edits-owner-approved-at-plan`, `1305-d18-resume-keeps-startup-line`, `1305-d17-subagents-get-same-fixed-message`, `1305-d8-reread-to-last-line-no-limits`, `1305-shell-tests-extend-preflight-integration`, `1305-bkit-manage-reread-line`, `1305-compaction-count-warning`, `1305-reread-from-current-step`, `1305-hook-text-catalog-rules-advisory`, `1305-cross-host-compaction-canary`

### Database Migrations

None — bkit has no database.

### Shared hook parts

#### [MODIFY] `.bkit/core/hooks/session-rules-advisory.js`

- **Existence Check:** the file exists (232 lines), spliced into `.bkit/core/.codex/hooks/bkit-rules.cjs`, `.bkit/core/.opencode/plugin/bkit-rules.js` and `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`.
- `RULES_COMPACT_ADVISORY` takes the Q2 A text as one double-quoted literal. Every function that returns it stays as it is.

#### [MODIFY] `.bkit/core/hooks/preflight-rules.sh`

- **Existence Check:** the file exists (45 lines), spliced into `.bkit/core/.claude/hooks/bkit-preflight.sh` and `.bkit/core/.cursor/hooks/bkit-preflight.sh`.
- `BKIT_RULES_COMPACT_ADVISORY` takes the same text as one single-quoted literal with no apostrophe. The `"source":"compact"` branch and `bkit_record_host` stay as they are.

### Tests

- [MODIFY] `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`, `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` — the two new cases in `Derived Test Matrix`.
- [MODIFY] `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — the unit cases of tasks 19 to 22.
- [MODIFY] `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` — the build workflow has one `workflows start` call outside § After a compaction and one inside it; the other four workflows keep one call.

### Docs and mirrors

- [MODIFY] `.bkit/core/.bkit/providers.md` (§ Rules-read advisory, § Context compaction), `docs/testing.md`.
- [MODIFY] `.bkit/core/.bkit/workflows.md` (**Publish resolution**) — one sentence on where a compacted build chat gets the publish value from.
- [MODIFY] `.bkit/core/workflows/bkit-build.md` (§ After a compaction and the lines that point to it, **Failure Path**) and its entries in `.bkit/instructions.md`.
- Re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`: the five hook mirrors in `Sensitive-file changes`, `.bkit/providers.md` and the copies of `bkit-build.md`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | § Rules-read advisory: the live-check table, the wider fixed message on Claude, Codex and OpenCode, and a correct Cursor and Antigravity line. Delete the "hold no state on disk" sentence, which the host record in `preflight-rules.sh` contradicts. § Context compaction: one line with the re-read's token cost (Tasks 1, 16). |
| `docs/testing.md` | § Key test files: the new coverage of `session-rules-advisory.integration.test.ts` and `preflight-sh.integration.test.ts` (Task 17). |
| `docs/decisions.jsonl`, `docs/deferrals.jsonl` | None beyond the rows in `Ledger rows`. |
| `docs/knowledge.jsonl` | Any gotcha the build finds; none known at plan time. |
| `docs/capabilities.md` | Regenerated by `pnpm bkit:graph:refresh` in the landing chores, if it changes (Task 18). |
| `docs/architecture.md`, `docs/technology.md`, `docs/data-schema.md`, `docs/design.md`, `docs/observability.md`, `.agents/docs.md` | None. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None: no database. | No stored data changes. |
| **Code** | `git revert {COMMIT}` of the landing commit, then `bkit upgrade` in each consumer to re-render the managed blocks. | A revert restores the rules-only text. |
| **Risk window** | None: no migration and no deploy; a consumer gets the change on `bkit upgrade`. | Code-only — `git revert` sufficient. |

## Agent Execution Runbook

Build order: the live check of the text, then the text itself with its tests, the docs and the landing chores. The live check runs from adapted copies of the spike probes in a scratch workspace outside the repo, and only its `providers.md` rows are committed.

<!-- bkit:group 1 start -->

### TASK GROUP 1: The fixed message, its docs and landing

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Prove the fixed text works on Claude Code, codex-cli and OpenCode, in a main chat running no workflow and in a Claude subagent (WS-13)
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

- [x] **TASK 5:** The wider fixed message in both hook parts (WS-2, WS-3)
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

- [x] **TASK 16:** Update the host facts in `providers.md` (WS-7; Success criterion 4)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, "After a compaction" — a compaction also replaces the agent's read of its workflow file and can lose its place in the run; the message on Claude, Codex and OpenCode asks for the three steps of Q2 A; a subagent gets the same text, and a resume does not get it
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, the "Cursor, Antigravity" line — bkit sends no message after a compaction on either host; on Cursor `preCompact` fires before the summary and `sessionStart` does not fire again after `/compact` (Grok Build 2.0.25); Antigravity has no compaction hook; keep the checked versions the line already names
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Rules-read advisory, "Dedup scope" — delete the sentence "Claude and Cursor's `SessionStart` hooks hold no state on disk."
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Context compaction — one line with the re-read's token cost, about 44,000 tokens for a build (`.claude/commands/bkit-build.md` plus `.agents/rules.md`, at about 4 characters per token), measured again when the line is written
  - **DEPENDS ON:** 1, 5
  - **DONE WHEN:** `rg -n 'hold no state on disk|not verified to re-fire' .bkit/core/.bkit/providers.md` finds nothing; the section names the three steps and the live-checked version of Claude Code, codex-cli and OpenCode; it says that Cursor and Antigravity get no message after a compaction; and `pnpm bkit:lint:prose` passes on the file.
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Test-file rows in `docs/testing.md` (WS-7)
  - **UPDATE:** `docs/testing.md`: § Key test files rows for `session-rules-advisory.integration.test.ts` and `preflight-sh.integration.test.ts` name the post-compaction text they check
  - **DEPENDS ON:** 5
  - **DONE WHEN:** the two `docs/testing.md` rows name the new coverage and `pnpm bkit:lint:prose` passes on the file.
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Re-render the mirrors, landing chores and the packed-tarball run (WS-7)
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** A `/bkit-build` chat that compacts skips the only steps that set `PUBLISH` and `openDecision`, so a `publish=false` run can push and open a PR, and an open owner question is passed over
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/session-rules-advisory.js:13` · **Round:** 1
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: one new section `## After a compaction` directly above `## Pending takeovers`, so the header and the **Resume** rule keep their length
  - **DONE WHEN:** the owner's direction (B.1) is met by text in `bkit-build.md` alone, with no engine change and the post-compaction message word for word as it is. The new section says, for a chat that was compacted after Step 2: (1) when `PUBLISH` is not held, it runs Step 2's `status route` command again with the run's saved `{SESSION_DIR}/prompt.md` and holds the printed value; (2) it NEVER writes a new prompt file for that command, because one without the `publish=false` token prints `publish: true`; (3) when the value is still unknown, it reads the recorded runtime with `runtime assert`: `PUBLISH` = false on a LOCAL run, true on any other, because the engine never holds a cloud run; (4) it reads the run's state with the read-only `status resume` before it opens anything: a run that is not active is neither started again nor failed, a missing verification commit follows its **Resume** route, and only an open question leads to `workflows start --lock-held`, which takes no lock, adds no `workflow-started` row to a run in progress and stops the chat on exit 6. The section runs no `locks acquire` and no `repo info`. Points 3 and 4 are the manager's directed fix of 2 January 2027. A second directed fix of the same day fits the section to two audit tests: its `workflows start` call carries `--session-dir`, which a chat that lost the value drops, like `--token`; the sentence on an ended run forbids a restart without naming the command; and the build workflow has exactly one `workflows start` call outside the section and one inside it. The workflows stay at 59508 words.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat gets publish back without Steps 1-2` fails on `bkit-build.md` having no `## After a compaction` section that runs `status route` on the saved prompt file, forbids a new prompt file and sets `PUBLISH` = false when the value stays unknown
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat reaches the open decision without Steps 1-2` fails on `bkit-build.md` having no `## After a compaction` section that runs `workflows start --lock-held` without `locks acquire` and names the **Open decision** steps

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** A build the owner set to stay local (`publish=false`) is pushed after a compaction, because the message skips the only step that sets `PUBLISH`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/session-rules-advisory.js:13` · **Round:** 1
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: one line each in Decision Pause step 7 (before the record is kept), Step 15 sub-step 2 (before `workflows summary`) and Step 16 (before **Held close** or **Publish close** is chosen)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the comment in `re-derives publish on resume`, which says that Step 2 is the only place that sets `PUBLISH` and that the Decision Pause treats an unset value as publish true; its assertions stay unchanged
  - **DEPENDS ON:** 19
  - **DONE WHEN:** each of the three places sends a chat that does not hold `PUBLISH` to `## After a compaction` before any command that pushes and before the value is used, so **Publish close** is never reached while the value is not held; the existing `PUBLISH` = false lines stay word for word; the rendered workflow copies and snapshots match their source; every rendered header stays under 20000 characters; and `pnpm bkit:text:ceiling check` is red only by the words this fix adds, whose old and new counts go to the manager before any raise.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push` fails on Step 15 and Step 16 using `PUBLISH` with no earlier line that sends a chat without the value to `## After a compaction`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: a Decision Pause with no held publish value never pushes the record` fails on Decision Pause step 7 reaching `workflows handover --push` with no earlier line for a `PUBLISH` that is not held

<!-- bkit:task 20 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 21 start -->

- [x] **TASK 21:** A published local build that compacts after its close commit and no longer holds `PUBLISH` always gets `false` back, so it closes a second time as "Built locally, not published" and never opens its PR
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:751` · **Round:** 2
  - **DONE WHEN:** only § After a compaction of `.bkit/core/workflows/bkit-build.md` changes, plus its rendered copies. A chat whose build run has ended takes `PUBLISH` first from that run's own last `workflow-done` row: `ending` `done` = published, `held` = not published. A `workflow-done` row of a design or plan run, or of an earlier build run, never counts. The rest of the order stays: the saved prompt file, then the recorded runtime. The existing tests of the section stay unchanged, and no engine file, post-compaction message or protected file changes (manager, 2027-01-02). Use as few words as the fix needs, and cut no other text to make room.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat takes the publish value of an ended run from its workflow-done row` fails on § After a compaction naming neither `workflow-done` nor `ending` with its `done` and `held` values ahead of its `status route` block

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** A cloud build that compacts, no longer holds `PUBLISH` and then fails leaves its commits and its record unpushed in a container that is thrown away, and reports nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:195` · **Round:** 2
  - **DONE WHEN:** only the Failure Path of `.bkit/core/workflows/bkit-build.md` changes, plus its rendered copies. A chat that does not hold `PUBLISH` reads it again with `status route` before the Failure Path's first command, because `workflows fail --session-dir` deletes the saved prompt. A read that fails leaves `PUBLISH` not held, pushes nothing and goes on with the Failure Path, never back into it. The Failure Path never runs `runtime assert`. The line that NEVER passes `--push` stays word for word. No engine file, post-compaction message or protected file changes (manager, 2027-01-02). Use as few words as the fix needs, and cut no other text to make room.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: a Failure Path after a compaction reads publish back before workflows fail deletes the saved prompt` fails on the Failure Path holding no `status route` on the saved prompt file, for a `PUBLISH` that is not held, ahead of its `workflows fail` block

<!-- bkit:task 22 end -->
<!-- bkit:group 3 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` (the deepest declared `bkit:gate:*` script: static checks, unit tests with coverage, Bats, then the integration suites) and `bkit check` pass.
- [ ] **Test Synchronization:** none — the repo has no E2E tier (`docs/testing.md` § Tiers this project has), and no existing case changes what it asserts.
- [ ] **Build Configuration:** test files stay out of `dist/` through the existing build entry points.
- [ ] **Integration (`.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts`):** the post-compaction constant, its equality across the two parts, and its delivery on Codex and OpenCode (Task 5).
- [ ] **Integration (`.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`):** the rendered Claude driver under `/bin/bash` after a compaction, and the unchanged startup line (Task 5).
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer installed from the packed tarball, run a `/bkit-build` on Claude Code until it compacts (or run `/compact`), and check that the agent reads `.agents/rules.md` and its workflow file to the last line, runs `status resume` and carries on without first running Steps 1-2 again.
