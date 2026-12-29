# Preserve distinct same-line challenge findings Implementation Plan

## Context & Goals

Preserve each distinct challenge finding through merge, earlier-task matching, deferrals and summary resolution. Use location, severity and normalized title as the finding identity, while retaining category-specific historical deferral readers and the existing location-only Decision Pause Accept behavior.

Source: `docs/plans/202612/logs/1157-challenge-merge-drops/build-input-1.md`, including the approved two-task change spec and the 9 December owner decision recorded as `1157-distinct-medium-deferral-identity` in `docs/decisions.jsonl`.

The run uses the dedicated issue worktree, `publish=false`, and the held local close. Build tests use ordinary synthetic reports, two machine-lock slots and load below 10, with `SLOP_BASE_REF=dev` when applicable. The planning phase runs only the supplied plan check.

## Narrative

Two challenge reviewers can identify different problems on the same source line. Both findings must remain visible and follow their own existing task or deferral route, and the summary must resolve each through its own evidence.

## Success Criteria

- Two findings at one `path:line` with different titles both survive. Each goes through its own existing task, LOW deferral or out-of-goal MEDIUM deferral route.
- A true repeat (same location, severity and title, after whitespace is normalised) is still merged into one finding, which is not fixable when either report says so. For a true repeat, an in-goal or unmarked finding takes precedence over `unnamed-attacker`, which takes precedence over `out`. Distinct findings retain their own goal.
- A different title at an open task’s line and severity follows its own route. An out-of-goal MEDIUM reopens a matching open task only when the titles also match. Otherwise it gets its own deferral.
- The build summary resolves each of two findings at one line through its own verified task.
- New LOW and out-of-goal MEDIUM deferrals distinguish normalized titles within their respective key prefixes. Merge recognizes each on replay. Summary resolves a matching `CLOSED` deferral and reports a matching `OPEN` out-of-goal deferral as deferred. Both readers accept historical location-only keys for the same category. Preserve stored rows.
- `.bkit/core/.bkit/workflows.md`, its `.bkit/workflows.md` mirror and `docs/testing.md` describe the new identity.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Two in-goal MEDIUM findings, one line, one severity, different titles | Two tasks. |
| Two in-goal MEDIUM findings, one line, same title and severity, one not fixable | One task; the route is `pause`, because that task is not fixable. |
| Two in-goal non-LOW findings, one line, same title, different severities | Two tasks. |
| Two titles that differ only in surrounding or repeated whitespace | One finding. Case remains significant. |
| A finding at a location an earlier Decision Pause accepted | Dropped, whatever its title, as now. |
| Round 2 finding at the line and severity of an open round-1 task, same title | The round-1 task runs again, as now. |
| Round 2 finding at the line and severity of an open round-1 task, different title | Keep the earlier task untouched. The new finding follows its own goal and severity. |
| Two LOW findings at one line, different titles | Two rows with distinct keys. |
| A LOW finding whose location-only row is already in `docs/deferrals.jsonl` | No new row, as now. |
| A `CLOSED` location-only row for a LOW finding | The finding is resolved, as now. |
| Two out-of-goal MEDIUM titles at one line | Each gets its own row unless its own earlier task is still open. Replaying the reports appends no rows. |
| Historical location-only out-of-goal row | It counts as known on replay. In the summary, OPEN means deferred and CLOSED means resolved. A LOW key at the same location does not match it. |
| More fresh findings than one merge may add | The `pause` route, unchanged. |

## Derived Test Matrix

The approved tests retain their existing colocated Unit classification. Challenge tests exercise the real temporary Git repository, report files, plan and deferral ledger through the command runner; this local filesystem boundary stays unmocked. Summary tests use ordinary synthetic report and status data through the existing summary interfaces. No external API, model, network or database boundary is added.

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

## Decisions & Compatibility

`findingKey` becomes an export taking `(location, severity, title)`. Titles are trimmed and each whitespace run is collapsed to one space; case is kept. Distinct severities remain distinct findings. A true repeat retains the first payload, ANDs `fixable` and keeps the strongest goal mark: in or absent, then `unnamed-attacker`, then out.

