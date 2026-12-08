Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1019-git-rules-shell-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/install/write.test.ts` "an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command" | red | not passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "an edited Codex driver is kept and gets a printed fix" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "an edited Codex driver that already handles hold is kept with no warning" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "removes the retired force-with-lease allow row and keeps the person's entries" | red | passed |
| 6 | `.bkit/core/engine/install/write.test.ts` "shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow" | red | passed |

## Gaps

- Task 6 `not-green` — "an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command" failure: expected '#!/usr/bin/env node\n// bkit-guardrai…' not to contain 'hold' — Fixable: true — log: TASK 6: `.bkit/core/engine/install/write.test.ts` `an unedited 6.2.0 Codex driver is replaced by the whole new file, which denies a held command` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/install/write.test.ts`

```
+   const raw = fs.readFileSync(0, "utf-8");
+   if (raw.trim()) {
+     const result = bkitGuardrails(JSON.parse(raw));
+     if (result) {
+       emit(
+         result.verdict === "deny"
+           ? {
+               hookEventName: "PreToolUse",
+               permissionDecision: "deny",
+               permissionDecisionReason: result.reason,
+             }
+           : // `ask` is parsed-but-unimplemented on Codex; the ask tier is emitted as
+             // advisory context.
+             { hookEventName: "PreToolUse", additionalContext: result.reason },
+       );
+     }
+   }
+ } catch {
+   process.exitCode = 0; // fail open — never block, never error out
+ }
+

 ❯ .bkit/core/engine/install/write.test.ts:381:47
    379|   it("an unedited 6.2.0 Codex driver is replaced by the whole new file…
    380|     const dst = seed();
    381|     expect(fs.readFileSync(dst, "utf-8")).not.toContain("hold");
       |                                               ^
    382|     const { warned, ws } = runWithWarnings(dst);
    383|     const result = fs.readFileSync(dst, "utf-8");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 116 passed (117)
   Start at  09:03:47
   Duration  548ms (tests 65%, setup 12%, import 12%, transform 11%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-oGoRxz/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
