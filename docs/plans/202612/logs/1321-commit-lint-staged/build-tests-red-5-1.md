Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1321-commit-lint-staged-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a bad engine file and a bad hook source in a commit made with literal pathspecs" | red | failure: [master 2d7c77c] lint 1 file changed, 1 insertion(+) create mode 100644 .bkit/core/engine/lint-error.test.ts > c@ bkit:gate:format /tmp/bkit-lint-staged-JOXa3C > node scripts/ci/bkit-test-awake.mjs --shell "node scripts/gate/bkit-check-staged.mjs && pnpm lint-staged" ⋯ Backing up original state… ✔ Done backing up original state (fe219f7)! ⋯ Running tasks for staged files… !(docs/{plans,audits}/**/*.md\|.bkit/core/hooks/*.js\|.bkit/core/.opencode/plugin/*.js\|.bkit/core/.agents/plugins/bkit/hooks/*.cjs) — 1 file ⋯ prettier --write --ignore-unknown ✔ prettier --write --ignore-unknown ✔ Done running tasks for staged files! ⋯ Staging changes from tasks… ✔ Done staging changes from tasks! ⋯ Cleaning up temporary files… ✔ Done cleaning up temporary files! : expected +0 not to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/lint-staged.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/lint-staged.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts (8 tests | 1 failed) 10035ms
   ❯ the commit checks of this repo's lint-staged config (8)
     ✓ refuses a staged engine file with a lint error 821ms
     ✓ refuses a badly formatted hook source and leaves it unchanged 522ms
     ✓ ignores a lint error in an unstaged file 1497ms
     ✓ keeps an edit made to another tracked file while it refuses a commit 711ms
     ✓ checks only the content of a commit that names its files 2969ms
     × refuses a bad engine file and a bad hook source in a commit made with literal pathspecs 880ms
     ✓ refuses a badly formatted host hook driver and leaves it unchanged 532ms
     ✓ passes a clean staged test while an unstaged engine file makes its import async 2100ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > refuses a bad engine file and a bad hook source in a commit made with literal pathspecs
AssertionError: [master 2d7c77c] lint
 1 file changed, 1 insertion(+)
 create mode 100644 .bkit/core/engine/lint-error.test.ts


> c@ bkit:gate:format /tmp/bkit-lint-staged-JOXa3C
> node scripts/ci/bkit-test-awake.mjs --shell "node scripts/gate/bkit-check-staged.mjs && pnpm lint-staged"

⋯ Backing up original state…
✔ Done backing up original state (fe219f7)!
⋯ Running tasks for staged files…
    !(docs/{plans,audits}/**/*.md|.bkit/core/hooks/*.js|.bkit/core/.opencode/plugin/*.js|.bkit/core/.agents/plugins/bkit/hooks/*.cjs) — 1 file
      ⋯ prettier --write --ignore-unknown

✔ prettier --write --ignore-unknown

✔ Done running tasks for staged files!
⋯ Staging changes from tasks…
✔ Done staging changes from tasks!
⋯ Cleaning up temporary files…
✔ Done cleaning up temporary files!
: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:313:58
    311|       const lintRefused = runGit("--literal-pathspecs", "commit", "-m"…
    312|
    313|       expect(lintRefused.status, lintRefused.output).not.toBe(0);
       |                                                          ^
    314|       expect(lintRefused.output).toContain("expect-expect");
    315|       expect(lintRefused.output).toContain("lint-error.test.ts");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  04:26:30
   Duration  10.18s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-omqsO4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
