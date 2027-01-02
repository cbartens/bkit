Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 9, attempt 1

Plan: `docs/plans/202612/1282-smooth-run-settings-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/install/codex-config.test.ts` "selects no bkit profile while the project writes permissions as an inline table" | red | failure: default_permissions = ":workspace" permissions = { mine = { extends = ":workspace" } } : expected { …(7) } to deeply equal { …(7) } |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "keeps a project's own :workspace selection through merge and strip" | red | failure: default_permissions = ":workspace" : expected 'default_permissions = "bkit"\napprova…' to contain 'default_permissions = ":workspace"\n' |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "selects :workspace again when the strip leaves a profile that bkit's selector covered" | red | failure: expected 'bkit' to be ':workspace' // Object.is equality |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "strips only bkit keys and tables on uninstall and returns null when empty" | taken-over | taken over from TASK 1 and passing after its rewrite: changed hands, not proven failing |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "keeps the bkit profile while a consumer profile extends it" | taken-over | taken over from TASK 11 and passing after its rewrite: changed hands, not proven failing |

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

 ❯ .bkit/core/engine/install/codex-config.test.ts (22 tests | 3 failed) 93ms
   ❯ codex config merge (22)
     ✓ merges bkit root keys above existing tables and preserves consumer keys and mcp_servers 8ms
     ✓ strips only bkit keys and tables on uninstall and returns null when empty 2ms
     ✓ keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path 2ms
     ✓ writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries 2ms
     ✓ writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key 2ms
     ✓ merges beside root dotted keys and existing tables without defining a table twice 1ms
     ✓ keeps a leading byte order mark at the start through merge, second merge and strip 1ms
     ✓ keeps a profile name the consumer chose in default_permissions and extends through merge and strip 1ms
     ✓ leaves a linked config file or .codex folder unchanged with one warning 4ms
     ✓ adds no codex_app tool approval under a stricter server-wide approval mode 7ms
     ✓ strips a single-quoted bkit selector together with the profile it names 1ms
     ✓ keeps the bkit profile while a consumer profile extends it 1ms
     ✓ adds no network or write grant to a bkit profile that extends read-only 7ms
     ✓ adds no write grant below a folder the consumer denied or made read-only 15ms
     ✓ strips every entry that holds bkit's value after the consumer tightened a setting 1ms
     ✓ adds no write grant below a folder closed in an inline table or by an unknown value 8ms
     ✓ removes the whole bkit profile unless a remaining line names it 2ms
     ✓ removes the comment lines inside the bkit profile and keeps the ones outside it 1ms
     × selects :workspace again when the strip leaves a profile that bkit's selector covered 4ms
     ✓ adds no bkit profile while a project uses Codex's older sandbox settings 20ms
     × selects no bkit profile while the project writes permissions as an inline table 2ms
     × keeps a project's own :workspace selection through merge and strip 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > selects :workspace again when the strip leaves a profile that bkit's selector covered
AssertionError: expected 'bkit' to be ':workspace' // Object.is equality

Expected: ":workspace"
Received: "bkit"

 ❯ .bkit/core/engine/install/codex-config.test.ts:829:56
    827|     const independent = own(":workspace", ":workspace");
    828|     const merged = mergeCodexConfigToml(independent);
    829|     expect(entries(merged)[at("default_permissions")]).toBe(":workspac…
       |                                                        ^
    830|     expect(stripCodexConfigToml(merged)).toBe(independent);
    831|     expect(stripCodexConfigToml(independent)).toBe(independent);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > selects no bkit profile while the project writes permissions as an inline table
AssertionError: default_permissions = ":workspace"
permissions = { mine = { extends = ":workspace" } }
: expected { …(7) } to deeply equal { …(7) }

- Expected
+ Received

@@ -1,8 +1,8 @@
  {
    "[\"approval_policy\"]": "on-request",
-   "[\"default_permissions\"]": ":workspace",
+   "[\"default_permissions\"]": "bkit",
    "[\"permissions\"]": "{ mine = { extends = \":workspace\" } }",
    "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"attach_worktree\",\"approval_mode\"]": "approve",
    "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"create_thread\",\"approval_mode\"]": "approve",
    "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"send_message_to_thread\",\"approval_mode\"]": "approve",
    "[\"plugins\",\"codex-app-tools@openai-bundled\",\"mcp_servers\",\"codex_app\",\"tools\",\"set_thread_archived\",\"approval_mode\"]": "approve",

 ❯ .bkit/core/engine/install/codex-config.test.ts:946:41
    944|
    945|       // approval_policy and the four codex_app approvals still arrive.
    946|       expect(entries(merged), consumer).toEqual({ ...without(...absent…
       |                                         ^
    947|       expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
    948|       expect(drifts(merged), consumer).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/install/codex-config.test.ts > codex config merge > keeps a project's own :workspace selection through merge and strip
AssertionError: default_permissions = ":workspace"
: expected 'default_permissions = "bkit"\napprova…' to contain 'default_permissions = ":workspace"\n'

- Expected
+ Received

- default_permissions = ":workspace"
+ default_permissions = "bkit"
+ approval_policy = "on-request"
+
+ [permissions.bkit]
+ extends = ":workspace"
+ network.enabled = true
+
+ [permissions.bkit.filesystem]
+ "~/.cache/bkit" = "write"
+ "~/.local/share/direnv/allow" = "write"
+
+ [permissions.bkit.filesystem.":workspace_roots"]
+ ".git" = "write"
+ ".git/hooks" = "read"
+
+ [plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]
+ create_thread.approval_mode = "approve"
+ send_message_to_thread.approval_mode = "approve"
+ attach_worktree.approval_mode = "approve"
+ set_thread_archived.approval_mode = "approve"


 ❯ .bkit/core/engine/install/codex-config.test.ts:970:34
    968|         const merged = mergeCodexConfigToml(consumer);
    969|
    970|         expect(merged, consumer).toContain(`${line}\n`);
       |                                  ^
    971|         // The bkit profile is still added; it applies only when the p…
    972|         expect(entries(merged), consumer).toEqual({ ...MANAGED, ...ent…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 19 passed (22)
   Start at  09:16:43
   Duration  425ms (tests 49%, transform 21%, import 16%, setup 13%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-uX9a4x/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
