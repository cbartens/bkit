Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/947-compaction-agents-skip-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "delivers compact advisory once when an existing session state file cannot be overwritten" | red | passed |
| 7 | `scripts/harvest/bkit-harvest.test.mjs` "ignores non-read shell commands mentioning .agents/rules.md after compaction" | red | passed |
| 8 | `.bkit/core/engine/commands/analysis.test.ts` "ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent" | red | passed |
| 9 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "refuses symlink state files and untrusted state dirs without clobbering targets or reading symlinks" | red | passed |
| 10 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` "opencode bkit-rules.js fails open on null v1 event payload and rejecting v2 event.subscribe" | red | passed |

## Gaps

None.
