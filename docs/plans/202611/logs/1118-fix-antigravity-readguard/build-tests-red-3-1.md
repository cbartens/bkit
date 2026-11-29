Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/1118-fix-antigravity-readguard-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "fails open within timeout when a retry lock cannot be broken" | red | failure: expected Error: spawnSync node ETIMEDOUT { …(5) } to be undefined |
| 9 | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` "preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard" | red | failure: expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 125ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard

stdout | .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts (27 tests | 2 failed) 5580ms
   ✓ antigravity hooks.json — guardrails registration (1)
     ✓ registers bkit-guardrails.cjs on view_file, read_file and run_command 1ms
   ✓ antigravity guardrails.cjs — secret-file reads (view_file + read_file) (6)
     ✓ view_file (3)
       ✓ denies private-key material every time 118ms
       ✓ hands env / secrets files to Antigravity's own approval prompt 69ms
       ✓ allows ordinary files and the documented .env.example 47ms
     ✓ read_file (3)
       ✓ denies private-key material every time 114ms
       ✓ hands env / secrets files to Antigravity's own approval prompt 70ms
       ✓ allows ordinary files and the documented .env.example 47ms
   ✓ antigravity guardrails.cjs — Antigravity contract (8)
     ✓ denies the deny tier every time 70ms
     ✓ hands the ask tier to Antigravity's own approval prompt 23ms
     ✓ hands a shell read of a secret file to Antigravity's own approval prompt 24ms
     ✓ delivers an advisory tier by denying once; the identical retry passes 48ms
     ✓ preserves stronger shell decisions and compound advice 197ms
     ✓ Antigravity does not hold node dist/cli.js --version 48ms
     ✓ allows ordinary commands and other tools 50ms
     ✓ fails open on malformed stdin 22ms
   ✓ antigravity guardrails.cjs — network allowlist from the plugin dir (3)
     ✓ allows an allowlisted host when the hook runs in the plugin dir 51ms
     ✓ allows an allowlisted host from the payload's workspace when cwd is outside the repo 23ms
     ✓ still blocks an undeclared host once with the fetch advisory 26ms
   ❯ antigravity gateguard — multi-replace, shell targets and retry transport (9)
     ✓ routes Antigravity multi-replace and shell targets 163ms
     ✓ leaves Antigravity targets eligible when retry transport cannot deliver 90ms
     ✓ allows parallel adviseOnce retries without ping-ponging 1211ms
     ✓ uses top-level payload.cwd when args.Cwd is absent 149ms
     ✓ persists and consumes all digests when parallel hook processes run concurrently 298ms
     ✓ recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file 436ms
     ✓ recovers adviseOnce advisories after a corrupt retry file fails open once 146ms
     × fails open within timeout when a retry lock cannot be broken 2007ms
     × preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard 25ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts > antigravity gateguard — multi-replace, shell targets and retry transport > fails open within timeout when a retry lock cannot be broken
AssertionError: expected Error: spawnSync node ETIMEDOUT { …(5) } to be undefined

- Expected:
undefined

+ Received:
Error {
  "message": "spawnSync node ETIMEDOUT",
  "errno": -60,
  "code": "ETIMEDOUT",
  "syscall": "spawnSync node",
  "path": "node",
  "spawnargs": [
    "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-hooks-tmp-maVRaf/bkit-gr-antigravity-k2RyO1/guardrails.cjs",
  ],
}

 ❯ runTimed .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:757:25
    755|         env: { ...process.env, BKIT_GATEGUARD: undefined, ...env },
    756|       });
    757|       expect(res.error).toBeUndefined();
       |                         ^
    758|       expect(res.status).toBe(0);
    759|       return JSON.parse(res.stdout.trim()) as { decision?: string; rea…
 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:814:14

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts > antigravity gateguard — multi-replace, shell targets and retry transport > preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:925:42
    923|         expect(first.reason).toContain("[bkit GateGuard]");
    924|         expect(first.reason).toContain(path.basename(target));
    925|         expect(fs.existsSync(retryFile)).toBe(true);
       |                                          ^
    926|
    927|         const digests = JSON.parse(fs.readFileSync(retryFile, "utf-8")…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 25 passed (27)
   Start at  19:32:06
   Duration  5.69s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-yeCGcn/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
