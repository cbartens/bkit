
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts dist/commands/workflow/challenge.js dist/commands/workflow/ledgers.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts dist/commands/workflow/challenge.js dist/commands/workflow/ledgers.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 345894ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1699ms
     ✓ install --claude does not write Serena or graphify examples 1721ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1010ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 1096ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1181ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1127ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 3848ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 3738ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3731ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 6372ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 7480ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 6461ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1083ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 5162ms
     ✓ an adopted copy of every template survives upgrade and check 5493ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 5113ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 5669ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1820ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 7381ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4140ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 3164ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3867ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 5735ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 3978ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 4264ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 6786ms
     ✓ branded script migration is idempotent and dry-run writes nothing 6772ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 4425ms
     ✓ a dry-run hook and CI token migration writes nothing 2118ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5689ms
     ✓ a second check-name migration writes nothing 4849ms
     ✓ a dry-run check-name migration writes and moves nothing 2316ms
     ✓ a second Vale migration and a dry run write nothing 5564ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 5280ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 5742ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 6001ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 4165ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 4193ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 4277ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 3399ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 3950ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 4958ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 3567ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 5411ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 7369ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 5987ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 3607ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 573ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 781ms
     ✓ passes -w when the consumer is a pnpm workspace root 692ms
     ✓ starts the package runner for the install and the re-exec 1405ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 591ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 4776ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 5751ms
     ✓ migrates legacy ownership without changing project text or core ownership 6392ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 4319ms
     ✓ previews project document migration without mutating the checkout 2272ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 4011ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2808ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2697ms
     ✓ install names the missing root lint-staged config under its own log prefix 2323ms
     ✓ check names the missing root lint-staged config under its own log prefix 2477ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2393ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2731ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2749ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2598ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2565ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 5318ms
     ✓ upgrade names each retired entry it removed 2637ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2803ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 5897ms
     ✓ upgrade over a contained settings file changes only the retired line 3050ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 4530ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 8797ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 13686ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 3627ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 3428ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 3422ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 3451ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 12409ms
     ✓ area migration runs with no tracker and with adoption declined 6698ms
     ✓ customised local guides forms and project rules survive upgrade 3497ms
     ✓ resolved migration repeats with identical repository bytes 4889ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 392002ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 4098ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 25647ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 2460ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 2151ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1948ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 2078ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 2813ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3815ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1607ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1148ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 732ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1157ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1558ms
     ✓ design installs dependencies like build and debug 1152ms
     ✓ plan installs dependencies like build and debug 1142ms
     ✓ design stops on a failed install (5) 1650ms
     ✓ plan stops on a failed install (5) 1227ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1185ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1443ms
     ✓ fails without minting when origin cannot be reached 323ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1145ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1401ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2975ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 6026ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 5286ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 3905ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3526ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 3370ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 4753ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3798ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2589ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2621ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2632ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2754ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 4004ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3590ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3576ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 4158ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3701ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3363ms
     ✓ build: a leftover in a path with a space is set aside 3695ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 3239ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 4391ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 6017ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 5497ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 4971ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 5690ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 4252ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 3892ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 4723ms
     ✓ build: restoring a file over a fully saved directory succeeds 3653ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 3194ms
     ✓ build: saves an ignored submodule commit alone 7766ms
     ✓ build: saves an ignored submodule commit beside a source edit 6639ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 7670ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 4537ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 4996ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2861ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2478ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 3037ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2643ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 3583ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2822ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2847ms
     ✓ build: honors a stable excludes file with different case in the config 2783ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1913ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2673ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 3654ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2710ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2784ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2428ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3735ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2602ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2950ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2277ms
     ✓ build: a submodule with a changed commit survives resume 5555ms
     ✓ build: a submodule with an inner edit survives resume 4989ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 4296ms
     ✓ build: a staged edit outside the record never rides into the carry commit 8061ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 6959ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 5419ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 5484ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 763ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 3328ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 3488ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 3331ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 3953ms
     ✓ commits leftovers when a copy entry points outside the checkout 3465ms
     ✓ never commits the entries setup copies in from the main checkout 3413ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 3282ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1808ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1907ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 2019ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1823ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 2178ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 2090ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 2167ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2639ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 3114ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1119ms
     ✓ leaves a clean worktree's history alone 2917ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3343ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3845ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 3633ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 4445ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 4344ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 5022ms
     ✓ does not mark a resumed worktree it did not create 2007ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1589ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 937ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 697ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 520ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 492ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 910ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1840ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2506ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1320ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (253 tests) 422347ms
   ✓ bkit workflows start (19)
     ✓ warns when the previous run for this fid was holey 679ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1693ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 354ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 382ms
     ✓ writes no limits for a workflow with no ask point 389ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 346ms
     ✓ start records the chat that runs the workflow (4)
       ✓ writes one session row per chat; a resume in the same chat adds none 385ms
       ✓ a new run in the same chat gets its own session row 413ms
       ✓ writes none outside Claude Code 351ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 408ms
     ✓ opens the next run after a finished one, and after another workflow's run 373ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 476ms
     ✓ design / plan / build / debug book in the current worktree 492ms
     ✓ refuses when the lock is live, writing no row 317ms
     ✓ --lock-held checks the lock is ours 578ms
     ✓ rejects an unknown workflow 314ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 429ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 619ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 330ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 347ms
     ✓ an OPEN decision of an earlier run never resurfaces 393ms
     ✓ an OPEN decision mid-build prints its header fields 350ms
     ✓ openDecision carries the Gate header 315ms
     ✓ openDecision carries the Source changed header 322ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 306ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 623ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 300ms
     ✓ openDecision gate is null without the header 337ms
     ✓ openDecision gate ignores a Gate line below the header 337ms
     ✓ reads Test attempt from a tests pause 313ms
   ✓ bkit workflows fail (48)
     ✓ writes workflow-failed, releases its lock, and reports no handover 609ms
     ✓ writes no row when status.jsonl does not exist 490ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 443ms
     ✓ aborts a rebase only when one is in progress 1145ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 857ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 996ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 645ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2017ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 581ms
     ✓ --max-exceeded says a handover is due without any sentinel 535ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 399ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 588ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 626ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 315ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 414ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 552ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 495ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 486ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 842ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 385ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 580ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 438ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1724ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1957ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 900ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 734ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 572ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 686ms
     ✓ skips an error file in the log folder that is a directory 569ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 698ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 799ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 839ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 374ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 443ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 432ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 476ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 332ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 369ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 339ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 316ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 497ms
     ✓ bkit workflows fail treats an empty --next-step as absent 390ms
     ✓ a debug run in SOAK mode always needs a handover 490ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 983ms
       ✓ counts subagents of an earlier chat the run's session rows name 976ms
       ✓ records no context block, and still closes, outside a Claude Code session 925ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 781ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 793ms
     ✓ records ending held and publish false on the workflow-done row 860ms
     ✓ defaults the close row to ending done 886ms
     ✓ refuses an unknown ending 341ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 842ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 684ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 681ms
     ✓ always writes the telemetry, whatever the runtime 767ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 602ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 705ms
     ✓ an unwritable stats path is logged and never fails the close 712ms
     ✓ appends the completeness row before the workflow-done row 723ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 801ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 823ms
     ✓ writes one completeness row per close 1607ms
     ✓ leaves out the previous run's rows that share a second with this run's start 720ms
     ✓ still closes when the completeness check throws 906ms
     ✓ still closes when the completeness row write throws 824ms
     ✓ ship: run.pr, size of the squash commit, and coverage 917ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1161ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 820ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 728ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1129ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1024ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1265ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1067ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 924ms
     ✓ --record-step writes the close step's row before workflow-done 621ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 730ms
     ✓ --number without --outbox is a usage error 594ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 996ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1028ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1082ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1356ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 724ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 450ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 381ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2396ms
     ✓ --flush with nothing to record commits and pushes nothing 1203ms
     ✓ --flush carries the named worktree's logs into the dev commit 2387ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3576ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3624ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3866ms
     ✓ closePr titles the PR by the record it carries 3540ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17708ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5103ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5380ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3857ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 4328ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 4544ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 5427ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 5582ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6716ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 17619ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4415ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 5035ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 7992ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 4487ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 4870ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 4659ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 4176ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 4518ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3613ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 4117ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3657ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4935ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 5157ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 5247ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3597ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3155ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4742ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3083ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3223ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 956ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 774ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1061ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 863ms
       ✓ --ref, no push → route stop, no message 530ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1133ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2868ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3568ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2880ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3826ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 5499ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 6127ms
     ✓ --push on dev never carries a row whose references name another feature 5297ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 4643ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 6655ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2695ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1342ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3338ms
     ✓ preserves unlanded file deletions and ledger additions on close 6434ms
     ✓ preserves dirty work and uncertain branch evidence during close 6744ms
     ✓ preserves a local feature ref changed after its cleanup proof 6204ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3476ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2681ms
     ✓ a close that landed releases the lock 3424ms
     ✓ removes the worktree before it releases the lock 3230ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 4133ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15949ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 6536ms
       ✓ closePr refuses when the PR base is unknown 3699ms
     ✓ leaves a worktree no workflow created, and its branch, in place 3024ms
   ✓ bkit workflows promote (7)
     ✓ archives a changed canonical, then writes the highest draft as the canonical 393ms
     ✓ stamps the anchor from the runtime-resolved base commit 400ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 469ms
     ✓ promote copies the plan only 321ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 403ms
     ✓ names the branch, not the remote-tracking ref, in each URL 398ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 411ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 380ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 986ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 596ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1487ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 609ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 679ms
     ✓ a second run's record does not let this FID's close commit 689ms
     ✓ record is present after workflows close and before the push 1397ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3010ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3199ms
       ✓ a run closed by workflow-failed keeps no parked copy 2666ms
       ✓ a run closed by workflow-done keeps no parked copy 3075ms
       ✓ a FAILED run gets no row 3043ms
       ✓ a DONE run gets no row 2998ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2441ms
   ✓ bkit workflows input (10)
     ✓ a run with no issue holds the prompt alone 301ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 776ms
     ✓ --plan is appended when the file exists and skipped when it does not 430ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 553ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 910ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 852ms
     ✓ puts each --line after the summary, in flag order 847ms
     ✓ --summary prints the file and keeps a copy in --outbox 789ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 904ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 317ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 378ms
     ✓ a resumed start with another session keeps the run's first link 470ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 428ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (320 tests) 461380ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 1063ms
     ✓ rejects missing explicit and ambiguous existing branch selections 827ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1199ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1085ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 831ms
     ✓ a refused --continue carries git's own reason 1048ms
     ✓ --file records nothing for a refused rebase 858ms
     ✓ refuses a code conflict and aborts the rebase on the spot 869ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1355ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 774ms
     ✓ produces byte-identical output to merge=union 1814ms
     ✓ restores a trailing newline so the next append starts on its own line 1087ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 991ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1435ms
     ✓ refuses a union that leaves a line which is not JSON 976ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1195ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1682ms
     ✓ refuses a lockfile whose regenerate command fails 1130ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1693ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1635ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1386ms
     ✓ refuses and aborts when both sides changed the hand-written region 959ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1356ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1339ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1727ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1156ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1442ms
     ✓ refuses and aborts when a side deleted the install record 1126ms
     ✓ refuses a conflicted doc the repo's script does not list 740ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 755ms
     ✓ removes a stale sentinel when the rebase succeeds 856ms
     ✓ exits 4 when no rebase is in progress 400ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1637ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1132ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1018ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1414ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1274ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1346ms
     ✓ refuses another feature's plan log and names the rule in the reason 800ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 810ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 1001ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1032ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 736ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1072ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 812ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 866ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 702ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 955ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 975ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1025ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1372ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 682ms
       ✓ skips (12) with no anchor 556ms
       ✓ skips (12) when the base is unreachable in this clone 692ms
       ✓ skips (12) when nothing landed since the base 682ms
       ✓ runs (0) with the landed path count once dev moved 1225ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 568ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1163ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 789ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 982ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1636ms
     ✓ runs exactly one git push 1630ms
     ✓ --set-upstream records the upstream 972ms
     ✓ refuses with no branch checked out 644ms
     ✓ --mode=dev refuses a feature checkout 630ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1491ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2428ms
     ✓ --require-ci pushes as-is when dev has not moved 1031ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2071ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2638ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 693ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1300ms
     ✓ --mode=abort pushes when the branch has no open PR 1090ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 883ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 612ms
     ✓ --open-pr carries the MCP answer and skips gh 813ms
     ✓ --mode=abort on dev pushes plainly without probing 838ms
     ✓ rejects an unknown mode 500ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2568ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1328ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1814ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3652ms
     ✓ skip-ci HEAD on the replay is refused 1032ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2725ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3202ms
     ✓ a level local dev is a plain push, recording nothing extra 1594ms
     ✓ a record with no commits pushes nothing 1115ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 704ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1643ms
     ✓ a rewritten branch is refused, never forced 1173ms
     ✓ refuses dev and main with exit 21 and pushes nothing 815ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1447ms
     ✓ refuses a detached HEAD (exit 5) 695ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1271ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1257ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1128ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1819ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 649ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1597ms
     ✓ an up-to-date branch is a no-op 951ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1495ms
     ✓ a fetch that fails exits 10 612ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 784ms
     ✓ scan-diff still reports a new skip when its test … 773ms
     ✓ scan-diff reports a skip moved onto a different t… 763ms
     ✓ scan-diff does not cancel a skip moved between am… 725ms
     ✓ scan-diff does not spend an unchanged duplicate t… 760ms
     ✓ scan-diff recognizes a renamed test file 829ms
     ✓ scan-diff recognizes a suite moved into a differe… 831ms
     ✓ scan-diff does not let unrelated additions hide a… 846ms
     ✓ scan-diff attributes deletion to its old test ins… 727ms
     ✓ scan-diff consumes each moved assertion once and … 881ms
     ✓ scan-diff does not match identical assertions fro… 930ms
     ✓ scan-diff does not match the same leaf test name … 935ms
     ✓ scan-diff does not match a same-named test with d… 865ms
     ✓ scan-diff does not match a same-named test with c… 822ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 904ms
     ✓ --paths with no match exits 1 1053ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 556ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1799ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1779ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 1520ms
     ✓ --marker reads a diff over 1 MiB 1477ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1396ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 1386ms
     ✓ scan-diff finds an added skip 1397ms
     ✓ scan-diff ignores a skip predating the base 1593ms
     ✓ scan-diff reports a disabled test with its line 1366ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1007ms
     ✓ scan-diff ignores a removed comment in a test file 1258ms
     ✓ scan-diff ignores an assertion moved within the file 1325ms
     ✓ scan-diff still reports a removed assertion 1159ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1171ms
     ✓ scan-diff finds an added pytest mark skip 1380ms
     ✓ scan-diff finds an added unittest skip 1334ms
     ✓ scan-diff finds an added bare skip call 1263ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1360ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1119ms
     ✓ scan-diff ignores an assertion whose expectation changed 1175ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 945ms
     ✓ scan-diff reports a deleted test file 958ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 922ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 2280ms
     ✓ a title that already carries the marker is left alone 1805ms
     ✓ with no open PR: pushes the marker commit and edits no title 2180ms
     ✓ a re-run is deduped: no second marker commit 2547ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 2456ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 784ms
     ✓ --title-set skips gh entirely 1423ms
     ✓ refuses dev and main (exit 21) 727ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 3840ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 7167ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2982ms
   ✓ branches sync feature reconciliation (16)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 6784ms
     ✓ continues only the explicitly recorded target through the public merge command 3817ms
     ✓ fetches the unseen feature head before classifying the base 2381ms
     ✓ fast forwards the feature before either base path is chosen 5454ms
     ✓ merges divergent feature tips without rebasing either side 3252ms
     ✓ continues the feature merge before starting a dev merge 4811ms
     ✓ publishes local code with a CI running head before bookkeeping 5357ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6103ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3841ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2569ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1909ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3951ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1847ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2261ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3318ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 1930ms
   ✓ branches sync (34)
     ✓ Path A when origin/dev is an ancestor of HEAD 735ms
     ✓ Path B once dev moved; --head checks a given commit 1084ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1143ms
     ✓ --merge-docs merges dev when docs/ is behind 1416ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1328ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1967ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1865ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1664ms
     ✓ --merge-docs skips an empty bkit:generate script 1758ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1468ms
     ✓ --merge-docs never merges on dev itself 1346ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 2079ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1891ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1705ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 2870ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 1905ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 4714ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 4278ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 5553ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 3412ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 3641ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3260ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2118ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2579ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1800ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 864ms
     ✓ exits 10 when the fetch fails 759ms
     ✓ refuses --merge-docs with --head, and an unknown --head 921ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2000ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1942ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 1779ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 1242ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2 1082ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 5411ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1473ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2260ms
     ✓ a failed install stops ship (16) 1697ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1683ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1474ms
     ✓ exits 10 when the fetch fails 1228ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 918ms
     ✓ preserves unlanded file type changes in the shared landed comparison 981ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1907ms
     ✓ names only the file whose branch version never reached dev 1764ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1725ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1924ms
     ✓ a path under a directory named : that dev never touched is not reported landed 822ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 530ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 721ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3593ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 3450ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2875ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2871ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 6015ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 7676ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 978ms
     ✓ local: names unpushed dev as the cause when the branch carries it 2059ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 2125ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 4010ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 3521ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2401ms
     ✓ uses tree entry equivalence for design and plan land cleanup 11729ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 3576ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3581ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2849ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1707ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4929ms
     ✓ land removes the worktree when only the copied .env is untracked 4453ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 3509ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3738ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 5930ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 4028ms
     ✓ landPr refuses a main-based PR without retrying 1136ms
     ✓ landPr refuses when the PR base is unknown 1146ms
     ✓ PR not open (closed): stops (17) at once, no retry 1638ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1528ms
     ✓ --attempt names the merge round in a fix commit 1513ms
     ✓ commits a rewritten and a deleted tracked file 1067ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 859ms
     ✓ reports undeclared and runs nothing with no scripts 797ms
     ✓ reports undeclared and runs nothing with an empty script 780ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1225ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1316ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 861ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 1144ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 1019ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 1089ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 1220ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 565ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 648ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (53 tests) 191590ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 2050ms
     ✓ isolates two overlapping executed gates sharing requested output paths 3437ms
     ✓ keeps a queue-only contender from changing another gate's evidence 3137ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 3835ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5792ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3059ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1673ms
     ✓ uses tested on a local formal row with no source discriminator 4437ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 9527ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 6392ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 8878ms
     ✓ diagnostic comparison runs each unchanged failed file once 2764ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2090ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1306ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 2136ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1998ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 4008ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1847ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 8079ms
     ✓ does not attribute a later report generation to the original suite 3923ms
     ✓ compares distinct classes in one file with one runner invocation 3692ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 8523ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2260ms
     ✓ keeps gate generations separate across resume and reused log retries 5075ms
     ✓ recognizes passing reports and custom logs by captured provenance 3177ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 8740ms
     ✓ rejects source edits and unsafe generated output claims 13026ms
     ✓ invalidates passing observations when source or capture changes during comparison 8474ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1201ms
     ✓ a failing file absent at the base commit is the branch's 745ms
     ✓ no JUnit report reads unknown 320ms
     ✓ an undeclared bkit:test:file reads unknown 633ms
     ✓ a failed base install reads unknown and removes the worktree 774ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 941ms
     ✓ copies the worktreeCopy entries into the base checkout 1124ms
     ✓ no origin/dev ref reads unknown 427ms
     ✓ a base file run that writes no report reads unknown 1047ms
     ✓ a missing required flag is a usage error 305ms
     ✓ a passing CI run at the exact base sha settles none without a local run 703ms
     ✓ a CI run that cannot settle the base falls back to the local run 5660ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1084ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 980ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1009ms
     ✓ the base test run does not inherit the hooks-off git config 984ms
     ✓ adopt follows the run's runtimeWorktrees 1668ms
     ✓ worktreeInstall off reads unknown 424ms
     ✓ preserves pinned plain base numbers and nested-report case order 4088ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 4455ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 10947ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 6320ms
     ✓ refuses to overwrite a symlink target at --out 4646ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 2581ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 5184ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (294 tests) 148860ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 343ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 549ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3074ms
     ✓ requires nonempty unfenced reviewer sections 538ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 747ms
     ✓ requires local evidence for the Build producer named by its clamp log 907ms
     ✓ finishes validated CI evidence rounds without local clamp records 565ms
     ✓ finishes a CI round only with its own failed job count 559ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 515ms
     ✓ done --group writes group on the row 400ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 665ms
     ✓ carries extra fields, parsed as JSON when they are JSON 460ms
     ✓ reports a failed commit with exit 8 without writing the row 1317ms
     ✓ a failed commit leaves no row staged in the index 1360ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1322ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 873ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 973ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 862ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1149ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 383ms
     ✓ --ref reads the status file as committed on that ref, not from disk 407ms
     ✓ --ref exits 3 when the ref does not carry the status file 433ms
     ✓ fails on a placeholder left in the artifact 400ms
     ✓ fails when the row's verdict differs from the artifact's 425ms
     ✓ fails when the row does not list the artifact, or carries another attempt 407ms
     ✓ fails on a missing artifact 413ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 413ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 331ms
     ✓ fails a run-tests row missing its scope, and an empty scope 527ms
   ✓ bkit steps finish (31)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 535ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 424ms
       ✓ keeps derived text out of comment bodies and commit descriptions 506ms
       ✓ rejects overlapping artifact roles after attempt expansion 301ms
       ✓ rejects filesystem aliases across authored and derived roles 354ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 491ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 337ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 591ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 828ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 520ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 679ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 975ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 747ms
     ✓ --post needs --number; without --post there is no tracker key 351ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 468ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 777ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 541ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 341ms
     ✓ --attempt-of checks the row carries the derived counter 395ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1117ms
     ✓ writeStepRow refuses when a recorded path changed 1243ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 618ms
     ✓ writeStepRow appends its commit sha to the record 1066ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1482ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 553ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 968ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 878ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 954ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 403ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 958ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 947ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 878ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 521ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1325ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 566ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 639ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 697ms
     ✓ the tests step's finish passes its own group's and taken-over tests 936ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 508ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 507ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 438ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 592ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 588ms
     ✓ the refusal names the recorded baseline to restore 530ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 1097ms
     ✓ refuses a later code step that changes a BLOCKED change again 960ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 958ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1722ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 604ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 946ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 1038ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 499ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 664ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 590ms
     ✓ the same contradicted finish run again adds no second task or row 837ms
     ✓ exit 11 adds a takeover while the owning task is open 608ms
     ✓ a mixed refusal names both tests and words the problem for each kind 742ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 720ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 601ms
     ✓ preserves the baseline blob in a legacy additive change record 569ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1079ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 1223ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1046ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 864ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 492ms
     ✓ refuses a --field changedTests on a step finish 339ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 536ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 875ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 850ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1105ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 703ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 1124ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 427ms
     ✓ does not count an artifact the run found committed when it started 722ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 379ms
     ✓ commits a package.json change outside bkit.workflows 589ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1139ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1742ms
     ✓ the gaps-remediate and holistic steps build the output too 2150ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 1178ms
     ✓ an empty bkit:generate script counts as undeclared 932ms
     ✓ a step that is not a code step never runs bkit:generate 957ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1524ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1547ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1668ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 2139ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1805ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1936ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 928ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 2075ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1898ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1671ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1839ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2901ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1110ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1174ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 910ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1149ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 951ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1023ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 907ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1920ms
     ✓ refuses steps done for build-plan-tests in the build workflow 434ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 3694ms
     ✓ refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan 757ms
     ✓ allows steps finish build-plan-tests in an unenforced repo when an open test is missing or newly added, and refuses once all open tests have non-missing baselines 2076ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests) 131813ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2426ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 312ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 340ms
     ✓ expires a persisted helper when the Darwin boot session changes 356ms
     ✓ expires conservatively for unreadable Darwin identity null 375ms
     ✓ expires conservatively for unreadable Darwin identity "" 378ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 355ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1668ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 493ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 498ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 511ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 518ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 692ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 494ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 669ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 453ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1031ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 677ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 531ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 549ms
     ✓ PASS is 0 failures with or without reports 745ms
     ✓ clears a previous attempt's reports before the gate runs 517ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 544ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 655ms
     ✓ a log under the outbox is named main-checkout relative in the record 701ms
     ✓ a log small enough is copied whole: not clamped, raw null 614ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 974ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 2050ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 970ms
     ✓ numbers runs within the workflow's active run and per step 1553ms
     ✓ tests run --file records the tested snapshot on its test-run row 805ms
     ✓ a FAIL test-run row records each failing case as file and name 715ms
     ✓ a PASS test-run row records no failed tests 1150ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 645ms
     ✓ without --file no row is written and the output carries row null 701ms
     ✓ preserves the formal result when local evidence capture is unavailable 1984ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1245ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 1031ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 463ms
     ✓ the nothing-to-run row records the tested snapshot 551ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 501ms
     ✓ an empty selection whose raw log cannot be written records no PASS 470ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2100ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1465ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2192ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1764ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1088ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1748ms
     ✓ changed-since refuses a sha that names no commit 345ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1065ms
     ✓ a deleted file that no file mentions passes and the log says so 626ms
     ✓ a failed importer search runs the whole check 1150ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1310ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1082ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1235ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 857ms
     ✓ a failing required push gate leaves the failed marker 688ms
     ✓ uncommitted code blocks the receipt until it is committed 1492ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1200ms
     ✓ only the required push gate records a receipt 845ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1008ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 501ms
   ✓ bkit tests red / green (57)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 707ms
     ✓ a planned test that passes is a vacuous gap, exit 1 554ms
     ✓ a planned test absent from a loaded report is a missing gap 732ms
     ✓ a file that fails to load is a red of kind red-not-loaded 854ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 775ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 346ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1458ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 1017ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 661ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1373ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 1018ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 904ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1514ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1347ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 719ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 967ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1315ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 820ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1020ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 1035ms
       ✓ a resumed tests red skips a taken-over entry 1285ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1225ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1458ms
     ✓ green: a passed-accepted test is already landed, not a gap 715ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 960ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 1125ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 1128ms
       ✓ green leaves a changed test the plan no longer names out of changed 1524ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 1530ms
       ✓ green lists a changed test when test-first is not enforced 520ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 972ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 830ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 957ms
     ✓ green: --group audits only that group's tasks 626ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 932ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 997ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 950ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1381ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 807ms
     ✓ green: lists each gap kind, with the runner output 835ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1258ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 490ms
       ✓ green clears an exception-only task from a human commit 388ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 798ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 775ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 747ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 652ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 615ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 944ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 615ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 723ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 818ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1976ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 1718ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 3241ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 2625ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 1393ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 107419ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 356ms
     ✓ adopts the main checkout even when called from a linked worktree 497ms
     ✓ design and plan in place on main are refused 457ms
     ✓ still adopts a cloud session branch whose upstream is main 378ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2219ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 571ms
     ✓ the adopted linked worktree holds the log directory 535ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 634ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2360ms
     ✓ says so when the adopted worktree has no hooks directory 1366ms
     ✓ does not report a ~ hooks directory that exists 1228ms
     ✓ names no package install for a missing hooks directory outside the checkout 1299ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 945ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1274ms
     ✓ may debug in place on dev 680ms
     ✓ adopts in place when the session is already on feat/{fid} 395ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1350ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1379ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1271ms
     ✓ a new run of the same FID rewrites startSha 2264ms
     ✓ a resume of the same FID reuses the record 2004ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2507ms
       ✓ drops a commit id that is not on the branch 2618ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2381ms
       ✓ writes an empty commit list when the run has no run-commits row 2407ms
       ✓ ignores a row from before the open run started 1989ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2572ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2767ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2474ms
       ✓ ignores the row on origin/dev when the run there is closed 2760ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2729ms
         ✓ wins over the row on origin/dev, which is then not needed 3252ms
         ✓ wins over the row in the checkout's own log while the run is open 2524ms
         ✓ still drops a commit id that is not on the branch 2750ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2383ms
         ✓ is ignored when it was parked for another workflow 2778ms
         ✓ is removed once the record is rebuilt 2621ms
         ✓ is removed when the live record already stands for the open run 2217ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1097ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1191ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1466ms
     ✓ a stale record without a lock is replaced 1580ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1170ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3816ms
     ✓ names inherited commits and ship recovery in the refusal 834ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1093ms
     ✓ ship names a missing feat branch 312ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1088ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 350ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 359ms
     ✓ fails with a fetch error when there is no origin to rebase onto 483ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 438ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 457ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 413ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 364ms
     ✓ never commits an entry only the main checkout's copy list names 401ms
   ✓ bkit worktrees remove (20)
     ✓ preserves a marked worktree with uncommitted changes and its marker 541ms
     ✓ tells a caller inside the removed worktree where to cd 471ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 1099ms
       ✓ preserves staged-only mode during landed cleanup 1186ms
       ✓ preserves staged-only type during landed cleanup 970ms
       ✓ preserves staged-only deletion during landed cleanup 1185ms
       ✓ removes landed staged content when both index and working contents are on dev 1244ms
       ✓ deletes the proved local and remote branch at their landed tips 1371ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1634ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2188ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2645ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 644ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 623ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 421ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 577ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1250ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 139453ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1516ms
   ✓ preserves the requested event for selected-workflow verification 1507ms
   ✓ requires selected other-workflow success at the exact pushed head 2049ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 2215ms
     ✓ saves the failed job count without the capstone job 665ms
     ✓ a CI selection keeps the failed job names, capstone left out 1347ms
     ✓ counts the capstone job when it is the only failed job 1165ms
     ✓ saves no failed job count when no job failed 677ms
     ✓ counts fallback evidence jobs without the capstone job 310ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 379ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1016ms
     ✓ freezes explicit workflow run attempt and all failed job pages 982ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1671ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1993ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 576ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 707ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 658ms
     ✓ rejects a workflow result count smaller than its returned records 972ms
     ✓ validates normalized fallback evidence against the requested identity 445ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 2209ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 2741ms
     ✓ checks the named repository base and fails closed on missing evidence 1501ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 1453ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 1346ms
     ✓ rejects MCP capstone jobs belonging to another run 2292ms
     ✓ --fetch refreshes origin/<branch> before gating 1052ms
     ✓ rejects a green run whose capstone concluded 'neutral' (12) 330ms
     ✓ exit 12 failed steps (10)
       ✓ bkit.testing.ciGenerated adds steps to the floor 316ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 419ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 306ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 308ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 939ms
       ✓ a source change past the validated head refuses (17) and names the path 635ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 710ms
       ✓ --validated without --month / --fid is a usage error (2) 366ms
       ✓ a validated sha that is not an ancestor refuses (17) 491ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 549ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 632ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1111ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 496ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1132ms
     ✓ a failed re-trigger push names the cause in the log 1366ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 2181ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3146ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1773ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 681ms
     ✓ gh-error: every poll errored 794ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1673ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1418ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 922ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 2376ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 2364ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 889ms
     ✓ CLI: verdict JSON, body scan, exit codes 2262ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 1601ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 572ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 616ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 709ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 658ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 562ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 2091ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 2409ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 2093ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1897ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 760ms
     ✓ re-trigger on dev only uses the record of its own FID 1172ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 1363ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 1298ms
   ✓ scanBody (8)
     ✓ passes a clean body, and a deliberate token in the SUBJECT (docs-only close) 337ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 732ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 436ms
     ✓ --squash-of gates the PR's squash commit; --capstone-only --record writes ship-merge-ci 368ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 323ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1436ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 362ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 508ms
       ✓ without --repo no call gains a --repo flag 641ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 3060ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 544ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 469ms
     ✓ refuses an unknown --reason 337ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 356ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 665ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 601ms
     ✓ CI_DEV refuses the slug "12;rm -rf" (exit 9) 306ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 684ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 801ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 587ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 811ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 940ms
     ✓ debug: a failure test run is a failed run 886ms
     ✓ debug: a timed_out test run is a failed run 906ms
     ✓ debug: a startup_failure test run is a failed run 1134ms
     ✓ debug: a test run still in progress or cancelled is not returned 776ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 812ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 802ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1725ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 346ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 712ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1137ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 1205ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 1137ms
     ✓ --file and --step go together 1064ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 5463ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 1239ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 1214ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 1094ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1276ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1501ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1233ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 1533ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 1432ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 1223ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 113718ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 23428ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 3256ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 4267ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 3842ms
     ✓ node — with no report path the test file is left as it was 24132ms
     ✓ bats — with no report path the test file is left as it was 4063ms
     ✓ node — with no report path the test file is left as it was 6090ms
     ✓ vitest — with no report path the test file is left as it was 4110ms
     ✓ a run naming files of two kinds is refused as a usage error 1985ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 2661ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1779ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 652ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 672ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 992ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 800ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30979ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (23 tests) 132618ms
   ✓ the planned-test lock across groups (7)
     ✓ a persisted cross-group code change remains readable by later steps and green 4212ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 2564ms
     ✓ blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 6674ms
     ✓ blocks a code step from reopening tests red with a committed steps done build-plan-tests row 7959ms
     ✓ blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven 8560ms
     ✓ blocks a code step from reopening tests red by forging a build-plan-verify loosened row before a committed code step 4992ms
     ✓ blocks a code step from reopening tests red with a crafted --plan file under logs/ 2830ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 2122ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 2060ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 3792ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 3904ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 4155ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 3280ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 3006ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 2462ms
     ✓ the code step's refusal identifies the recorded red to restore 1894ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 2965ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 6681ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 18793ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 9632ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 13751ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 4372ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 11952ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 188908ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 622ms
   ✓ Scenario 2 — advisory checklist: N triggers → exit 0, checklist rendered (6)
     ✓ runPostInstallCheck adds gh-mcp-token-unset-shell when BKIT_GH_TOKEN is unset 342ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 1446ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 1676ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 2429ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 1299ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 1274ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 1464ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 1535ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 1427ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 1447ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 1458ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 621ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 1341ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 1278ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 1308ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1341ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 571ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 548ms
     ✓ explicit `bkit help` prints the same usage and exits 0 555ms
     ✓ `bkit check --claude` (stray module flag) errors 784ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 1081ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 3117ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 2912ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 1897ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 3315ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 6974ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 5789ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 3617ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 4111ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 7580ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 7191ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 8545ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 3181ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 4321ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 7293ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 3284ms
     ✓ a --codex install tells the reader how to act on the private-key status 2886ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 2969ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 7403ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 4479ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 5310ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 9143ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 5405ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 5352ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 10359ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 5064ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 2855ms
     ✓ preserves the contents of a legacy managed document when reinstalling 2712ms
     ✓ registers an adopted starter without duplicating project rows 4134ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 4301ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 2320ms
     ✓ built package upgrade preserves customised maps and form copies 6123ms
     ✓ built package reinstall preserves host tracker and guide choices 8039ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (159 tests) 70161ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 975ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 563ms
     ✓ brand-new untracked ledger is staged and committed 648ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 625ms
     ✓ path containing a space is staged and committed 786ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 669ms
     ✓ staging failure: exit 4 and no commit is created, no false success 415ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 636ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 406ms
     ✓ a --month that is not six digits is refused and commits nothing 316ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 796ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 560ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 494ms
     ✓ --mode=stage stages the sweep but creates no commit 568ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 1195ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 626ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 529ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 303ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 301ms
     ✓ --root defaults to the working directory 327ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 660ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 605ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 523ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 711ms
     ✓ commits a deleted literal file and a filename beginning with two dots 797ms
     ✓ commits a new dangling symlink as one file 523ms
     ✓ refuses removed directories and staged directory replacements without changing the index 442ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 652ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 449ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 732ms
     ✓ --path records its commit on the run's record, like every other commit mode 1081ms
     ✓ a recorded ledger commits only the rows the run appended 992ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1340ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 935ms
     ✓ commitBookkeeping refuses when a recorded path changed 537ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 756ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 900ms
     ✓ under --mode=commit counts the squashed paths as something to commit 791ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 415ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 344ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 594ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 507ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 375ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 334ms
     ✓ keeps rows on separate lines when the destination has no final newline 396ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 598ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 981ms
     ✓ a source file in the range: exit 7, path listed 701ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 456ms
     ✓ only-bookkeeping refuses --month=* from the command line 533ms
     ✓ another FID's plan file in the range: exit 7 664ms
     ✓ from not an ancestor of to: exit 7 593ms
     ✓ unknown commit exits 3; a missing flag exits 2 520ms
   ✓ bkit ledgers append (25)
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 324ms
     ✓ append refuses a writer not listed for the kind 459ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 327ms
     ✓ append continues the count from a compacted winner 332ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 300ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 6851ms
   ✓ bkit ledgers triage (14)
     ✓ triage keeps a low-severity deferral exempt 488ms
     ✓ triage keeps an out-of-goal deferral exempt 458ms
     ✓ triage keeps an out-of-goal row exempt after a same-key update by another step 357ms
     ✓ triage keeps an own-cycle deferral exempt 335ms
     ✓ triage marks an unjustified deferral lazy 513ms
     ✓ triage writes an unjustified row with a minted ts 420ms
     ✓ triage writes no row for a closed deferral 325ms
     ✓ triage ignores another feature's deferral rows 412ms
     ✓ triage refuses a plan with no task blocks 367ms
     ✓ triage refuses a plan whose task blocks do not parse 304ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 363ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 346ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 2076ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 2529ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 1274ms
     ✓ lands a standalone corrected candidate and reports the spend 561ms
     ✓ the correction-events file has mode 0600 760ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 498ms
     ✓ issues the same operation for rows whose keys are reordered 587ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 769ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 1137ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 476ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 1237ms
     ✓ is invisible to the record listing and removes by fid 678ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 461ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 582ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 87288ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 1415ms
     ✓ names each net-new and worsened finding in the log and the JSON 889ms
     ✓ fails on a net score rise with no net count change 917ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 1055ms
     ✓ treats a net score at or below 0.001 as float noise 884ms
     ✓ passes when the change only resolves findings 939ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 717ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ skips (exit 0) when the base resolves to HEAD 320ms
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 763ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 553ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 311ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 786ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 691ms
     ✓ exits 4 on a dropped net field instead of silently passing 742ms
     ✓ exits 4 on no summary instead of silently passing 941ms
     ✓ exits 4 on output that is not JSON instead of silently passing 732ms
     ✓ exits 5 when the base worktree cannot be created 410ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 1067ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 1002ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1056ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 967ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 1072ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 2304ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 949ms
     ✓ explicit globs can select ignored prose and nested checkout files 680ms
     ✓ fails closed when a selected prose source cannot be read 309ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 766ms
     ✓ fails (exit 1) when vale reports alerts 691ms
     ✓ exits 6 on a vale runtime error 476ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 1046ms
     ✓ falls back to vale sync when the main worktree has none 582ms
     ✓ fails when vale sync cannot restore the required styles 805ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 639ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 603ms
     ✓ is a usage error when the commit cannot be read 419ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 729ms
     ✓ exits 1 naming the code file, whatever the commit message says 739ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 666ms
     ✓ exits 1 on an all-zero remote head and on a branch that is not feat/{FID} 538ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 1096ms
     ✓ exits 7 when a commit cannot be read 553ms
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 638ms
     ✓ exits 1 naming the files outside, whatever the commit message says 606ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1355ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 809ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 740ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 1051ms
     ✓ a top-level glob in the setting does not reach into folders 666ms
     ✓ a push that changes no files is not proven a min push 957ms
     ✓ exits 7 when a commit or its base cannot be read 585ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 612ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 769ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 879ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 1120ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 942ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 927ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 726ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 868ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 677ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 653ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 735ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 1711ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 2979ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 950ms
     ✓ --target=main refuses a change to an audit template's project section only 1317ms
     ✓ --target=main accepts a plans-only range 775ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 1774ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 999ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 913ms
     ✓ without --target, an audit-only range is still a min push 756ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 1705ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 1065ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 1675ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 2196ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 1734ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 1620ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 1813ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 2257ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 1075ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 1763ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 1599ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 1112ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 1129ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 1876ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 1512ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 99421ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 2717ms
     ✓ runs code.ts through its declared gate in the built checkout 2720ms
     ✓ runs code.ts through its declared gate in the built checkout 2628ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2667ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2399ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1485ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1700ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1631ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 913ms
     ✓ runs the full gate for replayed debug code 1701ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1838ms
     ✓ installs local dependencies against the built target tree 2075ms
     ✓ runs the configured frozen install even without root dependencies 1838ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1748ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 2022ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 2619ms
     ✓ never pushes local dev commits missing from origin/dev 2863ms
     ✓ dev moved: rebuilds on the new dev and pushes again 5650ms
     ✓ dev moved before every push: exhausted, nothing landed 7962ms
     ✓ any other refusal is returned, not retried 3774ms
     ✓ pushToDev replays a commit range onto origin/dev 3215ms
     ✓ a replay retries on the new dev when dev moved 8348ms
     ✓ pushToDev log line names what it lands 3322ms
     ✓ runs no git hooks in the throwaway checkout, and says so 3986ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 5517ms
     ✓ a push that fails without a server answer is returned once, never retried 4715ms
     ✓ a failed fetch is returned before anything is built 1917ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 5524ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 3295ms
     ✓ lands from a clone whose fetch refspec omits dev 4707ms
     ✓ build throwing stops the landing and removes the throwaway checkout 1898ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 63746ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 1088ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 1917ms
     ✓ --file needs --workflow 328ms
     ✓ always writes the marker, even with no plan 613ms
     ✓ writes the linear marker shape, taking the tracker from package.json 835ms
     ✓ writes the jira marker shape, taking the tracker from package.json 835ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 744ms
     ✓ refuses a github marker with fid "../../etc" issue "12" (exit 2) 465ms
     ✓ refuses a github marker with fid "12-x" issue "abc" (exit 2) 377ms
     ✓ refuses a github marker with fid "12-x" issue "13" (exit 2) 396ms
     ✓ refuses a linear marker with fid "12-x" issue "ABC-1" (exit 2) 354ms
     ✓ refuses a linear marker with fid "ab2-1-x" issue "AB2-1" (exit 2) 360ms
     ✓ refuses a jira marker with fid "mba-7-x" issue "mba-7" (exit 2) 766ms
     ✓ refuses a jira marker with fid "12-x" issue "MBA-7" (exit 2) 350ms
     ✓ refuses a PR from dev, main, or the base itself 625ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 944ms
     ✓ retries a failed create once, and exits 5 when it fails twice 1264ms
     ✓ exits 5 when the open-PR probe errors 646ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 690ms
     ✓ prs open refuses --base=heads/main, the same branch as main 381ms
     ✓ prs open refuses --base=refs/remotes/origin/main, the same branch as main 346ms
     ✓ prs open still opens against any other base 712ms
     ✓ exits 6 when the created PR's base is not --base 595ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 3384ms
     ✓ refuses merged entry when current feature evidence cannot be read 1754ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 2260ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 562ms
     ✓ exits 1 with found=false when there is none 654ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 877ms
     ✓ --number reads one PR, mergeable included 639ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 684ms
     ✓ exits 4 when gh errors and 80 when it needs auth 805ms
     ✓ refuses a bad --state or --number 450ms
   ✓ bkit prs scan-body (10)
     ✓ flags [skip ci] in the landed commit body (exit 1) 547ms
     ✓ flags [ci skip] in the landed commit body (exit 1) 375ms
     ✓ flags [no ci] in the landed commit body (exit 1) 345ms
     ✓ flags [skip actions] in the landed commit body (exit 1) 400ms
     ✓ flags [actions skip] in the landed commit body (exit 1) 337ms
     ✓ flags [SKIP CI] in the landed commit body (exit 1) 375ms
     ✓ passes a token-free body 788ms
     ✓ passes a deliberate token in the SUBJECT with a clean body (docs-only close) 368ms
     ✓ exits 2 on an empty or option-like sha, 3 on an unreadable one 416ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 559ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 590ms
     ✓ classifies a refused merge with a new dev conflict as integration 684ms
     ✓ returns an explicit terminal reason for other merge refusals 1469ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 540ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 1015ms
     ✓ drops the force-build marker from the title subject 1135ms
     ✓ takes an explicit --subject 760ms
     ✓ runs no merge when the PR is already MERGED 785ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 1289ms
     ✓ prs merge refuses a PR whose base is main 691ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 686ms
     ✓ prs merge refuses when the PR base is unknown 632ms
     ✓ prs merge reads the base from the one pr view it already makes 695ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 840ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 612ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 744ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 769ms
     ✓ never reads dev's required checks without --only-if-required 530ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 584ms
     ✓ updates when a dev ruleset requires status checks 661ms
     ✓ updates when dev's branch protection requires status checks 741ms
     ✓ ignores dev rulesets that require no checks 653ms
     ✓ updates when the repo cannot be resolved 549ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 842ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 495ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 643ms
     ✓ is not green when a check failed, naming it (exit 1) 516ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 511ms
     ✓ is not green on an empty rollup (total 0) 499ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 613ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 1097ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 802ms
     ✓ is a no-op when the title already says so 505ms
     ✓ strips the marker, with or without its bkit prefix 829ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 1202ms
   ✓ bkit prs transport-row --kind=close --scan (5)
     ✓ scans a clean landed body and records the close-transport row 500ms
     ✓ records a skip token found in the body, then exits 1 488ms
     ✓ exits 8 on an unreadable commit, writing nothing 552ms
     ✓ --cross-check refuses an mcp close the runtime row says needed a fallback, unrecorded 551ms
     ✓ needs --scan or --scan-result 497ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 91758ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 8784ms
     ✓ a foreign commit made mid-run never reaches the remote 10131ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 12172ms
     ✓ push from a level local dev is a plain push 7143ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 10576ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 7616ms
     ✓ two records on dev: each push selects its own FID's commits 12618ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 6656ms
     ✓ close commit tree excludes foreign files 6864ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 9192ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 72781ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ writes friction to the run's own book root 594ms
     ✓ writes no friction row for a declared routing exit 846ms
     ✓ skips a call made outside the run's worktree 1100ms
     ✓ writes nothing when no run is active in the cwd 720ms
     ✓ a call launched from a git hook writes no engine-call row 1565ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 1861ms
     ✓ branches anchor-read with a plan --file journals into the active run 505ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 1284ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 1299ms
     ✓ completes missing subagent attribution before a real append 1122ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 596ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 1673ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 4255ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 2513ms
     ✓ resolves a pending ledger intent after its invocation is stale 2664ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 1647ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 1533ms
     ✓ prepares afresh when nothing landed and a foreign row followed 1011ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 820ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 29886ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 4264ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 6240ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 1117ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 3661ms
