# Brief: group 1 — One finding per location, severity and title (tests)

Plan: Preserve distinct same-line challenge findings Implementation Plan

## Why and what

### Context & Goals

Preserve each distinct challenge finding through merge, earlier-task matching, deferrals and summary resolution. Use location, severity and normalized title as the finding identity, while retaining category-specific historical deferral readers and the existing location-only Decision Pause Accept behavior.

Source: `docs/plans/202612/logs/1157-challenge-merge-drops/build-input-1.md`, including the approved two-task change spec and the 9 December owner decision recorded as `1157-distinct-medium-deferral-identity` in `docs/decisions.jsonl`.

The run uses the dedicated issue worktree, `publish=false`, and the held local close. Build tests use ordinary synthetic reports, two machine-lock slots and load below 10, with `SLOP_BASE_REF=dev` when applicable. The planning phase runs only the supplied plan check.

### Narrative

Two challenge reviewers can identify different problems on the same source line. Both findings must remain visible and follow their own existing task or deferral route, and the summary must resolve each through its own evidence.

### Success Criteria

- Two findings at one `path:line` with different titles both survive. Each goes through its own existing task, LOW deferral or out-of-goal MEDIUM deferral route.
- A true repeat (same location, severity and title, after whitespace is normalised) is still merged into one finding, which is not fixable when either report says so. For a true repeat, an in-goal or unmarked finding takes precedence over `unnamed-attacker`, which takes precedence over `out`. Distinct findings retain their own goal.
- A different title at an open task’s line and severity follows its own route. An out-of-goal MEDIUM reopens a matching open task only when the titles also match. Otherwise it gets its own deferral.
- The build summary resolves each of two findings at one line through its own verified task.
- New LOW and out-of-goal MEDIUM deferrals distinguish normalized titles within their respective key prefixes. Merge recognizes each on replay. Summary resolves a matching `CLOSED` deferral and reports a matching `OPEN` out-of-goal deferral as deferred. Both readers accept historical location-only keys for the same category. Preserve stored rows.
- `.bkit/core/.bkit/workflows.md`, its `.bkit/workflows.md` mirror and `docs/testing.md` describe the new identity.

### Out of Scope

- Keying a Decision Pause Accept on a finding's title, which needs a decision file format change (§ Open Questions & Assumptions).
- Rewriting existing `docs/deferrals.jsonl` rows.
- The second half of finding Q14 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012).

## Where it fits

