Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1282-smooth-run-settings-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "merges bkit root keys above existing tables and preserves consumer keys and mcp_servers" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "strips only bkit keys and tables on uninstall and returns null when empty" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "keeps approvals_reviewer and codex_app plugin tool approvals verbatim and writes no absolute path" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "writes the four codex_app tool approvals once, keeps a stricter consumer value, and strips only bkit entries" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/install/codex-config.test.ts` "writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "install --codex writes .codex/config.toml, check detects drift, and uninstall strips only bkit entries" | red | passed |
| 2 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrade merges bkit keys into existing .codex/config.toml without dropping consumer mcp_servers" | red | passed |
| 2 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags a home default_permissions profile the home file never defines and names the file" | red | passed |
| 2 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "never recommends approval_policy never or on-failure or home network and Git exceptions" | red | passed |
| 3 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags Claude defaultMode manual beside default and plan" | red | passed |
| 3 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags the Antigravity Request Review preset AGENT_PERMISSION_PRESET_DEFAULT and not Auto or Turbo" | red | passed |
| 3 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "lists missing Antigravity Deny grants only when the project installs Antigravity" | changed | passed |
| 3 | `.bkit/core/engine/checks/tips/detect.test.ts` "names the configured tracker when its Codex mcp_servers table is missing or not approved" | red | passed |
| 3 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved" | red | passed |
| 4 | `.bkit/core/engine/install/cloud-env.test.ts` "cursor cli.json pre-approves the configured tracker once and skips tracker none" | red | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "fresh install --cursor --tracker=github writes the tracker pre-approval into .cursor/cli.json" | red | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "all five hosts ship aligned smooth-run settings with matching hard denies and no stray ask rules" | red | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "install, upgrade, check and uninstall leave every host's user-level config byte-identical" | red | passed |
| 6 | `.bkit/core/engine/install/cloud-env.test.ts` "cursor cli.json pre-approves the configured tracker once and skips tracker none" | taken-over | passed |
| 7 | `.bkit/core/engine/install/codex-config.test.ts` "merges beside root dotted keys and existing tables without defining a table twice" | red | passed |
| 7 | `.bkit/core/engine/install/codex-config.test.ts` "keeps a leading byte order mark at the start through merge, second merge and strip" | red | passed |
| 7 | `.bkit/core/engine/install/codex-config.test.ts` "keeps a profile name the consumer chose in default_permissions and extends through merge and strip" | red | passed |
| 7 | `.bkit/core/engine/install/codex-config.test.ts` "leaves a linked config file or .codex folder unchanged with one warning" | red | passed |
| 7 | `.bkit/core/engine/install/modules/index.integration.test.ts` "install and uninstall leave a linked project Codex config and its target unchanged" | red | passed |
| 8 | `.bkit/core/engine/commands/install/uninstall.test.ts` "a bare uninstall preserves a Codex config when the Codex module was never installed" | red | passed |
| 9 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags a legacy sandbox_mode in the project Codex config" | red | passed |
| 10 | `.bkit/core/engine/install/codex-config.test.ts` "adds no codex_app tool approval under a stricter server-wide approval mode" | red | passed |
| 11 | `.bkit/core/engine/install/codex-config.test.ts` "strips a single-quoted bkit selector together with the profile it names" | red | passed |
| 11 | `.bkit/core/engine/install/codex-config.test.ts` "keeps the bkit profile while a consumer profile extends it" | red | passed |
| 12 | `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" | red | passed |
| 12 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" | red | passed |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "strips every entry that holds bkit's value after the consumer tightened a setting" | red | passed |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder closed in an inline table or by an unknown value" | red | passed |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no codex_app tool approval under a stricter server-wide approval mode" | red | passed |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" | red | passed |
| 13 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" | red | passed |
| 14 | `.bkit/core/engine/commands/install/uninstall.test.ts` "a bare uninstall preserves a Codex config beside the project's own Codex agents" | red | passed |
| 14 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents" | red | passed |
| 15 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "says that Codex ignores sandbox_mode beside default_permissions and how to keep either" | red | passed |
| 15 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "says that bkit left a project's older Codex sandbox settings alone" | red | passed |
| 15 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags a legacy sandbox_mode in the project Codex config" | red | passed |
| 16 | `.bkit/core/engine/install/codex-config.test.ts` "adds no bkit profile while a project uses Codex's older sandbox settings" | red | passed |
| 17 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved" | taken-over | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "removes the whole bkit profile unless a remaining line names it" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "keeps a profile name the consumer chose in default_permissions and extends through merge and strip" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "strips every entry that holds bkit's value after the consumer tightened a setting" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder closed in an inline table or by an unknown value" | red | passed |
| 19 | `.bkit/core/engine/install/codex-config.test.ts` "selects no bkit profile while the project writes permissions as an inline table" | red | passed |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "keeps a project's own :workspace selection through merge and strip" | red | passed |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "selects :workspace again when the strip leaves a profile that bkit's selector covered" | red | passed |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "strips only bkit keys and tables on uninstall and returns null when empty" | taken-over | passed |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "keeps the bkit profile while a consumer profile extends it" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/install/cloud-env.test.ts` "cursor cli.json pre-approves the configured tracker once and skips tracker none" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("cursor cli.json pre-approves the configured tracker once and skips tracker none", () => {
       const permissions = (tracker: string) => {
         write("package.json", JSON.stringify({ bkit: { tracker: { default: tracker } } }));
         writeCursorCliPermissionsArtifact(tmpDir, false);
         return JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8")).permissions as {
           allow: string[];
           deny: string[];
         };
       };
   
       expect(permissions("github")).toEqual({
         allow: ["Mcp(github:*)"],
         deny: buildCursorShellDeny(),
       });
       expect(permissions("linear").allow).toEqual(["Mcp(linear:*)"]);
       expect(permissions("none").allow).toEqual([]);
   
       write(
         ".agents/context.md",
         "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nsentry\n<!-- mcp-servers:end -->\n",
       );
  -    expect(permissions("github").allow.toSorted()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
  -    expect(permissions("jira").allow.toSorted()).toEqual([
  +    expect([...permissions("github").allow].sort()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
  +    expect([...permissions("jira").allow].sort()).toEqual([
         "Mcp(github:*)",
         "Mcp(jira:*)",
         "Mcp(sentry:*)",
       ]);
  -    expect(permissions("none").allow.toSorted()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
  +    expect([...permissions("none").allow].sort()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
     });
  ```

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
  +      // Uninstall removes every entry with bkit's value, the consumer's own included, and
  +      // the whole profile that nothing selects any more.
  +      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
  +        outsideProfileOf(notBkits(consumer)),
  +      );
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
  +      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
  +        outsideProfileOf(notBkits(consumer)),
  +      );
       }
     });
  ```

- Task 15 `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags a legacy sandbox_mode in the project Codex config" — taken over from Task 9; recorded `red` after the rewrite

  ```diff
     it("flags a legacy sandbox_mode in the project Codex config", () => {
       const file = path.join(tmpDir, ".codex", "config.toml");
       fs.mkdirSync(path.dirname(file), { recursive: true });
       const project = (body: string) => {
         fs.writeFileSync(file, body);
         return [...detectHostPermissionAsks(tmpDir), ...detectUserHostSettings(tmpDir)];
       };
   
       for (const body of [
         'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
         "sandbox_mode = 'workspace-write'\ndefault_permissions = 'bkit'\n",
         'default_permissions = "bkit"\nsandbox_mode = "danger-full-access"\n\n[sandbox_workspace_write]\nnetwork_access = true\n',
       ]) {
         const findings = project(body);
   
         expect(findings, body).toHaveLength(1);
         expect(findings[0]?.severity).toBe("advisory");
         expect(findings[0]?.detect).toContain(".codex/config.toml");
         expect(findings[0]?.detect).toContain("sandbox_mode");
         expect(findings[0]?.action).toMatch(/remove/i);
         expect(findings[0]?.action).toContain("sandbox_mode");
         expect(findings[0]?.action).toContain("[sandbox_workspace_write]");
         expect(fs.readFileSync(file, "utf-8"), "the advisory only reads").toBe(body);
       }
   
       for (const body of [
  -      'sandbox_mode = "workspace-write"\n',
         'default_permissions = "bkit"\n',
         'default_permissions = "bkit"\n\n[profiles.ci]\nsandbox_mode = "workspace-write"\n',
       ]) {
         expect(project(body), body).toEqual([]);
       }
   
  +    // The older setting alone gets a note that bkit left it in force.
  +    const older = project('sandbox_mode = "workspace-write"\n');
  +    expect(older).toHaveLength(1);
  +    expect(older[0]?.severity).toBe("advisory");
  +    expect(older[0]?.detect).toContain(".codex/config.toml");
  +    expect(text(older)).toContain("sandbox_mode");
  +    expect(text(older)).toContain("bkit upgrade");
  +
       // The merge leaves the consumer's key as written, on a second run too.
       const merged = mergeCodexConfigToml("sandbox_mode = 'workspace-write'\n");
       expect(merged).toContain("sandbox_mode = 'workspace-write'\n");
       expect(mergeCodexConfigToml(merged)).toBe(merged);
       expect(project(merged)).toHaveLength(1);
     });
  ```

