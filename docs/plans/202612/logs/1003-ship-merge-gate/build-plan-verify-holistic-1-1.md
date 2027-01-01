Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2

## Integration Gaps

0. The groups work together:

- **Engine and workflow:** Every `next` value that `runs gate`, `runs revalidate` and `prs merge --ship-retry` can print has an arm in Step 9 or Step 10 of `bkit-ship.md`. A missing `next` goes to the **Failure Path**.
- **Shared count:** All three commands count through `routeShipMergeAttempt`. The **Merge Question** still raises the same limit through `counters grant`.
- **Group 2 on group 1:** The reworded Step 10 line keeps the same route and codes, and appears once in the source, `.bkit/instructions.md`, the snapshot and all five host copies.

## Previously Attempted

This is the first holistic attempt. The group reports are `build-plan-verify-1-1.md` (`CONCERNS`, 3 gaps) and `build-plan-verify-2-1.md` (`PASS`). Task 6 closed the two test gaps from group 1. The third gap is the full gate, which runs at Step 12.

## Notes

- **Summary:** All six tasks are in place after the merge of `dev`, and every route matches the issue comment "Spec corrections before the build".
- **Routes checked against the comment:**
  - A used-up limit always prints `ask`, with `mergeAsk` carrying the setting.
  - `failure` is printed only for terminal exits.
  - `prs merge` route `revalidate` prints both reconcile fields.
  - Exit 80 prints `next: null`.
  - `nextStep` is set only on the two red-CI cases.
  - A merge into the wrong base still reads as `merged`.
- **Exit codes and gate conditions:** The diffs of `runs.ts` and `prs.ts` only add printed fields and the `--file` flag. No exit code or gate condition changes.
- **Merge of `dev` (`bf7de7032`):**
  - Only `.bkit/version`, `DETAILS.md`, `docs/capabilities.md` and `scripts/gate/bkit-text-ceiling.json` had conflicts.
  - I compared the changed lines each side made before and after the merge. They are identical in `counters.ts`, `counters.test.ts`, `runs.ts`, `prs.ts`, `bkit-ship.md`, `workflows.md`, `cli.md`, `instructions.md`, `owner-wait-rows.test.ts`, `docs/testing.md`, `docs/observability.md` and the three compiled files.
  - What `dev` changed in `counters.ts` is only log text for `escalate`, so it does not touch the `ship.merge` count.
- **Text ceiling:** `workflows` is 58854. That is `dev`'s 59103 less the 249 this branch saved, and it equals the current count. It is lowered, not raised, and the `reason` is `dev`'s own.
- **Tests I ran after the merge, by file name, all passing:** `counters.test.ts` 132, `runs.test.ts` 237, `prs.test.ts` 124, `ship-invariants.test.ts` 82, `ci-dispatch-gate-alignment.test.ts` 38, `counter-prose-audit.test.ts` 84, `owner-wait-rows.test.ts` 29, `render/trackers.test.ts` 110, `tools/instructions.test.ts` 154 and `tools/cli-doc.test.ts` 7.
- **Planned tests:** All 16 planned test names exist in their files, and no skipped or `only` test was added.
- **Checks I ran:** `bkit check` reports `0 write(s) would occur`. `bkit:text:ceiling check` passes. `bkit:lint:prose` reports 0 errors and 3 warnings. The report-only run of `instructions.ts` lists nothing to change.
- **Step 10 condition lines:** 23, down from 34. No `counters route --name=MERGE_ATTEMPT` call is left.
- **Unreadable status file, no gap:** Task 2 says this only leaves `next` out. No planned test covers it, so I ran the compiled `prs merge` by hand with a broken file and with a folder. Both kept exit 9, logged `cannot count merge attempts in …` and printed no `next`. I did not run the same case for `runs gate` or `runs revalidate`; they call the same function.
- **Sensitive files:** The changes are within the owner's `Accept` in `build-decision-1-2.md`. The only branch edit to `owner-wait-rows.test.ts` is the one approved check. The owner's answer "Q3 A" also asks for that file to be named in the landing report.
- **Test-first audit:** No holistic audit report was supplied. The group 2 audit has 0 gaps and 0 unproven tests, and lists both Task 6 tests as taken over.
- **Not run here:** `pnpm bkit:gate:static-unit-integration`, which the orchestrator runs at Step 12. I did not rebuild `dist/` or re-run the typecheck; the typecheck result is as reported by the orchestrator.
- **Refused command:** One shell call that wrote scratch files in the approved temp folder was held once by the advisory `bkit guardrails: this command edits files through the shell (targets: "facts.json", "ok.jsonl", "bad.jsonl"). The command is allowed.` I repeated it unchanged, as the message directs, and deleted the folder afterwards.
- **Owner decisions needed:** None.

## Identified Gaps Log

None
