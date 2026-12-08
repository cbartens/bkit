
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/comply.test.ts .bkit/core/engine/commands/comply.ts .bkit/core/engine/commands/workflow/audit-report.test.ts .bkit/core/engine/commands/workflow/audit-report.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/run-facts.ts dist/commands/comply.js dist/commands/workflow/audit-report.js dist/commands/workflow/ledgers.js dist/commands/workflow/run-facts.js scripts/harvest/bkit-harvest.mjs


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/comply.test.ts .bkit/core/engine/commands/comply.ts .bkit/core/engine/commands/workflow/audit-report.test.ts .bkit/core/engine/commands/workflow/audit-report.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/run-facts.ts dist/commands/comply.js dist/commands/workflow/audit-report.js dist/commands/workflow/ledgers.js dist/commands/workflow/run-facts.js scripts/harvest/bkit-harvest.mjs

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (87 tests) 174959ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1565ms
     ✓ install --claude does not write Serena or graphify examples 2169ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1286ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 1087ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1383ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 997ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 3807ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 3280ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2666ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3899ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3735ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3528ms
     ✓ malformed .mcp.json fails install instead of being overwritten 655ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3314ms
     ✓ an adopted copy of every template survives upgrade and check 3749ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 3604ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 3323ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1190ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6289ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 3709ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1837ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 2626ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 3812ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2118ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 2330ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 3980ms
     ✓ branded script migration is idempotent and dry-run writes nothing 3852ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 3001ms
     ✓ a dry-run hook and CI token migration writes nothing 1670ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 3890ms
     ✓ a second check-name migration writes nothing 3271ms
     ✓ a dry-run check-name migration writes and moves nothing 1660ms
     ✓ a second Vale migration and a dry run write nothing 3812ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 3087ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2190ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2204ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2181ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1745ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1562ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1578ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1874ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1973ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1728ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2310ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2554ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2576ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1481ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 423ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 448ms
     ✓ passes -w when the consumer is a pnpm workspace root 435ms
     ✓ starts the package runner for the install and the re-exec 819ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 401ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3499ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 3396ms
     ✓ migrates legacy ownership without changing project text or core ownership 4027ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2763ms
     ✓ previews project document migration without mutating the checkout 1533ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2707ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1790ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1838ms
     ✓ install names the missing root lint-staged config under its own log prefix 1716ms
     ✓ check names the missing root lint-staged config under its own log prefix 1749ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1478ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1945ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1836ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1783ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1794ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3566ms
     ✓ upgrade names each retired entry it removed 1809ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1664ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 3624ms
     ✓ upgrade over a contained settings file changes only the retired line 1814ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1394ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (1)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 2516ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 209761ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 3622ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 17811ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1446ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 871ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 840ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1123ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1521ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2184ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 954ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 789ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 556ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 945ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 772ms
     ✓ design installs dependencies like build and debug 828ms
     ✓ plan installs dependencies like build and debug 810ms
     ✓ design stops on a failed install (5) 824ms
     ✓ plan stops on a failed install (5) 728ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 742ms
     ✓ tracks origin/feat/{fid} when only the remote has it 973ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 806ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1186ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1976ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2828ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3845ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2847ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2433ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2072ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2591ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2135ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1442ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1808ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2004ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1773ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2067ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1911ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1868ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2093ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2105ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2152ms
     ✓ build: a leftover in a path with a space is set aside 2173ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1934ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1592ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2301ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2143ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2336ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2300ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2047ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1515ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1486ms
     ✓ build: restoring a file over a fully saved directory succeeds 1732ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1485ms
     ✓ build: saves an ignored submodule commit alone 2138ms
     ✓ build: saves an ignored submodule commit beside a source edit 2251ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3169ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2137ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2297ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1374ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1352ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1621ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1447ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1913ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2453ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2015ms
     ✓ build: honors a stable excludes file with different case in the config 2035ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1310ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1801ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1727ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1810ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1572ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1547ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2367ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1815ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1656ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1512ms
     ✓ build: a submodule with a changed commit survives resume 2840ms
     ✓ build: a submodule with an inner edit survives resume 2833ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2195ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2042ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2065ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2326ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2368ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 394ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1756ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1935ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1684ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2063ms
     ✓ commits leftovers when a copy entry points outside the checkout 1690ms
     ✓ never commits the entries setup copies in from the main checkout 1652ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1729ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 825ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 842ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 872ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 811ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 872ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 911ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1182ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1588ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1829ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 886ms
     ✓ leaves a clean worktree's history alone 1547ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2066ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2277ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2800ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2176ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2306ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2014ms
     ✓ does not mark a resumed worktree it did not create 938ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 702ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 462ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 342ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 652ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 956ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1376ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1078ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 223849ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 591ms
     ✓ rejects missing explicit and ambiguous existing branch selections 670ms
   ✓ branches rebase: classification (32)
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 335ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 995ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1033ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 733ms
     ✓ a refused --continue carries git's own reason 753ms
     ✓ --file records nothing for a refused rebase 618ms
     ✓ refuses a code conflict and aborts the rebase on the spot 658ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1442ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 606ms
     ✓ produces byte-identical output to merge=union 1908ms
     ✓ restores a trailing newline so the next append starts on its own line 850ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 910ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1224ms
     ✓ refuses a union that leaves a line which is not JSON 824ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 778ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1331ms
     ✓ refuses a lockfile whose regenerate command fails 1099ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 830ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 766ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 704ms
     ✓ refuses and aborts when both sides changed the hand-written region 422ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 507ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 636ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 822ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 680ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 559ms
     ✓ refuses and aborts when a side deleted the install record 397ms
     ✓ refuses a conflicted doc the repo's script does not list 335ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 345ms
     ✓ removes a stale sentinel when the rebase succeeds 458ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 641ms
     ✓ resolves a conflict in each of two replayed commits across rounds 534ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 540ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 703ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 530ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 610ms
     ✓ refuses another feature's plan log and names the rule in the reason 365ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 410ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 527ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 540ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 315ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 567ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 453ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 799ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 378ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 511ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 513ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 661ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 746ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 331ms
       ✓ skips (12) with no anchor 324ms
       ✓ runs (0) with the landed path count once dev moved 598ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 319ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 640ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 470ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 588ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1216ms
     ✓ runs exactly one git push 894ms
     ✓ --set-upstream records the upstream 442ms
     ✓ refuses with no branch checked out 361ms
     ✓ --mode=dev refuses a feature checkout 317ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 806ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1291ms
     ✓ --require-ci pushes as-is when dev has not moved 656ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1526ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2084ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 511ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1110ms
     ✓ --mode=abort pushes when the branch has no open PR 904ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1038ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 530ms
     ✓ --open-pr carries the MCP answer and skips gh 525ms
     ✓ --mode=abort on dev pushes plainly without probing 493ms
     ✓ rejects an unknown mode 349ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1440ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 782ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 894ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3035ms
     ✓ skip-ci HEAD on the replay is refused 557ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1397ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2001ms
     ✓ a level local dev is a plain push, recording nothing extra 677ms
     ✓ a record with no commits pushes nothing 480ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 409ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1142ms
     ✓ a rewritten branch is refused, never forced 402ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 750ms
     ✓ refuses a detached HEAD (exit 5) 302ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 632ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 763ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 703ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 723ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 336ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 737ms
     ✓ an up-to-date branch is a no-op 420ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 854ms
     ✓ a fetch that fails exits 10 373ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 434ms
     ✓ scan-diff still reports a new skip when its test … 432ms
     ✓ scan-diff reports a skip moved onto a different t… 473ms
     ✓ scan-diff does not cancel a skip moved between am… 471ms
     ✓ scan-diff does not spend an unchanged duplicate t… 485ms
     ✓ scan-diff recognizes a renamed test file 514ms
     ✓ scan-diff recognizes a suite moved into a differe… 485ms
     ✓ scan-diff does not let unrelated additions hide a… 463ms
     ✓ scan-diff attributes deletion to its old test ins… 486ms
     ✓ scan-diff consumes each moved assertion once and … 546ms
     ✓ scan-diff does not match identical assertions fro… 525ms
     ✓ scan-diff does not match the same leaf test name … 556ms
     ✓ scan-diff does not match a same-named test with d… 496ms
     ✓ scan-diff does not match a same-named test with c… 486ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 475ms
     ✓ --paths with no match exits 1 481ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 359ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 613ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 802ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 362ms
     ✓ --marker reads a diff over 1 MiB 520ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 477ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 479ms
     ✓ scan-diff finds an added skip 460ms
     ✓ scan-diff ignores a skip predating the base 446ms
     ✓ scan-diff reports a disabled test with its line 510ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 512ms
     ✓ scan-diff ignores a removed comment in a test file 607ms
     ✓ scan-diff ignores an assertion moved within the file 437ms
     ✓ scan-diff still reports a removed assertion 484ms
     ✓ scan-diff reports an assertion re-added only outside the test file 501ms
     ✓ scan-diff finds an added pytest mark skip 526ms
     ✓ scan-diff finds an added unittest skip 454ms
     ✓ scan-diff finds an added bare skip call 491ms
     ✓ scan-diff ignores a quoted skip in a documentation file 510ms
     ✓ scan-diff ignores a marker literal in a non-test source file 573ms
     ✓ scan-diff ignores an assertion whose expectation changed 551ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 583ms
     ✓ scan-diff reports a deleted test file 571ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 436ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1305ms
     ✓ a title that already carries the marker is left alone 974ms
     ✓ with no open PR: pushes the marker commit and edits no title 1098ms
     ✓ a re-run is deduped: no second marker commit 992ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1271ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 391ms
     ✓ --title-set skips gh entirely 576ms
     ✓ refuses dev and main (exit 21) 326ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1272ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1866ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1002ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2154ms
     ✓ continues only the explicitly recorded target through the public merge command 1765ms
     ✓ fetches the unseen feature head before classifying the base 1230ms
     ✓ fast forwards the feature before either base path is chosen 2464ms
     ✓ merges divergent feature tips without rebasing either side 1425ms
     ✓ continues the feature merge before starting a dev merge 2245ms
     ✓ publishes local code with a CI running head before bookkeeping 2596ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3616ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2802ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1956ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 456ms
     ✓ Path B once dev moved; --head checks a given commit 686ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1036ms
     ✓ --merge-docs merges dev when docs/ is behind 754ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 800ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1134ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1133ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 948ms
     ✓ --merge-docs skips an empty bkit:generate script 998ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 674ms
     ✓ --merge-docs never merges on dev itself 633ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 932ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 892ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 849ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 879ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 502ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1170ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1058ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1336ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1175ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1131ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1439ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1126ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1225ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 871ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 572ms
     ✓ exits 10 when the fetch fails 388ms
     ✓ refuses --merge-docs with --head, and an unknown --head 406ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 703ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 995ms
     ✓ a failed install stops ship (16) 1158ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 784ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 743ms
     ✓ exits 10 when the fetch fails 561ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 407ms
     ✓ preserves unlanded file type changes in the shared landed comparison 428ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 868ms
     ✓ names only the file whose branch version never reached dev 906ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1031ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1061ms
     ✓ a path under a directory named : that dev never touched is not reported landed 418ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 300ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 437ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1816ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2057ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1886ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1838ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4216ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4644ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 720ms
     ✓ local: names unpushed dev as the cause when the branch carries it 872ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 835ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2086ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2926ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1405ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6345ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1724ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1435ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1194ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 843ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2187ms
     ✓ land removes the worktree when only the copied .env is untracked 1989ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1585ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1717ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2807ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1996ms
     ✓ landPr refuses a main-based PR without retrying 927ms
     ✓ landPr refuses when the PR base is unknown 751ms
     ✓ PR not open (closed): stops (17) at once, no retry 1068ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 880ms
     ✓ --attempt names the merge round in a fix commit 786ms
     ✓ commits a rewritten and a deleted tracked file 653ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 501ms
     ✓ reports undeclared and runs nothing with no scripts 411ms
     ✓ reports undeclared and runs nothing with an empty script 346ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 438ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 548ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 374ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 534ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 516ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 570ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 616ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 325ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (250 tests) 236339ms
   ✓ bkit workflows start (19)
     ✓ warns when the previous run for this fid was holey 351ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1734ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 341ms
     ✓ start records the chat that runs the workflow (4)
       ✓ writes one session row per chat; a resume in the same chat adds none 482ms
       ✓ a new run in the same chat gets its own session row 362ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 352ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 373ms
     ✓ design / plan / build / debug book in the current worktree 400ms
     ✓ --lock-held checks the lock is ours 336ms
     ✓ rejects an unknown workflow 535ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 328ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 413ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a resumed run prints its last DONE step; a closed decision is not open 303ms
     ✓ an OPEN decision of an earlier run never resurfaces 621ms
     ✓ an OPEN decision mid-build prints its header fields 486ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 534ms
     ✓ openDecision gate ignores a Gate line below the header 312ms
     ✓ reads Test attempt from a tests pause 304ms
   ✓ bkit workflows fail (47)
     ✓ writes workflow-failed, releases its lock, and reports no handover 535ms
     ✓ writes no row when status.jsonl does not exist 440ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 341ms
     ✓ aborts a rebase only when one is in progress 941ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 514ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 560ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 374ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 373ms
     ✓ --max-exceeded says a handover is due without any sentinel 397ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 310ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 650ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 680ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 331ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 346ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 303ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 494ms
     ✓ skips an error file in the log folder that is a directory 361ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 313ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 474ms
       ✓ counts subagents of an earlier chat the run's session rows name 431ms
       ✓ records no context block, and still closes, outside a Claude Code session 404ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 341ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 456ms
     ✓ records ending held and publish false on the workflow-done row 417ms
     ✓ defaults the close row to ending done 412ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 434ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 417ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 410ms
     ✓ always writes the telemetry, whatever the runtime 342ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 353ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 403ms
     ✓ an unwritable stats path is logged and never fails the close 520ms
     ✓ appends the completeness row before the workflow-done row 530ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 402ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 430ms
     ✓ writes one completeness row per close 680ms
     ✓ leaves out the previous run's rows that share a second with this run's start 398ms
     ✓ still closes when the completeness check throws 436ms
     ✓ still closes when the completeness row write throws 430ms
     ✓ ship: run.pr, size of the squash commit, and coverage 521ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 635ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 342ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 391ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 463ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 491ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 593ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 539ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 549ms
     ✓ --record-step writes the close step's row before workflow-done 351ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 537ms
     ✓ --number without --outbox is a usage error 413ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 457ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 543ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 537ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 545ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 378ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1495ms
     ✓ --flush with nothing to record commits and pushes nothing 1064ms
     ✓ --flush carries the named worktree's logs into the dev commit 1970ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2764ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3204ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2115ms
     ✓ closePr titles the PR by the record it carries 2671ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14183ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3267ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3476ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2028ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2214ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2010ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2421ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2115ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3432ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13438ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2266ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2402ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2677ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1925ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1833ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2254ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2251ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2607ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2178ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2821ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2014ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3227ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3156ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3254ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2271ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1958ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3122ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1950ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1905ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 529ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 421ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 871ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 505ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 793ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1393ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1610ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1475ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1636ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1372ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1395ms
     ✓ --push on dev never carries a row whose references name another feature 1680ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1310ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2461ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1374ms
     ✓ --push commits in the named worktree, not the checkout it runs from 617ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1509ms
     ✓ preserves unlanded file deletions and ledger additions on close 3091ms
     ✓ preserves dirty work and uncertain branch evidence during close 3077ms
     ✓ preserves a local feature ref changed after its cleanup proof 3332ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1765ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1334ms
     ✓ a close that landed releases the lock 1587ms
     ✓ removes the worktree before it releases the lock 1639ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2814ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13745ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3673ms
       ✓ closePr refuses when the PR base is unknown 2239ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1400ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 610ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 614ms
     ✓ record is present after workflows close and before the push 590ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1342ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1428ms
       ✓ a run closed by workflow-failed keeps no parked copy 1522ms
       ✓ a run closed by workflow-done keeps no parked copy 1526ms
       ✓ a FAILED run gets no row 1507ms
       ✓ a DONE run gets no row 1539ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1332ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 322ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 348ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 713ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 443ms
     ✓ puts each --line after the summary, in flag order 395ms
     ✓ --summary prints the file and keeps a copy in --outbox 350ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 381ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 62641ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1655ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 324ms
     ✓ requires local evidence for the Build producer named by its clamp log 434ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 305ms
     ✓ reports a failed commit with exit 8 without writing the row 573ms
     ✓ a failed commit leaves no row staged in the index 501ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 647ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 548ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 971ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 454ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 681ms
   ✓ bkit steps finish (30)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 362ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 309ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 343ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 481ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 313ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 334ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 413ms
     ✓ writeStepRow refuses when a recorded path changed 459ms
     ✓ writeStepRow appends its commit sha to the record 380ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 860ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 342ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 520ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 365ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 303ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 505ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 309ms
     ✓ the tests step's finish passes its own group's and taken-over tests 568ms
     ✓ lets a code step through when its log's BLOCKED line names the changed planned test, and records the change on its row 371ms
     ✓ lets a code step through when its BLOCKED line names the changed test by the last segment of its name 370ms
     ✓ lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test 391ms
     ✓ records only the changed test when a BLOCKED line also names an unchanged one 406ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 466ms
     ✓ refuses a later code step that changes a BLOCKED change again 334ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 501ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 555ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 384ms
     ✓ the refusal of a re-change says the logged reason is already recorded 345ms
     ✓ records the baseline blob on a BLOCKED-named change that only adds lines 330ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 450ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 318ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 428ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 620ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 586ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 4996ms
     ✓ the gaps-remediate and holistic steps build the output too 963ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 480ms
     ✓ an empty bkit:generate script counts as undeclared 668ms
     ✓ a step that is not a code step never runs bkit:generate 493ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 692ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 693ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 713ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1006ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 729ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 853ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 381ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 818ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 614ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 684ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 972ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1579ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 378ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 405ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 381ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 549ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 339ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 365ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 406ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1131ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 68834ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 12899ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2091ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1685ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1122ms
     ✓ node — with no report path the test file is left as it was 11619ms
     ✓ bats — with no report path the test file is left as it was 1833ms
     ✓ node — with no report path the test file is left as it was 1512ms
     ✓ vitest — with no report path the test file is left as it was 1132ms
     ✓ a run naming files of two kinds is refused as a usage error 597ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 796ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 776ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 449ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 428ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 650ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 580ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30661ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 45706ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 878ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1109ms
     ✓ says so when the adopted worktree has no hooks directory 566ms
     ✓ does not report a ~ hooks directory that exists 465ms
     ✓ names no package install for a missing hooks directory outside the checkout 541ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 527ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 664ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 611ms
     ✓ debug in place on dev from a linked worktree records its own checkout 688ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 626ms
     ✓ a new run of the same FID rewrites startSha 914ms
     ✓ a resume of the same FID reuses the record 849ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 919ms
       ✓ drops a commit id that is not on the branch 836ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 844ms
       ✓ writes an empty commit list when the run has no run-commits row 860ms
       ✓ ignores a row from before the open run started 879ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1071ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1104ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 940ms
       ✓ ignores the row on origin/dev when the run there is closed 1023ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 888ms
         ✓ wins over the row on origin/dev, which is then not needed 1121ms
         ✓ wins over the row in the checkout's own log while the run is open 912ms
         ✓ still drops a commit id that is not on the branch 932ms
         ✓ is ignored and removed when the checkout's log shows the run closed 901ms
         ✓ is ignored when it was parked for another workflow 954ms
         ✓ is removed once the record is rebuilt 1113ms
         ✓ is removed when the live record already stands for the open run 910ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 404ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 386ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 549ms
     ✓ a stale record without a lock is replaced 537ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 484ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2093ms
     ✓ names inherited commits and ship recovery in the refusal 489ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 678ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 560ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 306ms
   ✓ addAllButCopied (3)
     ✓ never commits an entry only the main checkout's copy list names 321ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 530ms
       ✓ preserves staged-only mode during landed cleanup 516ms
       ✓ preserves staged-only type during landed cleanup 539ms
       ✓ preserves staged-only deletion during landed cleanup 586ms
       ✓ removes landed staged content when both index and working contents are on dev 574ms
       ✓ deletes the proved local and remote branch at their landed tips 645ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1217ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1107ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 987ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 472ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (255 tests) 49440ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1095ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 533ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 302ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 310ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 304ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 321ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 412ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 325ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 310ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 317ms
     ✓ PASS is 0 failures with or without reports 426ms
     ✓ clears a previous attempt's reports before the gate runs 333ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 364ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 435ms
     ✓ a log under the outbox is named main-checkout relative in the record 428ms
     ✓ a log small enough is copied whole: not clamped, raw null 358ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 347ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 709ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 380ms
     ✓ numbers runs within the workflow's active run and per step 712ms
     ✓ tests run --file records the tested snapshot on its test-run row 452ms
     ✓ a FAIL test-run row records each failing case as file and name 391ms
     ✓ a PASS test-run row records no failed tests 737ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 369ms
     ✓ without --file no row is written and the output carries row null 406ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 530ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 411ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 682ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 627ms
     ✓ --since-pass-of skips failing runs and steps it does not name 787ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 648ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 458ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 508ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 488ms
     ✓ a failed importer search runs the whole check 489ms
     ✓ --changed-since=feature-base starts at the feature's start commit 507ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 443ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 371ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 382ms
     ✓ a failing required push gate leaves the failed marker 352ms
     ✓ uncommitted code blocks the receipt until it is committed 517ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 420ms
     ✓ only the required push gate records a receipt 434ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 475ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 415ms
     ✓ a planned test that passes is a vacuous gap, exit 1 364ms
     ✓ a planned test absent from a loaded report is a missing gap 397ms
     ✓ a file that fails to load is a red of kind red-not-loaded 388ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 380ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 475ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 303ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 320ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 765ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 394ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 471ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 758ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 551ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 548ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 514ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 639ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 589ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 623ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 382ms
       ✓ a resumed tests red skips a taken-over entry 522ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 543ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 696ms
     ✓ green: a passed-accepted test is already landed, not a gap 430ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 432ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 450ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 484ms
       ✓ green leaves a changed test the plan no longer names out of changed 529ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 499ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 348ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 643ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 507ms
     ✓ green: --group audits only that group's tasks 546ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 689ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 497ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 409ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 695ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 413ms
     ✓ green: lists each gap kind, with the runner output 569ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 824ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (69 tests) 68951ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 507ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 1057ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 1118ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 1743ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 833ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 820ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 980ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 1174ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 868ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 894ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 1008ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 435ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 958ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 1197ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 759ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 692ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 362ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 363ms
     ✓ explicit `bkit help` prints the same usage and exits 0 370ms
     ✓ `bkit check --claude` (stray module flag) errors 361ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 377ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 783ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 815ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 433ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 963ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 1649ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 2463ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 2252ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 2044ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 2066ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 1285ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 1853ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 1388ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 1963ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 2020ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 813ms
     ✓ a --codex install tells the reader how to act on the private-key status 742ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 773ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 2113ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 2887ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 3110ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 2680ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 1589ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 1433ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 2802ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 2270ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 1639ms
     ✓ preserves the contents of a legacy managed document when reinstalling 1540ms
     ✓ registers an adopted starter without duplicating project rows 2468ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 2334ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 29488ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1020ms
     ✓ runs code.ts through its declared gate in the built checkout 956ms
     ✓ runs code.ts through its declared gate in the built checkout 882ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 820ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1000ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 835ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 849ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 761ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 439ms
     ✓ runs the full gate for replayed debug code 756ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 930ms
     ✓ installs local dependencies against the built target tree 885ms
     ✓ runs the configured frozen install even without root dependencies 857ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 894ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 946ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 805ms
     ✓ never pushes local dev commits missing from origin/dev 803ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1620ms
     ✓ dev moved before every push: exhausted, nothing landed 2198ms
     ✓ any other refusal is returned, not retried 908ms
     ✓ pushToDev replays a commit range onto origin/dev 1028ms
     ✓ a replay retries on the new dev when dev moved 1612ms
     ✓ pushToDev log line names what it lands 867ms
     ✓ runs no git hooks in the throwaway checkout, and says so 910ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1053ms
     ✓ a push that fails without a server answer is returned once, never retried 835ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1287ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1064ms
     ✓ lands from a clone whose fetch refspec omits dev 1033ms
     ✓ build throwing stops the landing and removes the throwaway checkout 347ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 28114ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 621ms
     ✓ names each net-new and worsened finding in the log and the JSON 427ms
     ✓ fails on a net score rise with no net count change 483ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 406ms
     ✓ treats a net score at or below 0.001 as float noise 424ms
     ✓ passes when the change only resolves findings 566ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 492ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 528ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 404ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 399ms
     ✓ exits 4 on a dropped net field instead of silently passing 414ms
     ✓ exits 4 on no summary instead of silently passing 423ms
     ✓ exits 4 on output that is not JSON instead of silently passing 430ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 765ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 597ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 596ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 624ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 631ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1370ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 531ms
     ✓ explicit globs can select ignored prose and nested checkout files 318ms
     ✓ exits 6 on a vale runtime error 304ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 348ms
     ✓ fails when vale sync cannot restore the required styles 651ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 304ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 348ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 399ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 339ms
     ✓ --target=main refuses a change to an audit template's project section only 402ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 350ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 449ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 495ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 22025ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 490ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 631ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 307ms
     ✓ retries a failed create once, and exits 5 when it fails twice 342ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 562ms
     ✓ exits 6 when the created PR's base is not --base 515ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1042ms
     ✓ refuses merged entry when current feature evidence cannot be read 495ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 410ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 548ms
     ✓ exits 1 with found=false when there is none 655ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 319ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 672ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 417ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 352ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 366ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 351ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 304ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 305ms
     ✓ updates when the repo cannot be resolved 339ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 345ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 319ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 366ms
