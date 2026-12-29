## Session Prompt — this run's, newer than everything below

Read .agents/rules.md and tmp/manage-1094/worker-rules.md v9. Run bkit-build #1157 publish=false, Challenge merge drops a finding that shares a line with another (https://github.com/cbartens/bkit/issues/1157). Use the approved two-task change spec on the tracker. Start from local dev in the main project. The last verified dev was 54bf4927a and additional manager plan landings may have advanced it. Use the workflow's dedicated issue worktree. The manager verified Ready→In progress and zero blockers. Preserve distinct findings through merge, task matching and summary, and preserve category-specific legacy and new LOW and out-of-goal MEDIUM deferrals per the recorded decision. Preserve location-only Decision Pause Accept and existing goal semantics. Removes the worse-severity selection that loses distinct same-line findings. Use ordinary synthetic report data for tests. Test lock two slots, load below 10, SLOP_BASE_REF=dev when applicable. Respect the worker rules and approval limits, pause before Failure Path, CI workflow writes or nonshrinking challenge. Collect actual gate evidence. Hold at Step 16 local close --ending=held --publish=false. No push or PR. Report candidate SHA, review links, unresolved issues or questions to local manager chat 01a25824-4267-7262-a3a8-25729310f0ba. The owner explicitly authorizes worker to manager coordination.

## Issue description — oldest

From finding Q14 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012), first half. Filed on the owner's go, 2026-12-04.

### Narrative

`bkit challenge merge` joins the two challenge reviewers' reports into one list. It treats two findings at the same `path:line` as the same finding: it keeps the worse severity and drops the other (`mergeFindings`, `.bkit/core/engine/commands/workflow/challenge.ts:257`, `byLocation` keyed on `f.location` alone). Checked on `dev` at `4cae869e3`.

So when the bug reviewer and the security reviewer each report a different problem on the same line, one of them disappears. The audit cites a security finding lost exactly this way at `.bkit/friction.jsonl:98`; that line cannot be checked, because `.bkit/friction.jsonl` has 21 lines on `dev` (and at `3d18bf5bd`, where the bug was first checked).

Steps to reproduce:

1. Write two challenge reports with one finding each at the same `path:line` and different titles, for example one bug and one security issue.
2. Run `bkit challenge merge` on them.
3. Only one task is written to the plan.

The task match, summary and deferral keys also need the new identity:

- `findingKey` (`challenge.ts:613`) matches a finding to an earlier merged task by location and severity (`mergedTasks`, `challenge.ts:617`, used at `challenge.ts:856 and :861`). A second, different finding at the line of an open earlier task reopens that task instead of getting its own.
- `challengeResolution` (`.bkit/core/engine/commands/workflow/summary-findings.ts:138-147`) resolves a finding through the one plan task with its location, severity and round. With two findings at one line and one severity, each matches two tasks, so neither is resolved.
- `lowDeferralKey` and `outOfGoalDeferralKey` (`challenge.ts:567` and `:571`) each key a deferral by FID and location. Two LOW findings at one line share a key, as do two out-of-goal MEDIUM findings there. `challengeDeferrals` writes the keys, merge uses them for replay, and `challengeResolution` uses them with source and status.

The build summary (`.bkit/core/.bkit/workflows.md:540` and `:544`) and the `challenge.test.ts` row of `docs/testing.md` (line 981) describe the location-only identity.

### Success Criteria