[feat/test 4d303bd] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 91225ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 5065ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 6448ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 829ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 937ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 1500ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 1221ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 7815ms
     ✓ does not fall back through a malformed later success receipt 3450ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 2304ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 2398ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 2720ms
     ✓ a gate that has not finished leaves no failed receipt 2670ms
     ✓ the restore step leaves another worktree's .failed file alone 2100ms
     ✓ a pending attempt whose process is gone is not treated as running 7429ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 6381ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 3685ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 4697ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 3793ms
     ✓ requires proof even when the pushed increment changes no files 1944ms
     ✓ ignores malformed receipts 1722ms
     ✓ does not record a tracked tree 815ms
     ✓ does not record a untracked tree 844ms
     ✓ does not record a mutated tree 928ms
     ✓ does not record a committed tree 1768ms
     ✓ records no proof for a failed gate or lighter gate 2734ms
     ✓ requires integration proof when integration is declared 3092ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 6590ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 2236ms
     ✓ invalidates proof when the gate definition changes 1795ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 1305ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 56757ms
   ✓ changedFiles (3)
     ✓ lists modified, staged and untracked files, and leaves out ignored and deleted ones 734ms
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 1314ms
     ✓ leaves out bkit bookkeeping records while keeping source and non-bookkeeping docs 602ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 1100ms
     ✓ snapshotting leaves the index and working tree as they were 1174ms
     ✓ a checkout with no commit yet snapshots with no parent 530ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 1388ms
     ✓ changedBetween is null when the snapshot is gone 752ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 1882ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 1635ms
     ✓ deletedFiles leaves out deleted bkit bookkeeping records 989ms
   ✓ importersOf (5)
     ✓ importersOf lists the unchanged files that mention a deleted file's name 667ms
     ✓ importersOf leaves out a file that no longer exists 662ms
     ✓ importersOf returns null when the base tree cannot be searched 823ms
     ✓ importersOf returns null when a blob is unreadable even though another file matched 764ms
     ✓ importersOf leaves out bkit bookkeeping records that mention a deleted file 639ms
   ✓ tests changed (14)
     ✓ tests changed with a --lock-wait-s that is not a whole number exits 2 and runs no gate 345ms
     ✓ runs bkit:gate:changed with the changed files as its arguments 2553ms
     ✓ counts files committed since --base 1931ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 2092ms
     ✓ runs nothing and exits 0 when no file changed 1248ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 1209ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 1451ms
     ✓ runs the --fallback gate even when no file changed, as it did before 1734ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 1042ms
     ✓ exits 4 when the gate could not run 1865ms
     ✓ changed-since exits 81 with the holder read from the status file 1852ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 2592ms
     ✓ exits 1 when the gate exits 75 and writes no status file 2590ms
     ✓ refuses a --base that names no commit 405ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 2324ms
     ✓ lists the same file when it is left uncommitted 2293ms
     ✓ leaves out a file only the previous step's own commit touched 2371ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 1939ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 2078ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 1947ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 2675ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 2560ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (111 tests) 66587ms
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 1096ms
     ✓ continues after friction and diagnostic writes fail without recursion 838ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 1422ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 5991ms
   ✓ routine publication policy (10)
     ✓ creates then appends routine sections under explicit invocation ownership 991ms
     ✓ deduplicates known reports using available receipts and bounded markers 817ms
     ✓ appends changed report versions without replacing prior text 862ms
     ✓ postCommentOnce posts a flip-back A -> B -> A comment with a fresh section id and engine-action row 1292ms
     ✓ postCommentOnce still dedupes a retry of the latest comment body after A -> B -> A 1081ms
     ✓ classifies attention and terminal reports from structured purpose 864ms
     ✓ rolls over after intervening comments external edits and deletion 1073ms
     ✓ starts only new source after overflow or missing source 855ms
     ✓ keeps standalone fallback exact and unassociated calls conservative 395ms
     ✓ uses exact new comment after a failed eligibility read 562ms
   ✓ bounded nonfatal publication (10)
     ✓ falls back to a new comment after failed or uncertain append 606ms
     ✓ recognizes append success within budget without unnecessary resend 1183ms
     ✓ preserves a human correction after lost append recognition and a later report 801ms
     ✓ contains exhausted append and create failures without fabricated success 813ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 739ms
     ✓ keeps positive acknowledgment after receipt cache or postflight failure 749ms
     ✓ reserves new comment opportunity within total delivery budget 1506ms
     ✓ contains preparation state lock and reconciliation exceptions 438ms
     ✓ attempts independent attention after routine uncertainty 696ms
     ✓ seals an acknowledged segment after a postflight intervening comment 558ms
   ✓ sessionPublication: the link comes from the folder's progress id (2)
     ✓ gives two session folders holding the same progress id the same link 384ms
   ✓ trackerTarget (3)
     ✓ linear and jira: the uppercased key from the FID, plus team / site 477ms
     ✓ an explicit --issue wins (# stripped); an issue-less FID gives no issue 741ms
   ✓ progress inspection (11)
     ✓ edits by verified comment id through each existing transport 1219ms
     ✓ seals unavailable or unstable representation evidence 733ms
     ✓ uses accepted final preflight eligibility without provider atomicity 795ms
     ✓ rejects marker preserving external edits 626ms
     ✓ preserves generated first line and extracts versioned h6 section markers 672ms
     ✓ returns owned comment identity and stable representation evidence 1238ms
     ✓ selects newest created comment across complete pages 845ms
   ✓ github client (8)
     ✓ posts the body as JSON on stdin and returns the comment URL 1010ms
     ✓ hands gh BKIT_GH_TOKEN as GH_TOKEN when it is set 859ms
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 645ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 976ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 820ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 655ms
     ✓ fetches the issue and its comments as GitHub returns them 788ms
     ✓ github fetch marks a closed issue terminal and an open one not 1348ms
   ✓ linear client (6)
     ✓ linear fetch marks a canceled state terminal and a started state not 326ms
     ✓ no key -> auth, and fetch is never called 349ms
     ✓ GraphQL errors map by code; DNS failure is network 358ms
   ✓ jira client (MCP over HTTP) (6)
     ✓ initialize -> session id -> tools/call addOrEditJiraIssueComment, Bearer key, non-default UA 449ms
     ✓ jira fetch marks a done-category status renamed Shipped terminal and an indeterminate one not 344ms
   ✓ postCommentOnce (13)
     ✓ reuses original section time without changing duplicate identity 894ms
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 1811ms
     ✓ progressBinding accepts a valid 64-hex run.progress value 805ms
     ✓ caches exact engine source with available progress identity 630ms
     ✓ keeps original body identity separate from time and changed output 815ms
     ✓ reuses matching invocation state without adopting foreign ownership 962ms
     ✓ invalidates missing corrupt and unsupported progress cache 1943ms
     ✓ contains cache read and write failures as standalone degradation 709ms
     ✓ uses legacy receipts and contains receipt failures 1514ms
     ✓ skips issue-less runs and tracker none 466ms
     ✓ records an engine-action row and skips the same key + body on a re-run 687ms
     ✓ a recent identical comment counts as done (the final close comment) 792ms
     ✓ a failed post reports done false with the reason and never leaks a token 685ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 914ms
   ✓ board move (Projects v2) (3)
     ✓ looks up issue, board and Status option, adds the item, sets the option 696ms
     ✓ a board the token cannot see is scope 753ms
     ✓ an HTTP 403 from gh is scope 572ms
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 657ms
     ✓ github: no block, no blockers and no further reads 546ms
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ github: a recent comment carrying the same marker hash is done 630ms
     ✓ a different marker hash posts 768ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 529ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 44362ms
   ✓ readIssueTracker (5)
     ✓ reads the main checkout's package.json from inside a linked worktree 315ms
   ✓ bkit fids design (3)
     ✓ falls back to the newest bucket holding it when the given bucket has none 338ms
     ✓ exits 1 for no design doc, another feature's doc, a plan only, or no docs/plans 371ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ github reads "please do #12 today" as issue 12 488ms
     ✓ github reads "<id>12</id>" as issue 12 444ms
     ✓ github reads "<github_issue>12</github_issue>" as issue 12 570ms
     ✓ github reads "GitHub issue: #12" as issue 12 536ms
     ✓ github reads "ISSUE-12 needs work" as issue 12 420ms
     ✓ github reads "see o/r#12" as issue 12 603ms
     ✓ github reads "https://github.com/o/r/issues/12" as issue 12 431ms
     ✓ github reads "(#12)" as issue 12 521ms
     ✓ linear reads "<id>ABC-12</id>" as ABC-12 456ms
     ✓ linear reads "<linear_issue>ABC-12</linear_issue>" as ABC-12 460ms
     ✓ linear reads "Linear issue: ABC-12" as ABC-12 505ms
     ✓ linear reads "issue ABC-12" as ABC-12 681ms
     ✓ linear reads "ISSUE-ABC-12" as ABC-12 638ms
     ✓ linear reads "https://linear.app/acme/issue/ABC-12/some-title" as ABC-12 650ms
     ✓ linear reads "https://linear.app/acme/issue/abc-12/some-title" as ABC-12 630ms
     ✓ jira reads "issue PROJ2-7" as PROJ2-7 432ms
     ✓ jira reads "<id>PROJ2-7</id>" as PROJ2-7 672ms
     ✓ jira reads "<jira_issue>PROJ2-7</jira_issue>" as PROJ2-7 607ms
     ✓ jira reads "Jira issue: PROJ2-7" as PROJ2-7 323ms
     ✓ jira reads "ISSUE-PROJ2-7" as PROJ2-7 454ms
     ✓ jira reads "https://acme.atlassian.net/browse/PROJ2-7" as PROJ2-7 480ms
     ✓ github: "12" names no issue (source none) 480ms
     ✓ github: "fix it in 12 steps" names no issue (source none) 499ms
     ✓ github: "fix ABC-12" names no issue (source none) 449ms
     ✓ linear: "#12" names no issue (source none) 378ms
     ✓ jira: "https://github.com/o/r/issues/12" names no issue (source none) 358ms
     ✓ none: "#12 and ABC-12" names no issue (source none) 307ms
     ✓ an explicit form wins over a bare mention, with a warning naming the other 309ms
     ✓ github: "priority #1, then GitHub issue: #677" reads as issue 677 348ms
     ✓ github: "priority #1, then issue #677" reads as issue 677 336ms
     ✓ github: "priority #1, then <id>677</id>" reads as issue 677 395ms
     ✓ github: "priority #1, then https://github.com/o/r/issues/677" reads as issue 677 367ms
     ✓ github: "set color: #123456 for the header, see #677" reads as issue 677 402ms
     ✓ github: "header { background-color: #333; } and fix #677" reads as issue 677 374ms
     ✓ github: "fix #677 (UTF-8 output)" reads as issue 677 442ms
     ✓ github: a 3- or 6-digit #N outside a colour context stays an issue 470ms
     ✓ two explicit forms naming different issues exit 8 322ms
     ✓ linear with key ABC configured: "Migrate hashing to SHA-256 for ABC-12" reads as ABC-12 408ms
     ✓ linear with key abc configured: "fix ABC-12 (UTF-8 output)" reads as ABC-12 370ms
     ✓ jira with key PROJ2 configured: "Migrate hashing to SHA-256 for PROJ2-7" reads as PROJ2-7 340ms
     ✓ jira with key PROJ2 configured: "Linear issue: nope, Jira issue: PROJ2-7, UTF-8" reads as PROJ2-7 384ms
     ✓ linear with no key configured: a bare key names no issue, with a hint naming bkit.tracker.linear.team 597ms
     ✓ jira with no key configured: a bare key names no issue, with a hint naming bkit.tracker.jira.project 1041ms
     ✓ linear with no key configured: a labelled key still counts 337ms
     ✓ jira with no key configured: a labelled key still counts 400ms
     ✓ github with origin O/r: "see https://github.com/other/repo/issues/9 and fix #677" reads as "677" 393ms
     ✓ github with origin O/r: "see https://github.com/Other/Repo/issues/9" reads as "" 539ms
     ✓ github with origin O/r: "see https://github.com/o/r/issues/9 and fix #677" reads as "9" 330ms
     ✓ github with origin O/r: "see https://github.com/O/R/issues/9 and fix #677" reads as "9" 367ms
     ✓ github with origin O/r: "see other/repo#9 and fix #677" reads as "677" 389ms
     ✓ github with origin O/r: "see other/repo#9" reads as "" 384ms
     ✓ github with origin O/r: "see o/r#9 and fix #677" reads as "9" 355ms
     ✓ github with origin O/r: "see O/R#9" reads as "9" 419ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/OPS-4/x and fix ABC-12" reads as "ABC-12" 362ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/abc-9/x and fix ABC-12" reads as "ABC-9" 428ms
     ✓ jira with {"site":"https://acme.atlassian.net/","project":"PROJ2"}: "see https://other.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-7" 376ms
     ✓ jira with {"site":"https://acme.atlassian.net","project":"PROJ2"}: "see https://acme.atlassian.net/browse/OPS-9 and fix PROJ2-7" reads as "PROJ2-7" 330ms
     ✓ jira with {"site":"https://ACME.atlassian.net","project":"PROJ2"}: "see https://acme.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-9" 357ms
     ✓ jira with {"site":"https://acme.atlassian.net"}: "see https://other.atlassian.net/browse/PROJ2-9" reads as "" 338ms
     ✓ jira with {"project":"PROJ2"}: "see https://any.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-9" 408ms
     ✓ a bare number with no issue prints a hint to write #N 307ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 1876ms
   ✓ bkit fids resolve (12)
     ✓ 1. a FID the prompt names wins 304ms
     ✓ 2. the current feat/ branch, when it embeds the issue 572ms
     ✓ 2. an issue-less run takes any feat/ slug 414ms
     ✓ 3. a FID logged for the issue on origin/dev, even when the working tree lacks it 587ms
     ✓ 3. several FIDs logged for the issue exit 4 and list them 421ms
     ✓ 4. mints from the title file; a JSON file with a title key also works 588ms
     ✓ 4. a stopword-only title falls back to the prompt; non-ASCII titles fold 563ms
     ✓ 5. an issue-less mint a finished run used takes the next free suffix 331ms
     ✓ refuses (exit 9) to mint from the workflow name when the prompt holds only a bare number 322ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 644ms
     ✓ 6. a FID that fails the format check exits 1 361ms
     ✓ a missing title or prompt file exits 7 311ms
   ✓ bkit fids design --description-file --prompt-file (5)
     ✓ a plan issue's Workstreams line lists the workstreams the plan covers 597ms
     ✓ no link: the feature's own design doc 306ms
     ✓ none: no link and no own design doc (exit 1, nulls); a named audit path must exist 498ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 22321ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 1487ms
     ✓ requires a provider only for installed OpenCode agents: true 1356ms
     ✓ exits 0 on a minimal consumer (no crash) 1397ms
     ✓ prints [bkit-doctor] log prefix 1269ms
     ✓ prints Payload roots line (WS5-T1) 1115ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 1224ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 1527ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 1269ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 908ms
     ✓ writes zero files (purely read-only — write-set assertion) 813ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 1052ms
     ✓ reports opencode as absent when .opencode/ does not exist 977ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ mcp-env-missing-dotenv surfaces through runPostInstallCheck when .env.example exists but .env absent 323ms
     ✓ linear tracker: mcp-env-blank-key flags BKIT_GH_TOKEN and only that tracker's own token 307ms
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 1138ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 968ms
     ✓ keeps singular provider: format when only one provider installed 1143ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 1573ms
     ✓ marks the active provider with (active) label in doctor output 1556ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests) 32515ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 18198ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 8599ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 5695ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 21202ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 3250ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 3108ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 2965ms
     ✓ never touches the main checkout and never pushes its local dev commits 2946ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 987ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2897ms
     ✓ a refused dev push is logged, never fails the close 3149ms
     ✓ an unreachable remote is logged, never fails the close 1372ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 27536ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 918ms
     ✓ keeps each context's own section banner and drops every other context's 2296ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 370ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source 317ms
     ✓ clamps a ci block with the ci profile and a runtime block without it 789ms
     ✓ finalise derives verdict, artifacts, configured contexts and clamp records 392ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 1097ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 738ms
     ✓ --base narrows the range to the commits after a group's start sha 779ms
     ✓ diff from a group start covers only the group's commits 806ms
     ✓ a base that is not a commit exits 5 and writes nothing 355ms
     ✓ an empty range writes a one-line note and zero numbers 786ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 943ms
     ✓ --reset-log empties the step's clamp log before the record lands 1546ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 619ms
     ✓ whole: nothing omitted and no copy kept 721ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 563ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 709ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 530ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 692ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 1321ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 1356ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 622ms
     ✓ context diff without --base leaves out an unpushed local dev commit 955ms
   ✓ bkit context brief (20)
     ✓ the tests brief lists a taken-over test under its own section 355ms
     ✓ the tests brief writes a taken-over name holding backticks escaped, as the plan does 343ms
     ✓ a taken-over test that existed before the run keeps the add-only wording 329ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (164 tests) 23189ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 371ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 459ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 397ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 436ms
     ✓ pending --defer keeps the answer and marks it needs-decision 423ms
     ✓ --defer letters the options in the deferral row 323ms
   ✓ bkit decisions counts (38)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 489ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 685ms
     ✓ Try again is offered for every base verdict 1490ms
   ✓ bkit decisions apply --by=owner and pending (9)
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 345ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 377ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 19015ms
   ✓ bkit issues labels (25)
     ✓ autoRouteSuffix follows an exact bkit:auto label, with or without a transition 358ms
     ✓ trackerState for {"tracker":{"default":"linear","linear":{"review":"Code Review"}}}: phase start "started", hand-off "Code Review" 349ms
     ✓ trackerState for {"tracker":{"default":"jira","jira":{"review":"Code Review"}}}: phase start "In Progress", hand-off "Code Review" 304ms
     ✓ trackerState for {"tracker":{"default":"jira","jira":{"progress":"Doing","review":"QA"}}}: phase start "Doing", hand-off "QA" 329ms
     ✓ trackerState for {"tracker":{"default":"github"}}: phase start null, hand-off null 314ms
   ✓ bkit issues comment (34)
     ✓ Step 1 with the workflow heading and the tree link 300ms
     ✓ renders header fields in the order the flags were given 597ms
   ✓ bkit issues comment --post (7)
     ✓ skips tracker none and an issue-less FID 399ms
     ✓ posts the printed body; an identical recent comment is not posted twice 501ms
     ✓ renders audit comments from the report and preserves tracker adapters 1078ms
     ✓ a failed post exits 0 with done false and the reason 314ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 386ms
   ✓ bkit issues comment workflow-run proof (7)
     ✓ session proof accepts a path under the outbox sessions folder even once deleted and refuses one outside it 370ms
     ✓ status proof accepts a status file with a run of the workflow and refuses a missing file or one without that run 406ms
     ✓ audit proof accepts a body file in its own audit outbox folder and refuses one elsewhere 572ms
     ✓ checks the run proof before skipping an issue-less call 485ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 1105ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 16642ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 670ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 779ms
     ✓ currency emits no hunk outside the matched set 690ms
     ✓ currency exits 0 with no hunks when no task matches 574ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 1244ms
   ✓ bkit tasks takeover (28)
     ✓ addTakeoverTasks reuses the open task on a second call 351ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 676ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the test cap 404ms
     ✓ a takeover reuses an open later task whose TEST FIRST already names the test 340ms
     ✓ a conflicting takeover allocation preserves the plan and status 525ms
     ✓ packs a refusal larger than the task cap and records every test exactly once 492ms
     ✓ packs a feasible mixed-file refusal after reconsidering an earlier task 414ms
     ✓ addTakeoverTasks reuses the new task on a repeat call after a recorded takeover 327ms
     ✓ addTakeoverTasks writes only the missing row when a run stopped after the plan write 308ms
     ✓ addTakeoverTasks writes a name holding backticks so the plan reads the same name back 303ms
     ✓ addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task 307ms
     ✓ addTakeoverTasks deduplicates suite-path and bare-name entries for the same test 319ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 783ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 1325ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 833ms
     ✓ addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner 340ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 974ms
     ✓ addTakeoverTasks output passes checkPlanText under default caps after an open tail group 460ms
     ✓ addTakeoverTasks output passes checkPlanText under default caps after a red-recorded takeover group 428ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 18624ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 1134ms
     ✓ commits only a literal filename containing pathspec characters 4207ms
     ✓ all-months bookkeeping requires an explicit caller allowance 840ms
     ✓ subdirectory root checks HEAD ancestors relative to root 3176ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 677ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 8585ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (72 tests) 12659ms
   ✓ bkit challenge merge (49)
     ✓ a failed LOW deferral append leaves the plan unchanged; the re-run writes both 371ms
     ✓ appends fresh round-2 findings without exit 23 when round-1 challenge group is still open 378ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 1153ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 2032ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 709ms
     ✓ challenge gate without --base sizes only the branch's own lines 1032ms
     ✓ challenge gate exits 5 when --base names no commit 451ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 17235ms
   ✓ workflow progress command wiring (12)
     ✓ progress resumes from saved run 361ms
     ✓ progress loop attempts and grants 1999ms
     ✓ workflow progress command wiring progress specialized completion producers 8304ms
     ✓ workflow progress command wiring progress accepts the ship base-check regression guard gate 305ms
     ✓ workflow progress command wiring progress gate only completions 1420ms
     ✓ progress normal debug attempts span runs 372ms
     ✓ progress reuses saved soak counter on later completions 324ms
     ✓ progress challenge budget follows round rather than report attempt 536ms
     ✓ progress excludes noncompletions 2887ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 10552ms
   ✓ repo facts on a real repository (5)
     ✓ repoRoot resolves the main checkout from inside a linked worktree 484ms
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 468ms
     ✓ a host-made linked worktree holds the run 735ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 395ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1473ms
     ✓ runGit names ENOBUFS when output passes the limit 3292ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1614ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 633ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (56 tests) 9870ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 513ms
     ✓ counts deleted lines into changed 630ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 1169ms
     ✓ is null when first is not an ancestor of last, or either is missing 882ms
   ✓ restateOutcome (4)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 442ms
     ✓ ending is close-failed when the dispatch is unresolved 351ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 468ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 4789ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 8047ms
   ✓ publication ownership lock (4)
     ✓ serializes publication for one target and invocation 509ms
     ✓ bounds acquisition and preserves unverifiable owners 304ms
     ✓ reclaims only a proven dead matching process identity 693ms
     ✓ releases only its delivery token on every exit 330ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 349ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 362ms
   ✓ bkit locks release (6)
     ✓ removes its own lock, by token or by workflow and fid 432ms
     ✓ leaves another owner's lock in place: other workflow, or other token 311ms
     ✓ locks release removes the FID shared-checkout record 511ms
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 836ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 7238ms
   ✓ bkit disk prune — step files (10)
     ✓ min runs only min steps; max runs both 404ms
   ✓ bkit disk prune — lock (9)
     ✓ replaces a lock whose process is gone, or that is an hour old, and releases it 364ms
   ✓ bkit disk prune --auto (8)
     ✓ each checkout's repo steps keep their own day; machine steps share one 302ms
   ✓ bkit disk prune — notes (5)
     ✓ a sweep reports its notes and keeps them for that checkout until the next sweep 423ms
     ✓ a worktree of the checkout sees the main checkout's notes 315ms
     ✓ bkit tips prints the notes first, as a list with what to ask 318ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (112 tests) 5716ms
   ✓ bkit status invocation (7)
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 383ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 510ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 4227ms
   ✓ selected CI context evidence (3)
     ✓ pins selected evidence variables and clears inherited pins without selection 361ms
     ✓ accepts only matching complete CI receipts with nonempty logs 1682ms
     ✓ validates adapted legacy and fallback context through the same receipt path 623ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 9013ms
   ✓ compliance grader — git-diff boundary (no-mirror-edit) (5)
     ✓ flags a .claude/agents/ mirror edit in a real git diff 640ms
     ✓ does NOT flag a .bkit/core/workflows/ edit (canonical source, not a mirror) 644ms
     ✓ flags a .cursor/commands/ mirror edit 654ms
     ✓ returns empty violations when diff has no mirror files (ground truth: empty diff paths) 528ms
     ✓ realGitAdapter diffPaths returns POSIX paths starting with the dir prefix 575ms
   ✓ compliance grader — skip-ci-not-head boundary (2)
     ✓ flags ship phase when HEAD carries [skip ci] (ground truth: real git log) 570ms
     ✓ does NOT flag non-ship phases even with [skip ci] HEAD 541ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 865ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 1438ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 1283ms
     ✓ without --phase grades, writes no rows and says so 1271ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 4226ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 844ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 562ms
     ✓ judges codeChanged between the compared same-scope rounds 521ms
     ✓ trendLine for a fall without a code change says no source code changed 436ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 3486ms
   ✓ bkit status resume (44)
     ✓ design: a completed step resumes at the next one 375ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 3546ms
   ✓ bkit guard retries (7)
     ✓ bkit guard retries › lists the retry lines since the given time 434ms
     ✓ bkit guard retries › appends one friction row per rule with the count of new retries 370ms
     ✓ bkit guard retries › a second roll-up over the same retries raises no count 522ms
     ✓ bkit guard retries › two roll-ups at once count each retry once 622ms
     ✓ bkit guard retries › a retry before --since is counted by a later run with an earlier --since 623ms
     ✓ bkit guard retries › a bad --since exits 2 and rolls nothing up 394ms
     ✓ bkit guard retries › never writes command text into .bkit/friction.jsonl 577ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 4813ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ appends one compliance row per rule and returns the violations 429ms
     ✓ stamps HEAD as run.parentSha and close-gate as by.step by default 521ms
     ✓ stamps the given run's parentSha and step, so the rows join the close's other rows 306ms
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 912ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 1259ms
     ✓ passes every rule on a clean head 578ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 507ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 2833ms
   ✓ source derivation (9)
     ✓ derives the expected step universe for every workflow 336ms
   ✓ check — hole classes (27)
     ✓ charges calls below a step's finish line to that step 448ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (96 tests) 2304ms
   ✓ SETUP_TIPS — detection (80)
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 439ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (361 tests) 1174ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 1798ms
   ✓ tipsBase (4)
     ✓ returns the main checkout from a worktree, not the worktree 366ms
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 596ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 958ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1844ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 507ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 805ms
     ✓ asks for --checkout when two checkouts share the name, then picks one 363ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

