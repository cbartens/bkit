Enforced: true
Red: 13
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env" | red | failure: expected undefined to be 'http://corp.internal:3128' // Object.is equality |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins" | red | failure: expected '/Applications/Cursor.app/Contents/Mac…' to be '/var/folders/td/lj74ml2d0jz3thjqszy13…' // Object.is equality |
| 1 | `.bkit/core/engine/commands/launch.test.ts` "launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env" | red | failure: expected "vi.fn()" to not be called at all, but actually been called 1 times Received: 1st vi.fn() call: Array [ "/Applications/Cursor.app/Contents/MacOS/Cursor", Array [ "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-test-7lQ4uv", ], Object { "cwd": "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-test-7lQ4uv", "detached": true, "env": [Object], "stdio": "ignore", }, ] Number of calls: 1 |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "reads a symlinked .mcp.json and a config under a symlinked folder" | red | failure: expected [] to deep equally contain { file: '.mcp.json', …(2) } |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "lists a plugin folder whose name has a space or a leading dot" | red | failure: expected [] to include '.agents/plugins/my plugin/mcp_config.…' |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals" | red | failure: expected '[bkit-tests] running pnpm bkit:gate:s…' not to contain 'refusing to traverse symlinked' |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base accepts --out under a linked folder and keeps its accident refusals" | red | failure: expected '[bkit-tests] refusing to traverse sym…' not to contain 'refusing to traverse symlinked' |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync writes --sentinel under a linked folder inside the repository" | red | failure: expected '[bkit-branches] --sentinel linked-log…' not to contain 'must not traverse a symlink or non-fi…' |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync reports a failed --sentinel write as sentinelError and keeps its exit code" | red | failure: expected 'undefined' to be 'string' // Object.is equality |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line" | red | failure: expected [ …(15) ] to deeply equal [ Array(1) ] |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" | red | failure: expected [] to deeply equal [ 'adds a row' ] |
| 5 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist" | red | failure: [bkit-steps] bkit steps finish --step=build-plan-tests --group=1 is refused: group 1's planned tests are already proven red with no subsequent build-plan-verify Loosened restore : expected 2 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11" | red | failure: expected 0 to be greater than 0 |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.test.ts

```

## Runner output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

stdout | .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — every .bkit/.env key reaches the launched program > launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env
[bkit] Launched cursor with environment from .bkit/.env

 ❯ .bkit/core/engine/commands/launch.test.ts (48 tests | 3 failed) 110ms
   ✓ loadBkitEnv — .bkit/.env parsing (10)
     ✓ parses a simple key=value 6ms
     ✓ skips blank lines 2ms
     ✓ skips comment lines 2ms
     ✓ strips double-quoted value 2ms
     ✓ strips single-quoted value 2ms
     ✓ does NOT strip mismatched quotes 1ms
     ✓ handles multiple keys 1ms
     ✓ skips lines without '=' 1ms
     ✓ value may contain '=' characters 1ms
     ✓ loads `export KEY=value` lines under KEY 1ms
   ✓ loadBkitEnv — merge .bkit/.env over baseEnv (6)
     ✓ returns copy of baseEnv when .bkit/.env absent 1ms
     ✓ injects keys absent from baseEnv 1ms
     ✓ process.env (baseEnv) wins over file value for same key 1ms
     ✓ injects key when baseEnv has it blank 1ms
     ✓ does not inject blank file values (placeholders stay out) 2ms
     ✓ merged env contains both baseEnv keys and new file keys 2ms
   ✓ resolveBinaryPath — binary path resolution (4)
     ✓ returns error when override path does not exist 2ms
     ✓ returns binPath when override path exists (real file) 1ms
     ✓ opencode uses BKIT_OPENCODE_BIN override 1ms
     ✓ opencode returns binPath when override exists 1ms
   ✓ isAlreadyRunning — process detection (5)
     ✓ returns false for a path that cannot be running (pgrep exit 1) 1ms
     ✓ returns false when pgrep exits 1 with empty stdout 0ms
     ✓ returns true when pgrep exits 0 with non-empty stdout 0ms
     ✓ returns false when pgrep exits 0 but stdout is empty 0ms
     ✓ returns false when spawnSync sets result.error (pgrep absent on non-POSIX) 0ms
   ✓ isOpencodeServerRunning — 2.0 shared server detection (2)
     ✓ probes `opencode serve` by command line, not any process mentioning opencode 1ms
     ✓ returns false when nothing matches 1ms
   ✓ launchApp — exit 1 when binary not found (1)
     ✓ exits non-zero when override binary path does not exist 2ms
   ✓ launchApp — warns but still launches when app already running (5)
     ✓ warns about env but still spawns the app 3ms
     ✓ opencode: names the shared 2.0 background server as the reason env is stale 2ms
     ✓ opencode: warns when only the 2.0 background server runs (desktop app closed) 3ms
     ✓ cursor: never probes for the opencode server 2ms
     ✓ cursor: does NOT mention the opencode background server 2ms
   ✓ launchApp — does NOT use `open -a` (1)
     ✓ spawn is called with binary path directly, never via `open` 3ms
   ✓ launchApp — cursor passes cwd as positional arg (1)
     ✓ cursor spawn includes cwd as first positional arg 3ms
   ✓ launchApp — opencode passes no positional args (1)
     ✓ opencode spawn has empty args array 2ms
   ✓ launchApp — env merge from .bkit/.env (2)
     ✓ spawned process receives tokens from .bkit/.env 3ms
     ✓ does not pass plain `open` as command (asserts direct exec) 2ms
   ✓ launchApp — antigravity launcher (2)
     ✓ resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env 4ms
     ✓ antigravity warns with Cmd+Q when already running without probing opencode serve 4ms
   ✓ launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening (5)
     ✓ launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env 4ms
     ✓ loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env 2ms
     ✓ loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens 2ms
     ✓ loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env 2ms
     ✓ loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env 2ms
   ❯ launchApp and loadBkitEnv — every .bkit/.env key reaches the launched program (3)
     × loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env 10ms
     × launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins 7ms
     × launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — every .bkit/.env key reaches the launched program > loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env
AssertionError: expected undefined to be 'http://corp.internal:3128' // Object.is equality

- Expected:
"http://corp.internal:3128"

+ Received:
undefined

 ❯ .bkit/core/engine/commands/launch.test.ts:816:35
    814|     const merged = loadBkitEnv(tmpDir, {});
    815|
    816|     expect(merged["HTTPS_PROXY"]).toBe("http://corp.internal:3128");
       |                                   ^
    817|     expect(merged["NODE_EXTRA_CA_CERTS"]).toBe("/etc/ssl/corp-ca.pem");
    818|     expect(merged["GIT_AUTHOR_NAME"]).toBe("Honest Dev");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — every .bkit/.env key reaches the launched program > launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins
AssertionError: expected '/Applications/Cursor.app/Contents/Mac…' to be '/var/folders/td/lj74ml2d0jz3thjqszy13…' // Object.is equality

Expected: "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-test-ovjx8p/file-cursor"
Received: "/Applications/Cursor.app/Contents/MacOS/Cursor"

 ❯ .bkit/core/engine/commands/launch.test.ts:832:43
    830|       await launchApp("cursor", tmpDir);
    831|       expect(mockSpawn).toHaveBeenCalledTimes(1);
    832|       expect(mockSpawn.mock.calls[0]![0]).toBe(fileBin);
       |                                           ^
    833|
    834|       mockSpawn.mockClear();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — every .bkit/.env key reaches the launched program > launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env
AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times

Received:

  1st vi.fn() call:

    Array [
      "/Applications/Cursor.app/Contents/MacOS/Cursor",
      Array [
        "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-test-7lQ4uv",
      ],
      Object {
        "cwd": "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-test-7lQ4uv",
        "detached": true,
        "env": [Object],
        "stdio": "ignore",
      },
    ]


Number of calls: 1

 ❯ .bkit/core/engine/commands/launch.test.ts:850:29
    848|     try {
    849|       const errors = await withExit(() => launchApp("cursor", tmpDir));
    850|       expect(mockSpawn).not.toHaveBeenCalled();
       |                             ^
    851|       expect(errors).toMatch(/not found/i);
    852|       expect(errors).toContain("/missing/Cursor");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 45 passed (48)
   Start at  15:07:50
   Duration  580ms (tests 43%, setup 23%, import 16%, transform 16%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8wvkCb/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/detect.test.ts

```

