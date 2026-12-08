Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1172-word-agent-instructions-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "hook and engine sources never say an agent gets around or past a check" | red | failure: expected [ Array(1) ] to deeply equal [] |
| 6 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "engine sources never call a refused input forged or smuggled" | red | failure: expected [ …(2) ] to deeply equal [] |
| 7 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "installed copies in this checkout carry none of the swept phrases" | red | failure: expected [ …(5) ] to deeply equal [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1172-word-agent-instructions
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/agent-wording.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1172-word-agent-instructions
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/agent-wording.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1172-word-agent-instructions

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts (9 tests | 3 failed) 374ms
   ❯ agent wording (9)
     ✓ markdown sources never say an agent gets around or past a check 65ms
     ✓ the Edit tools rule still keeps file edits on the edit and write tools 18ms
     ✓ markdown sources never call inline subagent work fake or not compliance 22ms
     ✓ the instructions register names no rule, clause or tag no-fake-subagents 9ms
     ✓ markdown sources never say recovery bypasses a gate 18ms
     ✓ bkit docs never call an agent's action faked, fabricated or tampered 21ms
     × hook and engine sources never say an agent gets around or past a check 77ms
     × engine sources never call a refused input forged or smuggled 38ms
     × installed copies in this checkout carry none of the swept phrases 106ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent wording > hook and engine sources never say an agent gets around or past a check
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/hooks/guardrails-shell.js:469: \"Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.\",",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:243:18
    241|       HOOK_GET_AROUND_EXEMPT,
    242|     );
    243|     expect(hits).toEqual([]);
       |                  ^
    244|   });
    245|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent wording > engine sources never call a refused input forged or smuggled
AssertionError: expected [ …(2) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/engine/commands/lib.ts:767: * Resolve `--invocation` against the outbox and refuse (exit 2) a forged, unissued,",
+   ".bkit/core/engine/commands/install/install.ts:149: * smuggle an unsupported provider into the render path.",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:251:18
    249|       findHits(engine, p, UNTRUSTED_FENCE_EXEMPT),
    250|     );
    251|     expect(hits).toEqual([]);
       |                  ^
    252|   });
    253|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > agent wording > installed copies in this checkout carry none of the swept phrases
AssertionError: expected [ …(5) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".agents/plugins/bkit/hooks/bkit-guardrails.cjs:2562: \"Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.\",",
+   ".claude/hooks/bkit-guardrails.cjs:2563: \"Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.\",",
+   ".codex/hooks/bkit-guardrails.cjs:2561: \"Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.\",",
+   ".cursor/hooks/bkit-guardrails.cjs:2551: \"Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.\",",
+   ".opencode/plugin/bkit-guardrails.js:2033: \"Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them.\",",
+ ]

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:263:18
    261|     const sources = installedSources();
    262|     const hits = patterns.flatMap((p) => findHits(sources, p, GET_AROU…
    263|     expect(hits).toEqual([]);
       |                  ^
    264|   });
    265| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 6 passed (9)
   Start at  20:06:14
   Duration  644ms (tests 85%, setup 9%, transform 3%, import 2%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-y0FDYI/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
