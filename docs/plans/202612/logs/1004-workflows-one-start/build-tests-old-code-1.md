# Five corrected tests on the code from before group 1

This is evidence for the five tests that `build-tests-green-1-2.md` lists as unproven. It gives no verdict and no exception.

## Method

- **Old code:** a separate checkout of `028f3f9ff`, the last commit before group 1's code.
- **Put there from `98a0c8fea`:** `workflows.test.ts`, `workflows.integration.test.ts`, `vitest.workflows-start-fixture.ts` and `vitest.workflows-fixture.ts`. The last one is included because both test files import it. Installed packages came through a link.
- **Command:** `node scripts/ci/bkit-test-powers.mjs vitest run {file} -t "{name}"`, one run per test, with `node_modules/.bin` on the path.
- **Current code:** the same five commands in the build's own checkout at `98a0c8fea`.

## Result

<!-- prettier-ignore -->
| Test | Assertion that failed on the old code | Is it the assertion the test is named for? | Current code |
| --- | --- | --- | --- |
| `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none` | `workflows.test.ts:7273` `expect(a.code, a.err).toBe(0)`: got 2, `unknown flag --prompt-file` | No. The start fails before `noIssueWarning` or the name `dev-add-csv-export` is read. | Passed |
| `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid` | `workflows.test.ts:7301` `expect(many.code, many.err).toBe(4)`: got 2, `unknown flag --prompt-file` | In part. Exit 4 is the first behaviour in its name, but the old code gave 2 because of the flag. The `fids`, exit 3 and free-suffix assertions were not reached. | Passed |
| `workflows start releases the lock before the run opens and keeps it with its token after` | `workflows.test.ts:7723` `expect(setup.code, setup.err).toBe(3)`: got 2, `unknown flag --prompt-file` | No. No lock assertion was reached. | Passed |
| `workflows start resumes the open run and prints the step to continue at` | `workflows.test.ts:7781` `expect(first.code, first.err).toBe(0)`: got 2, `unknown flag --prompt-file` | No. The resume assertions were not reached. | Passed |
| `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held` | `workflows.integration.test.ts:1742` `expect(refused.code, refused.err).toBe(0)`: got 2, `unknown flag --prompt-file` | In part. Exit 0 is in its name, but the old code gave 2 because of the flag. The `route`, git state and lock assertions were not reached. | Passed |

## What this shows

- **Shown:** every test loads and runs on the old code. None failed on an import or on a command missing from the fixture. Each fails because the old `workflows start` cannot start from a session prompt, which is the feature this group adds. The first versions of these tests were recorded red for the same reason in `build-tests-red-1-1.md`.
- **Not shown:** that the later, more specific assertions of each test fail when only that behaviour breaks. The old code has no start from a prompt, so it cannot show this.