## Runner output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/detect.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/checks/tips/detect.test.ts (61 tests | 2 failed) 575ms
   ✓ listMcpServers (10)
     ✓ reads every host encoding 13ms
     ✓ skips malformed JSON instead of throwing 4ms
     ✓ reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers 7ms
     ✓ honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers 6ms
     ✓ skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments 8ms
     ✓ skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink 12ms
     ✓ ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments 3ms
     ✓ fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml 15ms
     ✓ fails open when .agents/plugins or a plugin directory is unreadable 15ms
     ✓ listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd 30ms
   ❯ listMcpServers — linked files and plugin folder names (2)
     × reads a symlinked .mcp.json and a config under a symlinked folder 17ms
     × lists a plugin folder whose name has a space or a leading dot 19ms
   ✓ unlockedMcpServers (4)
     ✓ flags account-wide URLs of lockable services 5ms
     ✓ passes URLs locked to one project 10ms
     ✓ flags an org-only Sentry URL 3ms
     ✓ flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs 19ms
   ✓ missingMcpHosts (3)
     ✓ missingMcpHosts reports only installed hosts that lack the server 32ms
     ✓ missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json 21ms
     ✓ missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server 14ms
   ✓ codexUnapprovedMcpServers (9)
     ✓ codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve" 9ms
     ✓ codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it 12ms
     ✓ codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers 16ms
     ✓ tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers 50ms
     ✓ parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml 4ms
     ✓ decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml 20ms
     ✓ tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table 7ms
     ✓ parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions 8ms
     ✓ parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets 24ms
   ✓ claudeSettingsHas (2)
     ✓ reads the shared and the personal settings file 6ms
     ✓ counts an explicit false as set 13ms
   ✓ codexTopLevelHas (3)
     ✓ accepts the key above the first table header 4ms
     ✓ rejects the key inside a table, where Codex ignores it 28ms
     ✓ is false with no config file 1ms
   ✓ hasLintStagedConfig (3)
     ✓ accepts a config file or the package.json key 5ms
     ✓ accepts .lintstagedrc.json 5ms
     ✓ hasLintStagedConfig is true for every config name lint-staged 17 reads 20ms
   ✓ hasJsTestRunner (4)
     ✓ accepts vitest under devDependencies 2ms
     ✓ accepts jest under dependencies 2ms
     ✓ accepts vitest under peerDependencies 3ms
     ✓ rejects other dependencies, including names that merely contain a runner's 5ms
   ✓ hasTestLinter (11)
     ✓ is false for a bare repo and for an ESLint config that names no test plugin 4ms
     ✓ accepts the Oxlint config .oxlintrc.json 2ms
     ✓ accepts the Oxlint config oxlint.config.ts 2ms
     ✓ accepts the Oxlint config oxlint.config.mjs 2ms
     ✓ accepts oxlint as a dependency 2ms
     ✓ accepts the ESLint config eslint.config.js naming a test plugin 3ms
     ✓ accepts the ESLint config eslint.config.mjs naming a test plugin 2ms
     ✓ accepts the ESLint config .eslintrc.json naming a test plugin 2ms
     ✓ accepts the ESLint config .eslintrc.cjs naming a test plugin 2ms
     ✓ accepts a package.json eslintConfig naming a test plugin 6ms
     ✓ rejects a package.json eslintConfig naming none 7ms
   ✓ readsBkitText (8)
     ✓ finds .claude/hooks/bkit-cloud-bootstrap.sh reading bkit output without --json 3ms
     ✓ finds scripts/cleanup/bkit-disk-prune.mjs reading bkit output without --json 3ms
     ✓ finds .github/workflows/ci.yml reading bkit output without --json 3ms
     ✓ finds .husky/pre-push reading bkit output without --json 4ms
     ✓ leaves .claude/hooks/bkit-cloud-bootstrap.sh alone 2ms
     ✓ leaves scripts/cleanup/bkit-disk-prune.mjs alone 2ms
     ✓ leaves .husky/pre-push alone 3ms
     ✓ leaves scripts/x/node_modules/y.mjs alone 3ms
   ✓ hasUnsharedFriction (2)
     ✓ hasUnsharedFriction counts a friction winner with no status 3ms
     ✓ does not count a friction winner whose newer row is TRIAGED 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers — linked files and plugin folder names > reads a symlinked .mcp.json and a config under a symlinked folder
AssertionError: expected [] to deep equally contain { file: '.mcp.json', …(2) }

- Expected:
{
  "file": ".mcp.json",
  "name": "serena",
  "url": null,
}

