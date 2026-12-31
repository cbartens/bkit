Enforced: true
Red: 14
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1435-close-remaining-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track" | red | failure: expected 'payload' to be undefined |
| 9 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo" | red | failure: expected './payload' to be undefined |
| 9 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo" | red | failure: expected './payload' to be undefined |
| 10 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case" | red | failure: expected './payload' to be undefined |
| 11 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link" | red | failure: expected './payload' to be undefined |
| 11 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link" | red | failure: expected './payload' to be undefined |
| 11 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case" | red | failure: expected './payload' to be undefined |
| 12 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file" | red | failure: expected './payload' to be undefined |
| 12 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder" | red | failure: expected './payload' to be undefined |
| 12 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file" | red | failure: expected './payload' to be undefined |
| 13 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty" | red | failure: expected './payload' to be undefined |
| 13 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone" | red | failure: expected './payload' to be undefined |
| 13 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout" | red | failure: expected './payload' to be undefined |
| 13 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository" | red | failure: expected './payload' to be undefined |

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

 ❯ .bkit/core/engine/commands/launch.integration.test.ts (55 tests | 14 failed) 16477ms
   ✓ loadBkitEnv with real git (16)
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link 186ms
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks under another letter case 172ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB 269ms
     ✓ loadBkitEnv loads .bkit/.env outside a Git repo 17ms
     ✓ loadBkitEnv loads .bkit/.env in a repo when git is not installed 89ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo 90ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule 643ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a submodule 1007ms
     ✓ loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case 195ms
     ✓ loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do 100ms
     ✓ the tracked .bkit/.env warning tells the user to check or delete the file before untracking it 161ms
     ✓ the tracked .bkit link warning names .bkit in the untrack command 146ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo 173ms
     ✓ the printed command for a tracked .bkit link leaves nothing the next start loads 168ms
     ✓ the printed command for a tracked .bkit/.env link leaves nothing the next start loads 177ms
     ✓ the tracked .bkit submodule warning names .bkit in the untrack command 661ms
   ❯ loadBkitEnv with real git judges the file behind every link (27)
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down 209ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo 667ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder 717ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder 1257ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes 157ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks 327ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout 336ms
     ✓ loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks 227ms
     ✓ loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks 216ms
     ✓ the tracked-file warning gives no command for a path that git reads as a pattern 168ms
     ✓ the tracked-file warning prints no control character from a listed path 146ms
     ✓ the tracked-file warning prints no invisible filler character from a listed path 180ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS 106ms
     × loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track 285ms
     × loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo 234ms
     × loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo 167ms
     × loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case 319ms
     × loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link 325ms
     × loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link 211ms
     × loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case 300ms
     × loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file 296ms
     × loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder 291ms
     × loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file 229ms
     × loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty 280ms
     × loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone 257ms
     × loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout 757ms
     × loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository 286ms
   ✓ loadBkitEnv with real git still loads the user's own file (12)
     ✓ loads an untracked .bkit/.env in a repo that tracks another .bkit/ file 197ms
     ✓ loads a .bkit/.env that is a link to the main checkout's file in a worktree 270ms
     ✓ loads a .bkit/.env that is a link to a file the user tracks in an unrelated repo 373ms
     ✓ loads an untracked .bkit/.env in a repo that is a submodule of another 639ms
     ✓ loads an untracked .bkit/.env through a folder path that holds a symbolic link 203ms
     ✓ loads an untracked .bkit/.env when a tracked folder is now a file 197ms
     ✓ loads .bkit/.env when .bkit is an untracked link to a folder that holds .git 200ms
     ✓ loads .bkit/.env when .bkit is a link to the user's own untracked folder in the repo that holds .git 257ms
     ✓ loads .bkit/.env when .bkit is an ordinary folder without .git 196ms
     ✓ loads .bkit/.env through a chain of the user's own untracked links 186ms
     ✓ loads a worktree's link to the main checkout's untracked file after a letter-case rename 347ms
     ✓ loads an untracked .bkit/.env when the launcher starts in a subfolder of the repo 201ms

⎯⎯⎯⎯⎯⎯ Failed Tests 14 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track
AssertionError: expected 'payload' to be undefined

- Expected:
undefined

+ Received:
"payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:347:33
    345|     const env = loadBkitEnv(dir, {});
    346|
    347|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    348|     return warn.mock.calls.join("\n");
    349|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:537:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:551:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:565:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:587:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:605:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:622:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:644:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:659:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:673:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:687:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:700:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:712:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:725:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/14]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:749:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/14]⎯


 Test Files  1 failed (1)
      Tests  14 failed | 41 passed (55)
   Start at  09:29:48
   Duration  17.12s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-sJ8jQO/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
