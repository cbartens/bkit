Verdict: CONCERNS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 2: TASK 6 normal-end test — added `a normal end of a --shell chain sends a recorded background process no signal` to both test copies; it passes on the wrapper and fails ("the job gets no signal") on a scratch copy under tmp/ that sends SIGTERM to every recorded process at a normal end (.bkit/templates/scripts/ci/bkit-test-awake.test.mjs)
DONE — Notes of the report: docs/testing.md names the `exec` case, and docs/failures.jsonl has a new row with the same key whose text names the exception (docs/testing.md, docs/failures.jsonl)
