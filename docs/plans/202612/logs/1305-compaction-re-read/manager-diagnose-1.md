Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: the FAIL traces to one deterministic branch of the summary fold (`.bkit/core/engine/commands/workflow/summary.ts:716-746`, then `:785-791`), read from the run's own status rows; no live boundary needs probing.

## CI Run

NOT CHECKED: no CI is involved. The design run is local, its diff against `dev` is docs-only (19 files under `docs/plans/`, `docs/deferrals.jsonl`, `.bkit/friction.jsonl`), and the summary commit `c904a3506` carries `[skip ci]`.

## Prior Attempts Reviewed

None. No `Repeat tests` were supplied and this is the first diagnosis of this stop (`Prior attempts: none`).

## Prior Knowledge

- `397-owner-accepts-reviewed-v3-design-over-spike-fail`: the same stop on #397 (design run 1 halted at Step 10 because the spike disproved v1 claims that v2/v3 had already fixed); the owner chose "no re run fix manually what needs fixing", v3 was promoted with `bkit workflows promote`, and the run's rows were left unchanged; the rejected alternative was "Re-run /bkit-design #397 as run 2 so the spike tests a draft that already carries the two fixes" — applied as the strong pointer (Decision order step 2) against re-entering the spike, and as proof that accepting a design over a FAIL gate is the owner's call (step 1).
- `1156-update-results-log-artifact-engine-sets-verdict`: the update agents are to list each finding id as applied or skipped and the engine derives the apply-review verdict — applied as the reason nobody can tell which `OPTIONAL` item made this apply-review `CONCERNS`; #1156 is OPEN and `git grep findingResults` finds no engine code.
- `1156-skipped-critical-finding-fails-apply-review`: "CONCERNS still clears the review row in the summary and routes the run on" — applied as evidence that an apply-review `CONCERNS` is meant to be a passing outcome for review rows, which the spike branch does not honour.
- `docs/knowledge.jsonl`: `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` returned 160 rows, `nextCursor: null`, `coverage.status: clean`; none matches the spike, the summary fold or apply-review.
- Reverted commits: `git log --all` on `summary.ts` lists 49 commits, 0 reverts (search verified on a known hit, `73e6b09b3 Revert "chore(ci): ..."`).
- Web research: not run. Step 10 applies only to external causes; this failure is in bkit's own engine and workflow text.

## Related Issues

- #397 — bkit-cloud concurrency: global ship lock, FID arbitration (open) — https://github.com/cbartens/bkit/issues/397
- #1156 — Update step: engine judges whether each review finding was applied (open) — https://github.com/cbartens/bkit/issues/1156
- #1305 — After compaction, re-read rules, workflow and input on all hosts (open) — https://github.com/cbartens/bkit/issues/1305

## Failures

One failure: Step 10 sub-step 5 routed to the Failure Path because `bkit workflows summary` printed `Verdict: FAIL`, `Failures: 1`. The status ledger carries `"step":"design-summary",...,"verdict":"FAIL","attempt":1,"failures":1`.

Of the five reasons printed, only the first is a failure. The other four are concerns (`summary.ts:884-885`: `fails.length > 0 ? "FAIL" : concerns.length > 0 ? "CONCERNS" : "PASS"`):

- `design-spike FAIL`: the only entry in `fails`.
- `design-apply-review CONCERNS`, `design-organise CONCERNS`: step-row concerns.
- `7 grill answer(s) assumed without the owner` (`summary.ts:876-878`) and `6 deferral(s) from this run remain open` (`summary.ts:879-880`): unconditional concerns. Nothing later in the run can clear them.

The Failure Path's `workflows fail` then wrote only its `engine-call` row (uncommitted, the one-line `status.jsonl` diff) and no `workflow-failed` row. That fits the managed-run hand-off: exit 8, `handoff: "manager"`, lock and session left open (`workflows.ts:831-835`). So the run is still `IN_PROGRESS`.

## Root Cause

