Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 9, attempt 1

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/commands/launch.integration.test.ts` "the listing for the shell starts no configured command" | red | failure: loadBkitEnv ran the command: expected true to be false // Object.is equality |
| 19 | `.bkit/core/engine/install/cloud-env.test.ts` "the keys file is not written in a folder that is its own Git folder and does not ignore it" | red | failure: expected true to be false // Object.is equality |
| 19 | `.bkit/core/engine/commands/workflow/status.test.ts` "refuses an invocation whose log folder is a Git folder with its own work tree" | red | failure: expected [Function] to throw an error |
| 19 | `.bkit/core/engine/commands/workflow/status.test.ts` "rebuilds no receipt from a log folder that is a Git folder with its own work tree" | red | failure: expected [Function] to throw an error |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run

 ❯ .bkit/core/engine/commands/launch.integration.test.ts (97 tests | 1 failed) 9689ms
   ✓ loadBkitEnv with real git (16)
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link 53ms
     ✓ loadBkitEnv ignores a .bkit/.env that git tracks under another letter case 46ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB 79ms
     ✓ loadBkitEnv loads .bkit/.env outside a Git repo 5ms
     ✓ loadBkitEnv loads .bkit/.env in a repo when git is not installed 24ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo 27ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule 181ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a submodule 315ms
     ✓ loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case 63ms
     ✓ loadBkitEnv ignores .bkit/.env in an untracked .bkit folder that holds its own .git and says what to do 49ms
     ✓ the tracked .bkit/.env warning tells the user to check or delete the file before untracking it 46ms
     ✓ the tracked .bkit link warning names .bkit in the untrack command 46ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo 58ms
     ✓ the printed command for a tracked .bkit link leaves nothing the next start loads 56ms
     ✓ the printed command for a tracked .bkit/.env link leaves nothing the next start loads 54ms
     ✓ the tracked .bkit submodule warning names .bkit in the untrack command 181ms
   ❯ loadBkitEnv with real git judges the file behind every link (58)
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down 64ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo 184ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder 156ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder 287ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes 50ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks 103ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout 108ms
     ✓ loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks 57ms
     ✓ loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks 48ms
     ✓ the tracked-file warning gives no command for a path that git reads as a pattern 49ms
     ✓ the tracked-file warning prints no control character from a listed path 49ms
     ✓ the tracked-file warning prints no invisible filler character from a listed path 48ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS 38ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a folder without .git when the shell exports GIT_DIR, started in '' 18ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a folder without .git when the shell exports GIT_DIR, started in 'app' 18ms
     ✓ loadBkitEnv ignores a .bkit/.env that the shell's GIT_DIR tracks when another .git lies on disk, started in '' 65ms
     ✓ loadBkitEnv ignores a .bkit/.env that the shell's GIT_DIR tracks when another .git lies on disk, started in 'proj' 70ms
     ✓ loadBkitEnv ignores .bkit/.env when the index behind the shell's GIT_DIR is damaged and another .git lies on disk, started in '' 32ms
     ✓ loadBkitEnv ignores .bkit/.env when the index behind the shell's GIT_DIR is damaged and another .git lies on disk, started in 'app' 32ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a folder that is its repo's own Git folder 33ms
     × the listing for the shell starts no configured command 289ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track 134ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo 101ms
     ✓ loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo 57ms
     ✓ loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case 109ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link 107ms
     ✓ loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link 53ms
     ✓ loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case 105ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file 104ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder 104ms
     ✓ loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file 54ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty 95ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout is a submodule with an empty HEAD file 228ms
     ✓ loadBkitEnv ignores a .bkit/.env link to another worktree whose HEAD file is empty 112ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone 102ms
     ✓ loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout 211ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder 117ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo whose root looks like a bare repo 48ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when git cannot open a repo inside a healthy repo 40ms
     ✓ loadBkitEnv ignores .bkit/.env when a healthy repo above answers for a damaged repo below a folder named with a colon 33ms
     ✓ loadBkitEnv ignores .bkit/.env in a submodule without its .git, started in the subfolder '' 190ms
     ✓ loadBkitEnv ignores .bkit/.env in a submodule without its .git, started in the subfolder 'app' 200ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git 64ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git 124ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone 241ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git 121ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git 121ms
     ✓ loadBkitEnv ignores a .bkit/.env link to another worktree's link 129ms
     ✓ loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it 86ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed 54ms
     ✓ loadBkitEnv ignores a tracked .bkit/.env in a subfolder that looks like a bare Git repo when git does not know safe.bareRepository 105ms
     ✓ loadBkitEnv ignores .bkit/.env and says why when an older git answers from root files that look like a bare repo 103ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when an older git answers from the main checkout's root files 165ms
     ✓ loadBkitEnv ignores .bkit/.env in a folder without .git when an older git lists it from files that look like a bare repo 98ms
     ✓ loadBkitEnv ignores .bkit/.env when an older git lists it from the root files of a damaged repo above 144ms
     ✓ loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index 72ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index 140ms
     ✓ loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit 386ms
   ✓ loadBkitEnv with real git still loads the user's own file (23)
     ✓ loads an untracked .bkit/.env in a repo that tracks another .bkit/ file 58ms
     ✓ loads a .bkit/.env that is a link to the main checkout's file in a worktree 100ms
     ✓ ignores a .bkit/.env that is a link to a file in an unrelated repo 95ms
     ✓ ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo 109ms
     ✓ loads a .bkit/.env that is a relative link to the main checkout's file in a worktree 117ms
     ✓ loads .bkit/.env when a repo above the start folder's own repo does not track it 92ms
     ✓ loads .bkit/.env when git cannot list a repo above the start folder's own repo 79ms
     ✓ loads an untracked .bkit/.env in a repo that is a submodule of another 193ms
     ✓ loads an untracked .bkit/.env through a folder path that holds a symbolic link 54ms
     ✓ loads an untracked .bkit/.env when a tracked folder is now a file 52ms
     ✓ ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git 54ms
     ✓ ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder 55ms
     ✓ ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git 79ms
     ✓ loads .bkit/.env when .bkit is an ordinary folder without .git 54ms
     ✓ loads an untracked .bkit/.env in a healthy repo below a folder named with a colon 36ms
     ✓ loads an untracked .bkit/.env with an older git in a repo, a subfolder, a worktree, a submodule and outside a repo 355ms
     ✓ loads an untracked .bkit/.env in a folder without .git when the shell exports GIT_DIR 14ms
     ✓ loads an untracked .bkit/.env when the shell exports GIT_DIR and another .git lies above 62ms
     ✓ loads .bkit/.env beside the bare repo that .git points to, and a worktree's link to it 160ms
     ✓ loads .bkit/.env in a plain folder below a folder whose .git points to a bare repo 92ms
     ✓ ignores .bkit/.env behind a chain of untracked links 54ms
     ✓ loads a worktree's link to the main checkout's untracked file after a letter-case rename 119ms
     ✓ loads an untracked .bkit/.env when the launcher starts in a subfolder of the repo 66ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git judges the file behind every link > the listing for the shell starts no configured command
AssertionError: loadBkitEnv ran the command: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:601:66
    599|     const env = loadBkitEnv(repo, {});
    600|
    601|     expect(fs.existsSync(marker), "loadBkitEnv ran the command").toBe(…
       |                                                                  ^
    602|     expect(env.BKIT_CURSOR_BIN).toBe("./payload");
    603|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 96 passed (97)
   Start at  05:41:46
   Duration  9.86s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-uXhb0v/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/install/cloud-env.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/cloud-env.test.ts

```

