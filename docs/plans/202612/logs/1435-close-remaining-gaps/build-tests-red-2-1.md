Enforced: true
Red: 10
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1435-close-remaining-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down" | red | failure: expected './payload' to be undefined |
| 4 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo" | red | failure: expected './payload' to be undefined |
| 4 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes" | red | failure: expected './payload' to be undefined |
| 4 | `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked .bkit link warning names .bkit in the untrack command" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |
| 5 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks" | red | failure: expected './payload' to be undefined |
| 5 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout" | red | failure: expected './payload' to be undefined |
| 5 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks" | red | failure: expected './payload' to be undefined |
| 5 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks" | red | failure: expected './payload' to be undefined |
| 7 | `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked-file warning gives no command for a path that git reads as a pattern" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'special characters' |
| 7 | `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked-file warning prints no control character from a listed path" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' not to contain '\u009b' |
| 8 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS" | red | failure: expected './payload' to be undefined |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps

 ❯ .bkit/core/engine/commands/launch.integration.test.ts (34 tests | 10 failed) 6486ms
   ✓ loadBkitEnv with real git (16)
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link 73ms
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks under another letter case 67ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB 118ms
     ✓ loadBkitEnv loads .bkit/.env outside a Git repo 8ms
     ✓ loadBkitEnv loads .bkit/.env in a repo when git is not installed 33ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo 39ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule 248ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a submodule 431ms
     ✓ loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case 80ms
     ✓ loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do 58ms
     ✓ the tracked .bkit/.env warning tells the user to check or delete the file before untracking it 67ms
     ✓ the tracked .bkit link warning names .bkit in the untrack command 56ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo 61ms
     ✓ the printed command for a tracked .bkit link leaves nothing the next start loads 68ms
     ✓ the printed command for a tracked .bkit/.env link leaves nothing the next start loads 67ms
     ✓ the tracked .bkit submodule warning names .bkit in the untrack command 491ms
   ❯ loadBkitEnv with real git judges the file behind every link (10)
     × loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down 170ms
     × loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo 605ms
     × loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes 153ms
     × loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks 269ms
     × loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout 247ms
     × loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks 157ms
     × loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks 216ms
     × the tracked-file warning gives no command for a path that git reads as a pattern 268ms
     × the tracked-file warning prints no control character from a listed path 197ms
     × loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS 146ms
   ✓ loadBkitEnv with real git still loads the user's own file (8)
     ✓ loads an untracked .bkit/.env in a repo that tracks another .bkit/ file 180ms
     ✓ loads a .bkit/.env that is a link to the main checkout's file in a worktree 224ms
     ✓ loads a .bkit/.env that is a link to a file the user tracks in an unrelated repo 331ms
     ✓ loads an untracked .bkit/.env in a repo that is a submodule of another 576ms
     ✓ loads an untracked .bkit/.env through a folder path that holds a symbolic link 244ms
     ✓ loads an untracked .bkit/.env when a tracked folder is now a file 231ms
     ✓ loads .bkit/.env when .bkit is an untracked link to a folder that holds .git 148ms
     ✓ loads .bkit/.env when .bkit is an ordinary folder without .git 153ms

⎯⎯⎯⎯⎯⎯ Failed Tests 10 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:347:33
    345|     const env = loadBkitEnv(dir, {});
    346|
    347|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    348|     return warn.mock.calls.join("\n");
    349|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:352:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/10]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:347:33
    345|     const env = loadBkitEnv(dir, {});
    346|
    347|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    348|     return warn.mock.calls.join("\n");
    349|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:367:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/10]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:347:33
    345|     const env = loadBkitEnv(dir, {});
    346|
    347|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    348|     return warn.mock.calls.join("\n");
    349|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:373:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/10]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:347:33
    345|     const env = loadBkitEnv(dir, {});
    346|
    347|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    348|     return warn.mock.calls.join("\n");
    349|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:394:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/10]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:347:33
    345|     const env = loadBkitEnv(dir, {});
    346|
    347|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    348|     return warn.mock.calls.join("\n");
    349|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:403:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/10]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:347:33
    345|     const env = loadBkitEnv(dir, {});
    346|
    347|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    348|     return warn.mock.calls.join("\n");
    349|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:410:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/10]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:347:33
    345|     const env = loadBkitEnv(dir, {});
    346|
    347|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    348|     return warn.mock.calls.join("\n");
    349|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:423:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/10]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > the tracked-file warning gives no command for a path that git reads as a pattern
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'special characters'

Expected: "special characters"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Check what the file holds, or delete it if you did not write it. Then stop tracking it: git rm --cached -- '*/.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:432:21
    430|
    431|     expect(warning).toContain(".bkit/.env is tracked by git");
    432|     expect(warning).toContain("special characters");
       |                     ^
    433|     expect(warning).not.toContain("git rm");
    434|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/10]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > the tracked-file warning prints no control character from a listed path
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' not to contain '\u009b'

Expected: ""
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Check what the file holds, or delete it if you did not write it. Then stop tracking it: git rm --cached -- 'ab/.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:439:25
    437|     const warning = ignoredWith(repoWithLinkTo("a\u009Bb"));
    438|
    439|     expect(warning).not.toContain("\u009B");
       |                         ^
    440|     expect(warning).toContain("special characters");
    441|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:347:33
    345|     const env = loadBkitEnv(dir, {});
    346|
    347|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    348|     return warn.mock.calls.join("\n");
    349|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:448:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯


 Test Files  1 failed (1)
      Tests  10 failed | 24 passed (34)
   Start at  07:50:26
   Duration  6.74s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-nft7l9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
