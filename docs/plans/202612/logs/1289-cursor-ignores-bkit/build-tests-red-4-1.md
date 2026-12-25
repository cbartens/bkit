Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1289-cursor-ignores-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/checks/before/index.test.ts` "caps the unknown Cursor hooks event keys the advisory names" | red | failure: expected 16853 to be less than 1200 |
| 9 | `.bkit/core/engine/checks/before/index.test.ts` "names a Cursor hooks key that trims to a documented event in a form unlike the event" | red | failure: expected '.cursor/hooks.json names an event Cur…' not to contain '`beforeShellExecution`' |
| 9 | `.bkit/core/engine/checks/before/index.test.ts` "names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit" | red | failure: expected '.cursor/hooks.json names an event Cur…' not to contain '`afterFileEdit`' |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/before/index.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1289-cursor-ignores-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/before/index.test.ts

```

## Runner output — `.bkit/core/engine/checks/before/index.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1289-cursor-ignores-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/before/index.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1289-cursor-ignores-bkit

 ❯ .bkit/core/engine/checks/before/index.test.ts (25 tests | 3 failed) 689ms
   ✓ runPreflight (12)
     ✓ returns blockers when package.json is absent 42ms
     ✓ returns blocker malformed-package-json when JSON is invalid 27ms
     ✓ returns no blockers when package.json is valid and git repo exists 15ms
     ✓ deduplicates findings within phase when same id would appear twice 14ms
     ✓ reads the installing version from the package root when run from dist/ (no false downgrade) 188ms
     ✓ reports advisory plan-task-markers-missing for a plan with no task markers 22ms
     ✓ reports advisory bkit-tasks-form-stale when the change form shows another cap 18ms
     ✓ reports the renamed Task form cap advisory through normal preflight 15ms
     ✓ collects build publish advisories into advisories 23ms
     ✓ runPreflight collects bkit-auto-compact-window-invalid into advisories 47ms
     ✓ runPreflight emits bkit-escalate-settings-invalid when escalate setting is invalid 32ms
     ✓ not-git-repo does NOT fire when --core is not requested 24ms
   ❯ runPreflight — Cursor hooks event keys (6)
     ✓ advises on an unknown Cursor hooks event key 23ms
     ✓ no advisory when every Cursor hooks key is documented 33ms
     ✓ keeps an unknown Cursor hooks event key with line breaks on one line of the advisory 27ms
     × caps the unknown Cursor hooks event keys the advisory names 57ms
     × names a Cursor hooks key that trims to a documented event in a form unlike the event 24ms
     × names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit 20ms
   ✓ P3.T7 — detectHooksConfigOverwriteRisk absent (3)
     ✓ detectHooksConfigOverwriteRisk is NOT present in the checks/before/ sources 7ms
     ✓ the checks/before/ sources do not contain detectHooksConfigOverwriteRisk 2ms
     ✓ runPreflight does NOT produce hooks-config-overwrite-risk blockers (Tier-2 handles survival) 21ms
   ✓ dedupeById (4)
     ✓ keeps first occurrence when duplicate ids are present 1ms
     ✓ returns all entries unchanged when all ids are unique 1ms
     ✓ returns empty array for empty input 1ms
     ✓ keeps a single entry unchanged 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/before/index.test.ts > runPreflight — Cursor hooks event keys > caps the unknown Cursor hooks event keys the advisory names
AssertionError: expected 16853 to be less than 1200
 ❯ .bkit/core/engine/checks/before/index.test.ts:266:27
    264|     expect(found).toHaveLength(1);
    265|     for (const text of [found[0]!.detect, found[0]!.action]) {
    266|       expect(text.length).toBeLessThan(1200);
       |                           ^
    267|       expect(text).not.toContain("k199");
    268|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/checks/before/index.test.ts > runPreflight — Cursor hooks event keys > names a Cursor hooks key that trims to a documented event in a form unlike the event
AssertionError: expected '.cursor/hooks.json names an event Cur…' not to contain '`beforeShellExecution`'

Expected: "`beforeShellExecution`"
Received: ".cursor/hooks.json names an event Cursor does not know: `beforeShellExecution`."

 ❯ .bkit/core/engine/checks/before/index.test.ts:275:34
    273|     const found = cursorAdvisories();
    274|     expect(found).toHaveLength(1);
    275|     expect(found[0]!.detect).not.toContain("`beforeShellExecution`");
       |                                  ^
    276|     expect(found[0]!.detect).toContain("beforeShellExecution");
    277|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/checks/before/index.test.ts > runPreflight — Cursor hooks event keys > names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit
AssertionError: expected '.cursor/hooks.json names an event Cur…' not to contain '`afterFileEdit`'

Expected: "`afterFileEdit`"
Received: ".cursor/hooks.json names an event Cursor does not know: `afterFileEdit`."

 ❯ .bkit/core/engine/checks/before/index.test.ts:283:34
    281|     const found = cursorAdvisories();
    282|     expect(found).toHaveLength(1);
    283|     expect(found[0]!.detect).not.toContain("`afterFileEdit`");
       |                                  ^
    284|     expect(found[0]!.detect).toContain("afterFileEdit");
    285|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 22 passed (25)
   Start at  22:07:18
   Duration  2.09s (tests 50%, transform 24%, import 18%, setup 7%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-k1YQyt/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
