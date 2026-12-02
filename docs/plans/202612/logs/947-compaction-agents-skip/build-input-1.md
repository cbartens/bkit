## Session Prompt — this run's, newer than everything below

/bkit-build #947 publish=false

## Issue description — oldest

### Narrative

After a host compacts conversation context, agents often continue working without re-reading `.agents/rules.md`. Claude Code's post-compaction reminder already landed (commit `b4b9eead2` in `.bkit/core/hooks/preflight-rules.sh`), and Antigravity already moved its rules hook to `SessionStart` (`25dc18285`). Complete the remaining supported hosts and safeguards:

1. Wire Codex (`SessionStart` with `source: "compact"`) and OpenCode (1.x `session.compacted` + 2.x `ctx.event.subscribe("session.compaction.ended")` re-arming the next tool result) to deliver the shared post-compaction rules advisory, and document Cursor alongside Antigravity in `.bkit/core/.bkit/providers.md` as lacking a verified native post-compaction injection route.
2. Add an idempotent, hash-checked upgrade migration for unmodified legacy consumer Codex/OpenCode `bkit-rules.*` drivers (below `// bkit:end`) with a row in `docs/migrations.md` (printing manual instructions for customised drivers).
3. Add a unit test ensuring every `.bkit/core/workflows/bkit-*.md` header stays under Claude's ~20,000-character compaction cut.
4. Add a compaction `.agents/rules.md` re-read metric to harvest, telemetry validation, and `bkit stats` (`scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/analysis.ts`).

### Success Criteria