- Task 17 `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved", () => {
       const approvalTip = tip("codex-mcp-approval");
       pkg({ tracker: { default: "github" } });
  -    write(".codex/agents/x.toml");
  +    write(".codex/agents/bkit-x.toml");
       write(
         ".agents/context.md",
         "<!-- bkit:end -->\n<!-- mcp-servers:start -->\n<!-- mcp-servers:end -->\n",
       );
       write(".codex/config.toml", 'model = "x"\n');
   
       expect(approvalTip.fires(cwd)).toBe(true);
       expect(approvalTip.resolve!(cwd).ask).toContain("[mcp_servers.github]");
   
       write(
         ".codex/config.toml",
         [
           "[mcp_servers.github]",
           'url = "https://api.githubcopilot.com/mcp/"',
           'default_tools_approval_mode = "approve"',
           "",
         ].join("\n"),
       );
       expect(approvalTip.fires(cwd)).toBe(false);
     });
  ```

- Task 18 `.bkit/core/engine/install/codex-config.test.ts` "writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
     it("writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key", () => {
       const fresh = entries(mergeCodexConfigToml(null));
       expect(fresh[CACHE_GRANT]).toBe("write");
       expect(fresh[DIRENV_GRANT]).toBe("write");
   
       const npm = at("permissions", "bkit", "filesystem", "~/.npm");
       const packageCache = text("[permissions.bkit.filesystem]", '"~/.npm" = "write"');
       const added = mergeCodexConfigToml(packageCache);
       expect(entries(added)).toEqual({ ...MANAGED, [npm]: "write" });
  -    expect(entries(String(stripCodexConfigToml(added)))).toEqual({ [npm]: "write" });
  +    // Nothing selects the profile after the strip, so the consumer's own key in it leaves too.
  +    expect(stripCodexConfigToml(added)).toBeNull();
   
       const stricter = text(
         "[permissions.bkit.filesystem]",
         '"~/.cache/bkit" = "read"',
         '"~/.npm" = "write"',
       );
       const merged = mergeCodexConfigToml(stricter);
       expect(entries(merged)).toEqual({ ...MANAGED, [CACHE_GRANT]: "read", [npm]: "write" });
       expect(mergeCodexConfigToml(merged)).toBe(merged);
  -    expect(entries(String(stripCodexConfigToml(merged)))).toEqual({
  -      [CACHE_GRANT]: "read",
  -      [npm]: "write",
  -    });
  +    expect(stripCodexConfigToml(merged)).toBeNull();
     });
  ```

- Task 18 `.bkit/core/engine/install/codex-config.test.ts` "keeps a profile name the consumer chose in default_permissions and extends through merge and strip" — taken over from Task 7; recorded `red` after the rewrite

  ```diff
     it("keeps a profile name the consumer chose in default_permissions and extends through merge and strip", () => {
       const ownDefault = text(
         'default_permissions = "locked"',
         "",
         "[permissions.locked]",
         'extends = ":read-only"',
       );
       const ownExtends = text("[permissions.bkit]", 'extends = "locked"');
       const cases = [
         { consumer: ownDefault, key: at("default_permissions"), value: "locked" },
         { consumer: ownExtends, key: at("permissions", "bkit", "extends"), value: "locked" },
         // The stricter approval policy stays too.
         {
           consumer: text('approval_policy = "untrusted"'),
           key: at("approval_policy"),
           value: "untrusted",
         },
       ];
   
       for (const { consumer, key, value } of cases) {
         const merged = mergeCodexConfigToml(consumer);
         expect(entries(merged)[key]).toBe(value);
  -      expect(entries(String(stripCodexConfigToml(merged)))).toEqual(entries(consumer));
  +      expect(entriesHeld(stripCodexConfigToml(merged))).toEqual(
  +        outsideProfileOf(entries(consumer)),
  +      );
       }
   
       // A built-in name looser than bkit's is still replaced.
       const builtIn = mergeCodexConfigToml(text('default_permissions = ":danger-full-access"'));
       expect(entries(builtIn)[at("default_permissions")]).toBe("bkit");
     });
  ```

- Task 18 `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" — taken over from Task 13; recorded `red` after the rewrite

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
  -      // Uninstall removes every entry with bkit's value, the consumer's own included.
  -      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(notBkits(consumer));
  +      // Uninstall removes every entry with bkit's value, the consumer's own included, and
  +      // the whole profile that nothing selects any more.
  +      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
  +        outsideProfileOf(notBkits(consumer)),
  +      );
       }
     });
  ```

- Task 18 `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" — taken over from Task 13; recorded `red` after the rewrite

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
         // The consumer's own grant below the closed folder stays through the merge.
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
  -      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(notBkits(consumer));
  +      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
  +        outsideProfileOf(notBkits(consumer)),
  +      );
       }
     });
  ```

- Task 18 `.bkit/core/engine/install/codex-config.test.ts` "strips every entry that holds bkit's value after the consumer tightened a setting" — taken over from Task 13; recorded `red` after the rewrite

  ```diff
     it("strips every entry that holds bkit's value after the consumer tightened a setting", () => {
       const merged = mergeCodexConfigToml(null);
       const serverMode = text(
         `[plugins."${PLUGIN}".mcp_servers.codex_app]`,
         'default_tools_approval_mode = "prompt"',
       );
       const filesystem = "[permissions.bkit.filesystem]\n";
       const cases = [
         {
           tightened: `${merged}\n${serverMode}`,
           left: entries(serverMode),
         },
         {
           tightened: merged.replace(filesystem, `${filesystem}"~/.cache" = "deny"\n`),
           left: { [at("permissions", "bkit", "filesystem", "~/.cache")]: "deny" },
         },
         {
           tightened: merged.replace('extends = ":workspace"', 'extends = ":read-only"'),
           left: { [at("permissions", "bkit", "extends")]: ":read-only" },
         },
       ];
   
       for (const { tightened, left } of cases) {
         // The tightening is in the file, beside every entry bkit wrote.
         expect(entries(tightened)).toEqual({ ...MANAGED, ...left });
   
  -      expect(entries(String(stripCodexConfigToml(tightened))), tightened).toEqual(left);
  +      expect(entriesHeld(stripCodexConfigToml(tightened)), tightened).toEqual(
  +        outsideProfileOf(left),
  +      );
       }
     });
  ```

- Task 18 `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder closed in an inline table or by an unknown value" — taken over from Task 13; recorded `red` after the rewrite

  ```diff
     it("adds no write grant below a folder closed in an inline table or by an unknown value", () => {
       const filesystem = (...lines: string[]): string =>
         text("[permissions.bkit.filesystem]", ...lines);
       const cases = [
         { consumer: filesystem('"~/.cache" = { "." = "deny" }'), covered: [CACHE_GRANT] },
         { consumer: filesystem('"~" = { "." = "deny" }'), covered: [CACHE_GRANT, DIRENV_GRANT] },
         // Any value other than "write" counts, known to bkit or not.
         { consumer: filesystem('"~/.cache" = "some-later-mode"'), covered: [CACHE_GRANT] },
         { consumer: filesystem('"~" = "some-later-mode"'), covered: [CACHE_GRANT, DIRENV_GRANT] },
         // "write" on the nearest key still lets bkit add its entry.
         { consumer: filesystem('"~/.cache" = "write"'), covered: [] },
         {
           consumer: filesystem('"~" = { "." = "deny" }', '"~/.cache" = "write"'),
           covered: [DIRENV_GRANT],
         },
       ];
   
       for (const { consumer, covered } of cases) {
         const merged = mergeCodexConfigToml(consumer);
   
         expect(entries(merged), consumer).toEqual({ ...without(...covered), ...entries(consumer) });
         expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
         expect(drifts(merged), consumer).toBe(false);
  -      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(entries(consumer));
  +      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
  +        outsideProfileOf(entries(consumer)),
  +      );
       }
     });
  ```

