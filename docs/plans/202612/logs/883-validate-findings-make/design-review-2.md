Verdict: CONCERNS

<!-- verdict:end -->

# Design Review

Lens: Operability — failure modes, observability, on-call ergonomics.

## Failure-Mode Enumeration

bkit has no server, so "on-call" here means three readers in turn: the orchestrator agent that runs the workflow, the `/bkit-manage` manager session, and the owner. Detection means a `[bkit-<noun>]` stderr line, an exit code, a `status.jsonl` row or a printed JSON count (`docs/observability.md` § Signals, § Log Format). Facts below were read from `challenge.ts`, `steps.ts`, `status.ts` and `bkit-build.md` Step 11 in this worktree.

<!-- prettier-ignore -->
| # | Component or flow | What fails | How it is detected, as designed | Blast radius |
| --- | --- | --- | --- | --- |
| FM1 | Shared module `review-findings.ts` (parser, merge, id assignment) | A parse bug, or a reading stricter than the reviewers write, breaks all three review steps at once. | Build: exit 22 from `challenge merge`. Plan and design: exit 5 or 6 from `steps finish`, one re-ask, then Failure Path (`bkit-build.md` Contract § Finish). | Every run of `/bkit-build`, `/bkit-plan` and `/bkit-design` on the new version, in every consumer. Rollback is the package pin; no per-workflow pin exists (`docs/deployments.md` § Consumer rollback path). The old `snapshotFindings` reader checks only `severity`, `location`, `title`, `goal`, so extra snapshot keys do not break a rolled-back run. |
| FM2 | Reviewer output: confidence line | Missing line: read as `likely`, so no check ever runs. Out-of-set value, or a `Prior` id the run does not hold: the report is refused. | Missing: `unmarkedConfidence` in the merge JSON only. Refused: exit 22, or exit 5 or 6, then one re-ask, then Failure Path. | Missing: one run silently loses validation (falls back to today's behaviour). Refused: one run stops over a cosmetic field. |
| FM3 | `validate` route and `bkit review check` | The orchestrator cannot settle; there are many findings; a check row is refused; the response is lost after the row is written; ids move after a reviewer re-run. | A second `validate` from the merge; a refused verb exit; nothing detects a moved id. | One run. A moved id can drop a real High or Critical finding from the plan with no signal (see CRITICAL 1). |
| FM4 | The orchestrator's reproduction run | The tests lock is held (exit 81), the command hangs, it writes into the worktree, or it writes a formal `test-run` row. | `bkit tests run` exit codes; the check row's `evidence.run`. | One run. A stray `test-run` row can compete with Step 12's gate row (`docs/observability.md` § Correlation). |
| FM5 | Stale-evidence check and round-2 scope | The commit named in `sha` no longer resolves (rebase, amend, branch sync); `context diff --base` exits with `EXIT_BASE`. | `EXIT_BASE` ("--base does not name a commit") ends the step with exit 2 (`bkit-build.md:1087`). Nothing says what the stale check does when `git diff` fails. | One run, at round 2, a Failure Path stop. |
| FM6 | Verdict floor (success criterion 5) | A step row records PASS although a check never ran. | Nothing: the row is written before the merge. See CRITICAL 2. | One run's record, and what the summary and ship read from it. |
| FM7 | Late owner item for an unsettled High or Critical finding | Headless run (open question 1); resume while the item is open; several findings produce several stops. | Decision Pause machinery and `owner-pause` rows; resume through `status resume` and the `Open decision` steps. | One run waits; under `/bkit-manage` the manager relays and repeats the alert. |
| FM8 | Update steps skip `rejected` findings | A wrong rejection leaves a real defect unbuilt. | The build summary lists rejected findings with their reasons (after the fact). Plan and design: the updated document records the reason. | One run, one defect, found only if the owner reads the summary. |
| FM9 | Merge identity (`findingKey`) | The same problem rated at two severities by two reviewers. | None. | One run: duplicate checks, duplicate tasks, possibly contradictory dispositions. |
| FM10 | Committed run record | A check row's `reason` or `evidence.run` carries a command with a secret, or exploit detail on code already released. | None. D18 covers the report's evidence line only. | The public repository, permanently (rows land in `docs/plans/**/status.jsonl`). |

## Observability Coverage

The project's convention is a `[bkit-<noun>]` stderr line per event, counts in the printed JSON, and facts in `status.jsonl` (`docs/observability.md` § Log Format; decision `958-engine-facts-go-to-status-jsonl-md-is-prose-only`). The design meets it for the happy path: every finding, check and owner answer is a row, ids and rounds correlate rows to reports, and a resume rebuilds the state from rows. The gaps are in the failure paths.

<!-- prettier-ignore -->
| # | Log at the point of failure | Counter or metric | Correlation | Verdict |
| --- | --- | --- | --- | --- |
| FM1 | Existing exit and `reask` text. The new verbs' stderr lines are not specified. | None for "parse refused". | Report path in the refusal. | Partial. The design names no `[bkit-review]` events (see OPTIONAL 3). |
| FM2 | None for a missing line. | `unmarkedConfidence` is printed, not recorded in a row, the summary or friction. | None. | Gap (OPTIONAL 1). A prompt regression that drops the line turns validation off with no signal. |
| FM3 | Not specified for a refused check, an ignored row or a moved id. | The check rows themselves. | Row key is `{id, step, round}` only. | Gap, CRITICAL 1. |
| FM4 | `evidence.run` records the command. No field says whether it ran, timed out or was refused by the lock. | None. | None. | Partial (OPTIONAL 6). |
| FM5 | None. | `widened` count printed. | `sha` on the row. | Gap (OPTIONAL 5). |
| FM6 | None. | None. | None. | Gap, CRITICAL 2. |
| FM7 | `owner-pause` row and its friction row, existing. | Pause counts in stats, existing. | Finding id named in the item. | Covered, except resume (OPTIONAL 8). |
| FM8 | Reason in the summary. | Rejected count printed. | Id in the summary. | Covered. The row does not say whether the rejection rests on a run or on a reading (OPTIONAL 7). |
| FM9 | None. | Duplicates are not counted. | Two ids. | Gap (OPTIONAL 9). |
| FM10 | None. | None. | None. | Gap (OPTIONAL 7). |

A status shown by `bkit review open` can come from a check row, a red planned test or an owner answer. The design does not say that the output names which one, so on-call cannot tell why a finding reads `confirmed` (OPTIONAL 7).

## On-Call Ergonomics

<!-- prettier-ignore -->
| Anticipated stop or alert | Is the runbook in the payload? | Recovery | Tuning and noise |
| --- | --- | --- | --- |
| Late owner item: High or Critical finding still unsettled after round 2 | Yes. The item carries the finding id, every check and its result, and what is unknown; answers are `Accept`, `Fix now`, `Stop`. | Human judgement. `Accept` writes the `accepted` status, so a resume does not re-ask. | Paused only after round 2 and only for `possible` findings, which bounds it. The design says "Every High or Critical finding ... is now a pause" without saying one item per finding or one list per round. Under `/bkit-manage` the manager relays each open pause to the owner, so one pause with a list is better than several. The rate is unmeasured (Q5). |
| Pause before a check that could cause the suspected harm | Partly. The command and the reason must be in the item. | Human judgement; the owner answers once. | Rare by design. The orchestrator alone decides what counts as harmful (D16), and the row does not record that it considered it. |
| `validate` route from `challenge merge` | The printed ids tell the orchestrator what to check. | Automatic and repeatable: record a check per finding, run the merge again. | No bound if the orchestrator never records (OPTIONAL 10), and no bound on the number of checks (CRITICAL 3). |
| Report refused: out-of-set confidence, unknown `Prior` | Yes. The `reask` text names the problem. | Automatic once, then Failure Path to `/bkit-debug`. | Strict for a cosmetic field, and the stop is a defect under `Runs finish unattended` (OPTIONAL 2). |
| `bkit review check` refused (duplicate, unknown id, rejection without evidence) | Depends on the message text, which is not specified. | The generic two-correction route. An identical retry after a lost response would read as a second check and be refused (OPTIONAL 4). | Not applicable. |
| Build summary: rejected and unsettled lists | Yes: id, title, reason or results. | Owner reads and may reopen. | Informational. Ids exist only in rows and printed output, never in the reviewers' report files, so every place that shows an id must show its title and location beside it. |

## Operational Dependencies

- **New command noun `review`** with `open` and `check`: new `[bkit-review]` stderr prefix. `docs/observability.md` § Log Format lists every prefix and says a new prefix comes with a new noun, so that list and `.bkit/core/.bkit/cli.md` change in the same commit.
- **New status row type** (proposed `finding-check`, name pending #1193). It must be an engine-written type that `bkit status row --type` refuses (`ENGINE_ROW_TYPES` in `status.ts`), so an agent cannot forge a rejection.
- **New owner-facing stops and lists:** the late owner item after round 2; the pause before a harmful check; the build summary lists of rejected and unsettled findings; the plan Gate 1 list; the design `Risks & Open Questions` list.
- **New orchestrator duty in three workflows:** record a check per `possible` High or Critical finding (`bkit-build.md` Step 11, `bkit-plan.md` Step 5, `bkit-design.md` review steps).
- **No new dashboard, CI job, alert rule or hosted service.** `docs/observability.md` § Scope says bkit runs none.
- **Rollback note to write:** the package pin rolls back all three workflows together; old versions ignore the new row type and the extra snapshot keys.

## Verdict Reasoning

CONCERNS. The design is operable in its main shape. Every state change is a status row, the merge can run again without side effects, the owner item has a complete payload and options, and a resume rebuilds from rows. The two open questions have lettered options, a recommendation and a default. Three gaps need a decision before the design proceeds, and each is a sentence or two of design, not a redesign:

- Check rows bind to a positional id, which a reviewer re-run on the existing exit 23 path renumbers (CRITICAL 1).
- The floored verdict has no place to be recorded, because the step row is written before the merge (CRITICAL 2).
- Nothing bounds the number of checks per round, in an orchestrator already over its token cap in 35 of 78 recorded runs (CRITICAL 3).

None makes the design unoperable in the current stack, so the verdict is not FAIL.

## CRITICAL

1. **Check rows bind to an id that a reviewer re-run renumbers, so a check can attach to the wrong finding.**
   - **Evidence:** the design defines `id` as `{S}{round}-{n}` with `n` the position after the merge, and the check row as `{id, step, round, result, reason, evidence, sha}` with no finding key. `bkit-build.md:1109` sends exit 22 or 23 of `challenge merge` back through sub-steps 3 to 5 once: the reviewers write new reports and `steps finish --attempt=next` runs again. In the new flow exit 23 comes from the second merge, after the checks were recorded. The new reports number findings from scratch, so row `C1-3` now names a different finding.
   - **Failure:** either a `rejected` row for the old `C1-3` silently removes a real High or Critical finding from the plan, or the orchestrator's check on the new `C1-3` is refused as "a second check for this round". Nothing logs either case. The same applies to `Prior` ids and to an `Accept` item that names an id.
   - **Required change:**
     - Store the finding `key` and the `steps finish` attempt on the check row.
     - Have the merge and `bkit review open` accept a row only when both the id and the key match.
     - Print one `[bkit-review]` line per ignored row, with the id and the reason.
     - A new finding with the same key as an earlier checked one keeps that check. A finding whose key changed starts again at `needs-validation`.
2. **The "never PASS without a check" rule has no row to be recorded in.**
   - **Evidence:** `bkit-build.md` Step 11 runs `steps finish` (sub-step 4) before `challenge merge` (sub-step 5), and `steps.ts` writes the `step-done` row with the reviewers' worst-of verdict at that point. `status.jsonl` is append-only, and the design says the floor is "applied by `challenge merge` and `steps finish`" without naming a row, a field or a reader. For plan and design review, `steps finish` is the last write before any check.
   - **Failure:** the recorded step verdict stays what the reviewers wrote. A reader of `status.jsonl`, `run-facts.ts` (`lastOf("build-challenge")`) or ship sees PASS while a `needs-validation` finding has no check. Success criterion 5 is then unmet by construction, and nothing flags it.
   - **Required change:** name where the floored result lives (a verdict row the merge appends after the last check, or a value the summary derives from the rows) and which readers use it. State that readers must not use the reviewers' header verdict for the floor decision.
3. **Nothing bounds how many findings the orchestrator checks in one round.**
   - **Evidence:** `needs-validation` is every `possible` High or Critical finding, and the reviewer sets `possible`. The issue's own counts show rounds adding dozens of findings (399 added tasks in 76 plans; one build added 42). `challenge merge` caps new tasks per merge at `maxChallengeTasks` (4 x `maxPerGroup`, `challenge.ts:55`), but no cap exists on checks. The design's mitigations (one check per finding, read-only commands, rows instead of context) lower the cost per check, not the count. Its own Risks section reports the orchestrator over the 160,000-token cap in 35 of 78 recorded runs.
   - **Failure:** a reviewer that marks many findings `possible` turns one merge into dozens of orchestrator turns, and a run that was fine now exhausts its context mid-check. Detection is the compaction itself.
   - **Required change:** set a per-round limit (reuse `maxChallengeTasks` or a smaller number), check in order of severity, then confidence, and have the engine mark the rest `unsettled` with the reason `check budget` and print the count. Those findings are still built (D10), still listed after round 2, and visible to the owner.

## OPTIONAL

1. **Validation can switch off with no signal.** A reviewer that omits `**Confidence:**` (for example after a word-neutral prompt cut) makes every finding read `likely`, so no check ever runs, and the trade-offs section calls `unmarkedConfidence` "the only signal". It is printed, never recorded. When a report holds findings and all are unmarked, print a `[bkit-challenge]` or `[bkit-review]` warning, write a best-effort friction row, and show the count in the build summary and in the plan and design step output.
2. **Cosmetic slips end the run.** An out-of-set confidence (`High`, `PROVEN`) or an unknown `Prior` (`C1-03`) refuses the report; one re-ask later it goes to Failure Path. Normalise case and whitespace; read an unknown `Prior` as unmatched and print it in a count such as `unknownPrior`. Keep refusal for a value that is still out of set after normalising, and for a missing Severity.
3. **Log events and exit codes of the new verbs are unspecified.** List the `[bkit-review]` events (check recorded, check refused and why, row ignored, stale evidence reset, text-match fallback) and the exit codes in `bkit review check` and `bkit review open` `exitCodes`, as `challenge merge` does. Add the new counts to the stderr summary line of `challenge merge` (`challenge.ts:985`), so a log reader sees `needsValidation` and `rejected` without the JSON. Add `[bkit-review]` to `docs/observability.md` § Log Format in the same change.
4. **An identical retry should replay.** `bkit status row` appends with no duplicate check (`status.ts`), so the one-check-per-round rule lives in the new verb. A call repeated after a lost response should succeed as a replay (same id, key, result, evidence), not be refused as a second check. This matches the `receipt` and `replayed` convention in `docs/observability.md` § Bookkeeping effects and receipts. A different result for an already-checked finding stays refused.
5. **Define what a failed stale check or a failed round-2 diff does.** If `git diff --name-only {sha}..HEAD` fails or the sha is gone, treat every finding as stale and print one `[bkit-review]` line. If the commit of round 1's `build-challenge` row does not resolve, fall back to the whole-run diff (today's behaviour) instead of the `|| exit 2` Failure Path at `bkit-build.md:1087`. Wider coverage is the safe direction.
6. **Keep reproduction runs out of the gate record.** `bkit tests run` takes the tests lock and, with `--file`, writes a formal `test-run` row. State that a reproduction run passes no `--file`, uses its own `--log`, and does not leave files in the worktree; that a held lock (exit 81), a timeout or a refused command records `unsettled` with the cause rather than a retry loop; and that each check has a time limit.
7. **Say why a status holds, and keep committed text clean.**
   - `bkit review open` should print the basis of each status: the check row, the red planned test, or the owner answer.
   - Add `basis: ran | read` to the check row, and list a `rejected` finding whose basis is `read` apart in the summary. A reading is allowed to reject (Q9), but the owner should see which rejections no run backs.
   - Scrub and cap `reason` and `evidence.run` with the existing `scrubSecrets` (from #958) before writing, as D18 does for the report line. The rows land in a public repository.
8. **The late owner item.** Say it is one pause that lists every unsettled finding of the round, not one pause per finding. Name its `From:` value and confirm the `Open decision` resume path restores it without re-running checks, Step 12 or the merge's `validate` route. The existing `From: challenge` restore re-runs the merge (`bkit-build.md` Resume, Open decision step 3).
9. **`findingKey` includes severity, so D19 cannot happen.** The same problem at the same location and title rated `HIGH` by one reviewer and `CRITICAL` by the other becomes two findings with two ids (`challenge.ts:639`, `mergeFindings`), so "keeps the worse severity" never fires. The result is two checks, two tasks and possibly opposite dispositions. Either drop severity from the merge key and keep the worse one, or print a `matchedBySeverity` count and merge the pair for checking.
10. **Bound the `validate` loop in the workflow text.** The merge can answer `validate` forever if the orchestrator never records a check. Add: a second `validate` in one round goes to the Failure Path, and the orchestrator may always record `unsettled`.
11. **Rollback sentence.** Add to the design (and `docs/deployments.md` § Consumer rollback path when built) that pinning the previous package rolls back all three review steps together and that old versions ignore the new row type and the extra snapshot keys.

## OUT OF SCOPE

- **Measuring check quality.** How often a `rejected` finding later proves real, or a `confirmed` one proves false, is the evaluation work the owner dropped from this design (Q5); it stays on #43.
- **Review health in `bkit stats`.** A counter for validation, rejection and unsettled rates would suit `.bkit/stats.jsonl`. It is a separate addition, and it needs the measurement design above.
- **Operability of the audit, build verify and ship deferred sweep reports.** They keep their formats (Q8).
- **The orchestrator's overall context budget.** The 160,000-token overrun is measured on #1196; this review asks only that the design not add an unbounded cost (CRITICAL 3).
- **Checking that the update steps applied each finding.** That is #1156.
