
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.ts dist/commands/workflow/ledgers.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.ts dist/commands/workflow/ledgers.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > does not silently overwrite consumer drift in --non-interactive mode
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > conflict list has relPath and both content versions for AI-actionable diff
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitattributes — consumer custom attributes outside the block survive
[bkit-upgrade] upgrade (merge): .gitattributes

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected)
[bkit-upgrade] upgrade (merge): docs/testing.md

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > dest has NO bkit markers — block is appended at EOF, all consumer content preserved
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer keys (json deep-merge) > .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case)
[bkit-upgrade] upgrade (merge): .claude/settings.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade is idempotent for block-merge formats > records the merged on-disk hash and skips on the second run
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > auto-updates when there is no consumer drift
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > honors contentOverride — writes rendered content, never the raw template
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade substitutes template tokens (#129 §2) > seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (87 tests) 141834ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 477ms
     ✓ install --claude does not write Serena or graphify examples 562ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 419ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 512ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 544ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 469ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1493ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1280ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1682ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 2338ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2195ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2191ms
     ✓ malformed .mcp.json fails install instead of being overwritten 378ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2106ms
     ✓ an adopted copy of every template survives upgrade and check 2550ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 2102ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 2033ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 793ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 3013ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 1766ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1372ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1943ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 2400ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1523ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1512ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 2402ms
     ✓ branded script migration is idempotent and dry-run writes nothing 2414ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1953ms
     ✓ a dry-run hook and CI token migration writes nothing 1103ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 3045ms
     ✓ a second check-name migration writes nothing 2663ms
     ✓ a dry-run check-name migration writes and moves nothing 1095ms
     ✓ a second Vale migration and a dry run write nothing 2601ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2035ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2242ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2214ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1760ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1661ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1713ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1739ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1742ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1327ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1315ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1976ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2391ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2538ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1952ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 475ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 434ms
     ✓ passes -w when the consumer is a pnpm workspace root 611ms
     ✓ starts the package runner for the install and the re-exec 1206ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 627ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3598ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 3536ms
     ✓ migrates legacy ownership without changing project text or core ownership 5247ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3364ms
     ✓ previews project document migration without mutating the checkout 1704ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2960ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1783ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1781ms
     ✓ install names the missing root lint-staged config under its own log prefix 1778ms
     ✓ check names the missing root lint-staged config under its own log prefix 1640ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1442ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2144ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2827ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 3074ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2319ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3510ms
     ✓ upgrade names each retired entry it removed 1672ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1840ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 3935ms
     ✓ upgrade over a contained settings file changes only the retired line 2043ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1596ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (1)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3109ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 205057ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1151ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 8550ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 842ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 670ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 616ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 809ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1181ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1563ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 755ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 582ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 830ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 569ms
     ✓ design installs dependencies like build and debug 592ms
     ✓ plan installs dependencies like build and debug 582ms
     ✓ design stops on a failed install (5) 593ms
     ✓ plan stops on a failed install (5) 601ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 570ms
     ✓ tracks origin/feat/{fid} when only the remote has it 775ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 583ms
     ✓ reports a package manager that could not run (127) apart from a failed install 687ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1223ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1919ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1839ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1680ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1588ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1387ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1753ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1337ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 931ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 977ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 925ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 963ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1369ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1500ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1330ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1868ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1900ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1679ms
     ✓ build: a leftover in a path with a space is set aside 1637ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1486ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1352ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1885ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1855ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1761ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1693ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1852ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1623ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1582ms
     ✓ build: restoring a file over a fully saved directory succeeds 1558ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1563ms
     ✓ build: saves an ignored submodule commit alone 1901ms
     ✓ build: saves an ignored submodule commit beside a source edit 1928ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2798ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2251ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2641ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1697ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2085ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2095ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1763ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2121ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2155ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2514ms
     ✓ build: honors a stable excludes file with different case in the config 2121ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1554ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1949ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2119ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1913ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1514ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1507ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2453ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1886ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1636ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1943ms
     ✓ build: a submodule with a changed commit survives resume 4160ms
     ✓ build: a submodule with an inner edit survives resume 4110ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2310ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2638ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2278ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2444ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2731ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 417ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2010ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2198ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1842ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 3682ms
     ✓ commits leftovers when a copy entry points outside the checkout 3210ms
     ✓ never commits the entries setup copies in from the main checkout 2872ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2764ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1298ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1303ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1382ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1433ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1886ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1734ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1986ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2247ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2323ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1066ms
     ✓ leaves a clean worktree's history alone 2811ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3212ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3239ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 4411ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 3421ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 4044ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2780ms
     ✓ does not mark a resumed worktree it did not create 1238ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 424ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 404ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 422ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 327ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 998ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1402ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1968ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1139ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 217154ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 303ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 358ms
     ✓ a refused --continue carries git's own reason 344ms
     ✓ --file records nothing for a refused rebase 315ms
     ✓ refuses a code conflict and aborts the rebase on the spot 309ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 672ms
     ✓ produces byte-identical output to merge=union 606ms
     ✓ restores a trailing newline so the next append starts on its own line 317ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 320ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 417ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 321ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 715ms
     ✓ refuses a lockfile whose regenerate command fails 536ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 617ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 556ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 431ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 335ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 444ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 361ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 377ms
     ✓ resolves a conflict in each of two replayed commits across rounds 343ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 316ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 507ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 361ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 348ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 332ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 472ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 336ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 302ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 326ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 307ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 327ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 615ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 462ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 380ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 403ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 322ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1143ms
     ✓ runs exactly one git push 624ms
     ✓ --set-upstream records the upstream 305ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 583ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 916ms
     ✓ --require-ci pushes as-is when dev has not moved 355ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 653ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 971ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 574ms
     ✓ --mode=abort pushes when the branch has no open PR 594ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 414ms
     ✓ --open-pr carries the MCP answer and skips gh 310ms
     ✓ --mode=abort on dev pushes plainly without probing 360ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1156ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 576ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 583ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1951ms
     ✓ skip-ci HEAD on the replay is refused 388ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 910ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1354ms
     ✓ a level local dev is a plain push, recording nothing extra 407ms
     ✓ a record with no commits pushes nothing 314ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 638ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 494ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 427ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 447ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 403ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 506ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 471ms
     ✓ an up-to-date branch is a no-op 314ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 654ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not cancel a skip moved between am… 321ms
     ✓ scan-diff recognizes a renamed test file 417ms
     ✓ scan-diff recognizes a suite moved into a differe… 416ms
     ✓ scan-diff does not let unrelated additions hide a… 414ms
     ✓ scan-diff attributes deletion to its old test ins… 360ms
     ✓ scan-diff consumes each moved assertion once and … 362ms
     ✓ scan-diff does not match identical assertions fro… 418ms
     ✓ scan-diff does not match the same leaf test name … 469ms
     ✓ scan-diff does not match a same-named test with d… 428ms
     ✓ scan-diff does not match a same-named test with c… 380ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 428ms
     ✓ --paths with no match exits 1 385ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 453ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 415ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 313ms
     ✓ --marker reads a diff over 1 MiB 363ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 427ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 359ms
     ✓ scan-diff finds an added skip 366ms
     ✓ scan-diff ignores a skip predating the base 334ms
     ✓ scan-diff reports a disabled test with its line 414ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 352ms
     ✓ scan-diff ignores a removed comment in a test file 319ms
     ✓ scan-diff ignores an assertion moved within the file 353ms
     ✓ scan-diff still reports a removed assertion 344ms
     ✓ scan-diff reports an assertion re-added only outside the test file 319ms
     ✓ scan-diff finds an added pytest mark skip 354ms
     ✓ scan-diff finds an added unittest skip 336ms
     ✓ scan-diff finds an added bare skip call 330ms
     ✓ scan-diff ignores a quoted skip in a documentation file 396ms
     ✓ scan-diff ignores a marker literal in a non-test source file 368ms
     ✓ scan-diff ignores an assertion whose expectation changed 341ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 354ms
     ✓ scan-diff reports a deleted test file 453ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 340ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1430ms
     ✓ a title that already carries the marker is left alone 754ms
     ✓ with no open PR: pushes the marker commit and edits no title 1036ms
     ✓ a re-run is deduped: no second marker commit 861ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 987ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 314ms
     ✓ --title-set skips gh entirely 486ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1265ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1919ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1120ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2229ms
     ✓ continues only the explicitly recorded target through the public merge command 1236ms
     ✓ fetches the unseen feature head before classifying the base 835ms
     ✓ fast forwards the feature before either base path is chosen 2218ms
     ✓ merges divergent feature tips without rebasing either side 1373ms
     ✓ continues the feature merge before starting a dev merge 2305ms
     ✓ publishes local code with a CI running head before bookkeeping 3075ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5170ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2864ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1893ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 526ms
     ✓ Path B once dev moved; --head checks a given commit 983ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 985ms
     ✓ --merge-docs merges dev when docs/ is behind 1382ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 828ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1550ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1415ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1039ms
     ✓ --merge-docs skips an empty bkit:generate script 936ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 689ms
     ✓ --merge-docs never merges on dev itself 833ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1099ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 963ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 822ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 869ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 469ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1036ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1285ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1476ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1765ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1102ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1437ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1514ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1857ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1136ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1051ms
     ✓ exits 10 when the fetch fails 833ms
     ✓ refuses --merge-docs with --head, and an unknown --head 611ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1075ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1461ms
     ✓ a failed install stops ship (16) 1046ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 775ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 754ms
     ✓ exits 10 when the fetch fails 496ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 322ms
     ✓ preserves unlanded file type changes in the shared landed comparison 337ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 977ms
     ✓ names only the file whose branch version never reached dev 1030ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1013ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1225ms
     ✓ a path under a directory named : that dev never touched is not reported landed 496ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 359ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 472ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2152ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2053ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2113ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2191ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 7062ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6872ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1072ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1185ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1337ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 3200ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 3783ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1842ms
     ✓ uses tree entry equivalence for design and plan land cleanup 10006ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1970ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2349ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2239ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1923ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2903ms
     ✓ land removes the worktree when only the copied .env is untracked 3287ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2405ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1669ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3558ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2196ms
     ✓ landPr refuses a main-based PR without retrying 992ms
     ✓ landPr refuses when the PR base is unknown 1237ms
     ✓ PR not open (closed): stops (17) at once, no retry 1136ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 754ms
     ✓ --attempt names the merge round in a fix commit 814ms
     ✓ commits a rewritten and a deleted tracked file 893ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 765ms
     ✓ reports undeclared and runs nothing with no scripts 550ms
     ✓ reports undeclared and runs nothing with an empty script 548ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 693ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 820ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 596ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 911ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 769ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 762ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 943ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 330ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 386ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (255 tests) 85576ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 871ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 463ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 707ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 552ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 492ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 660ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 529ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 462ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 467ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 871ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 457ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 958ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 738ms
     ✓ PASS is 0 failures with or without reports 699ms
     ✓ clears a previous attempt's reports before the gate runs 437ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 441ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 523ms
     ✓ a log under the outbox is named main-checkout relative in the record 688ms
     ✓ a log small enough is copied whole: not clamped, raw null 480ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 462ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1042ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 561ms
     ✓ numbers runs within the workflow's active run and per step 1031ms
     ✓ tests run --file records the tested snapshot on its test-run row 743ms
     ✓ a FAIL test-run row records each failing case as file and name 524ms
     ✓ a PASS test-run row records no failed tests 1058ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 540ms
     ✓ without --file no row is written and the output carries row null 496ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1011ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 863ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 411ms
     ✓ the nothing-to-run row records the tested snapshot 458ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 416ms
     ✓ an empty selection whose raw log cannot be written records no PASS 553ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1689ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1851ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1246ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1180ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 850ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1539ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1157ms
     ✓ a deleted file that no file mentions passes and the log says so 559ms
     ✓ a failed importer search runs the whole check 1325ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1186ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 734ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 905ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 845ms
     ✓ a failing required push gate leaves the failed marker 1053ms
     ✓ uncommitted code blocks the receipt until it is committed 2079ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1336ms
     ✓ only the required push gate records a receipt 1437ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1590ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 467ms
     ✓ a planned test that passes is a vacuous gap, exit 1 510ms
     ✓ a planned test absent from a loaded report is a missing gap 647ms
     ✓ a file that fails to load is a red of kind red-not-loaded 855ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 531ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 817ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 646ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 483ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 941ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 882ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 557ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1280ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 923ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1053ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 565ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 682ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 643ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 697ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 460ms
       ✓ a resumed tests red skips a taken-over entry 683ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 735ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 923ms
     ✓ green: a passed-accepted test is already landed, not a gap 619ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 598ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 852ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 637ms
       ✓ green leaves a changed test the plan no longer names out of changed 995ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 755ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 707ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 1325ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 879ms
     ✓ green: --group audits only that group's tasks 1079ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 659ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 677ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 708ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 997ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 615ms
     ✓ green: lists each gap kind, with the runner output 642ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1107ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 336ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (250 tests) 236607ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 415ms
   ✓ bkit workflows fail (47)
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 411ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 374ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records no context block, and still closes, outside a Claude Code session 309ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 367ms
     ✓ always writes the telemetry, whatever the runtime 307ms
     ✓ writes one completeness row per close 418ms
     ✓ leaves out the previous run's rows that share a second with this run's start 472ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 433ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 325ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 319ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 361ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 302ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 322ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 311ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 325ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 347ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 385ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 908ms
     ✓ --flush with nothing to record commits and pushes nothing 478ms
     ✓ --flush carries the named worktree's logs into the dev commit 823ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1111ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1662ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1594ms
     ✓ closePr titles the PR by the record it carries 1689ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12703ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2691ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2787ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1440ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1605ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1629ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1677ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1828ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2504ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12877ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1841ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1805ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2835ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2493ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2962ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2854ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2514ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2695ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3092ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2776ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2110ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3435ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3034ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3312ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2335ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2228ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4158ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3255ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2249ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 486ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 406ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 2078ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 548ms
       ✓ --ref, no push → route stop, no message 358ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1199ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1676ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1936ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1615ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1830ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1610ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1729ms
     ✓ --push on dev never carries a row whose references name another feature 1563ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1917ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4913ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2618ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1034ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2467ms
     ✓ preserves unlanded file deletions and ledger additions on close 4705ms
     ✓ preserves dirty work and uncertain branch evidence during close 5675ms
     ✓ preserves a local feature ref changed after its cleanup proof 4242ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2134ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1680ms
     ✓ a close that landed releases the lock 2196ms
     ✓ removes the worktree before it releases the lock 2607ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 4189ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15525ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4791ms
       ✓ closePr refuses when the PR base is unknown 3451ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1674ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 592ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 427ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 957ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 508ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 435ms
     ✓ a second run's record does not let this FID's close commit 529ms
     ✓ record is present after workflows close and before the push 944ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2116ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1627ms
       ✓ a run closed by workflow-failed keeps no parked copy 1600ms
       ✓ a run closed by workflow-done keeps no parked copy 2052ms
       ✓ a FAILED run gets no row 2135ms
       ✓ a DONE run gets no row 2329ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1919ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 425ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 424ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 648ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 511ms
     ✓ puts each --line after the summary, in flag order 574ms
     ✓ --summary prints the file and keeps a copy in --outbox 549ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 437ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 303ms
     ✓ a resumed start with another session keeps the run's first link 386ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 76887ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2041ms
     ✓ requires nonempty unfenced reviewer sections 360ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 345ms
     ✓ requires local evidence for the Build producer named by its clamp log 588ms
     ✓ finishes validated CI evidence rounds without local clamp records 376ms
     ✓ finishes a CI round only with its own failed job count 338ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 428ms
     ✓ reports a failed commit with exit 8 without writing the row 884ms
     ✓ a failed commit leaves no row staged in the index 766ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 755ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 562ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1309ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 667ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1081ms
   ✓ bkit steps gate (8)
     ✓ --ref reads the status file as committed on that ref, not from disk 306ms
     ✓ fails on a missing artifact 431ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 301ms
     ✓ fails a run-tests row missing its scope, and an empty scope 402ms
   ✓ bkit steps finish (30)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 370ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 326ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 422ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 480ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 355ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 407ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 656ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 482ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 393ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 324ms
     ✓ --attempt-of checks the row carries the derived counter 314ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 741ms
     ✓ writeStepRow refuses when a recorded path changed 1083ms
     ✓ writeStepRow appends its commit sha to the record 680ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1251ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 426ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 392ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 466ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 734ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 570ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 515ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 654ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 371ms
     ✓ the tests step's finish passes its own group's and taken-over tests 494ms
     ✓ lets a code step through when its log's BLOCKED line names the changed planned test, and records the change on its row 389ms
     ✓ lets a code step through when its BLOCKED line names the changed test by the last segment of its name 453ms
     ✓ lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test 410ms
     ✓ records only the changed test when a BLOCKED line also names an unchanged one 441ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 537ms
     ✓ refuses a later code step that changes a BLOCKED change again 338ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 487ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 784ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 348ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 439ms
     ✓ the refusal of a re-change says the logged reason is already recorded 361ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 332ms
     ✓ records the baseline blob on a BLOCKED-named change that only adds lines 431ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 465ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 352ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 537ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 531ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 550ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1107ms
     ✓ the gaps-remediate and holistic steps build the output too 1414ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 511ms
     ✓ an empty bkit:generate script counts as undeclared 497ms
     ✓ a step that is not a code step never runs bkit:generate 537ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1047ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1093ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1328ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1278ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1554ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1205ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 979ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1092ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 800ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 696ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1343ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1669ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 617ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 608ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 482ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 598ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 481ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 508ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 484ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1227ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 75745ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1496ms
   ✓ preserves the requested event for selected-workflow verification 1223ms
   ✓ requires selected other-workflow success at the exact pushed head 2124ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 2105ms
     ✓ saves the failed job count without the capstone job 596ms
     ✓ a CI selection keeps the failed job names, capstone left out 1259ms
     ✓ counts the capstone job when it is the only failed job 614ms
     ✓ saves no failed job count when no job failed 704ms
     ✓ filters branch and PR discovery by configured workflow and exact head 841ms
     ✓ freezes explicit workflow run attempt and all failed job pages 567ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1310ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1589ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 452ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 532ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 484ms
     ✓ rejects a workflow result count smaller than its returned records 911ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1577ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1487ms
     ✓ checks the named repository base and fails closed on missing evidence 664ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 531ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 640ms
     ✓ rejects MCP capstone jobs belonging to another run 809ms
     ✓ --fetch refreshes origin/<branch> before gating 429ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 383ms
       ✓ a source change past the validated head refuses (17) and names the path 322ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 383ms
       ✓ a validated sha that is not an ancestor refuses (17) 344ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 595ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 1088ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1089ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 681ms
     ✓ a failed re-trigger push names the cause in the log 1048ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1118ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1423ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 586ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 669ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 620ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 381ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 763ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 803ms
     ✓ CLI: verdict JSON, body scan, exit codes 606ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 433ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 889ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1244ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1386ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1471ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 718ms
     ✓ re-trigger on dev only uses the record of its own FID 574ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 653ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 737ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1173ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ without --repo no call gains a --repo flag 584ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1181ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 539ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 557ms
     ✓ debug: a failure test run is a failed run 547ms
     ✓ debug: a timed_out test run is a failed run 560ms
     ✓ debug: a startup_failure test run is a failed run 597ms
     ✓ debug: a test run still in progress or cancelled is not returned 580ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 650ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 905ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1201ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 391ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 641ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 529ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 474ms
     ✓ --file and --step go together 357ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1988ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 460ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 404ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 418ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 438ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 427ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 408ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 418ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 419ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 428ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (69 tests) 79659ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 644ms
   ✓ Scenario 2 — advisory checklist: N triggers → exit 0, checklist rendered (6)
     ✓ runPostInstallCheck adds gh-mcp-token-unset-shell when BKIT_GH_TOKEN is unset 365ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 1208ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 1408ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 2168ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 1351ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 1460ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 1143ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 967ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 1041ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 1059ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 1210ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 551ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 996ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 883ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 987ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 888ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 481ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 401ms
     ✓ explicit `bkit help` prints the same usage and exits 0 344ms
     ✓ `bkit check --claude` (stray module flag) errors 352ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 326ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1240ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 786ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 377ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 892ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 1766ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 2727ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 2669ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 2596ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 3125ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 2293ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 3573ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 1768ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 2512ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 2244ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 748ms
     ✓ a --codex install tells the reader how to act on the private-key status 693ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 641ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 2414ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 2691ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 3081ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 2869ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 1482ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 1481ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 3288ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 2640ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 1674ms
     ✓ preserves the contents of a legacy managed document when reinstalling 1699ms
     ✓ registers an adopted starter without duplicating project rows 2219ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 2225ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 30261ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 655ms
     ✓ names each net-new and worsened finding in the log and the JSON 629ms
     ✓ fails on a net score rise with no net count change 551ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 631ms
     ✓ treats a net score at or below 0.001 as float noise 506ms
     ✓ passes when the change only resolves findings 619ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 488ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 467ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 440ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 504ms
     ✓ exits 4 on a dropped net field instead of silently passing 460ms
     ✓ exits 4 on no summary instead of silently passing 526ms
     ✓ exits 4 on output that is not JSON instead of silently passing 478ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 686ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 634ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 591ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 609ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 612ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1378ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 624ms
     ✓ explicit globs can select ignored prose and nested checkout files 369ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 341ms
     ✓ fails (exit 1) when vale reports alerts 328ms
     ✓ exits 6 on a vale runtime error 381ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 359ms
     ✓ falls back to vale sync when the main worktree has none 338ms
     ✓ fails when vale sync cannot restore the required styles 314ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 351ms
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 307ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 367ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 316ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 381ms
     ✓ --target=main refuses a change to an audit template's project section only 332ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 331ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 311ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 345ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 480ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 665ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 84056ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19859ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2100ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1697ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1152ms
     ✓ node — with no report path the test file is left as it was 19159ms
     ✓ bats — with no report path the test file is left as it was 1973ms
     ✓ node — with no report path the test file is left as it was 1558ms
     ✓ vitest — with no report path the test file is left as it was 1354ms
     ✓ a run naming files of two kinds is refused as a usage error 616ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 689ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 832ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 507ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 498ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 721ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 604ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30678ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 23612ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 488ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 375ms
     ✓ always writes the marker, even with no plan 311ms
     ✓ writes the linear marker shape, taking the tracker from package.json 345ms
     ✓ writes the jira marker shape, taking the tracker from package.json 325ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 322ms
     ✓ retries a failed create once, and exits 5 when it fails twice 315ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 994ms
     ✓ refuses merged entry when current feature evidence cannot be read 406ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 354ms
   ✓ bkit prs probe (7)
     ✓ reports a CI-suppressing token in the title, any spelling, else null 301ms
     ✓ exits 4 when gh errors and 80 when it needs auth 327ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 450ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 396ms
     ✓ drops the force-build marker from the title subject 305ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 372ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 301ms
     ✓ prs merge reads the base from the one pr view it already makes 646ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 411ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 335ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 379ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 563ms
     ✓ never reads dev's required checks without --only-if-required 315ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 399ms
     ✓ updates when a dev ruleset requires status checks 366ms
     ✓ updates when dev's branch protection requires status checks 387ms
     ✓ ignores dev rulesets that require no checks 371ms
     ✓ updates when the repo cannot be resolved 365ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 390ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 357ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 438ms
     ✓ is not green when a check failed, naming it (exit 1) 426ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 494ms
   ✓ bkit prs verbose-ci (4)
     ✓ is a no-op when the title already says so 365ms
     ✓ strips the marker, with or without its bkit prefix 452ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 532ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 32912ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 833ms
     ✓ runs code.ts through its declared gate in the built checkout 865ms
     ✓ runs code.ts through its declared gate in the built checkout 896ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 887ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1232ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 747ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 824ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 897ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 427ms
     ✓ runs the full gate for replayed debug code 709ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 808ms
     ✓ installs local dependencies against the built target tree 937ms
     ✓ runs the configured frozen install even without root dependencies 799ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 802ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 852ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 956ms
     ✓ never pushes local dev commits missing from origin/dev 1436ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1903ms
     ✓ dev moved before every push: exhausted, nothing landed 2776ms
     ✓ any other refusal is returned, not retried 1327ms
     ✓ pushToDev replays a commit range onto origin/dev 959ms
     ✓ a replay retries on the new dev when dev moved 1722ms
     ✓ pushToDev log line names what it lands 1048ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1110ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 960ms
     ✓ a push that fails without a server answer is returned once, never retried 839ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1812ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1319ms
     ✓ lands from a clone whose fetch refspec omits dev 1548ms
     ✓ build throwing stops the landing and removes the throwaway checkout 400ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (107 tests) 20744ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 1531ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 496ms
   ✓ progress inspection (11)
     ✓ edits by verified comment id through each existing transport 579ms
     ✓ seals unavailable or unstable representation evidence 352ms
     ✓ uses accepted final preflight eligibility without provider atomicity 342ms
     ✓ rejects marker preserving external edits 375ms
     ✓ preserves generated first line and extracts versioned h6 section markers 561ms
     ✓ returns owned comment identity and stable representation evidence 388ms
     ✓ selects newest created comment across complete pages 364ms
   ✓ github client (8)
     ✓ posts the body as JSON on stdin and returns the comment URL 315ms
     ✓ hands gh BKIT_GH_TOKEN as GH_TOKEN when it is set 371ms
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 375ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 381ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 375ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 372ms
     ✓ fetches the issue and its comments as GitHub returns them 453ms
     ✓ github fetch marks a closed issue terminal and an open one not 566ms
   ✓ postCommentOnce (11)
     ✓ reuses original section time without changing duplicate identity 394ms
     ✓ caches exact engine source with available progress identity 359ms
     ✓ keeps original body identity separate from time and changed output 413ms
     ✓ reuses matching invocation state without adopting foreign ownership 394ms
     ✓ invalidates missing corrupt and unsupported progress cache 646ms
     ✓ contains cache read and write failures as standalone degradation 359ms
     ✓ uses legacy receipts and contains receipt failures 387ms
     ✓ records an engine-action row and skips the same key + body on a re-run 508ms
     ✓ a recent identical comment counts as done (the final close comment) 394ms
     ✓ a failed post reports done false with the reason and never leaks a token 390ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 384ms
   ✓ board move (Projects v2) (3)
     ✓ looks up issue, board and Status option, adds the item, sets the option 353ms
     ✓ a board the token cannot see is scope 323ms
     ✓ an HTTP 403 from gh is scope 361ms
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 417ms
     ✓ github: no block, no blockers and no further reads 330ms
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ github: a recent comment carrying the same marker hash is done 306ms
     ✓ a different marker hash posts 343ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 306ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 50267ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 320ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1235ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 308ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 400ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1278ms
     ✓ says so when the adopted worktree has no hooks directory 623ms
     ✓ does not report a ~ hooks directory that exists 379ms
     ✓ names no package install for a missing hooks directory outside the checkout 388ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 389ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 717ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 629ms
     ✓ debug in place on dev from a linked worktree records its own checkout 640ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 532ms
     ✓ a new run of the same FID rewrites startSha 797ms
     ✓ a resume of the same FID reuses the record 745ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 921ms
       ✓ drops a commit id that is not on the branch 927ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 918ms
       ✓ writes an empty commit list when the run has no run-commits row 932ms
       ✓ ignores a row from before the open run started 909ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1354ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1495ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1142ms
       ✓ ignores the row on origin/dev when the run there is closed 1339ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 948ms
         ✓ wins over the row on origin/dev, which is then not needed 1126ms
         ✓ wins over the row in the checkout's own log while the run is open 946ms
         ✓ still drops a commit id that is not on the branch 946ms
         ✓ is ignored and removed when the checkout's log shows the run closed 940ms
         ✓ is ignored when it was parked for another workflow 1130ms
         ✓ is removed once the record is rebuilt 1582ms
         ✓ is removed when the live record already stands for the open run 1011ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 516ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 506ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 660ms
     ✓ a stale record without a lock is replaced 722ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 555ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1758ms
     ✓ names inherited commits and ship recovery in the refusal 351ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 499ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 490ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 519ms
       ✓ preserves staged-only mode during landed cleanup 516ms
       ✓ preserves staged-only type during landed cleanup 517ms
       ✓ preserves staged-only deletion during landed cleanup 550ms
       ✓ removes landed staged content when both index and working contents are on dev 668ms
       ✓ deletes the proved local and remote branch at their landed tips 1145ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1080ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1393ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1159ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 318ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 304ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 444ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 975ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 22160ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 3386ms
     ✓ a foreign commit made mid-run never reaches the remote 2856ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 3155ms
     ✓ push from a level local dev is a plain push 1153ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2473ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1571ms
     ✓ two records on dev: each push selects its own FID's commits 2595ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1167ms
     ✓ close commit tree excludes foreign files 1707ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2094ms
[feat/test d65f08c] gate
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 15967ms
   ✓ snapshotTree / changedBetween (6)
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 321ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 345ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 787ms
     ✓ counts files committed since --base 412ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 549ms
     ✓ runs nothing and exits 0 when no file changed 316ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 331ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 580ms
     ✓ runs the --fallback gate even when no file changed, as it did before 571ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 326ms
     ✓ exits 4 when the gate could not run 572ms
     ✓ changed-since exits 81 with the holder read from the status file 574ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 602ms
     ✓ exits 1 when the gate exits 75 and writes no status file 604ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 650ms
     ✓ lists the same file when it is left uncommitted 694ms
     ✓ leaves out a file only the previous step's own commit touched 643ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 610ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 945ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 817ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 986ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 992ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 18334ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 946ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 755ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 356ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 304ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 377ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2285ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 343ms
     ✓ resolves a pending ledger intent after its invocation is stale 366ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 6036ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1075ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1631ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 325ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1241ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 24053ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1946ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2267ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1507ms
     ✓ does not fall back through a malformed later success receipt 771ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 481ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 576ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 649ms
     ✓ a gate that has not finished leaves no failed receipt 442ms
     ✓ the restore step leaves another worktree's .failed file alone 384ms
     ✓ a pending attempt whose process is gone is not treated as running 1519ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1530ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1042ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 945ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1189ms
     ✓ requires proof even when the pushed increment changes no files 518ms
     ✓ ignores malformed receipts 843ms
     ✓ does not record a tracked tree 422ms
     ✓ does not record a untracked tree 342ms
     ✓ does not record a mutated tree 459ms
     ✓ does not record a committed tree 491ms
     ✓ records no proof for a failed gate or lighter gate 951ms
     ✓ requires integration proof when integration is declared 1028ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1324ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 672ms
     ✓ invalidates proof when the gate definition changes 618ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 317ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 9735ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 422ms
     ✓ keeps each context's own section banner and drops every other context's 906ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 305ms
   ✓ bkit context diff (10)
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 323ms
     ✓ --reset-log empties the step's clamp log before the record lands 480ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 475ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 483ms
     ✓ context diff without --base leaves out an unpushed local dev commit 323ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (18 tests) 11022ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 1134ms
     ✓ a failing file absent at the base commit is the branch's 417ms
     ✓ an undeclared bkit:test:file reads unknown 304ms
     ✓ a failed base install reads unknown and removes the worktree 378ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 542ms
     ✓ copies the worktreeCopy entries into the base checkout 509ms
     ✓ a base file run that writes no report reads unknown 511ms
     ✓ a CI run that cannot settle the base falls back to the local run 2834ms
     ✓ a pull_request-event CI run at the base sha does not settle none 599ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 538ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 592ms
     ✓ the base test run does not inherit the hooks-off git config 514ms
     ✓ adopt follows the run's runtimeWorktrees 1078ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 12741ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 693ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (145 tests) 8022ms
   ✓ bkit decisions counts (38)
     ✓ Try again is offered for every base verdict 500ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (44 tests) 8199ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 1125ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 1043ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 1056ms
     ✓ never touches the main checkout and never pushes its local dev commits 1248ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 432ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1228ms
     ✓ a refused dev push is logged, never fails the close 1535ms
     ✓ an unreachable remote is logged, never fails the close 357ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 10126ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 789ms
     ✓ requires a provider only for installed OpenCode agents: true 598ms
     ✓ exits 0 on a minimal consumer (no crash) 573ms
     ✓ prints [bkit-doctor] log prefix 608ms
     ✓ prints Payload roots line (WS5-T1) 584ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 582ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 587ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 644ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 439ms
     ✓ writes zero files (purely read-only — write-set assertion) 458ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 490ms
     ✓ reports opencode as absent when .opencode/ does not exist 393ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 595ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 443ms
     ✓ keeps singular provider: format when only one provider installed 351ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 537ms
     ✓ marks the active provider with (active) label in doctor output 560ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 4026ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 362ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 642ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 642ms
     ✓ without --phase grades, writes no rows and says so 626ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 5341ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 627ms
     ✓ workflow progress command wiring progress specialized completion producers 2634ms
     ✓ progress excludes noncompletions 984ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 6286ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 516ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (151 tests) 21592ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 614ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 329ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 307ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 332ms
     ✓ commits a deleted literal file and a filename beginning with two dots 358ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 371ms
     ✓ --path records its commit on the run's record, like every other commit mode 488ms
     ✓ a recorded ledger commits only the rows the run appended 525ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 606ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 526ms
     ✓ commitBookkeeping refuses when a recorded path changed 354ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 401ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 450ms
     ✓ under --mode=commit counts the squashed paths as something to commit 460ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 319ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 345ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 4044ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1317ms
     ✓ runGit names ENOBUFS when output passes the limit 744ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 724ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (54 tests) 3279ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 309ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2166ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (54 tests) 2574ms
   ✓ bkit tasks currency (6)
     ✓ currency judges base...against (origin/dev), not base...HEAD 380ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (44 tests) 3049ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 438ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 782ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 2009ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2644ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 2724ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (5 tests) 2864ms
   ✓ ledger selection boundaries (5)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 328ms
     ✓ commits only a literal filename containing pathspec characters 1103ms
     ✓ subdirectory root checks HEAD ancestors relative to root 938ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1727ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 641ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1239ms
 ✓ .bkit/core/engine/commands/comply.test.ts (44 tests) 1600ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 393ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 323ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 1628ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 308ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 645ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 790ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 574ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 193ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 1614ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 510ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (55 tests) 274ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 170ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > reports conflict when consumer drift detected (does NOT overwrite)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > creates new files that do not yet exist on disk
[bkit-upgrade] upgrade: .claude/agents/bkit-new.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > dry-run does not write files but reports what would change
[bkit-upgrade] [dry-run] upgrade: .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] upgrade: .claude/agents/bkit-update.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] conflict: .claude/agents/bkit-conflict.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-aiTy2y/nonexistent.md — skipping .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > block-merge skip is seedable even though disk carries consumer prose outside the block
[bkit-upgrade] upgrade (merge): docs/foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > a consumer edit survives a no-op upgrade and is a conflict on the next template change
[bkit-upgrade] conflict: .bkit/scripts/bkit-foo.sh — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > template with a slash-prefixed HTML marker (// <!-- bkit:start -->) is classified html-comment, not slash-comment (site-9 mis-classification trap)
[bkit-upgrade] upgrade (merge): weird.js

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > a marker-less consumer file gets the block appended, its own content kept
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > the shipped hook template upgrades to its generated form: shared parts spliced into the block
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: auto-applies non-conflicting changes
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: does NOT overwrite consumer drift (conflict preserved)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 92ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (356 tests) 433ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 72ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 89ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (21 tests) 98ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 85ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 66ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 71ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 34ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 40ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 33ms
stdout | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 32ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 35ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 14ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 5ms

 Test Files  68 passed (68)
   Affected  68 of 254 test files (related to 3 files)
      Tests  4820 passed (4820)
   Start at  22:23:04
   Duration  399.06s (tests 99%, import 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1057-ledger-commit-leftovers/build-holistic-gate-3.log.reports/vitest-18037.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 34ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (5 tests) 1313ms
   ✓ ledger selection boundaries (5)
     ✓ commits only a literal filename containing pathspec characters 508ms
     ✓ subdirectory root checks HEAD ancestors relative to root 418ms

 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  22:29:44
   Duration  1.46s (tests 92%, import 3%, setup 3%, transform 2%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1057-ledger-commit-leftovers/build-holistic-gate-3.log.reports/vitest-58399.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.ts
Found 0 warnings and 0 errors.
Finished in 161ms on 2 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.ts dist/commands/workflow/ledgers.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
