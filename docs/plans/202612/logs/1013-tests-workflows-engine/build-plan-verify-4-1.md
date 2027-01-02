Verdict: PASS
Failures: 0
Fixable: false
Tasks: 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Task 8 meets its `DONE WHEN`.

**How each clause was checked**

- **Pairing:** `checkOf` in `.bkit/core/engine/commands/workflow/counters.ts` keys a static name by file and stage, and drops the scope label and the exit code.
- **Fixed and new:** `passesIn` counts a pair as fixed only when an earlier rule is missing from the later name. Same rules, or added rules only, count as neither fixed nor new. A file that leaves the stage counts as fixed, and a file that enters it counts as new.
- **Replayed rounds:** the planned test asserts `stuck`, `recommend: stop` and `tier: raised` for the changed label, the added rule and the changed exit code.
- **Real test names:** they are compared whole, and the planned test covers a title with brackets and a colon.
- **Unchanged parts:** the group diff touches no gate script, and neither `junit.ts` nor `tests.ts`, so rows and shown names stay as they are.

**Checks run**

- `counters.test.ts` passed (145 tests). `decisions.test.ts` and `loops.test.ts` passed (403 tests).
- A fresh compile into `tmp/` gave the same `counters.js` as `dist/`. Lint, prettier, the word limit, the instruction sync and `bkit check` passed.
- The test type check, the prose lint and the graph check were not repeated here.
- The red report shows both planned tests failing first for the planned reason. The test-first audit has no gaps and no unproven tests.

**The two limits the code agent named**

- **Only three scope labels are recognised: no gap.** A custom label that changes between rounds still reads as 1 fixed and 1 new, confirmed with a probe. Read alone, "whatever their scope label" covers that case. The same `DONE WHEN` also requires real test titles with brackets and a colon to be compared whole, and a name with a free label cannot be told from such a title. The gate template and bkit's own gate pass no custom label, and the template documents `scopeReasons` only for `in scope by import`. None of the 845 failing-test entries in the 206 tracked `status.jsonl` files holds a static name with another label.
- **A stage-wide failure after file failures of the same stage reads as fixed files: no gap.** `DONE WHEN` pairs names of the same stage in the same file, and a stage-wide name has no file. The behaviour is older than this task. It can still report progress that did not happen, so the open LOW row `loop-progress-reads-a-stage-wide-static-failure-as-fixed-files` is right to stay.

**Other points**

- A rule replaced by another in the same file (`TS1` to `TS2`) counts as fixed with 0 new. That follows the `DONE WHEN` text.
- A real test directly under its file, titled like `types [stage]: ...`, would still be read as a static check. The code comment says so, and no recorded name has that form.
- The extra test `loopProgress takes the cases of new failing tests off the latest count` was asked for by the manager, is not in `TEST FIRST`, and passes.
- `build-decision-1-3.md` Q1 is `Fix now` by the manager, and the change stays within it.
- The duplicate deferral `...-990-f934d573` is closed in favour of `...-979-f934d573`, which stays open.

## Identified Gaps Log

None