`lowDeferralKey` and `outOfGoalDeferralKey` take `(fid, location, title)`. Each appends a hyphen and the first eight hexadecimal characters of SHA-256 of the normalized title to its existing category/location prefix. A shared reader matches either the new key or the exact historical location-only key in the same category. Historical rows stay unchanged, including their category-wide location match.

Preserve severity-first routing: LOW becomes `low-severity`; HIGH and CRITICAL are built whatever their goal mark; MEDIUM marked out or `unnamed-attacker` becomes `out-of-goal`, while in or unmarked MEDIUM is built. A matching earlier open task is reopened before an out-of-goal deferral is considered. Accepted locations, deferral states and verified tasks retain their existing resolution precedence and source normalization checks.

Removes: the worse-severity choice in `mergeFindings`. Nothing else is deleted. No new command, flag or file is introduced by the implementation. No unresolved owner question is introduced.

## Out of Scope

- Keying a Decision Pause Accept on a finding's title, which needs a decision file format change (§ Open Questions & Assumptions).
- Rewriting existing `docs/deferrals.jsonl` rows.
- The second half of finding Q14 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012).

## Open Questions & Assumptions

None unresolved. The approved spec fixes title normalization, severity participation, historical category matching and location-only acceptance as described in Decisions & Compatibility.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § System context, Containers, Package boundaries, File placement; `.agents/docs.md` § Project Documents | Covered | Extend canonical engine files and regenerate catalog mirrors and compiled output. No topology change. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, Build & Output, Conventions | Covered | Use Node's existing SHA-256 API and Vitest; no dependency change. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Trust boundaries, Input validation, Untrusted Content & Prompt Injection | Covered | Reports remain data; preserve parsing, source checks and existing goal semantics. No new trust boundary. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Stack, Tiers this project has, Where tests live, Test data, Which tier does a behaviour need?, Test first, Tests lock; challenge test inventory row | Covered | Update the existing challenge row for the new identity. Retain real temporary filesystem/Git coverage and synthetic data. |
| Area ownership | `docs/areas.md` | Yes | `docs/areas.md` § Area breakdown, Workflow reviews, gates and checks | Covered | Challenge review and resolution stay in their existing engine components. |
| Data schema | `docs/data-schema.md` | No — no database or ledger row-shape change | Existing key construction in `challenge.ts` and resolution in `summary-findings.ts` | Covered for this scope | New key suffixes retain existing categories and stored rows; no schema migration. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Observability | `docs/observability.md` | No — no log, trace or telemetry shape change | Existing summary and challenge snapshot call sites | Not applicable | Summary resolution and snapshot identity change through the existing merge helper. |
| Deployments and setup | `docs/deployments.md`, `docs/setup.md` | No — no release, CI or setup change | None | Not applicable | None. |

Relevant decision rows consulted: `1157-distinct-medium-deferral-identity`, `challenge-findings-build-by-severity-then-goal`, `1177-out-of-goal-deferral-reason`, `1177-challenge-goal-mark`. The newer issue specification governs title identity where older rows describe location-only matching. Relevant knowledge includes `plan-derived-test-matrix-needs-a-task-column`. No ledger edit is planned.

## Reuse Inventory

