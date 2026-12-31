Enforced: true
Red: 25
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1435-close-remaining-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git" | red | failure: expected './payload' to be undefined |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git" | red | failure: expected './payload' to be undefined |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone" | red | failure: expected './payload' to be undefined |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git" | red | failure: expected './payload' to be undefined |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git" | red | failure: expected './payload' to be undefined |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a .bkit/.env link to another worktree's link" | red | failure: expected './payload' to be undefined |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed" | red | failure: expected './payload' to be undefined |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it" | red | failure: expected './payload' to be undefined |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow' |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow' |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow' |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow' |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow' |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow' |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow' |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow' |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow' |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone" | red | failure: expected '[bkit] git could not list .bkit, so .…' to contain 'the .bkit folder that the link leads …' |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder" | red | failure: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'the .bkit folder that the link leads …' |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores a .bkit/.env that is a link to a file in an unrelated repo" | red | failure: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) } |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo" | red | failure: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) } |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git" | red | failure: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) } |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder" | red | failure: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) } |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git" | red | failure: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) } |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores .bkit/.env behind a chain of untracked links" | red | failure: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) } |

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

 ❯ .bkit/core/engine/commands/launch.integration.test.ts (73 tests | 25 failed) 17915ms
   ✓ loadBkitEnv with real git (16)
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link 132ms
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks under another letter case 136ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB 260ms
     ✓ loadBkitEnv loads .bkit/.env outside a Git repo 15ms
     ✓ loadBkitEnv loads .bkit/.env in a repo when git is not installed 69ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo 73ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule 529ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a submodule 898ms
     ✓ loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case 155ms
     ✓ loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do 81ms
     ✓ the tracked .bkit/.env warning tells the user to check or delete the file before untracking it 143ms
     ✓ the tracked .bkit link warning names .bkit in the untrack command 143ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo 141ms
     ✓ the printed command for a tracked .bkit link leaves nothing the next start loads 155ms
     ✓ the printed command for a tracked .bkit/.env link leaves nothing the next start loads 156ms
     ✓ the tracked .bkit submodule warning names .bkit in the untrack command 495ms
   ❯ loadBkitEnv with real git judges the file behind every link (40)
     × loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down 138ms
     × loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo 555ms
     × loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder 535ms
     × loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder 1031ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes 150ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks 240ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout 245ms
     × loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks 126ms
     × loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks 125ms
     ✓ the tracked-file warning gives no command for a path that git reads as a pattern 126ms
     ✓ the tracked-file warning prints no control character from a listed path 126ms
     ✓ the tracked-file warning prints no invisible filler character from a listed path 123ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS 91ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track 251ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo 258ms
     × loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo 126ms
     ✓ loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case 285ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link 260ms
     × loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link 150ms
     ✓ loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case 247ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file 246ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder 244ms
     × loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file 131ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty 246ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout is a submodule with an empty HEAD file 661ms
     ✓ loadBkitEnv ignores a .bkit/.env link to another worktree whose HEAD file is empty 297ms
     × loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone 219ms
     ✓ loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout 653ms
     × loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder 272ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo whose root looks like a bare repo 133ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo inside a healthy repo 126ms
     × loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git 213ms
     × loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git 308ms
     × loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone 667ms
     × loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git 263ms
     × loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git 248ms
     × loadBkitEnv ignores a .bkit/.env link to another worktree's link 283ms
     × loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it 157ms
     × loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed 148ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository 180ms
   ❯ loadBkitEnv with real git still loads the user's own file (17)
     ✓ loads an untracked .bkit/.env in a repo that tracks another .bkit/ file 135ms
     ✓ loads a .bkit/.env that is a link to the main checkout's file in a worktree 211ms
     × ignores a .bkit/.env that is a link to a file in an unrelated repo 302ms
     × ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo 370ms
     ✓ loads a .bkit/.env that is a relative link to the main checkout's file in a worktree 207ms
     ✓ loads .bkit/.env when a repo above the start folder's own repo does not track it 149ms
     ✓ loads .bkit/.env when git cannot list a repo above the start folder's own repo 148ms
     ✓ loads an untracked .bkit/.env in a repo that is a submodule of another 454ms
     ✓ loads an untracked .bkit/.env through a folder path that holds a symbolic link 123ms
     ✓ loads an untracked .bkit/.env when a tracked folder is now a file 134ms
     × ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git 171ms
     × ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder 169ms
     × ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git 217ms
     ✓ loads .bkit/.env when .bkit is an ordinary folder without .git 123ms
     × ignores .bkit/.env behind a chain of untracked links 132ms
     ✓ loads a worktree's link to the main checkout's untracked file after a letter-case rename 260ms
     ✓ loads an untracked .bkit/.env when the launcher starts in a subfolder of the repo 145ms