- **Proximate cause:** the fold counts a spike `FAIL` as answered only by a later `design-apply-review` row whose verdict is exactly `PASS`. For the spike, `review` is false, so the `review && r.verdict === "CONCERNS"` arm at `summary.ts:741` never applies. This run's apply-review row says `"verdict":"CONCERNS"`, so `answer` is undefined. The spike branch at `:747` is skipped, and `:785-791` pushes `design-spike FAIL` into `fails`.
- **Design fragility:** the update agent sets its verdict only from the review findings. `bkit-design-update.md` step 13 says "`CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped". Step 9, which revises the design to the spike's evidence, does not feed that verdict. The engine still uses that verdict to judge whether the spike's design impact was addressed. Skipping one unrelated `OPTIONAL` review item therefore turns a fully absorbed spike into a whole-run FAIL. Here the impact was absorbed: `design-v3-organised.md:261,267,268,280,284` (D4, D10, D11, D23, D27) adopt `postToolUse` `additional_context`, the `CHECKPOINT` record and the Claude-compat-under-Grok skip, and list the disproven routes only as rejected alternatives.
- **Contributing factors:**
  - The workflow docs disagree with each other and with the code. `.bkit/core/.bkit/workflows.md:800` says a spike FAIL is "not a Failure Path, a disproven assumption is the step succeeding". `:950` says "A spike FAIL answered by apply-review is a CONCERNS reason". `:538` (and the code) need "A passing design update".
  - Which `OPTIONAL` item the update skipped is written down nowhere: `design-v2-reviewed.md` has no results list, and #1156 is unbuilt.
  - No test covers spike FAIL plus apply-review CONCERNS. `summary.test.ts:349-377` uses only `verdict: "PASS"`, and `grep` finds apply-review rows only at `:326,352,4109,4305`, all `PASS`.
- **Why re-entering the spike is the wrong fix:**
  - No workflow step allows it. Step 7 runs once, with `--attempt=1` hard-coded and `Read:` fixed to `design-v1-draft.md`. No route leads back to it. `resumePoint` (`step-table.ts:469-476`) resumes after the last DONE step, and `design-summary` has no `resumeOnVerdict` (`step-table.ts:53`), so a resume lands on Step 11, never Step 7.
  - Even done by hand, it cannot reach PASS. C10, C16 and C18 need a Cursor.app session, an Antigravity.app session and a child-applied Codex compaction limit. `bkit-design-spike.md:81` sets `CONCERNS` whenever a claim is `BLOCKED`, and a spike `CONCERNS` row is never cleared (`summary.test.ts:319-332`).
  - The revised claims rest on evidence the spike already captured (C6, C7, C9, C11, C15), so a re-run would repeat that evidence without adding any.
- **A true PASS is out of reach for this run.** The 7 assumed grill answers and 6 open deferrals each add a concern on every route (`summary.ts:876-880`). The best honest outcome is `CONCERNS`, which Step 10 sub-step 5 routes to Step 11.

## Rot Signals

reliability, docs-drift, tests, observability

- reliability: `summary.ts:741` needs `r.verdict === "PASS"` before a spike `FAIL` counts as answered, so an `OPTIONAL` skip unrelated to the spike fails the whole design run. Separately, `step-table.ts:53` gives `design-summary` no `resumeOnVerdict`, so a `status resume` after a FAIL summary lands on Step 11 and bypasses the Step 10 route.
- docs-drift: `.bkit/core/.bkit/workflows.md:800` ("not a Failure Path") and `:950` ("A spike FAIL answered by apply-review is a CONCERNS reason") contradict `:538` ("A passing design update") and the code.
- tests: `summary.test.ts` has no case where a spike `FAIL` is followed by an apply-review `CONCERNS`. All four apply-review rows (`:326,352,4109,4305`) are `PASS`.
- observability: the update agent records no per-finding applied/skipped list (decision `1156-update-results-log-artifact-engine-sets-verdict`, #1156 open), so no file names the `OPTIONAL` item behind this run's `CONCERNS`.

## Recommended Remediation

The inputs name no file as a work target. Every step below is an operational action for the manager on this run. Every code change is listed under Out-of-Scope Recommendations.

1. **Do not re-enter the spike, and do not resume.**
   - The workflow has no route back to Step 7 (`bkit-design.md:460-471`), and a hand-run spike is the "add no step of your own" breach.
   - The best it can reach is spike `CONCERNS`, which still leaves the summary at `CONCERNS`.
   - Decision `397-owner-accepts-reviewed-v3-design-over-spike-fail` already rejected "re-run so the spike tests a draft that already carries the fixes" (Decision order step 2).
   - Do not run `status resume` either: it would land on Step 11 and skip the Step 10 route (see Rot Signals).
2. **Take the question to the owner.** Accepting a design over a FAIL gate departs from the workflow's gate, and decision 397's rationale names that as the owner's call (Decision order step 1). Ask in plain English:
   - The design run stopped because the engine counts the spike's four disproven claims as unanswered: the update step skipped one optional review item, and the engine only accepts a fully clean update.
   - `design-v3-organised.md` already carries all four corrections (D4, D10, D11, D23, D27).
   - A clean PASS is impossible for this run, because 7 manager-assumed grill answers and 6 open deferrals each count as a concern.
   - Options:
     - A) Accept v3 as is, the same way as #397.
     - B) Re-run `/bkit-design` as run 2.
     - C) Fix the summary engine first, then re-run Step 10.
   - Recommended: A, by Decision order step 2 (decision 397).
   - Bundle Open question 1 (the departure from decision `700-session-start-rules-read-advisory`), which is already the owner's.