[feat/test d1a4245] gate
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (107 tests) 25872ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 1101ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 450ms
   ✓ progress inspection (11)
     ✓ edits by verified comment id through each existing transport 571ms
     ✓ seals unavailable or unstable representation evidence 363ms
     ✓ uses accepted final preflight eligibility without provider atomicity 313ms
     ✓ rejects marker preserving external edits 306ms
     ✓ returns owned comment identity and stable representation evidence 372ms
     ✓ selects newest created comment across complete pages 416ms
   ✓ github client (8)
     ✓ posts the body as JSON on stdin and returns the comment URL 476ms
     ✓ hands gh BKIT_GH_TOKEN as GH_TOKEN when it is set 485ms
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 409ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 352ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 355ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 532ms
     ✓ fetches the issue and its comments as GitHub returns them 540ms
     ✓ github fetch marks a closed issue terminal and an open one not 736ms
   ✓ postCommentOnce (11)
     ✓ reuses original section time without changing duplicate identity 417ms
     ✓ caches exact engine source with available progress identity 403ms
     ✓ keeps original body identity separate from time and changed output 482ms
     ✓ reuses matching invocation state without adopting foreign ownership 497ms
     ✓ invalidates missing corrupt and unsupported progress cache 1034ms
     ✓ contains cache read and write failures as standalone degradation 512ms
     ✓ uses legacy receipts and contains receipt failures 1091ms
     ✓ records an engine-action row and skips the same key + body on a re-run 630ms
     ✓ a recent identical comment counts as done (the final close comment) 748ms
     ✓ a failed post reports done false with the reason and never leaks a token 821ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 931ms
   ✓ board move (Projects v2) (3)
     ✓ looks up issue, board and Status option, adds the item, sets the option 497ms
     ✓ a board the token cannot see is scope 627ms
     ✓ an HTTP 403 from gh is scope 678ms
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 742ms
     ✓ github: no block, no blockers and no further reads 624ms
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ github: a recent comment carrying the same marker hash is done 385ms
     ✓ a different marker hash posts 434ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 418ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 27566ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 2444ms
     ✓ a foreign commit made mid-run never reaches the remote 2322ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 3485ms
     ✓ push from a level local dev is a plain push 2444ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 4043ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 2442ms
     ✓ two records on dev: each push selects its own FID's commits 4050ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1398ms
     ✓ close commit tree excludes foreign files 2148ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2787ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 29174ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1720ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1449ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1467ms
     ✓ does not fall back through a malformed later success receipt 842ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 699ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1132ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 821ms
     ✓ a gate that has not finished leaves no failed receipt 896ms
     ✓ the restore step leaves another worktree's .failed file alone 739ms
     ✓ a pending attempt whose process is gone is not treated as running 2470ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2079ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1128ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1473ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1691ms
     ✓ requires proof even when the pushed increment changes no files 1066ms
     ✓ ignores malformed receipts 831ms
     ✓ does not record a tracked tree 363ms
     ✓ does not record a untracked tree 355ms
     ✓ does not record a mutated tree 477ms
     ✓ does not record a committed tree 452ms
     ✓ records no proof for a failed gate or lighter gate 863ms
     ✓ requires integration proof when integration is declared 1059ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2141ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 910ms
     ✓ invalidates proof when the gate definition changes 817ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 497ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 69498ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1210ms
   ✓ preserves the requested event for selected-workflow verification 987ms
   ✓ requires selected other-workflow success at the exact pushed head 1464ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1322ms
     ✓ saves the failed job count without the capstone job 440ms
     ✓ a CI selection keeps the failed job names, capstone left out 942ms
     ✓ counts the capstone job when it is the only failed job 469ms
     ✓ saves no failed job count when no job failed 434ms
     ✓ filters branch and PR discovery by configured workflow and exact head 622ms
     ✓ freezes explicit workflow run attempt and all failed job pages 394ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 990ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1354ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 360ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 367ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 343ms
     ✓ rejects a workflow result count smaller than its returned records 460ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 815ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 953ms
     ✓ checks the named repository base and fails closed on missing evidence 450ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 478ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 483ms
     ✓ rejects MCP capstone jobs belonging to another run 660ms
     ✓ --fetch refreshes origin/<branch> before gating 337ms
     ✓ --validated carry-forward (17) (6)
       ✓ the validated sha's own CI still has to be green (failed -> 12) 305ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 454ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 654ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1066ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 588ms
     ✓ a failed re-trigger push names the cause in the log 881ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 865ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1071ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 607ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 613ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 556ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 349ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 666ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 636ms
     ✓ CLI: verdict JSON, body scan, exit codes 520ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 346ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 726ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 893ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1024ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 902ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 343ms
     ✓ re-trigger on dev only uses the record of its own FID 412ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 456ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 470ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1224ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 553ms
       ✓ without --repo no call gains a --repo flag 621ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2062ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 431ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 402ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 318ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 441ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 349ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 387ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 419ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 730ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 756ms
     ✓ debug: a failure test run is a failed run 1174ms
     ✓ debug: a timed_out test run is a failed run 881ms
     ✓ debug: a startup_failure test run is a failed run 816ms
     ✓ debug: a test run still in progress or cancelled is not returned 779ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 868ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 768ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1390ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 413ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 554ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 618ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 613ms
     ✓ --file and --step go together 527ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3054ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 552ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 621ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 575ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 647ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 715ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 632ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 660ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 679ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 635ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 16784ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ linear with no key configured: a bare key names no issue, with a hint naming bkit.tracker.linear.team 308ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 863ms
   ✓ bkit fids resolve (12)
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 301ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 13039ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 528ms
     ✓ keeps each context's own section banner and drops every other context's 1131ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 505ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 315ms
     ✓ --base narrows the range to the commits after a group's start sha 338ms
     ✓ diff from a group start covers only the group's commits 426ms
     ✓ an empty range writes a one-line note and zero numbers 304ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 506ms
     ✓ --reset-log empties the step's clamp log before the record lands 624ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 364ms
     ✓ whole: nothing omitted and no copy kept 337ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 385ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 329ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 660ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 621ms
     ✓ context diff without --base leaves out an unpushed local dev commit 388ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 24031ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 413ms
     ✓ leaves out bkit bookkeeping records while keeping source and non-bookkeeping docs 330ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 448ms
     ✓ snapshotting leaves the index and working tree as they were 391ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 472ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 482ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 367ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 1447ms
     ✓ counts files committed since --base 911ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 765ms
     ✓ runs nothing and exits 0 when no file changed 508ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 522ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 983ms
     ✓ runs the --fallback gate even when no file changed, as it did before 716ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 449ms
     ✓ exits 4 when the gate could not run 830ms
     ✓ changed-since exits 81 with the holder read from the status file 1613ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 795ms
     ✓ exits 1 when the gate exits 75 and writes no status file 1007ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 1264ms
     ✓ lists the same file when it is left uncommitted 928ms
     ✓ leaves out a file only the previous step's own commit touched 985ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 958ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1030ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 887ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1097ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1120ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 23431ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 1302ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 742ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 487ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 406ms
     ✓ completes missing subagent attribution before a real append 421ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 484ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2588ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 504ms
     ✓ resolves a pending ledger intent after its invocation is stale 569ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 417ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 302ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 8245ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1355ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1733ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 397ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1483ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 11276ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 1429ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 1636ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 1597ms
     ✓ never touches the main checkout and never pushes its local dev commits 1673ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 631ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1609ms
     ✓ a refused dev push is logged, never fails the close 1915ms
     ✓ an unreachable remote is logged, never fails the close 505ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (18 tests) 15003ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 1002ms
     ✓ a failing file absent at the base commit is the branch's 491ms
     ✓ an undeclared bkit:test:file reads unknown 455ms
     ✓ a failed base install reads unknown and removes the worktree 494ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 758ms
     ✓ copies the worktreeCopy entries into the base checkout 708ms
     ✓ a base file run that writes no report reads unknown 698ms
     ✓ a missing required flag is a usage error 349ms
     ✓ a passing CI run at the exact base sha settles none without a local run 445ms
     ✓ a CI run that cannot settle the base falls back to the local run 4272ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1004ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 735ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 724ms
     ✓ the base test run does not inherit the hooks-off git config 691ms
     ✓ adopt follows the run's runtimeWorktrees 1373ms
     ✓ worktreeInstall off reads unknown 323ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 13737ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 938ms
     ✓ requires a provider only for installed OpenCode agents: true 807ms
     ✓ exits 0 on a minimal consumer (no crash) 839ms
     ✓ prints [bkit-doctor] log prefix 843ms
     ✓ prints Payload roots line (WS5-T1) 838ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 1002ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 779ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 782ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 531ms
     ✓ writes zero files (purely read-only — write-set assertion) 525ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 521ms
     ✓ reports opencode as absent when .opencode/ does not exist 544ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 724ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 540ms
     ✓ keeps singular provider: format when only one provider installed 555ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 1149ms
     ✓ marks the active provider with (active) label in doctor output 848ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 8453ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 943ms
     ✓ workflow progress command wiring progress specialized completion producers 4173ms
     ✓ workflow progress command wiring progress gate only completions 497ms
     ✓ progress excludes noncompletions 1561ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (145 tests) 11490ms
   ✓ bkit decisions counts (38)
     ✓ counts prints gateRerun false when an item stands beside the loop question 404ms
     ✓ Try again is offered for every base verdict 540ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (104 tests) 9033ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 375ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 594ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 5151ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 333ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1341ms
     ✓ runGit names ENOBUFS when output passes the limit 1052ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 937ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 5788ms
   ✓ compliance grader — git-diff boundary (no-mirror-edit) (5)
     ✓ flags a .claude/agents/ mirror edit in a real git diff 338ms
     ✓ does NOT flag a .bkit/core/workflows/ edit (canonical source, not a mirror) 325ms
     ✓ flags a .cursor/commands/ mirror edit 440ms
     ✓ returns empty violations when diff has no mirror files (ground truth: empty diff paths) 347ms
     ✓ realGitAdapter diffPaths returns POSIX paths starting with the dir prefix 316ms
   ✓ compliance grader — skip-ci-not-head boundary (2)
     ✓ flags ship phase when HEAD carries [skip ci] (ground truth: real git log) 305ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 450ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 1091ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 1100ms
     ✓ without --phase grades, writes no rows and says so 811ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (44 tests) 4351ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 497ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 965ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 366ms
     ✓ challenge gate without --base sizes only the branch's own lines 434ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (55 tests) 4863ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 306ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 533ms
     ✓ is null when first is not an ancestor of last, or either is missing 306ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2649ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (154 tests) 33490ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 384ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 338ms
     ✓ path containing a space is staged and committed 367ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 336ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 338ms
     ✓ --mode=stage stages the sweep but creates no commit 408ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 879ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 445ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 408ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 432ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 431ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 376ms
   ✓ bkit ledgers commit --path (5)
     ✓ commits the named path alone, leaving every other change in the tree 394ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 312ms
     ✓ a path outside the checkout exits 6 with nothing committed 305ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 517ms
     ✓ --path records its commit on the run's record, like every other commit mode 490ms
     ✓ a recorded ledger commits only the rows the run appended 698ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 810ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 686ms
     ✓ commitBookkeeping refuses when a recorded path changed 414ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 515ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 612ms
     ✓ under --mode=commit counts the squashed paths as something to commit 557ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 366ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 382ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 455ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 423ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 432ms
     ✓ a source file in the range: exit 7, path listed 372ms
     ✓ another FID's plan file in the range: exit 7 338ms
     ✓ from not an ancestor of to: exit 7 312ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3116ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 539ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 317ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 410ms
     ✓ the correction-events file has mode 0600 384ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 433ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 3948ms
   ✓ publication ownership lock (4)
     ✓ reclaims only a proven dead matching process identity 362ms
   ✓ bkit locks release (6)
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 315ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 2813ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (54 tests) 3391ms
   ✓ bkit tasks currency (6)
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 312ms
     ✓ currency emits no hunk outside the matched set 355ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 381ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 3712ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2676ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 905ms
     ✓ validates adapted legacy and fallback context through the same receipt path 353ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1905ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 2092ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 2336ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 563ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 1084ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 766ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 763ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 683ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (55 tests) 402ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (356 tests) 599ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 2313ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 563ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 543ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > reports conflict when consumer drift detected (does NOT overwrite)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > creates new files that do not yet exist on disk