- `.bkit/core/hooks/session-rules-advisory.js` exports the post-compaction advisory constant with verified byte-parity against `BKIT_RULES_COMPACT_ADVISORY` in `.bkit/core/hooks/preflight-rules.sh`.
- Codex (`.bkit/shared/.codex/hooks.json` + `.bkit/core/.codex/hooks/bkit-rules.cjs`) delivers the compact advisory on `SessionStart` when `source === "compact"`, and OpenCode (`.bkit/core/.opencode/plugin/bkit-rules.js`) delivers it after 1.x `session.compacted` and 2.x `session.compaction.ended` events; both are verified by automated hook integration tests.
- `.bkit/core/.bkit/providers.md` § Rules-read advisory accurately documents Claude, Codex, OpenCode, Cursor, and Antigravity post-compaction behaviour (no stale rows).
- `bkit upgrade` runs an idempotent, hash-checked migration updating unmodified legacy Codex/OpenCode `bkit-rules.*` drivers (and reporting manual steps for customised drivers), tested on the old shape and documented in `docs/migrations.md`.
- A unit test fails if any `.bkit/core/workflows/bkit-*.md` header exceeds 20,000 characters.
- `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/telemetry.ts`, and `.bkit/core/engine/commands/analysis.ts` capture and report post-compaction `.agents/rules.md` re-reads in `bkit stats`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Codex `SessionStart` with `source !== "compact"` vs `source === "compact"` | Normal startup emits standard rules advisory; `source === "compact"` emits the stronger post-compaction advisory. |
| OpenCode 1.x (`session.compacted`) and 2.x (`session.compaction.ended`) | Both re-arm the plugin so the next tool output carries the post-compaction advisory once per compaction. |
| Existing consumer customised `.codex/hooks/bkit-rules.cjs` or `.opencode/plugin/bkit-rules.js` below `// bkit:end` | Hash check skips rewriting customised drivers and prints a clear manual wiring note; unmodified legacy drivers migrate cleanly and idempotently. |
| Session with 0 compactions in `bkit-harvest.mjs` / `bkit stats` | Re-read rate reports `n/a` / omitted cleanly without division by zero; older `stats.jsonl` rows without the new fields remain valid. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `session-rules-advisory.js` compact advisory matches `BKIT_RULES_COMPACT_ADVISORY` in `preflight-rules.sh` byte for byte | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` |
| Codex `bkit-rules.cjs` emits compact advisory on `SessionStart` with `source: "compact"` and standard advisory otherwise | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` |
| OpenCode `bkit-rules.js` re-arms with compact advisory on both 1.x `session.compacted` and 2.x `session.compaction.ended` events | Integration | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` |
| Upgrade migration rewrites unmodified legacy Codex/OpenCode `bkit-rules.*` drivers idempotently and leaves customised drivers untouched with a note | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` |
| Every `.bkit/core/workflows/bkit-*.md` header stays under 20,000 characters | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| `bkit-harvest.mjs` counts post-compaction `.agents/rules.md` re-reads from transcript tool calls after each compaction boundary | Unit | `scripts/harvest/bkit-harvest.test.mjs` |
| `telemetry.ts` validates additive compaction re-read fields while keeping older rows valid, and `runAnalysis` reports the compaction re-read rate | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` |
| `runAnalysis` aggregates compaction re-read counts and rate cleanly (including 0-compaction runs) | Unit | `.bkit/core/engine/commands/analysis.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Codex/OpenCode post-compaction hooks, migration, header guard, and stats metric

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add shared compact advisory constant and wire Codex (`SessionStart`) and OpenCode (1.x/2.x) post-compaction hooks
  - **READ:** `.bkit/core/hooks/preflight-rules.sh` (`BKIT_RULES_COMPACT_ADVISORY`), `.bkit/core/hooks/session-rules-advisory.js`, `.bkit/core/.opencode/plugin/bkit-readguard.js` (lines 92–123 `session.compacted` pattern)
  - **UPDATE:** `.bkit/core/hooks/session-rules-advisory.js`: export `RULES_COMPACT_ADVISORY` (byte-identical to `BKIT_RULES_COMPACT_ADVISORY`) and helper support for post-compaction emission
  - **UPDATE:** `.bkit/shared/.codex/hooks.json` and `.bkit/core/.codex/hooks/bkit-rules.cjs`: register `SessionStart` for `bkit-rules.cjs` and emit `RULES_COMPACT_ADVISORY` when `source === "compact"` (keeping `PreToolUse` first-turn advice intact)
  - **UPDATE:** `.bkit/core/.opencode/plugin/bkit-rules.js`: subscribe to 1.x `event` (`session.compacted`) and 2.x `ctx.event.subscribe("session.compaction.ended")` to re-arm the next tool result with `RULES_COMPACT_ADVISORY`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: update § Rules-read advisory to document Codex and OpenCode post-compaction hooks, remove the stale Codex/OpenCode "no event" claims, and document Cursor alongside Antigravity as lacking a verified native post-compaction injection route
  - **DONE WHEN:** `session-rules-advisory.integration.test.ts` and `preflight-sh.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `RULES_COMPACT_ADVISORY matches BKIT_RULES_COMPACT_ADVISORY in preflight-rules.sh byte for byte` fails because `RULES_COMPACT_ADVISORY` is not exported
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `codex bkit-rules.cjs emits compact advisory on SessionStart source compact` fails because `bkit-rules.cjs` hardcodes `PreToolUse` and ignores `source: "compact"`
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `opencode bkit-rules.js re-arms with compact advisory on 1.x session.compacted and 2.x session.compaction.ended` fails because `bkit-rules.js` subscribes to neither compaction event
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Add idempotent hash-checked upgrade migration for legacy Codex/OpenCode `bkit-rules.*` drivers and document it
  - **DEPENDS ON:** 1
  - **READ:** `.bkit/core/engine/install/modules/index.ts` and `docs/migrations.md`: follow existing idempotent upgrade migration patterns
  - **UPDATE:** `.bkit/core/engine/install/modules/` (Codex/OpenCode install/upgrade module): detect unmodified legacy `bkit-rules.cjs` / `bkit-rules.js` drivers by hash and rewrite them idempotently to the new post-compaction driver; preserve customised drivers and emit a clear manual note
  - **UPDATE:** `docs/migrations.md`: add the migration row for legacy Codex/OpenCode `bkit-rules.*` drivers
  - **DONE WHEN:** `index.integration.test.ts` verifies both unmodified migration (idempotent on repeat upgrade) and customised-driver preservation
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `migrates unmodified legacy Codex and OpenCode bkit-rules drivers idempotently and preserves customised drivers` fails because legacy drivers below `// bkit:end` are never upgraded
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Add workflow-header 20,000-character ceiling unit test
  - **READ:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: follow existing per-workflow structural assertions
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert the header of every `.bkit/core/workflows/bkit-*.md` (content before the first numbered step `## 🤖 Step 1`) stays under 20,000 characters
  - **DONE WHEN:** `workflow-shape.test.ts` enforces the 20,000-character header ceiling and passes on all shipped workflow files
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `keeps every workflow header under 20000 characters for compaction safety` fails if any workflow header exceeds 20,000 characters (verified with a helper test covering an oversized header)
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Measure post-compaction `.agents/rules.md` re-reads in harvest, telemetry, and `bkit stats`
  - **READ:** `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/telemetry.ts` (`compactions` handling), `.bkit/core/engine/commands/analysis.ts` (`runAnalysis`)
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: after each compaction boundary in a transcript, detect whether `.agents/rules.md` is read within the post-compaction window and record `compactionRulesRereads` beside `compactions` in usage output
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: accept optional numeric `compactionRulesRereads` alongside `compactions` (backwards-compatible with older rows)
  - **UPDATE:** `.bkit/core/engine/commands/analysis.ts`: aggregate `compactions` and `compactionRulesRereads` into `AnalysisReport` and render the post-compaction rules re-read rate in `bkit stats`
  - **DONE WHEN:** `bkit-harvest.test.mjs`, `telemetry.test.ts`, and `analysis.test.ts` pass
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `counts post-compaction .agents/rules.md re-reads beside compactions` fails because `bkit-harvest.mjs` does not record `compactionRulesRereads`
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `accepts additive compactionRulesRereads while keeping older rows without it valid` fails if validation rejects or drops `compactionRulesRereads`
    - `.bkit/core/engine/commands/analysis.test.ts` `aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs` fails because `runAnalysis` does not compute compaction re-read rates
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Rebuild `dist/` and refresh installed mirrors
  - **DEPENDS ON:** 1, 2, 3, 4
  - **UPDATE:** `dist/` and installed mirrors via `pnpm build && pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DONE WHEN:** `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `bkit check` exit 0 with no drift
  - **TEST FIRST:** n/a — engine build output and rendered mirror sync
