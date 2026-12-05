Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a linked worktree whose FID holds a workflow lock is workflow context" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a live lock whose FID has no worktree makes the main checkout workflow context" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › any manage active marker makes every checkout a managed run" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › an unreadable manage active marker counts as a managed run" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a path segment that is not a canonical FID slug yields no FID" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "context › a failed context lookup falls back to chat in a feature worktree" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hold-once › an identical retry in the same session is allowed and marked retried" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hold-once › a different command or another session is refused again" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "redactCommand › replaces tokens, KEY=value values and URL credentials" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › a retry from a linked worktree appends one 0600 line under the git common dir" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › an active manage run gets the line in its inbox.jsonl" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › a failed write leaves the retry running" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › an unusable hold-once store lets the call run and records store-error" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › two processes appending at once never interleave lines" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "retry log › a refusal and its retry change no tracked file" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › a --force-with-lease push is refused on every call" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › a --force-if-includes push is refused on every call" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › sudo and doas are refused" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › publish, gh repo delete, text ceiling raise and manage end are refused" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "hard tier › root deletes and root chmod are refused" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts" | red | passed |

## Gaps

None.
