Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1282-smooth-run-settings-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "removes the whole bkit profile unless a remaining line names it" | red | failure: model = "x" default_permissions = "bkit" approval_policy = "on-request" [mcp_servers.github] url = "https://api.githubcopilot.com/mcp/" bearer_token_env_var = "BKIT_GH_TOKEN" http_headers = { "X-MCP-Toolsets" = "context,issues" } [permissions.bkit] extends = ":workspace" network.enabled = true [permissions.bkit.filesystem] "~/.npm" = "write" "~/.cache/bkit" = "write" "~/.local/share/direnv/allow" = "write" [permissions.bkit.filesystem.":workspace_roots"] ".git" = "write" ".git/hooks" = "read" [plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools] create_thread.approval_mode = "approve" send_message_to_thread.approval_mode = "approve" attach_worktree.approval_mode = "approve" set_thread_archived.approval_mode = "approve" : expected 'model = "x"\n\n[mcp_servers.github]\n…' not to contain '[permissions.bkit.filesystem]' |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key" | red | failure: expected '[permissions.bkit.filesystem]\n"~/.np…' to be null |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "keeps a profile name the consumer chose in default_permissions and extends through merge and strip" | red | failure: expected { …(1) } to deeply equal {} |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" | red | failure: [permissions.bkit] extends = ":read-only" : expected { …(1) } to deeply equal {} |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" | red | failure: [permissions.bkit.filesystem] "~/.cache" = "deny" : expected { …(1) } to deeply equal {} |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "strips every entry that holds bkit's value after the consumer tightened a setting" | red | failure: default_permissions = "bkit" approval_policy = "on-request" [permissions.bkit] extends = ":workspace" network.enabled = true [permissions.bkit.filesystem] "~/.cache" = "deny" "~/.cache/bkit" = "write" "~/.local/share/direnv/allow" = "write" [permissions.bkit.filesystem.":workspace_roots"] ".git" = "write" ".git/hooks" = "read" [plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools] create_thread.approval_mode = "approve" send_message_to_thread.approval_mode = "approve" attach_worktree.approval_mode = "approve" set_thread_archived.approval_mode = "approve" : expected { …(1) } to deeply equal {} |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder closed in an inline table or by an unknown value" | red | failure: [permissions.bkit.filesystem] "~/.cache" = { "." = "deny" } : expected { …(1) } to deeply equal {} |

## Gaps

None.

## Lint output — `.bkit/core/engine/install/codex-config.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1282-smooth-run-settings
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/codex-config.test.ts

```

## Runner output — `.bkit/core/engine/install/codex-config.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1282-smooth-run-settings
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/codex-config.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1282-smooth-run-settings

 ❯ .bkit/core/engine/install/codex-config.test.ts (18 tests | 7 failed) 41ms
   ❯ codex config merge (18)
     ✓ merges bkit root keys above existing tables and preserves consumer keys and mcp_servers 5ms
     ✓ strips only bkit keys and tables on uninstall and returns null when empty 1ms
     ✓ keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path 1ms
     ✓ writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries 1ms
     × writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key 3ms
     ✓ merges beside root dotted keys and existing tables without defining a table twice 1ms
     ✓ keeps a leading byte order mark at the start through merge, second merge and strip 1ms
     × keeps a profile name the consumer chose in default_permissions and extends through merge and strip 1ms
     ✓ leaves a linked config file or .codex folder unchanged with one warning 3ms
     ✓ adds no codex_app tool approval under a stricter server-wide approval mode 5ms
     ✓ strips a single-quoted bkit selector together with the profile it names 1ms
     ✓ keeps the bkit profile while a consumer profile extends it 1ms
     × adds no network or write grant to a bkit profile that extends read-only 1ms
     × adds no write grant below a folder the consumer denied or made read-only 1ms
     × strips every entry that holds bkit's value after the consumer tightened a setting 0ms
     × adds no write grant below a folder closed in an inline table or by an unknown value 1ms
     × removes the whole bkit profile unless a remaining line names it 1ms
     ✓ adds no bkit profile while a project uses Codex's older sandbox settings 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key
AssertionError: expected '[permissions.bkit.filesystem]\n"~/.np…' to be null

- Expected:
null