- Group 1: One finding per location, severity and title — this group
  - TASK 1: Merge and match challenge findings on location, severity and title — open
  - TASK 2: Key LOW and out-of-goal MEDIUM deferrals by title, and keep reading both historical location-only key forms — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Merge and match challenge findings on location, severity and title
  - **READ:** `docs/architecture.md`: follow canonical engine ownership, file placement and mirror generation.
  - **READ:** `docs/technology.md`: use the existing Node, TypeScript, Vitest and compiled-output conventions.
  - **READ:** `docs/security.md`: preserve report-data trust boundaries and source validation.
  - **READ:** `docs/testing.md`: retain test tiers, synthetic data, real temporary repository coverage and test-first evidence.
  - **READ:** `docs/areas.md`: retain challenge review and resolution ownership.
  - **READ:** `docs/decisions.jsonl`: preserve severity-first routing and the approved distinct-MEDIUM identity decision.
  - **READ:** `docs/knowledge.jsonl`: keep the exact matrix header and one task per test row.
  - **READ:** `mergeFindings` in `.bkit/core/engine/commands/workflow/steps.ts`: confirm the existing challenge snapshot call inherits the corrected deduplication.
  - **UPDATE:** `findingKey` in `.bkit/core/engine/commands/workflow/challenge.ts`: takes `(location, severity, title)`, with the title trimmed and each whitespace run collapsed to one space; exported, and its doc comment says the key is location, severity and title.
  - **UPDATE:** `mergeFindings` in `.bkit/core/engine/commands/workflow/challenge.ts`: use `findingKey(f.location, f.severity, f.title)`. A repeat keeps the first payload, combines `fixable` with AND, and retains the strongest existing goal mark. Update the header and doc comment. Keep the location-only accepted drop and remove the worse-severity selection.
  - **UPDATE:** `mergedTasks` in `.bkit/core/engine/commands/workflow/challenge.ts`: key each earlier task with its title (`t.title`). Use that identity for both the in-goal and out-of-goal lookups in the merge. Preserve the reopen-before-deferral behavior for a matching earlier open task.
  - **UPDATE:** `challengeResolution` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: a task matches only when `findingKey` of its normalized location, severity and title (`t.title`) equals the finding's; keep matching round and verified-task requirements.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: add the three planned challenge tests, using ordinary synthetic report data and real temporary plan/ledger files. The test `keeps the worse severity` becomes `merges a repeat of one finding into one task that is not fixable when either report says so`: the same location, severity and title in both reports, one of them not fixable, gives `appended` 1 and route `pause`. Cover normalized-title repeats and distinct severities in these identity cases; retain accepted-location, overflow, true-repeat goal precedence and same-title task-reopen coverage. Fix affected existing tests.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add the planned same-line summary test and align existing report, snapshot and plan-task fixture titles with their intended finding identities; retain round and verification discrimination.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Build challenge finding row adds title to the match, and `challengeFindings` entries are deduplicated by location, severity and normalized title.
  - **UPDATE:** `.bkit/workflows.md`: regenerate from its canonical source with `bkit upgrade` after the authored catalog change.
  - **UPDATE:** `docs/testing.md`: the `commands/workflow/challenge.test.ts` row says a repeat is deduped by `path:line`, severity and normalized title, and two findings at one line are kept.
  - **UPDATE:** `dist/commands/workflow/challenge.js`: regenerate from canonical TypeScript with `pnpm build`.
  - **UPDATE:** `dist/commands/workflow/summary-findings.js`: regenerate from canonical TypeScript with `pnpm build`.
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/summary.test.ts` passes, including this task's four matrix tests and the renamed true-repeat test; `bkit check` reports no mirror drift for `.bkit/workflows.md`, and compiled output matches the sources.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `keeps two findings at one line with different titles` fails on `appended` 1 instead of 2. Two reports, one MEDIUM finding each at `src/a.ts:10` with different titles, give two tasks, and the plan holds both titles.
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a second finding at the line of an open earlier task gets its own task` fails on `appended` 0 with the round-1 task in `reopened`. Round 1 appends a HIGH task at `src/a.ts:10`; round 2 reports a HIGH finding at that line with a different title, and expects `appended` 1 and `reopened` empty.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `resolves two challenge findings at one line through their own verified tasks` fails on both findings staying concerns, because each matches two tasks. A challenge row whose `challengeFindings` holds two MEDIUM findings at `a.ts:10` with different titles, and two completed tasks at that location and round with those titles, both covered by a later passing verification, gives verdict `PASS`.
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `keeps each goal for different MEDIUM titles at one line` fails when an in-goal finding and a differently titled out-of-goal finding at the same location collapse into one. Assert one task and one deferral in both reviewer orders. Keep the existing true-repeat goal precedence and same-title task-reopen tests.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Key LOW and out-of-goal MEDIUM deferrals by title, and keep reading both historical location-only key forms
  - **READ:** `docs/technology.md`: use Node's built-in SHA-256 without adding a dependency.
  - **READ:** `docs/security.md`: retain normalized source checks and the existing data-validation boundary.
  - **READ:** `docs/testing.md`: preserve ordinary synthetic data, test-first evidence and the existing temporary ledger harness.
  - **READ:** `.bkit/core/engine/commands/workflow/run-facts.ts`: follow existing `createHash` from `node:crypto` usage and its `update`, `digest` and `slice` pattern.
  - **UPDATE:** `lowDeferralKey` in `.bkit/core/engine/commands/workflow/challenge.ts`: take `(fid, location, title)` and append a hyphen and the first eight hex characters of SHA-256 of the normalized title to the existing category/location key.
  - **UPDATE:** `outOfGoalDeferralKey` in `.bkit/core/engine/commands/workflow/challenge.ts`: apply the same title suffix within the existing `challenge-out-of-goal-` prefix.
  - **UPDATE:** `challengeDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts`: pass `f.title` when building the appropriate deferral key. Preserve the `low-severity` and `out-of-goal` reasons and existing evidence fields.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: share one matcher between merge and summary for each category's title-qualified key and its exact historical location-only key. For each deferred finding, check both category-specific keys against known ledger keys before appending. Replaying either kind writes no duplicate; preserve stored rows.
  - **UPDATE:** `challengeResolution` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: use the same category-specific key match for CLOSED deferrals of either category and OPEN out-of-goal deferrals. Keep the existing normalized source check and the precedence of accepted locations, deferral states and verified tasks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: add the two planned deferral tests and update assertions for newly written out-of-goal keys. Keep exact location-only fixtures for the legacy reader; assert persisted keys and replay row counts through the real temporary filesystem. Fix affected existing tests, including LOW key expectations.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add the planned CLOSED LOW compatibility test with independently computed title-qualified keys and literal historical keys, so the old helper cannot make the new-key assertion pass accidentally. Preserve existing matching-round coverage.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary-findings.test.ts`: add the planned out-of-goal status and category-isolation test; pass a title when constructing new keys and build historical fixtures with literal location-only keys. Fix affected existing tests.
  - **UPDATE:** `dist/commands/workflow/challenge.js`: regenerate from canonical TypeScript with `pnpm build`.
  - **UPDATE:** `dist/commands/workflow/summary-findings.js`: regenerate from canonical TypeScript with `pnpm build`.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary-findings.test.ts` passes, including this task's four matrix tests, `LOW finding becomes a deferral row` and `resolves challenge findings only through their matching round's verified tasks`; title-qualified and historical keys replay without duplicate rows, stored rows are unchanged, category isolation holds and compiled output matches the sources.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written` fails on the two rows sharing one key. One report with two LOW findings at `src/c.ts:1` and different titles writes two rows with distinct independently checked title suffixes; a second merge whose `docs/deferrals.jsonl` already holds the literal location-only key for `src/d.ts:2` writes no row for a LOW finding there. Replaying new keys also appends no row; whitespace-equivalent titles share a suffix.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a closed LOW deferral resolves its finding under the title key or a location-only key` fails on the independently constructed title-key row leaving the finding a concern. A `CLOSED` row with the expected `lowDeferralKey(fid, location, title)` identity resolves the LOW finding at `c.ts:30`, and so does a `CLOSED` row with the literal location-only key; assert the title-qualified fixture independently of the helper's current return.
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys` fails when two differently titled out-of-goal MEDIUM findings at one line collapse into one row or share a key. Assert both title-qualified keys, zero rows added on replay, and zero rows added for an existing literal location-only out-of-goal key. An old LOW key alone must not suppress either MEDIUM.
    - `.bkit/core/engine/commands/workflow/summary-findings.test.ts` `matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key` fails when the summary cannot distinguish one OPEN title from a CLOSED sibling at the same line. Assert each status also matches a literal historical out-of-goal key, and a LOW key at that line matches neither MEDIUM finding; preserve normalized-source mismatch rejection and acceptance precedence.