⎯⎯⎯⎯⎯⎯ Failed Tests 25 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow'

Expected: "a link that bkit does not follow"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Check what the file holds, or delete it if you did not write it. Then stop tracking it: git rm --cached -- 'tools/conf/kit/.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:354:21
    352|     const warning = ignoredWith(repoWithLinkTo("tools/conf/kit"));
    353|
    354|     expect(warning).toContain("a link that bkit does not follow");
       |                     ^
    355|   });
    356|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow'

Expected: "a link that bkit does not follow"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Check what the file holds, or delete it if you did not write it. Then stop tracking it: git -C '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-int-u2GdFT/vendored' rm --cached -- '.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:369:21
    367|     const warning = ignoredWith(repo);
    368|
    369|     expect(warning).toContain("a link that bkit does not follow");
       |                     ^
    370|   });
    371|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow'

Expected: "a link that bkit does not follow"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Check what the file holds, or delete it if you did not write it. Then stop tracking it: git -C '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-int-0DEBmU/vendored' rm --cached -- '.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:395:21
    393|     const warning = ignoredWith(repo);
    394|
    395|     expect(warning).toContain("a link that bkit does not follow");
       |                     ^
    396|   });
    397|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow'

Expected: "a link that bkit does not follow"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Check what the file holds, or delete it if you did not write it. Then stop tracking it: git -C '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-int-yksihG/vendored/inner' rm --cached -- '.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:406:21
    404|     const warning = ignoredWith(repo);
    405|
    406|     expect(warning).toContain("a link that bkit does not follow");
       |                     ^
    407|   });
    408|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow'

Expected: "a link that bkit does not follow"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Check what the file holds, or delete it if you did not write it. Then stop tracking it: git rm --cached -- 'a/b/.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:449:21
    447|     const warning = ignoredWith(repoWithLinkTo("a/b"));
    448|
    449|     expect(warning).toContain("a link that bkit does not follow");
       |                     ^
    450|   });
    451|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow'

Expected: "a link that bkit does not follow"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Check what the file holds, or delete it if you did not write it. Then stop tracking it: git rm --cached -- 'payload.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:462:21
    460|     const warning = ignoredWith(repo);
    461|
    462|     expect(warning).toContain("a link that bkit does not follow");
       |                     ^
    463|   });
    464|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow'

Expected: "a link that bkit does not follow"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. It is reached through a link. Remove the link, then create your own .bkit/.env: git rm -- 'a/b/.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:568:21
    566|
    567|     expect(warning).toMatch(IGNORED);
    568|     expect(warning).toContain("a link that bkit does not follow");
       |                     ^
    569|   });
    570|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow'

Expected: "a link that bkit does not follow"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. It is reached through a link. Remove the link, then create your own .bkit/.env: git rm -- 'a/b/.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:625:21
    623|
    624|     expect(warning).toMatch(IGNORED);
    625|     expect(warning).toContain("a link that bkit does not follow");
       |                     ^
    626|   });
    627|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'a link that bkit does not follow'

Expected: "a link that bkit does not follow"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. It is reached through a link. Remove the link, then create your own .bkit/.env: git rm -- 'a/b/.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:690:21
    688|
    689|     expect(warning).toMatch(IGNORED);
    690|     expect(warning).toContain("a link that bkit does not follow");
       |                     ^
    691|   });
    692|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone
AssertionError: expected '[bkit] git could not list .bkit, so .…' to contain 'the .bkit folder that the link leads …'

Expected: "the .bkit folder that the link leads to holds its own .git"
Received: "[bkit] git could not list .bkit, so .bkit/.env may not be your own file: ignoring it. Cause: git ls-files exit status 128. Run `git status` in the folder of the file behind .bkit/.env to see why git fails, fix it and launch again."

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:749:21
    747|
    748|     expect(warning).toMatch(IGNORED);
    749|     expect(warning).toContain("the .bkit folder that the link leads to…
       |                     ^
    750|   });
    751|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder
AssertionError: expected '[bkit] .bkit/.env is tracked by git, …' to contain 'the .bkit folder that the link leads …'