+ Received:
[]

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:565:21
    563|
    564|     const servers = listMcpServers(cwd);
    565|     expect(servers).toContainEqual({ file: ".mcp.json", name: "serena"…
       |                     ^
    566|     expect(servers).toContainEqual({ file: ".cursor/mcp.json", name: "…
    567|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers — linked files and plugin folder names > lists a plugin folder whose name has a space or a leading dot
AssertionError: expected [] to include '.agents/plugins/my plugin/mcp_config.…'
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:579:19
    577|
    578|     const files = listMcpServers(cwd).map((entry) => entry.file);
    579|     expect(files).toContain(".agents/plugins/my plugin/mcp_config.json…
       |                   ^
    580|     expect(files).toContain(".agents/plugins/.hidden/mcp_config.json");
    581|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 59 passed (61)
   Start at  15:07:54
   Duration  1.08s (tests 75%, import 8%, transform 8%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-GR2Mep/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (284 tests | 2 failed) 131912ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2434ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 46ms
     ✓ helper budget charges held places running work and unknown observations 48ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 36ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 40ms
   ✓ helper progress charges an unknown holder matching its verified waiter 81ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 264ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 295ms
     ✓ expires a persisted helper when the Darwin boot session changes 303ms
     ✓ expires conservatively for unreadable Darwin identity null 298ms
     ✓ expires conservatively for unreadable Darwin identity "" 321ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 298ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 60ms
     ✓ records the selected run's failed job count 60ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 58ms
     ✓ runs local gates only after current-generation remediation or soak 1324ms
     ✓ rejects CI rounds without active matching debug selection 156ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 31ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 64ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 74ms
     ✓ no package.json, no scripts, or unparseable -> null 144ms
     ✓ debug's live-first chain stops at the deepest declared tier 75ms
     ✓ with no e2e gate, debug runs the integration gate build runs 69ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 541ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 503ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 34ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 437ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 480ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 473ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 464ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 485ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 199ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 78ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 129ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 373ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 659ms
     ✓ --gate and --log are required 36ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 495ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 497ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 485ms
     ✓ PASS is 0 failures with or without reports 668ms
     ✓ clears a previous attempt's reports before the gate runs 465ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 538ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 712ms
     ✓ a log under the outbox is named main-checkout relative in the record 1170ms
     ✓ a log small enough is copied whole: not clamped, raw null 511ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 509ms
     ✓ --artifact needs --fid and --step 44ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1518ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 677ms
     ✓ numbers runs within the workflow's active run and per step 1420ms
     ✓ tests run --file records the tested snapshot on its test-run row 608ms
     ✓ a FAIL test-run row records each failing case as file and name 799ms
     ✓ a PASS test-run row records no failed tests 1685ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 720ms
     ✓ without --file no row is written and the output carries row null 485ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 57ms
     ✓ preserves the formal result when local evidence capture is unavailable 1423ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1249ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 806ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 375ms
     ✓ the nothing-to-run row records the tested snapshot 407ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 347ms
     ✓ an empty selection whose raw log cannot be written records no PASS 358ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1463ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1340ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1760ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1231ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1067ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 349ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1098ms
     ✓ changed-since refuses a sha that names no commit 282ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 884ms
     ✓ a deleted file that no file mentions passes and the log says so 520ms
     ✓ a failed importer search runs the whole check 807ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1164ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 313ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1253ms
   ❯ bkit tests run — targets under a linked folder (1)
     × tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 895ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1019ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 765ms
     ✓ a failing required push gate leaves the failed marker 723ms
     ✓ uncommitted code blocks the receipt until it is committed 1301ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 678ms
     ✓ only the required push gate records a receipt 902ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 814ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 34ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 32ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 43ms
     ✓ keeps each case's classname and file attribute 40ms
     ✓ no testcase elements -> empty 40ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 52ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 46ms
     ✓ state: no report (misspelled path) 42ms
     ✓ state: load error named after the file 42ms
     ✓ state: zero tests 49ms
     ✓ state: the named test passed (code written first) 42ms
     ✓ state: the named test skipped (filter matched nothing) 43ms
     ✓ state: other tests only 36ms
     ✓ a name only matches whole trailing segments 37ms
     ✓ green needs every case of the named test to pass 36ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 38ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 36ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 53ms
     ✓ narrows to one group's tasks 41ms
     ✓ reads no task from old-format task lines 40ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 41ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 35ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 33ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 34ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 34ms
     ✓ lockBaselines follows a takeover chain to the newest lines 32ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 38ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 39ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 41ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 50ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 54ms
     ✓ refuses a task that depends on itself 39ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 41ms
     ✓ reads a CRLF plan's Reuse Inventory 93ms
     ✓ flags adjacent unticked groups that fit in one group 47ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 43ms
     ✓ ignores packing when an adjacent group has completed tasks 39ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 47ms
     ✓ the change-shape example in trackers.md parses 41ms
     ✓ change issue form example passes plan-check 63ms
     ✓ trackers.md change example shows every task field 44ms
     ✓ the shipped task form shows every plan cap with its settings default 37ms
     ✓ this repo's change form shows every plan cap with its settings default 34ms
     ✓ trackers.md shows each plan cap it names with its settings default 44ms
     ✓ README.md shows each plan cap it names with its settings default 42ms
     ✓ this repo's change form shows the caps this repo's package.json sets 72ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 156ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 124ms
     ✓ states the caps the template and workflows doc name 39ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 69ms
     ✓ plan-check refuses a task without DONE WHEN 123ms
     ✓ plan-check refuses DEPENDS ON a later group 166ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 174ms
     ✓ plan-check matches a Markdown heading symbol 174ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 118ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 97ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 96ms
     ✓ plan-check skips existence on ticked tasks 146ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 164ms
     ✓ plan-check refuses an unmapped matrix row 91ms
     ✓ plan-check refuses a delete with no supersession row 175ms
     ✓ plan-check refuses a matrix row mapped to two tasks 97ms
     ✓ plan-check refuses rows left in the old column order under the template header 88ms
     ✓ plan-check refuses rows with an extra cell under the template header 91ms
     ✓ plan-check refuses a task no matrix row maps to 105ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 159ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 90ms
     ✓ plan-check refuses a matrix header with an extra leading # column 86ms
     ✓ plan-check refuses a matrix header with Task not last 99ms
     ✓ plan-check refuses synonym matrix column names 100ms
     ✓ plan-check refuses a matrix header with no closing pipe 100ms
     ✓ plan-check accepts the template matrix header in any letter case 83ms
     ✓ plan-check refuses a Task cell naming an undefined task 82ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 142ms
     ✓ plan-check refuses a group with 6 tasks 92ms
     ✓ plan-check refuses a group with 26 planned tests 89ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 92ms
     ✓ plan-check report lists groups, not a verdict 106ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 94ms
     ✓ plan-check follows bkit.workflows.tasks 193ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 207ms
     ✓ a missing plan file is a usage error 58ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 276ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 109ms
       ✓ refuses a missing or unfilled Ledger rows line 181ms
       ✓ passes when the plan parses and every key has a decision or deferral row 204ms
       ✓ leaves the Ledger rows line unchecked without the flag 84ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 41ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 40ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 42ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 43ms
     ✓ starts at the call when the name sits on its own line under an open paren 48ms
     ✓ is stack-agnostic: pytest 42ms
     ✓ is stack-agnostic: go 47ms
     ✓ is stack-agnostic: rspec 53ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 44ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 50ms
     ✓ falls back to a suite line when nothing else carries the name 44ms
     ✓ is null when the name is not in the file, or there is no file 44ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 47ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 67ms
       ✓ tells two templates apart by their literal text 59ms
       ✓ finds one block for every row of the table 60ms
       ✓ reads an object-row `$name` placeholder 51ms
       ✓ matches no name with a template that holds no literal text 61ms
       ✓ prefers a test that carries the name literally over a template that matches it 53ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 63ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 54ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 59ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 60ms
       ✓ counts neighbouring placeholders as one hole 57ms
       ✓ matches a template's literal pieces only in order 51ms
       ✓ is null when neither a line nor a template matches the name 105ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 335ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 231ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 202ms
         ✓ starts a backtick table at its opening line, and locks its rows 236ms
         ✓ is null when a shallower line comes before the line that opens the table 77ms
         ✓ finds no each-title in console.log 76ms
         ✓ finds no each-title in util.format 51ms
         ✓ finds no each-title in a trailing comment 47ms
         ✓ finds no each-title in a SQL `$1` string 39ms
         ✓ finds no each-title in it("costs $5") 52ms
         ✓ matches a broad each-title only when its table holds the hole's text 44ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 161ms
         ✓ is null for a table held in a variable 78ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 54ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 41ms
         ✓ takes `%#` and `%$` as digits, without the table check 39ms
         ✓ reads Jest's `%p` placeholder 48ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 545ms
   ✓ bkit tests red / green (57)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 1127ms
     ✓ a planned test that passes is a vacuous gap, exit 1 605ms
     ✓ a planned test absent from a loaded report is a missing gap 587ms
     ✓ a file that fails to load is a red of kind red-not-loaded 776ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 687ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 366ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1302ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 720ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 587ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 174ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1900ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 1909ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1115ms
       ✓ a later unproven result never replaces a proven red of the same lines 319ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1947ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1259ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1477ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1539ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1588ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1356ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1510ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 1055ms
       ✓ a resumed tests red skips a taken-over entry 1241ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1485ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1708ms
     ✓ green: a passed-accepted test is already landed, not a gap 1011ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 1084ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 1754ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 1868ms
       ✓ green leaves a changed test the plan no longer names out of changed 2303ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 2480ms
       ✓ green lists a changed test when test-first is not enforced 1002ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 1292ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 778ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 226ms
     ✓ green refuses a plan with no task markers 172ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 916ms
     ✓ green: --group audits only that group's tasks 768ms
     ✓ green: --group naming a group with no tasks is refused 226ms
     ✓ green: a code fence never closed is the reason, not missing task markers 154ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 824ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 830ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 929ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 982ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 738ms
     ✓ green: lists each gap kind, with the runner output 784ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1569ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 471ms
       ✓ green clears an exception-only task from a human commit 430ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 871ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 804ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 778ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 661ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 170ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 205ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 196ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 647ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 709ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 674ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 627ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 710ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1679ms
   ❯ lockBaselines across build restarts (2)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 1755ms
     × a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 701ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 3142ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 2299ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 1483ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests run — targets under a linked folder > tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals
AssertionError: expected '[bkit-tests] running pnpm bkit:gate:s…' not to contain 'refusing to traverse symlinked'

- Expected
+ Received

- refusing to traverse symlinked
+ [bkit-tests] running pnpm bkit:gate:static-unit-integration — full output in linked/a.log
+ [bkit-tests] out: bkit:gate:static-unit-integration in /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-bP22dQ
+ [bkit-tests] err: bkit:gate:static-unit-integration
+ [bkit-tests] arg: 
+ [bkit-tests] wait=1200 who=bkit tests run bkit:gate:static-unit-integration 1-x build-run-tests
+ [bkit-tests] no JUnit report in $BKIT_TEST_REPORT_DIR — failures unknown; turn on each test runner's JUnit reporter in the gate and point its output into $BKIT_TEST_REPORT_DIR (.bkit/workflows.md § Local gate scripts)
+ [bkit-tests] --log linked/a.log: refusing to traverse symlinked directory inside checkout for /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-bP22dQ/linked/a.log
+

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:1888:36
    1886|       "--attempt=1",
    1887|     ]);
    1888|     expect(logAndArtifact.err).not.toContain("refusing to traverse sym…
       |                                    ^
    1889|     expect(logAndArtifact.code).toBe(0);
    1890|     expect(fs.existsSync(path.join(cwd, "real-out/a.log"))).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > lockBaselines across build restarts > a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task
AssertionError: expected [] to deeply equal [ 'adds a row' ]

- Expected
+ Received

- [
-   "adds a row",
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:7244:86
    7242|     git("commit", "-q", "-m", "chore(1-x): changed-tests decision");
    7243|
    7244|     expect(touchedTests(cwd, STATUS, "build", planBody, planAbs).map((…
       |                                                                                      ^
    7245|       NAME,
    7246|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 282 passed (284)
   Start at  15:07:57
   Duration  133.20s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-SuJEmE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests | 1 failed) 22741ms
   ✓ baseVerdict (6)
     ✓ all when every failing case also fails at base 3ms
     ✓ some with the base-red and branch counts 1ms
     ✓ none when each case passes, is absent, or its file is absent at base 1ms
     ✓ unknown with a reason when no case is base-red and one is undetermined 1ms
     ✓ some with an undetermined case names it in the reason 0ms
     ✓ unknown when a red gate has no failing case 0ms
   ✓ caseFile (3)
     ✓ resolves from file, then a classname path, then one matching tracked basename 1ms
     ✓ a classname matching two tracked basenames leaves the case undetermined 0ms
     ✓ an untracked or outside-repo file attribute leaves the case undetermined 1ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 11369ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5767ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4544ms
   ❯ tests base — --out under a linked folder (1)
     × tests base accepts --out under a linked folder and keeps its accident refusals 1050ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > tests base — --out under a linked folder > tests base accepts --out under a linked folder and keeps its accident refusals
AssertionError: expected '[bkit-tests] refusing to traverse sym…' not to contain 'refusing to traverse symlinked'

- Expected
+ Received

- refusing to traverse symlinked
+ [bkit-tests] refusing to traverse symlinked directory inside checkout for --out /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-base-linked-out-dzvguj/repo/linked/diag.json
+

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:741:28
    739|     fs.symlinkSync(path.join(cwd, "real-out"), path.join(cwd, "linked"…
    740|     const linked = await invoke(baseArgs("linked/diag.json"));
    741|     expect(linked.err).not.toContain("refusing to traverse symlinked");
       |                            ^
    742|     expect(linked.code).toBe(0);
    743|     expect(fs.existsSync(path.join(cwd, "real-out/diag.json"))).toBe(t…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 12 passed (13)
   Start at  15:10:13
   Duration  23.44s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Y7DtHz/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (322 tests | 2 failed) 241176ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 562ms
     ✓ rejects missing explicit and ambiguous existing branch selections 587ms
   ✓ branches rebase: classification (32)
     ✓ ledger list does not drift from .gitattributes merge=union 4ms
     ✓ classifies docs/knowledge.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/decisions.jsonl as an auto-resolvable ledger 2ms
     ✓ classifies docs/deferrals.jsonl as an auto-resolvable ledger 2ms
     ✓ classifies docs/failures.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/issues.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/roadmap.md as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/stats.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/friction.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/plans/202608/logs/234-x/status.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies every lockfile with a regenerate command as the lockfile shape 1ms
     ✓ refuses src.txt 1ms
     ✓ refuses package.json 1ms
     ✓ refuses .bkit/config.json 1ms
     ✓ refuses docs/testing.md 1ms
     ✓ refuses docs/plans/202608/234-plan.md 1ms
     ✓ refuses apps/web/data.jsonl 4ms
     ✓ refuses docs/plans/202608/logs/234-x/other.jsonl 1ms
     ✓ refuses packages/a/Cargo.lock 1ms
     ✓ classifies only the feature's own plan files as the plan-log shape 1ms
     ✓ matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match 1ms
     ✓ classifies pnpm-lock.yaml (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies package-lock.json (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies yarn.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies bun.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies Cargo.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies go.sum (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies uv.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies every generated register as the register shape, and only at its exact path 1ms
     ✓ classifies a doc as embedding a register only when the repo's script lists it 1ms
     ✓ classifies the install record, and only at its exact path 1ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 213ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1093ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1010ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 744ms
     ✓ a refused --continue carries git's own reason 901ms
     ✓ --file records nothing for a refused rebase 589ms
     ✓ refuses a code conflict and aborts the rebase on the spot 706ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1077ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 577ms
     ✓ produces byte-identical output to merge=union 1683ms
     ✓ restores a trailing newline so the next append starts on its own line 860ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 823ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1352ms
     ✓ refuses a union that leaves a line which is not JSON 820ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 916ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1413ms
     ✓ refuses a lockfile whose regenerate command fails 1338ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1299ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1203ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1168ms
     ✓ refuses and aborts when both sides changed the hand-written region 667ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1204ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1559ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1846ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 939ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1035ms
     ✓ refuses and aborts when a side deleted the install record 1357ms
     ✓ refuses a conflicted doc the repo's script does not list 1575ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 1162ms
     ✓ removes a stale sentinel when the rebase succeeds 868ms
     ✓ exits 4 when no rebase is in progress 233ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 994ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1070ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1017ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1476ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1104ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1065ms
     ✓ refuses another feature's plan log and names the rule in the reason 549ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 711ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 977ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 854ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 597ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1161ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 875ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 1181ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 919ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 929ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 818ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1011ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1246ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 41ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 118ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 72ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 61ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 44ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 88ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 80ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 88ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 83ms
     ✓ fails closed on an empty --base-sha and writes nothing 2ms
     ✓ fails closed on a missing file 2ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 83ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 3ms
     ✓ stampAnchor: empty file 1ms
     ✓ stampAnchor: no trailing newline (kept as-is) 1ms
     ✓ stampAnchor: two blocks (both removed) 1ms
     ✓ stampAnchor: close on the line after open (body line kept) 1ms
     ✓ stampAnchor: inline lookalike marker is not a block 1ms
     ✓ stampAnchor: empty field block 1ms
   ✓ branches anchor-read (15)
     ✓ round-trips every field 160ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 3ms
     ✓ matches only inside the block, and the first occurrence wins 1ms
     ✓ exits 13 on a missing file and 2 on an unknown field 2ms
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 795ms
       ✓ skips (12) with no anchor 663ms
       ✓ skips (12) when the base is unreachable in this clone 598ms
       ✓ skips (12) when nothing landed since the base 523ms
       ✓ runs (0) with the landed path count once dev moved 1018ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 592ms
     ✓ readAnchor: two blocks: the first block's value wins 1ms
     ✓ readAnchor: an unterminated block runs to the end of the file 2ms
     ✓ readAnchor: a field after the close line is outside the block 1ms
     ✓ readAnchor: an empty field reads as the empty string 1ms
     ✓ readAnchor: an empty file has no fields 1ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1075ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 502ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 501ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 988ms
     ✓ runs exactly one git push 781ms
     ✓ --set-upstream records the upstream 361ms
     ✓ refuses with no branch checked out 467ms
     ✓ --mode=dev refuses a feature checkout 504ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1255ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1273ms
     ✓ --require-ci pushes as-is when dev has not moved 606ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1956ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2214ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 260ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 563ms
     ✓ --mode=abort pushes when the branch has no open PR 455ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 361ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 193ms
     ✓ --open-pr carries the MCP answer and skips gh 269ms
     ✓ --mode=abort on dev pushes plainly without probing 357ms
     ✓ rejects an unknown mode 284ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1114ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 648ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 598ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1867ms
     ✓ skip-ci HEAD on the replay is refused 633ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1356ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1291ms
     ✓ a level local dev is a plain push, recording nothing extra 511ms
     ✓ a record with no commits pushes nothing 413ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 338ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1000ms
     ✓ a rewritten branch is refused, never forced 530ms
     ✓ refuses dev and main with exit 21 and pushes nothing 308ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 717ms
     ✓ refuses a detached HEAD (exit 5) 224ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 422ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 397ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 373ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 479ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 201ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 462ms
     ✓ an up-to-date branch is a no-op 380ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 601ms
     ✓ a fetch that fails exits 10 263ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 340ms
     ✓ scan-diff still reports a new skip when its test … 349ms
     ✓ scan-diff reports a skip moved onto a different t… 365ms
     ✓ scan-diff does not cancel a skip moved between am… 371ms
     ✓ scan-diff does not spend an unchanged duplicate t… 394ms
     ✓ scan-diff recognizes a renamed test file 402ms
     ✓ scan-diff recognizes a suite moved into a differe… 403ms
     ✓ scan-diff does not let unrelated additions hide a… 381ms
     ✓ scan-diff attributes deletion to its old test ins… 363ms
     ✓ scan-diff consumes each moved assertion once and … 346ms
     ✓ scan-diff does not match identical assertions fro… 371ms
     ✓ scan-diff does not match the same leaf test name … 355ms
     ✓ scan-diff does not match a same-named test with d… 410ms
     ✓ scan-diff does not match a same-named test with c… 1703ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1543ms
     ✓ --paths with no match exits 1 1102ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 753ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1813ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1655ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 1186ms
     ✓ --marker reads a diff over 1 MiB 1255ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1420ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 812ms
     ✓ scan-diff finds an added skip 467ms
     ✓ scan-diff ignores a skip predating the base 453ms
     ✓ scan-diff reports a disabled test with its line 441ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 466ms
     ✓ scan-diff ignores a removed comment in a test file 439ms
     ✓ scan-diff ignores an assertion moved within the file 488ms
     ✓ scan-diff still reports a removed assertion 478ms
     ✓ scan-diff reports an assertion re-added only outside the test file 438ms
     ✓ scan-diff finds an added pytest mark skip 411ms
     ✓ scan-diff finds an added unittest skip 358ms
     ✓ scan-diff finds an added bare skip call 370ms
     ✓ scan-diff ignores a quoted skip in a documentation file 380ms
     ✓ scan-diff ignores a marker literal in a non-test source file 471ms
     ✓ scan-diff ignores an assertion whose expectation changed 484ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 409ms
     ✓ scan-diff reports a deleted test file 415ms
     ✓ scan-diff never opens a symlinked test file's outside target 2ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 279ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 936ms
     ✓ a title that already carries the marker is left alone 773ms
     ✓ with no open PR: pushes the marker commit and edits no title 737ms
     ✓ a re-run is deduped: no second marker commit 861ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 923ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 300ms
     ✓ --title-set skips gh entirely 497ms
     ✓ refuses dev and main (exit 21) 272ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1086ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1828ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1134ms
   ✓ branches sync feature reconciliation (16)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2846ms
     ✓ continues only the explicitly recorded target through the public merge command 1022ms
     ✓ fetches the unseen feature head before classifying the base 667ms
     ✓ fast forwards the feature before either base path is chosen 1572ms
     ✓ merges divergent feature tips without rebasing either side 1416ms
     ✓ continues the feature merge before starting a dev merge 2637ms
     ✓ publishes local code with a CI running head before bookkeeping 3157ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 10080ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3045ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1200ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 976ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1799ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 907ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1055ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1857ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 3025ms
   ❯ branches sync (36)
     ✓ Path A when origin/dev is an ancestor of HEAD 476ms
     ✓ Path B once dev moved; --head checks a given commit 555ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 517ms
     ✓ --merge-docs merges dev when docs/ is behind 614ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 602ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 904ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 986ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 706ms
     ✓ --merge-docs skips an empty bkit:generate script 468ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 402ms
     ✓ --merge-docs never merges on dev itself 352ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 525ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 540ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 517ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 557ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 309ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 698ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 911ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1743ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 971ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 684ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 863ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 814ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1047ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 595ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 242ms
     ✓ exits 10 when the fetch fails 377ms
     ✓ refuses --merge-docs with --head, and an unknown --head 387ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 708ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 649ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 531ms
     × sync writes --sentinel under a linked folder inside the repository 340ms
     × sync reports a failed --sentinel write as sentinelError and keeps its exit code 538ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 307ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2 311ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1925ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 613ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 722ms
     ✓ a failed install stops ship (16) 599ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 477ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 470ms
     ✓ exits 10 when the fetch fails 346ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 252ms
     ✓ preserves unlanded file type changes in the shared landed comparison 258ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 596ms
     ✓ names only the file whose branch version never reached dev 594ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 571ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 636ms
     ✓ a path under a directory named : that dev never touched is not reported landed 278ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 173ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 301ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1154ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1226ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1293ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1312ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2352ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2892ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 536ms
     ✓ local: names unpushed dev as the cause when the branch carries it 710ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 598ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1440ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1202ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 938ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4117ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 931ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1076ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1011ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 643ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1907ms
     ✓ land removes the worktree when only the copied .env is untracked 1187ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 935ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1127ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2540ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3267ms
     ✓ landPr refuses a main-based PR without retrying 1274ms
     ✓ landPr refuses when the PR base is unknown 1384ms
     ✓ PR not open (closed): stops (17) at once, no retry 1769ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1573ms
     ✓ --attempt names the merge round in a fix commit 1635ms
     ✓ commits a rewritten and a deleted tracked file 1875ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 949ms
     ✓ reports undeclared and runs nothing with no scripts 370ms
     ✓ reports undeclared and runs nothing with an empty script 421ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 398ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 474ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 399ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 796ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 1373ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 940ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 689ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 224ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 275ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > sync writes --sentinel under a linked folder inside the repository
AssertionError: expected '[bkit-branches] --sentinel linked-log…' not to contain 'must not traverse a symlink or non-fi…'

- Expected
+ Received

- must not traverse a symlink or non-file target
+ [bkit-branches] --sentinel linked-logs/.rebase-failed must not traverse a symlink or non-file target
+

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4171:29
    4169|
    4170|     const pending = await run(clone, ["sync", "--merge", `--sentinel=$…
    4171|     expect(pending.err).not.toContain("must not traverse a symlink or …
       |                             ^
    4172|     expect(pending.code, pending.err).toBe(24);
    4173|     expect(pending.json).toMatchObject({ outcome: "pending", sentinel:…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > sync reports a failed --sentinel write as sentinelError and keeps its exit code
AssertionError: expected 'undefined' to be 'string' // Object.is equality

Expected: "string"
Received: "undefined"

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4198:52
    4196|         expect(pending.code, pending.err).toBe(24);
    4197|         expect(pending.json).toMatchObject({ outcome: "pending", senti…
    4198|         expect(typeof pending.json?.sentinelError).toBe("string");
       |                                                    ^
    4199|         expect(String(pending.json?.sentinelError)).not.toBe("");
    4200|         expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).t…
 ❯ whenNonRoot .bkit/core/engine/commands/workflow/branches.test.ts:4180:5
 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4184:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 320 passed (322)
   Start at  15:10:39
   Duration  241.96s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Am2L4D/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-invariants.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-invariants.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (78 tests | 1 failed) 207ms
   ✓ deferred sweep — disabled-test evidence (4)
     ✓ adjudicates every scanner hit against the diff and current coverage 2ms
     ✓ requires scoped owner approval and current-contract evidence for retirement 0ms
     ✓ blocks scan errors, real disabling markers and unproven deletions 0ms
     ✓ records each disposition and requires complete adjudication before PASS 0ms
   ✓ ship reconciliation and retry contracts (7)
     ✓ reconciles and publishes feature code before bookkeeping on every ship path 2ms
     ✓ routes stale bases and refused merges through the bounded integration or validation loop 1ms
     ✓ routes late revalidation code and gate seventeen through reconciliation before merge 1ms
     ✓ ship reconciliation and retry contracts passes the actual merge target and defers branch deletion to guarded close 1ms
     ✓ routes MCP safety facts through engine decisions with transport accounting 2ms
     ✓ refreshes merge-aware feature coverage immediately before both reuse decisions 1ms
     ✓ ties deferred sweep and docs reuse to the recorded feature code state 1ms
   ✓ bkit-ship.md — staging hygiene (banned patterns) (2)
     ✓ has no `git add -A` anywhere (full content) 0ms
     ✓ has no literal `git add` anywhere — every stage goes through bkit ledgers 1ms
   ✓ bkit-ship.md — push-timing invariant (feature-branch pushes before merge) (7)
     ✓ pushes feature code during entry and base reconciliation, integration, bookkeeping and fixes 1ms
     ✓ regenerates only in the Merge Gate, after a red CI run, never up front in Base Check 0ms
     ✓ never force-pushes, with or without lease 1ms
     ✓ the Integrate push is a plain push of the locally merged branch 0ms
     ✓ the pre-merge bookkeeping push is a plain push — never forced 0ms
     ✓ the pre-merge bookkeeping commit stages through bkit ledgers --scope=pr, after the step-done row 1ms
     ✓ pushes the branch to open a missing PR only when ahead of dev, non-force, before bkit prs open 0ms
   ✓ bkit-ship.md — bookkeeping and status writes (4)
     ✓ Step 1 resolves the status log through bkit status path, inside the worktree 1ms
     ✓ Step 1 opens the run in the worktree straight after the lock, before any tracker write 0ms
     ✓ no fence reassigns STATUS — every status write takes the resolved {STATUS} 1ms
     ✓ every ship audit row is written through a command, into {STATUS} 1ms
   ✓ every workflow writes its own workflow-started row (#492) (5)
     ✓ bkit-design.md opens its run with bkit workflows start --workflow=design 1ms
     ✓ bkit-plan.md opens its run with bkit workflows start --workflow=plan 1ms
     ✓ bkit-build.md opens its run with bkit workflows start --workflow=build 1ms
     ✓ bkit-debug.md opens its run with bkit workflows start --workflow=debug 1ms
     ✓ bkit-ship.md opens its run with bkit workflows start --workflow=ship 0ms
   ✓ no workflow bash block appends to status.jsonl or .bkit/issues.jsonl with >> (#467) (6)
     ✓ bkit-design.md 0ms
     ✓ bkit-plan.md 0ms
     ✓ bkit-build.md 0ms
     ✓ bkit-debug.md 0ms
     ✓ bkit-ship.md 0ms
     ✓ RED-PROOF: the hand-append shapes are caught 0ms
   ✓ bkit-ship.md — Step 6 SHIPPED row comes from bkit roadmap feature --strict (#380) (2)
     ✓ appends the SHIPPED row mechanically into the worktree ledger, not through the update-docs prompt 1ms
     ✓ a row that did not land stops the step — no re-grep of the ledger 0ms
   ✓ bkit-ship.md — canonical 12 ship-* step-key set (1)
     ✓ bkit-ship.md — canonical 12 ship-* step-key set publishes the canonical 12 ship-* step-key set (no invented names) 1ms
   ✓ bkit-ship.md — the merge is pinned to the head the gate passed (3)
     ✓ never merges through raw gh pr merge 0ms
     ✓ the merge gate runs before bkit prs merge, which is pinned to the gate's head 0ms
     ✓ F4a: the merge gate is handed the run's status log, and snapshots before deciding 0ms
   ✓ bkit-ship.md — dev writes live in commands (1)
     ✓ no fence checks out, commits to or pushes dev by hand; sync-dev, close and flush do 1ms
   ✓ bkit-ship.md — build-challenge remediation regressions (4)
     ✓ F1: Integrate merges origin/dev through bkit branches sync --merge and commits nothing by hand 1ms
     ✓ F2: no single-quoted jq program carries a shell ${...} expansion 0ms
     ✓ F3: ship never requests a server-side update-branch, through bkit or raw gh 1ms
     ✓ F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14 0ms
   ✓ bkit-ship.md — #363: the auto-route marker comes from labels re-read at the merge (2)
     ✓ no cross-Bash-tool-call handoff survives anywhere in the workflow 0ms
     ✓ Step 10 re-reads the labels through the tracker and passes them to the merge 0ms
   ✓ bkit-ship.md — Failure Path single-write contract (9)
     ✓ records the failure through bkit workflows fail, booked where the runtime books 0ms
     ✓ flushes through bkit workflows handover --flush, once 0ms
     ✓ runs no git push, commit or second write of its own 1ms
     ✓ the Failure Path re-runs workflows fail without --next-step only on the --next-step refusal 1ms
     ✓ does not route any step back into the Failure Path 0ms
     ✓ writes .deferred-blocked with touch under BOOK_ROOT 0ms
     ✓ gitignores routing sentinels in the rendered file and the template source 1ms
     ✓ wires bkit ledgers into exactly 1 bash region 1ms
     ✓ every bkit ledgers stage / commit stops the step on a non-zero exit 1ms
   ✓ bkit-ship.md — issue-less runs and the main guard (5)
     ✓ Step 10 label re-read skips when ISSUE_ID is empty 1ms
     ✓ naming warning comes from worktrees setup, which reads the issue only when there is one 0ms
     ✓ Step 10 MCP merge asserts base dev 0ms
     ✓ Step 12.3 labels skip when ISSUE_ID is empty 0ms
     ✓ a ship on dev or main prints the engine refusal and stops 0ms
   ✓ bkit-ship.md — red CI names /bkit-debug (10)
     ✓ Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other 1ms
     ✓ Step 2 holds NEXT_STEP on a failed check in the CI wait of a PR ship opened 1ms
     ✓ Step 2 passes every CI wait exit above 1 through and ends the turn on exit 81 0ms
     ✓ Step 2's exit-80 arm stops on a cancelled, action-required or stale check without naming /bkit-debug 1ms
     ✓ Step 2's exit-80 arm continues only when every check passed and sends a timed-out, startup-failure or error check to /bkit-debug 0ms
     ✓ Step 2's exit-80 arm reads check-run conclusions, not the combined commit status 0ms
     ✓ the Merge Question's Stop arm names NEXT_STEP when held and Try again clears it 1ms
     ✓ Close Workflow routes a red squash capstone to the Failure Path holding NEXT_STEP 0ms
     ✓ the Failure Path passes --next-step only when NEXT_STEP is held and ends the final message with it 0ms
     ✓ the Failure Path re-runs workflows fail without --next-step on the --next-step refusal exit 0ms
   ✓ ship PR conflict check switch (1)
     ✓ ship switches the PR conflict check off for every push 0ms
   ❯ ship conflict sentinel coverage (5)
     ✓ bkit-ship-conflict-resolve passes --sentinel on branches sync --merge 0ms
     ✓ bkit-ship passes --sentinel on every branches sync --reconcile-feature call 0ms
     ✓ bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure 0ms
     × bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line 6ms
     ✓ bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository 154ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-invariants.test.ts > ship conflict sentinel coverage > bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line
AssertionError: expected [ …(15) ] to deeply equal [ Array(1) ]

- Expected
+ Received

  [
-   "mkdir -p \"$(dirname \"{STATUS}\")\" && touch \"$(dirname \"{STATUS}\")/.rebase-failed\"",
+   "top=\"$(cd \"$(git rev-parse --show-toplevel)\" && pwd -P)\" || exit 1",
+   "dir=\"$(dirname \"{STATUS}\")\"",
+   "case \"$dir\" in /*) ;; *) dir=\"$(pwd -P)/$dir\" ;; esac",
+   "case \"$dir/\" in \"$top/\"*) rel=\"${dir%/}/\"; rel=\"${rel#\"$top/\"}\" ;; *) exit 1 ;; esac",
+   "case \"/$rel\" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac",
+   "cur=\"$top\"",
+   "while [ -n \"$rel\" ]; do",
+   "seg=\"${rel%%/*}\"; rel=\"${rel#*/}\"",
+   "case \"$seg\" in \"\"|.) continue ;; esac",
+   "cur=\"$cur/$seg\"",
+   "[ ! -L \"$cur\" ] || exit 1",
+   "[ -d \"$cur\" ] || mkdir \"$cur\" || exit 1",
+   "done",
+   "f=\"$(dirname \"{STATUS}\")/.rebase-failed\"",
+   "[ ! -L \"$f\" ] && { [ ! -e \"$f\" ] || [ -f \"$f\" ]; } && touch \"$(dirname \"{STATUS}\")/.rebase-failed\"",
  ]

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts:1221:19
    1219|       .map((line) => line.trim())
    1220|       .filter((line) => line !== "");
    1221|     expect(lines).toEqual([
       |                   ^
    1222|       'mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}"…
    1223|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 77 passed (78)
   Start at  15:14:43
   Duration  375ms (tests 83%, setup 11%, import 3%, transform 2%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ySlYqS/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/steps.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/steps.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts (293 tests | 1 failed) 93468ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 95ms
     ✓ requires content in an unfinished list section before recording the review 82ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 73ms
     ✓ refuses an unfilled output-template section 64ms
     ✓ requires visible content in Surface-Area Map containing - None 66ms
     ✓ requires visible content in Surface-Area Map containing 1. None.
2. None 66ms
     ✓ requires visible content in OUT OF SCOPE containing <!-- Draft note about documentation
 63ms
     ✓ requires visible content in OUT OF SCOPE containing None
<!-- Draft note about documentation
 64ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 73ms
     ✓ accepts section suffixes and ignores commented completion sections 133ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 126ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 76ms
     ✓ repairs two unfinished siblings individually before recording the review 80ms
     ✓ re-asks for missing and empty reviewer reports without writing status 194ms
     ✓ re-asks for a pending reviewer body beneath a final header 62ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 1393ms
     ✓ requires nonempty unfenced reviewer sections 269ms
     ✓ repairs one review in place and completes the original attempt once 76ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 96ms
     ✓ requires the recorded local test artifact when capture is derived 257ms
     ✓ requires local evidence for the Build producer named by its clamp log 578ms
     ✓ finishes an empty changed test scope with no named artifact 116ms
     ✓ finishes validated CI evidence rounds without local clamp records 361ms
     ✓ finishes a CI round only with its own failed job count 329ms
     ✓ preserves local clamp enforcement when completing test rounds 83ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 76ms
     ✓ done prints progressLine 83ms
     ✓ progress output metadata 0ms
     ✓ gate progress number validation 75ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 205ms
     ✓ done --group writes group on the row 168ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 276ms
     ✓ --commit=none writes the row and leaves it uncommitted 91ms
     ✓ build-group-start records parentSha and group 86ms
     ✓ carries extra fields, parsed as JSON when they are JSON 172ms
     ✓ refuses artifact ["--artifact=logs/missing.md"] before writing anything 65ms
     ✓ refuses artifact ["--artifact=../outside.md"] before writing anything 64ms
     ✓ refuses an empty artifact 63ms
     ✓ rejects ["--verdict=PASS","--failures=1"] 61ms
     ✓ rejects ["--verdict=FAIL","--failures=0"] 59ms
     ✓ rejects ["--verdict=MAYBE"] 60ms
     ✓ rejects ["--strategy=YOLO"] 60ms
     ✓ rejects ["--failures=-1"] 61ms
     ✓ rejects ["--field=verdict=PASS"] 69ms
     ✓ rejects ["--status=SKIPPED"] 74ms
     ✓ needs a message unless --commit=none 81ms
     ✓ reports a failed commit with exit 8 without writing the row 528ms
     ✓ a failed commit leaves no row staged in the index 317ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 539ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 657ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 718ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 277ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 503ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 40ms
     ✓ reads a header with a leftover Fingerprint line 40ms
     ✓ a missing artifact exits 4 39ms
     ✓ empty artifact exits 0 39ms
     ✓ pending artifact exits 1 40ms
     ✓ no marker artifact exits 2 46ms
     ✓ disallowed artifact exits 3 42ms
     ✓ bad failures artifact exits 4 41ms
     ✓ a required field that is absent is invalid (re-prompt) 41ms
     ✓ takes the allowed values from the subagent's own prompt, or from --allowed 41ms
     ✓ only reads above the marker 41ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 111ms
     ✓ fails when no row was written for the step 40ms
     ✓ --ref reads the status file as committed on that ref, not from disk 123ms
     ✓ --ref exits 3 when the ref does not carry the status file 131ms
     ✓ fails on a placeholder left in the artifact 117ms
     ✓ fails when the row's verdict differs from the artifact's 121ms
     ✓ fails when the row does not list the artifact, or carries another attempt 115ms
     ✓ fails on a missing artifact 114ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 115ms
     ✓ refuses a negative or non-integer attempt (2) 45ms
     ✓ records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set 53ms
     ✓ records a create-PR row's URL in artifacts, not a prUrl field 56ms
     ✓ the ship timeout row keeps its snake_case timeout_s key 48ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a row missing its attempt 52ms
     ✓ passes attempt 0, and gate --attempt=0 matches it 55ms
     ✓ fails a diagnose row missing its strategy, passes with it 109ms
     ✓ fails a run-tests row missing its scope, and an empty scope 161ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 53ms
     ✓ names every missing field at once 51ms
     ✓ asks nothing of a step that writes none of them 51ms
     ✓ ROW_FIELDS lists exactly the fields each workflow's `steps done|finish` call writes 7ms
   ✓ ledger writer references (1)
     ✓ every configured writer has a prompt file 0ms
   ✓ placeholderLines (8)
     ✓ locates visible reviewer draft markers beside completed editor comments 48ms
     ✓ flags a bare PENDING or a field left at PENDING, not prose that mentions it 0ms
     ✓ flags a placeholder behind a list marker, table pipe, bold label or code span, not prose naming it 66ms
     ✓ flags the short label left at PENDING in Root cause: PENDING 54ms
     ✓ flags the short label left at PENDING in **Root cause:** PENDING 54ms
     ✓ flags the short label left at PENDING in `Strategy: PENDING` 55ms
     ✓ flags the short label left at PENDING in Strategy: `PENDING`. 53ms
     ✓ flags the short label left at PENDING in | Scope: PENDING | 50ms
   ✓ bkit steps finish (30)
     ✓ preserves challenge findings in the event when a later round overwrites the report 75ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 60ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 187ms
     ✓ re-asks on a PENDING header (exit 5) and writes nothing 52ms
     ✓ --derived-artifact (13)
       ✓ rejects an agent request supplied only derived context before report reads 52ms
       ✓ keeps derived paths out of authored readers while recording and linking them 134ms
       ✓ keeps derived text out of comment bodies and commit descriptions 251ms
       ✓ rejects overlapping artifact roles after attempt expansion 135ms
       ✓ rejects filesystem aliases across authored and derived roles 146ms
       ✓ requires copied evidence without reading it as authored content 110ms
       ✓ refuses missing and empty required copied evidence before a row is written 150ms
       ✓ requires a local file for required copied evidence 74ms
       ✓ checks required copied evidence for later attempts and overlapping roles 85ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 97ms
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 80ms
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 79ms
       ✓ a missing --derived-artifact is skipped and not recorded 89ms
     ✓ re-asks (exit 6) when a field the prompt declares is missing 106ms
     ✓ refuses (exit 1) a row that would miss a field its gate requires, writing nothing 82ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 87ms
     ✓ a true | false header field is true when any agent sets it true 89ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 100ms
     ✓ records the header's Strategy on the row 100ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 108ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 279ms
     ✓ rejects --attempt with --attempt-of, and --agent with --verdict 121ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 387ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 622ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 551ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 370ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 413ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 637ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 415ms
     ✓ --post needs --number; without --post there is no tracker key 143ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 80ms
     ✓ --strip-header drops the prior version's own header 79ms
     ✓ refuses --result-file as an unknown flag 108ms
     ✓ exits 4 when the prior version is missing or empty 97ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 88ms
     ✓ checks the FID's shape for the wired tracker 114ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 215ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 115ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 408ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 235ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 162ms
       ✓ gate --issue without --fid is a usage error 76ms
       ✓ gate --issue="" under none keeps today's check 85ms
     ✓ --attempt-of checks the row carries the derived counter 222ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 491ms
     ✓ writeStepRow refuses when a recorded path changed 580ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 272ms
     ✓ writeStepRow appends its commit sha to the record 752ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1745ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 640ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1051ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 970ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1402ms
     ✓ finds the run's plan beside its status file 0ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 434ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1103ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 773ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 723ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 573ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1339ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 484ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 405ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 530ms
     ✓ the tests step's finish passes its own group's and taken-over tests 983ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 564ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 542ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 479ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 576ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 645ms
     ✓ the refusal names the recorded baseline to restore 584ms
     ✓ the exit 11 help names restoration and takeover 0ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 1273ms
     ✓ refuses a later code step that changes a BLOCKED change again 1212ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 1670ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 2241ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 779ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 1170ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 1133ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 811ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 785ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 640ms
     ✓ the same contradicted finish run again adds no second task or row 800ms
     ✓ exit 11 adds a takeover while the owning task is open 607ms
     ✓ a mixed refusal names both tests and words the problem for each kind 667ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 619ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 722ms
     ✓ preserves the baseline blob in a legacy additive change record 550ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1443ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 725ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1361ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 1157ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 763ms
     ✓ refuses a --field changedTests on a step finish 464ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 719ms
     ✓ exit codes list 11 as planned tests touched and 15 as source touched in the tests step 1ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 1073ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 825ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1278ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 731ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 823ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ refuses (exit 12) an attempt below the highest saved artifact, writing nothing 151ms
     ✓ passes the highest saved attempt, and ignores another group's artifacts 304ms
     ✓ does not count an artifact the run found committed when it started 359ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 219ms
     ✓ commits a package.json change outside bkit.workflows 382ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 687ms
   ✓ promptHeader (1)
     ✓ reads the Failures count rule of bkit-plan-review-1 1ms
   ✓ headerDeclaration (1)
     ✓ refuses an unknown count declaration 1ms
   ✓ bkit steps finish (27)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 102ms
     ✓ reads None under ## CRITICAL as zero items 110ms
     ✓ refuses a verify Fixable that disagrees with its gap lines 86ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 104ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 111ms
     ✓ refuses a challenge PASS with a HIGH task block 90ms
     ✓ refuses a challenge CONCERNS with a CRITICAL task block 110ms
     ✓ hands back a challenge task block it cannot read 86ms
     ✓ refuses a report the old render wrote whose Failures counted an OPTIONAL item 104ms
     ✓ checks each agent's count in a two-agent finish 85ms
     ✓ does not count a fenced line under ## CRITICAL as an item 98ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 99ms
     ✓ counts numbered items under ## CRITICAL 102ms
     ✓ counts plus items under ## CRITICAL 98ms
     ✓ refuses a line under ## CRITICAL that is no item, naming the line, instead of reading zero 88ms
     ✓ counts a verify gap line ending Fixable with a trailing period 123ms
     ✓ counts a verify gap line ending Fixable with a bold label 107ms
     ✓ counts a verify gap line ending Fixable with a code span 104ms
     ✓ refuses a verify gap line whose Fixable value it cannot read, naming the line 95ms
     ✓ reads a gap-count line that names Fixable values without counting it 108ms
     ✓ never counts the gap-count line 7 gaps: 6 `Fixable: true`, 1 `Fixable: false`., however it ends 98ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 100ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 99ms
     ✓ never counts the gap-count line 6 gaps, all `Fixable: true`., however it ends 98ms
     ✓ never counts the gap-count line 2 gaps, both `Fixable: true`., however it ends 103ms
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 89ms
     ✓ counts a first gap line that carries no list marker 96ms
   ✓ required sections in every agent's report (24)
     ✓ names every non-review prompt that declares report sections 11ms
     ✓ re-asks bkit-build-plan-current for a header-only report 79ms
     ✓ re-asks bkit-build-plan-gaps-remediate for a header-only report 75ms
     ✓ re-asks bkit-build-plan-tasks for a header-only report 74ms
     ✓ re-asks bkit-build-plan-tests for a header-only report 82ms
     ✓ re-asks bkit-build-plan-verify for a header-only report 72ms
     ✓ re-asks bkit-debug-failure-diagnose for a header-only report 70ms
     ✓ re-asks bkit-debug-failure-remediate for a header-only report 69ms
     ✓ re-asks bkit-debug-failure-reproduce for a header-only report 67ms
     ✓ re-asks bkit-debug-failure-soak for a header-only report 70ms
     ✓ re-asks bkit-design-organise for a header-only report 66ms
     ✓ re-asks bkit-design-spike for a header-only report 69ms
     ✓ re-asks bkit-ship-conflict-resolve for a header-only report 67ms
     ✓ re-asks bkit-ship-deferred-sweep for a header-only report 67ms
     ✓ names a missing heading apart from one left without content 66ms
     ✓ refuses None in a verify section whose prompt asks for content 66ms
     ✓ re-asks bkit-build-plan-verify for a placeholder left in a section 67ms
     ✓ re-asks bkit-debug-failure-diagnose for a placeholder left in a section 68ms
     ✓ re-asks bkit-ship-deferred-sweep for a placeholder left in a section 66ms
     ✓ re-asks bkit-build-plan-current for a placeholder left in a section 66ms
     ✓ finishes a filled bkit-build-plan-verify report 88ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 79ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 83ms
     ✓ finishes a filled bkit-build-plan-current report 80ms
   ✓ generateFailure (5)
     ✓ an output buffer overflow is a failure that names the buffer limit, though the exit status is 0 0ms
     ✓ a kill by a signal is a failure that names the signal 0ms
     ✓ a non-zero exit is a failure that names the exit code 0ms
     ✓ no exit code, no signal and no error is a failure whose text holds no null 0ms
     ✓ exit 0 with no signal and no error is no failure 0ms
   ❯ bkit steps finish — a build code step makes the generated output current first (31)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1159ms
     ✓ the gaps-remediate and holistic steps build the output too 1192ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 425ms
     ✓ an empty bkit:generate script counts as undeclared 427ms
     ✓ a step that is not a code step never runs bkit:generate 585ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1507ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 937ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 676ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 799ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 622ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 752ms
     ✓ --commit=none does not run bkit:generate 97ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 306ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 605ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 478ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 502ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 677ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1498ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 311ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 338ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 269ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 397ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 424ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 528ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 548ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 845ms
     ✓ refuses steps done for build-plan-tests in the build workflow 207ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 1152ms
     × steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 141ms
     ✓ refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan 297ms
     ✓ allows steps finish build-plan-tests in an unenforced repo when an open test is missing or newly added, and refuses once all open tests have non-missing baselines 1137ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — a build code step makes the generated output current first > steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist
AssertionError: [bkit-steps] bkit steps finish --step=build-plan-tests --group=1 is refused: group 1's planned tests are already proven red with no subsequent build-plan-verify Loosened restore
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:5990:35
    5988|
    5989|     const rerun = await finishWith("plan.md");
    5990|     expect(rerun.code, rerun.err).toBe(0);
       |                                   ^
    5991|     expect(git(cwd, "rev-parse", "HEAD")).not.toBe(headBefore);
    5992|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 292 passed (293)
   Start at  15:14:44
   Duration  93.96s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-v73Qxl/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (24 tests | 1 failed) 44475ms
   ❯ the planned-test lock across groups (8)
     ✓ a persisted cross-group code change remains readable by later steps and green 1444ms
     × a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 1079ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 971ms
     ✓ blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 1566ms
     ✓ blocks a code step from reopening tests red with a committed steps done build-plan-tests row 1110ms
     ✓ blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven 1190ms
     ✓ blocks a code step from reopening tests red by forging a build-plan-verify loosened row before a committed code step 1669ms
     ✓ blocks a code step from reopening tests red with a crafted --plan file under logs/ 1499ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 2063ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1419ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1225ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1419ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1039ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 516ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 621ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 641ms
     ✓ the code step's refusal identifies the recorded red to restore 828ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 1488ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 3504ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 4628ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 4833ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 5324ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 1541ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 2854ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > the planned-test lock across groups > a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11
AssertionError: expected 0 to be greater than 0
 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:340:65
    338|       "--log=logs/green.md",
    339|     );
    340|     expect(green.json.gaps.length + green.json.unproven.length).toBeGr…
       |                                                                 ^
    341|     expect(green.json.changed).toBeUndefined();
    342|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 23 passed (24)
   Start at  15:16:20
   Duration  44.77s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jf9p9u/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
