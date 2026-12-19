Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1121-enable-tracker-advisories-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor never advises bkit install --codex for the consumer-owned .codex/config.toml" | red | passed |
| 10 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints codex host diagnostics when codex is installed" | red | passed |

## Gaps

None.

## Taken over

- Task 10 `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints codex host diagnostics when codex is installed" — taken over from Task 7; recorded `red` after the rewrite

  ```diff
     it("runDoctor prints codex host diagnostics when codex is installed", async () => {
       await runDoctor(new Set(), null);
       expect(out()).not.toContain("--- codex host diagnostics ---");
   
       logSpy.mockClear();
       fs.mkdirSync(path.join(cwd, ".codex", "agents"), { recursive: true });
       fs.writeFileSync(path.join(cwd, ".codex", "hooks.json"), '{"hooks":{}}', "utf-8");
       mockWhich({ codex: "/usr/local/bin/codex" });
       await runDoctor(new Set(), null);
       const hooksOnlyOut = out();
       expect(hooksOnlyOut).toContain("--- codex host diagnostics ---");
       expect(hooksOnlyOut).toContain("codex binary: FOUND (/usr/local/bin/codex)");
       expect(hooksOnlyOut).toContain(".codex/hooks.json: PRESENT");
  -    expect(hooksOnlyOut).toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
  +    expect(hooksOnlyOut).not.toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
   
       logSpy.mockClear();
       fs.unlinkSync(path.join(cwd, ".codex", "hooks.json"));
       fs.writeFileSync(path.join(cwd, ".codex", "config.toml"), 'model = "gpt-6.1-sol"\n', "utf-8");
       mockWhich({});
       await expect(runDoctor(new Set(), null)).resolves.toBeUndefined();
       const configOnlyOut = out();
       expect(configOnlyOut).toContain("--- codex host diagnostics ---");
       expect(configOnlyOut).toContain("codex binary: NOT FOUND");
       expect(configOnlyOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");
  -    expect(configOnlyOut).toContain(".codex/config.toml: PRESENT");
   
       logSpy.mockClear();
       fs.rmSync(path.join(cwd, ".codex"), { recursive: true, force: true });
       await expect(runDoctor(new Set(["codex"]), null)).resolves.toBeUndefined();
       const flagOut = out();
       expect(flagOut).toContain("--- codex host diagnostics ---");
       expect(flagOut).toContain(".codex/hooks.json: ABSENT (run: bkit install --codex)");
  -    expect(flagOut).toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
  +    expect(flagOut).not.toContain(".codex/config.toml: ABSENT (run: bkit install --codex)");
     });
  ```