Expected: "the .bkit folder that the link leads to holds its own .git"
Received: "[bkit] .bkit/.env is tracked by git, so it is not your own file: ignoring it. Check what the file holds, or delete it if you did not write it. Then stop tracking it: git -C '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-launch-int-P6izwY/.bkit' rm --cached -- '.env'"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:772:21
    770|
    771|     expect(warning).toMatch(IGNORED);
    772|     expect(warning).toContain("the .bkit folder that the link leads to…
       |                     ^
    773|   });
    774|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:816:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:825:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:835:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:843:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:854:14

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a .bkit/.env link to another worktree's link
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:865:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:874:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed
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
 ❯ .bkit/core/engine/commands/launch.integration.test.ts:881:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[19/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git still loads the user's own file > ignores a .bkit/.env that is a link to a file in an unrelated repo
AssertionError: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) }

- Expected
+ Received

  {
-   "bin": undefined,
-   "warnings": [
-     [
-       StringContaining "a link that bkit does not follow",
-     ],
-   ],
+   "bin": "./payload",
+   "warnings": [],
  }

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:959:24
    957|     fs.symlinkSync(path.join(own, "own.env"), path.join(repo, ".bkit",…
    958|
    959|     expect(load(repo)).toEqual(LINK_IGNORED);
       |                        ^
    960|   });
    961|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[20/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git still loads the user's own file > ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo
AssertionError: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) }

- Expected
+ Received

  {
-   "bin": undefined,
-   "warnings": [
-     [
-       StringContaining "a link that bkit does not follow",
-     ],
-   ],
+   "bin": "./payload",
+   "warnings": [],
  }

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:972:24
    970|     fs.symlinkSync(path.join(own, ".env"), path.join(repo, ".bkit", ".…
    971|
    972|     expect(load(repo)).toEqual(LINK_IGNORED);
       |                        ^
    973|   });
    974|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[21/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git still loads the user's own file > ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git
AssertionError: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) }

- Expected
+ Received

  {
-   "bin": undefined,
-   "warnings": [
-     [
-       StringContaining "a link that bkit does not follow",
-     ],
-   ],
+   "bin": "./payload",
+   "warnings": [],
  }

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:1030:24
    1028|     fs.symlinkSync(path.join(target, ".bkit"), path.join(repo, ".bkit"…
    1029|
    1030|     expect(load(repo)).toEqual(LINK_IGNORED);
       |                        ^
    1031|   });
    1032|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[22/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git still loads the user's own file > ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder
AssertionError: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) }

- Expected
+ Received

  {
-   "bin": undefined,
-   "warnings": [
-     [
-       StringContaining "a link that bkit does not follow",
-     ],
-   ],
+   "bin": "./payload",
+   "warnings": [],
  }

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:1039:24
    1037|     fs.symlinkSync(path.join(target, ".bkit"), path.join(repo, ".bkit"…
    1038|
    1039|     expect(load(repo)).toEqual(LINK_IGNORED);
       |                        ^
    1040|   });
    1041|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[23/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git still loads the user's own file > ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git
AssertionError: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) }

- Expected
+ Received

  {
-   "bin": undefined,
-   "warnings": [
-     [
-       StringContaining "a link that bkit does not follow",
-     ],
-   ],
+   "bin": "./payload",
+   "warnings": [],
  }

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:1050:24
    1048|     fs.symlinkSync("own", path.join(repo, ".bkit"));
    1049|
    1050|     expect(load(repo)).toEqual(LINK_IGNORED);
       |                        ^
    1051|   });
    1052|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[24/25]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git still loads the user's own file > ignores .bkit/.env behind a chain of untracked links
AssertionError: expected { bin: './payload', warnings: [] } to deeply equal { bin: undefined, …(1) }

- Expected
+ Received

  {
-   "bin": undefined,
-   "warnings": [
-     [
-       StringContaining "a link that bkit does not follow",
-     ],
-   ],
+   "bin": "./payload",
+   "warnings": [],
  }

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:1065:24
    1063|     fs.symlinkSync("../first.env", path.join(repo, ".bkit", ".env"));
    1064|
    1065|     expect(load(repo)).toEqual(LINK_IGNORED);
       |                        ^
    1066|   });
    1067|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/25]⎯


 Test Files  1 failed (1)
      Tests  25 failed | 48 passed (73)
   Start at  11:02:12
   Duration  18.43s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-3bQL13/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
