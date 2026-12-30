Verdict: CONCERNS

<!-- verdict:end -->

# Test Proof Review

## Proofs

### Task 12 — `.bkit/core/engine/commands/workflow/plans.integration.test.ts` :: `a hang-up during the commit hook leaves no uncommitted deletion`

- **Proof:** OWNER_REQUIRED
- **evidenceHash:** 6f17239141b8af7ee015280fb7a31ce54de4391ba6f011d5f76cdfbd1f8b145f
- **failingAssertion:** none
- **rationale:** The test does not exist in the live file, and the packet shows replay `skipped` (no-safe-base), `candidatePassed: false` and `originalRedState: missing`, so nothing proves the SIGHUP behaviour in the `fails on` clause. The plan marks TASK 12 as "accepted (assumed)" and `CLEANUP_SIGNALS` still holds only SIGINT and SIGTERM, so the owner has to confirm that this case stays unfixed and untested.

### Task 5 — `.bkit/core/engine/commands/workflow/plans.integration.test.ts` :: `a stop during the commit hook leaves no uncommitted deletion`

- **Proof:** REPLAY_PROVEN
- **evidenceHash:** c64ee8da1bbdaf37b382ccf1ed0e5128dc7853e5078d4662d965157a7878f651
- **failingAssertion:** AssertionError: expected [ …(4) ] to deeply equal [] (four ` D docs/plans/202612/logs/11-done/…` lines, `plans.integration.test.ts:810:52`)
- **rationale:** The replay on the pre-fix code failed on the live test's `uncommittedDeletions` assertion with four ` D` lines, reached only after the hook's marker file existed and SIGINT went to the CLI's process group, which is exactly the `fails on` clause. The test diff changes only the layout and the time limit (`localLimit(90_000)`), and both assertions are kept.

### Task 11 — `.bkit/core/engine/commands/workflow/plans.integration.test.ts` :: `a stop while the files are put back leaves every file complete`

- **Proof:** REPLAY_PROVEN
- **evidenceHash:** 1bda93a9c1e04b1b0e530e46edae49ce63031efe90c5262ae6c337e1e1c78a7b
- **failingAssertion:** AssertionError: expected [ Array(1) ] to deeply equal [] (`docs/plans/202612/logs/11-done/big/0.log`, `plans.integration.test.ts:1103:47`)
- **rationale:** The replay on the pre-fix code failed on the live test's `incomplete` assertion: `big/0.log`, the first of the 400 files of 60 KB, was on disk without its committed content after SIGINT, and the prune said that "something else is there now", which is the cut-off or empty file in the `fails on` clause. The test diff changes only the layout and the time limit, and all four checks are kept.
