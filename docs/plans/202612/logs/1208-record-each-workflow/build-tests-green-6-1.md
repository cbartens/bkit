Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1208-record-each-workflow-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a Claude Code run's models block copies no other host's chat database" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host" | passed-accepted | passed |
| 19 | `.bkit/core/engine/shared/chats.test.ts` "listChats skips an Antigravity conversation whose workspace file URL cannot be turned into a path and still lists the others" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 19 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host" — passed at the group's red, and the tests step accepted it: `listAntigravity`'s `headOf` (.bkit/core/engine/shared/chats.ts:1560, try/catch added by group 5 in d6b9e83d7) already skips a conversation whose `agyMeta` query or `fileOf` throws, and `hostContextBlock` (.bkit/core/engine/commands/workflow/run-facts.ts:509) already wraps `listChatsSync` and `readChatSync` in try/catch; no red is due
- Task 19 `.bkit/core/engine/shared/chats.test.ts` "listChats skips an Antigravity conversation whose workspace file URL cannot be turned into a path and still lists the others" — passed at the group's red, and the tests step accepted it: `listAntigravity`'s `headOf` (.bkit/core/engine/shared/chats.ts:1560, try/catch added by group 5 in d6b9e83d7) already returns null for a conversation whose `fileOf` throws `ERR_INVALID_FILE_URL_HOST` or the encoded-slash error, so only that conversation is skipped; no red is due
