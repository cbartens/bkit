
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts dist/checks/tips/catalogue.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts dist/checks/tips/catalogue.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (87 tests) 312307ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 422ms
     ✓ install --claude does not write Serena or graphify examples 746ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1283ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 988ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 795ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 736ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2435ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2574ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2685ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3907ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3489ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4241ms
     ✓ malformed .mcp.json fails install instead of being overwritten 844ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4434ms
     ✓ an adopted copy of every template survives upgrade and check 6667ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 10188ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 9208ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 3231ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 14272ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 7391ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 4224ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 4493ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 7767ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 4779ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 4539ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 13905ms
     ✓ branded script migration is idempotent and dry-run writes nothing 15768ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 5319ms
     ✓ a dry-run hook and CI token migration writes nothing 2877ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5745ms
     ✓ a second check-name migration writes nothing 5203ms
     ✓ a dry-run check-name migration writes and moves nothing 2242ms
     ✓ a second Vale migration and a dry run write nothing 5660ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 3389ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3269ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2948ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2707ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2302ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2473ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2390ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 3211ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 5125ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 4634ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 5059ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 4744ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 3822ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 3405ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 746ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 991ms
     ✓ passes -w when the consumer is a pnpm workspace root 820ms
     ✓ starts the package runner for the install and the re-exec 1541ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 723ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 5783ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 5276ms
     ✓ migrates legacy ownership without changing project text or core ownership 6894ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 5903ms
     ✓ previews project document migration without mutating the checkout 3415ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 5020ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 3366ms
     ✓ upgrade names the missing root lint-staged config with the copy command 3026ms
     ✓ install names the missing root lint-staged config under its own log prefix 2980ms
     ✓ check names the missing root lint-staged config under its own log prefix 2539ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2450ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 3418ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2944ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 3253ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 4154ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 8613ms
     ✓ upgrade names each retired entry it removed 3655ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2701ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 7331ms
     ✓ upgrade over a contained settings file changes only the retired line 4542ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 2842ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (1)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 4797ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 358834ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1332ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 15174ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1109ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 922ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 879ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1129ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1723ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2422ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1190ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 965ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 569ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 927ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1019ms
     ✓ design installs dependencies like build and debug 936ms
     ✓ plan installs dependencies like build and debug 970ms
     ✓ design stops on a failed install (5) 975ms
     ✓ plan stops on a failed install (5) 1523ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1725ms
     ✓ tracks origin/feat/{fid} when only the remote has it 2227ms
     ✓ fails without minting when origin cannot be reached 698ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1511ms
     ✓ reports a package manager that could not run (127) apart from a failed install 2538ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 4192ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 8917ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 10396ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 7005ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 6345ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 4941ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 4453ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3049ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 3590ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 3040ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2781ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2381ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3549ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 6311ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 10485ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 9092ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 5263ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2907ms
     ✓ build: a leftover in a path with a space is set aside 4020ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2492ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2808ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2501ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3585ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2779ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 3419ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2286ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2258ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2186ms
     ✓ build: restoring a file over a fully saved directory succeeds 1646ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1660ms
     ✓ build: saves an ignored submodule commit alone 3473ms
     ✓ build: saves an ignored submodule commit beside a source edit 3148ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3941ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 5625ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 6100ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 3090ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2757ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2833ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2161ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2615ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 3668ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 3434ms
     ✓ build: honors a stable excludes file with different case in the config 3858ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2490ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2518ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 3352ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2740ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 3022ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2575ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 5531ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 3285ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2908ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2362ms
     ✓ build: a submodule with a changed commit survives resume 5101ms
     ✓ build: a submodule with an inner edit survives resume 3984ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 3309ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3673ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 3136ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3379ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 4888ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 726ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 5174ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 3036ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 3334ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 3349ms
     ✓ commits leftovers when a copy entry points outside the checkout 4087ms
     ✓ never commits the entries setup copies in from the main checkout 3280ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 4269ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1731ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1620ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1378ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 2042ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1517ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1804ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 3219ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 3054ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 5265ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1388ms
     ✓ leaves a clean worktree's history alone 3097ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3749ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3455ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 3161ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2760ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2786ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2868ms
     ✓ does not mark a resumed worktree it did not create 1391ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 692ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 527ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 424ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 339ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 351ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 744ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1184ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1836ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1231ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 391386ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 331ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 385ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 404ms
     ✓ a refused --continue carries git's own reason 1366ms
     ✓ --file records nothing for a refused rebase 510ms
     ✓ refuses a code conflict and aborts the rebase on the spot 426ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 964ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 437ms
     ✓ produces byte-identical output to merge=union 963ms
     ✓ restores a trailing newline so the next append starts on its own line 573ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 515ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 807ms
     ✓ refuses a union that leaves a line which is not JSON 557ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 733ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1140ms
     ✓ refuses a lockfile whose regenerate command fails 718ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 984ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 863ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 714ms
     ✓ refuses and aborts when both sides changed the hand-written region 459ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 599ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 615ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 767ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 420ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 493ms
     ✓ refuses and aborts when a side deleted the install record 368ms
     ✓ refuses a conflicted doc the repo's script does not list 408ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 356ms
     ✓ removes a stale sentinel when the rebase succeeds 502ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 606ms
     ✓ resolves a conflict in each of two replayed commits across rounds 545ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 484ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 927ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 757ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 731ms
     ✓ refuses another feature's plan log and names the rule in the reason 409ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 587ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 624ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 682ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 463ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 750ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 763ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 767ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 548ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 712ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 775ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 886ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1016ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 896ms
       ✓ skips (12) with no anchor 831ms
       ✓ skips (12) when the base is unreachable in this clone 1076ms
       ✓ skips (12) when nothing landed since the base 934ms
       ✓ runs (0) with the landed path count once dev moved 2361ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 1023ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 2575ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 1276ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1411ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1909ms
     ✓ runs exactly one git push 2416ms
     ✓ --set-upstream records the upstream 1536ms
     ✓ refuses with no branch checked out 1188ms
     ✓ --mode=dev refuses a feature checkout 1002ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 3004ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 4313ms
     ✓ --require-ci pushes as-is when dev has not moved 2228ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 4198ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 5403ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 1198ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1811ms
     ✓ --mode=abort pushes when the branch has no open PR 1611ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 2123ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 1147ms
     ✓ --open-pr carries the MCP answer and skips gh 1064ms
     ✓ --mode=abort on dev pushes plainly without probing 1052ms
     ✓ rejects an unknown mode 1283ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2611ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1359ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1552ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3303ms
     ✓ skip-ci HEAD on the replay is refused 1918ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3545ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3750ms
     ✓ a level local dev is a plain push, recording nothing extra 1270ms
     ✓ a record with no commits pushes nothing 1095ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 646ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1424ms
     ✓ a rewritten branch is refused, never forced 820ms
     ✓ refuses dev and main with exit 21 and pushes nothing 658ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 2740ms
     ✓ refuses a detached HEAD (exit 5) 1246ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 2478ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 3765ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 4820ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 5172ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 1980ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 2783ms
     ✓ an up-to-date branch is a no-op 2027ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2307ms
     ✓ a fetch that fails exits 10 821ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1413ms
     ✓ scan-diff still reports a new skip when its test … 839ms
     ✓ scan-diff reports a skip moved onto a different t… 587ms
     ✓ scan-diff does not cancel a skip moved between am… 612ms
     ✓ scan-diff does not spend an unchanged duplicate t… 666ms
     ✓ scan-diff recognizes a renamed test file 774ms
     ✓ scan-diff recognizes a suite moved into a differe… 1244ms
     ✓ scan-diff does not let unrelated additions hide a… 948ms
     ✓ scan-diff attributes deletion to its old test ins… 899ms
     ✓ scan-diff consumes each moved assertion once and … 689ms
     ✓ scan-diff does not match identical assertions fro… 714ms
     ✓ scan-diff does not match the same leaf test name … 628ms
     ✓ scan-diff does not match a same-named test with d… 578ms
     ✓ scan-diff does not match a same-named test with c… 825ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 960ms
     ✓ --paths with no match exits 1 706ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 412ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 686ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 711ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 551ms
     ✓ --marker reads a diff over 1 MiB 1042ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1186ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 819ms
     ✓ scan-diff finds an added skip 806ms
     ✓ scan-diff ignores a skip predating the base 547ms
     ✓ scan-diff reports a disabled test with its line 660ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 730ms
     ✓ scan-diff ignores a removed comment in a test file 805ms
     ✓ scan-diff ignores an assertion moved within the file 798ms
     ✓ scan-diff still reports a removed assertion 712ms
     ✓ scan-diff reports an assertion re-added only outside the test file 783ms
     ✓ scan-diff finds an added pytest mark skip 1052ms
     ✓ scan-diff finds an added unittest skip 548ms
     ✓ scan-diff finds an added bare skip call 441ms
     ✓ scan-diff ignores a quoted skip in a documentation file 446ms
     ✓ scan-diff ignores a marker literal in a non-test source file 512ms
     ✓ scan-diff ignores an assertion whose expectation changed 825ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 958ms
     ✓ scan-diff reports a deleted test file 546ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 410ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1610ms
     ✓ a title that already carries the marker is left alone 862ms
     ✓ with no open PR: pushes the marker commit and edits no title 827ms
     ✓ a re-run is deduped: no second marker commit 1210ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1189ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 573ms
     ✓ --title-set skips gh entirely 920ms
     ✓ refuses dev and main (exit 21) 437ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1560ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2671ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1491ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4085ms
     ✓ continues only the explicitly recorded target through the public merge command 4744ms
     ✓ fetches the unseen feature head before classifying the base 3183ms
     ✓ fast forwards the feature before either base path is chosen 6503ms
     ✓ merges divergent feature tips without rebasing either side 3018ms
     ✓ continues the feature merge before starting a dev merge 3956ms
     ✓ publishes local code with a CI running head before bookkeeping 4757ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7868ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4495ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3156ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 817ms
     ✓ Path B once dev moved; --head checks a given commit 1209ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1120ms
     ✓ --merge-docs merges dev when docs/ is behind 1749ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1377ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2070ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2017ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2202ms
     ✓ --merge-docs skips an empty bkit:generate script 2225ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1721ms
     ✓ --merge-docs never merges on dev itself 1422ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1892ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1642ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1644ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1425ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 1136ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2164ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1854ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2234ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1992ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1862ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2687ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2022ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2121ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1314ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1012ms
     ✓ exits 10 when the fetch fails 576ms
     ✓ refuses --merge-docs with --head, and an unknown --head 857ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1668ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2577ms
     ✓ a failed install stops ship (16) 1749ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 2784ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 2364ms
     ✓ exits 10 when the fetch fails 1131ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 736ms
     ✓ preserves unlanded file type changes in the shared landed comparison 734ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1886ms
     ✓ names only the file whose branch version never reached dev 1983ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1468ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1902ms
     ✓ a path under a directory named : that dev never touched is not reported landed 1083ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 906ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 1247ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3972ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 4652ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 3402ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3630ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 9149ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 10956ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1524ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1428ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1387ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 3113ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2774ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1610ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6739ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2050ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1939ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2354ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1412ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3207ms
     ✓ land removes the worktree when only the copied .env is untracked 2894ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2299ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2455ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3970ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2445ms
     ✓ landPr refuses a main-based PR without retrying 875ms
     ✓ landPr refuses when the PR base is unknown 1059ms
     ✓ PR not open (closed): stops (17) at once, no retry 1395ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1453ms
     ✓ --attempt names the merge round in a fix commit 1028ms
     ✓ commits a rewritten and a deleted tracked file 930ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 820ms
     ✓ reports undeclared and runs nothing with no scripts 531ms
     ✓ reports undeclared and runs nothing with an empty script 581ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 688ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 811ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 608ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 854ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 752ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 828ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 742ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 349ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (250 tests) 392631ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 430ms
     ✓ start records the chat that runs the workflow (4)
       ✓ writes none outside Claude Code 749ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 398ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 323ms
   ✓ bkit workflows fail (47)
     ✓ aborts a rebase only when one is in progress 592ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 495ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 568ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 338ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 315ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 355ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 743ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 686ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 318ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 330ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 420ms
       ✓ counts subagents of an earlier chat the run's session rows name 463ms
       ✓ records no context block, and still closes, outside a Claude Code session 586ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 564ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 471ms
     ✓ records ending held and publish false on the workflow-done row 497ms
     ✓ defaults the close row to ending done 503ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 531ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 541ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 524ms
     ✓ always writes the telemetry, whatever the runtime 515ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 422ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 548ms
     ✓ an unwritable stats path is logged and never fails the close 639ms
     ✓ appends the completeness row before the workflow-done row 600ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 596ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 585ms
     ✓ writes one completeness row per close 1010ms
     ✓ leaves out the previous run's rows that share a second with this run's start 546ms
     ✓ still closes when the completeness check throws 574ms
     ✓ still closes when the completeness row write throws 583ms
     ✓ ship: run.pr, size of the squash commit, and coverage 931ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1961ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1248ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1594ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1639ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 2337ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1863ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1353ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1193ms
     ✓ --record-step writes the close step's row before workflow-done 1017ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 967ms
     ✓ --number without --outbox is a usage error 1525ms
     ✓ --flush is ship only 573ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 1736ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1712ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 2065ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1939ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 1318ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 741ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 766ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 5955ms
     ✓ --flush with nothing to record commits and pushes nothing 3028ms
     ✓ --flush carries the named worktree's logs into the dev commit 4482ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 5308ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 4794ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3735ms
     ✓ closePr titles the PR by the record it carries 3393ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 18495ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 12372ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 13450ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4573ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3447ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3756ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3083ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2438ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5249ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14926ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2812ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2426ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3446ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3306ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 5131ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 5709ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 4911ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3988ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2865ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3888ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 4142ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 6813ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 5367ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 5755ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3737ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 4854ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 5851ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3549ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3763ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1035ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 799ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1032ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 759ms
       ✓ --ref, no push → route stop, no message 435ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1603ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2308ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3305ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2496ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2634ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2779ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 3509ms
     ✓ --push on dev never carries a row whose references name another feature 4020ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 3511ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4962ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2415ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1273ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 4064ms
     ✓ preserves unlanded file deletions and ledger additions on close 7371ms
     ✓ preserves dirty work and uncertain branch evidence during close 6033ms
     ✓ preserves a local feature ref changed after its cleanup proof 7649ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 4320ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 4092ms
     ✓ a close that landed releases the lock 3507ms
     ✓ removes the worktree before it releases the lock 3738ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 4020ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14767ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4984ms
       ✓ closePr refuses when the PR base is unknown 2952ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2168ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 662ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 372ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 958ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 416ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 412ms
     ✓ a second run's record does not let this FID's close commit 535ms
     ✓ record is present after workflows close and before the push 936ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2025ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2084ms
       ✓ a run closed by workflow-failed keeps no parked copy 1907ms
       ✓ a run closed by workflow-done keeps no parked copy 2215ms
       ✓ a FAILED run gets no row 2731ms
       ✓ a DONE run gets no row 2126ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1808ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 385ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 474ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 722ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 539ms
     ✓ puts each --line after the summary, in flag order 559ms
     ✓ --summary prints the file and keeps a copy in --outbox 498ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 460ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (69 tests) 107372ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 608ms
   ✓ Scenario 3 — bkit check: Phase 3 detectors run for parity with install (4)
     ✓ runPostInstallCheck includes Phase 3 detector findings (gh-mcp-token-unset-shell when BKIT_GH_TOKEN unset) 354ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 2609ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 2791ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 4137ms
   ✓ Scenario 6 — Phase 3 blocker exit-1 + recovery line (P2.T9) (2)
     ✓ runPostInstallCheck surfaces a blocker-severity finding for a stale managed-version marker 425ms
     ✓ Phase 3 blocker findings are distinguished from advisories (severity=blocker) 445ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 2577ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 1802ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 1738ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 1941ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 1721ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 1494ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 1351ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 598ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 1304ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 1237ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 1141ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 860ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 485ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 496ms
     ✓ explicit `bkit help` prints the same usage and exits 0 397ms
     ✓ `bkit check --claude` (stray module flag) errors 410ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 494ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 952ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 881ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 403ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 957ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 1671ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 2854ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 3093ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 3240ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 3181ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 2481ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 3229ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 2305ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 3411ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 3275ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 1254ms
     ✓ a --codex install tells the reader how to act on the private-key status 1379ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 1630ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 3815ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 3675ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 3295ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 3286ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 2122ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 1997ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 3289ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 2892ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 2304ms
     ✓ preserves the contents of a legacy managed document when reinstalling 2663ms
     ✓ registers an adopted starter without duplicating project rows 5296ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 4349ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 94230ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1340ms
   ✓ preserves the requested event for selected-workflow verification 945ms
   ✓ requires selected other-workflow success at the exact pushed head 2173ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1722ms
     ✓ saves the failed job count without the capstone job 605ms
     ✓ a CI selection keeps the failed job names, capstone left out 1133ms
     ✓ counts the capstone job when it is the only failed job 589ms
     ✓ saves no failed job count when no job failed 539ms
     ✓ filters branch and PR discovery by configured workflow and exact head 814ms
     ✓ freezes explicit workflow run attempt and all failed job pages 566ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1460ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1782ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 494ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 491ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 537ms
     ✓ rejects a workflow result count smaller than its returned records 466ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1150ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1836ms
     ✓ checks the named repository base and fails closed on missing evidence 968ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 1104ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 854ms
     ✓ rejects MCP capstone jobs belonging to another run 1022ms
     ✓ --fetch refreshes origin/<branch> before gating 510ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 428ms
       ✓ a source change past the validated head refuses (17) and names the path 425ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 416ms
       ✓ a validated sha that is not an ancestor refuses (17) 316ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 495ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 492ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1126ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 360ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 872ms
     ✓ a failed re-trigger push names the cause in the log 1032ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1277ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1508ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 801ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 354ms
     ✓ gh-error: every poll errored 331ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 714ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 763ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 413ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 749ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 826ms
     ✓ CLI: verdict JSON, body scan, exit codes 636ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 510ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 374ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 408ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 386ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 344ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 326ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1093ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1244ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1793ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 2013ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 632ms
     ✓ re-trigger on dev only uses the record of its own FID 1072ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 1327ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 874ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 464ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 493ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1263ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 1347ms
       ✓ without --repo no call gains a --repo flag 747ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 3434ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 451ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 715ms
     ✓ refuses an unknown --reason 404ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 367ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 569ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 309ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 622ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 766ms
     ✓ debug: a failure test run is a failed run 768ms
     ✓ debug: a timed_out test run is a failed run 735ms
     ✓ debug: a startup_failure test run is a failed run 677ms
     ✓ debug: a test run still in progress or cancelled is not returned 721ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 805ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 696ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1495ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 416ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 858ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 957ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 976ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 716ms
     ✓ --file and --step go together 531ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3504ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 596ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 617ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 653ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 866ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 732ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 702ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 709ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 738ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 994ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 85009ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 14368ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2933ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 3239ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 2280ms
     ✓ node — with no report path the test file is left as it was 17737ms
     ✓ bats — with no report path the test file is left as it was 2489ms
     ✓ node — with no report path the test file is left as it was 1963ms
     ✓ vitest — with no report path the test file is left as it was 1521ms
     ✓ a run naming files of two kinds is refused as a usage error 1084ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1376ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1275ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 715ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 691ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1211ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 926ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31189ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 113118ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2119ms
     ✓ requires nonempty unfenced reviewer sections 404ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 342ms
     ✓ requires local evidence for the Build producer named by its clamp log 610ms
     ✓ finishes validated CI evidence rounds without local clamp records 356ms
     ✓ finishes a CI round only with its own failed job count 362ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 344ms
     ✓ reports a failed commit with exit 8 without writing the row 651ms
     ✓ a failed commit leaves no row staged in the index 404ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 497ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 486ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 667ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 377ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1066ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 380ms
   ✓ bkit steps finish (30)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 1043ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 336ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 421ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 603ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 745ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 517ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 792ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 759ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 403ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 305ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 888ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 1203ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 537ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 436ms
       ✓ gate --issue="" under none keeps today's check 349ms
     ✓ --attempt-of checks the row carries the derived counter 701ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 983ms
     ✓ writeStepRow refuses when a recorded path changed 1329ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 811ms
     ✓ writeStepRow appends its commit sha to the record 1007ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 813ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 412ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 413ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 448ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 870ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 583ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 389ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 691ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 309ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 357ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 408ms
     ✓ the tests step's finish passes its own group's and taken-over tests 553ms
     ✓ lets a code step through when its log's BLOCKED line names the changed planned test, and records the change on its row 417ms
     ✓ lets a code step through when its BLOCKED line names the changed test by the last segment of its name 424ms
     ✓ lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test 451ms
     ✓ records only the changed test when a BLOCKED line also names an unchanged one 458ms
     ✓ refuses only the changed planned tests no BLOCKED line of the log names 455ms
     ✓ the refusal names the BLOCKED line the engine reads 581ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 1124ms
     ✓ refuses a later code step that changes a BLOCKED change again 1039ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 893ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 880ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 401ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 744ms
     ✓ the refusal of a re-change says the logged reason is already recorded 800ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 407ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 480ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 443ms
     ✓ the same contradicted finish run again adds no second task or row 438ms
     ✓ exit 11 names no contradiction and adds no task while the owning task is open 388ms
     ✓ a mixed refusal names both tests and words the problem for each kind 464ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 534ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 433ms
     ✓ records the baseline blob on a BLOCKED-named change that only adds lines 688ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 722ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 489ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 686ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 695ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 455ms
     ✓ refuses a --field changedTests on a step finish 305ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 386ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 664ms
     ✓ does not count an artifact the run found committed when it started 770ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 485ms
     ✓ commits a package.json change outside bkit.workflows 692ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1076ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 9118ms
     ✓ the gaps-remediate and holistic steps build the output too 2419ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 1526ms
     ✓ an empty bkit:generate script counts as undeclared 1669ms
     ✓ a step that is not a code step never runs bkit:generate 1055ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1384ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1877ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 2105ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 2390ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 2162ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1595ms
     ✓ --commit=none does not run bkit:generate 329ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 892ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1829ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1574ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1356ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1756ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2335ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 717ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 712ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 531ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1018ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1133ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 962ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 895ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1595ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (148 tests) 47487ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 985ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 975ms
     ✓ brand-new untracked ledger is staged and committed 982ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 1142ms
     ✓ path containing a space is staged and committed 1183ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 738ms
     ✓ staging failure: exit 4 and no commit is created, no false success 524ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 616ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 337ms
     ✓ a --month that is not six digits is refused and commits nothing 309ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 569ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 484ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 379ms
     ✓ --mode=stage stages the sweep but creates no commit 552ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 1593ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 715ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 564ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 395ms
     ✓ --root defaults to the working directory 348ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 558ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 525ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 554ms
   ✓ bkit ledgers commit --path (5)
     ✓ commits the named path alone, leaving every other change in the tree 417ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 338ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 349ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 581ms
     ✓ --path records its commit on the run's record, like every other commit mode 556ms
     ✓ a recorded ledger commits only the rows the run appended 798ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1074ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 1507ms
     ✓ commitBookkeeping refuses when a recorded path changed 807ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 909ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 1078ms
     ✓ under --mode=commit counts the squashed paths as something to commit 971ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 616ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 339ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 595ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 481ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ carries untracked ledgers too 349ms
     ✓ keeps rows on separate lines when the destination has no final newline 321ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 560ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 1376ms
     ✓ a source file in the range: exit 7, path listed 810ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 379ms
     ✓ only-bookkeeping refuses --month=* from the command line 370ms
     ✓ another FID's plan file in the range: exit 7 435ms
     ✓ from not an ancestor of to: exit 7 366ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 797ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 548ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 609ms
     ✓ lands a standalone corrected candidate and reports the spend 397ms
     ✓ the correction-events file has mode 0600 356ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 323ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 618ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 408ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 399ms
     ✓ is invisible to the record listing and removes by fid 391ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 348ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (251 tests) 106775ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 2172ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 839ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 869ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 708ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 493ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 631ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 623ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 759ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 369ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 495ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 565ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 470ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 356ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 383ms
     ✓ PASS is 0 failures with or without reports 753ms
     ✓ clears a previous attempt's reports before the gate runs 602ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 764ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 804ms
     ✓ a log under the outbox is named main-checkout relative in the record 707ms
     ✓ a log small enough is copied whole: not clamped, raw null 725ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 738ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1106ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 1169ms
     ✓ numbers runs within the workflow's active run and per step 1458ms
     ✓ tests run --file records the tested snapshot on its test-run row 797ms
     ✓ a FAIL test-run row records each failing case as file and name 670ms
     ✓ a PASS test-run row records no failed tests 1117ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 576ms
     ✓ without --file no row is written and the output carries row null 454ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 917ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 799ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 410ms
     ✓ the nothing-to-run row records the tested snapshot 492ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 386ms
     ✓ an empty selection whose raw log cannot be written records no PASS 352ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1362ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1246ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1426ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1204ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1015ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 352ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1213ms
     ✓ changed-since refuses a sha that names no commit 544ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1072ms
     ✓ a deleted file that no file mentions passes and the log says so 663ms
     ✓ a failed importer search runs the whole check 1268ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1347ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 394ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1298ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1016ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1023ms
     ✓ a failing required push gate leaves the failed marker 1199ms
     ✓ uncommitted code blocks the receipt until it is committed 1170ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1771ms
     ✓ only the required push gate records a receipt 1161ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1631ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a name only matches whole trailing segments 331ms
   ✓ bkit tests plan-check (40)
     ✓ plan-check refuses a matrix header with an extra leading # column 313ms
     ✓ plan-check refuses a matrix header with Task not last 336ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 340ms
     ✓ plan-check follows bkit.workflows.tasks 516ms
     ✓ a missing plan file is a usage error 343ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 419ms
       ✓ refuses a missing or unfilled Ledger rows line 583ms
       ✓ passes when the plan parses and every key has a decision or deferral row 570ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 344ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 847ms
     ✓ a planned test that passes is a vacuous gap, exit 1 919ms
     ✓ a planned test absent from a loaded report is a missing gap 653ms
     ✓ a file that fails to load is a red of kind red-not-loaded 803ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 820ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 332ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1041ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 702ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 662ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1194ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 581ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 691ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 919ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 949ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1079ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 988ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1258ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1098ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1165ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 686ms
       ✓ a resumed tests red skips a taken-over entry 1052ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1136ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 2007ms
     ✓ green: a passed-accepted test is already landed, not a gap 1054ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 793ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 708ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 832ms
       ✓ green leaves a changed test the plan no longer names out of changed 937ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 924ms
       ✓ green lists a changed test when test-first is not enforced 308ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 644ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 756ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 732ms
     ✓ green: --group audits only that group's tasks 664ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 892ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 989ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 787ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 894ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 789ms
     ✓ green: lists each gap kind, with the runner output 1024ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1459ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 632ms
       ✓ green clears an exception-only task from a human commit 416ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 30961ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 726ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 418ms
     ✓ snapshotting leaves the index and working tree as they were 652ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 872ms
     ✓ changedBetween is null when the snapshot is gone 736ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 1265ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 603ms
     ✓ deletedFiles leaves out deleted bkit bookkeeping records 316ms
   ✓ importersOf (5)
     ✓ importersOf lists the unchanged files that mention a deleted file's name 307ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 1261ms
     ✓ counts files committed since --base 763ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1135ms
     ✓ runs nothing and exits 0 when no file changed 656ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 641ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 1063ms
     ✓ runs the --fallback gate even when no file changed, as it did before 1122ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 684ms
     ✓ exits 4 when the gate could not run 1214ms
     ✓ changed-since exits 81 with the holder read from the status file 959ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 1181ms
     ✓ exits 1 when the gate exits 75 and writes no status file 1380ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 1267ms
     ✓ lists the same file when it is left uncommitted 1413ms
     ✓ leaves out a file only the previous step's own commit touched 1365ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 1153ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1191ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 1220ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1506ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1490ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (18 tests) 21330ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 1304ms
     ✓ a failing file absent at the base commit is the branch's 896ms
     ✓ no JUnit report reads unknown 606ms
     ✓ an undeclared bkit:test:file reads unknown 847ms
     ✓ a failed base install reads unknown and removes the worktree 972ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1225ms
     ✓ copies the worktreeCopy entries into the base checkout 1009ms
     ✓ no origin/dev ref reads unknown 338ms
     ✓ a base file run that writes no report reads unknown 1427ms
     ✓ a missing required flag is a usage error 301ms
     ✓ a passing CI run at the exact base sha settles none without a local run 643ms
     ✓ a CI run that cannot settle the base falls back to the local run 6095ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1025ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 950ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 869ms
     ✓ the base test run does not inherit the hooks-off git config 803ms
     ✓ adopt follows the run's runtimeWorktrees 1654ms
     ✓ worktreeInstall off reads unknown 362ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 32550ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ writes friction to the run's own book root 378ms
     ✓ writes no friction row for a declared routing exit 318ms
     ✓ skips a call made outside the run's worktree 439ms
     ✓ writes nothing when no run is active in the cwd 389ms
     ✓ a call launched from a git hook writes no engine-call row 1223ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 912ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 725ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 617ms
     ✓ completes missing subagent attribution before a real append 642ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 356ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 660ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2809ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 979ms
     ✓ resolves a pending ledger intent after its invocation is stale 1225ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 608ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 545ms
     ✓ prepares afresh when nothing landed and a foreign row followed 668ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 518ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 12773ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1516ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1898ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 485ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1634ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 116353ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 523ms
     ✓ adopts the main checkout even when called from a linked worktree 418ms
     ✓ design and plan in place on main are refused 469ms
     ✓ still adopts a cloud session branch whose upstream is main 454ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2441ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 901ms
     ✓ the adopted linked worktree holds the log directory 736ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 667ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 3091ms
     ✓ says so when the adopted worktree has no hooks directory 1302ms
     ✓ does not report a ~ hooks directory that exists 780ms
     ✓ names no package install for a missing hooks directory outside the checkout 873ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 1660ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 2694ms
     ✓ may debug in place on dev 999ms
     ✓ adopts in place when the session is already on feat/{fid} 394ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1623ms
     ✓ debug in place on dev from a linked worktree records its own checkout 2359ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 2391ms
     ✓ a new run of the same FID rewrites startSha 3919ms
     ✓ a resume of the same FID reuses the record 2133ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2821ms
       ✓ drops a commit id that is not on the branch 2349ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2220ms
       ✓ writes an empty commit list when the run has no run-commits row 1955ms
       ✓ ignores a row from before the open run started 1851ms
       ✓ restores the commits from the row on origin/dev when the handover landed 3818ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3746ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 3643ms
       ✓ ignores the row on origin/dev when the run there is closed 2917ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2424ms
         ✓ wins over the row on origin/dev, which is then not needed 2871ms
         ✓ wins over the row in the checkout's own log while the run is open 2547ms
         ✓ still drops a commit id that is not on the branch 2449ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2935ms
         ✓ is ignored when it was parked for another workflow 3145ms
         ✓ is removed once the record is rebuilt 2473ms
         ✓ is removed when the live record already stands for the open run 2151ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1000ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 996ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1341ms
     ✓ a stale record without a lock is replaced 1722ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1675ms
     ✓ refuses inherited unpublished dev commits in every ship mode 4716ms
     ✓ names inherited commits and ship recovery in the refusal 971ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1378ms
     ✓ ship names a missing feat branch 360ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 994ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 721ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 534ms
     ✓ fails with a fetch error when there is no origin to rebase onto 504ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 410ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 535ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 487ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 342ms
     ✓ never commits an entry only the main checkout's copy list names 366ms
   ✓ bkit worktrees remove (20)
     ✓ preserves a marked worktree with uncommitted changes and its marker 490ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 920ms
       ✓ preserves staged-only mode during landed cleanup 845ms
       ✓ preserves staged-only type during landed cleanup 900ms
       ✓ preserves staged-only deletion during landed cleanup 956ms
       ✓ removes landed staged content when both index and working contents are on dev 999ms
       ✓ deletes the proved local and remote branch at their landed tips 1211ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1704ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1880ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2204ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 494ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 429ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 382ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 868ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 16147ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 1186ms
     ✓ requires a provider only for installed OpenCode agents: true 850ms
     ✓ exits 0 on a minimal consumer (no crash) 896ms
     ✓ prints [bkit-doctor] log prefix 971ms
     ✓ prints Payload roots line (WS5-T1) 1174ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 1070ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 916ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 932ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 637ms
     ✓ writes zero files (purely read-only — write-set assertion) 654ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 627ms
     ✓ reports opencode as absent when .opencode/ does not exist 595ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 880ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 675ms
     ✓ keeps singular provider: format when only one provider installed 624ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 1012ms
     ✓ marks the active provider with (active) label in doctor output 1330ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 66176ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 2457ms
     ✓ runs code.ts through its declared gate in the built checkout 2108ms
     ✓ runs code.ts through its declared gate in the built checkout 1960ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1852ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2046ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1828ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2390ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1850ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 898ms
     ✓ runs the full gate for replayed debug code 2206ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2176ms
     ✓ installs local dependencies against the built target tree 2633ms
     ✓ runs the configured frozen install even without root dependencies 1893ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1791ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1678ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1633ms
     ✓ never pushes local dev commits missing from origin/dev 1615ms
     ✓ dev moved: rebuilds on the new dev and pushes again 3191ms
     ✓ dev moved before every push: exhausted, nothing landed 5087ms
     ✓ any other refusal is returned, not retried 2069ms
     ✓ pushToDev replays a commit range onto origin/dev 1944ms
     ✓ a replay retries on the new dev when dev moved 3073ms
     ✓ pushToDev log line names what it lands 2000ms
     ✓ runs no git hooks in the throwaway checkout, and says so 2021ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 2203ms
     ✓ a push that fails without a server answer is returned once, never retried 1844ms
     ✓ a failed fetch is returned before anything is built 497ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2456ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 2128ms
     ✓ lands from a clone whose fetch refspec omits dev 3790ms
     ✓ build throwing stops the landing and removes the throwaway checkout 823ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 20868ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 711ms
     ✓ keeps each context's own section banner and drops every other context's 1603ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 305ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 657ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 470ms
     ✓ --base narrows the range to the commits after a group's start sha 461ms
     ✓ diff from a group start covers only the group's commits 493ms
     ✓ an empty range writes a one-line note and zero numbers 410ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 949ms
     ✓ --reset-log empties the step's clamp log before the record lands 2193ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 586ms
     ✓ whole: nothing omitted and no copy kept 687ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 483ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 570ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 353ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 530ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 878ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 1124ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 394ms
     ✓ context diff without --base leaves out an unpushed local dev commit 832ms
   ✓ bkit context brief (20)
     ✓ the tests brief lists a taken-over test under its own section 355ms
     ✓ the tests brief writes a taken-over name holding backticks escaped, as the plan does 448ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 40407ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 4240ms
     ✓ a foreign commit made mid-run never reaches the remote 4651ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 4185ms
     ✓ push from a level local dev is a plain push 2017ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 5239ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 3463ms
     ✓ two records on dev: each push selects its own FID's commits 4841ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 3893ms
     ✓ close commit tree excludes foreign files 3533ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 4341ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 41200ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 673ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 569ms
     ✓ always writes the marker, even with no plan 454ms
     ✓ writes the linear marker shape, taking the tracker from package.json 439ms
     ✓ writes the jira marker shape, taking the tracker from package.json 432ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 456ms
     ✓ refuses a PR from dev, main, or the base itself 317ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 515ms
     ✓ retries a failed create once, and exits 5 when it fails twice 721ms
     ✓ exits 5 when the open-PR probe errors 495ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 521ms
     ✓ prs open still opens against any other base 453ms
     ✓ exits 6 when the created PR's base is not --base 526ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 2305ms
     ✓ refuses merged entry when current feature evidence cannot be read 840ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 898ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 482ms
     ✓ exits 1 with found=false when there is none 416ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 539ms
     ✓ --number reads one PR, mergeable included 401ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 532ms
     ✓ exits 4 when gh errors and 80 when it needs auth 500ms
   ✓ bkit prs scan-body (10)
     ✓ flags [actions skip] in the landed commit body (exit 1) 333ms
     ✓ flags [SKIP CI] in the landed commit body (exit 1) 494ms
     ✓ passes a token-free body 322ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 871ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 573ms
     ✓ classifies a refused merge with a new dev conflict as integration 557ms
     ✓ returns an explicit terminal reason for other merge refusals 910ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 484ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 713ms
     ✓ drops the force-build marker from the title subject 463ms
     ✓ takes an explicit --subject 444ms
     ✓ runs no merge when the PR is already MERGED 476ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 691ms
     ✓ prs merge refuses a PR whose base is main 477ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 502ms
     ✓ prs merge refuses when the PR base is unknown 437ms
     ✓ prs merge reads the base from the one pr view it already makes 519ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 662ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 411ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 413ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 403ms
     ✓ never reads dev's required checks without --only-if-required 454ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 529ms
     ✓ updates when a dev ruleset requires status checks 488ms
     ✓ updates when dev's branch protection requires status checks 485ms
     ✓ ignores dev rulesets that require no checks 579ms
     ✓ updates when the repo cannot be resolved 539ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 486ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 428ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 417ms
     ✓ is not green when a check failed, naming it (exit 1) 499ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 480ms
     ✓ is not green on an empty rollup (total 0) 460ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 606ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 785ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 459ms
     ✓ is a no-op when the title already says so 490ms
     ✓ strips the marker, with or without its bkit prefix 794ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 995ms
   ✓ bkit prs transport-row --kind=close --scan (5)
     ✓ scans a clean landed body and records the close-transport row 706ms
     ✓ records a skip token found in the body, then exits 1 426ms
     ✓ exits 8 on an unreadable commit, writing nothing 330ms
     ✓ --cross-check refuses an mcp close the runtime row says needed a fallback, unrecorded 601ms
     ✓ needs --scan or --scan-result 409ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (145 tests) 20064ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 405ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 411ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 420ms
     ✓ pending --defer keeps the answer and marks it needs-decision 479ms
   ✓ bkit decisions counts (38)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 354ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 549ms
     ✓ Try again is offered for every base verdict 1116ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 303ms
   ✓ a pause file and its decision-counts row (34)
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 385ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 339ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 528ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 15534ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 1443ms
     ✓ workflow progress command wiring progress specialized completion producers 6743ms
     ✓ workflow progress command wiring progress accepts the ship base-check regression guard gate 400ms
     ✓ workflow progress command wiring progress gate only completions 1602ms
     ✓ progress normal debug attempts span runs 507ms
     ✓ progress reuses saved soak counter on later completions 432ms
     ✓ progress challenge budget follows round rather than report attempt 403ms
     ✓ progress excludes noncompletions 3124ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (104 tests) 17273ms
   ✓ bkit issues labels (25)
     ✓ trackerState for {"tracker":{"default":"jira"}}: phase start "In Progress", hand-off "In Review" 341ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 632ms
   ✓ bkit issues comment --post (7)
     ✓ skips tracker none and an issue-less FID 323ms
     ✓ posts the printed body; an identical recent comment is not posted twice 445ms
     ✓ renders audit comments from the report and preserves tracker adapters 905ms
     ✓ prints commentFile: the multi-line comment byte-for-byte, for the MCP fallback 481ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 711ms
   ✓ bkit issues comment workflow-run proof (7)
     ✓ session proof accepts a path under the outbox sessions folder even once deleted and refuses one outside it 502ms
     ✓ status proof accepts a status file with a run of the workflow and refuses a missing file or one without that run 651ms
     ✓ audit proof accepts a body file in its own audit outbox folder and refuses one elsewhere 463ms
     ✓ checks the run proof before skipping an issue-less call 1039ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 772ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 5321ms
   ✓ bkit status route --prompt-file (debug Step 1) (12)
     ✓ finds status.jsonl from --fid and --month 349ms
   ✓ bkit status invocation (7)
     ✓ issues invocation metadata from an explicit run and registered step 312ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 361ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 452ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 4461ms
   ✓ selected CI context evidence (3)
     ✓ pins selected evidence variables and clears inherited pins without selection 343ms
     ✓ accepts only matching complete CI receipts with nonempty logs 1783ms
     ✓ validates adapted legacy and fallback context through the same receipt path 645ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 6791ms
   ✓ bkit disk prune — step files (10)
     ✓ min runs only min steps; max runs both 367ms
   ✓ bkit disk prune — lock (9)
     ✓ worktree setup's low-disk sweep stops waiting after maxWaitMs while a live sweep holds the lock 310ms
     ✓ replaces a lock whose process is gone, or that is an hour old, and releases it 352ms
   ✓ bkit disk prune — notes (5)
     ✓ a sweep reports its notes and keeps them for that checkout until the next sweep 364ms
     ✓ a worktree of the checkout sees the main checkout's notes 393ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 7655ms
   ✓ repo facts on a real repository (5)
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 328ms
     ✓ a host-made linked worktree holds the run 541ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 309ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1403ms
     ✓ runGit names ENOBUFS when output passes the limit 1672ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1398ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 534ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (52 tests) 5681ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 596ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 558ms
     ✓ currency emits no hunk outside the matched set 540ms
     ✓ currency exits 0 with no hunks when no task matches 560ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 716ms
   ✓ bkit tasks takeover (10)
     ✓ addTakeoverTasks writes only the missing row when a run stopped after the plan write 307ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (54 tests) 8333ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 472ms
     ✓ counts deleted lines into changed 583ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 998ms
     ✓ is null when first is not an ancestor of last, or either is missing 619ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 4986ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 3755ms
   ✓ bkit status resume (44)
     ✓ build: a completed step resumes at the next one 322ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 4629ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 866ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 591ms
     ✓ judges codeChanged between the compared same-scope rounds 641ms
     ✓ trendLine for a fall without a code change says no source code changed 434ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (43 tests) 8259ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 1095ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1866ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 760ms
     ✓ challenge gate without --base sizes only the branch's own lines 880ms
     ✓ challenge gate exits 5 when --base names no commit 384ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 3177ms
   ✓ source derivation (8)
     ✓ derives the expected step universe for every workflow 316ms
   ✓ check — hole classes (27)
     ✓ charges calls below a step's finish line to that step 308ms
     ✓ matches a call the Contract allows at any point 459ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 3187ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 483ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 1266ms
     ✓ asks for --checkout when two checkouts share the name, then picks one 1175ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 3532ms
   ✓ template bkit-ci.yml, filled in (3)
     ✓ passes actionlint 1120ms
   ✓ ship gate against the template's job names (2)
     ✓ finds the capstone among the template's jobs and passes when it is green 492ms
     ✓ refuses when the template's capstone job fails 953ms
   ✓ the capability-register step runs on pull_request (3)
     ✓ flags an event filter on the job, a missing pull_request trigger and a renamed step 449ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (55 tests) 2403ms
   ✓ runPostInstallCheck deduplication (4)
     ✓ collects suppression notes from the detectors when the out-param is passed 368ms
   ✓ readChangelogVersionDelta (5)
     ✓ resolves CHANGELOG.md from the built dist/ layout 958ms
   ✓ edge cases (22)
     ✓ Phase 1 blocker short-circuit — vi.spyOn hardened path (5)
       ✓ runPreflight returns a blocker and formatChecklist produces a non-empty exit banner 322ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (355 tests) 3534ms
   ✓ engine calls (19)
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 317ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-27W9MI/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 43ms
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 265ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 990ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 856ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 409ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 186ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 97ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 189ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 228ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 117ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (92 tests) 2497ms
   ✓ SETUP_TIPS — detection (76)
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 501ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 139ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 2728ms
   ✓ tipsBase (4)
     ✓ returns the repo root from a nested directory, not the directory itself 333ms
     ✓ returns the main checkout from a worktree, not the worktree 425ms
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 537ms
   ✓ dropTipSilencedAdvisories (2)
     ✓ is a no-op when nothing is ignored 723ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 205ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 91ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 55ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 16ms

 Test Files  53 passed (53)
   Affected  53 of 249 test files (related to 3 files)
      Tests  4100 passed (4100)
   Start at  09:38:25
   Duration  644.73s (tests 99%, import 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1123-align-mcp-tool/build-group-gate-3-1.log.reports/vitest-44405.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/checks/tips/catalogue.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (92 tests) 1095ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (150 tests) 195103ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 700ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 614ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 757ms
     ✓ .husky/pre-push: empty stdin → gates still run 587ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 578ms
     ✓ .bkit/templates/.husky/pre-push: first and last lines name the log 367ms
     ✓ .bkit/templates/.husky/pre-push: the hook body runs once 323ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 496ms
     ✓ .husky/pre-push: first and last lines name the log 310ms
     ✓ .husky/pre-push: the hook body runs once 420ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag delete alongside that tag → still skipped 440ms
     ✓ tag on a commit no origin branch holds → gates run 844ms
     ✓ tag pushed with a branch → gates run 1152ms
     ✓ release branch with the files of origin/dev → exits 0 without running a gate 549ms
     ✓ release branch and a tag, both already tested → still skipped 637ms
     ✓ branch with files no origin dev / main tip has → gates run 1442ms
     ✓ dev push with the files origin/dev already has → gates run 1141ms
     ✓ main push with the files origin/main already has → gates run 996ms
     ✓ no origin dev / main ref fetched → a branch push gates 882ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 928ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 917ms
   ✓ .husky/pre-push CI-suppressor guard (12)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1256ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 1189ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1375ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1303ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 961ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 1055ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 987ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 1056ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1700ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1617ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 1419ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 1355ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 699ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 517ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 595ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 749ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 663ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 636ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 874ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 484ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 499ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 556ms
     ✓ .husky/pre-push: a gate fails → no disk prune 570ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 541ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 526ms
     ✓ a stale register stops the push before any gate runs 510ms
     ✓ bkit check fails → the push stops before any gate runs 533ms
     ✓ the dependency audit runs before any gate, when its script is present 682ms
     ✓ no dependency-audit script → skipped, the gates still run 543ms
     ✓ no register script → skipped, the gates still run 712ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 559ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 524ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 531ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 461ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 503ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 487ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 683ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 853ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 626ms
     ✓ branch with an open PR into dev, register stale → blocked, check-at on the pushed commit 424ms
     ✓ branch with an open PR into dev, register current → push goes on 408ms
     ✓ branch with no open PR → no check, push goes on 517ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 516ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 378ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 595ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 767ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 634ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 1096ms
   ✓ .husky/pre-push min push (40)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2145ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 1667ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1255ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2071ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1038ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1043ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1079ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1319ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1372ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1513ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1325ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1294ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1257ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1166ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1174ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1345ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1189ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1272ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 1557ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2354ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 2829ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 3809ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1462ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1988ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1524ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1725ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 2747ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 3241ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 2135ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 2596ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 3207ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 2302ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 2500ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 2131ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1890ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1964ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1288ms
     ✓ .husky/pre-push: a code push still runs them 1074ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1114ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 988ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 869ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 391ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 425ms
     ✓ untrusted .envrc still prints the direnv allow line 580ms
     ✓ no .envrc → no direnv call 972ms
     ✓ direnv not on PATH → gates run, no warning 2315ms
     ✓ CI set → no direnv call 810ms
     ✓ delete-only push through direnv exec → exit 0, no gate 845ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 1737ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 1998ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 2644ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 4873ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 4510ms
     ✓ open PR that merges cleanly → gates run, no message 4157ms
     ✓ no open PR → no fetch, gates run 4279ms
     ✓ gh not on PATH → warns, gates run 2362ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2307ms
     ✓ base fetch fails → warns, gates run 3865ms
     ✓ dev push → no PR lookup 3276ms
     ✓ min push of a conflicting PR → blocked 3216ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 3017ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 3675ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 3062ms
     ✓ fork PR with the same head branch name → ignored, gates run 3323ms
     ✓ shallow clone → no base fetch, warns, gates run 3863ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 2483ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 2424ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 2602ms

 Test Files  2 passed (2)
      Tests  242 passed (242)
   Start at  09:49:12
   Duration  195.73s (tests 99%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1123-align-mcp-tool/build-group-gate-3-1.log.reports/vitest-93736.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts
Found 0 warnings and 0 errors.
Finished in 475ms on 2 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts dist/checks/tips/catalogue.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
