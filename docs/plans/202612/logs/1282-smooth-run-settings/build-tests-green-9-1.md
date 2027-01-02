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
| 19 | `.bkit/core/engine/install/codex-config.test.ts` "selects no bkit profile while the project writes permissions as an inline table" | red | passed |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "keeps a project's own :workspace selection through merge and strip" | red | passed |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "selects :workspace again when the strip leaves a profile that bkit's selector covered" | red | passed |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "strips only bkit keys and tables on uninstall and returns null when empty" | taken-over | passed |
| 20 | `.bkit/core/engine/install/codex-config.test.ts` "keeps the bkit profile while a consumer profile extends it" | taken-over | passed |

## Gaps

None.

## Taken over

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

