Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is true for a path outside the repository" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "edit tiers › a write outside the repo is refused once, then runs with no checklist" | red | passed |
| 2 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a Codex patch with a tmp/ target and a repo target advises only the repo target" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write naming a repo file and a tmp/ file lists only the repo file" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target" | red | passed |
| 3 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts" | red | passed |

## Gaps

None.
