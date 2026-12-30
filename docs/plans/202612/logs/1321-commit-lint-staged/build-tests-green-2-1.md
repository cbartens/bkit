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
| 3 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" | taken-over | passed |
| 3 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" | taken-over | passed |
| 3 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 3 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
  -  it("refuses a staged engine file with a lint error", { timeout: 120_000 }, () => {
  +  it("refuses a staged engine file with a lint error", { timeout: localLimit(120_000) }, () => {
       const rel = ".bkit/core/engine/lint-error.test.ts";
       write(rel, LINT_ERROR_TEST);
       git("add", rel);
   
       const run = lintStaged();
   
       expect(run.status, run.output).not.toBe(0);
       expect(run.output).toContain("expect-expect");
       expect(run.output).toContain("lint-error.test.ts");
       expect(fs.existsSync(path.join(scratch, "node_modules"))).toBe(false);
     });
  ```

- Task 3 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
  -  it("refuses a badly formatted hook source and leaves it unchanged", { timeout: 120_000 }, () => {
  -    const rel = ".bkit/core/hooks/badly-formatted.js";
  -    const bytes = "const   a  =   { b:1,\n c:2 }\n";
  -    write(rel, bytes);
  -    git("add", rel);
  +  it(
  +    "refuses a badly formatted hook source and leaves it unchanged",
  +    { timeout: localLimit(120_000) },
  +    () => {
  +      const rel = ".bkit/core/hooks/badly-formatted.js";
  +      const bytes = "const   a  =   { b:1,\n c:2 }\n";
  +      write(rel, bytes);
  +      git("add", rel);
   
  -    const run = lintStaged();
  +      const run = lintStaged();
   
  -    expect(read(rel), run.output).toBe(bytes);
  -    expect(git("show", `:${rel}`)).toBe(bytes);
  -    expect(run.status, run.output).not.toBe(0);
  -    expect(run.output).toContain("badly-formatted.js");
  -  });
  +      expect(read(rel), run.output).toBe(bytes);
  +      expect(git("show", `:${rel}`)).toBe(bytes);
  +      expect(run.status, run.output).not.toBe(0);
  +      expect(run.output).toContain("badly-formatted.js");
  +    },
  +  );
  ```

- Task 3 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
  -  it("ignores a lint error in an unstaged file", { timeout: 120_000 }, () => {
  +  it("ignores a lint error in an unstaged file", { timeout: localLimit(120_000) }, () => {
       const unstaged = ".bkit/core/engine/unstaged.test.ts";
       const staged = ".bkit/core/engine/staged.test.ts";
       write(unstaged, CLEAN_TEST);
       commitAll("a clean engine test");
       write(unstaged, LINT_ERROR_TEST);
       write(staged, CLEAN_TEST);
       git("add", staged);
   
       const run = lintStaged();
   
       expect(run.status, run.output).toBe(0);
       // The lint command ran, and its file list holds the staged file only.
       expect(run.output).toMatch(/bkit:lint:file[\s\S]*oxlint .*\/staged\.test\.ts/);
       expect(run.output).not.toContain("unstaged.test.ts");
       expect(read(unstaged)).toBe(LINT_ERROR_TEST);
     });
  ```

