Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1079-feature-ship-opt-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 26 | `.bkit/core/engine/install/project-docs.test.ts` "never leaves the index listing a deleted docs/components.md when another row is unreadable" | red | passed |
| 27 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide reuses only a collaborator-authored guide issue and locks its conversation" | red | passed |
| 28 | `.bkit/core/engine/install/project-docs.atomic.test.ts` "keeps the canonical map's original bytes when the merged write fails partway" | red | passed |
| 28 | `.bkit/core/engine/install/project-docs.atomic.test.ts` "keeps a linked document's original bytes when its link rewrite fails partway" | red | passed |
| 29 | `.bkit/core/engine/install/project-docs.test.ts` "keeps non-semver tag citations when run from a linked worktree" | red | passed |
| 30 | `.bkit/core/engine/install/project-docs.test.ts` "migrations row and changelog state when the unreadable-row warning appears" | red | passed |

## Gaps

None.
