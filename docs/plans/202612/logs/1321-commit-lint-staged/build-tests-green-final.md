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
| 1 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" | red | passed |
| 3 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" | taken-over | passed |
| 3 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" | taken-over | passed |
| 3 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" | taken-over | passed |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "keeps an edit made to another tracked file while it refuses a commit" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "checks only the content of a commit that names its files" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted host hook driver and leaves it unchanged" | red | passed |
| 6 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "passes a clean staged test while an unstaged engine file makes its import async" | red | passed |
| 8 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" | updated | passed |
| 9 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a bad engine file and a bad hook source in a commit made with literal pathspecs" | red | passed |

## Gaps

None.

## Updated tests

- Task 8 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" — an existing test the tests step changed since `726feefb7`; the update may add expectations, never remove or loosen one. not additive: a line of the test was removed or changed — read the diff for an expectation removed or loosened

  ```diff
  -  "lintstagedrc.example.json": { status: "adopted", copyAs: ".lintstagedrc.json", edits: [] },
  +  "lintstagedrc.example.json": {
  +    status: "adopted",
  +    copyAs: ".lintstagedrc.json",
  +    edits: [
  +      {
  +        kind: "bkit-only",
  +        what: "the catch-all leaves hook sources out: the staged check of bkit:gate:format only checks them, so their rendered mirrors cannot drift",
  +        fill: '"!(docs/{plans,audits}/**/*.md)"',
  +        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/hooks/*.js|.bkit/core/.opencode/plugin/*.js|.bkit/core/.agents/plugins/bkit/hooks/*.cjs)"',
  +      },
  +    ],
  +  },
  ```


## Taken over

- Task 3 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
  -  it("refuses a staged engine file with a lint error", { timeout: 120_000 }, () => {
  +  it("refuses a staged engine file with a lint error", { timeout: localLimit(120_000) }, () => {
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
  +      write(rel, BADLY_FORMATTED_JS);
  +      git("add", rel);
   
  -    const run = lintStaged();
  +      const run = gate();
   
  -    expect(read(rel), run.output).toBe(bytes);
  -    expect(git("show", `:${rel}`)).toBe(bytes);
  -    expect(run.status, run.output).not.toBe(0);
  -    expect(run.output).toContain("badly-formatted.js");
  -  });
  +      expect(read(rel), run.output).toBe(BADLY_FORMATTED_JS);
  +      expect(git("show", `:${rel}`)).toBe(BADLY_FORMATTED_JS);
  +      expect(run.status, run.output).not.toBe(0);
  +      expect(run.output).toContain("badly-formatted.js");
  +      expect(leftovers()).toEqual([]);
  +    },
  +  );
  ```

- Task 3 `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
  -  it("ignores a lint error in an unstaged file", { timeout: 120_000 }, () => {
  +  it("ignores a lint error in an unstaged file", { timeout: localLimit(120_000) }, () => {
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

- Task 8 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" — taken over from Task 1; recorded `updated` after the rewrite

  ```diff
     "lintstagedrc.example.json": {
       status: "adopted",
       copyAs: ".lintstagedrc.json",
       edits: [
         {
           kind: "bkit-only",
  -        what: "staged engine files are linted, and staged hook sources are only checked, so their rendered mirrors cannot drift",
  -        fill: '  "!(docs/',
  -        with: '  ".bkit/core/engine/**/*.ts": ["prettier --write --ignore-unknown", "pnpm bkit:lint:file"],\n  ".bkit/core/hooks/*.js": "prettier --check",\n  "!(docs/',
  -      },
  -      {
  -        kind: "bkit-only",
  -        what: "the catch-all leaves both out, so each staged file matches exactly one entry",
  +        what: "the catch-all leaves hook sources out: the staged check of bkit:gate:format only checks them, so their rendered mirrors cannot drift",
           fill: '"!(docs/{plans,audits}/**/*.md)"',
  -        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)"',
  +        with: '"!(docs/{plans,audits}/**/*.md|.bkit/core/hooks/*.js|.bkit/core/.opencode/plugin/*.js|.bkit/core/.agents/plugins/bkit/hooks/*.cjs)"',
         },
       ],
     },
  ```

