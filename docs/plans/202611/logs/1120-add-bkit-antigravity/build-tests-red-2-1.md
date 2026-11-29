Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1120-add-bkit-antigravity-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/launch.test.ts` "launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env" | red | failure: expected "vi.fn()" to not be called at all, but actually been called 1 times Received: 1st vi.fn() call: Array [ "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-test-UE7NM5/attacker-antigravity", Array [], Object { "cwd": "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-test-UE7NM5", "detached": true, "env": [Object], "stdio": "ignore", }, ] Number of calls: 1 |
| 4 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env" | red | failure: expected BKIT_CURSOR_BIN to be stripped: expected '/nonexistent/evil-cursor' to be undefined |
| 5 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope" | red | failure: .bkit/core/.bkit/providers.md: expected '### MCP config asymmetry — GitHub tra…' to match /prefer/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.test.ts

Found 0 warnings and 0 errors.
Finished in 364ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity

 ❯ .bkit/core/engine/commands/launch.test.ts (42 tests | 2 failed) 83ms
   ✓ loadBkitEnv — .bkit/.env parsing (10)
     ✓ parses a simple key=value 5ms
     ✓ skips blank lines 2ms
     ✓ skips comment lines 2ms
     ✓ strips double-quoted value 2ms
     ✓ strips single-quoted value 2ms
     ✓ does NOT strip mismatched quotes 2ms
     ✓ handles multiple keys 2ms
     ✓ skips lines without '=' 1ms
     ✓ value may contain '=' characters 1ms
     ✓ loads `export KEY=value` lines under KEY 1ms
   ✓ loadBkitEnv — merge .bkit/.env over baseEnv (6)
     ✓ returns copy of baseEnv when .bkit/.env absent 1ms
     ✓ injects keys absent from baseEnv 2ms
     ✓ process.env (baseEnv) wins over file value for same key 1ms
     ✓ injects key when baseEnv has it blank 1ms
     ✓ does not inject blank file values (placeholders stay out) 3ms
     ✓ merged env contains both baseEnv keys and new file keys 1ms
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
     ✓ returns false when nothing matches 0ms
   ✓ launchApp — exit 1 when binary not found (1)
     ✓ exits non-zero when override binary path does not exist 2ms
   ✓ launchApp — warns but still launches when app already running (5)
     ✓ warns about env but still spawns the app 2ms
     ✓ opencode: names the shared 2.0 background server as the reason env is stale 1ms
     ✓ opencode: warns when only the 2.0 background server runs (desktop app closed) 1ms
     ✓ cursor: never probes for the opencode server 2ms
     ✓ cursor: does NOT mention the opencode background server 2ms
   ✓ launchApp — does NOT use `open -a` (1)
     ✓ spawn is called with binary path directly, never via `open` 2ms
   ✓ launchApp — cursor passes cwd as positional arg (1)
     ✓ cursor spawn includes cwd as first positional arg 2ms
   ✓ launchApp — opencode passes no positional args (1)
     ✓ opencode spawn has empty args array 2ms
   ✓ launchApp — env merge from .bkit/.env (2)
     ✓ spawned process receives tokens from .bkit/.env 4ms
     ✓ does not pass plain `open` as command (asserts direct exec) 2ms
   ✓ launchApp — antigravity launcher (2)
     ✓ resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env 4ms
     ✓ antigravity warns with Cmd+Q when already running without probing opencode serve 2ms
   ❯ launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening (2)
     × launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env 11ms
     × loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening > launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env
AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times

Received:

  1st vi.fn() call:

    Array [
      "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-test-UE7NM5/attacker-antigravity",
      Array [],
      Object {
        "cwd": "/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-test-UE7NM5",
        "detached": true,
        "env": [Object],
        "stdio": "ignore",
      },
    ]


Number of calls: 1

 ❯ .bkit/core/engine/commands/launch.test.ts:586:29
    584|     try {
    585|       const errors = await withExit(() => launchApp("antigravity", tmp…
    586|       expect(mockSpawn).not.toHaveBeenCalled();
       |                             ^
    587|       expect(errors).toContain(defaultMacPath);
    588|       expect(errors).toContain("BKIT_ANTIGRAVITY_BIN");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening > loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env
AssertionError: expected BKIT_CURSOR_BIN to be stripped: expected '/nonexistent/evil-cursor' to be undefined

- Expected:
undefined

+ Received:
"/nonexistent/evil-cursor"

 ❯ .bkit/core/engine/commands/launch.test.ts:648:75
    646|       "RUBYOPT",
    647|     ]) {
    648|       expect(merged[blockedKey], `expected ${blockedKey} to be strippe…
       |                                                                           ^
    649|     }
    650|     expect(merged["MY_SECRET_TOKEN"]).toBe("keep-me");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 40 passed (42)
   Start at  22:23:50
   Duration  509ms (tests 34%, setup 29%, transform 19%, import 17%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-68uE0J/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/mcp-toolsets.test.ts

Found 0 warnings and 0 errors.
Finished in 207ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`

````

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/mcp-toolsets.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1120-add-bkit-antigravity

 ❯ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (10 tests | 1 failed) 27ms
   ✓ bkit-mcp-toolsets — actions toolset (#341 C1) (4)
     ✓ both .mcp.json and the template exist 3ms
     ✓ template's github X-MCP-Toolsets includes actions 2ms
     ✓ live .mcp.json github X-MCP-Toolsets includes actions 1ms
     ✓ every server the github-tracker render seeds is identical in live .mcp.json (buildMcpJson) 2ms
   ✓ tracker-filtered render (4)
     ✓ github writes only its own server, for Claude and Cursor 1ms
     ✓ linear writes only its own server, for Claude and Cursor 1ms
     ✓ jira writes only its own server, for Claude and Cursor 1ms
     ✓ none writes no server 1ms
   ✓ jira tracker render (1)
     ✓ writes only the jira server, Bearer-authenticated, identically for Claude and Cursor 1ms
   ❯ antigravity github MCP setup docs (1)
     × antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/mcp-toolsets.test.ts > antigravity github MCP setup docs > antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope
AssertionError: .bkit/core/.bkit/providers.md: expected '### MCP config asymmetry — GitHub tra…' to match /prefer/i

- Expected:
/prefer/i

+ Received:
"### MCP config asymmetry — GitHub tracker

Claude and Cursor use the same `mcpServers` shape in project files, while Antigravity uses user-scoped setup:

<!-- prettier-ignore -->
| Host | File | Written by |
| --- | --- | --- |
| Claude | `.mcp.json` at repo root | `bkit install --tracker=github` writes the `github` entry |
| Cursor | `.cursor/mcp.json` | `bkit install --tracker=github` writes the same `mcpServers.github` block |
| Antigravity | `~/.gemini/config/mcp_config.json` (user-scoped) | Not written by `bkit install --antigravity` — register via `agy mcp add` or Marketplace plugin account sign-in |

Claude and Cursor: `\"type\": \"http\"`, `\"url\": \"https://api.githubcopilot.com/mcp/\"`, `\"headers\": { \"Authorization\": \"Bearer ${BKIT_GH_TOKEN}\", \"X-MCP-Toolsets\": \"context,issues,pull_requests,repos,users,projects,actions\" }`. `${BKIT_GH_TOKEN}` is read at session start, so it must be in the shell (local) or the dashboard env (cloud). See `.bkit/cloud.md` § MCP issue-tracker integration for the full JSON.

**Antigravity (`bkit install --antigravity` writes no `.agents/plugins/bkit/mcp_config.json`):** Antigravity plugin `mcp_config.json` does not expand OS environment variables (`${BKIT_GH_TOKEN}` in `headers` is sent literally unless declared in `variables`, which starts the plugin disabled until filled in manually), drops `\"type\": \"http\"`, and shares one global MCP server namespace. Register the GitHub tracker server in `~/.gemini/config/mcp_config.json` from a `direnv`-loaded shell, or use Marketplace plugin account sign-in where offered:

```bash
agy mcp add \\
  --header \"Authorization: Bearer $BKIT_GH_TOKEN\" \\
  --header \"X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions\" \\
  github https://api.githubcopilot.com/mcp/
```

**bkit owns one entry per file.** In `.mcp.json` / `.cursor/mcp.json` bkit owns only `mcpServers.<tracker>`.

- **If** the file is absent → it gets the tracker-filtered render.
- **If** the file exists → install and upgrade reset the keys the template sets in that entry, and keep every other key, in its order. Malformed JSON stops the install.

Inside the entry, extra keys and headers stay the consumer's. `X-MCP-Toolsets` keeps the consumer's list and gains any template toolset it lacks, so a repo can enable more toolsets without drift. The same rule covers `mcp.<tracker>` in `.opencode/opencode.json`. `bkit check` reports a pending reset. Tracker `none` owns no entry.

A tracker switch (e.g. `--tracker=linear` → `--tracker=github`) adds the new entry and removes the old tracker's `linear` entry from all three files while it still equals the template. An entry the consumer edited stays, and is named in a warning (and in `mcp-extra-server-linear`). `github` stays on every switch. Uninstall removes bkit's entry while it still equals the template.

Advisories:

- `mcp-missing-server-<name>`: the file lacks the configured tracker's server. `none` needs none.
- `mcp-extra-server-<name>`: a `linear` entry while the configured tracker is not `linear`. Also checked in `.opencode/opencode.json` `mcp`.

`github` is never flagged as extra, because every phase workflow's gh MCP fallback (PR / CI / merge when `gh` is unavailable) calls it. Under `linear` / `none`, add it by hand to keep that fallback. Consumer-added MCP servers are never flagged.

> Note: `mcpServers` in `.claude/settings.json` is silently ignored for server defs. Only `.mcp.json` (project) or `claude mcp add` (user) take effect. Tool-permission `allow` rules (`mcp__github__*`) remain in settings.

---
"

 ❯ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts:119:30
    117|     for (const [label, section] of sections) {
    118|       expect(section, `${label} missing MCP config asymmetry section`)…
    119|       expect(section, label).toMatch(/prefer/i);
       |                              ^
    120|       expect(section, label).toMatch(/Marketplace plugin account sign-…
    121|       expect(section, label).toMatch(/Authorization:\s*Bearer\s*\$\{BK…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  22:23:53
   Duration  455ms (transform 39%, import 29%, setup 20%, tests 10%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-qrBQ8J/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