Searches first listed matching files with `rg -l` in `.bkit/core/engine/commands/workflow/` and then used capped `rg -n -m` matches and bounded reads. The capability register was checked for challenge, summary-findings and their existing dependency. The symbol declarations and call sites were confirmed in source. Serena's project activation tool was unavailable for this worktree; text search stayed within the issue worktree. Existing Node `createHash` usage in `run-facts.ts` and `ledgers.ts` confirms the built-in API; no framework or package supplies bkit's finding-identity contract.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Finding identity, merge, earlier-task matching and category-specific deferral identity | `.bkit/core/engine/commands/workflow/challenge.ts` | `rg -l 'mergeFindings\|findingKey\|lowDeferralKey\|outOfGoalDeferralKey\|challengeResolution' .bkit/core/engine/commands/workflow -g '*.ts'`; bounded declaration and call-site reads; capability register challenge node; `rg -l 'createHash\|sha256'` and existing Node SHA-256 usage | `mergeFindings`, `findingKey`, `mergedTasks`, `challengeDeferrals`, `lowDeferralKey`, `outOfGoalDeferralKey` | EXTEND | Keep one finding key and one category-specific compatibility matcher shared by merge and summary. Node's built-in SHA-256 supplies the suffix. |
| Resolve each finding against its own task or category-specific deferral | `.bkit/core/engine/commands/workflow/summary-findings.ts` | Same symbol search, bounded `challengeResolution` read and capability register summary-findings dependency | `challengeResolution` already imports challenge helpers and owns resolution precedence | EXTEND | Add title to task identity and share the compatibility matcher without a parallel resolver. |
| Real temporary repository regressions for merge and ledger replay | `.bkit/core/engine/commands/workflow/challenge.test.ts` | Capped searches for worse-severity, reopen, LOW and goal tests; fixture and command-runner reads | Existing synthetic reports, real temporary Git repository and ledger assertions | EXTEND | Add the six approved challenge cases across the two tasks and preserve regression coverage in the existing harness. |
| Summary task and LOW deferral regressions | `.bkit/core/engine/commands/workflow/summary.test.ts` | Capped search and read of matching-round challenge resolution and deferral fixtures | Existing summary inputs, completed task fixtures and verification evidence | EXTEND | Add the two approved summary cases and adjust existing title fixtures for exact identity. |
| OPEN/CLOSED out-of-goal deferral compatibility regressions | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` | Capped search and bounded reads of current out-of-goal status cases and helper calls | Existing `challengeResolution` fixtures | EXTEND | Add the approved category-isolation case and retain literal historical keys. |
| Describe build summary identity | `.bkit/core/.bkit/workflows.md` | Bounded reads of Build challenge finding and History snapshot paragraphs | Canonical catalog already documents summary evidence and deduplication | EXTEND | Add normalized title to the existing identity description. |
| Installed workflow catalog parity | `.bkit/workflows.md` | Read the corresponding installed paragraphs; architecture and technology canonical-source guidance | Existing generated mirror | EXTEND | Regenerate through `bkit upgrade`; no direct mirror edit. |
| Test inventory identity | `docs/testing.md` | `rg -n -m 15 'challenge.test.ts\|summary-findings.test.ts\|summary.test.ts' docs/testing.md` | Existing challenge Unit inventory row | EXTEND | Describe title-aware deduplication and keeping distinct same-line findings. |
| Distributed challenge implementation | `dist/commands/workflow/challenge.js` | Located the existing output with `rg --files dist`, then read its header; technology § Build & Output | Existing compiled engine output | EXTEND | Regenerate from canonical TypeScript with `pnpm build`. |
| Distributed summary resolution | `dist/commands/workflow/summary-findings.js` | Located the existing output with `rg --files dist`, then read its imports and resolver entry | Existing compiled engine output | EXTEND | Regenerate from canonical TypeScript with `pnpm build`. |

## Architecture & Component Changes

- [MODIFY] `.bkit/core/engine/commands/workflow/challenge.ts`: identity and category-specific legacy compatibility stay with existing merge and deferral ownership.
- [MODIFY] `.bkit/core/engine/commands/workflow/summary-findings.ts`: reuse those identities in the current resolver.
- [MODIFY] the three existing test files listed in the matrix: retain their harnesses and synthetic data.
- [MODIFY] `.bkit/core/.bkit/workflows.md` and `docs/testing.md`: describe the approved identity.
- [MODIFY] `.bkit/workflows.md` and the two compiled JavaScript files: generated parity from their sources.

`steps.ts` already obtains `challengeFindings` from `mergeFindings`, so the snapshot inherits the corrected identity without a second deduplication implementation. No database, API, UI, migration, new file or dependency is needed. Supersession inventory: None. Ledger rows written by this plan: None.

## Agent Execution Runbook

One group contains two tasks and eight TEST FIRST tests. Configured caps are five tasks and 25 tests per group, and ten tests in three files per task. The first task has four tests in two files; the second has four tests in three files.

<!-- bkit:group 1 start -->

### TASK GROUP 1: One finding per location, severity and title

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Merge and match challenge findings on location, severity and title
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

- [x] **TASK 2:** Key LOW and out-of-goal MEDIUM deferrals by title, and keep reading both historical location-only key forms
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

<!-- bkit:group 1 end -->