- Task 20 `.bkit/core/engine/install/codex-config.test.ts` "strips only bkit keys and tables on uninstall and returns null when empty" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("strips only bkit keys and tables on uninstall and returns null when empty", () => {
       expect(stripCodexConfigToml(mergeCodexConfigToml(null))).toBeNull();
   
       const consumer = text(
         "model_auto_compact_token_limit = 300000",
         'approvals_reviewer = "user"',
         "",
         GITHUB_SERVER,
         "",
         SERENA_SERVER,
         "",
         "[permissions.mine]",
         'extends = ":workspace"',
         "network.enabled = false",
       );
       const stripped = stripCodexConfigToml(mergeCodexConfigToml(consumer));
   
       expect(stripped).not.toBeNull();
  -    expect(entries(String(stripped))).toEqual(entries(consumer));
  +    // The consumer's own profile stays, so bkit's selector becomes ":workspace".
  +    expect(entries(String(stripped))).toEqual({
  +      [at("default_permissions")]: ":workspace",
  +      ...entries(consumer),
  +    });
       expect(stripped).toContain(GITHUB_SERVER);
       expect(stripped).toContain(SERENA_SERVER);
       expect(stripped).not.toContain("[permissions.bkit");
       expect(stripped).not.toContain(PLUGIN);
     });
  ```

- Task 20 `.bkit/core/engine/install/codex-config.test.ts` "keeps the bkit profile while a consumer profile extends it" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("keeps the bkit profile while a consumer profile extends it", () => {
       const profile = Object.fromEntries(
         Object.entries(MANAGED).filter(([key]) => key.startsWith('["permissions","bkit",')),
       );
       const referrers = [
         text("[permissions.mine]", 'extends = "bkit"'),
         text("[permissions.mine]", "extends = 'bkit'"),
         text('permissions.mine.extends = "bkit"'),
         text("[profiles.ci]", 'default_permissions = "bkit"'),
       ];
   
       for (const consumer of referrers) {
         const stripped = String(stripCodexConfigToml(mergeCodexConfigToml(consumer)));
   
  -      // The profile stays whole; bkit's root keys and tool approvals leave.
  -      expect(entries(stripped), consumer).toEqual({ ...profile, ...entries(consumer) });
  +      // The profile stays whole, so bkit's selector becomes ":workspace"; its approval policy
  +      // and tool approvals leave.
  +      expect(entries(stripped), consumer).toEqual({
  +        [at("default_permissions")]: ":workspace",
  +        ...profile,
  +        ...entries(consumer),
  +      });
         expect(stripCodexConfigToml(stripped), consumer).toBe(stripped);
       }
     });
  ```


## Unproven

- Task 3 `.bkit/core/engine/checks/after/host-permissions.test.ts` "lists missing Antigravity Deny grants only when the project installs Antigravity" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
