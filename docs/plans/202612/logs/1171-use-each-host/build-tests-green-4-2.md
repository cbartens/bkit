Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1171-use-each-host-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal" | red | passed |
| 12 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand" | red | passed |
| 13 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone" | red | passed |

## Gaps

None.
