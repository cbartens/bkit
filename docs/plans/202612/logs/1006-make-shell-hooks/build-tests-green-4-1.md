Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1006-make-shell-hooks-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry" | red | passed |
| 13 | `.bkit/core/engine/checks/before/files.integration.test.ts` "detectTier2JsonDrift flags missing generated Bash deny and ask rules in .claude/settings.json" | red | passed |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup" | red | passed |
| 15 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ignores unbalanced quotes, closed-stdout redirects, and backgrounded or trailing-pipe shell reads" | red | passed |

## Gaps

None.
