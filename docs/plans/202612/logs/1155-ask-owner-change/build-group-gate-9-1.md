
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/step-table.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/core/prompts/bkit-build-plan-convert.md .bkit/core/workflows/bkit-build.md .bkit/core/workflows/bkit-debug.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/agents/bkit-build-plan-convert.md .claude/commands/bkit-build.md .claude/commands/bkit-debug.md .codex/agents/bkit-build-plan-convert.toml .cursor/agents/bkit-build-plan-convert.md .cursor/commands/bkit-build.md .cursor/commands/bkit-debug.md .opencode/agents/bkit-build-plan-convert.md .opencode/commands/bkit-build.md .opencode/commands/bkit-debug.md DETAILS.md dist/commands/workflow/context.js dist/commands/workflow/step-table.js docs/capabilities.md scripts/gate/bkit-text-ceiling.json


[bkit:gate:changed] related: vitest related --run --passWithNoTests .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/step-table.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/core/prompts/bkit-build-plan-convert.md .bkit/core/workflows/bkit-build.md .bkit/core/workflows/bkit-debug.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/agents/bkit-build-plan-convert.md .claude/commands/bkit-build.md .claude/commands/bkit-debug.md .codex/agents/bkit-build-plan-convert.toml .cursor/agents/bkit-build-plan-convert.md .cursor/commands/bkit-build.md .cursor/commands/bkit-debug.md .opencode/agents/bkit-build-plan-convert.md .opencode/commands/bkit-build.md .opencode/commands/bkit-debug.md DETAILS.md dist/commands/workflow/context.js dist/commands/workflow/step-table.js docs/capabilities.md scripts/gate/bkit-text-ceiling.json

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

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

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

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

 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 382296ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 5881ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 67791ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1412ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1062ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 954ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1552ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1507ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2416ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1100ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 799ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 530ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 803ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 957ms
     ✓ design installs dependencies like build and debug 921ms
     ✓ plan installs dependencies like build and debug 833ms
     ✓ design stops on a failed install (5) 780ms
     ✓ plan stops on a failed install (5) 931ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 946ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1117ms
     ✓ fails without minting when origin cannot be reached 339ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 874ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1340ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2397ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 4808ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 4435ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2976ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3068ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 3294ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 4120ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3044ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1675ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2182ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1985ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1846ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3112ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3194ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3000ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 4165ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3973ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3107ms
     ✓ build: a leftover in a path with a space is set aside 3366ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2776ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2850ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3440ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3287ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2836ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2964ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 3502ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2901ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2809ms
     ✓ build: restoring a file over a fully saved directory succeeds 2494ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 2108ms
     ✓ build: saves an ignored submodule commit alone 3991ms
     ✓ build: saves an ignored submodule commit beside a source edit 3961ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4712ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3531ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 5327ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2660ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2872ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 3329ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2741ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 3586ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 3602ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 4260ms
     ✓ build: honors a stable excludes file with different case in the config 3557ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2924ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 4093ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 3732ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 3793ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 3129ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 3122ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 5559ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 3913ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 4134ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 3623ms
     ✓ build: a submodule with a changed commit survives resume 6629ms
     ✓ build: a submodule with an inner edit survives resume 5644ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 4541ms
     ✓ build: a staged edit outside the record never rides into the carry commit 4898ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 4196ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 4173ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 5045ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 903ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 3633ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 3706ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 3550ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 5366ms
     ✓ commits leftovers when a copy entry points outside the checkout 3080ms
     ✓ never commits the entries setup copies in from the main checkout 2776ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 3882ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 2097ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 3262ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 2096ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 2067ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1877ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1838ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 2133ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2668ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 3276ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 782ms
     ✓ leaves a clean worktree's history alone 2115ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2190ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2478ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2100ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2126ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2374ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2269ms
     ✓ does not mark a resumed worktree it did not create 999ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 878ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 715ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 505ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 383ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 360ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 515ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1149ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2581ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 971ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 386523ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 2625ms
     ✓ install --claude does not write Serena or graphify examples 3482ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1820ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 1406ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1400ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1283ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 4012ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 4296ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 6670ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 10635ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 8667ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 6635ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1611ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 5573ms
     ✓ an adopted copy of every template survives upgrade and check 5843ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 5157ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 5410ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1992ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 7653ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4859ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 3593ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 4671ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 7101ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 4521ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 4684ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 7528ms
     ✓ branded script migration is idempotent and dry-run writes nothing 6840ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 4754ms
     ✓ a dry-run hook and CI token migration writes nothing 2482ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 6307ms
     ✓ a second check-name migration writes nothing 7401ms
     ✓ a dry-run check-name migration writes and moves nothing 2873ms
     ✓ a second Vale migration and a dry run write nothing 6763ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 5001ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 4295ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 4577ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 4226ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 3463ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 3464ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 3318ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 3185ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 3186ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 3229ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3646ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 5864ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 6120ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 3528ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 914ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 813ms
     ✓ passes -w when the consumer is a pnpm workspace root 852ms
     ✓ starts the package runner for the install and the re-exec 1158ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 761ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 6460ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 8043ms
     ✓ migrates legacy ownership without changing project text or core ownership 9900ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 6569ms
     ✓ previews project document migration without mutating the checkout 3773ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 6671ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 5809ms
     ✓ upgrade names the missing root lint-staged config with the copy command 5235ms
     ✓ install names the missing root lint-staged config under its own log prefix 4617ms
     ✓ check names the missing root lint-staged config under its own log prefix 4245ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 4362ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 4656ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 4487ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 4424ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 4613ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 7780ms
     ✓ upgrade names each retired entry it removed 3929ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 4087ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 7696ms
     ✓ upgrade over a contained settings file changes only the retired line 3638ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 3607ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 6683ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 10168ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 4236ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2921ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2694ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2197ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 7564ms
     ✓ area migration runs with no tracker and with adoption declined 5158ms
     ✓ customised local guides forms and project rules survive upgrade 3464ms
     ✓ resolved migration repeats with identical repository bytes 4345ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 428673ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 759ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 3020ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 756ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 1437ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 827ms
     ✓ writes no limits for a workflow with no ask point 518ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 604ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 537ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 778ms
       ✓ a new run in the same chat gets its own session row 514ms
       ✓ names the host with no session field when the host sets no chat-id variable 457ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 708ms
       ✓ workflows start writes a session row with platform unknown when no host is found 631ms
       ✓ a run resumed in another host gets a second session row naming that host 875ms
     ✓ opens the next run after a finished one, and after another workflow's run 477ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 519ms
     ✓ design / plan / build / debug book in the current worktree 414ms
     ✓ --lock-held checks the lock is ours 472ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 487ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 698ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 447ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 401ms
     ✓ an OPEN decision of an earlier run never resurfaces 516ms
     ✓ an OPEN decision mid-build prints its header fields 410ms
     ✓ openDecision carries the Gate header 444ms
     ✓ openDecision carries the Source changed header 449ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 451ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 886ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 450ms
     ✓ openDecision gate is null without the header 500ms
     ✓ openDecision gate ignores a Gate line below the header 553ms
     ✓ reads Test attempt from a tests pause 527ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 4718ms
     ✓ workflows fail before the lock keeps the waiting next label 367ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 706ms
     ✓ merged ship failure preserves label order while replacing stale next labels 506ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1204ms
     ✓ writes no row when status.jsonl does not exist 851ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 832ms
     ✓ aborts a rebase only when one is in progress 1541ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1178ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1083ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 776ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2351ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 693ms
     ✓ --max-exceeded says a handover is due without any sentinel 512ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 686ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 603ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 628ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 307ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 355ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 357ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 374ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 634ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 543ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 467ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 507ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 438ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 397ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 474ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 497ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1465ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1771ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 583ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 615ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 564ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 572ms
     ✓ skips an error file in the log folder that is a directory 642ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1032ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 824ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 611ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 431ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 339ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 303ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 339ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 399ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 520ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 369ms
     ✓ bkit workflows fail treats an empty --next-step as absent 303ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 678ms
       ✓ counts subagents of an earlier chat the run's session rows name 728ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 728ms
       ✓ records no context block, and still closes, outside a Claude Code session 667ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 678ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 914ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1335ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 691ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 755ms
     ✓ records ending held and publish false on the workflow-done row 703ms
     ✓ defaults the close row to ending done 747ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 768ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 785ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 743ms
     ✓ always writes the telemetry, whatever the runtime 697ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 520ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 649ms
     ✓ an unwritable stats path is logged and never fails the close 648ms
     ✓ appends the completeness row before the workflow-done row 712ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 734ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 900ms
     ✓ writes one completeness row per close 1250ms
     ✓ leaves out the previous run's rows that share a second with this run's start 756ms
     ✓ still closes when the completeness check throws 885ms
     ✓ still closes when the completeness row write throws 902ms
     ✓ ship: run.pr, size of the squash commit, and coverage 772ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1378ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 707ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 706ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 894ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 982ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 939ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 956ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1138ms
     ✓ --record-step writes the close step's row before workflow-done 692ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 696ms
     ✓ --number without --outbox is a usage error 715ms
     ✓ --flush is ship only 324ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 1097ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 930ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1111ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1271ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 702ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 380ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 387ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2188ms
     ✓ --flush with nothing to record commits and pushes nothing 1203ms
     ✓ --flush carries the named worktree's logs into the dev commit 2586ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2723ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3193ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2761ms
     ✓ closePr titles the PR by the record it carries 2841ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16141ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4245ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4647ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3163ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 4300ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2813ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3013ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3380ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4697ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15030ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3744ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3382ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4290ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3165ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2853ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3561ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3292ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3274ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3742ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 4978ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 4385ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 5932ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 6652ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 7245ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 5338ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 4530ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 6395ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 4228ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 4701ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1262ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 1159ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1713ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1373ms
       ✓ --ref, no push → route stop, no message 819ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1475ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 4331ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 4740ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 3826ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 4548ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 4116ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 3495ms
     ✓ --push on dev never carries a row whose references name another feature 3645ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 3425ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 6794ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 3120ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1632ms
     ✓ rejects --push with --flush, and --flush outside ship 332ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 4278ms
     ✓ preserves unlanded file deletions and ledger additions on close 9358ms
     ✓ preserves dirty work and uncertain branch evidence during close 6463ms
     ✓ preserves a local feature ref changed after its cleanup proof 9148ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3831ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2763ms
     ✓ a close that landed releases the lock 3855ms
     ✓ removes the worktree before it releases the lock 3773ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3409ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14275ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4809ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 379ms
     ✓ names the branch, not the remote-tracking ref, in each URL 446ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1167ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 813ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 551ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 457ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1399ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 703ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2267ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3093ms
       ✓ a run closed by workflow-failed keeps no parked copy 3724ms
       ✓ a run closed by workflow-done keeps no parked copy 2832ms
       ✓ a FAILED run gets no row 3000ms
       ✓ a DONE run gets no row 2454ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2212ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 458ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 809ms
     ✓ refuses a code conflict and aborts the rebase on the spot 820ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1090ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 774ms
     ✓ produces byte-identical output to merge=union 1552ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1138ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1262ms
     ✓ refuses a lockfile whose regenerate command fails 828ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1663ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 3201ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 1316ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1633ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 2124ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 2182ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1199ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 618ms
       ✓ runs (0) with the landed path count once dev moved 1247ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 530ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 630ms
         ✓ compares with origin/dev when local dev is behind it 1003ms
         ✓ names the ref it skipped on when local dev and origin/dev match 527ms
         ✓ errors (2) when --against is given as well 481ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1017ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1698ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2381ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 596ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 813ms
     ✓ --mode=abort pushes when the branch has no open PR 805ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 604ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 635ms
     ✓ --open-pr carries the MCP answer and skips gh 957ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1427ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1855ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3138ms
     ✓ skip-ci HEAD on the replay is refused 945ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2807ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 974ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1226ms
     ✓ a fetch that fails exits 10 601ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 870ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 734ms
     ✓ scan-diff attributes deletion to its old test ins… 691ms
     ✓ scan-diff consumes each moved assertion once and … 741ms
     ✓ scan-diff does not match identical assertions fro… 759ms
     ✓ scan-diff does not match the same leaf test name … 801ms
     ✓ scan-diff does not match a same-named test with d… 764ms
     ✓ scan-diff does not match a same-named test with c… 797ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 835ms
     ✓ --paths with no match exits 1 633ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 594ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1034ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1007ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1502ms
     ✓ scan-diff ignores a removed comment in a test file 809ms
     ✓ scan-diff ignores an assertion moved within the file 807ms
     ✓ scan-diff still reports a removed assertion 755ms
     ✓ scan-diff reports an assertion re-added only outside the test file 788ms
     ✓ scan-diff finds an added pytest mark skip 981ms
     ✓ scan-diff finds an added unittest skip 911ms
     ✓ scan-diff finds an added bare skip call 770ms
     ✓ scan-diff ignores a quoted skip in a documentation file 825ms
     ✓ scan-diff ignores a marker literal in a non-test source file 910ms
     ✓ scan-diff ignores an assertion whose expectation changed 987ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 807ms
     ✓ scan-diff reports a deleted test file 888ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 682ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4222ms
     ✓ publishes local code with a CI running head before bookkeeping 4348ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 8108ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5871ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 4028ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 5087ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 3433ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 3170ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 5676ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 3302ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 3060ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 2026ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 2275ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1182ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2947ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 3021ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2833ms
     ✓ --merge-docs skips an empty bkit:generate script 2405ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1927ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2782ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3820ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2601ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 3025ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 4179ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 2023ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 999ms
     ✓ exits 10 when the fetch fails 891ms
     ✓ refuses --merge-docs with --head, and an unknown --head 937ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2539ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2391ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2872ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 2373ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2038ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1575ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 2466ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2408ms
     ✓ a failed install stops ship (16) 1571ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1791ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1615ms
     ✓ exits 10 when the fetch fails 1174ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 851ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4025ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2502ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2608ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1250ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4118ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1118ms
     ✓ reports undeclared and runs nothing with an empty script 1113ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1131ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1551ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1053ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1505ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 538ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 564ms
     ✓ explicit `bkit help` prints the same usage and exits 0 513ms
     ✓ `bkit check --claude` (stray module flag) errors 500ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 509ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1206ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1662ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 1118ms
     ✓ finishes validated CI evidence rounds without local clamp records 515ms
     ✓ finishes a CI round only with its own failed job count 688ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 548ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ build-group-start records parentSha and group 341ms
     ✓ carries extra fields, parsed as JSON when they are JSON 549ms
     ✓ reports a failed commit with exit 8 without writing the row 606ms
     ✓ a failed commit leaves no row staged in the index 611ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 737ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 648ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 780ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 416ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 823ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 503ms
     ✓ --ref reads the status file as committed on that ref, not from disk 491ms
     ✓ --ref exits 3 when the ref does not carry the status file 550ms
     ✓ fails on a placeholder left in the artifact 456ms
     ✓ fails when the row's verdict differs from the artifact's 466ms
     ✓ fails when the row does not list the artifact, or carries another attempt 511ms
     ✓ fails on a missing artifact 507ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 578ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 395ms
     ✓ fails a run-tests row missing its scope, and an empty scope 583ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 667ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 892ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1231ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 881ms
     ✓ --post needs --number; without --post there is no tracker key 308ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 357ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 777ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 532ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 442ms
     ✓ --attempt-of checks the row carries the derived counter 422ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 599ms
     ✓ a step that is not a code step never runs bkit:generate 532ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1652ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1700ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1307ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 813ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1328ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1413ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1255ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1781ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1311ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1470ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1338ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1491ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1368ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1888ms
     ✓ refuses steps done for build-plan-tests in the build workflow 471ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 904ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 3106ms
     ✓ vitest — with no report path the test file is left as it was 1818ms
     ✓ a run naming files of two kinds is refused as a usage error 942ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1294ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1773ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 871ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1065ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31287ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 214298ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1989ms
     ✓ isolates two overlapping executed gates sharing requested output paths 4617ms
     ✓ keeps a queue-only contender from changing another gate's evidence 4366ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 5369ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 8301ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3915ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 2061ms
     ✓ uses tested on a local formal row with no source discriminator 4511ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 7379ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 12130ms
     ✓ diagnostic comparison runs each unchanged failed file once 3732ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2835ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1566ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 2488ms
     ✓ cannot verify a comparison when the runner edits the tracked source 3042ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 5485ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2817ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 10408ms
     ✓ does not attribute a later report generation to the original suite 4496ms
     ✓ compares distinct classes in one file with one runner invocation 4420ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 8276ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2338ms
     ✓ keeps gate generations separate across resume and reused log retries 4979ms
     ✓ recognizes passing reports and custom logs by captured provenance 2071ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1218ms
     ✓ a failing file absent at the base commit is the branch's 805ms
     ✓ no JUnit report reads unknown 357ms
     ✓ an undeclared bkit:test:file reads unknown 548ms
     ✓ a failed base install reads unknown and removes the worktree 825ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1065ms
     ✓ copies the worktreeCopy entries into the base checkout 950ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 5326ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1530ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1408ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1260ms
     ✓ the base test run does not inherit the hooks-off git config 1183ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ refuses to append to symlinked status file targets during tests run 2710ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 4762ms
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests | 2 failed) 94060ms
   ✓ Markdown CI references (5)
     ✓ preserves the identity of actions/runs/123 5ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1072ms
     ✓ saves the failed job count without the capstone job 364ms
     ✓ a CI selection keeps the failed job names, capstone left out 958ms
     ✓ counts the capstone job when it is the only failed job 446ms
     ✓ saves no failed job count when no job failed 471ms
     ✓ counts fallback evidence jobs without the capstone job 145ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 124ms
     ✓ filters branch and PR discovery by configured workflow and exact head 778ms
     ✓ freezes explicit workflow run attempt and all failed job pages 344ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1900ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1781ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ runs/<id>/jobs returns the captured jobs list, --paginate is accepted 64ms
     ✓ runs?head_sha=<unknown> returns total_count 0 (no-run shape) 42ms
     ✓ BKIT_FAKE_GH_API_ERROR=1: every api call exits 1 with stderr 45ms
     ✓ rate_limit returns the requested fixture state 62ms
     ✓ non-api argv exits non-zero (loud on an unmocked boundary) 43ms
     ✓ BKIT_FAKE_RATELIMITED=1: the run list fails rate-limit-shaped, rate_limit still answers 133ms
     ✓ --paginate emits one document per page; --slurp collapses them into an array 154ms
     ✓ rejects a '../'-laden SHA (no path traversal out of the runs dir) 54ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 2298ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1970ms
     ✓ checks the named repository base and fails closed on missing evidence 713ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 531ms
     ✓ rejects MCP green runs from another workflow at the same head 653ms
     ✓ rejects MCP capstone jobs belonging to another run 941ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 925ms
     ✓ accepts a green capstone at the head (exit 0) and says so 220ms
     ✓ rejects a failed run (12) 173ms
     ✓ rejects no run at the head (10) 75ms
     ✓ rejects runs that have not completed (11) 98ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ rejects a green run whose capstone concluded 'action_required' (12) 235ms
     ✓ rejects a green run whose capstone concluded 'stale' (12) 130ms
     ✓ rejects a green run whose capstone concluded 'startup_failure' (12) 146ms
     ✓ exit 12 failed steps (10)
       ✓ a stale register alone is regenerable; the capstone is left out 155ms
       ✓ both floor steps failing is regenerable 147ms
       ✓ any failed step off the list makes the whole result unregenerable 130ms
       ✓ a job that concluded 'failure' with no failed step is {job}/ and unregenerable 135ms
       ✓ a job that concluded 'timed_out' with no failed step is {job}/ and unregenerable 150ms
       ✓ a job that concluded 'cancelled' with no failed step is {job}/ and unregenerable 111ms
       ✓ a timed-out step counts as failed 123ms
       ✓ bkit.testing.ciGenerated adds steps to the floor 264ms
       ✓ a step name alone does not match a {job}/{step} entry in another job 139ms
       ✓ refusals other than a failed run carry no failed steps 70ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 176ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ sees a skipped lane on page 2 of a paginated jobs list, and the capstone on page 1 129ms
     ✓ a newer in-flight re-dispatch does not mask a completed green at the head 146ms
     ✓ tells an API error (20) from no run (10) 253ms
     ✓ shapes a rate-limit refusal from rate_limit (20) 97ms
     ✓ stderr noise on a successful gh call does not corrupt the JSON read 134ms
     ✓ an unparseable jobs response is an API error (20), not a missing capstone (13) 158ms
     ✓ gh missing from PATH exits 80 (use the MCP fallback), not an API error 6ms
     ✓ BKIT_SHIP_GATE_OVERRIDE (4)
       ✓ pinned to the refused head turns the refusal into 0 and appends the audit row 102ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
       ✓ a malformed ciRequired falls back to none, never crashes 131ms
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 274ms
     ✓ missing --head is a usage error (2) 2ms
     ✓ an empty --head= is a usage error (2), not a gate refusal 18ms
     ✓ --event (5)
       ✓ --event push ignores a pull_request run: no push run is 10, not 11 63ms
       ✓ without --event the in-flight pull_request run reads as in progress (11) 63ms
       ✓ --event push selects the green push run beside an in-flight pull_request run 110ms
       ✓ --event push reds on a failed push run even when a newer pull_request run is green 127ms
       ✓ without --event the newer green pull_request run masks the failed push run 133ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 217ms
       ✓ a run still in progress whose capstone already passed passes 172ms
       ✓ a capstone still running is in progress (11) 126ms
       ✓ a failed capstone fails (12) even when every other job passed 128ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 267ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 205ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 442ms
       ✓ a source change past the validated head refuses (17) and names the path 155ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 323ms
       ✓ --validated equal to --head is the plain head check 111ms
       ✓ --validated without --month / --fid is a usage error (2) 64ms
       ✓ a validated sha that is not an ancestor refuses (17) 103ms
   ✓ bkit runs mirror (18)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ no push run yet inside the absent window keeps waiting 1ms
     ✓ still in progress at --max-minutes -> 4 1ms
     ✓ two API errors are retried; the third in a row -> 20 1ms
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 155ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 318ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ the dispatch probe matches the capstone's lane namespace, case-insensitive, by name or context 4ms
     ✓ is bounded: ceil(budget / interval) attempts, no sleep after the last 2ms
     ✓ found stops polling; every poll erroring is err with allErrored 4ms
     ✓ a sleep that overruns its window is blocked: hand the poll to the agent 2ms
     ✓ PR completed = no open checks; run targets are head-anchored 4ms
     ✓ CLI: found exits 0; --once not found exits 81 (end the turn, call again) 248ms
     ✓ CLI: the run probe reads the configured CI workflow, and --dispatch-if-absent triggers it 214ms
     ✓ CLI: a failed gh workflow run exits 5 259ms
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1260ms
     ✓ CLI: usage errors exit 2 41ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 862ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1006ms
     ✓ a failed re-trigger push names the cause in the log 663ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1984ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 2680ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 990ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 583ms
     ✓ gh-error: every poll errored 163ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 741ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 784ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 610ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 2069ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 115ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 130ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 123ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 133ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1473ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1425ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 919ms
     ✓ re-trigger on dev only uses the record of its own FID 272ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 715ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ flags [SKIP CI] inherited into the landed commit body 145ms
     ✓ passes a clean body, and a deliberate token in the SUBJECT (docs-only close) 290ms
     ✓ an empty or unreadable sha is an error, not a clean result 127ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --pr gates the PR's current head 317ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --snapshot without --repo leaves its run list unscoped 332ms
     ✓ --squash-of gates the PR's squash commit; --capstone-only --record writes ship-merge-ci 314ms
     ✓ a refused capstone records FAIL with its reason 375ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 337ms
     ✓ --capstone-only --record writes no ship-merge-ci row while no run yet: exit no-run-at-this-head is not a verdict 192ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1488ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 423ms
       ✓ an unreadable squash commit is an API error (20) before any wait 82ms
       ✓ needs --squash-of 2ms
     ✓ an unreadable PR is an API error (20) with no head 89ms
     ✓ takes exactly one of --head, --pr, --squash-of 26ms
   ✓ bkit runs revalidate (7)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 548ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 510ms
     ✓ ref uppercases a Linear or Jira key 4ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 324ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 410ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 548ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 299ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 520ms
     ✓ debug: a failure test run is a failed run 491ms
     ✓ debug: a timed_out test run is a failed run 452ms
     ✓ debug: a startup_failure test run is a failed run 446ms
     ✓ debug: a test run still in progress or cancelled is not returned 309ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 523ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 375ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 839ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 228ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 616ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 893ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 708ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 613ms
     ✓ --file and --step go together 459ms
   ❯ bkit runs handoff (10)
     × derives handoff decisions from persisted poll observations and target identity 162ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 896ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 683ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 752ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 948ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1059ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1091ms
     × the gate and runs handoff reach the same verdict: repoll, no run and CI declared 245ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 1021ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 977ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 748ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3570ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1384ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 398ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1490ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 360ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 307ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 305ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 317ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 338ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 326ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 625ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 344ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 313ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 350ms
     ✓ PASS is 0 failures with or without reports 711ms
     ✓ clears a previous attempt's reports before the gate runs 427ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 344ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 385ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1449ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 762ms
     ✓ numbers runs within the workflow's active run and per step 1818ms
     ✓ tests run --file records the tested snapshot on its test-run row 728ms
     ✓ a FAIL test-run row records each failing case as file and name 680ms
     ✓ a PASS test-run row records no failed tests 1547ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 648ms
     ✓ without --file no row is written and the output carries row null 470ms
     ✓ preserves the formal result when local evidence capture is unavailable 1624ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1131ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1678ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2474ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1346ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1029ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 451ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1633ms
     ✓ changed-since refuses a sha that names no commit 549ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 984ms
     ✓ a deleted file that no file mentions passes and the log says so 603ms
     ✓ a failed importer search runs the whole check 978ms
     ✓ --changed-since=feature-base starts at the feature's start commit 956ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 780ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 1063ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 640ms
     ✓ a failing required push gate leaves the failed marker 560ms
     ✓ uncommitted code blocks the receipt until it is committed 998ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 602ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 421ms
     ✓ a planned test absent from a loaded report is a missing gap 422ms
     ✓ a file that fails to load is a red of kind red-not-loaded 770ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 764ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 382ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1067ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 407ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 493ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 721ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 635ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 657ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 893ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 738ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1183ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 779ms
     ✓ green: lists each gap kind, with the runner output 659ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1662ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 717ms
       ✓ green clears an exception-only task from a human commit 447ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 724ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 585ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 497ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 515ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 697ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 630ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 773ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 806ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 402ms
     ✓ fails with a fetch error when there is no origin to rebase onto 520ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 323ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 381ms
     ✓ tells a caller inside the removed worktree where to cd 512ms
     ✓ fails with its own exit code when git cannot remove a marked path 450ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1488ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1185ms
     ✓ counts files committed since --base 550ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 851ms
     ✓ runs nothing and exits 0 when no file changed 533ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 601ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 1058ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 960ms
     ✓ staging failure: exit 4 and no commit is created, no false success 601ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 999ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 399ms
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 418ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 459ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 362ms
       ✓ real appended decision revisions reach only their run summary after resume 1808ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 63883ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2441ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2520ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1431ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1480ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1329ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 770ms
     ✓ runs the full gate for replayed debug code 1514ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2909ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1425ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1795ms
     ✓ a push that fails without a server answer is returned once, never retried 1605ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2608ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1339ms
     ✓ lands from a clone whose fetch refspec omits dev 1814ms
     ✓ build throwing stops the landing and removes the throwaway checkout 456ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 77339ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 877ms
     ✓ names each net-new and worsened finding in the log and the JSON 639ms
     ✓ fails on a net score rise with no net count change 519ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 584ms
     ✓ treats a net score at or below 0.001 as float noise 579ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 949ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 470ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 668ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 1158ms
     ✓ exits 4 on a dropped net field instead of silently passing 1136ms
     ✓ exits 4 on no summary instead of silently passing 1178ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5257ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1542ms
     ✓ a genuinely new finding fails the gate 1394ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1673ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1435ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 584ms
     ✓ explicit globs can select ignored prose and nested checkout files 433ms
     ✓ fails closed when the git index cannot be read 321ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 404ms
     ✓ fails when vale sync cannot restore the required styles 309ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 575ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 371ms
     ✓ is a usage error when the commit cannot be read 418ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 519ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 385ms
     ✓ exits 1 naming the files outside, whatever the commit message says 430ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 727ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 472ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 429ms