<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Settled (owner, 2026-12-01):**
  1. Implement Codex (`SessionStart` `source: "compact"`) + OpenCode (1.x + 2.x compaction events); document Cursor alongside Antigravity as lacking a verified native post-compaction injection route (`Q6=A`).
  2. Add an idempotent, hash-checked upgrade migration for unmodified legacy Codex/OpenCode `bkit-rules.*` drivers with a `docs/migrations.md` row (`Q7=A`, owner-approved migration per `.agents/rules.md` § bkit migrations).
  3. Keep `#947` rules-file-only (drop workflow-header tracking) and add the 20,000-character workflow-header unit test (`Q8=A`).
  4. Use automated hook integration tests + `providers.md` parity AND add the `bkit stats` compaction re-read metric inside `#947` (`Q9=B`).
- **Already landed:** Claude Code post-compaction reminder (`b4b9eead2`) and Antigravity `SessionStart` move (`25dc18285`).

### Breaking Changes & Naming

- Adds an idempotent upgrade migration for unmodified legacy Codex/OpenCode `bkit-rules.*` drivers (`docs/migrations.md`).
- Adds optional additive `compactionRulesRereads` telemetry field (backwards-compatible with older `stats.jsonl` rows).

### Out of Scope

- Cursor post-compaction hook using unverified `preToolUse` `additional_context` envelope.
- Per-session workflow-header tracking across compaction on non-Claude hosts.

### References

