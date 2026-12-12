Verdict: PASS
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: corrector invocation names its agent, so its rows are stamped `decided.by: agent` — added `--agent=bkit-utility-update-decisions` at step 7 (dropped "first" to hold the prompts ceiling at 83527), a prompt-specific entry in `.bkit/instructions.md` § bkit-utility-update-decisions, a new check in the corrector case of agent-wording.test.ts; bkit:generate ok; agent-wording, instructions, instructions-coverage tests 178/178 (.bkit/core/prompts/bkit-utility-update-decisions.md:76)
DONE — Holistic gate: not rerun here; the changed-affected tests above pass and the previous holistic gate run (build-holistic-gate-1-3.md) ended with every stage passed
DONE — Gap 1 rework: the shared `ledger-runless-invocation` clause line is restored word for word and the corrector is back among its carriers; a sub-bullet "Add `--agent=bkit-utility-update-decisions` to it." follows (+4 words), paid by cutting 4 words from the branch-added owner-row line ("or legacy accepted-by-owner", "contradicted ones"); the prompt-specific entry now holds only the owner-row line and the sub-bullet; the agent-wording check now asserts the sub-bullet; ceiling ok (prompts 83527, workflows 56870); bkit:generate ran; agent-wording, instructions, instructions-coverage tests pass
DONE — Gap 1 test restore: agent-wording.test.ts is back to the recorded planned-test baseline (blob 51d111fb9; my added assertion removed, no diff against it); the new assertion that the corrector invocation names its agent moves to takeover TASK 21; prompt, instructions and mirror fixes stay; agent-wording.test.ts 14/14 pass
