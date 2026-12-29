Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 6: Correct the Jira fixture for the existing provider-write case — the immutable test file matches SHA256 2fbe5411d1e652bdfb41ccde9802efbc538da34c67da6478e279f928faf43c14; the identical corrected case failed on the clean preimplementation base and passed on the implementation across github, linear and jira, with original assertions retained (tmp/1135-task6-red-final.log; tmp/1135-task6-green-final.log).
DONE — TASK 6: Verify restored Task 1 and Task 5 criteria — mandatory changed gate passes against the frozen base: 4291 related tests and 9486 named tests pass, with three existing skips; Node/shell tests, lint, formatting and production/test typechecks pass. Generation passes 304 render tests; bkit check reports zero drift. Unchanged scratch-consumer verification is reused, and the immutable test hash is unchanged (tmp/1135-group2-changed.log; tmp/1135-group2-generate.log; tmp/1135-group2-check.log; tmp/1135-dogfood.log).
