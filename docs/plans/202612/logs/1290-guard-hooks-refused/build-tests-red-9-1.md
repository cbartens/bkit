Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 9, attempt 1

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 29 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" | taken-over | taken over from TASK 24 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

Found 0 warnings and 0 errors.
Finished in 262ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (83 tests) 12048ms
   ✓ decisions apply --by=owner asks on Claude, Cursor and Antigravity in every mode, and a managed run refuses it on Codex and OpenCode without proof of a prompt 1907ms
   ✓ "$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner 1130ms
   ✓ an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own 789ms
   ✓ on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command 383ms
   ✓ a managed run on Codex leaves the owner answer to the host prompt when the reviewer is user 317ms
   ✓ a managed run on OpenCode leaves the owner answer to the host prompt only when the bkit policy is present 468ms
   ✓ a managed run on OpenCode refuses the owner answer when a higher-ranked config allows auto-approval 826ms
   ✓ on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command 488ms
   ✓ every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path 3051ms
   ✓ the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree 463ms

 Test Files  1 passed (1)
      Tests  83 passed (83)
   Start at  22:35:18
   Duration  12.66s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Jd1bxw/junit.xml
```