[bkit-upgrade] upgrade: .claude/agents/bkit-new.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > dry-run does not write files but reports what would change
[bkit-upgrade] [dry-run] upgrade: .claude/agents/bkit-foo.md

 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 223ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] upgrade: .claude/agents/bkit-update.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] conflict: .claude/agents/bkit-conflict.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-TN9H1V/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 289ms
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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 154ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 126ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (21 tests) 166ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 189ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 132ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 72ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 98ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 78ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 46ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 52ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 50ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 58ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 41ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 31ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 7ms

 Test Files  67 passed (67)
   Affected  67 of 249 test files (related to 12 files)
      Tests  4827 passed (4827)
   Start at  19:30:49
   Duration  407.78s (tests 99%, import 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1102-ledgers-summaries-good/build-holistic-gate-4.log.reports/vitest-73850.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts .bkit/core/engine/commands/comply.integration.test.ts .bkit/core/engine/commands/comply.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/audit-report.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/ledgers/telemetry.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 2233ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 475ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 453ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (308 tests) 591ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 428ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 343ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 86ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 38ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (55 tests) 4680ms
   ✓ runLines (5)
     ✓ counts deleted lines into changed 339ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 446ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2747ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (11 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 11ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 5556ms
   ✓ compliance grader — git-diff boundary (no-mirror-edit) (5)
     ✓ flags a .claude/agents/ mirror edit in a real git diff 336ms
     ✓ does NOT flag a .bkit/core/workflows/ edit (canonical source, not a mirror) 341ms
     ✓ flags a .cursor/commands/ mirror edit 320ms
   ✓ compliance grader — skip-ci-not-head boundary (2)
     ✓ flags ship phase when HEAD carries [skip ci] (ground truth: real git log) 313ms
     ✓ does NOT flag non-ship phases even with [skip ci] HEAD 333ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 473ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 1194ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 926ms
     ✓ without --phase grades, writes no rows and says so 802ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (154 tests) 24301ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 427ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 373ms
     ✓ path containing a space is staged and committed 353ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 338ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 399ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 350ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 828ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 366ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 326ms
     ✓ --path records its commit on the run's record, like every other commit mode 370ms
     ✓ a recorded ledger commits only the rows the run appended 582ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 760ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 527ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 338ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 347ms
     ✓ under --mode=commit counts the squashed paths as something to commit 395ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 308ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2241ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 364ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 308ms

 Test Files  11 passed (11)
      Tests  655 passed (655)
   Start at  19:37:38
   Duration  24.90s (tests 94%, import 3%, transform 2%, setup 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1102-ledgers-summaries-good/build-holistic-gate-4.log.reports/vitest-9400.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/comply.test.ts .bkit/core/engine/commands/comply.ts .bkit/core/engine/commands/workflow/audit-report.test.ts .bkit/core/engine/commands/workflow/audit-report.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/run-facts.ts
Found 0 warnings and 0 errors.
Finished in 325ms on 7 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/comply.test.ts .bkit/core/engine/commands/comply.ts .bkit/core/engine/commands/workflow/audit-report.test.ts .bkit/core/engine/commands/workflow/audit-report.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/run-facts.ts dist/commands/comply.js dist/commands/workflow/audit-report.js dist/commands/workflow/ledgers.js dist/commands/workflow/run-facts.js scripts/harvest/bkit-harvest.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
