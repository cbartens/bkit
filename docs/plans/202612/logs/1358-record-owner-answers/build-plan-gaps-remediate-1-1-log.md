Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
BLOCKED — Gap 1: TASK 2 .bkit/core/engine/install/shell-permissions.test.ts "no generated permission file holds an owner-answer row" — planned TEST FIRST test is locked by steps finish; line 821 /decisions|owner/ matches the unrelated bkit manage end hard-deny justification ("The owner ends it."); requires planned-test takeover rewriting line 821 to /decisions\s+apply|--by/
DONE — Gap 2: TASK 3 .bkit/core/workflows/bkit-ship.md Confirm Assumed Items step 3 — moved `Run decisions answers on {FILE} and show the owner's words beside each recorded outcome.` out of the `- **Else**` bullet so it runs after recorded Confirm/Reject answers, formatted with Prettier, refreshed `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` and all 5 host mirrors via `bkit upgrade`; verified with `trackers.test.ts` (110/110), `workflow-shape.test.ts` (421/421), `bkit check` (0 drift), Prettier and `bkit:text:ceiling check` (.bkit/core/workflows/bkit-ship.md)
DONE — Gap 3: TASK 4 stale docs — removed stale owner-answer prompt/refusal and `.grok/config.toml` prose from `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/README.md`, `docs/testing.md` and `.bkit/instructions.md` (marking unreachable `guardrails-cursor-owner-ask` accurately so `instructions:sync` stays clean), refreshed installed mirrors via `bkit upgrade`; verified with `instructions.test.ts` (150/150), `bkit check` (0 drift), `bkit:lint:prose` (0 errors) and Prettier (.bkit/core/.bkit/prompts.md, .bkit/core/.bkit/README.md, docs/testing.md, .bkit/instructions.md)
