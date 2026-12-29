# Measure idle time on Codex, OpenCode, Cursor and Antigravity Implementation Plan

## Context

`bkit workflows close` measures idle time (`time.split.idle`) from Claude Code chats only. This plan reads the run's chats on every host whose chats carry per-call timestamps, through `shared/chats.ts`, and counts measured idle runs per host in `bkit stats`.

**Related Issues:**

- #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity (open) — https://github.com/cbartens/bkit/issues/1046
- #952 — Stats: split build time into work, tests, lock waits and owner waits — https://github.com/cbartens/bkit/issues/952
- #1208 — Record each workflow's host, model and effort from one chat reader — https://github.com/cbartens/bkit/issues/1208
- #688 — Stats: per-run tokens, context, plan reads, owner waits — https://github.com/cbartens/bkit/issues/688

---

## Acceptance Scenario

### Narrative

A maintainer closes a build run on Claude Code, Codex, OpenCode or Antigravity and the outcome row records how many minutes the run sat idle. `bkit stats` then shows how many split build runs had idle measured, per host and overall. Cursor runs record `null`, because Cursor's local files hold only a chat's start and end times, not per-call times.

### Success Criteria

- `bkit workflows close` computes measured idle minutes with `#952`'s shared 5-minute gap function from the times of the records `shared/chats.ts` returns for the run (Claude Code, Codex, OpenCode, Antigravity), merged across the orchestrator and subagent chats and limited to the time the run was open.
- The same path serves every measured host, Claude Code included.
- Cursor records `time.split.idle: null`. A host the reader returns no records for, fewer than 2 timestamps, or an unreadable chat also records `null`, never `0`, and never blocks close.
- `bkit stats` reports measured idle run counts per host and overall.
- `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` document which hosts supply idle minutes, Cursor's no-per-call-timestamps limitation, and when the field is `null`.

### Process Sketch

- **WHEN** a build run on Codex, OpenCode, Antigravity or Claude Code closes **→ THEN** the outcome row's `time.split.idle` holds minutes computed from the run's chat record times.
- **WHEN** a subagent's events fall inside an orchestrator gap over 5 minutes **→ THEN** they are merged with the orchestrator's times first, so that work is not counted idle.
- **IF** the run is on Cursor, the reader returns no records, there are fewer than 2 timestamps in the run window, or a chat cannot be read **→ THEN** `idle` is `null`, a `[bkit-telemetry]` line is logged where there is something to say, and close continues.
- **WHEN** `bkit stats` renders the build time split **→ THEN** the idle line shows measured counts overall and per host.

### Concrete Example

**Setup:** The owner runs `/bkit-build` on Codex. The run's `session` status rows name `codex`; its rollout file holds events at minutes 0, 1, 2, 12, 13 of the run, and a subagent rollout holds events at minutes 3 to 11.

**Steps:**

1. Run closes → `chatTimestamps` lists the Codex chats of the run, merges main and subagent times inside the run window, and the 5-minute gap function finds no gap over 5 minutes.
2. Outcome row is written → `time.split.idle` is `0`, a measured value.
3. `bkit stats` → `Idle measured on N of M split build runs` followed by `codex N of M`.

**Outcome:** The Codex run counts as measured. A Cursor run in the same ledger counts as unmeasured, and its `idle` stays `null`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Subagent events overlap or bridge an orchestrator gap | Merge times across orchestrator and subagent chats before computing >5 min gaps, so active subagent work is never counted as idle. |
| Reused chat with events before the workflow started | Only events while the run was open count. |
| Cursor run (local files hold only chat start/end, no per-call timestamps) | `chatTimestamps` skips `"cursor"` and returns `null`, never treating the gap between chat start and chat end as idle. |
| Antigravity run | Measured from the timed records `shared/chats.ts` returns for the conversation named by `AntigravityTranscripts`, the same way as the other measured hosts. |
| Reader returns no records for the host or the run | `time.split.idle: null`, `[bkit-telemetry]` warning, close continues. |
| Fewer than 2 timestamps in the run window | `null` (not measured), not `0`. |
| One of several hosts the run names has an unreadable chat | That host is logged and skipped; times from the other hosts still count. |
| A run with no `models` entry with `role: "main"` | Counted under `unknown` in the per-host stats counts. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Idle minutes from `shared/chats.ts` record times merge orchestrator and subagent chats, keep only the run window, and feed `#952`'s shared 5-minute calculator | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| Cursor chats return `null` without feeding chat start/end timestamps into the idle gap calculator | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| No records, `< 2` timestamps and unreadable chats return `null` (never `0`) | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| Antigravity conversation record times feed the idle calculator through `AntigravityTranscripts` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `closeWorkflow` records measured idle minutes on every host the reader returns records for, and `null` fail-open otherwise | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `computeBuildTimeSplit` counts measured idle runs per host and overall | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 3 |
| `renderStatsMarkdown` shows measured idle counts per host and overall | Unit | `.bkit/core/engine/commands/stats.test.ts` | 3 |
| chatTimestamps leaves out the times of an unnamed root and sibling worker chats | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| chatTimestamps returns null for a run that also ran on Cursor | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| chatTimestamps returns null when a subagent chat of a single-host run cannot be read | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 7 |

### Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## Breaking Changes & Naming Review

- Rename `claudeChatTimestamps` to `chatTimestamps` in `.bkit/core/engine/commands/workflow/run-facts.ts`: it is an engine-internal export with two callers in `workflows.ts` and tests in `run-facts.test.ts`. No consumer-facing surface changes. [check this first]
- The field stays `time.split.idle` on the `outcome` row (owner, 17 December). No new field and no bkit migration.
- `BuildTimeSplitStats` gains a per-host count field (Task 3). It is computed from existing outcome rows, so no ledger shape changes.

**Sensitive-file changes:** None

### Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## Open Questions & Assumptions

- **Assumption:** `chatTimestamps` reads the platforms in its `hosts` argument (the run's `session` status rows, via `runHosts`), minus Cursor, plus the closing chat's own platform when `src` carries its chat id. With no hosts named and only a Claude session id known, it reads `claude-code`, as today. → Wrong, and a run that names no host would lose idle measurement. (Owner, 17 December.)
- **Assumption:** A run's host for stats counting is the `host` of its first `models` entry with `role: "main"` (the `computeRunHosts` rule); a run with none counts under `unknown`. → Per-host counts would be attributed to the wrong host. (Owner, 17 December.)
- **Assumption:** Cursor is excluded from `chatTimestamps` because `cursorRecords` carries chat start and end only. → Counting them would report any active run over 5 minutes as 100% idle. (Owner, 19 December.)

### Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** Generalise the existing `claudeChatTimestamps` call in place: same two callers, same run-window filter, same merge, one function over more platforms, then count per host in stats. It leaves out any host-specific reader (the owner decided on 2026-12-11 that timestamps come from `shared/chats.ts`) and any Cursor estimate. It gives up nothing the issue asks for. Decision order: fewer lines for agents and one home per fact (`Project Goals`).
- **Feed Cursor's start and end times to the gap function (rejected):** would report any active Cursor run over 5 minutes as 100% idle. Quality of the figure outranks coverage.
- **A separate idle path per host (rejected):** "One runner, two callers": the same path must serve every measured host.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing the 5-minute idle definition or the other four time kinds from #952 | Exempt: the issue extends the rule, it does not change it | #952 |
| How `shared/chats.ts` reads each host's files, and which hosts it covers at close (including Antigravity packed step indices) | Exempt: owned by the shared reader | #1208 and #688 |
| Idle-gap measurement on Cursor (verified host limitation: local Cursor files store no per-call timestamps) | Exempt: no per-call data exists | Not planned |
| Token, quota and cost collection | Exempt: separate collection work | #1200, #1201 and #526 |

## Suggested Scope Expansion

None

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The change reads timestamps only; no prompt text or paths are read or logged.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no new packages.
- [ ] **Dependency Versions:** unchanged.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files confirmed.
- [ ] **Project Context:** `docs/decisions.jsonl` keys `952-idle-time-from-chat-transcripts-at-close` and `952-time-split-six-choices` are the governing rows.
- [ ] **Project Documents:** assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** #952, #1208 and #688 are landed in this tree.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed**
- [ ] **Breaking Changes confirmed**
- [ ] **Open Questions confirmed**
- [ ] **Security & Privacy checked**
- [ ] **Reuse Inventory complete**
- [ ] **Reuse reasons**
- [ ] **Gate 1 — Verified**

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine commands and the shared chat reader | `docs/architecture.md` (header and component sections skimmed) | partial | None. The code (`run-facts.ts`, `shared/chats.ts`) was read for the exact contract. |
| technology | `docs/technology.md` | no — no new library or convention | none | none | None |
| security | `docs/security.md` | no — reads timestamps only, no new input, route or secret | `docs/security.md` (section headings) | covered | None |
| testing | `docs/testing.md` | yes — unit tiers and test file rows | `docs/testing.md` § test file rows for `workflows.test.ts` and the `commands/` tests | covered | Fixtures follow the existing Codex (`CODEX_HOME`), OpenCode (`opencodeDbFile`) and Antigravity (`appDataDir`) helpers in `run-facts.test.ts`. |

Docs the tasks read or update: `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` (Task 4).

## Data Schema Integration

None — no database. The outcome row's `time.split.idle` field already exists.

### Data Schema Usage

None

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Read run chat times on every measured host | `.bkit/core/engine/commands/workflow/run-facts.ts` | `rg -n "claudeChatTimestamps\|chatTimestamps" .bkit/core/engine`; references to `listChatsSync` and `readChatSync`; `hostContextBlock` for per-host options | `claudeChatTimestamps` — lists and reads Claude chats, filters to the run window; missing other hosts | EXTEND | Rename to `chatTimestamps` and list every measured platform in the same function |
| 5-minute gap calculation | `.bkit/core/engine/commands/workflow/time-split.ts` | `rg -n "IDLE_GAP_MS\|activeSpans" .bkit/core/engine` | `activeSpans`, `splitTimeWindow` — already used by the close path | EXTEND | Used unchanged; no edit |
| Record idle at close and fail | `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -n "claudeChatTimestamps" .bkit/core/engine` | `closeWorkflow`, `appendFailedOutcome` — both call it with `runHosts(...)` | EXTEND | Call `chatTimestamps` instead |
| Per-host idle counts | `.bkit/core/engine/commands/analysis.ts` | `rg -n "idleMeasuredRuns\|computeRunHosts" .bkit/core/engine` | `computeBuildTimeSplit`, `computeRunHosts` — overall count only; main-entry host rule | EXTEND | Add per-host counts beside `idleMeasuredRuns` |
| Show per-host counts | `.bkit/core/engine/commands/stats.ts` | `rg -n "Idle measured" .bkit/core/engine` | `renderStatsMarkdown` prints the overall line | EXTEND | Extend that line |
| Document supplying hosts | `.bkit/core/.bkit/jsonl.md` | `rg -n "idle" .bkit/core/.bkit` | the `time` row already says idle is `null` for Cursor | EXTEND | Name the measured hosts and the `null` cases |
| Document the idle source | `.bkit/core/.bkit/workflows.md` | `rg -n "5-minute\|time.split\|idle minutes" .bkit/core/.bkit/workflows.md` | no existing idle-source text | EXTEND | Add one short statement beside the close-telemetry text; no new file |

## Architecture & Component Changes

**Ledger rows:** None

### Backend

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** the file exists; `claudeChatTimestamps` is at about line 869.
- `chatTimestamps` lists the run's chats per measured platform with `listChatsSync`, passing each host's override (`claudeDir`, `antigravityDir` from `AntigravityTranscripts.appDataDir`, `opencodeDb`) as `hostContextBlock` does. It merges `time` records of the main and subagent chats inside `[startMs, endMs]`, skips Cursor, and returns `null` for no records, under 2 timestamps, or an unreadable chat (logged, never thrown).

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** the file exists; two callers at about lines 581 and 2011.
- Both callers use `chatTimestamps`. The local `const chatTimestamps` in each caller is renamed so it does not shadow the import.

#### [MODIFY] `.bkit/core/engine/commands/analysis.ts` and `.bkit/core/engine/commands/stats.ts`

- **Existence Check:** both files exist.
- Per-host measured and total counts in `BuildTimeSplitStats`; the stats line shows them.

### Documentation

#### [MODIFY] `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md`

- **Existence Check:** both files exist.

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/jsonl.md` | Hosts that supply idle minutes, Cursor's limitation, when `idle` is `null` |
| `.bkit/core/.bkit/workflows.md` | Idle time comes from the shared chat reader's per-call record times on every host that records them, Cursor excluded |

After the edits, per `.agents/rules.md` § Repo Authoring, `pnpm build && git add dist/` for the engine edits, and one `pnpm tsx .bkit/core/engine/cli.ts upgrade` at the end of the build re-renders the mirrors.

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Idle time on every host from the shared chat reader

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Compute idle minutes from `shared/chats.ts` record times
  - **READ:** `.bkit/core/engine/commands/workflow/time-split.ts`: `IDLE_GAP_MS`, `activeSpans` and `splitTimeWindow`, the #952 5-minute calculator
  - **READ:** `hostContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: how each host's `listChatsSync` options (`claudeDir`, `antigravityDir`, `opencodeDb`) are passed
  - **READ:** `antigravityTranscripts` in `.bkit/core/engine/commands/workflow/run-facts.ts`: the conversation id and `appDataDir` override that locate the run's Antigravity chats
  - **UPDATE:** `claudeChatTimestamps` in `.bkit/core/engine/commands/workflow/run-facts.ts`: rename it `chatTimestamps`; list the run's chats on every platform of its `hosts` argument plus the closing chat's own platform from `src` (Claude Code, Codex, OpenCode, Antigravity), never `"cursor"`; keep the run-window filter and the main plus subagent merge; return `null` for Cursor, no records, fewer than 2 timestamps or an unreadable chat, logging each as `[bkit-telemetry]`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: the existing test `reads Claude main and subagent chat timestamps for idle and records null on other hosts` calls the renamed function; point it at `chatTimestamps`
  - **DONE WHEN:** `chatTimestamps` is exported from `run-facts.ts`, `claudeChatTimestamps` is gone, and `run-facts.test.ts` passes for merged subagent overlap, a reused chat, an Antigravity conversation, Cursor returning `null`, and the `null` cases
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Idle minutes from shared/chats.ts record times merge orchestrator and subagent chats, keep only the run window, and feed #952's shared 5-minute calculator` fails on a Codex rollout's times being "null" because only Claude Code chats are read
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Cursor chats return null without feeding chat start/end timestamps into the idle gap calculator` fails on Cursor chat start and end times being returned as stamps instead of "null"
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `No records, < 2 timestamps and unreadable chats return null (never 0)` fails on a single-timestamp window returning one stamp instead of `null`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `Antigravity conversation record times feed the idle calculator through AntigravityTranscripts` fails on an Antigravity conversation's times being "null" because only Claude Code chats are read

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Record idle minutes at close on every host
  - **DEPENDS ON:** 1
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.ts`: the two callers of `claudeChatTimestamps`, in `appendFailedOutcome` and in `closeWorkflow`, which both pass `runHosts(runRowsOf)`
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: call the imported `chatTimestamps`; rename the local `const chatTimestamps` (for example to `runStamps`) so it does not shadow the import, still passing it as the `chatTimestamps` option of `timeBlock` and `stepsBlock`
  - **UPDATE:** `appendFailedOutcome` in `.bkit/core/engine/commands/workflow/workflows.ts`: the same call and the same local rename
  - **DONE WHEN:** `workflows.test.ts` confirms measured idle lands on the written outcome row for a Codex run with chat records and is `null` for a run the reader returns nothing for
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise` fails on a Codex run's `time.split.idle` being "null" instead of a number

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Show measured idle counts per host and overall in `bkit stats`
  - **DEPENDS ON:** 2
  - **READ:** `computeRunHosts` in `.bkit/core/engine/commands/analysis.ts`: a run's host is the `host` of its first `models` entry with `role: "main"`
  - **UPDATE:** `computeBuildTimeSplit` in `.bkit/core/engine/commands/analysis.ts`: beside `idleMeasuredRuns`, count split build runs and those with measured idle per host; a run with no main model entry counts under `unknown`
  - **UPDATE:** `BuildTimeSplitStats` in `.bkit/core/engine/commands/analysis.ts`: add the per-host counts field
  - **UPDATE:** `renderStatsMarkdown` in `.bkit/core/engine/commands/stats.ts`: extend the `Idle measured on ... split build runs.` line with the per-host counts
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: the existing split test's `toMatchObject` stays valid; add no assertion that breaks on the new field
  - **DONE WHEN:** `analysis.test.ts` and `stats.test.ts` pass for a ledger with measured runs on two hosts, an unmeasured Cursor run and a run with no main model entry
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeBuildTimeSplit counts measured idle runs per host and overall` fails on the per-host counts being "undefined"
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows measured idle counts per host and overall` fails on the idle line holding no per-host "codex" count

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Document which hosts supply idle minutes
  - **DEPENDS ON:** 2, 3
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: in the `time` row, name the hosts that supply idle minutes (Claude Code, Codex, OpenCode, Antigravity), Cursor's limitation (local files hold chat start and end only, never per-call timestamps), and when `idle` is `null` (Cursor, no records, fewer than 2 timestamps, unreadable chat)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: add that idle time comes from the shared chat reader's per-call record times on every host that records them, Cursor excluded
  - **DONE WHEN:** both docs state the host matrix the code implements, and `rg -n "idle" .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md` shows the new text
  - **TEST FIRST:** n/a — documentation only, no behaviour change

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** A run worked in a child chat of a manager on OpenCode or Codex takes in the times of the manager and of sibling worker runs, so those runs' activity hides this run's idle gaps
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:929` · **Round:** 1
  - **DONE WHEN:** On Codex, OpenCode and Antigravity, `chatTimestamps` reads only the members `countedMembers(entry, linked)` returns (each chat the run names, else the entry's root, plus their descendants), with `linked` built from `chats` plus the closing chat's fingerprint as in `hostContextBlock`. Claude Code keeps `readChatSync`. An unnamed root and unnamed sibling chats add no stamps.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps leaves out the times of an unnamed root and sibling worker chats` fails on the in-window times of `ses_mgr` and the unnamed sibling `ses_w2` (an `opencodeDbFile` with `ses_w1` named by `opencodeSessionId` and `chats`, hosts `["opencode"]`) being returned among the run's stamps

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** A run that moves between Cursor and another host records the Cursor stretch as idle, because only the other host's times are read and every minute without a stamp counts as idle
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:896` · **Round:** 1
  - **DONE WHEN:** Under the plan's recorded rule that quality of the figure outranks coverage (§ Alternative Approaches, Success Criteria "Cursor records `time.split.idle: null`"), `chatTimestamps` returns `null` and logs a `[bkit-telemetry]` line when `hosts` names `cursor` or the closing chat is on Cursor, whatever the other hosts return. `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md` say that a run with any Cursor chat records `idle: null`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps returns null for a run that also ran on Cursor` fails on a run with hosts `["codex", "cursor"]`, a Cursor fingerprint in `chats` and a Codex rollout with 3 stamps late in the window returning those stamps instead of `null`

<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** A run whose orchestrator chat reads fine but one of whose subagent chats cannot be read records a measured idle that counts the subagent's working time as idle, though the plan and the new `jsonl.md` text say an unreadable chat records `null`
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:954` · **Round:** 2
  - **DONE WHEN:** The member read in `.bkit/core/engine/shared/chats.ts` reports a chat file it could not read (as opposed to a missing file) to its caller; this task takes the reader change into scope. `chatTimestamps` drops every time of a host with an unreadable member and logs `[bkit-telemetry] {host} chat not read`, so a single-host run records `idle: null` and the other hosts of a multi-host run still count (§ Edge Cases). The Success Criterion stays as written. Every test of a `shared/chats.ts` caller still passes, and `docs/observability.md` lists the new log line.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `chatTimestamps returns null when a subagent chat of a single-host run cannot be read` fails on a Claude Code run returning `[T0 + MIN, T0 + 2 * MIN, T0 + 15 * MIN]` instead of `null`. In that run, the main transcript holds times at minutes 1, 2 and 15, and the one subagent transcript under `<SID>/subagents/` holds times at minutes 5, 8 and 11 and is set to mode 0o000.

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** no `[NEW]` file; every change extends an existing artifact.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** every planned test was recorded red before its code step.
- [ ] **Tests unchanged:** every planned test matches its red row.
- [ ] **Unproven tests:** none.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Update documentation:** the two docs in Task 4 match the code.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Run all tests:** the four touched test files pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof.

### Manual Verification

- [ ] **Step 1:** close a scratch build run on a host with chat records and read `time.split.idle` on its `.bkit/stats.jsonl` outcome row; run `bkit stats` and read the per-host idle line.