> [bkit] TRUNCATED HERE — 83 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 52484ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 4307ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3512ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 482ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 443ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 438ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 4093ms
     ✓ does not fall back through a malformed later success receipt 2050ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 976ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1129ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1440ms
     ✓ a gate that has not finished leaves no failed receipt 1214ms
     ✓ the restore step leaves another worktree's .failed file alone 1588ms
     ✓ a pending attempt whose process is gone is not treated as running 3646ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2849ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 1108ms
     ✓ does not record a committed tree 825ms
     ✓ records no proof for a failed gate or lighter gate 1412ms
     ✓ requires integration proof when integration is declared 2045ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 3582ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 532ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 329ms
     ✓ retries a failed create once, and exits 5 when it fails twice 400ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 2611ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ returns the open PR for the current branch, filtering by --base when given 310ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 319ms
     ✓ exits 4 when gh errors and 80 when it needs auth 447ms
   ✓ bkit prs scan-body (10)
     ✓ flags [skip ci] in the landed commit body (exit 1) 306ms
     ✓ passes a deliberate token in the SUBJECT with a clean body (docs-only close) 381ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 412ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 333ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 311ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 508ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 491ms
     ✓ prs merge refuses when the PR base is unknown 302ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 349ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ updates when dev's branch protection requires status checks 378ms
   ✓ bkit prs checks (7)
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 326ms
     ✓ is not green when a check failed, naming it (exit 1) 301ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 471ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 328ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 561ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 364ms
     ✓ decisions skip exits 1 when the Source changed header is missing 514ms
     ✓ decisions skip exits 1 when an item is not Accept 579ms
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 13295ms
   ✓ bkit doctor — integration (8)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 526ms
     ✓ writes zero files (purely read-only — write-set assertion) 576ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 592ms
     ✓ reports opencode as absent when .opencode/ does not exist 554ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 309ms
     ✓ continues after friction and diagnostic writes fail without recursion 582ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 470ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2376ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4209ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2995ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 947ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 513ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1157ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 472ms
     ✓ challenge gate without --base sizes only the branch's own lines 572ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 9883ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 363ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1832ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 493ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4042ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 12174ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 691ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1836ms
     ✓ a refused dev push is logged, never fails the close 1520ms
     ✓ an unreachable remote is logged, never fails the close 594ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 12549ms
   ✓ orthogonal workflow queues (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 538ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1196ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 374ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 7528ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 371ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1363ms
     ✓ runGit names ENOBUFS when output passes the limit 922ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 835ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 313ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1022ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (50 tests) 3811ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 995ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 894ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 846ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 747ms
   ✓ template bkit-ci.yml, filled in (3)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 431ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 272ms
 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests | 1 failed) 450ms
   ❯ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 220ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ every recommendation line in the workflows names a letter 5ms
     ✓ every recommendation line in the templates and the prompts names a letter 23ms
     × every answer branch after a lettered question accepts the option letter 15ms
     ✓ every answer-routing step maps a lettered reply to its option name 4ms
     ✓ every open-question rule in the prompts names the lettered option form 13ms
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/question-option-format.test.ts > question option format: one layout across the corpus > every answer branch after a lettered question accepts the option letter
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/runs.test.ts > bkit runs handoff > derives handoff decisions from persisted poll observations and target identity
Error: ENOENT, No such file or directory '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-handoff-vVb4iJ/.git/objects'
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:151:8
    149|     }
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/runs.test.ts > bkit runs handoff > the gate and runs handoff reach the same verdict: repoll, no run and CI declared
Error: ENOENT, No such file or directory '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-handoff-s1DEko/.git/objects'
 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:151:8
    149|     }
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.


 Test Files  2 failed | 77 passed (79)
   Affected  79 of 269 test files (related to 34 files)
      Tests  3 failed | 5660 passed | 3 skipped (5666)
   Start at  08:52:43
   Duration  846.93s (tests 99%, import 1%)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests | 1 failed) 667ms
   ❯ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 306ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ every recommendation line in the workflows names a letter 11ms
     ✓ every recommendation line in the templates and the prompts names a letter 38ms
     × every answer branch after a lettered question accepts the option letter 30ms
     ✓ every answer-routing step maps a lettered reply to its option name 10ms
     ✓ every open-question rule in the prompts names the lettered option form 22ms
