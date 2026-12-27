Enforced: true
Verdict: CONCERNS
Gaps: 6
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` "Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold" | red | not passed |
| 13 | `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` "plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny" | red | not passed |
| 14 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "a multi-file shell read containing a secret file logs none of its operands" | red | passed |
| 14 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "the identical multi-file cat .env.example .env retry passes guardrails and ReadGuard" | red | passed |
| 15 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget" | red | not passed |
| 15 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard returns promptly on a wildcard-heavy non-secret filename" | red | not passed |
| 16 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret" | red | not passed |
| 16 | `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` "ReadGuard skips uppercase .env reads as secret files" | red | not passed |
| 17 | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` "a subagent retry logs session and agent separately in retries.jsonl" | red | passed |

## Gaps

- Task 13 `not-green` — "Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold" failure: expected true to be false // Object.is equality — Fixable: true — log: TASK 13: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold` — not-green — Fixable: true
- Task 13 `not-green` — "plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny" failure: expected '{"hookSpecificOutput":{"hookEventName…' to be '' // Object.is equality — Fixable: true — log: TASK 13: `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts` `plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny` — not-green — Fixable: true
- Task 15 `not-green` — "secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget" failure: ***************z: expected 1156.286082999999 to be less than 100 — Fixable: true — log: TASK 15: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget` — not-green — Fixable: true
- Task 15 `not-green` — "ReadGuard returns promptly on a wildcard-heavy non-secret filename" failure: expected 574.1319999999978 to be less than 100 — Fixable: true — log: TASK 15: `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard returns promptly on a wildcard-heavy non-secret filename` — not-green — Fixable: true
- Task 16 `not-green` — "secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret" failure: expected null to be 'env' // Object.is equality — Fixable: true — log: TASK 16: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret` — not-green — Fixable: true
- Task 16 `not-green` — "ReadGuard skips uppercase .env reads as secret files" failure: claude .ENV second read: expected '[bkit ReadGuard] Repeat read in this …' to be '' // Object.is equality — Fixable: true — log: TASK 16: `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ReadGuard skips uppercase .env reads as secret files` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`

```
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 1595ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 1666ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 1428ms
   ✓ shell advice › every gateguard bundle holds what shellTargetBlocks calls 20ms
   ✓ each host exempts only its own plan file 1115ms
   ✓ Antigravity's swarm plan.json write is not held 788ms
   × Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold 117ms
   ✓ a Codex subagent gets its own first-edit checklist 383ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts > Antigravity swarm plan.json outside os.tmpdir is allowed with no checklist hold
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1952:27
    1950|       fs.writeFileSync(plan, "{}\n");
    1951|       const own = await run("antigravity", { file: plan, session: newS…
    1952|       expect(own.blocked).toBe(false);
       |                           ^
    1953|       expect(own.advisory).toBe("");
    1954|     });
 ❯ inEditTierRepo .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1535:12
 ❯ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1945:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 389 passed (390)
   Start at  13:20:15
   Duration  67.84s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8d7Wnv/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts`

```
     ✓ appends the density advisory for a docs/ markdown file 83ms
     ✓ does NOT match a Documents/ ancestor (segment match, not substring) 84ms
     ✓ excludes docs/plans/ (plan template governs those, not the docs register) 92ms
     ✓ does NOT match a docs/ jsonl file below the ledger folder (gated on .md) 97ms
     ✓ matches a nested docs/ tree via segment match (.bkit/shared/docs/architecture.md) 88ms
   ✓ gateguard hook — shell and notebook advice (shared identity) (1)
     ✓ routes Claude notebook and shell targets through shared advice 984ms
   ❯ gateguard hook — host plan file (3)
     ✓ plan-mode write under ~/.claude/plans is not held 237ms
     × plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny 118ms
     ✓ other out-of-repo edits are still held once 268ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts > gateguard hook — host plan file > plan-mode write under ~/.claude/plans is not held when BKIT_GATEGUARD is deny
AssertionError: expected '{"hookSpecificOutput":{"hookEventName…' to be '' // Object.is equality

- Expected
+ Received

+ {"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"[bkit GateGuard] New file `bkit-plan-mode-deny-test.md` this session. Before you add it, confirm each point below, and investigate any you cannot answer:\n- Confirm existing code does not already provide the capability, by searching or reading the code.\n- Confirm existing code cannot be reused or extended to provide the capability, by searching or reading the code.\n- Confirm anything the new code supersedes is deleted rather than left as duplicate work, by checking the removal.\n- Confirm the location and naming fit the project's architecture, topology and standards, by searching or reading the code.\n- Confirm the structures, patterns and conventions follow the closest equivalent files where feasible, by reading the code.\nEvolve existing code first.\nAdvisory: proceed once satisfied."}}

 ❯ .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts:460:32
    458|     });
    459|     expect(planned.status).toBe(0);
    460|     expect(planned.raw.trim()).toBe("");
       |                                ^
    461|     expect(hookOutput(planned)["permissionDecision"]).toBeUndefined();
    462|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 34 passed (35)
   Start at  13:21:25
   Duration  5.81s (tests 97%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Ez3jax/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget
AssertionError: ***************z: expected 1156.286082999999 to be less than 100
 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:2259:48
    2257|     const start = performance.now();
    2258|     expect(secretFileKind(crafted), crafted).toBeNull();
    2259|     expect(performance.now() - start, crafted).toBeLessThan(100);
       |                                                ^
    2260|   }
    2261| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret
AssertionError: expected null to be 'env' // Object.is equality

- Expected:
"env"

+ Received:
null

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:2271:34
    2269|     classifyShell: Classify;
    2270|   };
    2271|   expect(secretFileKind(".ENV")).toBe("env");
       |                                  ^
    2272|   expect(secretFileKind(".Env.local")).toBe("env");
    2273|   expect(secretFileKind("config/.ENV.PRODUCTION")).toBe("env");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 77 passed (79)
   Start at  13:22:35
   Duration  21.65s (tests 99%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-hhno7Z/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts`

```
 ❯ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts:627:39
    625|     });
    626|     expect(out).toBe("");
    627|     expect(performance.now() - start).toBeLessThan(100);
       |                                       ^
    628|   });
    629|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts > readguard parity — secret files and Codex subagents > ReadGuard skips uppercase .env reads as secret files
AssertionError: claude .ENV second read: expected '[bkit ReadGuard] Repeat read in this …' to be '' // Object.is equality

- Expected
+ Received

+ [bkit ReadGuard] Repeat read in this conversation. These lines are unchanged since your last read:
+ - `upper-env-326/.ENV` lines 1-30
+ Use the earlier output instead of reading these lines again.
+ If that output is no longer in your context (summarised, or read by another agent), re-read the lines.
+ Advisory: proceed once satisfied.

 ❯ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts:640:65
    638|       const call: Call = { session, read: { file, start: 1, end: 30 } …
    639|       expect(await run(host, call), `${host} .ENV first read`).toBe(""…
    640|       expect(await run(host, call), `${host} .ENV second read`).toBe("…
       |                                                                 ^
    641|     }
    642|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 143 passed (145)
   Start at  13:21:32
   Duration  30.91s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zP7klL/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
