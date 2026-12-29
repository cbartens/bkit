Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1288-opencode-v2-plugins-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/install/write.test.ts` "upgraded OpenCode plugins load from a 6.3.0 driver and from an edited driver that imports fileURLToPath" | red | passed |
| 7 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo" | no row | passed |

## Gaps

None.

## Unproven

- Task 7 `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo" — no tests step recorded a red for it (`bkit tests red --group=2`); the owner answers it at the end of the build
