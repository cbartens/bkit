Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1435-close-remaining-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index" | red | failure: expected './payload' to be undefined |
| 19 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index" | red | failure: expected './payload' to be undefined |
| 20 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit" | red | failure: expected './payload' to be undefined |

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

 ❯ .bkit/core/engine/commands/launch.integration.test.ts (88 tests | 3 failed) 30260ms
   ✓ loadBkitEnv with real git (16)
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link 158ms
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks under another letter case 173ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB 263ms
     ✓ loadBkitEnv loads .bkit/.env outside a Git repo 18ms
     ✓ loadBkitEnv loads .bkit/.env in a repo when git is not installed 85ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo 97ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule 606ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a submodule 993ms
     ✓ loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case 208ms
     ✓ loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do 119ms
     ✓ the tracked .bkit/.env warning tells the user to check or delete the file before untracking it 170ms
     ✓ the tracked .bkit link warning names .bkit in the untrack command 178ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo 206ms
     ✓ the printed command for a tracked .bkit link leaves nothing the next start loads 213ms
     ✓ the printed command for a tracked .bkit/.env link leaves nothing the next start loads 201ms
     ✓ the tracked .bkit submodule warning names .bkit in the untrack command 685ms
   ❯ loadBkitEnv with real git judges the file behind every link (52)
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down 195ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo 686ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder 726ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder 1405ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes 227ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks 497ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout 392ms
     ✓ loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks 210ms
     ✓ loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks 219ms
     ✓ the tracked-file warning gives no command for a path that git reads as a pattern 174ms
     ✓ the tracked-file warning prints no control character from a listed path 194ms
     ✓ the tracked-file warning prints no invisible filler character from a listed path 184ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS 139ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a folder without .git when the shell exports GIT_DIR, started in '' 84ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a folder without .git when the shell exports GIT_DIR, started in 'app' 85ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track 415ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo 407ms
     ✓ loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo 224ms
     ✓ loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case 465ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link 473ms
     ✓ loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link 209ms
     ✓ loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case 409ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file 390ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder 371ms
     ✓ loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file 205ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty 362ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout is a submodule with an empty HEAD file 824ms
     ✓ loadBkitEnv ignores a .bkit/.env link to another worktree whose HEAD file is empty 429ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone 325ms
     ✓ loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout 763ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder 380ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo whose root looks like a bare repo 175ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo inside a healthy repo 151ms
     ✓ loadBkitEnv ignores .bkit/.env when a healthy repo above answers for a damaged repo below a folder named with a colon 133ms
     ✓ loadBkitEnv ignores .bkit/.env in a submodule without its .git, started in the subfolder '' 578ms
     ✓ loadBkitEnv ignores .bkit/.env in a submodule without its .git, started in the subfolder 'app' 607ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git 227ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git 431ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone 1019ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git 433ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git 368ms
     ✓ loadBkitEnv ignores a .bkit/.env link to another worktree's link 394ms
     ✓ loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it 300ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed 196ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository 544ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when an older git answers from root files that look like a bare repo 250ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when an older git answers from the main checkout's root files 429ms
     ✓ loadBkitEnv ignores .bkit/.env in a folder without .git when an older git lists it from files that look like a bare repo 235ms
     ✓ loadBkitEnv ignores .bkit/.env when an older git lists it from the root files of a damaged repo above 334ms
     × loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index 175ms
     × loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index 344ms
     × loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit 1215ms
   ✓ loadBkitEnv with real git still loads the user's own file (20)
     ✓ loads an untracked .bkit/.env in a repo that tracks another .bkit/ file 185ms
     ✓ loads a .bkit/.env that is a link to the main checkout's file in a worktree 311ms
     ✓ ignores a .bkit/.env that is a link to a file in an unrelated repo 307ms
     ✓ ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo 336ms
     ✓ loads a .bkit/.env that is a relative link to the main checkout's file in a worktree 378ms
     ✓ loads .bkit/.env when a repo above the start folder's own repo does not track it 241ms
     ✓ loads .bkit/.env when git cannot list a repo above the start folder's own repo 215ms
     ✓ loads an untracked .bkit/.env in a repo that is a submodule of another 590ms
     ✓ loads an untracked .bkit/.env through a folder path that holds a symbolic link 155ms
     ✓ loads an untracked .bkit/.env when a tracked folder is now a file 146ms
     ✓ ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git 148ms
     ✓ ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder 154ms
     ✓ ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git 174ms
     ✓ loads .bkit/.env when .bkit is an ordinary folder without .git 149ms
     ✓ loads an untracked .bkit/.env in a healthy repo below a folder named with a colon 53ms
     ✓ loads an untracked .bkit/.env with an older git in a repo, a subfolder, a worktree, a submodule and outside a repo 966ms
     ✓ loads an untracked .bkit/.env in a folder without .git when the shell exports GIT_DIR 56ms
     ✓ ignores .bkit/.env behind a chain of untracked links 165ms
     ✓ loads a worktree's link to the main checkout's untracked file after a letter-case rename 371ms
     ✓ loads an untracked .bkit/.env when the launcher starts in a subfolder of the repo 179ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:373:33
    371|     const env = loadBkitEnv(dir, {});
    372|
    373|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    374|     return warn.mock.calls.join("\n");
    375|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:1051:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:373:33
    371|     const env = loadBkitEnv(dir, {});
    372|
    373|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    374|     return warn.mock.calls.join("\n");
    375|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:1065:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ ignoredWith .bkit/core/engine/commands/launch.integration.test.ts:373:33
    371|     const env = loadBkitEnv(dir, {});
    372|
    373|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
    374|     return warn.mock.calls.join("\n");
    375|   }
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:1092:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 85 passed (88)
   Start at  00:53:22
   Duration  30.91s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-xoJNI8/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
