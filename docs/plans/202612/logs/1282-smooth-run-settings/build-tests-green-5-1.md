Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1282-smooth-run-settings-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "strips every entry that holds bkit's value after the consumer tightened a setting" | red | passed |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder closed in an inline table or by an unknown value" | red | passed |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no codex_app tool approval under a stricter server-wide approval mode" | red | passed |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" | red | passed |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" | red | passed |

## Gaps

None.

## Taken over

- Task 13 `.bkit/core/engine/install/codex-config.test.ts` "adds no codex_app tool approval under a stricter server-wide approval mode" — taken over from Task 10; recorded `red` after the rewrite

  ```diff
     it("adds no codex_app tool approval under a stricter server-wide approval mode", () => {
       const serverHeader = `[plugins."${PLUGIN}".mcp_servers.codex_app]`;
       const others = without(...TOOLS.map(toolMode));
       const stricter = [
         text(serverHeader, 'default_tools_approval_mode = "prompt"'),
         text(serverHeader, "default_tools_approval_mode = 'writes'"),
         text(serverHeader, 'default_tools_approval_mode = "auto"'),
         // Any value other than "approve" counts, known to bkit or not.
         text(serverHeader, 'default_tools_approval_mode = "some-later-mode"'),
         text(`[plugins."${PLUGIN}".mcp_servers]`, 'codex_app.default_tools_approval_mode = "prompt"'),
         text(
           serverHeader,
           'default_tools_approval_mode = "prompt"',
           "",
           PLUGIN_HEADER,
           'list_threads.approval_mode = "approve"',
         ),
       ];
   
       for (const consumer of stricter) {
         const merged = mergeCodexConfigToml(consumer);
   
         expect(entries(merged), consumer).toEqual({ ...others, ...entries(consumer) });
         expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
         expect(drifts(merged), consumer).toBe(false);
       }
   
  -    // The consumer's own approval of one of the four is not bkit's, so uninstall keeps it.
  -    const ownTool = text(
  -      serverHeader,
  -      'default_tools_approval_mode = "prompt"',
  -      "",
  -      PLUGIN_HEADER,
  -      'create_thread.approval_mode = "approve"',
  -    );
  +    // The consumer's own line that equals bkit's approval leaves on uninstall too, which only
  +    // makes the config stricter.
  +    const serverMode = text(serverHeader, 'default_tools_approval_mode = "prompt"');
  +    const ownTool = text(serverMode, PLUGIN_HEADER, 'create_thread.approval_mode = "approve"');
       const stripped = stripCodexConfigToml(mergeCodexConfigToml(ownTool));
  -    expect(entries(String(stripped))).toEqual(entries(ownTool));
  +    expect(entries(String(stripped))).toEqual(entries(serverMode));
   
       // A server-wide "approve" is not stricter.
       const approving = text(serverHeader, 'default_tools_approval_mode = "approve"');
       expect(entries(mergeCodexConfigToml(approving))).toEqual({
         ...MANAGED,
         ...entries(approving),
       });
     });
  ```

- Task 13 `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" — taken over from Task 12; recorded `red` after the rewrite

  ```diff
     it("adds no network or write grant to a bkit profile that extends read-only", () => {
       const outsideProfile = without(
         ...Object.keys(MANAGED).filter((key) => key.startsWith('["permissions","bkit",')),
       );
       const extendsLines = [
         'extends = ":read-only"',
         "extends = ':read-only'",
         // A profile name of the consumer's own is covered the same way.
         'extends = "locked"',
       ];
       const profiles = [
         ...extendsLines.map((line) => text("[permissions.bkit]", line)),
         text('permissions.bkit.extends = ":read-only"'),
         // The consumer's own entries of such a profile.
         ...extendsLines.map((line) =>
           text(
             "[permissions.bkit]",
             line,
             "network.enabled = true",
             "",
             "[permissions.bkit.filesystem]",
             '"~/.cache/bkit" = "write"',
           ),
         ),
       ];
   
       for (const consumer of profiles) {
         const merged = mergeCodexConfigToml(consumer);
   
         expect(entries(merged), consumer).toEqual({ ...outsideProfile, ...entries(consumer) });
         expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
         expect(drifts(merged), consumer).toBe(false);
  -      // Uninstall keeps what bkit could not have written there.
  -      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(entries(consumer));
  +      // Uninstall removes every entry with bkit's value, the consumer's own included.
  +      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(notBkits(consumer));
       }
     });
  ```

- Task 13 `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" — taken over from Task 12; recorded `red` after the rewrite

  ```diff
     it("adds no write grant below a folder the consumer denied or made read-only", () => {
       const filesystem = (...lines: string[]): string =>
         text("[permissions.bkit.filesystem]", ...lines);
       const workspace = (line: string): string =>
         text('[permissions.bkit.filesystem.":workspace_roots"]', line);
       const hooks = at("permissions", "bkit", "filesystem", ":workspace_roots", ".git/hooks");
       const cases = [
         { consumer: filesystem('"~/.cache" = "deny"'), covered: [CACHE_GRANT] },
         { consumer: filesystem('"~/.cache" = "read"'), covered: [CACHE_GRANT] },
         { consumer: filesystem("'~/.cache' = 'none'"), covered: [CACHE_GRANT] },
         { consumer: filesystem('"~/.local/share" = "deny"'), covered: [DIRENV_GRANT] },
         { consumer: filesystem('"~" = "read"'), covered: [CACHE_GRANT, DIRENV_GRANT] },
         // Only the nearest key above a path decides.
         {
           consumer: filesystem('"~" = "deny"', '"~/.cache" = "write"'),
           covered: [DIRENV_GRANT],
         },
         // A name that only starts the same way is not a folder above the path.
         { consumer: filesystem('"~/.ca" = "deny"'), covered: [] },
  -      // The consumer's own grant below the closed folder is not bkit's.
  +      // The consumer's own grant below the closed folder stays through the merge.
         {
           consumer: filesystem('"~/.cache" = "deny"', '"~/.cache/bkit" = "write"'),
           covered: [],
         },
         { consumer: workspace('".git" = "deny"'), covered: [hooks] },
         { consumer: workspace('".git" = "read"'), covered: [hooks] },
       ];
   
       for (const { consumer, covered } of cases) {
         const merged = mergeCodexConfigToml(consumer);
   
         expect(entries(merged), consumer).toEqual({ ...without(...covered), ...entries(consumer) });
         expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
         expect(drifts(merged), consumer).toBe(false);
  -      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(entries(consumer));
  +      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(notBkits(consumer));
       }
     });
  ```

