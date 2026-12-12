
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/open-decision.ts dist/commands/workflow/open-decision.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/open-decision.ts dist/commands/workflow/open-decision.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 103189ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 357ms
     ✓ install --claude does not write Serena or graphify examples 549ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 975ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 972ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 947ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 1735ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 1694ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 1660ms
     ✓ malformed .mcp.json fails install instead of being overwritten 333ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 1606ms
     ✓ an adopted copy of every template survives upgrade and check 1934ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 1684ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 1686ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 605ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 2236ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 1373ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 966ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1369ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 2007ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1336ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1326ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 2124ms
     ✓ branded script migration is idempotent and dry-run writes nothing 2064ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1450ms
     ✓ a dry-run hook and CI token migration writes nothing 686ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 1688ms
     ✓ a second check-name migration writes nothing 1635ms
     ✓ a dry-run check-name migration writes and moves nothing 728ms
     ✓ a second Vale migration and a dry run write nothing 1720ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1286ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1164ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1377ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1094ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 956ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1000ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 983ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 969ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1016ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 985ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1043ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1340ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1338ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 794ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ starts the package runner for the install and the re-exec 670ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1543ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 1608ms
     ✓ migrates legacy ownership without changing project text or core ownership 1868ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 1318ms
     ✓ previews project document migration without mutating the checkout 753ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 1323ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 919ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1097ms
     ✓ install names the missing root lint-staged config under its own log prefix 857ms
     ✓ check names the missing root lint-staged config under its own log prefix 831ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 733ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1097ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1185ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1103ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1004ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2033ms
     ✓ upgrade names each retired entry it removed 1020ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 958ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 1959ms
     ✓ upgrade over a contained settings file changes only the retired line 1054ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 823ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1502ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 2868ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1214ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1168ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1374ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1315ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 4932ms
     ✓ area migration runs with no tracker and with adoption declined 2802ms
     ✓ customised local guides forms and project rules survive upgrade 1502ms
     ✓ resolved migration repeats with identical repository bytes 1976ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 150684ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1063ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 6879ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 772ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 612ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 598ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 773ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1179ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1528ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 689ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 548ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 547ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 577ms
     ✓ design installs dependencies like build and debug 561ms
     ✓ plan installs dependencies like build and debug 577ms
     ✓ design stops on a failed install (5) 588ms
     ✓ plan stops on a failed install (5) 564ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 557ms
     ✓ tracks origin/feat/{fid} when only the remote has it 740ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 529ms
     ✓ reports a package manager that could not run (127) apart from a failed install 625ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1147ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1978ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1881ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1403ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1364ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1341ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2098ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1642ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 923ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1022ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 959ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 966ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1386ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1349ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1274ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1356ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1358ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1413ms
     ✓ build: a leftover in a path with a space is set aside 1458ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1289ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1302ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1535ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1922ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1373ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1489ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1519ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1476ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1171ms
     ✓ build: restoring a file over a fully saved directory succeeds 1093ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 986ms
     ✓ build: saves an ignored submodule commit alone 1639ms
     ✓ build: saves an ignored submodule commit beside a source edit 1619ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2103ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1481ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1606ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1093ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1039ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1211ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1099ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1393ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1305ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1315ms
     ✓ build: honors a stable excludes file with different case in the config 1304ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1010ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1388ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1429ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1342ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1328ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1248ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1873ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1320ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1306ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1259ms
     ✓ build: a submodule with a changed commit survives resume 2458ms
     ✓ build: a submodule with an inner edit survives resume 2320ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1760ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1665ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1609ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2036ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2172ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 333ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1447ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1545ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1428ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1805ms
     ✓ commits leftovers when a copy entry points outside the checkout 1519ms
     ✓ never commits the entries setup copies in from the main checkout 1627ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1729ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 805ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 779ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 826ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 831ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 760ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 797ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1099ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1371ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1604ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 734ms
     ✓ leaves a clean worktree's history alone 1495ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2017ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2623ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 3088ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2345ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2169ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1966ms
     ✓ does not mark a resumed worktree it did not create 854ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 487ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 376ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 534ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 832ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1177ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 730ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 163210ms
   ✓ branches rebase: behaviour (32)
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 300ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 573ms
     ✓ produces byte-identical output to merge=union 458ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 378ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 634ms
     ✓ refuses a lockfile whose regenerate command fails 398ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 428ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 402ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 413ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 339ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 437ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 375ms
     ✓ resolves a conflict in each of two replayed commits across rounds 357ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 490ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 370ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 388ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 369ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 367ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 336ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 341ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 317ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 317ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 362ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 425ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 394ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 414ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 334ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 683ms
     ✓ runs exactly one git push 689ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 541ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 864ms
     ✓ --require-ci pushes as-is when dev has not moved 333ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 627ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 951ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 662ms
     ✓ --mode=abort pushes when the branch has no open PR 412ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 339ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 899ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 479ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 537ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1922ms
     ✓ skip-ci HEAD on the replay is refused 348ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 900ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1282ms
     ✓ a level local dev is a plain push, recording nothing extra 449ms
     ✓ a record with no commits pushes nothing 342ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 650ms
     ✓ a rewritten branch is refused, never forced 305ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 491ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 423ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 410ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 400ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 506ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 473ms
     ✓ an up-to-date branch is a no-op 325ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 503ms
   ✓ branches scan-diff (41)
     ✓ --marker finds an added line carrying the marker outside docs/plans 343ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 391ms
     ✓ --marker reads a diff over 1 MiB 302ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 358ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 327ms
     ✓ scan-diff finds an added skip 307ms
     ✓ scan-diff reports a disabled test with its line 325ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 302ms
     ✓ scan-diff ignores a removed comment in a test file 308ms
     ✓ scan-diff reports an assertion re-added only outside the test file 300ms
     ✓ scan-diff finds an added pytest mark skip 337ms
     ✓ scan-diff ignores a quoted skip in a documentation file 303ms
     ✓ scan-diff ignores a marker literal in a non-test source file 337ms
     ✓ scan-diff reports a deleted test file 300ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1278ms
     ✓ a title that already carries the marker is left alone 595ms
     ✓ with no open PR: pushes the marker commit and edits no title 522ms
     ✓ a re-run is deduped: no second marker commit 927ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 732ms
     ✓ --title-set skips gh entirely 387ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 781ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1427ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 756ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1666ms
     ✓ continues only the explicitly recorded target through the public merge command 1028ms
     ✓ fetches the unseen feature head before classifying the base 700ms
     ✓ fast forwards the feature before either base path is chosen 1474ms
     ✓ merges divergent feature tips without rebasing either side 887ms
     ✓ continues the feature merge before starting a dev merge 1415ms
     ✓ publishes local code with a CI running head before bookkeeping 1732ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2097ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1509ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1232ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 873ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1532ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 777ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 931ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1385ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 848ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 872ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 540ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 600ms
   ✓ branches sync (37)
     ✓ Path B once dev moved; --head checks a given commit 471ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 462ms
     ✓ --merge-docs merges dev when docs/ is behind 560ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 570ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 765ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 771ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 643ms
     ✓ --merge-docs skips an empty bkit:generate script 592ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 491ms
     ✓ --merge-docs never merges on dev itself 455ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 653ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 637ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 625ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 650ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 338ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 789ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 869ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1000ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 869ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 748ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1040ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 771ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 916ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 610ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 714ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 684ms
     ✓ sync writes --sentinel under a linked folder inside the repository 665ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 651ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 629ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 670ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 373ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1940ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 557ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 798ms
     ✓ a failed install stops ship (16) 666ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 639ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 622ms
     ✓ exits 10 when the fetch fails 472ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 322ms
     ✓ preserves unlanded file type changes in the shared landed comparison 329ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 727ms
     ✓ names only the file whose branch version never reached dev 711ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 693ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 829ms
     ✓ a path under a directory named : that dev never touched is not reported landed 347ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 325ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1526ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1489ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1639ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1768ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3397ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3872ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 587ms
     ✓ local: names unpushed dev as the cause when the branch carries it 710ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 762ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1661ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1962ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1193ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5943ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1443ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1371ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1117ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 778ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1760ms
     ✓ land removes the worktree when only the copied .env is untracked 1565ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1189ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1367ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2564ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1484ms
     ✓ landPr refuses a main-based PR without retrying 632ms
     ✓ landPr refuses when the PR base is unknown 647ms
     ✓ PR not open (closed): stops (17) at once, no retry 844ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 615ms
     ✓ --attempt names the merge round in a fix commit 542ms
     ✓ commits a rewritten and a deleted tracked file 537ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 486ms
     ✓ reports undeclared and runs nothing with no scripts 337ms
     ✓ reports undeclared and runs nothing with an empty script 347ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 453ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 580ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 352ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 492ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 476ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 498ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 505ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (259 tests) 176829ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 428ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 616ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 396ms
     ✓ aborts a rebase only when one is in progress 342ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 523ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 400ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 369ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 310ms
       ✓ counts subagents of an earlier chat the run's session rows name 309ms
     ✓ writes one completeness row per close 434ms
     ✓ ship: run.pr, size of the squash commit, and coverage 324ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 402ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 318ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 304ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 361ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 310ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 309ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 351ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 327ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 369ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 373ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 871ms
     ✓ --flush with nothing to record commits and pushes nothing 444ms
     ✓ --flush carries the named worktree's logs into the dev commit 823ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1218ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1627ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1412ms
     ✓ closePr titles the PR by the record it carries 1306ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12881ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2304ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2162ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1254ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1472ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1395ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1526ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1332ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2351ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12131ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1375ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1358ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1771ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1261ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1408ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1480ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1485ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1481ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1331ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1483ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1382ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2194ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2340ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2525ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1439ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1396ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2221ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1553ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1701ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 379ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 324ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 798ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 444ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 670ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1055ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1328ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1160ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1341ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1132ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1145ms
     ✓ --push on dev never carries a row whose references name another feature 1133ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1122ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2040ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1178ms
     ✓ --push commits in the named worktree, not the checkout it runs from 672ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1531ms
     ✓ preserves unlanded file deletions and ledger additions on close 2792ms
     ✓ preserves dirty work and uncertain branch evidence during close 2657ms
     ✓ preserves a local feature ref changed after its cleanup proof 2806ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1528ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1091ms
     ✓ a close that landed releases the lock 1579ms
     ✓ removes the worktree before it releases the lock 1525ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2431ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14485ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3604ms
       ✓ closePr refuses when the PR base is unknown 2081ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1187ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 428ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 460ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 306ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 626ms
     ✓ a second run's record does not let this FID's close commit 370ms
     ✓ record is present after workflows close and before the push 617ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1389ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1256ms
       ✓ a run closed by workflow-failed keeps no parked copy 1307ms
       ✓ a run closed by workflow-done keeps no parked copy 1248ms
       ✓ a FAILED run gets no row 1246ms
       ✓ a DONE run gets no row 1355ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1360ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 342ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 327ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 517ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 457ms
     ✓ puts each --line after the summary, in flag order 385ms
     ✓ --summary prints the file and keeps a copy in --outbox 370ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 392ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 87334ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 858ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1389ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1321ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1989ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 3156ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1606ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 843ms
     ✓ uses tested on a local formal row with no source discriminator 2109ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 4440ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3111ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4145ms
     ✓ diagnostic comparison runs each unchanged failed file once 1288ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1051ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 583ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1051ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1043ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1649ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 832ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3794ms
     ✓ does not attribute a later report generation to the original suite 1560ms
     ✓ compares distinct classes in one file with one runner invocation 1457ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2896ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 864ms
     ✓ keeps gate generations separate across resume and reused log retries 1965ms
     ✓ recognizes passing reports and custom logs by captured provenance 1157ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 3177ms
     ✓ rejects source edits and unsafe generated output claims 5687ms
     ✓ invalidates passing observations when source or capture changes during comparison 3439ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 2063ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 532ms
     ✓ a failed base install reads unknown and removes the worktree 324ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 446ms
     ✓ copies the worktreeCopy entries into the base checkout 430ms
     ✓ a base file run that writes no report reads unknown 417ms
     ✓ a CI run that cannot settle the base falls back to the local run 2310ms
     ✓ a pull_request-event CI run at the base sha does not settle none 516ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 481ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 492ms
     ✓ the base test run does not inherit the hooks-off git config 528ms
     ✓ adopt follows the run's runtimeWorktrees 1015ms
     ✓ preserves pinned plain base numbers and nested-report case order 2218ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1940ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 5665ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 3061ms
     ✓ refuses to overwrite a symlink target at --out 1898ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1119ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1947ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 55620ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 306ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 654ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 765ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 1181ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 565ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 585ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 614ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 642ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 703ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 706ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 748ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 328ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 696ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 637ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 684ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 631ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 629ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 634ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 864ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 1497ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 1878ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 1762ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 1975ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 1889ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 1082ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 1713ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 1089ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 1796ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 1986ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 690ms
     ✓ a --codex install tells the reader how to act on the private-key status 664ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 681ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 2223ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 1995ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 1801ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 1782ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 1086ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 1075ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 1863ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 1610ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 1147ms
     ✓ preserves the contents of a legacy managed document when reinstalling 1139ms
     ✓ registers an adopted starter without duplicating project rows 1728ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 1670ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 860ms
     ✓ built package upgrade preserves customised maps and form copies 1026ms
     ✓ built package reinstall preserves host tracker and guide choices 1202ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (276 tests) 50967ms
   ✓ closed workflow runs do not supply a slop base to the full gate 933ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 769ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2364ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 864ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 952ms
   ✓ bkit tests run (14)
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 301ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 342ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 366ms
     ✓ clears a previous attempt's reports before the gate runs 344ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 311ms
     ✓ a log under the outbox is named main-checkout relative in the record 312ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 731ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 321ms
     ✓ numbers runs within the workflow's active run and per step 645ms
     ✓ tests run --file records the tested snapshot on its test-run row 402ms
     ✓ a FAIL test-run row records each failing case as file and name 406ms
     ✓ a PASS test-run row records no failed tests 799ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 413ms
     ✓ preserves the formal result when local evidence capture is unavailable 926ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 533ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 480ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 852ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 746ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1026ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 718ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 475ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 460ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 463ms
     ✓ a failed importer search runs the whole check 469ms
     ✓ --changed-since=feature-base starts at the feature's start commit 523ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 419ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 588ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 372ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 370ms
     ✓ a failing required push gate leaves the failed marker 326ms
     ✓ uncommitted code blocks the receipt until it is committed 485ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 362ms
     ✓ only the required push gate records a receipt 410ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 443ms
   ✓ bkit tests red / green (48)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 319ms
     ✓ a file that fails to load is a red of kind red-not-loaded 337ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 381ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 430ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 562ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 353ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 455ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 379ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 341ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 361ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 453ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 356ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 418ms
       ✓ a resumed tests red skips a taken-over entry 368ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 411ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 539ms
     ✓ green: a passed-accepted test is already landed, not a gap 332ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 323ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 335ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 373ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 410ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 332ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 466ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 347ms
     ✓ green: lists each gap kind, with the runner output 355ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 569ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 372ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 347ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 312ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 324ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 324ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 324ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 352ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 741ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 78643ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 18383ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1624ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1470ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 890ms
     ✓ node — with no report path the test file is left as it was 18628ms
     ✓ bats — with no report path the test file is left as it was 1617ms
     ✓ node — with no report path the test file is left as it was 1399ms
     ✓ vitest — with no report path the test file is left as it was 888ms
     ✓ a run naming files of two kinds is refused as a usage error 411ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 522ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 642ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 350ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 335ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 490ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 460ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30528ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 43324ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 988ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1130ms
     ✓ says so when the adopted worktree has no hooks directory 601ms
     ✓ does not report a ~ hooks directory that exists 460ms
     ✓ names no package install for a missing hooks directory outside the checkout 454ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 462ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 632ms
     ✓ may debug in place on dev 316ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 694ms
     ✓ debug in place on dev from a linked worktree records its own checkout 611ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 578ms
     ✓ a new run of the same FID rewrites startSha 807ms
     ✓ a resume of the same FID reuses the record 712ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 899ms
       ✓ drops a commit id that is not on the branch 920ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 902ms
       ✓ writes an empty commit list when the run has no run-commits row 918ms
       ✓ ignores a row from before the open run started 886ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1177ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1202ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1048ms
       ✓ ignores the row on origin/dev when the run there is closed 1151ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 978ms
         ✓ wins over the row on origin/dev, which is then not needed 1197ms
         ✓ wins over the row in the checkout's own log while the run is open 979ms
         ✓ still drops a commit id that is not on the branch 1000ms
         ✓ is ignored and removed when the checkout's log shows the run closed 953ms
         ✓ is ignored when it was parked for another workflow 1027ms
         ✓ is removed once the record is rebuilt 996ms
         ✓ is removed when the live record already stands for the open run 824ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 409ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 407ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 538ms
     ✓ a stale record without a lock is replaced 569ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 430ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1576ms
     ✓ names inherited commits and ship recovery in the refusal 379ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 455ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 448ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 443ms
       ✓ preserves staged-only mode during landed cleanup 442ms
       ✓ preserves staged-only type during landed cleanup 470ms
       ✓ preserves staged-only deletion during landed cleanup 454ms
       ✓ removes landed staged content when both index and working contents are on dev 516ms
       ✓ deletes the proved local and remote branch at their landed tips 655ms
       ✓ retains the remote branch when origin refuses its conditional deletion 792ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 980ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 919ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 448ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 37234ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 673ms
   ✓ requires selected other-workflow success at the exact pushed head 924ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 475ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 715ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 649ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 703ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 631ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 302ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1065ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 420ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 587ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 966ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 421ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 361ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 324ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 468ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 641ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 321ms
     ✓ CLI: verdict JSON, body scan, exit codes 462ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 854ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 603ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 698ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 711ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 443ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1161ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1027ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 379ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1355ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 321ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 334ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 358ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 349ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 351ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 341ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 355ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 26478ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 832ms
     ✓ runs code.ts through its declared gate in the built checkout 872ms
     ✓ runs code.ts through its declared gate in the built checkout 779ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 926ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1279ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 849ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 815ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 945ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 598ms
     ✓ runs the full gate for replayed debug code 657ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 945ms
     ✓ installs local dependencies against the built target tree 1031ms
     ✓ runs the configured frozen install even without root dependencies 611ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 662ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 706ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 747ms
     ✓ never pushes local dev commits missing from origin/dev 781ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1394ms
     ✓ dev moved before every push: exhausted, nothing landed 1979ms
     ✓ any other refusal is returned, not retried 716ms
     ✓ pushToDev replays a commit range onto origin/dev 880ms
     ✓ a replay retries on the new dev when dev moved 1384ms
     ✓ pushToDev log line names what it lands 695ms
     ✓ runs no git hooks in the throwaway checkout, and says so 746ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 804ms
     ✓ a push that fails without a server answer is returned once, never retried 667ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1146ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 817ms
     ✓ lands from a clone whose fetch refspec omits dev 781ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 34447ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 666ms
     ✓ names each net-new and worsened finding in the log and the JSON 382ms
     ✓ fails on a net score rise with no net count change 369ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 381ms
     ✓ treats a net score at or below 0.001 as float noise 360ms
     ✓ passes when the change only resolves findings 369ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 328ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 399ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 376ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 398ms
     ✓ exits 4 on a dropped net field instead of silently passing 388ms
     ✓ exits 4 on no summary instead of silently passing 496ms
     ✓ exits 4 on output that is not JSON instead of silently passing 365ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 583ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 3840ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2948ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 737ms
     ✓ a genuinely new finding fails the gate 535ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 506ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 472ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 467ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1091ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 500ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 380ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 387ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 422ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 310ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 319ms
     ✓ --target=main refuses a change to an audit template's project section only 381ms
     ✓ --target=main accepts a plans-only range 355ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 377ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 321ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 313ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 306ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 311ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 364ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 474ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 503ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (160 tests) 21978ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 307ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 528ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 340ms
     ✓ commits a deleted literal file and a filename beginning with two dots 422ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 368ms
     ✓ --path records its commit on the run's record, like every other commit mode 476ms
     ✓ a recorded ledger commits only the rows the run appended 486ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 575ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 491ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 348ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 372ms
     ✓ under --mode=commit counts the squashed paths as something to commit 336ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1765ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 357ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 20510ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 457ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 321ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1079ms
     ✓ refuses merged entry when current feature evidence cannot be read 413ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 376ms
   ✓ bkit prs probe (7)
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 325ms
     ✓ exits 4 when gh errors and 80 when it needs auth 309ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 429ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 307ms
     ✓ takes an explicit --subject 452ms
     ✓ prs merge refuses a PR whose base is main 332ms
     ✓ prs merge reads the base from the one pr view it already makes 404ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 375ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 327ms
   ✓ bkit prs checks (7)
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 418ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 351ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 707ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 308ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (40 tests) 18827ms
   ✓ snapshotTree / changedBetween (6)
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 304ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 841ms
     ✓ counts files committed since --base 525ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 735ms
     ✓ runs nothing and exits 0 when no file changed 313ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 320ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 617ms
     ✓ runs the --fallback gate even when no file changed, as it did before 643ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 316ms
     ✓ exits 4 when the gate could not run 646ms
     ✓ changed-since exits 81 with the holder read from the status file 750ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 600ms
     ✓ exits 1 when the gate exits 75 and writes no status file 708ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1225ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1736ms
     ✓ lists a file the subagent committed after the last step-done commit 623ms
     ✓ lists the same file when it is left uncommitted 684ms
     ✓ leaves out a file only the previous step's own commit touched 738ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 1033ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 709ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 616ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 716ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 739ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (289 tests) 62029ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1443ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 399ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 603ms
     ✓ a failed commit leaves no row staged in the index 312ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 418ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 669ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 574ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 314ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 666ms
   ✓ bkit steps finish (32)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 345ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 309ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 486ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 311ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 306ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 457ms
     ✓ writeStepRow refuses when a recorded path changed 550ms
     ✓ writeStepRow appends its commit sha to the record 474ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 596ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (47)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 421ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 342ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 487ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 593ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 447ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 397ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 534ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 343ms
     ✓ the tests step's finish passes its own group's and taken-over tests 434ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 356ms
     ✓ refuses a later code step that changes a BLOCKED change again 305ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 310ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 457ms
     ✓ the same contradicted finish run again adds no second task or row 356ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 302ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 453ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 401ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 427ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 404ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 335ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 393ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 494ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 315ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 500ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 449ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1033ms
     ✓ the gaps-remediate and holistic steps build the output too 1122ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 527ms
     ✓ an empty bkit:generate script counts as undeclared 478ms
     ✓ a step that is not a code step never runs bkit:generate 448ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 760ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 815ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 765ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 703ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 738ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1064ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 369ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 831ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 759ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 698ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 839ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1480ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 546ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 539ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 438ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 581ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 490ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 502ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 484ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 770ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 440ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 15516ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 598ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 317ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 327ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2181ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 340ms
     ✓ resolves a pending ledger intent after its invocation is stale 362ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 5748ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 837ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1224ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 978ms