3. **If** the owner picks A:
   - End the hand-off with the Failure Path's own command plus `--escalate-declined`, as `workflows.ts:831` prints ("re-run with --escalate-declined if the manager declines").
   - Finish the Failure Path steps 2-4. Its final message is `design-summary.md` verbatim.
   - Then record the owner's acceptance as a `docs/decisions.jsonl` row modelled on decision 397, and promote v3 with `bkit workflows promote --workflow=design --fid=1305-compaction-re-read --month=202612`, as #397 did.
   - The run's existing rows stay unchanged.
4. **Before the plan phase**, have `/bkit-plan` (or build Task 0) add one Cursor CLI check: after a real `/compact`, does `preCompact` re-arm, does the next `postToolUse` `additional_context` deliver the message, and does the agent then re-read to the last line?
   - Spike C6 proved `postToolUse` delivery only on turn 1, before any compaction ("the first `postToolUse` returns `additional_context`").
   - The v3 delivery table (`design-v3-organised.md:146`) still says "Proven on the Cursor CLI ... for `/compact` (spike C6)".
   - This is the one revised claim with an untested composition. It belongs in Task 0's live checks (`design-v3-organised.md:521`), not in a spike re-run.
5. **Record the discovered bug.** Append it to `docs/failures.jsonl` with `bkit ledgers append`, under key `design-summary-spike-fail-needs-apply-review-pass`. This diagnosis was barred from ledger writes, so the caller records it.

## Out-of-Scope Recommendations

