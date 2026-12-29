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
| 1 | `.bkit/core/engine/checks/after/github.test.ts` "buildTrackerSetupAdvisory fires for antigravity-only install" | red | passed |
| 1 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory fires for antigravity-only install" | red | passed |
| 2 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes antigravity google model pins" | red | passed |
| 2 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints antigravity host diagnostics when antigravity is installed" | red | passed |
| 3 | `.bkit/core/engine/install/modules/antigravity.test.ts` "antigravity-setup advisory describes SessionStart and hybrid swarm delegation" | red | passed |
| 4 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json" | red | passed |
| 5 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus skips non-file md entries and non-directory agents path without crashing" | red | passed |
| 6 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes claude agent model pins" | red | passed |
| 6 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes cursor agent model pins" | red | passed |
| 6 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus summarizes codex agent model pins from toml" | red | passed |
| 7 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints claude host diagnostics when claude is installed" | red | passed |
| 7 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints codex host diagnostics when codex is installed" | red | passed |
| 7 | `.bkit/core/engine/commands/install/doctor.test.ts` "runDoctor prints cursor host diagnostics when cursor is installed" | red | passed |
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