- `docs/decisions.jsonl` key `947-post-compaction-reminder-across-supported-hooks`
- `.bkit/core/hooks/preflight-rules.sh`, `.bkit/core/hooks/session-rules-advisory.js`
- `.bkit/shared/.codex/hooks.json`, `.bkit/core/.codex/hooks/bkit-rules.cjs`, `.bkit/core/.opencode/plugin/bkit-rules.js`
- `.bkit/core/.bkit/providers.md` § Rules-read advisory
- `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/analysis.ts`
- `docs/migrations.md`

## Issue comment — posted 2026-11-16T02:06:00.000Z

**Cross-check against the review in [#964 — Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964), 2026-11-16.** Finding ids (N13, L8 …) are that issue's. Nothing in this issue was changed.

**This issue depends on the workflow header staying under a size limit, and the review found the header is where recent fixes keep adding text.**

- This issue measured that Claude Code puts back the first ~20,000 characters of the `/bkit-*` command after a compaction, and that the longest header, `bkit-build.md`, is 19,004 characters. That leaves about 1,000 characters of room.
- The review measured `bkit-build.md` growing from 105,302 to 128,468 characters since v6.1.1, with 11 separate issues editing it. A few more header sentences push the end of the header (Protocol, Resume, the copied rules) past the cut, and the "no re-read of the workflow file needed on Claude Code" decision stops holding. Nothing checks this today. Owner call: a test that fails when any workflow header passes the cut.

**Two findings that would give the header room back:**

- **N13:** 45% of `bkit-design.md` (26,992 of 59,875 characters) is identical to `bkit-plan.md`. Line 53 alone (1,638 characters) maps about ten `prs` and `runs` commands that design never calls. Proposal in the review: render only the mappings a workflow uses, without cutting shared clauses.
- **L8:** 69% of `bkit-auto.md` (lines 10-76) is the shared header, which the phase it hands off to reads again.

**Confirms this issue's non-goal.** The values an orchestrator holds in memory and loses at a compaction were found again in the review: debug's `LOOP_*` values (K6), design's `REVIEW_SPIKE`, `SUMMARY_VERDICT` and `LOCK_TOKEN` (N7), plan's "second exit 1" count (O11). They are out of scope here, as the body says.

## Issue comment — posted 2026-11-21T01:56:08.000Z

**A smaller first step may exist.** This is a suggestion for the owner. The issue's scope stays as written until the owner decides.

Found while reading the open v6.3 issues after [#1023 — Docs index: stop marking workflows.md and prompts.md always-read](https://github.com/cbartens/bkit/issues/1023) closed on a two-row fix. Read on `dev` at `aba57417f`. Nothing was run or changed.

**What the code does today**

- `.bkit/core/hooks/preflight-rules.sh` is 8 lines and sends one fixed sentence.
- It never looks at the `source` field of the hook input, so a startup and a compaction get the same words.
- The Claude Code hook already holds that input before the sentence is sent: `INPUT=$(cat)` at `.claude/hooks/bkit-preflight.sh:30`, the sentence at `:81`.

**The smaller first step**

Send a second sentence when `source` is `compact`. The issue's Outcome section already says that on Claude Code this is a wording change.

**What that first step does not need**

- The 9-in-10 measured bar as a success criterion.
- Working routes on the four other hosts.
- A new `bkit stats` measure.
- A design phase.

**Two things it still needs**

- Each other host gets an equivalent or a sourced "no equivalent" line. The table under Open questions has the sources. None was tested live.
- A count afterwards, done the same way as the table in the Problem section.

**Caveat**

That table shows the current reminder makes no measurable difference. Nothing shows a reworded sentence will do better. The first step is a cheap experiment, not a known fix.

## Issue comment — posted 2026-11-21T03:11:57.000Z

**Claude Code is covered. The other hosts are not, so this issue stays open.**

Commit `b4b9eead2` on local `dev` (not pushed yet).

**What changed, Claude Code only**

- The session-start hook reads its payload. When `source` is `compact`, it sends a sentence of its own in place of the startup one: "[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it."
- Every other session start sends the startup sentence, word for word. A test also feeds a payload that only quotes `"source":"compact"` inside another field, and it still gets the startup sentence.
- The sentence lives in `.bkit/core/hooks/preflight-rules.sh`, next to the startup one.
- `.bkit/providers.md` § Rules-read advisory has a new paragraph, "After a compaction", with one line per host.

**First observation, not a measurement**

The session that made this change was itself compacted afterwards. It received the new sentence and read `.agents/rules.md` again before its next action. That is one case. The 9 in 10 criterion still needs the transcript count re-run after this ships.

**Not covered: what each other host still needs**

<!-- prettier-ignore -->
| Host | State | What is missing |
| --- | --- | --- |
| Codex | No note after a compaction | The issue names a route (SessionStart with `source: "compact"`), but bkit registers no SessionStart hook on Codex today, only two `PreToolUse` groups. It needs a new registration, tested live. It would reach the main session only. |
| OpenCode | No note after a compaction | A watcher for the compaction event that then adds the note to the next tool result. The event name differs between 1.x and 2.x. |
| Cursor | No note after a compaction | `sessionStart` does not fire after a summary. The workaround is a marker left by `preCompact` and sent by the next `preToolUse`, which is new state. |
| Antigravity | No route | The host has no compaction event. |

None of the three was simple enough to add untested: each is new wiring on a host where a hook that never fires still installs and exits 0 silently.

**Also still open from this issue**

- The providers doc states each host's current behaviour, but the three hosts without a route do not yet have a sourced "no equivalent" line.
- The stale rows this issue lists in `.bkit/providers.md` (Codex and Antigravity session-start events, OpenCode 2.x event subscription) were not re-verified.
- The note does not name a workflow header on hosts that do not put the workflow text back.
- Subagents read only the part of the rules file from the `bkit:end` line on. The new sentence does not repeat that; it leaves it to the subagent's prompt.
- The open questions on the 9 in 10 bar and on a `bkit stats` measure.

**Checked**

- Integration tests: `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts`, two new cases.
- The rendered Claude hook run under `/bin/bash` 3.2 on a scratch install: a `compact` payload printed the new sentence, a startup payload the old one. The Cursor hook is unchanged in behaviour.

## Issue comment — posted 2026-11-24T07:42:34.000Z

2026-11-24 · Tracker organisation

Filed [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947) as a **Task** under [#752 — Area: Host and provider adaptation](https://github.com/cbartens/bkit/issues/752) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Former parent: [#750](https://github.com/cbartens/bkit/issues/750).

Status: Backlog · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T22:37:27.000Z

2026-11-25 · Area filing review

Filed under Agent instructions, context and skills [#1100](https://github.com/cbartens/bkit/issues/1100). The previous Area was [#752](https://github.com/cbartens/bkit/issues/752).

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-area-review-20261125-v2 -->

## Issue comment — posted 2026-11-24T22:49:41.000Z

2026-11-25 · Filing guide recheck

Set the native type and matching label to Bug.

[#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-guide-recheck-20261125 -->

## Issue comment — posted 2026-12-01T02:08:24.000Z

2026-12-01 · Owner scope decision: implement the improved post-compaction rules reminder across all supported host hooks using their documented APIs and automated hook/unit tests (plus live verification where locally runnable), skipping `/bkit-design`. Recorded in `docs/decisions.jsonl` under `947-post-compaction-reminder-across-supported-hooks`.

## Issue comment — posted 2026-12-01T06:44:40.000Z

**2026-12-01 — Build-readiness audit: body tightened into verified `change` shape.** Recorded owner's answers (`Q6=A` Codex + OpenCode hooks and Cursor/Antigravity documented, `Q7=A` owner-approved hash-checked migration + `docs/migrations.md`, `Q8=A` rules-file-only + 20k workflow-header test, `Q9=B` include `bkit stats` compaction re-read metric), noted Claude (`b4b9eead2`) and Antigravity (`25dc18285`) already landed, and packed all 5 tasks into 1 task group. Ready for `/bkit-build`.
