Enforced: true
Red: 9
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1435-close-remaining-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule" | red | failure: expected './payload' to be undefined |
| 1 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when .bkit is a submodule" | red | failure: expected './payload' to be undefined |
| 1 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case" | red | failure: expected './payload' to be undefined |
| 1 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do" | red | failure: expected './payload' to be undefined |
| 2 | `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked .bkit/.env warning tells the user to check or delete the file before untracking it" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'git rm --cached -- \'.bkit/.env\'' |
| 2 | `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked .bkit link warning names .bkit in the untrack command" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'git rm --cached -- \'.bkit\'' |
| 2 | `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked .bkit submodule warning names .bkit in the untrack command" | red | failure: expected '' to contain 'git rm --cached -- \'.bkit\'' |
| 2 | `.bkit/core/engine/commands/launch.test.ts` "the git-could-not-list warning tells the user what to do next" | red | failure: expected '[bkit] git could not list .bkit, so .…' to match /\bgit status\b/ |
| 2 | `.bkit/core/engine/commands/launch.test.ts` "the untrack command quotes a listed path for the shell" | red | failure: expected './payload' to be undefined |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps

 ❯ .bkit/core/engine/commands/launch.integration.test.ts (13 tests | 7 failed) 7427ms
   ❯ loadBkitEnv with real git (13)
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link 317ms
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks under another letter case 414ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB 379ms
     ✓ loadBkitEnv loads .bkit/.env outside a Git repo 50ms
     ✓ loadBkitEnv loads .bkit/.env in a repo when git is not installed 185ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo 204ms
     × loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule 1362ms
     × loadBkitEnv ignores .bkit/.env when .bkit is a submodule 2386ms
     × loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case 401ms
     × loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do 131ms
     × the tracked .bkit/.env warning tells the user to check or delete the file before untracking it 227ms
     × the tracked .bkit link warning names .bkit in the untrack command 268ms
     × the tracked .bkit submodule warning names .bkit in the untrack command 1090ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git > loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:170:33
    168|     const env = loadBkitEnv(repo, {});
    169|
    170|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    171|     expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
    172|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git > loadBkitEnv ignores .bkit/.env when .bkit is a submodule
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:183:33
    181|     const env = loadBkitEnv(clone, {});
    182|
    183|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    184|     expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor/);
    185|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git > loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:209:35
    207|       const env = loadBkitEnv(repo, {});
    208|
    209|       expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                   ^
    210|       expect(warn.mock.calls.join("\n")).toMatch(/\.bkit\/\.env.*ignor…
    211|     },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git > loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:221:33
    219|     const env = loadBkitEnv(repo, {});
    220|
    221|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    222|     const warning = warn.mock.calls.join("\n");
    223|     expect(warning).toMatch(/\.bkit\/\.env.*ignor/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git > the tracked .bkit/.env warning tells the user to check or delete the file before untracking it
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'git rm --cached -- \'.bkit/.env\''

Expected: "git rm --cached -- '.bkit/.env'"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Run `git rm --cached .bkit/.env` to stop tracking it."

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:240:21
    238|     const warning = warn.mock.calls.join("\n");
    239|     expect(warning).toContain(".bkit/.env is tracked by git");
    240|     expect(warning).toContain("git rm --cached -- '.bkit/.env'");
       |                     ^
    241|     const before = warning.slice(0, warning.indexOf("git rm --cached")…
    242|     expect(before).toMatch(/\bcheck\b/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git > the tracked .bkit link warning names .bkit in the untrack command
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'git rm --cached -- \'.bkit\''

Expected: "git rm --cached -- '.bkit'"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Run `git rm --cached .bkit/.env` to stop tracking it."

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:258:40
    256|     loadBkitEnv(repo, {});
    257|
    258|     expect(warn.mock.calls.join("\n")).toContain("git rm --cached -- '…
       |                                        ^
    259|   });
    260|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git > the tracked .bkit submodule warning names .bkit in the untrack command
AssertionError: expected '' to contain 'git rm --cached -- \'.bkit\''

- Expected
+ Received

- git rm --cached -- '.bkit'

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:267:40
    265|     loadBkitEnv(repo, {});
    266|
    267|     expect(warn.mock.calls.join("\n")).toContain("git rm --cached -- '…
       |                                        ^
    268|   });
    269| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 6 passed (13)
   Start at  17:37:51
   Duration  8.80s (tests 93%, transform 5%, setup 2%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-U1WIE2/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.test.ts

```

