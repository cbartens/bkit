Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1320-set-node-floor-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/repo/package-json.test.ts` "the Node floor excludes the worker crash and pnpm enforces it" | red | failure: expected '>=24' to be '>=24.22.0' // Object.is equality |
| 1 | `.bkit/core/engine/install/cloud-env.test.ts` "pins a Node version that satisfies the full package.json engines.node floor" | red | failure: engines.node >=24 names a full version: expected undefined to be defined |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/package-json.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/package-json.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/package-json.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/package-json.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/repo/package-json.test.ts (13 tests | 1 failed) 108ms
   ❯ package.json manifest invariants (BAR-138) (13)
     ✓ bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero 37ms
     ✓ generate retains lock settings and skips missing Graphify with a notice 29ms
     ✓ bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist 28ms
     ✓ bkit's root package.json wraps every test-running bkit:gate script in the tests lock 1ms
     ✓ bkit:text:ceiling runs scripts/gate/bkit-text-ceiling.mjs 0ms
     ✓ private is false (package must be publishable) 0ms
     ✓ publishConfig.registry equals https://registry.npmjs.org/ 0ms
     ✓ publishConfig.access equals public 0ms
     ✓ repository.url is bare HTTPS (no git+ prefix) 0ms
     ✓ description does not claim a private git dependency 0ms
     × the Node floor excludes the worker crash and pnpm enforces it 9ms
     ✓ files array carries no `!` negations (pnpm pack ignores them) 0ms
     ✓ pnpm.overrides never shadows a direct pin 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/package-json.test.ts > package.json manifest invariants (BAR-138) > the Node floor excludes the worker crash and pnpm enforces it
AssertionError: expected '>=24' to be '>=24.22.0' // Object.is equality

Expected: ">=24.22.0"
Received: ">=24"

 ❯ .bkit/core/engine/audits/repo/package-json.test.ts:170:31
    168|       engineStrict?: boolean;
    169|     };
    170|     expect(pkg.engines?.node).toBe(">=24.22.0");
       |                               ^
    171|     expect(nvmrc).toBe("24.22.0");
    172|     expect(workspace.engineStrict).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 12 passed (13)
   Start at  13:52:20
   Duration  284ms (tests 68%, import 12%, setup 11%, transform 6%, worker 2%)

JUNIT report written to /tmp/bkit-test-report-HymJor/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/install/cloud-env.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/install/cloud-env.test.ts

```