[feat/test 4a2bdc3] gate
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 19247ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 2213ms
     ✓ a foreign commit made mid-run never reaches the remote 2328ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 2375ms
     ✓ push from a level local dev is a plain push 1214ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2512ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1623ms
     ✓ two records on dev: each push selects its own FID's commits 2389ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1010ms
     ✓ close commit tree excludes foreign files 1872ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1707ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 19666ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1265ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1304ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1426ms
     ✓ does not fall back through a malformed later success receipt 774ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 485ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 511ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 557ms
     ✓ a gate that has not finished leaves no failed receipt 402ms
     ✓ the restore step leaves another worktree's .failed file alone 367ms
     ✓ a pending attempt whose process is gone is not treated as running 1423ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1147ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 733ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 869ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 936ms
     ✓ requires proof even when the pushed increment changes no files 512ms
     ✓ ignores malformed receipts 536ms
     ✓ does not record a untracked tree 339ms
     ✓ does not record a mutated tree 368ms
     ✓ does not record a committed tree 437ms
     ✓ records no proof for a failed gate or lighter gate 621ms
     ✓ requires integration proof when integration is declared 701ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1326ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 678ms
     ✓ invalidates proof when the gate definition changes 583ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 333ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 12395ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 6302ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3048ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2191ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 846ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 12229ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 1140ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 445ms
   ✓ postCommentOnce (13)
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 423ms
     ✓ invalidates missing corrupt and unsupported progress cache 491ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 11588ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 657ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 24585ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 1718ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1279ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1042ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 937ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 943ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1018ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1081ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 672ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 641ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 613ms
     ✓ the code step's refusal identifies the recorded red to restore 682ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1191ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 2953ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 4055ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 1737ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 4018ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 6796ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 965ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 944ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 978ms
     ✓ never touches the main checkout and never pushes its local dev commits 999ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 305ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 974ms
     ✓ a refused dev push is logged, never fails the close 1118ms
     ✓ an unreachable remote is logged, never fails the close 355ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 8555ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 325ms
     ✓ keeps each context's own section banner and drops every other context's 787ms
   ✓ bkit context diff (10)
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 329ms
     ✓ --reset-log empties the step's clamp log before the record lands 505ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 438ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 438ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (174 tests) 15679ms
   ✓ bkit decisions counts (38)
     ✓ Try again is offered for every base verdict 397ms
   ✓ bkit decisions route (5)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 2051ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1038ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 794ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 805ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 978ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 426ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 8231ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 609ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1104ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 750ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (50 tests) 6058ms
   ✓ bkit runtime detect — the table (17)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 395ms
     ✓ GITHUB_ACTIONS=true -> GITHUB_ACTION, fully capable 515ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 5054ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 594ms
     ✓ workflow progress command wiring progress specialized completion producers 2395ms
     ✓ workflow progress command wiring progress gate only completions 324ms
     ✓ progress excludes noncompletions 966ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 5630ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 309ms
     ✓ commits only a literal filename containing pathspec characters 1125ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1090ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 2607ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 6646ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 409ms
     ✓ requires a provider only for installed OpenCode agents: true 329ms
     ✓ exits 0 on a minimal consumer (no crash) 389ms
     ✓ prints [bkit-doctor] log prefix 394ms
     ✓ prints Payload roots line (WS5-T1) 416ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 408ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 416ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 415ms
   ✓ bkit status — integration (4)
     ✓ reports opencode as absent when .opencode/ does not exist 327ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 417ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 421ms
     ✓ marks the active provider with (active) label in doctor output 422ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 3500ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1307ms
     ✓ runGit names ENOBUFS when output passes the limit 475ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 461ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 3105ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 527ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 529ms
     ✓ without --phase grades, writes no rows and says so 501ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 3959ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 344ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 633ms
     ✓ challenge gate without --base sizes only the branch's own lines 308ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 4980ms
   ✓ bkit tasks takeover (28)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 329ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 2616ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2563ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (56 tests) 3014ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 340ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1639ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 2156ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 346ms
     ✓ with a step name returns the commit of the row before that step's latest row 331ms
     ✓ falls back to the run start commit, and null with no run 322ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 313ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 372ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1758ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 650ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 1600ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 385ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 358ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1160ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (117 tests) 2916ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 509ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 1615ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 320ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (54 tests) 1319ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 710ms
(node:28958) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 637ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1158ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (138 tests) 325ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 584ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 366ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 405ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 481ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 449ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (368 tests) 512ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 212ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (65 tests) 258ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (62 tests) 520ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 146ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 85ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 148ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 65ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 74ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-2oQqBQ/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 71ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 62ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 49ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 36ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (116 tests) 65ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 46ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 34ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 19ms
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

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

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

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/stats.test.ts (13 tests) 29ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 3ms

 Test Files  78 passed (78)
   Affected  78 of 267 test files (related to 2 files)
      Tests  5536 passed | 3 skipped (5539)
   Start at  19:49:54
   Duration  342.93s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796982593974-12469-dd9c8ba8d6e1-D4QjkU/reports/vitest-12679.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/open-decision.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 139ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (62 tests) 340ms

 Test Files  2 passed (2)
      Tests  78 passed (78)
   Start at  19:55:38
   Duration  487ms (tests 65%, import 19%, transform 10%, setup 6%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796982593974-12469-dd9c8ba8d6e1-D4QjkU/reports/vitest-31509.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/open-decision.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/open-decision.ts dist/commands/workflow/open-decision.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
