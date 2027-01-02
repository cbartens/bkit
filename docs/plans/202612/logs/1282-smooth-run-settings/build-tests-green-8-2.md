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
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "removes the whole bkit profile unless a remaining line names it" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "keeps a profile name the consumer chose in default_permissions and extends through merge and strip" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "adds no network or write grant to a bkit profile that extends read-only" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder the consumer denied or made read-only" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "strips every entry that holds bkit's value after the consumer tightened a setting" | red | passed |
| 18 | `.bkit/core/engine/install/codex-config.test.ts` "adds no write grant below a folder closed in an inline table or by an unknown value" | red | passed |

## Gaps

None.

## Taken over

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

