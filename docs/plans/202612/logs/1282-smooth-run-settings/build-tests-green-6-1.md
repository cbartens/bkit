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
| 14 | `.bkit/core/engine/commands/install/uninstall.test.ts` "a bare uninstall preserves a Codex config beside the project's own Codex agents" | red | passed |
| 14 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents" | red | passed |
| 15 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "says that Codex ignores sandbox_mode beside default_permissions and how to keep either" | red | passed |
| 15 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "says that bkit left a project's older Codex sandbox settings alone" | red | passed |
| 15 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "flags a legacy sandbox_mode in the project Codex config" | red | passed |
| 16 | `.bkit/core/engine/install/codex-config.test.ts` "adds no bkit profile while a project uses Codex's older sandbox settings" | red | passed |

## Gaps

None.

## Taken over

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

