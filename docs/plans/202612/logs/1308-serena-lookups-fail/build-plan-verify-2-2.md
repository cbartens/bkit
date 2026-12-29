Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 6,7,8,10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-2-1.md`: CONCERNS, two fixable Task 9 gaps. This attempt closes its test-loosened gap and retains the dogfood assertion mismatch.

## Notes

Verified branch `feat/1308-serena-lookups-fail` at `1b63c371a8c8e92b5f34c7db4d800e7d8973bc4c`. Read the supplied briefs, task/test logs, decisions and attempt 1 report. Compared `build-diff-2-2.md` with the previous supplied group diff and inspected the actual commit-range test diff. No remediation log was supplied. The restore route changed only the relevant test assertions, its evidence and bookkeeping; the earlier source judgments remain applicable.

The previous test-loosened gap is resolved. `mcp-toolsets.test.ts` now asserts that real repository discovery returns the workspace `serena_ws` entry, reads that actual plugin file, checks its sole server key, compares its launch configuration to the canonical template, and checks Antigravity recognition under that alias while the global config remains absent. It separately asserts that the original `serena` name does not match the aliased workspace. These expectations run before the existing template/global fixture and retain its additional coverage. They restore the lost behavior under the recorded alias requirement; this is not repeated loosening and needs no owner decision.

The supplied `tmp/verify-1308-wWp8tENj/test-restore-run.log` records one file and all 14 tests passing. The formatting log reports all matched files formatted; the lint log contains no diagnostics. These are observed supplied results, not tests rerun by this verifier. `build-tests-green-2-2.md` remains Enforced true, PASS, Gaps 0, Unproven 0; its substantive content and three recorded Task 9 takeovers are unchanged from attempt 1. No new Updated tests, Unproven or Already landed sections appear.

Tasks 6, 7, 8 and 10 remain satisfied: untrusted-worktree guidance with command warnings and bundled defaults; conservative return-switch eligibility and explicit fallback; conditional restoration before close/flush; and byte-copied contexts excluding project listing and memories. Task 9's measured host restrictions, GUI launcher repairs, scoped fallback, documentation and recorded takeovers remain present, but the unchanged earlier planned dogfood test prevents satisfaction. The source, test-matrix mapping, documentation-update rows and logging assessment from attempt 1 are unchanged.

`build-decision-1-3.md` retains 1B-a, 2B-a, 3B-b; earlier decisions 1 and 2 are unchanged. The existing owner measurement handoff remains the evidence for all five desktop trials and 20 scoped searches; standalone switch-back tests remain separate. No host probes, activations, settings changes, permission changes or application fixes were made. The wider gate remains the workflow's responsibility; its earlier incomplete/failing evidence is neither cleared nor attributed to an invented cause.

Only this report was created. Review of the 5,423-line group diff used its exact changes from attempt 1 plus the already reviewed source hunks; repeated generated mirrors were not reread line by line. No new text-ceiling change or partial-coverage marker appears.

## Identified Gaps Log

TASK 9: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies` — unchanged from attempt 1: the recorded Task 3 test requires `.agents/plugins/bkit-serena/mcp_config.json` to be identical, but the required `serena_ws` adaptation differs. The execution log still records 89 passed and 1 failed; the attempt-to-attempt diff contains no change to this test. Take over the earlier planned test and verify alias-normalized launch configuration equality while preserving every other copy and ignore assertion. Existing decision `build-decision-1-3.md` (3B-b) and the supplied repair handoff settle the policy; no new owner choice is needed — Fixable: true
