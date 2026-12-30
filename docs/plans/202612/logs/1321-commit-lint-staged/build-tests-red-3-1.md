Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1321-commit-lint-staged-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "keeps an edit made to another tracked file while it refuses a commit" | red | failure: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-m1nldm/scripts/gate/bkit-check-staged.mjs' |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "checks only the content of a commit that names its files" | red | failure: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-7J9biX/scripts/gate/bkit-check-staged.mjs' |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a staged engine file with a lint error" | red | failure: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-NBIVBN/scripts/gate/bkit-check-staged.mjs' |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted hook source and leaves it unchanged" | red | failure: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-2soHNx/scripts/gate/bkit-check-staged.mjs' |
| 4 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "ignores a lint error in an unstaged file" | red | failure: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-T7lLE5/scripts/gate/bkit-check-staged.mjs' |
| 5 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "refuses a badly formatted host hook driver and leaves it unchanged" | red | failure: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-jT1tV7/scripts/gate/bkit-check-staged.mjs' |
| 6 | `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` "passes a clean staged test while an unstaged engine file makes its import async" | red | failure: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-QAtcJx/scripts/gate/bkit-check-staged.mjs' |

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

 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts (7 tests | 7 failed) 17ms
   ❯ the commit checks of this repo's lint-staged config (7)
     × refuses a staged engine file with a lint error 5ms
     × refuses a badly formatted hook source and leaves it unchanged 2ms
     × ignores a lint error in an unstaged file 2ms
     × keeps an edit made to another tracked file while it refuses a commit 2ms
     × checks only the content of a commit that names its files 2ms
     × refuses a badly formatted host hook driver and leaves it unchanged 1ms
     × passes a clean staged test while an unstaged engine file makes its import async 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > refuses a staged engine file with a lint error
Error: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-NBIVBN/scripts/gate/bkit-check-staged.mjs'
 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:127:8
    125|   ]) {
    126|     fs.mkdirSync(path.dirname(path.join(scratch, rel)), { recursive: t…
    127|     fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
       |        ^
    128|   }
    129|   // The repo's tsconfig names type packages that need node_modules.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > refuses a badly formatted hook source and leaves it unchanged
Error: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-2soHNx/scripts/gate/bkit-check-staged.mjs'
 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:127:8
    125|   ]) {
    126|     fs.mkdirSync(path.dirname(path.join(scratch, rel)), { recursive: t…
    127|     fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
       |        ^
    128|   }
    129|   // The repo's tsconfig names type packages that need node_modules.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > ignores a lint error in an unstaged file
Error: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-T7lLE5/scripts/gate/bkit-check-staged.mjs'
 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:127:8
    125|   ]) {
    126|     fs.mkdirSync(path.dirname(path.join(scratch, rel)), { recursive: t…
    127|     fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
       |        ^
    128|   }
    129|   // The repo's tsconfig names type packages that need node_modules.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > keeps an edit made to another tracked file while it refuses a commit
Error: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-m1nldm/scripts/gate/bkit-check-staged.mjs'
 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:127:8
    125|   ]) {
    126|     fs.mkdirSync(path.dirname(path.join(scratch, rel)), { recursive: t…
    127|     fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
       |        ^
    128|   }
    129|   // The repo's tsconfig names type packages that need node_modules.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > checks only the content of a commit that names its files
Error: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-7J9biX/scripts/gate/bkit-check-staged.mjs'
 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:127:8
    125|   ]) {
    126|     fs.mkdirSync(path.dirname(path.join(scratch, rel)), { recursive: t…
    127|     fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
       |        ^
    128|   }
    129|   // The repo's tsconfig names type packages that need node_modules.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > refuses a badly formatted host hook driver and leaves it unchanged
Error: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-jT1tV7/scripts/gate/bkit-check-staged.mjs'
 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:127:8
    125|   ]) {
    126|     fs.mkdirSync(path.dirname(path.join(scratch, rel)), { recursive: t…
    127|     fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
       |        ^
    128|   }
    129|   // The repo's tsconfig names type packages that need node_modules.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/audits/repo/lint-staged.integration.test.ts > the commit checks of this repo's lint-staged config > passes a clean staged test while an unstaged engine file makes its import async
Error: ENOENT: no such file or directory, copyfile '/home/user/bkit/scripts/gate/bkit-check-staged.mjs' -> '/tmp/bkit-lint-staged-QAtcJx/scripts/gate/bkit-check-staged.mjs'
 ❯ .bkit/core/engine/audits/repo/lint-staged.integration.test.ts:127:8
    125|   ]) {
    126|     fs.mkdirSync(path.dirname(path.join(scratch, rel)), { recursive: t…
    127|     fs.copyFileSync(path.join(repo, rel), path.join(scratch, rel));
       |        ^
    128|   }
    129|   // The repo's tsconfig names type packages that need node_modules.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed (7)
   Start at  03:39:19
   Duration  139ms (tests 38%, setup 33%, transform 15%, import 9%, worker 6%)

JUNIT report written to /tmp/bkit-test-report-oXhRlp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
