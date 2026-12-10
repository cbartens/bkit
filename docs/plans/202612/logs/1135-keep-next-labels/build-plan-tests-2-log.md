Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 6: Jira read returns fields.labels through getJiraIssue from .bkit/core/engine/commands/workflow/tracker.ts:1079
SOURCE — TASK 6: Jira state lookup uses executeRead with listJiraIssueTransitions from .bkit/core/engine/commands/workflow/tracker.ts:1185
SOURCE — TASK 6: JSON-RPC response identity must match the request id from .bkit/core/engine/commands/workflow/tracker.ts:399
PASSES — TASK 6: `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira`: implementation at 4576dc9511809cf209848b86bd97c753288001f5 supports next transitions and the existing Jira adapter reads fields.labels through getJiraIssue; corrected fixture supplies that response and echoes request.id. Identical test SHA256 2fbe5411d1e652bdfb41ccde9802efbc538da34c67da6478e279f928faf43c14 failed on archived base 5918893224da983dc4dfa222e0f6799d5342048f (exit 1, tmp/1135-task6-red-final.log and tmp/1135-task6-red-final.xml), then passed on current implementation (exit 0, tmp/1135-task6-green-final.log and tmp/1135-task6-green-final.xml). The named case runs github, linear and jira with every original assertion retained; lint also exited 0. Initial diagnostic logs remain at tmp/1135-task6-red.log and tmp/1135-task6-green.log.
