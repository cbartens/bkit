Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the shipped Claude settings carry no ask rule" | red | passed |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the shipped OpenCode config carries no ask entry" | red | passed |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool" | red | not passed |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs" | red | passed |
| 14 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune › upgrade prunes the v6.2.0 Claude ask entries" | red | passed |
| 14 | `.bkit/core/engine/install/write.test.ts` "retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask" | red | passed |
| 14 | `.bkit/core/engine/install/write.test.ts` "no retired value is in the shipped .bkit/shared/.claude/settings.json at its path" | red | passed |
| 14 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired permission.bash keys › prunes the retired OpenCode ask entries" | red | passed |
| 14 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — the shipped config holds no sudo, curl, wget or webfetch ask" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` "bkit guard retries › lists the retry lines since the given time" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` "bkit guard retries › appends one friction row per rule with the count of new retries" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` "bkit guard retries › a second roll-up over the same retries raises no count" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` "bkit guard retries › two roll-ups at once count each retry once" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` "bkit guard retries › a bad --since exits 2 and rolls nothing up" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/guard.integration.test.ts` "bkit guard retries › never writes command text into .bkit/friction.jsonl" | red | passed |
| 16 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › drops git asks the tiers cover from .claude/settings.local.json" | red-not-loaded | passed |
| 16 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › moves stack-specific shell asks to bkit.guard.production" | red-not-loaded | passed |
| 16 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › rewrites Codex prompt rules and OpenCode local asks" | red-not-loaded | passed |
| 16 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › a second run changes nothing" | red-not-loaded | passed |
| 16 | `.bkit/core/engine/install/local-asks.test.ts` "migrateLocalAsks › a dry run writes nothing and returns every moved and kept entry" | red-not-loaded | passed |
| 16 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "#1143 — upgrade migrates a 6.2.0 local-ask shape" | red | passed |
| 16 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver" | red | passed |

## Gaps

- Task 14 `not-green` — "shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool" failure: refused-once command: npm publish: expected 'deny' to be 'allow' // Object.is equality — Fixable: true — log: TASK 14: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/install/shell-permissions.test.ts`

```

 ❯ .bkit/core/engine/install/shell-permissions.test.ts (8 tests | 1 failed) 51ms
   ✓ shell-permissions (2)
     ✓ shared settings templates contain no hand-written destructive or ask shell globs 1ms
     ✓ generated Claude and OpenCode shell patterns match classifyShell and fail on table drift 22ms
   ✓ shell-permissions — short-flag force push ordering (1)
     ✓ generated OpenCode permission.bash denies git push -fu combined with --force-with-lease 9ms
   ✓ shell-permissions — delimited home-root globs (1)
     ✓ generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup 8ms
   ✓ shell-permissions › the shipped Claude settings carry no ask rule 0ms
   ✓ shell-permissions › the shipped OpenCode config carries no ask entry 0ms
   × shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool 3ms
   ✓ shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/shell-permissions.test.ts > shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool
AssertionError: refused-once command: npm publish: expected 'deny' to be 'allow' // Object.is equality

Expected: "allow"
Received: "deny"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:215:77
    213|   ];
    214|   for (const cmd of refusedOnce) {
    215|     expect(evaluateClaudeBash(claude, cmd), `refused-once command: ${c…
       |                                                                             ^
    216|   }
    217|   const hard = [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  13:29:10
   Duration  143ms (tests 66%, setup 24%, transform 6%, import 2%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-R5tgc5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
