Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1137-orchestrators-settle-open-plan.md

**Q1 — Task 13 [.bkit/core/engine/commands/workflow/decisions.ts:761]:** Round 2 challenge in-goal findings rose (2->5). The settled-questions file parser stops early on third-level subheadings and silently succeeds with zero rows on an empty section. Should we fix the parser so subheadings and empty sections without `None.` fail closed instead of silently dropping entries? (`settledQuestionEntries` in `.bkit/core/engine/commands/workflow/decisions.ts:761`, HIGH, fixable.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: silent truncation or zero-row success on malformed settled-questions files drops recorded decisions
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 14 [.bkit/core/engine/commands/workflow/decisions.ts:567]:** Round 2 challenge in-goal findings rose (2->5). The decision-key evidence check reads raw ledger lines instead of folding them, so a superseded decision key is still accepted as evidence. Should we fold `docs/decisions.jsonl` and accept only active decision keys? (`hasDecisionKey` in `.bkit/core/engine/commands/workflow/decisions.ts:567`, MEDIUM, fixable.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting superseded decision keys violates the ledger contract and lets stale decisions settle open questions
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 15 [.bkit/core/engine/commands/workflow/decisions.ts:588]:** Round 2 challenge in-goal findings rose (2->5). The URL credential redactor only matches two slashes after the scheme, so triple-slash URLs leak credentials to stderr and pass empty-userinfo checks. Should we update the pattern to match two or more slashes? (`redactUrlCredentials` and `validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts:588`, MEDIUM, fixable.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: leaking credentials to stderr breaks the Secrets in output rule
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 16 [.bkit/core/engine/commands/workflow/decisions.ts:1202]:** Round 2 challenge in-goal findings rose (2->5). Passing an empty value or directory to the settled-questions file flag crashes with an uncaught directory-read error instead of exiting cleanly with usage error 2. Should we validate that the path is a non-empty regular file before reading it? (`--from-settled` in `.bkit/core/engine/commands/workflow/decisions.ts:1202`, MEDIUM, fixable.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: CLI input validation must fail closed with exit 2 instead of an uncaught EISDIR crash
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q5 — Task 17 [.bkit/core/engine/commands/workflow/decisions.ts:612]:** Round 2 challenge in-goal findings rose (2->5). The URL evidence validator accepts query or fragment parameters that carry secret tokens (such as `?token=` or `#access_token=`), persisting them into committed status logs and summaries. Should we reject and redact credential query and fragment parameters? (`validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts:612`, MEDIUM, fixable.)
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: rejecting credential query and fragment parameters prevents persisting live tokens into committed logs and public summaries
Default if unanswered: the run waits for you; taken as B when nobody can be asked