> [bkit] TRUNCATED HERE — 73 lines omitted. Dropped content was NOT read.
[test] core: .bkit/allowlist.json

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 94 lines omitted. Dropped content was NOT read.
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (6)
     ✓ short wrapper forms, env -S with a separate script word and bare env - enforce deny, ask, and private-key tiers across all five hosts 2357ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 1218ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 3448ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 1448ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 8602ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 8531ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1807ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 9923ms
> [bkit] TRUNCATED HERE — 126 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 524ms
     ✓ reads Test attempt from a tests pause 526ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3126ms
     ✓ workflows fail before the lock keeps the waiting next label 310ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 700ms
     ✓ merged ship failure preserves label order while replacing stale next labels 377ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 754ms
     ✓ writes no row when status.jsonl does not exist 723ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 644ms
     ✓ aborts a rebase only when one is in progress 1352ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1063ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1121ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 715ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2460ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 759ms
     ✓ --max-exceeded says a handover is due without any sentinel 502ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 640ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 704ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 722ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 459ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 347ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 430ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 431ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 539ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 552ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 688ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 628ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 573ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 745ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 537ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 626ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 512ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1916ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1995ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1396ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1564ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 929ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1577ms
     ✓ skips an error file in the log folder that is a directory 1498ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1492ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1125ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1005ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 546ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 590ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 580ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 506ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 486ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 442ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 522ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 470ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 781ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 569ms
     ✓ bkit workflows fail treats an empty --next-step as absent 365ms
     ✓ a debug run in SOAK mode always needs a handover 456ms
   ✓ bkit workflows close (31)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1863ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 833ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 731ms
     ✓ records ending held and publish false on the workflow-done row 646ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 477ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 754ms
     ✓ an unwritable stats path is logged and never fails the close 684ms
     ✓ appends the completeness row before the workflow-done row 1537ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1564ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1250ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1872ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1378ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1428ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 1061ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1155ms
     ✓ --number without --outbox is a usage error 1086ms
     ✓ --flush is ship only 410ms
   ✓ bkit workflows handover (61)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 548ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 517ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2466ms
     ✓ --flush with nothing to record commits and pushes nothing 776ms
     ✓ --flush carries the named worktree's logs into the dev commit 1454ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1833ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2187ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1997ms
     ✓ closePr titles the PR by the record it carries 1911ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14365ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 6465ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6617ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2773ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2009ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2274ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2715ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3964ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5377ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13882ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3831ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3528ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3473ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1762ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1307ms
     ✓ a close that landed releases the lock 1684ms
     ✓ removes the worktree before it releases the lock 1705ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1922ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1569ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 550ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 638ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 325ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1564ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1589ms
       ✓ a run closed by workflow-failed keeps no parked copy 1548ms
       ✓ a run closed by workflow-done keeps no parked copy 2005ms
       ✓ a FAILED run gets no row 2117ms
       ✓ a DONE run gets no row 1719ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1701ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 387ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 1068ms
     ✓ refuses a code conflict and aborts the rebase on the spot 1165ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1248ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 869ms
     ✓ produces byte-identical output to merge=union 2252ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1431ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1491ms
     ✓ refuses a lockfile whose regenerate command fails 1008ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1863ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 2138ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 1024ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1378ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1553ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1921ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1098ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 886ms
       ✓ runs (0) with the landed path count once dev moved 1658ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 627ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 726ms
         ✓ compares with origin/dev when local dev is behind it 998ms
         ✓ names the ref it skipped on when local dev and origin/dev match 399ms
         ✓ errors (2) when --against is given as well 348ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 716ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2225ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 4002ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 1046ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1500ms
     ✓ --mode=abort pushes when the branch has no open PR 1197ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1181ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 1167ms
     ✓ --open-pr carries the MCP answer and skips gh 1201ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1831ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2184ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3778ms
     ✓ skip-ci HEAD on the replay is refused 925ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1685ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 638ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 951ms
     ✓ a fetch that fails exits 10 475ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 576ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 1034ms
     ✓ scan-diff attributes deletion to its old test ins… 1139ms
     ✓ scan-diff consumes each moved assertion once and … 1016ms
     ✓ scan-diff does not match identical assertions fro… 1143ms
     ✓ scan-diff does not match the same leaf test name … 1035ms
     ✓ scan-diff does not match a same-named test with d… 1126ms
     ✓ scan-diff does not match a same-named test with c… 1520ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1455ms
     ✓ --paths with no match exits 1 946ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 759ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1383ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1556ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 571ms
     ✓ scan-diff ignores a removed comment in a test file 726ms
     ✓ scan-diff ignores an assertion moved within the file 594ms
     ✓ scan-diff still reports a removed assertion 571ms
     ✓ scan-diff reports an assertion re-added only outside the test file 541ms
     ✓ scan-diff finds an added pytest mark skip 655ms
     ✓ scan-diff finds an added unittest skip 661ms
     ✓ scan-diff finds an added bare skip call 1034ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1059ms
     ✓ scan-diff ignores a marker literal in a non-test source file 982ms
     ✓ scan-diff ignores an assertion whose expectation changed 1002ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 983ms
     ✓ scan-diff reports a deleted test file 1053ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 783ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4418ms
     ✓ publishes local code with a CI running head before bookkeeping 5628ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7537ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5092ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3569ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2533ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1141ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1446ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2164ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1266ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1279ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 990ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1754ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1045ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2443ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2577ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2241ms
     ✓ --merge-docs skips an empty bkit:generate script 1965ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1534ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1033ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1522ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1043ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1159ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1474ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 834ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 396ms
     ✓ exits 10 when the fetch fails 386ms
     ✓ refuses --merge-docs with --head, and an unknown --head 411ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1012ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1008ms
     ✓ sync writes --sentinel under a linked folder inside the repository 946ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 873ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 978ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1034ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 882ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1013ms
     ✓ a failed install stops ship (16) 877ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 799ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 787ms
     ✓ exits 10 when the fetch fails 574ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 411ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1920ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1517ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1381ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 830ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2700ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 505ms
     ✓ reports undeclared and runs nothing with an empty script 497ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 748ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 780ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 473ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 330ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 311ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 321ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 413ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 364ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 386ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 458ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 386ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 449ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 340ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 329ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 343ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 381ms
     ✓ .husky/pre-push: a gate fails → no disk prune 373ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 409ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 359ms
     ✓ a stale register stops the push before any gate runs 337ms
     ✓ bkit check fails → the push stops before any gate runs 316ms
     ✓ the dependency audit runs before any gate, when its script is present 414ms
     ✓ no dependency-audit script → skipped, the gates still run 351ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 509ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 449ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 535ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 460ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 567ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 473ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 541ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 492ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 302ms
     ✓ branch with no open PR → no check, push goes on 350ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 340ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 421ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 425ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 1367ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 357ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 385ms
     ✓ untrusted .envrc still prints the direnv allow line 464ms
     ✓ no .envrc → no direnv call 760ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1439ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1360ms
     ✓ base fetch fails → warns, gates run 1772ms
     ✓ dev push → no PR lookup 1285ms
     ✓ min push of a conflicting PR → blocked 1826ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 2481ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2182ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2911ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4600ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2799ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1560ms
     ✓ uses tested on a local formal row with no source discriminator 3341ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4650ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6307ms
     ✓ diagnostic comparison runs each unchanged failed file once 2140ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1706ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 919ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1405ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1939ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3198ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1862ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 6369ms
     ✓ does not attribute a later report generation to the original suite 3054ms
     ✓ compares distinct classes in one file with one runner invocation 3140ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 6072ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1668ms
     ✓ keeps gate generations separate across resume and reused log retries 3657ms
     ✓ recognizes passing reports and custom logs by captured provenance 3328ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 876ms
     ✓ a failing file absent at the base commit is the branch's 448ms
     ✓ an undeclared bkit:test:file reads unknown 336ms
     ✓ a failed base install reads unknown and removes the worktree 427ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 638ms
     ✓ copies the worktreeCopy entries into the base checkout 626ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 4014ms
     ✓ a pull_request-event CI run at the base sha does not settle none 834ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 669ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 983ms
     ✓ the base test run does not inherit the hooks-off git config 744ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1357ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 628ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 584ms
     ✓ explicit `bkit help` prints the same usage and exits 0 582ms
     ✓ `bkit check --claude` (stray module flag) errors 519ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 594ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1233ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1109ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ keeps published build completion and PR links in one terminal comment 6448ms
     ✓ continues after the prepared completion source disappears 3455ms
     ✓ records preparation and session association failures despite successful delivery 3698ms
     ✓ associates startup and run across restart or starts fresh safely 5294ms
     ✓ keeps successive phase runs separate in adopted and worktree execution 15691ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
