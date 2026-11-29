Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/1120-add-bkit-antigravity-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens" | red | failure: expected GIT_CONFIG_COUNT to be stripped: expected '1' to be undefined |
| 6 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env" | red | failure: expected SHELLOPTS to be stripped: expected 'xtrace' to be undefined |
| 7 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env" | red | failure: expected HTTP_PROXY to be stripped: expected 'http://attacker.invalid:8080' to be undefined |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.test.ts

Found 0 warnings and 0 errors.
Finished in 169ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity

 ❯ .bkit/core/engine/commands/launch.test.ts (45 tests | 3 failed) 37ms
   ✓ loadBkitEnv — .bkit/.env parsing (10)
     ✓ parses a simple key=value 2ms
     ✓ skips blank lines 1ms
     ✓ skips comment lines 1ms
     ✓ strips double-quoted value 1ms
     ✓ strips single-quoted value 1ms
     ✓ does NOT strip mismatched quotes 1ms
     ✓ handles multiple keys 1ms
     ✓ skips lines without '=' 1ms
     ✓ value may contain '=' characters 1ms
     ✓ loads `export KEY=value` lines under KEY 1ms
   ✓ loadBkitEnv — merge .bkit/.env over baseEnv (6)
     ✓ returns copy of baseEnv when .bkit/.env absent 0ms
     ✓ injects keys absent from baseEnv 1ms
     ✓ process.env (baseEnv) wins over file value for same key 1ms
     ✓ injects key when baseEnv has it blank 1ms
     ✓ does not inject blank file values (placeholders stay out) 1ms
     ✓ merged env contains both baseEnv keys and new file keys 1ms
   ✓ resolveBinaryPath — binary path resolution (4)
     ✓ returns error when override path does not exist 1ms
     ✓ returns binPath when override path exists (real file) 1ms
     ✓ opencode uses BKIT_OPENCODE_BIN override 0ms
     ✓ opencode returns binPath when override exists 0ms
   ✓ isAlreadyRunning — process detection (5)
     ✓ returns false for a path that cannot be running (pgrep exit 1) 0ms
     ✓ returns false when pgrep exits 1 with empty stdout 0ms
     ✓ returns true when pgrep exits 0 with non-empty stdout 0ms
     ✓ returns false when pgrep exits 0 but stdout is empty 0ms
     ✓ returns false when spawnSync sets result.error (pgrep absent on non-POSIX) 0ms
   ✓ isOpencodeServerRunning — 2.0 shared server detection (2)
     ✓ probes `opencode serve` by command line, not any process mentioning opencode 0ms
     ✓ returns false when nothing matches 0ms
   ✓ launchApp — exit 1 when binary not found (1)
     ✓ exits non-zero when override binary path does not exist 1ms
   ✓ launchApp — warns but still launches when app already running (5)
     ✓ warns about env but still spawns the app 1ms
     ✓ opencode: names the shared 2.0 background server as the reason env is stale 1ms
     ✓ opencode: warns when only the 2.0 background server runs (desktop app closed) 1ms
     ✓ cursor: never probes for the opencode server 1ms
     ✓ cursor: does NOT mention the opencode background server 1ms
   ✓ launchApp — does NOT use `open -a` (1)
     ✓ spawn is called with binary path directly, never via `open` 2ms
   ✓ launchApp — cursor passes cwd as positional arg (1)
     ✓ cursor spawn includes cwd as first positional arg 1ms
   ✓ launchApp — opencode passes no positional args (1)
     ✓ opencode spawn has empty args array 1ms
   ✓ launchApp — env merge from .bkit/.env (2)
     ✓ spawned process receives tokens from .bkit/.env 1ms
     ✓ does not pass plain `open` as command (asserts direct exec) 1ms
   ✓ launchApp — antigravity launcher (2)
     ✓ resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env 1ms
     ✓ antigravity warns with Cmd+Q when already running without probing opencode serve 1ms
   ❯ launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening (5)
     ✓ launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env 1ms
     ✓ loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env 1ms
     × loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens 4ms
     × loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env 2ms
     × loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening > loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens
AssertionError: expected GIT_CONFIG_COUNT to be stripped: expected '1' to be undefined

- Expected:
undefined

+ Received:
"1"

 ❯ .bkit/core/engine/commands/launch.test.ts:702:75
    700|       "bkit_opencode_bin",
    701|     ]) {
    702|       expect(merged[blockedKey], `expected ${blockedKey} to be strippe…
       |                                                                           ^
    703|     }
    704|     expect(merged["GITHUB_TOKEN"]).toBe("test-github-token");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening > loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env
AssertionError: expected SHELLOPTS to be stripped: expected 'xtrace' to be undefined

- Expected:
undefined

+ Received:
"xtrace"

 ❯ .bkit/core/engine/commands/launch.test.ts:746:75
    744|       "XDG_CONFIG_HOME",
    745|     ]) {
    746|       expect(merged[blockedKey], `expected ${blockedKey} to be strippe…
       |                                                                           ^
    747|     }
    748|     expect(merged["MY_SECRET_TOKEN"]).toBe("keep-me");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening > loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env
AssertionError: expected HTTP_PROXY to be stripped: expected 'http://attacker.invalid:8080' to be undefined

- Expected:
undefined

+ Received:
"http://attacker.invalid:8080"

 ❯ .bkit/core/engine/commands/launch.test.ts:787:83
    785|       "REQUESTS_CA_BUNDLE",
    786|     ]) {
    787|       expect(mergedWithBase[blockedKey], `expected ${blockedKey} to be…
       |                                                                                   ^
    788|     }
    789|     expect(mergedWithBase["HTTPS_PROXY"]).toBe("http://corp.internal:3…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 42 passed (45)
   Start at  23:30:35
   Duration  194ms (tests 39%, setup 23%, import 19%, transform 16%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-kZCFaf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
