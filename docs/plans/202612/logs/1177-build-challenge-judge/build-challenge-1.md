Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A reviewer quotes the goal token in a finding's TEST FIRST or DONE WHEN text, and `challenge merge` either refuses the whole report (exit 22) or lets the prose override the meta line's goal mark, so a MEDIUM in-goal finding is deferred instead of built
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:115`
  - **DONE WHEN:** `parseFindings` reads the severity, class, fixable, location, round and goal fields only from the block's meta line (the line after the TASK title), so a field token quoted anywhere in the DONE WHEN or TEST FIRST text never sets or overrides a field and never triggers the "other than in|out|unnamed-attacker" refusal. Today `metaFields` scans every line of `block.text` (markers, DONE WHEN and TEST FIRST included, per `plan-blocks.ts:98`) and the last hit wins, and the diff adds `Goal` to `META` at `challenge.ts:112`. Round 1 of this run shows the trigger is an honest one: its TASK 2 TEST FIRST (commit f58f93c33, line 28) quoted the bold Goal token twice in backticks. Parsed by this diff's code, that block yields a goal value of "in" with a trailing backtick and ")." attached, and the merge refuses the report.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report` fails on the merge exiting 22 with "other than in|out|unnamed-attacker" (fixture: one MEDIUM `finding()` with `goal: "in"` and a `tests` entry ending in the bold Goal token followed by out, wrapped in backticks; expect exit 0 and one appended task)
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `a goal token in a finding's TEST FIRST prose does not override the meta line's mark` fails on the finding being written as an out-of-goal deferral row instead of an appended plan task (fixture: one MEDIUM `finding()` with `goal: "in"` and a `tests` entry containing the bold Goal token followed by out, with no backticks; expect one appended task and no out-of-goal deferral row)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A build-challenge out-of-goal deferral gets a routine same-key update from plan-update, plan-apply-review or a utility deferral update, and `ledgers triage` at ship then judges it, writes an `unjustified` row and sends the out-of-goal finding back as unfinished work
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2988`
  - **DONE WHEN:** the out-of-goal exemption in `triageDeferrals` keys on something every same-key update carries, such as the challenge key shape built by `outOfGoalDeferralKey` (or the writer of the key's first row), not on `by.step` of the latest row. Per `.bkit/jsonl.md` § Who Wrote It, `by` names the writer of each row, and `featureDeferrals` keeps only the latest row per key, so today the exemption holds only until another step appends a non-closing row for that key. `docs/deferrals.jsonl` already has 8 non-closing same-key updates by a different step, 3 of them on build-challenge rows (the `1102-`, `1006-` and `1052-` challenge-low keys, later written by `utility:bkit-utility-update-deferrals`, `plan-apply-review` and `plan-update`). After the fix, a challenge out-of-goal row stays Exempt after such an update, and a hand-written out-of-goal row under another key is still judged (plan Q2 A).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `triage keeps an out-of-goal row exempt after a same-key update by another step` fails on the row landing in the `Lazy` bucket and an `unjustified` row being appended (fixture: `triageRepo` with `deferral({ key: "701-challenge-out-of-goal-challenge", reason: "out-of-goal", by: { workflow: "build", step: "build-challenge" } })`, then the same key with `ts: 1793000000002`, `by: { workflow: "utility", step: "bkit-utility-update-deferrals" }` and a new `remediation`, all four tests holding; expect the bucket `Exempt`, no test results and `written` 0)

<!-- bkit:task 2 end -->
