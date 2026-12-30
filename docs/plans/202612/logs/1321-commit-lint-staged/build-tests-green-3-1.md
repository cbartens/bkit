Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1321-commit-lint-staged-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "keeps an edit made to another tracked file while it refuses a commit" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "checks only the content of a commit that names its files" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted host hook driver and leaves it unchanged" | red | passed |
| 6 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "passes a clean staged test while an unstaged engine file makes its import async" | red | passed |

## Gaps

None.

## Taken over

- Task 4 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" — taken over from Task 3; recorded `red` after the rewrite

  ```diff
     it("refuses a staged engine file with a lint error", { timeout: localLimit(120_000) }, () => {
       const rel = ".bkit/core/engine/lint-error.test.ts";
       write(rel, LINT_ERROR_TEST);
       git("add", rel);
   
  -    const run = lintStaged();
  +    const run = gate();
   
       expect(run.status, run.output).not.toBe(0);
       expect(run.output).toContain("expect-expect");
       expect(run.output).toContain("lint-error.test.ts");
       expect(fs.existsSync(path.join(scratch, "node_modules"))).toBe(false);
  +    expect(git("show", `:${rel}`)).toBe(LINT_ERROR_TEST);
  +    expect(leftovers()).toEqual([]);
     });
  ```

- Task 4 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" — taken over from Task 3; recorded `red` after the rewrite

  ```diff
     it(
       "refuses a badly formatted hook source and leaves it unchanged",
       { timeout: localLimit(120_000) },
       () => {
         const rel = ".bkit/core/hooks/badly-formatted.js";
  -      const bytes = "const   a  =   { b:1,\n c:2 }\n";
  -      write(rel, bytes);
  +      write(rel, BADLY_FORMATTED_JS);
         git("add", rel);
   
  -      const run = lintStaged();
  +      const run = gate();
   
  -      expect(read(rel), run.output).toBe(bytes);
  -      expect(git("show", `:${rel}`)).toBe(bytes);
  +      expect(read(rel), run.output).toBe(BADLY_FORMATTED_JS);
  +      expect(git("show", `:${rel}`)).toBe(BADLY_FORMATTED_JS);
         expect(run.status, run.output).not.toBe(0);
         expect(run.output).toContain("badly-formatted.js");
  +      expect(leftovers()).toEqual([]);
       },
     );
  ```

- Task 4 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" — taken over from Task 3; recorded `red` after the rewrite

  ```diff
     it("ignores a lint error in an unstaged file", { timeout: localLimit(120_000) }, () => {
       const unstaged = ".bkit/core/engine/unstaged.test.ts";
       const staged = ".bkit/core/engine/staged.test.ts";
  +    const partly = ".bkit/core/engine/partly.test.ts";
       write(unstaged, CLEAN_TEST);
       commitAll("a clean engine test");
       write(unstaged, LINT_ERROR_TEST);
       write(staged, CLEAN_TEST);
  -    git("add", staged);
  +    write(partly, CLEAN_TEST);
  +    git("add", staged, partly);
  +    // The staged version of this one is good; the checkout holds a bad one.
  +    write(partly, LINT_ERROR_TEST);
   
  -    const run = lintStaged();
  +    const run = gate();
   
       expect(run.status, run.output).toBe(0);
       // The lint command ran, and its file list holds the staged file only.
       expect(run.output).toMatch(/bkit:lint:file[\s\S]*oxlint .*\/staged\.test\.ts/);
       expect(run.output).not.toContain("unstaged.test.ts");
       expect(read(unstaged)).toBe(LINT_ERROR_TEST);
  +    expect(git("show", `:${partly}`)).toBe(CLEAN_TEST);
  +    expect(read(partly)).toBe(LINT_ERROR_TEST);
  +    expect(names("--cached")).toEqual([partly, staged]);
  +    expect(leftovers()).toEqual([]);
     });
  ```

