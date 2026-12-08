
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

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (87 tests) 218276ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 971ms
     ✓ install --claude does not write Serena or graphify examples 1086ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 735ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 718ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 710ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 690ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2294ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2391ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2320ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3994ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4116ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4114ms
     ✓ malformed .mcp.json fails install instead of being overwritten 764ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3539ms
     ✓ an adopted copy of every template survives upgrade and check 4256ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4333ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 3971ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1576ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 5769ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 3693ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2447ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3712ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 5061ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 3173ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 3235ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 5764ms
     ✓ branded script migration is idempotent and dry-run writes nothing 5840ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 3803ms
     ✓ a dry-run hook and CI token migration writes nothing 2356ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5490ms
     ✓ a second check-name migration writes nothing 5243ms
     ✓ a dry-run check-name migration writes and moves nothing 2632ms
     ✓ a second Vale migration and a dry run write nothing 5216ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 4155ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3600ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 3605ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2496ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2456ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2898ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 3066ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2924ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2765ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2532ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3088ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 3676ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 4195ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2290ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 634ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 594ms
     ✓ passes -w when the consumer is a pnpm workspace root 837ms
     ✓ starts the package runner for the install and the re-exec 1084ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 576ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 4453ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 4207ms
     ✓ migrates legacy ownership without changing project text or core ownership 4780ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3475ms
     ✓ previews project document migration without mutating the checkout 2023ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 3478ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2521ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2431ms
     ✓ install names the missing root lint-staged config under its own log prefix 2246ms
     ✓ check names the missing root lint-staged config under its own log prefix 2065ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1808ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2291ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2448ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2647ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2692ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 4728ms
     ✓ upgrade names each retired entry it removed 3166ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2073ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 4153ms
     ✓ upgrade over a contained settings file changes only the retired line 1913ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1758ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (1)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3363ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 266151ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2151ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 13393ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1277ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1072ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 977ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1364ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1725ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2419ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1088ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1173ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 397ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 829ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1006ms
     ✓ design installs dependencies like build and debug 772ms
     ✓ plan installs dependencies like build and debug 1035ms
     ✓ design stops on a failed install (5) 850ms
     ✓ plan stops on a failed install (5) 858ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 819ms
     ✓ tracks origin/feat/{fid} when only the remote has it 963ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 879ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1039ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1906ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3643ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3318ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2725ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3061ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2754ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3662ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3037ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2106ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1823ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1765ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1769ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2527ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2827ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2552ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2608ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2773ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2445ms
     ✓ build: a leftover in a path with a space is set aside 3150ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2777ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2494ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3221ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3362ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 3097ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 3243ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 3105ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2860ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2068ms
     ✓ build: restoring a file over a fully saved directory succeeds 2005ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1951ms
     ✓ build: saves an ignored submodule commit alone 3090ms
     ✓ build: saves an ignored submodule commit beside a source edit 4290ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4656ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3597ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3170ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1955ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2125ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2360ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1978ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 3122ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2637ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2892ms
     ✓ build: honors a stable excludes file with different case in the config 2663ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2333ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2589ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2439ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2509ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2031ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2245ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3051ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2106ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2002ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2031ms
     ✓ build: a submodule with a changed commit survives resume 3925ms
     ✓ build: a submodule with an inner edit survives resume 3191ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2287ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2589ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2643ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3015ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3068ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 503ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2959ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2430ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2526ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2579ms
     ✓ commits leftovers when a copy entry points outside the checkout 3008ms
     ✓ never commits the entries setup copies in from the main checkout 2554ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2120ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1033ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 996ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 986ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 980ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1126ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1222ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1946ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2841ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2440ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1161ms
     ✓ leaves a clean worktree's history alone 2667ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3388ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2856ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2837ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 3708ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3392ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 3752ms
     ✓ does not mark a resumed worktree it did not create 1231ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 930ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 684ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 527ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 367ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 347ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 773ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1497ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2360ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1554ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 289953ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 414ms
     ✓ rejects missing explicit and ambiguous existing branch selections 343ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 654ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 675ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 443ms
     ✓ a refused --continue carries git's own reason 509ms
     ✓ --file records nothing for a refused rebase 405ms
     ✓ refuses a code conflict and aborts the rebase on the spot 432ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 845ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 412ms
     ✓ produces byte-identical output to merge=union 976ms
     ✓ restores a trailing newline so the next append starts on its own line 615ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 520ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 799ms
     ✓ refuses a union that leaves a line which is not JSON 554ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 599ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 765ms
     ✓ refuses a lockfile whose regenerate command fails 875ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 914ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 889ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 727ms
     ✓ refuses and aborts when both sides changed the hand-written region 459ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 534ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 640ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 926ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 493ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 613ms
     ✓ refuses and aborts when a side deleted the install record 533ms
     ✓ refuses a conflicted doc the repo's script does not list 426ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 432ms
     ✓ removes a stale sentinel when the rebase succeeds 562ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 709ms
     ✓ resolves a conflict in each of two replayed commits across rounds 566ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 624ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 834ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 804ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 718ms
     ✓ refuses another feature's plan log and names the rule in the reason 447ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 451ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 698ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 587ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 434ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 609ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 511ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 647ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 470ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 564ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 580ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 669ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 884ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 352ms
       ✓ skips (12) with no anchor 384ms
       ✓ skips (12) when the base is unreachable in this clone 401ms
       ✓ skips (12) when nothing landed since the base 405ms
       ✓ runs (0) with the landed path count once dev moved 744ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 410ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 822ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 567ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 614ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1075ms
     ✓ runs exactly one git push 1186ms
     ✓ --set-upstream records the upstream 531ms
     ✓ refuses with no branch checked out 430ms
     ✓ --mode=dev refuses a feature checkout 450ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1226ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1727ms
     ✓ --require-ci pushes as-is when dev has not moved 638ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1241ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1905ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 531ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1120ms
     ✓ --mode=abort pushes when the branch has no open PR 1354ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 714ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 539ms
     ✓ --open-pr carries the MCP answer and skips gh 692ms
     ✓ --mode=abort on dev pushes plainly without probing 570ms
     ✓ rejects an unknown mode 450ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1923ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1161ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1245ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3000ms
     ✓ skip-ci HEAD on the replay is refused 746ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2148ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2676ms
     ✓ a level local dev is a plain push, recording nothing extra 939ms
     ✓ a record with no commits pushes nothing 663ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 452ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1052ms
     ✓ a rewritten branch is refused, never forced 690ms
     ✓ refuses dev and main with exit 21 and pushes nothing 458ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1085ms
     ✓ refuses a detached HEAD (exit 5) 464ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1004ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1018ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 980ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1095ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 499ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1272ms
     ✓ an up-to-date branch is a no-op 666ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1135ms
     ✓ a fetch that fails exits 10 518ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 731ms
     ✓ scan-diff still reports a new skip when its test … 577ms
     ✓ scan-diff reports a skip moved onto a different t… 721ms
     ✓ scan-diff does not cancel a skip moved between am… 585ms
     ✓ scan-diff does not spend an unchanged duplicate t… 555ms
     ✓ scan-diff recognizes a renamed test file 661ms
     ✓ scan-diff recognizes a suite moved into a differe… 602ms
     ✓ scan-diff does not let unrelated additions hide a… 668ms
     ✓ scan-diff attributes deletion to its old test ins… 634ms
     ✓ scan-diff consumes each moved assertion once and … 765ms
     ✓ scan-diff does not match identical assertions fro… 847ms
     ✓ scan-diff does not match the same leaf test name … 836ms
     ✓ scan-diff does not match a same-named test with d… 710ms
     ✓ scan-diff does not match a same-named test with c… 812ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 754ms
     ✓ --paths with no match exits 1 741ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 451ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 995ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 961ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 721ms
     ✓ --marker reads a diff over 1 MiB 862ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 870ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 786ms
     ✓ scan-diff finds an added skip 836ms
     ✓ scan-diff ignores a skip predating the base 665ms
     ✓ scan-diff reports a disabled test with its line 780ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 757ms
     ✓ scan-diff ignores a removed comment in a test file 987ms
     ✓ scan-diff ignores an assertion moved within the file 741ms
     ✓ scan-diff still reports a removed assertion 747ms
     ✓ scan-diff reports an assertion re-added only outside the test file 796ms
     ✓ scan-diff finds an added pytest mark skip 792ms
     ✓ scan-diff finds an added unittest skip 665ms
     ✓ scan-diff finds an added bare skip call 686ms
     ✓ scan-diff ignores a quoted skip in a documentation file 797ms
     ✓ scan-diff ignores a marker literal in a non-test source file 732ms
     ✓ scan-diff ignores an assertion whose expectation changed 787ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 695ms
     ✓ scan-diff reports a deleted test file 775ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 635ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1584ms
     ✓ a title that already carries the marker is left alone 1066ms
     ✓ with no open PR: pushes the marker commit and edits no title 1463ms
     ✓ a re-run is deduped: no second marker commit 1520ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1414ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 542ms
     ✓ --title-set skips gh entirely 707ms
     ✓ refuses dev and main (exit 21) 324ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1411ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2809ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1853ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4145ms
     ✓ continues only the explicitly recorded target through the public merge command 2691ms
     ✓ fetches the unseen feature head before classifying the base 2032ms
     ✓ fast forwards the feature before either base path is chosen 3596ms
     ✓ merges divergent feature tips without rebasing either side 2117ms
     ✓ continues the feature merge before starting a dev merge 3107ms
     ✓ publishes local code with a CI running head before bookkeeping 4014ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6015ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3801ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2679ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 678ms
     ✓ Path B once dev moved; --head checks a given commit 998ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 996ms
     ✓ --merge-docs merges dev when docs/ is behind 1014ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1058ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1336ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1475ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1120ms
     ✓ --merge-docs skips an empty bkit:generate script 1140ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 813ms
     ✓ --merge-docs never merges on dev itself 768ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1183ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1214ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1219ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1140ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 613ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1449ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2117ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1751ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1742ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1499ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1771ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1378ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1501ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1036ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 724ms
     ✓ exits 10 when the fetch fails 488ms
     ✓ refuses --merge-docs with --head, and an unknown --head 528ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1081ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1455ms
     ✓ a failed install stops ship (16) 1835ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1284ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1164ms
     ✓ exits 10 when the fetch fails 772ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 554ms
     ✓ preserves unlanded file type changes in the shared landed comparison 536ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1205ms
     ✓ names only the file whose branch version never reached dev 1411ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1691ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1367ms
     ✓ a path under a directory named : that dev never touched is not reported landed 646ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 335ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 467ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2294ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2223ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1972ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2428ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4764ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6372ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1196ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1072ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1388ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 3564ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 4515ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1960ms
     ✓ uses tree entry equivalence for design and plan land cleanup 8046ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2448ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2054ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1893ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1581ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3548ms
     ✓ land removes the worktree when only the copied .env is untracked 2615ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2026ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2178ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4277ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2947ms
     ✓ landPr refuses a main-based PR without retrying 979ms
     ✓ landPr refuses when the PR base is unknown 1101ms
     ✓ PR not open (closed): stops (17) at once, no retry 1256ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1040ms
     ✓ --attempt names the merge round in a fix commit 983ms
     ✓ commits a rewritten and a deleted tracked file 1162ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 1330ms
     ✓ reports undeclared and runs nothing with no scripts 555ms
     ✓ reports undeclared and runs nothing with an empty script 599ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 958ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 897ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 581ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 792ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 788ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 966ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 936ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 394ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 492ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (250 tests) 291854ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 886ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 329ms
   ✓ bkit workflows fail (47)
     ✓ aborts a rebase only when one is in progress 582ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 481ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 462ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 332ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 706ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 706ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 387ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 399ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 338ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 328ms
     ✓ skips an error file in the log folder that is a directory 331ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 366ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 416ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 353ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 525ms
       ✓ counts subagents of an earlier chat the run's session rows name 514ms
       ✓ records no context block, and still closes, outside a Claude Code session 444ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 450ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 686ms
     ✓ records ending held and publish false on the workflow-done row 462ms
     ✓ defaults the close row to ending done 529ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 515ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 512ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 481ms
     ✓ always writes the telemetry, whatever the runtime 431ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 370ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 455ms
     ✓ an unwritable stats path is logged and never fails the close 460ms
     ✓ appends the completeness row before the workflow-done row 546ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 452ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 446ms
     ✓ writes one completeness row per close 769ms
     ✓ leaves out the previous run's rows that share a second with this run's start 430ms
     ✓ still closes when the completeness check throws 489ms
     ✓ still closes when the completeness row write throws 562ms
     ✓ ship: run.pr, size of the squash commit, and coverage 526ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 792ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 490ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 447ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 624ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 599ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 876ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 581ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 555ms
     ✓ --record-step writes the close step's row before workflow-done 402ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 437ms
     ✓ --number without --outbox is a usage error 345ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 601ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 636ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 757ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 791ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 655ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1530ms
     ✓ --flush with nothing to record commits and pushes nothing 826ms
     ✓ --flush carries the named worktree's logs into the dev commit 1665ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2469ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2681ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2634ms
     ✓ closePr titles the PR by the record it carries 2733ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16253ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4699ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5112ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3087ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3465ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3501ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3694ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3396ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4748ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14798ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2804ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3215ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4183ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3123ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2632ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3094ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3237ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3037ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3111ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3440ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3601ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 5006ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3979ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4510ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2741ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2593ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4008ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2772ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2536ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 629ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 497ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 911ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 642ms
       ✓ --ref, no push → route stop, no message 371ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1001ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1730ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2106ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1983ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2355ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2239ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1810ms
     ✓ --push on dev never carries a row whose references name another feature 1936ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2394ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3077ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1817ms
     ✓ --push commits in the named worktree, not the checkout it runs from 770ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1909ms
     ✓ preserves unlanded file deletions and ledger additions on close 3720ms
     ✓ preserves dirty work and uncertain branch evidence during close 3783ms
     ✓ preserves a local feature ref changed after its cleanup proof 3807ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2407ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2037ms
     ✓ a close that landed releases the lock 2554ms
     ✓ removes the worktree before it releases the lock 2007ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3904ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15959ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5240ms
       ✓ closePr refuses when the PR base is unknown 2888ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1961ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 573ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 387ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 851ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 338ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 362ms
     ✓ a second run's record does not let this FID's close commit 511ms
     ✓ record is present after workflows close and before the push 961ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2015ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2217ms
       ✓ a run closed by workflow-failed keeps no parked copy 2310ms
       ✓ a run closed by workflow-done keeps no parked copy 1986ms
       ✓ a FAILED run gets no row 2123ms
       ✓ a DONE run gets no row 2499ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2184ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 566ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 422ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 679ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 583ms
     ✓ puts each --line after the summary, in flag order 598ms
     ✓ --summary prints the file and keeps a copy in --outbox 641ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 598ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 303ms
     ✓ a resumed start with another session keeps the run's first link 399ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 434ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (255 tests) 92507ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 939ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 885ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 627ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 1013ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 676ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 1097ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 480ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 512ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 1116ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 853ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 1363ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 467ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 606ms
     ✓ PASS is 0 failures with or without reports 1198ms
     ✓ clears a previous attempt's reports before the gate runs 740ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 1039ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 1250ms
     ✓ a log under the outbox is named main-checkout relative in the record 1183ms
     ✓ a log small enough is copied whole: not clamped, raw null 1002ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 1219ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1404ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 965ms
     ✓ numbers runs within the workflow's active run and per step 1064ms
     ✓ tests run --file records the tested snapshot on its test-run row 743ms
     ✓ a FAIL test-run row records each failing case as file and name 870ms
     ✓ a PASS test-run row records no failed tests 1354ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 660ms
     ✓ without --file no row is written and the output carries row null 612ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1029ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 1355ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 381ms
     ✓ the nothing-to-run row records the tested snapshot 393ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 354ms
     ✓ an empty selection whose raw log cannot be written records no PASS 481ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1125ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1030ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2093ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1638ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 768ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 761ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 765ms
     ✓ a deleted file that no file mentions passes and the log says so 477ms
     ✓ a failed importer search runs the whole check 1076ms
     ✓ --changed-since=feature-base starts at the feature's start commit 886ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1276ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1073ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1057ms
     ✓ a failing required push gate leaves the failed marker 839ms
     ✓ uncommitted code blocks the receipt until it is committed 1556ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 828ms
     ✓ only the required push gate records a receipt 1479ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 994ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 580ms
     ✓ a planned test that passes is a vacuous gap, exit 1 501ms
     ✓ a planned test absent from a loaded report is a missing gap 543ms
     ✓ a file that fails to load is a red of kind red-not-loaded 864ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 887ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 797ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 469ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 553ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1069ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 619ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 679ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 873ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 709ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 701ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 669ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 834ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 773ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 898ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 555ms
       ✓ a resumed tests red skips a taken-over entry 808ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 992ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1142ms
     ✓ green: a passed-accepted test is already landed, not a gap 685ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 760ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 653ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 841ms
       ✓ green leaves a changed test the plan no longer names out of changed 712ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 824ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 568ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 687ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 706ms
     ✓ green: --group audits only that group's tasks 729ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 705ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 722ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 601ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1934ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 867ms
     ✓ green: lists each gap kind, with the runner output 672ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1438ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 392ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 95170ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20620ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2917ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 3310ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1940ms
     ✓ node — with no report path the test file is left as it was 20810ms
     ✓ bats — with no report path the test file is left as it was 4390ms
     ✓ node — with no report path the test file is left as it was 2614ms
     ✓ vitest — with no report path the test file is left as it was 1475ms
     ✓ a run naming files of two kinds is refused as a usage error 757ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 887ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1207ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 841ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 708ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 936ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 835ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30912ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 95219ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 446ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2714ms
     ✓ requires nonempty unfenced reviewer sections 431ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 463ms
     ✓ requires local evidence for the Build producer named by its clamp log 717ms
     ✓ finishes validated CI evidence rounds without local clamp records 485ms
     ✓ finishes a CI round only with its own failed job count 564ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 441ms
     ✓ done --group writes group on the row 392ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 507ms
     ✓ reports a failed commit with exit 8 without writing the row 777ms
     ✓ a failed commit leaves no row staged in the index 1561ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1065ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 977ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 686ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 484ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 840ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 350ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 314ms
     ✓ fails a run-tests row missing its scope, and an empty scope 563ms
   ✓ bkit steps finish (30)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 462ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 313ms
       ✓ keeps derived text out of comment bodies and commit descriptions 426ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 333ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 417ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 593ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 408ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 478ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 816ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 465ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 483ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 368ms
     ✓ --attempt-of checks the row carries the derived counter 344ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 712ms
     ✓ writeStepRow refuses when a recorded path changed 760ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 430ms
     ✓ writeStepRow appends its commit sha to the record 640ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 941ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 337ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 488ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 495ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 634ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 341ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 733ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 505ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 452ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 773ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 320ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 431ms
     ✓ the tests step's finish passes its own group's and taken-over tests 727ms
     ✓ lets a code step through when its log's BLOCKED line names the changed planned test, and records the change on its row 593ms
     ✓ lets a code step through when its BLOCKED line names the changed test by the last segment of its name 505ms
     ✓ lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test 451ms
     ✓ records only the changed test when a BLOCKED line also names an unchanged one 467ms
     ✓ refuses only the changed planned tests no BLOCKED line of the log names 451ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 693ms
     ✓ refuses a later code step that changes a BLOCKED change again 471ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 666ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 785ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 360ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 480ms
     ✓ the refusal of a re-change says the logged reason is already recorded 504ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 398ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 425ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 519ms
     ✓ the same contradicted finish run again adds no second task or row 523ms
     ✓ exit 11 names no contradiction and adds no task while the owning task is open 485ms
     ✓ a mixed refusal names both tests and words the problem for each kind 471ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 373ms
     ✓ records the baseline blob on a BLOCKED-named change that only adds lines 491ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 701ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 396ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 569ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 598ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 314ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 327ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 614ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1151ms
     ✓ the gaps-remediate and holistic steps build the output too 2269ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 624ms
     ✓ an empty bkit:generate script counts as undeclared 817ms
     ✓ a step that is not a code step never runs bkit:generate 612ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1330ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1621ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1613ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1060ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1324ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1197ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 908ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1614ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1262ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1181ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1650ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2487ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1204ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1165ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 768ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 991ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 944ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1296ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 960ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1737ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (69 tests) 111685ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 773ms
   ✓ Scenario 2 — advisory checklist: N triggers → exit 0, checklist rendered (6)
     ✓ runPostInstallCheck adds gh-mcp-token-unset-shell when BKIT_GH_TOKEN is unset 731ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 1764ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 2256ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 2568ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 1530ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 1917ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 1385ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 1196ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 1261ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 1050ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 1185ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 530ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 1197ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 1153ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 1230ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1121ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 596ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 552ms
     ✓ explicit `bkit help` prints the same usage and exits 0 809ms
     ✓ `bkit check --claude` (stray module flag) errors 1770ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 891ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1357ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1397ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 678ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 1265ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 2296ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 3982ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 3691ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 3336ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 3525ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 2187ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 3266ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 2909ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 3293ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 3074ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 1188ms
     ✓ a --codex install tells the reader how to act on the private-key status 1094ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 1386ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 3719ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 4106ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 4099ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 4027ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 2446ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 2792ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 4599ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 3855ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 2471ms
     ✓ preserves the contents of a legacy managed document when reinstalling 2545ms
     ✓ registers an adopted starter without duplicating project rows 3773ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 4491ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 90968ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1440ms
   ✓ preserves the requested event for selected-workflow verification 959ms
   ✓ requires selected other-workflow success at the exact pushed head 2079ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1911ms
     ✓ saves the failed job count without the capstone job 1092ms
     ✓ a CI selection keeps the failed job names, capstone left out 1273ms
     ✓ counts the capstone job when it is the only failed job 809ms
     ✓ saves no failed job count when no job failed 662ms
     ✓ filters branch and PR discovery by configured workflow and exact head 885ms
     ✓ freezes explicit workflow run attempt and all failed job pages 589ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1670ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1937ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 528ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 530ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 592ms
     ✓ rejects a workflow result count smaller than its returned records 471ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1296ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1659ms
     ✓ checks the named repository base and fails closed on missing evidence 847ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 741ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 644ms
     ✓ rejects MCP capstone jobs belonging to another run 866ms
     ✓ --fetch refreshes origin/<branch> before gating 521ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 435ms
       ✓ a source change past the validated head refuses (17) and names the path 339ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 384ms
       ✓ a validated sha that is not an ancestor refuses (17) 377ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 650ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 489ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1171ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 489ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1097ms
     ✓ a failed re-trigger push names the cause in the log 1056ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1657ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1584ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 764ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 343ms
     ✓ gh-error: every poll errored 342ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 720ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 802ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 536ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 958ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 968ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 636ms
     ✓ CLI: verdict JSON, body scan, exit codes 779ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 530ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 301ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 308ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 377ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 375ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1300ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1419ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1545ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1456ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 554ms
     ✓ re-trigger on dev only uses the record of its own FID 737ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 747ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 775ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 424ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 303ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1377ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 436ms
       ✓ without --repo no call gains a --repo flag 480ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1951ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 404ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 371ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 362ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 496ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 333ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 400ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 380ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 418ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 688ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 776ms
     ✓ debug: a failure test run is a failed run 956ms
     ✓ debug: a timed_out test run is a failed run 814ms
     ✓ debug: a startup_failure test run is a failed run 814ms
     ✓ debug: a test run still in progress or cancelled is not returned 730ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 819ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 750ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1404ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 529ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 604ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 686ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 644ms
     ✓ --file and --step go together 551ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2983ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 633ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 570ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 622ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 711ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 820ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1026ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 699ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 708ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 713ms