<!-- bkit:task 2 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| keeps two findings at one line with different titles | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 1 |
| a second finding at the line of an open earlier task gets its own task | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 1 |
| resolves two challenge findings at one line through their own verified tasks | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| keeps each goal for different MEDIUM titles at one line | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 1 |
| two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| a closed LOW deferral resolves its finding under the title key or a location-only key | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 2 |
| matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key | Unit | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` | 2 |

## Deviations

Read .agents/rules.md and tmp/manage-1094/worker-rules.md v9. Run bkit-build #1157 publish=false, Challenge merge drops a finding that shares a line with another (https://github.com/cbartens/bkit/issues/1157). Use the approved two-task change spec on the tracker. Start from local dev in the main project. The last verified dev was 54bf4927a and additional manager plan landings may have advanced it. Use the workflow's dedicated issue worktree. The manager verified Ready→In progress and zero blockers. Preserve distinct findings through merge, task matching and summary, and preserve category-specific legacy and new LOW and out-of-goal MEDIUM deferrals per the recorded decision. Preserve location-only Decision Pause Accept and existing goal semantics. Removes the worse-severity selection that loses distinct same-line findings. Use ordinary synthetic report data for tests. Test lock two slots, load below 10, SLOP_BASE_REF=dev when applicable. Respect the worker rules and approval limits, pause before Failure Path, CI workflow writes or nonshrinking challenge. Collect actual gate evidence. Hold at Step 16 local close --ending=held --publish=false. No push or PR. Report candidate SHA, review links, unresolved issues or questions to local manager chat 01a25824-4267-7262-a3a8-25729310f0ba. The owner explicitly authorizes worker to manager coordination.