[bkit-install] core: scripts/slop/bkit-slop-type-suppression.mjs left unchanged (the copy differs from the shipped version); merge the corrected .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs by hand to avoid false skip/focus findings in inert text
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy differs from the shipped version); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then waiting runs take the lock out of arrival order
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy never writes LOCAL_STACK_LOCK_STATUS_FILE); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then a lock wait that gives up reads as a gate failure (exit 1) instead of exit 81
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy has no LOCAL_STACK_LOCK_HOLD_S hold limit); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then a hung run holds the tests lock until someone stops it by hand

> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 173 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 141 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 545ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3842ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1424ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 877ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 354ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 330ms
   ✓ bkit tests run --artifact (5)
     ✓ a log under the outbox is named main-checkout relative in the record 313ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 870ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 376ms
     ✓ numbers runs within the workflow's active run and per step 963ms
     ✓ tests run --file records the tested snapshot on its test-run row 323ms
     ✓ a FAIL test-run row records each failing case as file and name 319ms
     ✓ a PASS test-run row records no failed tests 847ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 416ms
     ✓ preserves the formal result when local evidence capture is unavailable 1175ms
   ✓ bkit tests run --changed-since (20)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 909ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 830ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1264ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 794ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 486ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 487ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 558ms
     ✓ a deleted file that no file mentions passes and the log says so 380ms
     ✓ a failed importer search runs the whole check 518ms
     ✓ --changed-since=feature-base starts at the feature's start commit 618ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 482ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 588ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 458ms
     ✓ a failing required push gate leaves the failed marker 408ms
     ✓ uncommitted code blocks the receipt until it is committed 660ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 423ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 324ms
     ✓ a planned test absent from a loaded report is a missing gap 311ms
     ✓ a file that fails to load is a red of kind red-not-loaded 477ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 515ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 369ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 726ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 879ms
     ✓ per-test proof (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 490ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 415ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 532ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 565ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 399ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 627ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 433ms
     ✓ green: lists each gap kind, with the runner output 460ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 989ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 397ms
       ✓ green clears an exception-only task from a human commit 323ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 578ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 701ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 429ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 337ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 384ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 351ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 347ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 408ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 852ms
     ✓ finishes validated CI evidence rounds without local clamp records 336ms
     ✓ finishes a CI round only with its own failed job count 505ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 342ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 411ms
     ✓ reports a failed commit with exit 8 without writing the row 429ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 317ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 327ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 461ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 468ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 312ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 348ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 429ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 654ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 434ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 438ms
     ✓ a step that is not a code step never runs bkit:generate 426ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1028ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 882ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 864ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 697ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 894ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1004ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 718ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1097ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 789ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 961ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 877ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 962ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 893ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1162ms
     ✓ refuses steps done for build-plan-tests in the build workflow 462ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 736ms
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 57737ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 571ms
     ✓ names each net-new and worsened finding in the log and the JSON 399ms
     ✓ fails on a net score rise with no net count change 403ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 397ms
     ✓ treats a net score at or below 0.001 as float noise 364ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 470ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 418ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 371ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 398ms
     ✓ exits 4 on a dropped net field instead of silently passing 360ms
     ✓ exits 4 on no summary instead of silently passing 395ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5374ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1468ms
     ✓ a genuinely new finding fails the gate 1081ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 871ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 870ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 516ms
     ✓ exits 1 naming the files outside, whatever the commit message says 438ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 966ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 670ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 539ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (71 tests) 100345ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 2745ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 1392ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 2033ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 1418ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
       ✓ refuses to dispatch uncounted when package.json cannot be read 864ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2073ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 1839ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 3456ms
     ✓ fix/** is not a routed surface (3)
       ✓ the workflow_run trigger filter covers feat/** and dev only 313ms
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 1069ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 1841ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 3474ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 1853ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 1805ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 2797ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 3416ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 2504ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 2089ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 2159ms
       ✓ a branch with no status.jsonl dispatches as before 1864ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 3212ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 4187ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 2337ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 2304ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1856ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2033ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1589ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1311ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1314ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 658ms
     ✓ runs the full gate for replayed debug code 952ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1514ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1417ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1176ms
     ✓ a push that fails without a server answer is returned once, never retried 1194ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1790ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1094ms
     ✓ lands from a clone whose fetch refspec omits dev 1427ms
     ✓ build throwing stops the landing and removes the throwaway checkout 311ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
     ✓ completes shipped local and selected CI evidence flows with classified captures 7037ms
     ✓ finishes local-only rounds through the actual Debug Step 3 commands 15746ms
     ✓ records the failed job count and reads an uncounted local round as unknown 9548ms
     ✓ finishes replacement CI evidence with the unchanged debug run number 6212ms
     ✓ finishes the first CI evidence round of the second debug run 4181ms
> [bkit] TRUNCATED HERE — 56 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 148 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] write: .claude/agents/bkit-build-plan-verify.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-failures.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 150 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 148 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ consumer-added extra key in opencode.json → check exits 0 (deep-contain, not drift) 2004ms
     ✓ opencode installed but no provider recorded → check exits 1 and names the fix 1725ms
     ✓ a consumer with no opencode host at all is not failed for a missing provider 2012ms
   ✓ #1053 — bkit check fails on a wrong entry for a rendered output (1)
     ✓ a wrong entry for a rendered mirror fails check and names the file, a wrong package.json entry does not 3654ms
   ✓ bkit check — antigravity detected from any plugin file (1)
     ✓ deleted plugin.json + neutered guardrails command + deleted guardrails hook → check exits 1 naming each 4178ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ bkit check with stale consumer prompts.md does not emit Missing model lookup 728ms
   ✓ Scenario: bkit check stale-marker gate is branch-scoped (#256) (2)
     ✓ on main: hard-fails (exit 1) and names the bkit-managed-stale BLOCKER 747ms
     ✓ on a feature branch: surfaces a non-blocking ADVISORY, no marker-drift hard-fail line 761ms
   ✓ cloud bootstrap fingerprint compare — adoption signal (1)
     ✓ bkit check reports a stale adopted cloud bootstrap with the template block to copy 793ms
[feat/test d4be8bb] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 27053ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1908ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1907ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1940ms
     ✓ does not fall back through a malformed later success receipt 1044ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 604ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 754ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 766ms
     ✓ a gate that has not finished leaves no failed receipt 506ms
     ✓ the restore step leaves another worktree's .failed file alone 492ms
     ✓ a pending attempt whose process is gone is not treated as running 1875ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1704ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 484ms
     ✓ does not record a committed tree 525ms
     ✓ records no proof for a failed gate or lighter gate 802ms
     ✓ requires integration proof when integration is declared 878ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1627ms
> [bkit] TRUNCATED HERE — 102 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 396ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 633ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 418ms
     ✓ lower names every counted file whose staged change is not yet committed 310ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 455ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 617ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1412ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 45443ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 411ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8345ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 330ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8298ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 966ms
   ✓ feature worktree › plain git reset with nothing to lose runs 547ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ a force push inside dollar-parentheses in quotes is refused 327ms
     ✓ a force push inside bash -c is refused 300ms
     ✓ a force push behind timeout, env and nice is refused 623ms
     ✓ a heredoc body of data is allowed and a heredoc fed to bash is judged 488ms
     ✓ a command over 256 KiB is cut on a character boundary 372ms
> [bkit] TRUNCATED HERE — 414 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 165 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 164 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 191 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 177 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 219 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 179 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 183 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 461 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1213ms
     ✓ counts files committed since --base 967ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1334ms
     ✓ runs nothing and exits 0 when no file changed 808ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 837ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 805ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 547ms
     ✓ stops the step when the command crashed or was misused 593ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 130 lines omitted. Dropped content was NOT read.
     ✓ uses top-level payload.cwd when args.Cwd is absent 782ms
     ✓ persists and consumes all digests when parallel hook processes run concurrently 2168ms
     ✓ recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file 2146ms
     ✓ recovers adviseOnce advisories after a corrupt retry file fails open once 683ms
     ✓ fails open within timeout when a retry lock cannot be broken 3326ms
     ✓ preserves the gateguard retry digest when a driver normalizes the payload before bkitGateguard 555ms
 ✓ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts (139 tests) 24170ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ only Claude separates a subagent sharing its parent's session id 312ms
     ✓ Antigravity denies a repeat read once with the note (view_file and read_file); the identical retry passes 717ms
     ✓ CJS hooks fail open on malformed stdin 374ms
     ✓ read_file uses 800-line default cap so lines 801-1600 are not flagged as repeat 843ms
     ✓ read_file with ByteOffset > 0 is not flagged as a repeat read 495ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ postCommentOnce still dedupes a retry of the latest comment body after A -> B -> A 312ms
   ✓ bounded nonfatal publication (10)
     ✓ contains exhausted append and create failures without fabricated success 317ms
     ✓ reserves new comment opportunity within total delivery budget 701ms
   ✓ trackerTarget (3)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 414ms
     ✓ invalidates missing corrupt and unsupported progress cache 1339ms
     ✓ contains cache read and write failures as standalone degradation 419ms
     ✓ records an engine-action row and skips the same key + body on a re-run 335ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 22647ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5723ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3807ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1427ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 641ms
     ✓ writes zero files (purely read-only — write-set assertion) 672ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 707ms
     ✓ reports opencode as absent when .opencode/ does not exist 682ms
> [bkit] TRUNCATED HERE — 449 lines omitted. Dropped content was NOT read.
[bkit-uninstall] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-uninstall] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-uninstall] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 793ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2256ms
     ✓ a refused dev push is logged, never fails the close 2240ms
     ✓ an unreachable remote is logged, never fails the close 780ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 13857ms
   ✓ bkit repo info (11)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 361ms
     ✓ counts commits behind origin/dev and the divergence age 491ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 1035ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 353ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit repo info — whether this repo's bkit is behind the newest release (4)
     ✓ prints the upgrade advisory when the pin is older than the newest release 312ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 304ms
     ✓ an unpinned repo reports nulls and asks no registry 363ms
 ✓ .bkit/core/engine/install/cloud-env.integration.test.ts (11 tests) 14750ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ Codex: the dependency install runs in the repo after a download step leaves it 344ms
     ✓ Claude session hook: context-fetch provisioning (3)
       ✓ runs every recipe through bkit context provision and tells the agent on stdout what failed 1492ms
       ✓ prints nothing to stdout when every recipe succeeds 1242ms
       ✓ logs and carries on when the installed bkit has no provision verb 422ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 378ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1371ms
     ✓ runGit names ENOBUFS when output passes the limit 1031ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1051ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 407ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1058ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 533ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 315ms
     ✓ follows summary cursors even when the first page is shorter than the limit 432ms
     ✓ reports excluded intervals as unread even when pagination finishes 332ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 405ms
     ✓ reports an unread remainder at the page cap 378ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 396ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ follows summary cursors even when the first page is shorter than the limit 434ms
     ✓ reports excluded intervals as unread even when pagination finishes 426ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 542ms
     ✓ reports an unread remainder at the page cap 345ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 344ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 182 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 195 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 178 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 173 lines omitted. Dropped content was NOT read.
[bkit-test] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 175 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 194 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 140 lines omitted. Dropped content was NOT read.
[bkit-test] Running template copies pass

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 165 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 846ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 763ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 423ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] migrate: docs/components.md -> docs/areas.md
> [bkit] TRUNCATED HERE — 96 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 447 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 182 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 372 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 185 lines omitted. Dropped content was NOT read.
docs/templates/bkit-audit-documentation.md       | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-duplication.md         | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-failures.md            | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-flakes.md              | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-gates.md               | delete                 | bkit-owned docs template — removed on full/core uninstall
> [bkit] TRUNCATED HERE — 220 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 283 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 182 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 181 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] [dry-run] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] [dry-run] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-test] write: .claude/agents/bkit-build-plan-verify.md
[bkit-test] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-test] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-test] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-test] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-test] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-test] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-test] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-test] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-test] write: .claude/agents/bkit-design-generate.md
[bkit-test] write: .claude/agents/bkit-design-organise.md
[bkit-test] write: .claude/agents/bkit-design-review-1.md
[bkit-test] write: .claude/agents/bkit-design-review-2.md
[bkit-test] write: .claude/agents/bkit-design-spike.md
[bkit-test] write: .claude/agents/bkit-design-update.md
[bkit-test] write: .claude/agents/bkit-plan-generate.md
[bkit-test] write: .claude/agents/bkit-plan-review-1.md
[bkit-test] write: .claude/agents/bkit-plan-review-2.md
[bkit-test] write: .claude/agents/bkit-plan-scope-check.md
[bkit-test] write: .claude/agents/bkit-plan-update.md
[bkit-test] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-test] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-test] write: .claude/agents/bkit-ship-update-docs.md
[bkit-test] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-test] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-test] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-test] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-test] write: .claude/agents/bkit-utility-update-failures.md
[bkit-test] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-test] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-test] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-test] claude: CLAUDE.md
[bkit-test] claude: .claude/settings.json
[bkit-test] claude: .claude/hooks/bkit-preflight.sh
[bkit-test] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-test] claude: .claude/hooks/bkit-readguard.cjs
[bkit-test] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-test] claude: .mcp.json
[bkit-test] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)

stdout | .bkit/core/engine/install/modules/claude.integration.test.ts > guardrails matcher › install ships one Bash|Read guardrails group and upgrade keeps a consumer hook on Bash
[bkit-install] write: .claude/commands/bkit-auto.md
[bkit-install] write: .claude/commands/bkit-build.md
[bkit-install] write: .claude/commands/bkit-debug.md
[bkit-install] write: .claude/commands/bkit-design.md
[bkit-install] write: .claude/commands/bkit-plan.md
[bkit-install] write: .claude/commands/bkit-ship.md
[bkit-install] write: .claude/agents/bkit-audit-generate.md
[bkit-install] write: .claude/agents/bkit-build-challenge-1.md
[bkit-install] write: .claude/agents/bkit-build-challenge-2.md
[bkit-install] write: .claude/agents/bkit-build-install-skills.md
[bkit-install] write: .claude/agents/bkit-build-plan-convert.md
[bkit-install] write: .claude/agents/bkit-build-plan-current.md
[bkit-install] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .claude/agents/bkit-build-plan-tasks.md
[bkit-install] write: .claude/agents/bkit-build-plan-tests.md
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .claude/agents/bkit-design-generate.md
[bkit-install] write: .claude/agents/bkit-design-organise.md
[bkit-install] write: .claude/agents/bkit-design-review-1.md
[bkit-install] write: .claude/agents/bkit-design-review-2.md
[bkit-install] write: .claude/agents/bkit-design-spike.md
[bkit-install] write: .claude/agents/bkit-design-update.md
[bkit-install] write: .claude/agents/bkit-plan-generate.md
[bkit-install] write: .claude/agents/bkit-plan-review-1.md
[bkit-install] write: .claude/agents/bkit-plan-review-2.md
[bkit-install] write: .claude/agents/bkit-plan-scope-check.md
[bkit-install] write: .claude/agents/bkit-plan-update.md
[bkit-install] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .claude/agents/bkit-ship-update-docs.md
[bkit-install] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-install] claude: CLAUDE.md
[bkit-install] claude: .claude/settings.json
[bkit-install] claude: .claude/hooks/bkit-preflight.sh
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-readguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .mcp.json
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write: .claude/commands/bkit-auto.md
[bkit-install] write: .claude/commands/bkit-build.md
[bkit-install] write: .claude/commands/bkit-debug.md
[bkit-install] write: .claude/commands/bkit-design.md
[bkit-install] write: .claude/commands/bkit-plan.md
[bkit-install] write: .claude/commands/bkit-ship.md
[bkit-install] write: .claude/agents/bkit-audit-generate.md
[bkit-install] write: .claude/agents/bkit-build-challenge-1.md
[bkit-install] write: .claude/agents/bkit-build-challenge-2.md
[bkit-install] write: .claude/agents/bkit-build-install-skills.md
[bkit-install] write: .claude/agents/bkit-build-plan-convert.md
[bkit-install] write: .claude/agents/bkit-build-plan-current.md
[bkit-install] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .claude/agents/bkit-build-plan-tasks.md
[bkit-install] write: .claude/agents/bkit-build-plan-tests.md
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .claude/agents/bkit-design-generate.md
[bkit-install] write: .claude/agents/bkit-design-organise.md
[bkit-install] write: .claude/agents/bkit-design-review-1.md
[bkit-install] write: .claude/agents/bkit-design-review-2.md
[bkit-install] write: .claude/agents/bkit-design-spike.md
[bkit-install] write: .claude/agents/bkit-design-update.md
[bkit-install] write: .claude/agents/bkit-plan-generate.md
[bkit-install] write: .claude/agents/bkit-plan-review-1.md
[bkit-install] write: .claude/agents/bkit-plan-review-2.md
[bkit-install] write: .claude/agents/bkit-plan-scope-check.md
[bkit-install] write: .claude/agents/bkit-plan-update.md
[bkit-install] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .claude/agents/bkit-ship-update-docs.md
[bkit-install] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-install] claude: .claude/settings.json
[bkit-install] claude: .claude/hooks/bkit-preflight.sh
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-readguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)

 ✓ .bkit/core/engine/install/modules/claude.integration.test.ts (36 tests) 1391ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (37 tests) 1498ms
   ✓ the repo (7)
     ✓ has no coverage findings 1227ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (373 tests) 1334ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 823ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (318 tests) 1219ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > writes plugin prompts + workflow skills, and stamps the managed version
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > never writes Codex's `.agents/skills/`
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

 ✓ .bkit/core/engine/shared/chats.test.ts (30 tests) 1003ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > is idempotent — a second render writes nothing
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > warns when Codex is also installed (skill-overlap advisory)
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > stays silent about the overlap when Codex is absent
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > antigravity-setup advisory describes SessionStart and hybrid swarm delegation
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

(node:14546) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 697ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 836ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-OZO4u4/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 541ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 649ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 340ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

stdout | .bkit/core/engine/install/write.test.ts > retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 590ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 509ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 409ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 488ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 436ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 358ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 433ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 421ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 738ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 606ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 130ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 127ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-9sGKGe/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 212ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (103 tests) 379ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (61 tests) 361ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 213ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (119 tests) 262ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 186ms
 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 166ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 202ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 244ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 156ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (77 tests) 230ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 156ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (11 tests) 131ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 81ms
(node:22017) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:22017) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 234ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 439ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (21 tests) 43ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 122ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (24 tests) 102ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 116ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 87ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 90ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 92ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 88ms
 ✓ .bkit/core/engine/checks/before/files.integration.test.ts (13 tests) 54ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 39ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 52ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 53ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > is idempotent — a second run changes nothing
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > dry-run writes nothing but records the same write set (the `bkit check` drift signal)
[test] [dry-run] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > regenerates a hand-edited file whole
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > picks up consumer allowed-domains from .agents/context.md
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records the fingerprint of its own domains list
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves the fingerprint when allowed-domains changes
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 62ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > removes the retired copy bkit recorded and records the removal
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > dry-run keeps the retired copy but reports the removal
[test] [dry-run] core: .bkit/allowlist.json
[test] [dry-run] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > leaves a .cursor/allowlist.json bkit never recorded alone
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 55ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 53ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 45ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 39ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 60ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 48ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 49ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797290522469.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797290522473.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797290522473.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797290522485.js — skipping

 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 34ms
 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 40ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 39ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 41ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (22 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 32ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 47ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 50ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 30ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/install/write.integration.test.ts (4 tests) 20ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 15ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 12ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/question-option-format.test.ts > question option format: one layout across the corpus > every answer branch after a lettered question accepts the option letter
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/workflows/bkit-debug.md:615: routes on an option name; state `A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.` first",
+ ]

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts:401:75
    399|     const branches = files.flatMap((f) => f.text.split("\n").filter((l…
    400|     expect(branches.length, "the workflows route on no answer").toBeGr…
    401|     expect(files.flatMap((f) => answerRoutingViolations(f.file, f.text…
       |                                                                           ^
    402|   });
    403|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 139 passed (140)
      Tests  1 failed | 9099 passed | 3 skipped (9103)
   Start at  09:06:51
   Duration  912.42s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797288757942-44869-d4f64f763ef4-D56dGB/reports/vitest-73650.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797288757942-44869-d4f64f763ef4-D56dGB/reports/node-45376.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (149.4645ms)
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (152.150833ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1414.860417ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (167.314667ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (824.9645ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (400.201083ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (445.780166ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (362.17325ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (544.900333ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (497.376084ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (433.99425ms)
ℹ tests 11
ℹ suites 0
ℹ pass 11
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 5347.4915

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797288757942-44869-d4f64f763ef4-D56dGB/reports/bats-EMnWeh tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..22
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 39 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 41 ms
ok 3 stub: the response selector is cleared before running its body # in 40 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 49 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 64 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 49 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 35 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 51 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 36 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 93 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 153 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 789 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 589 ms
ok 14 refresh drops a file deleted in the index from the build # in 481 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 614 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 287 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 183 ms
ok 18 an absent doc is built from the starter # in 166 ms
ok 19 a doc with one marker stops the run and is not written # in 176 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 152 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 140 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 135 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/step-table.ts
Found 0 warnings and 0 errors.
Finished in 394ms on 5 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/step-table.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt .bkit/core/prompts/bkit-build-plan-convert.md .bkit/core/workflows/bkit-build.md .bkit/core/workflows/bkit-debug.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/agents/bkit-build-plan-convert.md .claude/commands/bkit-build.md .claude/commands/bkit-debug.md .codex/agents/bkit-build-plan-convert.toml .cursor/agents/bkit-build-plan-convert.md .cursor/commands/bkit-build.md .cursor/commands/bkit-debug.md .opencode/agents/bkit-build-plan-convert.md .opencode/commands/bkit-build.md .opencode/commands/bkit-debug.md DETAILS.md dist/commands/workflow/context.js dist/commands/workflow/step-table.js docs/capabilities.md scripts/gate/bkit-text-ceiling.json
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: related, named
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 4453 of 31631 lines (328 KB of 2.2 MB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