## Runner output — `.bkit/core/engine/install/cloud-env.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/cloud-env.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run

 ❯ .bkit/core/engine/install/cloud-env.test.ts (208 tests | 1 failed) 8861ms
   ✓ parseEnvrc (2)
     ✓ extracts dotenv targets in order, unsets (single + multi), and exports 1ms
     ✓ reads an export over several lines, drops a trailing comment and gives null for an open quote 0ms
   ✓ parseDotenv (12)
     ✓ parses KEY=value, honours quotes, export prefix, and '=' inside value 0ms
     ✓ reads a quoted value over several lines 0ms
     ✓ reads single quotes over several lines 0ms
     ✓ reads Windows line endings 0ms
     ✓ reads an escaped quote at the end of an inner line 0ms
     ✓ reads a value that ends with a backslash 0ms
     ✓ reads quotes inside the quotes 0ms
     ✓ reads a comment after an unquoted value 0ms
     ✓ reads a comment in place of a value 0ms
     ✓ reads a # with no space before it 0ms
     ✓ reads a # inside quotes, then a comment 0ms
     ✓ gives null for a quote that never closes, and reads the keys after it 0ms
   ✓ resolveConsumerPnpm / renderCorepackLine (2)
     ✓ parses the full pnpm version from packageManager 1ms
     ✓ degrades to bare corepack enable when packageManager is absent 0ms
   ✓ resolveCloudEnvVars (7)
     ✓ follows .envrc: last-source wins, honours unsets, drops hijack + empty, flags placeholders 2ms
     ✓ drops exactly the three documented session-hijack keys (docs/security.md) 0ms
     ✓ never lets ANTHROPIC_API_KEY into the keys file 1ms
     ✓ never lets BKIT_ANTHROPIC_API_KEY into the keys file 1ms
     ✓ never lets ANTHROPIC_AUTH_TOKEN into the keys file 1ms
     ✓ never lets BKIT_OPENAI_API_KEY into the keys file 1ms
     ✓ returns an empty resolution (the sole baseline placeholder) when no .envrc exists 0ms
   ✓ renderCloudKeysFile / renderCloudEnvBlock (10)
     ✓ splits needed from optional keys, and the guide names them without a value 1ms
     ✓ emits a placeholder line for an absent baseline token, and no empty optional section 1ms
     ✓ claude: says the first check needs no keys and who can read them 0ms
     ✓ cursor: says the first check needs no keys and who can read them 0ms
     ✓ codex: says the first check needs no keys and who can read them 0ms
     ✓ antigravity: says the first check needs no keys and who can read them 0ms
     ✓ claude: the guide names the keys file and leaves its comment lines out of the paste 0ms
     ✓ cursor: the guide names the keys file and leaves its comment lines out of the paste 0ms
     ✓ codex: the guide names the keys file and leaves its comment lines out of the paste 0ms
     ✓ antigravity: the guide names the keys file and leaves its comment lines out of the paste 0ms
   ✓ cloud env values that need care (14)
     ✓ claude: carries a value over several lines in quotes 1ms
     ✓ cursor: leaves a value over several lines out and names the key 1ms
     ✓ codex: leaves a value over several lines out and names the key 1ms
     ✓ antigravity: leaves a value over several lines out and names the key 1ms
     ✓ claude: leaves an unclosed quote out and names the key, never its value 1ms
     ✓ cursor: leaves an unclosed quote out and names the key, never its value 1ms
     ✓ codex: leaves an unclosed quote out and names the key, never its value 1ms
     ✓ antigravity: leaves an unclosed quote out and names the key, never its value 1ms
     ✓ claude: quotes a value that a reader would cut or strip, and no other 1ms
     ✓ cursor: quotes a value that a reader would cut or strip, and no other 1ms
     ✓ codex: quotes a value that a reader would cut or strip, and no other 1ms
     ✓ antigravity: quotes a value that a reader would cut or strip, and no other 1ms
     ✓ leaves out a value that no quotes can carry, and names the key 1ms
     ✓ uses a later source over an unclosed quote, and an unclosed quote over an earlier source 1ms
   ✓ renderCloudEnvNotes (3)
     ✓ summarises dropped/unset/empty/placeholder categories 1ms
     ✓ names the configured tracker's key when no env file sets it 1ms
     ✓ emits a no-.envrc message when none exists 0ms
   ✓ template generation sentinels (8)
     ✓ template carries the generation sentinels the module substitutes 0ms
     ✓ trust + user-settings sentinels sit AFTER the jq install (both regions need jq) 0ms
     ✓ cache-bust sentinel sits at the top of the setup script (after the shebang) 0ms
     ✓ installs the pinned Node onto PATH before corepack runs 0ms
     ✓ pins a Node version that satisfies the full package.json engines.node floor 1ms
     ✓ pairs every download *_VERSION with a *_SHA256 0ms
     ✓ shares every version + sha256 pin with the Cursor Dockerfile template 0ms
     ✓ puts a renovate comment directly above every *_VERSION pin 0ms
   ✓ extractContextFetchProvisionRecipes / renderCloudContextFetchProvision (5)
     ✓ returns [] when .agents/context.md is absent 0ms
     ✓ ignores provision blocks inside the managed block (only consumer-section counts) 0ms
     ✓ extracts the bash body of each consumer-section provision block 1ms
     ✓ names an unnamed provision block by its position 0ms
     ✓ does not treat a fetch (context-fetch:start) block as a provision recipe 0ms
   ✓ renderCloudCacheBust (4)
     ✓ starts the counter at 1 when no prior doc exists 0ms
     ✓ increments the counter when the prior doc has today's date 0ms
     ✓ resets the counter to 1 when the prior doc is from an earlier date 0ms
     ✓ starts at 1 when the prior doc has no cache-bust line (pre-feature doc) 0ms
   ✓ writeClaudeCloudDoc — end-to-end render (real template) (2)
     ✓ emits a cache-bust line and leaves NO unreplaced @@CLOUD_ sentinels 7ms
     ✓ advances the counter on a same-day regeneration 9ms
   ✓ extractAllowedDomains / expandAllowedDomains / resolveNetworkAllowlist (8)
     ✓ returns [] when context.md is absent or has no allowed-domains block 0ms
     ✓ extracts declared domains, ignoring comments/blank/marker lines 0ms
     ✓ only reads blocks BELOW bkit:end (managed-section examples ignored) 0ms
     ✓ expands each domain to apex + wildcard, normalising a leading *., deduped/sorted 0ms
     ✓ networkAllowlistBases collapses wildcards to apex, dedupes, and sorts 0ms
     ✓ networkAllowlistBases drops empty/whitespace entries and trims 0ms
     ✓ networkAllowlistBases returns [] for an empty input 0ms
     ✓ resolveNetworkAllowlist stays stack-agnostic until consumer declares domains 1ms
   ✓ cloudRepoPath / renderCloudWorkspaceTrust (3)
     ✓ bakes the container clone path from the repo directory name 0ms
     ✓ merges the trust key rather than clobbering an existing .claude.json 0ms
     ✓ honours CLAUDE_CONFIG_DIR, falling back to $HOME 0ms
   ✓ cloudAutoModeEnvironment / renderCloudUserSettings (5)
     ✓ ALWAYS emits $defaults first — omitting it discards every built-in trust slot 0ms
     ✓ names the sandbox and its open network in a Host containment entry 0ms
     ✓ lists every allowlist host exactly once, from the same resolver the other consumers use 1ms
     ✓ seeds with //= so a consumer's own autoMode.environment is never overwritten 0ms
     ✓ embeds the environment list as valid JSON inside single quotes 0ms
   ✓ cloud setup scripts — the closing line names failed provision recipes (3)
     ✓ .claude/bkit-cloud.md: closes with $BKIT_UNAVAILABLE, after the recipes run 5ms
     ✓ .codex/bkit-cloud.md: closes with $BKIT_UNAVAILABLE, after the recipes run 5ms
     ✓ .agents/plugins/bkit/bkit-cloud.md: closes with $BKIT_UNAVAILABLE, after the recipes run 5ms
   ❯ cloud docs — the parts every host shares (55)
     ✓ claude: the values are in the keys file and never in the guide 6ms
     ✓ cursor: the values are in the keys file and never in the guide 5ms
     ✓ codex: the values are in the keys file and never in the guide 5ms
     ✓ antigravity: the values are in the keys file and never in the guide 5ms
     ✓ claude: a guide without values also has no placeholder line 5ms
     ✓ cursor: a guide without values also has no placeholder line 5ms
     ✓ codex: a guide without values also has no placeholder line 5ms
     ✓ antigravity: a guide without values also has no placeholder line 5ms
     ✓ claude: the keys file is 0600, new or over a wider one 10ms
     ✓ cursor: the keys file is 0600, new or over a wider one 10ms
     ✓ codex: the keys file is 0600, new or over a wider one 10ms
     ✓ antigravity: the keys file is 0600, new or over a wider one 10ms
     × the keys file is not written in a folder that is its own Git folder and does not ignore it 23ms
     ✓ claude: no keys file where git would pick it up 20ms
     ✓ cursor: no keys file where git would pick it up 21ms
     ✓ codex: no keys file where git would pick it up 20ms
     ✓ antigravity: no keys file where git would pick it up 20ms
     ✓ claude: carries the agent route before § 1 5ms
     ✓ cursor: carries the agent route before § 1 5ms
     ✓ codex: carries the agent route before § 1 5ms
     ✓ antigravity: carries the agent route before § 1 5ms
     ✓ each host's agent route holds only the steps that host has 0ms
     ✓ claude: the proxy switch is a step of the Codex guide, never a key 5ms
     ✓ cursor: the proxy switch is a step of the Codex guide, never a key 5ms
     ✓ codex: the proxy switch is a step of the Codex guide, never a key 5ms
     ✓ antigravity: the proxy switch is a step of the Codex guide, never a key 5ms
     ✓ claude: splits needed from optional keys 20ms
     ✓ cursor: splits needed from optional keys 18ms
     ✓ codex: splits needed from optional keys 20ms
     ✓ antigravity: splits needed from optional keys 19ms
     ✓ claude: only BKIT_GH_TOKEN gets a placeholder, no tracker key 5ms
     ✓ cursor: only BKIT_GH_TOKEN gets a placeholder, no tracker key 5ms
     ✓ codex: only BKIT_GH_TOKEN gets a placeholder, no tracker key 5ms
     ✓ antigravity: only BKIT_GH_TOKEN gets a placeholder, no tracker key 5ms
     ✓ claude: opens the network and asks for no domain list 5ms
     ✓ cursor: opens the network and asks for no domain list 5ms
     ✓ codex: opens the network and asks for no domain list 5ms
     ✓ claude: names the list that the guard reads 5ms
     ✓ cursor: names the list that the guard reads 5ms
     ✓ claude: carries no stamp of a pasted list 5ms
     ✓ cursor: carries no stamp of a pasted list 5ms
     ✓ codex: carries no stamp of a pasted list 5ms
     ✓ antigravity: carries no stamp of a pasted list 5ms
     ✓ claude: carries the shared final check 5ms
     ✓ cursor: carries the shared final check 5ms
     ✓ codex: carries the shared final check 5ms
     ✓ antigravity: carries the shared final check 5ms
     ✓ claude: is chmod 600, sentinel-free and names no tool version by hand 5ms
     ✓ cursor: is chmod 600, sentinel-free and names no tool version by hand 5ms
     ✓ codex: is chmod 600, sentinel-free and names no tool version by hand 5ms
     ✓ antigravity: is chmod 600, sentinel-free and names no tool version by hand 5ms
     ✓ claude: gives the key that records this environment's ID, where the host has one 5ms
     ✓ cursor: gives the key that records this environment's ID, where the host has one 5ms
     ✓ codex: gives the key that records this environment's ID, where the host has one 5ms
     ✓ antigravity: gives the key that records this environment's ID, where the host has one 5ms
   ✓ renderCloudFinalCheck (8)
     ✓ expects the versions the pinned toolchain and packageManager name 1ms
     ✓ checks bkit, the pre-push hook and the agent hooks in one pasted message 0ms
     ✓ points at package.json when no pnpm version is pinned 0ms
     ✓ claude: command 9 expects the name that host's guard prints 33ms
     ✓ cursor: command 9 expects the name that host's guard prints 32ms
     ✓ codex: command 9 expects the name that host's guard prints 31ms
     ✓ antigravity: command 9 expects the name that host's guard prints 31ms
     ✓ no host's own deny list covers command 9, so bkit's name can only come from the hook 2ms
   ✓ renderCursorContextFetchProvision (2)
     ✓ returns '' when no consumer provision blocks are declared 1ms
     ✓ surfaces the same recipes as the Claude path, pointed at environment.json install 0ms
   ✓ cursor template generation sentinels (4)
     ✓ carries the sentinels writeCursorCloudDoc substitutes, and NO Claude-only ones 0ms
     ✓ directs secrets to the Runtime Secret / Secrets-tab path, not the Environment Variables pane 0ms
     ✓ names the steps of the setup screen, in the order they are met 0ms
     ✓ asks for exactly one saved environment, read from the file on the default branch 0ms
   ✓ writeCursorCloudDoc — end-to-end render (real template) (1)
     ✓ writes a sentinel-free, chmod-600 doc naming the repo 6ms
   ✓ claude template (2)
     ✓ names the controls of the environment form, in the order they are met 0ms
     ✓ uses none of the environment's variables in the setup script, which runs before they are set 6ms
   ✓ extractCloudToolchainScript (1)
     ✓ returns the pinned Node/vale/gh/jq installs from the Claude template, markers stripped 0ms
   ✓ codex template generation sentinels (3)
     ✓ carries the sentinels writeCodexCloudDoc substitutes, and no Claude-only ones 0ms
     ✓ names the controls of the current setup screen, in the order they are met 0ms
     ✓ says that bkit's agent hooks do not run there, and writes no hook policy 0ms
   ✓ writeCodexCloudDoc — end-to-end render (real template) (5)
     ✓ writes a sentinel-free, chmod-600 doc, and the keys without the session-hijack one 6ms
     ✓ inlines the Claude template's toolchain pins and the consumer's corepack pnpm 5ms
     ✓ bakes the consumer's context-fetch provision recipes into the install script 5ms
     ✓ records the repo root before any toolchain step can leave it, and returns there 5ms
     ✓ sends Node's own downloads through the machine's proxy before corepack fetches pnpm 5ms
   ✓ toolchain install folder (3)
     ✓ uses the system folder when it can be written 250ms
     ✓ uses the user's own folder when it cannot, as in Codex cloud 254ms
     ✓ gives agent shells the pinned Node when the image puts its own before the system folder 275ms
   ✓ antigravity template (4)
     ✓ names the controls of the setup screens, in the order they are met 1ms
     ✓ invents no network setting and says that none is documented 0ms
     ✓ says that the agent hooks do not run and why the tokens are not network secrets 0ms
     ✓ takes the pins and the shared steps from their one home 0ms
   ✓ antigravity setup script (14)
     ✓ finds the clone in home/test-repo and installs there as the normal user 770ms
     ✓ finds the clone in workspace/test-repo and installs there as the normal user 500ms
     ✓ finds the clone in workspace/a/test-repo and installs there as the normal user 503ms
     ✓ installs the tools as root through sudo, before the repo install 500ms
     ✓ needs no sudo when the script already runs as root 431ms
     ✓ links the pinned Node and pnpm into the session user's own folder (sudo) 483ms
     ✓ links the pinned Node and pnpm into the session user's own folder (root) 744ms
     ✓ installs the tools as the normal user, with a warning, when it cannot become root 490ms
     ✓ reaches its last line when the machine lacks a tool that the repo install needs 406ms
     ✓ warns, installs nothing and says so in its last line when there is no clone 483ms
     ✓ ignores a plugin file that is not in a clone, in node_modules, or too deep to look for 494ms
     ✓ picks this repo by name when several clones hold bkit's plugin file 512ms
     ✓ warns instead of choosing when no single clone carries this repo's name 477ms
     ✓ signs gh in from the variable, and says so when the variable is not there 610ms
   ✓ extractMcpServers / resolveClaudeDerivedAllows (4)
     ✓ returns [] when context.md is absent or declares no mcp-servers block 1ms
     ✓ extracts names verbatim below bkit:end, deduped, comments and examples ignored 0ms
     ✓ an mcp-servers block does not leak into allowed-domains, nor the reverse 0ms
     ✓ derives WebFetch grants, then both Claude MCP tool-id forms per server 0ms
   ✓ writeCursorCliPermissionsArtifact — .cursor/cli.json writer (5)
     ✓ writes one Mcp(<server>:*) allow per declared server 1ms
     ✓ writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers 1ms
     ✓ writes an empty allow list when no servers are declared 0ms
     ✓ regenerates over a hand edit, and is a no-op once current 1ms
     ✓ dry-run reports the pending write without touching disk 0ms
   ✓ egress registry — completeness, invariants and the anti-widening gate (9)
     ✓ T1: one opencode-provider row per provider key, ids unique, rows well-formed 0ms
     ✓ T1: every issue tracker but the 'none' sentinel has an mcp row, and 'none' was the only skip 0ms
     ✓ T2: provider rows match their baseURL host, and every host is covered by a base 0ms
     ✓ T3: no base collapses into a public suffix, a shared-tenant apex, or a single label 1ms
     ✓ T3: the gate rejects a fixture row whose base is a shared-tenant apex 0ms
     ✓ T3: every shipped base on a .dev / .app / .run TLD is on the accepted-warn list 0ms
     ✓ T5: deriveEgressEntries is pure over injected rows, sorted and deduped 0ms
     ✓ T5: the shipped exports are a strict superset of the ten hand-typed bases 0ms
     ✓ T7: unallowlistable URLs contribute nothing and none of them throws 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/cloud-env.test.ts > cloud docs — the parts every host shares > the keys file is not written in a folder that is its own Git folder and does not ignore it
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/install/cloud-env.test.ts:979:74
    977|     rendered(CLAUDE_CLOUD_RELPATH, writeClaudeCloudDoc);
    978|
    979|     expect(fs.existsSync(path.join(tmpDir, cloudKeysRelpath("claude"))…
       |                                                                          ^
    980|     expect(warn.mock.calls.flat().join("\n")).toContain(cloudKeysRelpa…
    981|     expect(warn.mock.calls.flat().join("\n")).not.toContain("ghp_known…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 207 passed (208)
   Start at  05:41:57
   Duration  9.03s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-l9La8S/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (140 tests | 2 failed) 3899ms
   ✓ status resume suppresses gate rerun during verification recovery 349ms
   ✓ status resume reruns the gate after a lone rerun answer before build-decision finish 284ms
   ✓ decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer 332ms
   ✓ status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop 714ms
   ✓ status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open 122ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 2ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 21ms
     ✓ clears saved CI routing immediately for explicit local selection 11ms
     ✓ counts reproduction and fixes only in the active generation 15ms
     ✓ orders covering gates for red tiers and preserves live off 19ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 32ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 1ms
     ✓ ignores a row type it does not know 1ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 0ms
     ✓ a command reading the log reports the malformed line with exit 3 0ms
   ✓ bkit status route (19)
     ✓ reads the last verdict and failures of a step in the active run, per group 0ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 0ms
     ✓ prints the parentSha of the step's last row in the active run, per group 9ms
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 372ms
     ✓ prints the source of the step's last row in the active run, else null 1ms
     ✓ counts absent failures as 0 when a verdict is present 0ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 0ms
     ✓ does not leak a completed run's verdict into a fresh run 0ms
     ✓ ignores legacy strategy fields on prior-run rows and omits strategy keys 0ms
     ✓ returns empty repeatTests when no test runs are recorded 0ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 0ms
     ✓ status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 75ms
     ✓ fails a --require'd mode that is missing or invalid 0ms
     ✓ is a usage error to require a step field without --step 0ms
     ✓ exits 3 when status.jsonl is missing 0ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 0ms
     ✓ reports an invalid mode as null, never as a mode 0ms
     ✓ fails a --require'd verdict when the last DONE row carries none 0ms
     ✓ a non-numeric debugAttempt reads as 0 0ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ repeatTests is empty when no failing test failed in an earlier attempt 1ms
     ✓ repeatTests is empty for a round with no failing tests after an earlier repeat round 0ms
     ✓ repeatTests lists a failing test that failed in one earlier attempt 0ms
     ✓ repeatTests lists a failing test that failed in two earlier attempts 0ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 0ms
     ✓ repeats read the rows of earlier runs of the workflow 0ms
     ✓ a row without failedTests counts as no repeat 1ms
     ✓ a group's repeats read only that group's gate rows 0ms
     ✓ route prints repeatTests with the repeated tests only 0ms
     ✓ a group gate row from an older attempt gives no repeat tests 0ms
     ✓ a gate row from an earlier run gives no repeat tests when the active run has no gate row 0ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 6ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 78ms
     ✓ status resume prints gateRerun false when another question is undecided 6ms
     ✓ status resume prints gateRerun false for a closed pause 5ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 6ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 15ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 15ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 14ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 15ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 14ms
     ✓ status resume prints gateRerun false with no active run 5ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 5ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 10ms
     ✓ a debug run past Step 3 with no readable test round exits 4 5ms
     ✓ another workflow prints null test round fields 5ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 1ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 5ms
     ✓ a resumed run keeps its attempt number 5ms
     ✓ finished prior runs do not force SOAK and start with full budget 5ms
     ✓ a resumed run keeps its own fix count and remaining budget 9ms
     ✓ a resumed run that spent its fix limit enters SOAK 5ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 10ms
     ✓ [soak] and [repro] in the prompt 5ms
     ✓ a resumed run that soaked continues in SOAK 5ms
     ✓ soak rows of a finished run do not force SOAK on the next run 5ms
     ✓ an escalation recorded only in workflow-meta survives a resume 5ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 9ms
     ✓ finds status.jsonl from --fid and --month 60ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 1ms
     ✓ a missing prompt file is a usage error 0ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 9ms
     ✓ reads publish.local on LOCAL without a token 5ms
     ✓ coerces publish false to true on a non-LOCAL runtime 5ms
     ✓ accepts --prompt-file with --workflow=build 5ms
     ✓ ignores publish=maybe and falls through to config 5ms
     ✓ refuses publish without a runtime-resolved row 5ms
     ✓ prints publishSource for token, local, remote and coerced 18ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 0ms
     ✓ exits 4 naming a field that holds another value 0ms
     ✓ an expected field is also required: missing exits 4 0ms
     ✓ checks a step field with --step, and refuses an unknown field 0ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 0ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 0ms
     ✓ --debug-attempt=run records the active run's number 0ms
     ✓ meta refuses --plan-source 0ms
     ✓ rejects ["--debug-mode=TURBO"] 0ms
     ✓ rejects ["--push-mode=REMOTE"] 0ms
     ✓ rejects ["--debug-attempt=0"] 0ms
     ✓ rejects [] 0ms
     ✓ never starts a log 0ms
   ✓ bkit status row (16)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 1ms
     ✓ refuses the engine-only types decision-counts and decision-answer 0ms
     ✓ refuses engine-only allowance-granted row type via status row 0ms
     ✓ status row refuses finding-check and points to review check 0ms
     ✓ refuses hand-written test-replay-receipt and test-proof rows with tests replay owner hints 0ms
     ✓ refuses --type=auto-decision and names bkit decisions record 0ms
     ✓ status row refuses compaction-advice and points to steps finish 0ms
     ✓ refuses ["--type=step-done"] 0ms
     ✓ refuses ["--type=Ship_Gate"] 0ms
     ✓ refuses ["--type=x","--field=at=now"] 0ms
     ✓ refuses ["--type=x","--field=Bad=1"] 0ms
     ✓ never starts a log (exit 3) 0ms
     ✓ bkit status row refuses manager-directed-fix and lists the allowed names 0ms
     ✓ bkit status row refuses a directed-fix missing episode and names it 0ms
     ✓ bkit status row appends a complete directed-fix exactly as given 0ms
     ✓ bkit status row accepts owner-answer with and without by 1ms
   ✓ bkit status row owner-pause friction (1)
     ✓ an owner pause writes no friction row 11ms
   ❯ bkit status invocation (12)
     ✓ issues invocation metadata from an explicit run and registered step 50ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 38ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 29ms
     ✓ still accepts a status file named through a linked alias of the checkout 23ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 23ms
     ✓ writes no absolute checkout path into the run's committed invocation event 48ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 62ms
     × refuses an invocation whose log folder is a Git folder with its own work tree 52ms
     × rebuilds no receipt from a log folder that is a Git folder with its own work tree 74ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 82ms
     ✓ a standalone invocation named for a shipped subagent without --agent is refused 15ms
     ✓ registers the no-plan conversion step 23ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 31ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 44ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 328ms
     ✓ status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant 8ms
     ✓ status resume keeps challengeRound and challengeDone false after a CHECK_HARM build-decision with route challenge 8ms
   ✓ bkit status resume after build-plan-tasks HANDOVER (2)
     ✓ routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED 11ms
     ✓ keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open 10ms
   ✓ bkit status route without strategy labels (8)
     ✓ status route returns repeatTests without strategy or nextStrategy fields 1ms
     ✓ status route rejects --require=strategy as an unknown field 0ms
     ✓ status route and status resume read legacy status rows carrying strategy cleanly 5ms
     ✓ status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row 1ms
     ✓ status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS 63ms
     ✓ status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL 9ms
     ✓ status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 75ms
     ✓ status route uses folded last step reviewFindings on union-merged out-of-order status rows 9ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status invocation > refuses an invocation whose log folder is a Git folder with its own work tree
AssertionError: expected [Function] to throw an error

- Expected:
null

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:2764:51
    2762|     addGitFolder(root);
    2763|
    2764|     expect(() => resolveInvocation(root, id, {})).toThrow("resolves ou…
       |                                                   ^
    2765|   });
    2766|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status invocation > rebuilds no receipt from a log folder that is a Git folder with its own work tree
AssertionError: expected [Function] to throw an error

- Expected:
null

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:2777:51
    2775|     addGitFolder(root);
    2776|
    2777|     expect(() => resolveInvocation(root, id, {})).toThrow("not issued …
       |                                                   ^
    2778|     expect(fs.existsSync(receipt)).toBe(false);
    2779|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 138 passed (140)
   Start at  05:42:07
   Duration  4.17s (tests 97%, import 2%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Fki2oV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
