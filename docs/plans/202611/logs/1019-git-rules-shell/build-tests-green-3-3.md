Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1019-git-rules-shell-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/install/write.test.ts` "an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "an edited Codex driver is kept and gets a printed fix" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "an edited Codex driver that already handles hold is kept with no warning" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "removes the retired force-with-lease allow row and keeps the person's entries" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow" | red | passed |

## Gaps

None.