- Two findings at one `path:line` with different titles both survive. Each goes through its own existing task, LOW deferral or out-of-goal MEDIUM deferral route.
- A true repeat (same location, severity and title, after whitespace is normalised) is still merged into one finding, which is not fixable when either report says so. For a true repeat, an in-goal or unmarked finding takes precedence over `unnamed-attacker`, which takes precedence over `out`. Distinct findings retain their own goal.
- A different title at an open task’s line and severity follows its own route. An out-of-goal MEDIUM reopens a matching open task only when the titles also match. Otherwise it gets its own deferral.
- The build summary resolves each of two findings at one line through its own verified task.
- New LOW and out-of-goal MEDIUM deferrals distinguish normalized titles within their respective key prefixes. Merge recognizes each on replay. Summary resolves a matching `CLOSED` deferral and reports a matching `OPEN` out-of-goal deferral as deferred. Both readers accept historical location-only keys for the same category. Preserve stored rows.
- `.bkit/core/.bkit/workflows.md`, its `.bkit/workflows.md` mirror and `docs/testing.md` describe the new identity.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Two in-goal MEDIUM findings, one line, one severity, different titles | Two tasks. |
| Two in-goal MEDIUM findings, one line, same title and severity, one not fixable | One task; the route is `pause`, because that task is not fixable. |
| Two in-goal non-LOW findings, one line, same title, different severities | Two tasks (see § Open Questions & Assumptions). |
| Two titles that differ only in surrounding or repeated whitespace | One finding. |
| A finding at a location an earlier Decision Pause accepted | Dropped, whatever its title, as now. |
| Round 2 finding at the line and severity of an open round-1 task, same title | The round-1 task runs again, as now. |
| Round 2 finding at the line and severity of an open round-1 task, different title | Keep the earlier task untouched. The new finding follows its own goal and severity. |
| Two LOW findings at one line, different titles | Two rows with distinct keys. |
| A LOW finding whose location-only row is already in `docs/deferrals.jsonl` | No new row, as now. |
| A `CLOSED` location-only row for a LOW finding | The finding is resolved, as now. |
| Two out-of-goal MEDIUM titles at one line | Each gets its own row unless its own earlier task is still open. Replaying the reports appends no rows. |
| Historical location-only out-of-goal row | It counts as known on replay. In the summary, OPEN means deferred and CLOSED means resolved. A LOW key at the same location does not match it. |
| More fresh findings than one merge may add | The `pause` route, unchanged. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| keeps two findings at one line with different titles | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` |
| a second finding at the line of an open earlier task gets its own task | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` |
| resolves two challenge findings at one line through their own verified tasks | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| keeps each goal for different MEDIUM titles at one line | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` |
| two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` |
| a closed LOW deferral resolves its finding under the title key or a location-only key | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` |
| matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key | Unit | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: One finding per location, severity and title

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Merge and match challenge findings on location, severity and title
  - **UPDATE:** `findingKey` in `.bkit/core/engine/commands/workflow/challenge.ts`: takes `(location, severity, title)`, with the title trimmed and each whitespace run collapsed to one space; exported, and its doc comment says the key is location, severity and title
  - **UPDATE:** `mergeFindings` in `.bkit/core/engine/commands/workflow/challenge.ts`: use `findingKey(f.location, f.severity, f.title)`. A repeat keeps the first payload, combines `fixable` with AND, and retains the strongest existing goal mark. Update the header and doc comment. Keep the location-only accepted drop.
  - **UPDATE:** `mergedTasks` in `.bkit/core/engine/commands/workflow/challenge.ts`: key each earlier task with its title (`t.title`). Use that identity for both the in-goal and out-of-goal lookups in the merge. Preserve the reopen-before-deferral behavior for a matching earlier open task.
  - **UPDATE:** `challengeResolution` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: a task matches only when `findingKey` of its location, severity and title (`t.title`) equals the finding's
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: the test `keeps the worse severity` becomes `merges a repeat of one finding into one task that is not fixable when either report says so`: the same location, severity and title in both reports, one of them not fixable, gives `appended` 1 and route `pause`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Build challenge finding row (line 540) adds title to the match, and `challengeFindings` entries (line 544) are deduplicated by location, severity and title; then run `bkit upgrade` so `.bkit/workflows.md` matches
  - **UPDATE:** `docs/testing.md`: the `commands/workflow/challenge.test.ts` row (line 981) says a repeat is deduped by `path:line`, severity and title, and two findings at one line are kept
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/summary.test.ts` passes, and `bkit check` reports no mirror drift for `.bkit/workflows.md`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `keeps two findings at one line with different titles` fails on `appended` 1 instead of 2. Two reports, one MEDIUM finding each at `src/a.ts:10` with different titles, give two tasks, and the plan holds both titles.
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a second finding at the line of an open earlier task gets its own task` fails on `appended` 0 with the round-1 task in `reopened`. Round 1 appends a HIGH task at `src/a.ts:10`; round 2 reports a HIGH finding at that line with a different title, and expects `appended` 1 and `reopened` empty.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `resolves two challenge findings at one line through their own verified tasks` fails on both findings staying concerns, because each matches two tasks. A challenge row whose `challengeFindings` holds two MEDIUM findings at `a.ts:10` with different titles, and two completed tasks at that location and round with those titles, both covered by a later passing verification, gives verdict `PASS`.
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `keeps each goal for different MEDIUM titles at one line` fails when an in-goal finding and a differently titled out-of-goal finding at the same location collapse into one. Assert one task and one deferral in both reviewer orders. Keep the existing true-repeat goal precedence and same-title task-reopen tests.
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Key LOW and out-of-goal MEDIUM deferrals by title, and keep reading both historical location-only key forms
  - **UPDATE:** `lowDeferralKey` in `.bkit/core/engine/commands/workflow/challenge.ts`: take `(fid, location, title)` and append a hyphen and the first eight hex characters of SHA-256 of the normalized title to the existing category/location key.
  - **UPDATE:** `outOfGoalDeferralKey` in `.bkit/core/engine/commands/workflow/challenge.ts`: apply the same title suffix within the existing `challenge-out-of-goal-` prefix.
  - **UPDATE:** `challengeDeferrals` in `.bkit/core/engine/commands/workflow/challenge.ts`: pass `f.title` when building the appropriate deferral key. Preserve the `low-severity` and `out-of-goal` reasons and existing evidence fields.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: share one matcher between merge and summary for each category’s title-qualified key and its exact historical location-only key.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.ts`: for each deferred finding, check its title-qualified and historical category keys against the known ledger keys before appending a new row. Replaying either kind writes no duplicate.
  - **UPDATE:** `challengeResolution` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: use the same category-specific key match for CLOSED deferrals of either category and OPEN out-of-goal deferrals. Keep the existing normalized source check and the precedence of accepted locations, deferral states and verified tasks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: update assertions for newly written out-of-goal row keys. Keep exact location-only fixtures to exercise the legacy reader.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary-findings.test.ts`: pass a title when constructing new keys. Build historical fixtures with their literal location-only keys.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary-findings.test.ts` passes, including `LOW finding becomes a deferral row` and `resolves challenge findings only through their matching round's verified tasks`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written` fails on the two rows sharing one key. One report with two LOW findings at `src/c.ts:1` and different titles writes two rows with distinct keys; a second merge whose `docs/deferrals.jsonl` already holds the location-only key for `src/d.ts:2` writes no row for a LOW finding there.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a closed LOW deferral resolves its finding under the title key or a location-only key` fails on the title-key row leaving the finding a concern. A `CLOSED` row keyed with `lowDeferralKey(fid, "c.ts:30", title)` resolves the LOW finding at `c.ts:30`, and so does a `CLOSED` row with the location-only key.
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys` fails when two differently titled out-of-goal MEDIUM findings at one line collapse into one row. Assert both title-qualified keys, zero rows added on replay, and zero rows added for an existing location-only out-of-goal key. An old LOW key alone must not suppress either MEDIUM.
    - `.bkit/core/engine/commands/workflow/summary-findings.test.ts` `matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key` fails when the summary cannot distinguish one OPEN title from a CLOSED sibling at the same line. Assert each status also matches a historical out-of-goal key, and a LOW key at that line matches neither MEDIUM finding.
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Default chosen by the agent, owner may override: the merge key is location, severity and title.** Evidence: `findingKey` (`challenge.ts:613`) already matches earlier tasks on location and severity, so adding the title to that one key gives the merge, the earlier-task match and the summary match one identity. Trade-off: with severity in the key, two reports of the same problem at one line with different severities now give two independently routed findings, where today the worse severity wins and one task is written. Keying on location and title alone would keep the worse-severity rule, but `findingKey` would then disagree with the earlier-task match, which uses severity.
- Owner decision, 9 December 2026: apply title-qualified keys to LOW and out-of-goal MEDIUM deferrals. Keep reading earlier location-only keys under their original category in merge and summary. Each historical key still matches findings of that category at its location. Preserve goal-mark precedence and the location-only Decision Pause Accept behavior.
- **The accepted drop stays on location only** (`mergeFindings`, line 278, and the accept check in `summary-findings.ts:150-157`). Evidence: `acceptedLocations` (`challenge.ts:289`) reads only `path:line` text from `Decision: Accept` items, and the build decision file (`.bkit/core/workflows/bkit-build.md:197`) has no field for a finding's title. Keying the accept on title would change that workflow handoff format, which is `/bkit-plan` work. An Accept therefore drops every finding at its location.
- Assumption: a title is compared after trimming and collapsing whitespace, and case is kept.

### Breaking Changes & Naming

`findingKey` becomes an export and takes `(location, severity, title)`. `lowDeferralKey` and `outOfGoalDeferralKey` take `(fid, location, title)`. New keys append `-{8 hex}` to the existing category/location key. Previously stored location-only keys remain readable. Different severities at one line produce separate findings, each routed by its own severity and goal.

Removes: the worse-severity choice in `mergeFindings`. Nothing else is deleted.

No new command, flag or file.

### Out of Scope

- Keying a Decision Pause Accept on a finding's title, which needs a decision file format change (§ Open Questions & Assumptions).
- Rewriting existing `docs/deferrals.jsonl` rows.
- The second half of finding Q14 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012).

### References

- #1012 — Project goals audit, https://github.com/cbartens/bkit/issues/1012 (finding Q14)
- `.bkit/core/engine/commands/workflow/challenge.ts` (`mergeFindings`, `findingKey`, `mergedTasks`, `lowDeferralKey`, `outOfGoalDeferralKey`, `challengeDeferrals`, `acceptedLocations`)
- `.bkit/core/engine/commands/workflow/summary-findings.ts` (`challengeResolution`)
- `.bkit/core/engine/commands/workflow/steps.ts:1685` (the `challengeFindings` snapshot, built with `mergeFindings`)
- `.bkit/core/.bkit/workflows.md:540` and `:544`
- `docs/testing.md` `commands/workflow/challenge.test.ts` row
- Affected area: Build Step 11, challenge reviews.

## Issue comment — posted 2026-12-04T11:47:35.000Z

Rewrote this issue into the change shape so `/bkit-build` can run it. Paths and line numbers were checked against `dev` at `976b8071b`.

What changed:

- The bug evidence and the steps to reproduce stay under Narrative. Narrative also lists the three other places that identify a finding by location only: `findingKey` / `mergedTasks`, `challengeResolution` and `lowDeferralKey`.
- One task group, 2 tasks. Task 1 makes the merge and the summary match a finding on location, severity and title. Task 2 adds the title to new LOW deferral keys and keeps reading the old location-only keys.
- Each task names the tests that fail before the change and what each one fails on.

Defaults I picked. I chose these as the agent; the owner may override any of them:

- The merge key is location, severity and title. The cost: two reports of the same problem on one line with different severities now give two tasks. Today the worse severity wins and only one task is written.
- `lowDeferralKey` changes too. None of the 319 existing `challenge-low-` rows in `docs/deferrals.jsonl` is rewritten. An old location-only key still matches every LOW finding at its location, as it does today.
- A Decision Pause Accept still drops every finding at its location. The decision file has no field for a finding's title, so keying the Accept on the title would need a format change. That is `/bkit-plan` work.

One reference could not be checked: `.bkit/friction.jsonl:98`. The file has only 21 lines.

## Issue comment — posted 2026-12-09T00:32:31.000Z

9 December owner decision. The owner chose to extend distinct finding identities to out-of-goal Medium deferrals. Two distinct Medium findings on one line must retain separate records. Existing location-only records must remain readable.

## Issue comment — posted 2026-12-09T00:39:57.000Z

9 December planning check. The revised spec covers distinct Medium deferrals, backward reading, and goal precedence. Its one group, two tasks and eight proposed tests passed the plan-form structural and reference check.
