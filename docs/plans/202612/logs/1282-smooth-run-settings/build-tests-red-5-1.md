Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1282-smooth-run-settings-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "strips every entry that holds bkit's value after the consumer tightened a setting" | red | failure: default_permissions = "bkit" approval_policy = "on-request" [permissions.bkit] extends = ":workspace" network.enabled = true [permissions.bkit.filesystem] "~/.cache/bkit" = "write" "~/.local/share/direnv/allow" = "write" [permissions.bkit.filesystem.":workspace_roots"] ".git" = "write" ".git/hooks" = "read" [plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools] create_thread.approval_mode = "approve" send_message_to_thread.approval_mode = "approve" attach_worktree.approval_mode = "approve" set_thread_archived.approval_mode = "approve" [plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app] default_tools_approval_mode = "prompt" : expected { …(5) } to deeply equal { …(1) } |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder closed in an inline table or by an unknown value" | red | failure: [permissions.bkit.filesystem] "~/.cache" = { "." = "deny" } : expected { …(13) } to deeply equal { …(12) } |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no codex_app tool approval under a stricter server-wide approval mode" | red | failure: expected { …(2) } to deeply equal { …(1) } |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" | red | failure: [permissions.bkit] extends = ":read-only" network.enabled = true [permissions.bkit.filesystem] "~/.cache/bkit" = "write" : expected { …(3) } to deeply equal { …(1) } |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" | red | failure: [permissions.bkit.filesystem] "~/.cache" = "deny" "~/.cache/bkit" = "write" : expected { …(2) } to deeply equal { …(1) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/install/codex-config.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/codex-config.test.ts

```

## Runner output — `.bkit/core/engine/install/codex-config.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/codex-config.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/install/codex-config.test.ts (16 tests | 5 failed) 99ms
   ❯ codex config merge (16)
     ✓ merges bkit root keys above existing tables and preserves consumer keys and mcp_servers 18ms
     ✓ strips only bkit keys and tables on uninstall and returns null when empty 3ms
     ✓ keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path 4ms
     ✓ writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries 4ms
     ✓ writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key 4ms
     ✓ merges beside root dotted keys and existing tables without defining a table twice 2ms
     ✓ keeps a leading byte order mark at the start through merge, second merge and strip 2ms
     ✓ keeps a profile name the consumer chose in default_permissions and extends through merge and strip 2ms
     ✓ leaves a linked config file or .codex folder unchanged with one warning 4ms
     × adds no codex_app tool approval under a stricter server-wide approval mode 18ms
     ✓ strips a single-quoted bkit selector together with the profile it names 2ms
     ✓ keeps the bkit profile while a consumer profile extends it 3ms
     × adds no network or write grant to a bkit profile that extends read-only 9ms
     × adds no write grant below a folder the consumer denied or made read-only 17ms
     × strips every entry that holds bkit's value after the consumer tightened a setting 2ms
     × adds no write grant below a folder closed in an inline table or by an unknown value 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > adds no codex_app tool approval under a stricter server-wide approval mode
AssertionError: expected { …(2) } to deeply equal { …(1) }

- Expected
+ Received

  {
    "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"default_tools_approval_mode\"]": "prompt",
+   "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"create_thread\",\"approval_mode\"]": "approve",
  }

 ❯ .bkit/core/engine/install/codex-config.test.ts:504:39
    502|     const ownTool = text(serverMode, PLUGIN_HEADER, 'create_thread.app…
    503|     const stripped = stripCodexConfigToml(mergeCodexConfigToml(ownTool…
    504|     expect(entries(String(stripped))).toEqual(entries(serverMode));
       |                                       ^
    505|
    506|     // A server-wide "approve" is not stricter.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > adds no network or write grant to a bkit profile that extends read-only
AssertionError: [permissions.bkit]
extends = ":read-only"
network.enabled = true

[permissions.bkit.filesystem]
"~/.cache/bkit" = "write"
: expected { …(3) } to deeply equal { …(1) }

- Expected
+ Received

  {
    "[\"permissions\",\"bkit\",\"extends\"]": ":read-only",
+   "[\"permissions\",\"bkit\",\"filesystem\",\"~/.cache/bkit\"]": "write",
+   "[\"permissions\",\"bkit\",\"network\",\"enabled\"]": "true",
  }

 ❯ .bkit/core/engine/install/codex-config.test.ts:578:71
    576|       expect(drifts(merged), consumer).toBe(false);
    577|       // Uninstall removes every entry with bkit's value, the consumer…
    578|       expect(entries(String(stripCodexConfigToml(merged))), consumer).…
       |                                                                       ^
    579|     }
    580|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > adds no write grant below a folder the consumer denied or made read-only
AssertionError: [permissions.bkit.filesystem]
"~/.cache" = "deny"
"~/.cache/bkit" = "write"
: expected { …(2) } to deeply equal { …(1) }

- Expected
+ Received

  {
    "[\"permissions\",\"bkit\",\"filesystem\",\"~/.cache\"]": "deny",
+   "[\"permissions\",\"bkit\",\"filesystem\",\"~/.cache/bkit\"]": "write",
  }

 ❯ .bkit/core/engine/install/codex-config.test.ts:616:71
    614|       expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
    615|       expect(drifts(merged), consumer).toBe(false);
    616|       expect(entries(String(stripCodexConfigToml(merged))), consumer).…
       |                                                                       ^
    617|     }
    618|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > strips every entry that holds bkit's value after the consumer tightened a setting
AssertionError: default_permissions = "bkit"
approval_policy = "on-request"

[permissions.bkit]
extends = ":workspace"
network.enabled = true

[permissions.bkit.filesystem]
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

[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app]
default_tools_approval_mode = "prompt"
: expected { …(5) } to deeply equal { …(1) }

- Expected
+ Received

  {
    "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"default_tools_approval_mode\"]": "prompt",
+   "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"attach_worktree\",\"approval_mode\"]": "approve",
+   "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"create_thread\",\"approval_mode\"]": "approve",
+   "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"send_message_to_thread\",\"approval_mode\"]": "approve",
+   "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"set_thread_archived\",\"approval_mode\"]": "approve",
  }

 ❯ .bkit/core/engine/install/codex-config.test.ts:646:75
    644|       expect(entries(tightened)).toEqual({ ...MANAGED, ...left });
    645|
    646|       expect(entries(String(stripCodexConfigToml(tightened))), tighten…
       |                                                                           ^
    647|     }
    648|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > adds no write grant below a folder closed in an inline table or by an unknown value
AssertionError: [permissions.bkit.filesystem]
"~/.cache" = { "." = "deny" }
: expected { …(13) } to deeply equal { …(12) }

- Expected
+ Received

@@ -3,10 +3,11 @@
    "[\"default_permissions\"]": "bkit",
    "[\"permissions\",\"bkit\",\"extends\"]": ":workspace",
    "[\"permissions\",\"bkit\",\"filesystem\",\":workspace_roots\",\".git\"]": "write",
    "[\"permissions\",\"bkit\",\"filesystem\",\":workspace_roots\",\".git/hooks\"]": "read",
    "[\"permissions\",\"bkit\",\"filesystem\",\"~/.cache\"]": "{ \".\" = \"deny\" }",
+   "[\"permissions\",\"bkit\",\"filesystem\",\"~/.cache/bkit\"]": "write",
    "[\"permissions\",\"bkit\",\"filesystem\",\"~/.local/share/direnv/allow\"]": "write",
    "[\"permissions\",\"bkit\",\"network\",\"enabled\"]": "true",
    "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"attach_worktree\",\"approval_mode\"]": "approve",
    "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"create_thread\",\"approval_mode\"]": "approve",
    "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"send_message_to_thread\",\"approval_mode\"]": "approve",

 ❯ .bkit/core/engine/install/codex-config.test.ts:670:41
    668|       const merged = mergeCodexConfigToml(consumer);
    669|
    670|       expect(entries(merged), consumer).toEqual({ ...without(...covere…
       |                                         ^
    671|       expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
    672|       expect(drifts(merged), consumer).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 11 passed (16)
   Start at  08:40:44
   Duration  372ms (tests 42%, transform 24%, import 23%, setup 9%, worker 2%)

JUNIT report written to /tmp/bkit-test-report-5AKPC6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
