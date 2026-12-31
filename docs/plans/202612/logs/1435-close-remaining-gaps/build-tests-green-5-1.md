Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1435-close-remaining-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder" | taken-over | passed |
| 18 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 17 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder" — taken over from Task 15; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder", () => {
       const repo = initRepo();
  -    const vendored = addEmbeddedSubmodule(repo, envSource(), "vendored");
  +    addEmbeddedSubmodule(repo, envSource(), "vendored");
       fs.symlinkSync("vendored", path.join(repo, ".bkit"));
   
       const warning = ignoredWith(repo);
   
       expect(warning).toContain("a link that bkit does not follow");
     });
  ```

- Task 18 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder" — taken over from Task 15; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder", () => {
       const repo = initRepo();
       const outer = addEmbeddedSubmodule(repo, envSource(), "vendored");
  -    const inner = addEmbeddedSubmodule(outer, envSource(), "inner");
  +    addEmbeddedSubmodule(outer, envSource(), "inner");
       fs.symlinkSync("vendored/inner", path.join(repo, ".bkit"));
   
       const warning = ignoredWith(repo);
   
       expect(warning).toContain("a link that bkit does not follow");
     });
  ```