## Runner output — `.bkit/core/engine/install/cloud-env.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/install/cloud-env.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/install/cloud-env.test.ts (191 tests | 1 failed) 1463ms
   ✓ parseEnvrc (2)
     ✓ extracts dotenv targets in order, unsets (single + multi), and exports 5ms
     ✓ reads an export over several lines, drops a trailing comment and gives null for an open quote 1ms
   ✓ parseDotenv (12)
     ✓ parses KEY=value, honours quotes, export prefix, and '=' inside value 1ms
     ✓ reads a quoted value over several lines 1ms
     ✓ reads single quotes over several lines 1ms
     ✓ reads Windows line endings 0ms
     ✓ reads an escaped quote at the end of an inner line 0ms
     ✓ reads a value that ends with a backslash 0ms
     ✓ reads quotes inside the quotes 1ms
     ✓ reads a comment after an unquoted value 1ms
     ✓ reads a comment in place of a value 1ms
     ✓ reads a # with no space before it 1ms
     ✓ reads a # inside quotes, then a comment 1ms
     ✓ gives null for a quote that never closes, and reads the keys after it 1ms
   ✓ resolveConsumerPnpm / renderCorepackLine (2)
     ✓ parses the full pnpm version from packageManager 1ms
     ✓ degrades to bare corepack enable when packageManager is absent 2ms
   ✓ resolveCloudEnvVars (7)
     ✓ follows .envrc: last-source wins, honours unsets, drops hijack + empty, flags placeholders 4ms
     ✓ drops exactly the three documented session-hijack keys (docs/security.md) 1ms
     ✓ never lets ANTHROPIC_API_KEY into the paste block 2ms
     ✓ never lets BKIT_ANTHROPIC_API_KEY into the paste block 1ms
     ✓ never lets ANTHROPIC_AUTH_TOKEN into the paste block 1ms
     ✓ never lets BKIT_OPENAI_API_KEY into the paste block 2ms
     ✓ returns an empty resolution (the sole baseline placeholder) when no .envrc exists 1ms
   ✓ renderCloudEnvBlock (11)
     ✓ splits needed from optional keys and opens with the network-list check value 2ms
     ✓ carries the current check value once when an env file holds an old one 1ms
     ✓ emits a placeholder line for an absent baseline token, and no empty optional section 1ms
     ✓ claude: says the first check needs no keys and who can read them 1ms
     ✓ cursor: says the first check needs no keys and who can read them 1ms
     ✓ codex: says the first check needs no keys and who can read them 0ms
     ✓ antigravity: says the first check needs no keys and who can read them 1ms
     ✓ claude: carries no proxy switch, which only Codex needs 0ms
     ✓ cursor: carries no proxy switch, which only Codex needs 0ms
     ✓ antigravity: carries no proxy switch, which only Codex needs 0ms
     ✓ carries no check value for a host with no network list 1ms
   ✓ cloud env values that need care (14)
     ✓ claude: carries a value over several lines in quotes 1ms
     ✓ cursor: leaves a value over several lines out and names the key 1ms
     ✓ codex: leaves a value over several lines out and names the key 1ms
     ✓ antigravity: leaves a value over several lines out and names the key 1ms
     ✓ claude: leaves an unclosed quote out and names the key, never its value 3ms
     ✓ cursor: leaves an unclosed quote out and names the key, never its value 1ms
     ✓ codex: leaves an unclosed quote out and names the key, never its value 1ms
     ✓ antigravity: leaves an unclosed quote out and names the key, never its value 5ms
     ✓ claude: quotes a value that a reader would cut or strip, and no other 1ms
     ✓ cursor: quotes a value that a reader would cut or strip, and no other 1ms
     ✓ codex: quotes a value that a reader would cut or strip, and no other 1ms
     ✓ antigravity: quotes a value that a reader would cut or strip, and no other 1ms
     ✓ leaves out a value that no quotes can carry, and names the key 1ms
     ✓ uses a later source over an unclosed quote, and an unclosed quote over an earlier source 1ms
   ✓ renderCloudEnvNotes (3)
     ✓ summarises dropped/unset/empty/placeholder categories 1ms
     ✓ names the configured tracker's key when no env file sets it 1ms
     ✓ emits a no-.envrc message when none exists 1ms
   ❯ template generation sentinels (8)
     ✓ template carries the generation sentinels the module substitutes 0ms
     ✓ trust + user-settings sentinels sit AFTER the jq install (both regions need jq) 1ms
     ✓ cache-bust sentinel sits at the top of the setup script (after the shebang) 1ms
     ✓ installs the pinned Node onto PATH before corepack runs 0ms
     × pins a Node version that satisfies the full package.json engines.node floor 7ms
     ✓ pairs every download *_VERSION with a *_SHA256 1ms
     ✓ shares every version + sha256 pin with the Cursor Dockerfile template 1ms
     ✓ puts a renovate comment directly above every *_VERSION pin 1ms
   ✓ extractContextFetchProvisionRecipes / renderCloudContextFetchProvision (5)
     ✓ returns [] when .agents/context.md is absent 1ms
     ✓ ignores provision blocks inside the managed block (only consumer-section counts) 1ms
     ✓ extracts the bash body of each consumer-section provision block 2ms
     ✓ names an unnamed provision block by its position 1ms
     ✓ does not treat a fetch (context-fetch:start) block as a provision recipe 1ms
   ✓ renderCloudCacheBust (4)
     ✓ starts the counter at 1 when no prior doc exists 1ms
     ✓ increments the counter when the prior doc has today's date 1ms
     ✓ resets the counter to 1 when the prior doc is from an earlier date 1ms
     ✓ starts at 1 when the prior doc has no cache-bust line (pre-feature doc) 1ms
   ✓ writeClaudeCloudDoc — end-to-end render (real template) (4)
     ✓ emits a cache-bust line and leaves NO unreplaced @@CLOUD_ sentinels 5ms
     ✓ advances the counter on a same-day regeneration 4ms
     ✓ lists the shipped hosts when no allowed-domains are declared 4ms
     ✓ adds the declared allowed-domains to the list 2ms
   ✓ extractAllowedDomains / expandAllowedDomains / renderCloudNetworkAllowlist (10)
     ✓ returns [] when context.md is absent or has no allowed-domains block 1ms
     ✓ extracts declared domains, ignoring comments/blank/marker lines 0ms
     ✓ only reads blocks BELOW bkit:end (managed-section examples ignored) 0ms
     ✓ expands each domain to apex + wildcard, normalising a leading *., deduped/sorted 0ms
     ✓ networkAllowlistBases collapses wildcards to apex, dedupes, and sorts 1ms
     ✓ networkAllowlistBases drops empty/whitespace entries and trims 1ms
     ✓ networkAllowlistBases returns [] for an empty input 0ms
     ✓ names the current network levels, with a pointer when nothing is declared 1ms
     ✓ renderCloudNetworkAllowlist names the .bkit/allowlist.json fingerprint and the BKIT_CLOUD_ALLOWLIST_FINGERPRINT step 1ms
     ✓ resolveNetworkAllowlist stays stack-agnostic until consumer declares domains 1ms
   ✓ cloudRepoPath / renderCloudWorkspaceTrust (3)
     ✓ bakes the container clone path from the repo directory name 1ms
     ✓ merges the trust key rather than clobbering an existing .claude.json 0ms
     ✓ honours CLAUDE_CONFIG_DIR, falling back to $HOME 1ms
   ✓ cloudAutoModeEnvironment / renderCloudUserSettings (5)
     ✓ ALWAYS emits $defaults first — omitting it discards every built-in trust slot 2ms
     ✓ names the sandbox in a Host containment entry (default assumes an open-internet dev box) 1ms
     ✓ lists every allowlist host exactly once, from the same resolver the other consumers use 1ms
     ✓ seeds with //= so a consumer's own autoMode.environment is never overwritten 1ms
     ✓ embeds the environment list as valid JSON inside single quotes 1ms
   ✓ cloud setup scripts — the closing line names failed provision recipes (3)
     ✓ .claude/bkit-cloud.md: closes with $BKIT_UNAVAILABLE, after the recipes run 1ms
     ✓ .codex/bkit-cloud.md: closes with $BKIT_UNAVAILABLE, after the recipes run 2ms
     ✓ .agents/plugins/bkit/bkit-cloud.md: closes with $BKIT_UNAVAILABLE, after the recipes run 2ms
   ✓ cloud docs — the parts every host shares (20)
     ✓ claude: splits needed from optional keys and carries the network-list check value 9ms
     ✓ cursor: splits needed from optional keys and carries the network-list check value 8ms
     ✓ codex: splits needed from optional keys and carries the network-list check value 7ms
     ✓ antigravity: splits needed from optional keys and carries the network-list check value 5ms
     ✓ claude: only BKIT_GH_TOKEN gets a placeholder, no tracker key 2ms
     ✓ cursor: only BKIT_GH_TOKEN gets a placeholder, no tracker key 1ms
     ✓ codex: only BKIT_GH_TOKEN gets a placeholder, no tracker key 2ms
     ✓ antigravity: only BKIT_GH_TOKEN gets a placeholder, no tracker key 2ms
     ✓ claude: carries the shared final check 2ms
     ✓ cursor: carries the shared final check 1ms
     ✓ codex: carries the shared final check 2ms
     ✓ antigravity: carries the shared final check 2ms
     ✓ claude: is chmod 600, sentinel-free and names no tool version by hand 2ms
     ✓ cursor: is chmod 600, sentinel-free and names no tool version by hand 1ms
     ✓ codex: is chmod 600, sentinel-free and names no tool version by hand 1ms
     ✓ antigravity: is chmod 600, sentinel-free and names no tool version by hand 2ms
     ✓ claude: gives the key that records this environment's ID, where the host has one 1ms
     ✓ cursor: gives the key that records this environment's ID, where the host has one 1ms
     ✓ codex: gives the key that records this environment's ID, where the host has one 1ms
     ✓ antigravity: gives the key that records this environment's ID, where the host has one 1ms
   ✓ renderCloudFinalCheck (8)
     ✓ expects the versions the pinned toolchain and packageManager name 1ms
     ✓ checks bkit, the pre-push hook and the agent hooks in one pasted message 1ms
     ✓ points at package.json when no pnpm version is pinned 1ms
     ✓ claude: command 9 expects the name that host's guard prints 55ms
     ✓ cursor: command 9 expects the name that host's guard prints 59ms
     ✓ codex: command 9 expects the name that host's guard prints 50ms
     ✓ antigravity: command 9 expects the name that host's guard prints 45ms
     ✓ no host's own deny list covers command 9, so bkit's name can only come from the hook 5ms
   ✓ renderCursorContextFetchProvision (2)
     ✓ returns '' when no consumer provision blocks are declared 1ms
     ✓ surfaces the same recipes as the Claude path, pointed at environment.json install 1ms
   ✓ renderCursorNetworkAllowlist (4)
     ✓ no allowed-domains → still emits a fence carrying the shipped hosts (T13) 1ms
     ✓ declared domains → each as the domain and a *. wildcard, so its subdomains are reachable 1ms
     ✓ a declared shared hosting platform is widened too, with a note that it reaches every tenant 1ms
     ✓ renderCursorNetworkAllowlist prints the fingerprint of the listed entries and names BKIT_CLOUD_ALLOWLIST_FINGERPRINT 1ms
   ✓ cursor template generation sentinels (4)
     ✓ carries the sentinels writeCursorCloudDoc substitutes, and NO Claude-only ones 0ms
     ✓ directs secrets to the Runtime Secret / Secrets-tab path, not the Environment Variables pane 0ms
     ✓ names the steps of the setup screen, in the order they are met 0ms
     ✓ asks for exactly one saved environment, read from the file on the default branch 0ms
   ✓ writeCursorCloudDoc — end-to-end render (real template) (1)
     ✓ writes a sentinel-free, chmod-600 doc naming the repo 1ms
   ✓ claude template (2)
     ✓ names the controls of the environment form, in the order they are met 0ms
     ✓ uses none of the environment's variables in the setup script, which runs before they are set 2ms
   ✓ extractCloudToolchainScript (1)
     ✓ returns the pinned Node/vale/gh/jq installs from the Claude template, markers stripped 1ms
   ✓ renderCodexNetworkAllowlist (3)
     ✓ lists the same entries as the Cursor doc under the Codex network controls 1ms
     ✓ renderCodexNetworkAllowlist prints the fingerprint of the listed entries and names BKIT_CLOUD_ALLOWLIST_FINGERPRINT 1ms
     ✓ neither Cursor nor Codex render prints a derived set fingerprint 1ms
   ✓ network allowlist count note (6)
     ✓ claude: a declared entry bkit already ships is counted once, and the numbers add up 1ms
     ✓ cursor: a declared entry bkit already ships is counted once, and the numbers add up 1ms
     ✓ codex: a declared entry bkit already ships is counted once, and the numbers add up 1ms
     ✓ claude: no overlap note when every declared entry is new 1ms
     ✓ cursor: no overlap note when every declared entry is new 1ms
     ✓ codex: no overlap note when every declared entry is new 1ms
   ✓ codex template generation sentinels (3)
     ✓ carries the sentinels writeCodexCloudDoc substitutes, and no Claude-only ones 1ms
     ✓ names the controls of the current setup screen, in the order they are met 1ms
     ✓ says that bkit's agent hooks do not run there, and writes no hook policy 1ms
   ✓ writeCodexCloudDoc — end-to-end render (real template) (5)
     ✓ writes a sentinel-free, chmod-600 doc with the resolved env block 3ms
     ✓ inlines the Claude template's toolchain pins and the consumer's corepack pnpm 2ms
     ✓ bakes the consumer's context-fetch provision recipes into the install script 1ms
     ✓ records the repo root before any toolchain step can leave it, and returns there 1ms
     ✓ sends Node's own downloads through the machine's proxy before corepack fetches pnpm 1ms
   ✓ toolchain install folder (3)
     ✓ uses the system folder when it can be written 32ms
     ✓ uses the user's own folder when it cannot, as in Codex cloud 26ms
     ✓ gives agent shells the pinned Node when the image puts its own before the system folder 28ms
   ✓ antigravity template (4)
     ✓ names the controls of the setup screens, in the order they are met 1ms
     ✓ invents no network setting and says that none is documented 0ms
     ✓ says that the agent hooks do not run and why the tokens are not network secrets 1ms
     ✓ takes the pins and the shared steps from their one home 0ms
   ✓ antigravity setup script (14)
     ✓ finds the clone in home/test-repo and installs there as the normal user 63ms
     ✓ finds the clone in workspace/test-repo and installs there as the normal user 62ms
     ✓ finds the clone in workspace/a/test-repo and installs there as the normal user 69ms
     ✓ installs the tools as root through sudo, before the repo install 59ms
     ✓ needs no sudo when the script already runs as root 53ms
     ✓ links the pinned Node and pnpm into the session user's own folder (sudo) 71ms
     ✓ links the pinned Node and pnpm into the session user's own folder (root) 62ms
     ✓ installs the tools as the normal user, with a warning, when it cannot become root 55ms
     ✓ reaches its last line when the machine lacks a tool that the repo install needs 48ms
     ✓ warns, installs nothing and says so in its last line when there is no clone 58ms
     ✓ ignores a plugin file that is not in a clone, in node_modules, or too deep to look for 70ms
     ✓ picks this repo by name when several clones hold bkit's plugin file 78ms
     ✓ warns instead of choosing when no single clone carries this repo's name 64ms
     ✓ signs gh in from the variable, and says so when the variable is not there 126ms
   ✓ extractMcpServers / resolveClaudeDerivedAllows (4)
     ✓ returns [] when context.md is absent or declares no mcp-servers block 1ms
     ✓ extracts names verbatim below bkit:end, deduped, comments and examples ignored 0ms
     ✓ an mcp-servers block does not leak into allowed-domains, nor the reverse 1ms
     ✓ derives WebFetch grants, then both Claude MCP tool-id forms per server 1ms
   ✓ writeCursorCliPermissionsArtifact — .cursor/cli.json writer (5)
     ✓ writes one Mcp(<server>:*) allow per declared server 1ms
     ✓ writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers 2ms
     ✓ writes an empty allow list when no servers are declared 1ms
     ✓ regenerates over a hand edit, and is a no-op once current 1ms
     ✓ dry-run reports the pending write without touching disk 1ms
   ✓ egress registry — completeness, invariants and the anti-widening gate (9)
     ✓ T1: one opencode-provider row per provider key, ids unique, rows well-formed 0ms
     ✓ T1: every issue tracker but the 'none' sentinel has an mcp row, and 'none' was the only skip 0ms
     ✓ T2: provider rows match their baseURL host, and every host is covered by a base 1ms
     ✓ T3: no base collapses into a public suffix, a shared-tenant apex, or a single label 3ms
     ✓ T3: the gate rejects a fixture row whose base is a shared-tenant apex 1ms
     ✓ T3: every shipped base on a .dev / .app / .run TLD is on the accepted-warn list 0ms
     ✓ T5: deriveEgressEntries is pure over injected rows, sorted and deduped 0ms
     ✓ T5: the shipped exports are a strict superset of the ten hand-typed bases 1ms
     ✓ T7: unallowlistable URLs contribute nothing and none of them throws 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/install/cloud-env.test.ts > template generation sentinels > pins a Node version that satisfies the full package.json engines.node floor
AssertionError: engines.node >=24 names a full version: expected undefined to be defined
 ❯ .bkit/core/engine/install/cloud-env.test.ts:553:76
    551|     // A floor that names only a major would admit the releases below …
    552|     const floor = /^>=(\d+\.\d+\.\d+)$/.exec(pkg.engines.node)?.[1];
    553|     expect(floor, `engines.node ${pkg.engines.node} names a full versi…
       |                                                                            ^
    554|     const nodeVersion = pins(template).get("NODE_VERSION");
    555|     expect(nodeVersion).toBeDefined();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 190 passed (191)
   Start at  13:52:22
   Duration  1.76s (tests 91%, import 4%, transform 4%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-IjM3qS/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