(node:55323) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 563ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 436ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 330ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 1026ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ an out-of-goal row passes the ledger check and triage keeps it Exempt 438ms
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 583ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (138 tests) 1240ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 922ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 421ms
   ✓ ledger operation effect (1)
     ✓ the row block is stored once per operation 374ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 546ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 339ms
   ✓ disk prune step-file templates (7)
     ✓ both copy into place and load as valid steps of both modes 306ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (113 tests) 157ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 125ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-81BAOV/nonexistent.md — skipping .claude/agents/bkit-foo.md

 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 198ms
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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 258ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 123ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 113ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 122ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 134ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (13 tests) 78ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 97ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 95ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 29ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 66ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 45ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 53ms

 Test Files  73 passed (73)
   Affected  73 of 265 test files (related to 6 files)
      Tests  5254 passed (5254)
   Start at  13:18:26
   Duration  968.45s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796613503970-72802-342f0e48c3ba-HYmQqG/reports/vitest-75403.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge

 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 29ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 97ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (72 tests) 11783ms
   ✓ bkit challenge merge (49)
     ✓ appends fresh round-2 findings without exit 23 when round-1 challenge group is still open 417ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 1249ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 2060ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 810ms
     ✓ challenge gate without --base sizes only the branch's own lines 864ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (159 tests) 63741ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 797ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 573ms
     ✓ brand-new untracked ledger is staged and committed 422ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 490ms
     ✓ path containing a space is staged and committed 551ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 633ms
     ✓ staging failure: exit 4 and no commit is created, no false success 482ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 759ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 773ms
     ✓ a --month that is not six digits is refused and commits nothing 433ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 731ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 665ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 530ms
     ✓ --mode=stage stages the sweep but creates no commit 518ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 2043ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 893ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 795ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 380ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 369ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 505ms
     ✓ --root defaults to the working directory 531ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 754ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 653ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 581ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 794ms
     ✓ commits a deleted literal file and a filename beginning with two dots 1062ms
     ✓ commits a new dangling symlink as one file 645ms
     ✓ refuses removed directories and staged directory replacements without changing the index 777ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 825ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 506ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 335ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 1122ms
     ✓ --path records its commit on the run's record, like every other commit mode 1171ms
     ✓ a recorded ledger commits only the rows the run appended 1196ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1399ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 1346ms
     ✓ commitBookkeeping refuses when a recorded path changed 657ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 978ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 929ms
     ✓ under --mode=commit counts the squashed paths as something to commit 872ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 593ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 539ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 530ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 398ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 635ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 612ms
     ✓ a source file in the range: exit 7, path listed 514ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 373ms
     ✓ only-bookkeeping refuses --month=* from the command line 364ms
     ✓ another FID's plan file in the range: exit 7 506ms
     ✓ from not an ancestor of to: exit 7 464ms
     ✓ unknown commit exits 3; a missing flag exits 2 382ms
   ✓ bkit ledgers append (25)
     ✓ append refuses a writer not listed for the kind 361ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 313ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 406ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 6032ms
   ✓ bkit ledgers triage (14)
     ✓ triage marks an unjustified deferral lazy 397ms
     ✓ triage writes an unjustified row with a minted ts 344ms
     ✓ triage ignores another feature's deferral rows 316ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 915ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 790ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 1074ms
     ✓ lands a standalone corrected candidate and reports the spend 434ms
     ✓ the correction-events file has mode 0600 388ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 472ms
     ✓ issues the same operation for rows whose keys are reordered 661ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 315ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 632ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 396ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 401ms
     ✓ is invisible to the record listing and removes by fid 466ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 323ms

 Test Files  4 passed (4)
      Tests  259 passed (259)
   Start at  13:34:36
   Duration  64.69s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796613503970-72802-342f0e48c3ba-HYmQqG/reports/vitest-60030.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts dist/commands/workflow/challenge.js dist/commands/workflow/ledgers.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