+ Received:
"[permissions.bkit.filesystem]
\"~/.npm\" = \"write\"
"

 ❯ .bkit/core/engine/install/codex-config.test.ts:303:41
    301|     expect(entries(added)).toEqual({ ...MANAGED, [npm]: "write" });
    302|     // Nothing selects the profile after the strip, so the consumer's …
    303|     expect(stripCodexConfigToml(added)).toBeNull();
       |                                         ^
    304|
    305|     const stricter = text(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > keeps a profile name the consumer chose in default_permissions and extends through merge and strip
AssertionError: expected { …(1) } to deeply equal {}

- Expected
+ Received

- {}
+ {
+   "[\"permissions\",\"bkit\",\"extends\"]": "locked",
+ }

 ❯ .bkit/core/engine/install/codex-config.test.ts:413:57
    411|       const merged = mergeCodexConfigToml(consumer);
    412|       expect(entries(merged)[key]).toBe(value);
    413|       expect(entriesHeld(stripCodexConfigToml(merged))).toEqual(
       |                                                         ^
    414|         outsideProfileOf(entries(consumer)),
    415|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > adds no network or write grant to a bkit profile that extends read-only
AssertionError: [permissions.bkit]
extends = ":read-only"
: expected { …(1) } to deeply equal {}

- Expected
+ Received

- {}
+ {
+   "[\"permissions\",\"bkit\",\"extends\"]": ":read-only",
+ }

 ❯ .bkit/core/engine/install/codex-config.test.ts:586:67
    584|       // Uninstall removes every entry with bkit's value, the consumer…
    585|       // the whole profile that nothing selects any more.
    586|       expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEq…
       |                                                                   ^
    587|         outsideProfileOf(notBkits(consumer)),
    588|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > adds no write grant below a folder the consumer denied or made read-only
AssertionError: [permissions.bkit.filesystem]
"~/.cache" = "deny"
: expected { …(1) } to deeply equal {}

- Expected
+ Received

- {}
+ {
+   "[\"permissions\",\"bkit\",\"filesystem\",\"~/.cache\"]": "deny",
+ }

 ❯ .bkit/core/engine/install/codex-config.test.ts:626:67
    624|       expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
    625|       expect(drifts(merged), consumer).toBe(false);
    626|       expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEq…
       |                                                                   ^
    627|         outsideProfileOf(notBkits(consumer)),
    628|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > strips every entry that holds bkit's value after the consumer tightened a setting
AssertionError: default_permissions = "bkit"
approval_policy = "on-request"

[permissions.bkit]
extends = ":workspace"
network.enabled = true

[permissions.bkit.filesystem]
"~/.cache" = "deny"
"~/.cache/bkit" = "write"
"~/.local/share/direnv/allow" = "write"

[permissions.bkit.filesystem.":workspace_roots"]
".git" = "write"
".git/hooks" = "read"

[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]
create_thread.approval_mode = "approve"
send_message_to_thread.approval_mode = "approve"
attach_worktree.approval_mode = "approve"
set_thread_archived.approval_mode = "approve"
: expected { …(1) } to deeply equal {}

- Expected
+ Received

- {}
+ {
+   "[\"permissions\",\"bkit\",\"filesystem\",\"~/.cache\"]": "deny",
+ }

 ❯ .bkit/core/engine/install/codex-config.test.ts:658:71
    656|       expect(entries(tightened)).toEqual({ ...MANAGED, ...left });
    657|
    658|       expect(entriesHeld(stripCodexConfigToml(tightened)), tightened).…
       |                                                                       ^
    659|         outsideProfileOf(left),
    660|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > adds no write grant below a folder closed in an inline table or by an unknown value
AssertionError: [permissions.bkit.filesystem]
"~/.cache" = { "." = "deny" }
: expected { …(1) } to deeply equal {}

- Expected
+ Received

- {}
+ {
+   "[\"permissions\",\"bkit\",\"filesystem\",\"~/.cache\"]": "{ \".\" = \"deny\" }",
+ }

 ❯ .bkit/core/engine/install/codex-config.test.ts:687:67
    685|       expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
    686|       expect(drifts(merged), consumer).toBe(false);
    687|       expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEq…
       |                                                                   ^
    688|         outsideProfileOf(entries(consumer)),
    689|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > removes the whole bkit profile unless a remaining line names it
AssertionError: model = "x"
default_permissions = "bkit"
approval_policy = "on-request"

[mcp_servers.github]
url = "https://api.githubcopilot.com/mcp/"
bearer_token_env_var = "BKIT_GH_TOKEN"
http_headers = { "X-MCP-Toolsets" = "context,issues" }

[permissions.bkit]
extends = ":workspace"
network.enabled = true

[permissions.bkit.filesystem]
"~/.npm" = "write"
"~/.cache/bkit" = "write"
"~/.local/share/direnv/allow" = "write"

[permissions.bkit.filesystem.":workspace_roots"]
".git" = "write"
".git/hooks" = "read"

[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]
create_thread.approval_mode = "approve"
send_message_to_thread.approval_mode = "approve"
attach_worktree.approval_mode = "approve"
set_thread_archived.approval_mode = "approve"
: expected 'model = "x"\n\n[mcp_servers.github]\n…' not to contain '[permissions.bkit.filesystem]'

- Expected
+ Received

+ model = "x"
+
+ [mcp_servers.github]
+ url = "https://api.githubcopilot.com/mcp/"
+ bearer_token_env_var = "BKIT_GH_TOKEN"
+ http_headers = { "X-MCP-Toolsets" = "context,issues" }
+
  [permissions.bkit.filesystem]
+ "~/.npm" = "write"
+

 ❯ .bkit/core/engine/install/codex-config.test.ts:709:36
    707|       const stripped = stripCodexConfigToml(edited);
    708|
    709|       expect(stripped, edited).not.toContain("[permissions.bkit.filesy…
       |                                    ^
    710|       expect(stripped, edited).toBe(project);
    711|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 11 passed (18)
   Start at  02:10:34
   Duration  238ms (tests 38%, transform 32%, import 15%, setup 13%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-0IXZic/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
