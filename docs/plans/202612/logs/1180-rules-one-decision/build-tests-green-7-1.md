Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 22 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "an in-run decision append without --operation finishes a failed journal link on retry without a second revision" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "an agent revision of an owner decision key is refused before any write" | red | passed |
| 24 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector reports a stale owner decision as a finding and writes nothing" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "a decisions-corrector revision through its own standalone invocation is never stamped owner" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/status.test.ts` "a standalone invocation named for a shipped subagent without --agent is refused" | red | passed |

## Gaps

None.
