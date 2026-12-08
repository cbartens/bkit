Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None.

## OPTIONAL

- **Exact duplicate `exit 81` target in `.bkit/core/.bkit/workflows.md`:** Issue `#1000` cites `:259` on `138a8e9e1`, whereas on current `dev` the workflow re-run text sits in `§ Architectural Patterns` (`**Tests-lock wait**`, `:109`) alongside the canonical `§ Shared Header Anatomy` `**Commands**` row (`:239`). Naming the exact section to trim in Task 3 removes ambiguity during build.
- **Pin `pauseStep: 10` on post-fix holistic pauses:** Because holistic remediation moves into Step 9 (`WORKFLOW_STEPS.build` `number: 9`) while `Decision Pause` keys holistic gap rendering on `PAUSE_STEP = 10`, explicitly asserting `pauseStep: 10` for post-fix `holistic` pauses (and `pauseStep: 9` for post-fix `verify` pauses) in Task 1's `loops.test.ts` guards against accidental regression. Also ensure Task 3 updates `steps finish --step=build-plan-gaps-remediate-holistic` to `--number=9` (if `status-holes.ts` expects the Step 9 number) and keeps `Gate 9` / `Gate 10` bullets aligned.
- **Missing or malformed artifact headers / `status.jsonl` error handling in `bkit loops next`:** Adding an explicit edge-case expectation for missing `status.jsonl`, an empty active run, or a missing verify/remediate markdown header (`Fixable`, `Loosened`, `Fixed`) ensures `bkit loops next` fails cleanly with a documented exit code or fallback rather than throwing an unhandled error.
- **Step 9 condition-line budget (`< 19`) under shared `verify` / `holistic` dispatch:** Multiplexing `verify` and `holistic` inside Step 9 introduces per-loop differences (`--step=`, `--group=`, `Read:`, `Create:`, return target Step 8 vs Step 7). Keeping those differences in compact variable-binding or table form rather than `**If**` / `**Else**` lines will help Task 3 stay comfortably below the 19-line ceiling.

## OUT OF SCOPE

None.