[feat/test 6b29551] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 32336ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2274ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2246ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 301ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2488ms
     ✓ does not fall back through a malformed later success receipt 1061ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 796ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 914ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 982ms
     ✓ a gate that has not finished leaves no failed receipt 768ms
     ✓ the restore step leaves another worktree's .failed file alone 567ms
     ✓ a pending attempt whose process is gone is not treated as running 2252ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1993ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1277ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1441ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1610ms
     ✓ requires proof even when the pushed increment changes no files 846ms
     ✓ ignores malformed receipts 855ms
     ✓ does not record a tracked tree 490ms
     ✓ does not record a untracked tree 458ms
     ✓ does not record a mutated tree 558ms
     ✓ does not record a committed tree 680ms
     ✓ records no proof for a failed gate or lighter gate 1019ms
     ✓ requires integration proof when integration is declared 1308ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2009ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 898ms
     ✓ invalidates proof when the gate definition changes 869ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 520ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 50227ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1351ms
     ✓ runs code.ts through its declared gate in the built checkout 1401ms
     ✓ runs code.ts through its declared gate in the built checkout 1475ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1428ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1657ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1225ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1267ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1499ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1018ms
     ✓ runs the full gate for replayed debug code 1236ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1517ms
     ✓ installs local dependencies against the built target tree 1543ms
     ✓ runs the configured frozen install even without root dependencies 1393ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1419ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1472ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1584ms
     ✓ never pushes local dev commits missing from origin/dev 1371ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2763ms
     ✓ dev moved before every push: exhausted, nothing landed 4202ms
     ✓ any other refusal is returned, not retried 1733ms
     ✓ pushToDev replays a commit range onto origin/dev 1687ms
     ✓ a replay retries on the new dev when dev moved 2899ms
     ✓ pushToDev log line names what it lands 1507ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1632ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1692ms
     ✓ a push that fails without a server answer is returned once, never retried 1551ms
     ✓ a failed fetch is returned before anything is built 507ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1855ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1527ms
     ✓ lands from a clone whose fetch refspec omits dev 2190ms
     ✓ build throwing stops the landing and removes the throwaway checkout 591ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 78370ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 307ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1622ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 351ms
     ✓ the adopted linked worktree holds the log directory 403ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 442ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1839ms
     ✓ says so when the adopted worktree has no hooks directory 865ms
     ✓ does not report a ~ hooks directory that exists 721ms
     ✓ names no package install for a missing hooks directory outside the checkout 697ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 689ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 899ms
     ✓ may debug in place on dev 408ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1008ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1098ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 945ms
     ✓ a new run of the same FID rewrites startSha 1746ms
     ✓ a resume of the same FID reuses the record 1516ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1671ms
       ✓ drops a commit id that is not on the branch 1580ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2001ms
       ✓ writes an empty commit list when the run has no run-commits row 1712ms
       ✓ ignores a row from before the open run started 1580ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2093ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2117ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1892ms
       ✓ ignores the row on origin/dev when the run there is closed 2040ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1742ms
         ✓ wins over the row on origin/dev, which is then not needed 2489ms
         ✓ wins over the row in the checkout's own log while the run is open 1776ms
         ✓ still drops a commit id that is not on the branch 1650ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1651ms
         ✓ is ignored when it was parked for another workflow 1725ms
         ✓ is removed once the record is rebuilt 1644ms
         ✓ is removed when the live record already stands for the open run 1678ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 631ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 825ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1080ms
     ✓ a stale record without a lock is replaced 1185ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 801ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2907ms
     ✓ names inherited commits and ship recovery in the refusal 681ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 842ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 808ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 346ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 464ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 384ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 377ms
   ✓ addAllButCopied (3)
     ✓ never commits an entry only the main checkout's copy list names 355ms
   ✓ bkit worktrees remove (20)
     ✓ preserves a marked worktree with uncommitted changes and its marker 381ms
     ✓ tells a caller inside the removed worktree where to cd 390ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 942ms
       ✓ preserves staged-only mode during landed cleanup 1015ms
       ✓ preserves staged-only type during landed cleanup 895ms
       ✓ preserves staged-only deletion during landed cleanup 1033ms
       ✓ removes landed staged content when both index and working contents are on dev 1042ms
       ✓ deletes the proved local and remote branch at their landed tips 1003ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1233ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1624ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2104ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 434ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 447ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 359ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 843ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 45610ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 616ms
     ✓ names each net-new and worsened finding in the log and the JSON 635ms
     ✓ fails on a net score rise with no net count change 577ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 594ms
     ✓ treats a net score at or below 0.001 as float noise 992ms
     ✓ passes when the change only resolves findings 606ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 742ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 657ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 410ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 625ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 849ms
     ✓ exits 4 on a dropped net field instead of silently passing 728ms
     ✓ exits 4 on no summary instead of silently passing 603ms
     ✓ exits 4 on output that is not JSON instead of silently passing 1059ms
     ✓ exits 5 when the base worktree cannot be created 312ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 885ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 978ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1006ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 884ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 900ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1521ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 634ms
     ✓ explicit globs can select ignored prose and nested checkout files 491ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 401ms
     ✓ fails (exit 1) when vale reports alerts 447ms
     ✓ exits 6 on a vale runtime error 496ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 593ms
     ✓ falls back to vale sync when the main worktree has none 484ms
     ✓ fails when vale sync cannot restore the required styles 417ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 374ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 310ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 361ms
     ✓ exits 1 naming the code file, whatever the commit message says 325ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 385ms
     ✓ exits 1 on an all-zero remote head and on a branch that is not feat/{FID} 327ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 737ms
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 406ms
     ✓ exits 1 naming the files outside, whatever the commit message says 406ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 641ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 446ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 350ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 751ms
     ✓ a top-level glob in the setting does not reach into folders 420ms
     ✓ a push that changes no files is not proven a min push 336ms
     ✓ exits 7 when a commit or its base cannot be read 328ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 366ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 347ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 307ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 374ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 401ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 356ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 415ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 410ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 433ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 390ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 386ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 753ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 536ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 588ms
     ✓ --target=main refuses a change to an audit template's project section only 613ms
     ✓ --target=main accepts a plans-only range 412ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 615ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 488ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 361ms
     ✓ without --target, an audit-only range is still a min push 438ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 537ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 482ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 577ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 556ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 579ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 363ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 320ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 366ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 304ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 485ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 366ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 396ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 347ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 712ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 736ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 27634ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 4400ms
     ✓ a foreign commit made mid-run never reaches the remote 3129ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 3272ms
     ✓ push from a level local dev is a plain push 1396ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 3531ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 2164ms
     ✓ two records on dev: each push selects its own FID's commits 3142ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1676ms
     ✓ close commit tree excludes foreign files 2732ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2188ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 23129ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 1105ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 622ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 377ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 339ms
     ✓ completes missing subagent attribution before a real append 415ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 507ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2564ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 478ms
     ✓ resolves a pending ledger intent after its invocation is stale 668ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 355ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 8705ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1288ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1858ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 330ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1562ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (107 tests) 36977ms
   ✓ best effort comment friction (4)
     ✓ distinguishes fallback attempts from known delivery and lost reports 405ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 1952ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 634ms
   ✓ progress inspection (11)
     ✓ edits by verified comment id through each existing transport 994ms
     ✓ seals unavailable or unstable representation evidence 1051ms
     ✓ uses accepted final preflight eligibility without provider atomicity 1038ms
     ✓ rejects marker preserving external edits 726ms
     ✓ preserves generated first line and extracts versioned h6 section markers 442ms
     ✓ returns owned comment identity and stable representation evidence 609ms
     ✓ selects newest created comment across complete pages 451ms
   ✓ github client (8)
     ✓ posts the body as JSON on stdin and returns the comment URL 361ms
     ✓ hands gh BKIT_GH_TOKEN as GH_TOKEN when it is set 449ms
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 864ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 900ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 586ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 878ms
     ✓ fetches the issue and its comments as GitHub returns them 888ms
     ✓ github fetch marks a closed issue terminal and an open one not 1371ms
   ✓ postCommentOnce (11)
     ✓ reuses original section time without changing duplicate identity 802ms
     ✓ caches exact engine source with available progress identity 489ms
     ✓ keeps original body identity separate from time and changed output 1073ms
     ✓ reuses matching invocation state without adopting foreign ownership 916ms
     ✓ invalidates missing corrupt and unsupported progress cache 1339ms
     ✓ contains cache read and write failures as standalone degradation 724ms
     ✓ uses legacy receipts and contains receipt failures 671ms
     ✓ records an engine-action row and skips the same key + body on a re-run 833ms
     ✓ a recent identical comment counts as done (the final close comment) 428ms
     ✓ a failed post reports done false with the reason and never leaks a token 737ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 1095ms
   ✓ board move (Projects v2) (3)
     ✓ looks up issue, board and Status option, adds the item, sets the option 559ms
     ✓ a board the token cannot see is scope 686ms
     ✓ an HTTP 403 from gh is scope 907ms
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 778ms
     ✓ github: no block, no blockers and no further reads 953ms
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ github: a recent comment carrying the same marker hash is done 919ms
     ✓ a different marker hash posts 845ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 831ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 45401ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 455ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 778ms
     ✓ always writes the marker, even with no plan 483ms
     ✓ writes the linear marker shape, taking the tracker from package.json 467ms
     ✓ writes the jira marker shape, taking the tracker from package.json 425ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 419ms
     ✓ refuses a PR from dev, main, or the base itself 310ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 476ms
     ✓ retries a failed create once, and exits 5 when it fails twice 600ms
     ✓ exits 5 when the open-PR probe errors 409ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 504ms
     ✓ prs open still opens against any other base 454ms
     ✓ exits 6 when the created PR's base is not --base 437ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1396ms
     ✓ refuses merged entry when current feature evidence cannot be read 995ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 639ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 706ms
     ✓ exits 1 with found=false when there is none 656ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 745ms
     ✓ --number reads one PR, mergeable included 833ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 1156ms
     ✓ exits 4 when gh errors and 80 when it needs auth 1104ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 439ms
     ✓ classifies a refused merge with a new dev conflict as integration 867ms
     ✓ returns an explicit terminal reason for other merge refusals 647ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 667ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 1090ms
     ✓ drops the force-build marker from the title subject 746ms
     ✓ takes an explicit --subject 663ms
     ✓ runs no merge when the PR is already MERGED 914ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 906ms
     ✓ prs merge refuses a PR whose base is main 365ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 964ms
     ✓ prs merge refuses when the PR base is unknown 968ms
     ✓ prs merge reads the base from the one pr view it already makes 468ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 951ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 572ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 924ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 499ms
     ✓ never reads dev's required checks without --only-if-required 673ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 962ms
     ✓ updates when a dev ruleset requires status checks 552ms
     ✓ updates when dev's branch protection requires status checks 730ms
     ✓ ignores dev rulesets that require no checks 979ms
     ✓ updates when the repo cannot be resolved 397ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 773ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 872ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 721ms
     ✓ is not green when a check failed, naming it (exit 1) 745ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 1205ms
     ✓ is not green on an empty rollup (total 0) 747ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 494ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 1056ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 549ms
     ✓ is a no-op when the title already says so 486ms
     ✓ strips the marker, with or without its bkit prefix 1001ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 596ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 16950ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ linear with no key configured: a bare key names no issue, with a hint naming bkit.tracker.linear.team 321ms
     ✓ jira with no key configured: a bare key names no issue, with a hint naming bkit.tracker.jira.project 325ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 977ms
   ✓ bkit fids resolve (12)
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 324ms
   ✓ bkit fids design --description-file --prompt-file (5)
     ✓ a plan issue's Workstreams line lists the workstreams the plan covers 365ms
     ✓ none: no link and no own design doc (exit 1, nulls); a named audit path must exist 336ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (18 tests) 14681ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 905ms
     ✓ a failing file absent at the base commit is the branch's 521ms
     ✓ an undeclared bkit:test:file reads unknown 444ms
     ✓ a failed base install reads unknown and removes the worktree 528ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 728ms
     ✓ copies the worktreeCopy entries into the base checkout 828ms
     ✓ a base file run that writes no report reads unknown 755ms
     ✓ a passing CI run at the exact base sha settles none without a local run 409ms
     ✓ a CI run that cannot settle the base falls back to the local run 4201ms
     ✓ a pull_request-event CI run at the base sha does not settle none 798ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 664ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 754ms
     ✓ the base test run does not inherit the hooks-off git config 637ms
     ✓ adopt follows the run's runtimeWorktrees 1472ms
     ✓ worktreeInstall off reads unknown 318ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 26396ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 379ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 310ms
     ✓ snapshotting leaves the index and working tree as they were 504ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 455ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 444ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 427ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 1191ms
     ✓ counts files committed since --base 1254ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1184ms
     ✓ runs nothing and exits 0 when no file changed 483ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 492ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 1368ms
     ✓ runs the --fallback gate even when no file changed, as it did before 1376ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 471ms
     ✓ exits 4 when the gate could not run 992ms
     ✓ changed-since exits 81 with the holder read from the status file 969ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 876ms
     ✓ exits 1 when the gate exits 75 and writes no status file 835ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 880ms
     ✓ lists the same file when it is left uncommitted 820ms
     ✓ leaves out a file only the previous step's own commit touched 1344ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 1338ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1725ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 1178ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1182ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1387ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 13665ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 931ms
     ✓ requires a provider only for installed OpenCode agents: true 941ms
     ✓ exits 0 on a minimal consumer (no crash) 822ms
     ✓ prints [bkit-doctor] log prefix 837ms
     ✓ prints Payload roots line (WS5-T1) 813ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 766ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 827ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 1011ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 670ms
     ✓ writes zero files (purely read-only — write-set assertion) 498ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 505ms
     ✓ reports opencode as absent when .opencode/ does not exist 553ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 814ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 565ms
     ✓ keeps singular provider: format when only one provider installed 544ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 824ms
     ✓ marks the active provider with (active) label in doctor output 831ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 13705ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 516ms
     ✓ keeps each context's own section banner and drops every other context's 1208ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 341ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 458ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 327ms
     ✓ --base narrows the range to the commits after a group's start sha 367ms
     ✓ diff from a group start covers only the group's commits 416ms
     ✓ an empty range writes a one-line note and zero numbers 338ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 532ms
     ✓ --reset-log empties the step's clamp log before the record lands 709ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 344ms
     ✓ whole: nothing omitted and no copy kept 324ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 375ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 314ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 656ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 709ms
     ✓ context diff without --base leaves out an unpushed local dev commit 500ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (44 tests) 11057ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 1568ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 1546ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 1479ms
     ✓ never touches the main checkout and never pushes its local dev commits 1560ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 491ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1683ms
     ✓ a refused dev push is logged, never fails the close 1892ms
     ✓ an unreachable remote is logged, never fails the close 570ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (145 tests) 11395ms
   ✓ bkit decisions counts (38)
     ✓ counts prints gateRerun false when an item stands beside the loop question 378ms
     ✓ Try again is offered for every base verdict 595ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 5463ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 355ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1361ms
     ✓ runGit names ENOBUFS when output passes the limit 1051ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1018ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 342ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 9641ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 353ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 419ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 723ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 8541ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 1017ms
     ✓ workflow progress command wiring progress specialized completion producers 3685ms
     ✓ workflow progress command wiring progress gate only completions 539ms
     ✓ progress excludes noncompletions 2063ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (54 tests) 5166ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 312ms
     ✓ counts deleted lines into changed 318ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 743ms
     ✓ is null when first is not an ancestor of last, or either is missing 318ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2944ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (44 tests) 4825ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 586ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1049ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 378ms
     ✓ challenge gate without --base sizes only the branch's own lines 495ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 6303ms
   ✓ compliance grader — git-diff boundary (no-mirror-edit) (5)
     ✓ flags a .claude/agents/ mirror edit in a real git diff 369ms
     ✓ does NOT flag a .bkit/core/workflows/ edit (canonical source, not a mirror) 367ms
     ✓ flags a .cursor/commands/ mirror edit 340ms
     ✓ returns empty violations when diff has no mirror files (ground truth: empty diff paths) 524ms
     ✓ realGitAdapter diffPaths returns POSIX paths starting with the dir prefix 314ms
   ✓ compliance grader — skip-ci-not-head boundary (2)
     ✓ flags ship phase when HEAD carries [skip ci] (ground truth: real git log) 316ms
     ✓ does NOT flag non-ship phases even with [skip ci] HEAD 350ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 513ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 1173ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 1029ms
     ✓ without --phase grades, writes no rows and says so 1004ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 5379ms
   ✓ publication ownership lock (4)
     ✓ reclaims only a proven dead matching process identity 369ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ with no status log, a lock of any age is reclaimed as orphaned 337ms
   ✓ bkit locks release (6)
     ✓ locks release removes the FID shared-checkout record 345ms
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 473ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 5405ms
   ✓ bkit disk prune — lock (9)
     ✓ replaces a lock whose process is gone, or that is an hour old, and releases it 361ms
   ✓ bkit disk prune — notes (5)
     ✓ a sweep reports its notes and keeps them for that checkout until the next sweep 329ms
     ✓ a worktree of the checkout sees the main checkout's notes 304ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (54 tests) 5033ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 480ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 382ms
     ✓ currency emits no hunk outside the matched set 386ms
     ✓ currency exits 0 with no hunks when no task matches 337ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 748ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (151 tests) 34417ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 417ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 340ms
     ✓ brand-new untracked ledger is staged and committed 348ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 315ms
     ✓ path containing a space is staged and committed 310ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 348ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 366ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 363ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 834ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 467ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 419ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 425ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 463ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 388ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 613ms
     ✓ commits a deleted literal file and a filename beginning with two dots 566ms
     ✓ commits a new dangling symlink as one file 402ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 479ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 355ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 587ms
     ✓ --path records its commit on the run's record, like every other commit mode 805ms
     ✓ a recorded ledger commits only the rows the run appended 710ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 966ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 721ms
     ✓ commitBookkeeping refuses when a recorded path changed 401ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 460ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 545ms
     ✓ under --mode=commit counts the squashed paths as something to commit 538ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 399ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 397ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 330ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 378ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 507ms
     ✓ a source file in the range: exit 7, path listed 358ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 402ms
     ✓ another FID's plan file in the range: exit 7 305ms
     ✓ from not an ancestor of to: exit 7 318ms
   ✓ bkit ledgers triage (11)
     ✓ triage refuses a plan whose task blocks do not parse 342ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 634ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 519ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 652ms
     ✓ lands a standalone corrected candidate and reports the spend 359ms
     ✓ the correction-events file has mode 0600 430ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 355ms
     ✓ issues the same operation for rows whose keys are reordered 341ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 480ms
   ✓ parked run commits (3)
     ✓ is invisible to the record listing and removes by fid 386ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 423ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3492ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1238ms
     ✓ validates adapted legacy and fallback context through the same receipt path 510ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 4634ms
   ✓ bkit status route --prompt-file (debug Step 1) (12)
     ✓ finds status.jsonl from --fid and --month 314ms
   ✓ bkit status invocation (7)
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 349ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 504ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 3475ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 701ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 338ms
     ✓ judges codeChanged between the compared same-scope rounds 468ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 3060ms
   ✓ source derivation (8)
     ✓ derives the expected step universe for every workflow 544ms
   ✓ check — hole classes (27)
     ✓ never requires the workflows start call, which a fresh run cannot journal 447ms
 ✓ .bkit/core/engine/commands/comply.test.ts (44 tests) 3014ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ appends one compliance row per rule and returns the violations 340ms
     ✓ stamps HEAD as run.parentSha and close-gate as by.step by default 407ms
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 630ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 577ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 355ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 1334ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 2286ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 1086ms
   ✓ tipsBase (4)
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 347ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 10960ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 637ms
     ✓ commits only a literal filename containing pathspec characters 2183ms
     ✓ all-months bookkeeping requires an explicit caller allowance 640ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2399ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 488ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4610ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1102ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 489ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 882ms
   ✓ template bkit-ci.yml, filled in (3)
     ✓ passes actionlint 340ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (356 tests) 1029ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (55 tests) 454ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 302ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (21 tests) 171ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-Cqaaum/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 207ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 449ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 353ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 157ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 127ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 218ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 115ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 167ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 162ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 63ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 113ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 80ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 68ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 33ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 93ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 45ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 9ms

 Test Files  68 passed (68)
   Affected  68 of 254 test files (related to 3 files)
      Tests  4821 passed (4821)
   Start at  23:31:12
   Duration  541.20s (tests 99%, import 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1057-ledger-commit-leftovers/build-holistic-gate-4.log.reports/vitest-61688.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers

 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 76ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 6830ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 394ms
     ✓ commits only a literal filename containing pathspec characters 1469ms
     ✓ all-months bookkeeping requires an explicit caller allowance 362ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1479ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 2845ms

 Test Files  2 passed (2)
      Tests  14 passed (14)
   Start at  23:40:15
   Duration  7.19s (tests 96%, import 1%, transform 1%, setup 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1057-ledger-commit-leftovers/build-holistic-gate-4.log.reports/vitest-12586.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.ts
Found 0 warnings and 0 errors.
Finished in 343ms on 2 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts .bkit/core/engine/commands/workflow/ledgers.ts dist/commands/workflow/ledgers.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1057-ledger-commit-leftovers
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