- `.bkit/core/engine/commands/workflow/summary.ts:716-746`: count a spike `FAIL` as answered when a later `design-apply-review` row is `PASS` or `CONCERNS` with `failures` 0, then keep the existing `## Unsettled` check, so the result is a `CONCERNS` reason. That matches `workflows.md:800/950` and decision `1156-skipped-critical-finding-fails-apply-review`. Alternatively, wait for #1156 and require only that each spike `Design Impact` item is applied. This is a bkit engine defect and belongs in its own issue, not on the #1305 branch (`Scope discipline`). `dist/` needs a rebuild in the same commit.
- `.bkit/core/engine/commands/workflow/summary.test.ts:349`: add the spike-FAIL plus apply-review-CONCERNS case beside the existing PASS case.
- `.bkit/core/.bkit/workflows.md:538,800,950`: make the three statements agree with whichever rule the fix picks. Edit the source, then run `bkit upgrade`.
- `.bkit/core/engine/commands/workflow/step-table.ts:53`: decide whether `design-summary` (and the other phases' summary steps) needs a `resumeOnVerdict` for `FAIL`, so a resume cannot step past a failed summary route.
- `.bkit/core/prompts/bkit-design-update.md` step 13: the verdict ignores step 9 (the spike revision). #1156's per-id results list is the existing vehicle for this.
- `docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md:146`: the "Proven on the Cursor CLI ... (spike C6)" wording overstates C6. This is for the plan phase to correct; this diagnosis edits no design file.

## Blast Radius

Localised for the in-scope remediation: it only closes this run and promotes one design file.

If the out-of-scope `summary.ts` change is taken up later:

- Design summaries: compatible. A spike FAIL followed by apply-review CONCERNS moves from FAIL to CONCERNS. All other inputs keep their verdicts, and the `summary.test.ts:349-377` PASS case is unchanged.
- Plan summaries: unaffected, because `spike` is true only when `workflow === "design"` (`summary.ts:716`).
- Downstream readers of the design summary verdict (`NEXT_STEP.design`, Step 10 route): compatible. CONCERNS already routes to Step 11 and recommends `/bkit-plan`.
- Telemetry `outcome` rows with `cause: "summary-failed"`: fewer such rows for design runs, with no schema change.

## Suggested Tests

- `summary.test.ts`: rows `design-spike FAIL` (artifact with a non-empty `## Unsettled`) and then `design-apply-review CONCERNS`. Expect `CONCERNS` with the reason `design-spike: unsettled claims remain`, not `FAIL`.
- The same rows with `## Unsettled` set to `None`. Expect the spike to count as resolved and the reasons to keep `design-apply-review CONCERNS`.
- A regression guard: `design-apply-review FAIL` after a spike FAIL still gives `FAIL`.
- `step-table` resume test: the last DONE row is `design-summary` with `verdict: "FAIL"`. Assert the resume target the chosen fix defines, not a silent Step 11.

## Verification Commands

- `pnpm exec vitest run .bkit/core/engine/commands/workflow/summary.test.ts`
- `pnpm exec vitest run .bkit/core/engine/commands/workflow/step-table.test.ts` (if the resume change is taken)
- `pnpm build && git add dist/`
- On a scratch status copy only: `node dist/cli.js workflows summary --workflow=design --file=<scratch copy of this run's status.jsonl>`. Expect `Verdict: CONCERNS`, `Failures: 0`.

## Hypotheses

### Hypothesis 1: The summary FAIL comes only from the spike FAIL row, because no later apply-review row is PASS

#### Reason

`design-error.md` lists five reasons, but `Failures: 1` means only one entry reached `fails`.

#### Act

Read `summary.ts:640-791` and `:884-885`, and the step-done rows in `status.jsonl`.

#### Observe

```text
const answers = spike
      ? ["design-apply-review"]
...
          (r.verdict === "PASS" || (review && r.verdict === "CONCERNS")) &&
...
    else if (effectiveVerdict === "FAIL") {
...
      else fails.push(`${g.label} FAIL`);
```

```text
{"type":"step-done","workflow":"design","step":"design-spike","status":"DONE",...,"verdict":"FAIL","attempt":1}
{"type":"step-done","workflow":"design","step":"design-apply-review","status":"DONE",...,"verdict":"CONCERNS","attempt":1}
```

#### Result

CONFIRMED: `review` is false for `design-spike`, so a `CONCERNS` apply-review is no answer, and `design-spike FAIL` is the single failure.

### Hypothesis 2: The apply-review CONCERNS means the spike's design impact was left unapplied

#### Reason

The verdict that blocks the answer is the update agent's own verdict.

#### Act

Read `bkit-design-update.md` steps 9 and 13, `grep` `design-v3-organised.md` for the revised routes, and `grep` `design-v2-reviewed.md` for a skipped-item list.

#### Observe

```text
- `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
```

```text
| D10. Cursor: `preCompact` re-arms and the next `postToolUse` delivers the message as `additional_context` ...
| D11. Antigravity: the stand-in fires on a new `CHECKPOINT` record in the transcript ...
| D27. The shell part recognises a Claude-compat run under Grok Build (`GROK_SESSION_ID` set, `CURSOR_PROJECT_DIR` unset) and emits nothing and writes nothing ...
```

`design-v2-reviewed.md` contains no applied/skipped list. `git grep findingResults` in the engine returns nothing.

#### Result

REFUTED that the spike impact was left unapplied: v3 carries every revision that `Design Impact` names, and the update verdict does not measure step 9. Which `OPTIONAL` item was skipped is INCONCLUSIVE, because no file records it.

### Hypothesis 3: Re-entering the spike against D4, D10, D11, D23 and D27 is a workflow-sanctioned route

#### Reason

The manager asked whether the spike can be re-run so that its verdict matches the current design.

#### Act

Read `bkit-design.md` Step 7 and Step 10, `step-table.ts:409-476` (`resumePoint`) and `step-table.ts:50-53`.

#### Observe

```text
**Run only if** Step 6 `REVIEW_SPIKE` = true.
...
   Read: `docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`, `docs/plans/{YYYYMM}/logs/{FID}/design-review-1.md`.
...
   "{BKIT}" steps finish ... --step=design-spike --attempt=1 ...
```

```text
    { step: "design-summary", number: 10, title: "Summary" },
...
  const next = table.find((s) => s.number > own.number);
  return at(next ?? own, last.step, group);
```

#### Result

REFUTED: there is no loop or route back to Step 7, the spike's input is fixed to v1, and a resume after `design-summary` targets Step 11. A re-entry would be an added step.

### Hypothesis 4: A re-entered spike, or any other in-run route, can turn the summary into a true PASS

#### Reason

The manager asked for the smallest route to a true PASS.

#### Act

Read the spike verdict rule (`bkit-design-spike.md:79-82`), the spike's `## Unsettled` section, `summary.ts:876-880`, `choiceRowsOf` (`summary.ts:402-419`) and the test at `summary.test.ts:319-332`. Ran `pnpm exec vitest run .bkit/core/engine/commands/workflow/summary.test.ts -t "spike"` and `-t "retains unrelated concerns after resolving a review"`.

#### Observe

```text
   - `CONCERNS` = at least one claim is `BLOCKED`, and none is `DISPROVEN`.
```

```text
- **C10, Cursor IDE.** Needs a live Cursor.app session ...
- **C16, Antigravity App.** Needs a live Antigravity.app session ...
- **C18, Codex subagent compaction.** Needs a way to make a Codex subagent compact on demand ...
```

```text
  if (workflow === "design" && grillAssumed.length > 0)
    concerns.push(`${grillAssumed.length} grill answer(s) assumed without the owner`);
  if (input.deferralsAdded > 0)
    concerns.push(`${input.deferralsAdded} deferral(s) from this run remain open`);
```

```text
    expect(s.verdict).toBe("CONCERNS");
    expect(s.reasons).toEqual(["design-spike CONCERNS"]);
```

Both test runs: `Tests  1 passed | 130 skipped (131)`.

#### Result

REFUTED: a re-run spike stays `CONCERNS` while C10, C16 and C18 are BLOCKED, a spike `CONCERNS` row is never cleared, and the assumed grill answers and open deferrals are concerns on every route. `CONCERNS` is the ceiling for this run.

### Hypothesis 5: The workflow docs promise a non-failing outcome that the engine does not deliver

#### Reason

The error text treats the spike FAIL as answered by v2/v3, which is what the doctrine describes.

#### Act

`git grep -n -i spike -- .bkit/core/.bkit/workflows.md`, then compared the hits with `summary.ts:741`.

#### Observe

```text
.bkit/core/.bkit/workflows.md:538:| Disproven design spike claim | A passing design update addresses its design impact. Claims recorded under `Unsettled` remain concerns. |
.bkit/core/.bkit/workflows.md:800:... FAIL = a claim is disproven and `@bkit-design-update` revises the design against the evidence — not a Failure Path, a disproven assumption is the step succeeding. ...
.bkit/core/.bkit/workflows.md:950:... `SUMMARY_VERDICT` = FAIL → Failure Path. A spike FAIL answered by apply-review is a CONCERNS reason.
```

#### Result

CONFIRMED: `:800` and `:950` say a spike FAIL is not a Failure Path, while `:538` and the code require a PASS update, so a CONCERNS update sends the run to the Failure Path.

### Hypothesis 6: A re-run of the spike would add evidence the revised design still lacks

#### Reason

The revised Cursor route combines a re-arm and a post-compaction `postToolUse`, and the spike may not have probed that combination.

#### Act

Read the spike's C5/C6 method and evidence, and `design-v3-organised.md:146` and `:521`.

#### Observe

```text
- **C5, C6.** `spike/c22-cursor-cli-rearm-reread.sh`: ... `preCompact` arms, the next `preToolUse` denies once (`mkdir` lock) with the message as `agent_message`, the first `postToolUse` returns `additional_context` with a random code word ...
```

```text
**C6** (`c22`, turn 1, ...): `-- t1: ... Hook note: the code word is POST-HERON-11385.`
```

```text
| Cursor | ... | Proven on the Cursor CLI (Grok Build 2.0.25) for `/compact` (spike C6). ...
```

#### Result

CONFIRMED, narrowly: the post-compaction `postToolUse` delivery on the Cursor CLI was never probed end to end, and v3 overstates it as proven. That is one check for build Task 0 (Flow 6.1). It does not justify a spike re-run, and a re-run would leave the summary at `CONCERNS`.