## Runner output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps

 ❯ .bkit/core/engine/commands/launch.test.ts (50 tests | 2 failed) 151ms
   ✓ loadBkitEnv — .bkit/.env parsing (12)
     ✓ parses a simple key=value 6ms
     ✓ skips blank lines 2ms
     ✓ skips comment lines 4ms
     ✓ strips double-quoted value 2ms
     ✓ strips single-quoted value 2ms
     ✓ leaves out a key whose quote never closes and names it, never its value 3ms
     ✓ says nothing about an unclosed quote for a key the shell already sets 2ms
     ✓ loads a quoted value over several lines and drops a trailing comment 2ms
     ✓ handles multiple keys 3ms
     ✓ skips lines without '=' 3ms
     ✓ value may contain '=' characters 4ms
     ✓ loads `export KEY=value` lines under KEY 2ms
   ✓ loadBkitEnv — merge .bkit/.env over baseEnv (7)
     ✓ returns copy of baseEnv when .bkit/.env absent 1ms
     ✓ injects keys absent from baseEnv 2ms
     ✓ process.env (baseEnv) wins over file value for same key 4ms
     ✓ loadBkitEnv applies the .bkit/.env value of a key the shell sets to an empty string 3ms
     ✓ injects key when baseEnv has it blank 3ms
     ✓ does not inject blank file values (placeholders stay out) 2ms
     ✓ merged env contains both baseEnv keys and new file keys 1ms
   ✓ resolveBinaryPath — binary path resolution (4)
     ✓ returns error when override path does not exist 2ms
     ✓ returns binPath when override path exists (real file) 3ms
     ✓ opencode uses BKIT_OPENCODE_BIN override 4ms
     ✓ opencode returns binPath when override exists 1ms
   ✓ isAlreadyRunning — process detection (5)
     ✓ returns false for a path that cannot be running (pgrep exit 1) 1ms
     ✓ returns false when pgrep exits 1 with empty stdout 2ms
     ✓ returns true when pgrep exits 0 with non-empty stdout 1ms
     ✓ returns false when pgrep exits 0 but stdout is empty 1ms
     ✓ returns false when spawnSync sets result.error (pgrep absent on non-POSIX) 2ms
   ✓ isOpencodeServerRunning — 2.0 shared server detection (2)
     ✓ probes `opencode serve` by command line, not any process mentioning opencode 2ms
     ✓ returns false when nothing matches 1ms
   ✓ launchApp — exit 1 when binary not found (1)
     ✓ exits non-zero when override binary path does not exist 3ms
   ✓ launchApp — warns but still launches when app already running (5)
     ✓ warns about env but still spawns the app 2ms
     ✓ opencode: names the shared 2.0 background server as the reason env is stale 2ms
     ✓ opencode: warns when only the 2.0 background server runs (desktop app closed) 2ms
     ✓ cursor: never probes for the opencode server 2ms
     ✓ cursor: does NOT mention the opencode background server 2ms
   ✓ launchApp — does NOT use `open -a` (1)
     ✓ spawn is called with binary path directly, never via `open` 2ms
   ✓ launchApp — cursor passes cwd as positional arg (1)
     ✓ cursor spawn includes cwd as first positional arg 4ms
   ✓ launchApp — opencode passes no positional args (1)
     ✓ opencode spawn has empty args array 3ms
   ✓ launchApp — env merge from .bkit/.env (2)
     ✓ spawned process receives tokens from .bkit/.env 6ms
     ✓ does not pass plain `open` as command (asserts direct exec) 2ms
   ✓ launchApp — antigravity launcher (2)
     ✓ resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env 4ms
     ✓ antigravity warns with Cmd+Q when already running without probing opencode serve 4ms
   ✓ launchApp and loadBkitEnv — every .bkit/.env key reaches the launched program (3)
     ✓ loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env 2ms
     ✓ launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins 6ms
     ✓ launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env 4ms
   ❯ launchApp and loadBkitEnv — a .bkit/.env that git tracks is not the user's own file (4)
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks and says so 3ms
     ✓ launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names 3ms
     × the git-could-not-list warning tells the user what to do next 13ms
     × the untrack command quotes a listed path for the shell 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — a .bkit/.env that git tracks is not the user's own file > the git-could-not-list warning tells the user what to do next
AssertionError: expected '[bkit] git could not list .bkit, so .…' to match /\bgit status\b/

- Expected:
/\bgit status\b/

+ Received:
"[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. Cause: git ls-files exit status 128"

 ❯ .bkit/core/engine/commands/launch.test.ts:715:22
    713|     expect(merged["BKIT_CURSOR_BIN"]).toBeUndefined();
    714|     expect(output()).toContain("git ls-files exit status 128");
    715|     expect(output()).toMatch(/\bgit status\b/);
       |                      ^
    716|     expect(output()).toMatch(/\bfix\b/i);
    717|     expect(output()).toMatch(/\bagain\b/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — a .bkit/.env that git tracks is not the user's own file > the untrack command quotes a listed path for the shell
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ .bkit/core/engine/commands/launch.test.ts:731:39
    729|     const merged = loadBkitEnv(tmpDir, {});
    730|
    731|     expect(merged["BKIT_CURSOR_BIN"]).toBeUndefined();
       |                                       ^
    732|     expect(output()).toContain("git rm --cached -- 'it'\\''s $(touch p…
    733|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 48 passed (50)
   Start at  17:38:05
   Duration  1.10s (tests 35%, transform 26%, setup 20%, import 18%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-D0J3iV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
