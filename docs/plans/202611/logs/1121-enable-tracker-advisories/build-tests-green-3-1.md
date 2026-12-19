Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1121-enable-tracker-advisories-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes claude agent model pins" | red | passed |
| 6 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes cursor agent model pins" | red | passed |
| 6 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes codex agent model pins from toml" | red | passed |
| 7 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints claude host diagnostics when claude is installed" | red | passed |
| 7 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints codex host diagnostics when codex is installed" | red | passed |
| 7 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints cursor host diagnostics when cursor is installed" | red | passed |

## Gaps

None.
