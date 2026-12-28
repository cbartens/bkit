Enforced: true
Red: 0
Accepted: 0
Updated: 1
Gaps: 1

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 21 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" | updated | taken over from TASK 9; it existed before the run (`b5595d575`) and passes: the verifier judges its diff — it may add expectations, never remove or loosen one |
| 22 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "every workflow handover and stop exit after switching restores the language server to the repo root" | taken-over | taken over from TASK 16 and passing after its rewrite: changed hands, not proven failing |
| 23 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "bkit's own workflow, prompt and rules text sits exactly at the committed ceilings" | lint | bkit:lint:file exited 1 on `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: fix the test until it lints clean (output below) |

## Gaps

- TASK 23 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "bkit's own workflow, prompt and rules text sits exactly at the committed ceilings" `lint` — bkit:lint:file exited 1 on `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: fix the test until it lints clean (output below)

## Lint output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/templates-content.test.ts

Found 0 warnings and 0 errors.
Finished in 175ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/templates-content.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

(node:70019) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (148 tests) 726ms
   ✓ multi-host Serena and harness ignore templates (12)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 456ms

 Test Files  1 passed (1)
      Tests  148 passed (148)
   Start at  08:57:00
   Duration  1.01s (tests 83%, import 10%, transform 4%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-kGUgaU/junit.xml
```

## Lint output — `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/language-server-switch.test.ts

Found 0 warnings and 0 errors.
Finished in 65ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/language-server-switch.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (3 tests) 6ms

 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  08:57:02
   Duration  155ms (setup 55%, tests 19%, transform 15%, worker 6%, import 5%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-CWbGEu/junit.xml
```

## Lint output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts


  x vitest(no-conditional-in-test): Avoid having conditionals in tests.
      ,-[.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:1145:9]
 1144 |       const op =
 1145 |         mode === "merge" ? git("merge", "-q", "--no-edit", "main") : git("rebase", "-q", "main");
      :         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
 1146 |       expect(op.status).not.toBe(0);
      `----
  help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.

Found 0 warnings and 1 error.
Finished in 75ms on 1 file with 5 rules using 10 threads.
 ELIFECYCLE  Command failed with exit code 1.
```
