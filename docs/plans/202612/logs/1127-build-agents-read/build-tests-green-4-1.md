Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1127-build-agents-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/commands/workflow/skills.test.ts` "counts a pinned install bullet whose skill id contains spaces as an earlier install" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build writers re-read briefed skills in each fresh invocation" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/context.test.ts` "keeps skill paths from a titled group line and warns when Skills by Group has no parseable line" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/skills.test.ts` "marks a pruned skill without a recommendation row as not evaluated" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/skills.test.ts` "keeps pruned rows from a padded report on resume" | red | passed |

## Gaps

None.

## Taken over

- Task 13 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:" — taken over from Task 3; recorded `red` after the rewrite

  ```diff
   it("bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:", () => {
     const prompt = (name: string) =>
       fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8");
     const installer = prompt("bkit-build-install-skills");
     expect(installer).toContain("## Skills by Group");
     expect(installer).toMatch(/Newly Installed[\s\S]*\.agents\/skills\/\{skill\}\//);
     for (const name of [
       "bkit-build-plan-tests",
       "bkit-build-plan-tasks",
       "bkit-build-plan-gaps-remediate",
     ]) {
       const text = prompt(name);
       expect(text).toContain("Skills to read");
       expect(text).toContain("SKILL — read:");
  -    expect(text).toMatch(/not yet logged|already logged/);
  +    expect(text).not.toMatch(/not yet logged|already logged/);
  +    expect(text).toMatch(/each invocation|every invocation/i);
  +    expect(text).toMatch(/even when[^\n]*logged/i);
       expect(text).toMatch(/linked[\s\S]*\.md|\.md[\s\S]*linked/);
       expect(text).toContain("**External skills:");
       expect(text).not.toMatch(/^\s*- \*\*Skills:\*\*/m);
     }
     const remediation = prompt("bkit-build-plan-gaps-remediate");
     expect(remediation).toContain("Holistic");
     expect(remediation).toContain("Skills by Group");
   });
  ```

