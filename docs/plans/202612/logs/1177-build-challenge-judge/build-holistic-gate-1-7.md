
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/plan-blocks.ts dist/commands/workflow/challenge.js dist/commands/workflow/plan-blocks.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/plan-blocks.ts dist/commands/workflow/challenge.js dist/commands/workflow/plan-blocks.js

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 373129ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 491ms
     ✓ install --claude does not write Serena or graphify examples 714ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 396ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 368ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 458ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 656ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2714ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1903ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1901ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3358ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4033ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4489ms
     ✓ malformed .mcp.json fails install instead of being overwritten 866ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4300ms
     ✓ an adopted copy of every template survives upgrade and check 4643ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4834ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 3949ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1499ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 8766ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4282ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2975ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 4004ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 6784ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 4053ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 4660ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 11685ms
     ✓ branded script migration is idempotent and dry-run writes nothing 13560ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 7547ms
     ✓ a dry-run hook and CI token migration writes nothing 3055ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 8447ms
     ✓ a second check-name migration writes nothing 7178ms
     ✓ a dry-run check-name migration writes and moves nothing 4271ms
     ✓ a second Vale migration and a dry run write nothing 9743ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 5052ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 4306ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 5168ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 3707ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 3125ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 3877ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 4488ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 3433ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 3292ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 4086ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 4408ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 5527ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 6117ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2829ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 870ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 809ms
     ✓ passes -w when the consumer is a pnpm workspace root 629ms
     ✓ starts the package runner for the install and the re-exec 1308ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 659ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 5384ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 6358ms
     ✓ migrates legacy ownership without changing project text or core ownership 16905ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 6010ms
     ✓ previews project document migration without mutating the checkout 3725ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 5735ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 6107ms
     ✓ upgrade names the missing root lint-staged config with the copy command 4342ms
     ✓ install names the missing root lint-staged config under its own log prefix 4057ms
     ✓ check names the missing root lint-staged config under its own log prefix 3972ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 3086ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 4016ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 3848ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 3855ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 3928ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 7213ms
     ✓ upgrade names each retired entry it removed 3132ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2954ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 6130ms
     ✓ upgrade over a contained settings file changes only the retired line 3199ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 2809ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 6676ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 11727ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 3653ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 3566ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 3678ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 3473ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 12326ms
     ✓ area migration runs with no tracker and with adoption declined 7036ms
     ✓ customised local guides forms and project rules survive upgrade 3253ms
     ✓ resolved migration repeats with identical repository bytes 4616ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 415189ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1436ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 13860ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1373ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1000ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 956ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 2349ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1862ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3011ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1201ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 848ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 566ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1109ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 989ms
     ✓ design installs dependencies like build and debug 1069ms
     ✓ plan installs dependencies like build and debug 1241ms
     ✓ design stops on a failed install (5) 1086ms
     ✓ plan stops on a failed install (5) 908ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1083ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1060ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 956ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1082ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2338ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 5962ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 5557ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 3506ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3249ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 3732ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 5404ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3627ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 3017ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 4205ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 4256ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 4076ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 4615ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 9648ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 5694ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 5216ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 5882ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 4428ms
     ✓ build: a leftover in a path with a space is set aside 5674ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 6110ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 4103ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 5580ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 4207ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 4032ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 4670ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 4413ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 3620ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 4419ms
     ✓ build: restoring a file over a fully saved directory succeeds 3794ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 3005ms
     ✓ build: saves an ignored submodule commit alone 6311ms
     ✓ build: saves an ignored submodule commit beside a source edit 5595ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 8299ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 5760ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 5382ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2876ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2903ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 5362ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 8794ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 6049ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 4409ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 4198ms
     ✓ build: honors a stable excludes file with different case in the config 4557ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2567ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 6339ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 4662ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 4567ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 4139ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 3860ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 5594ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 3650ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 4135ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 3458ms
     ✓ build: a submodule with a changed commit survives resume 5955ms
     ✓ build: a submodule with an inner edit survives resume 4847ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 3850ms
     ✓ build: a staged edit outside the record never rides into the carry commit 4310ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 4328ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 5708ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 7724ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 715ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 3540ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 3265ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 3942ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 4406ms
     ✓ commits leftovers when a copy entry points outside the checkout 3607ms
     ✓ never commits the entries setup copies in from the main checkout 3223ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 3149ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1776ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1766ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1704ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1741ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1826ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 2591ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 2077ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2607ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 3096ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1061ms
     ✓ leaves a clean worktree's history alone 2525ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3014ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3512ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 4425ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 4110ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 5394ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 4559ms
     ✓ does not mark a resumed worktree it did not create 1825ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1624ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 972ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 853ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 698ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 518ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 1042ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1796ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2846ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1626ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (253 tests) 448409ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 486ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 432ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 323ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 444ms
   ✓ bkit workflows fail (48)
     ✓ aborts a rebase only when one is in progress 469ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 413ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 460ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 978ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 320ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 332ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 317ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 932ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 912ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 461ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 396ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 361ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 368ms
     ✓ skips an error file in the log folder that is a directory 357ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 390ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 389ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 458ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 329ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 306ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 567ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 371ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 322ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 434ms
     ✓ a debug run in SOAK mode always needs a handover 441ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 784ms
       ✓ counts subagents of an earlier chat the run's session rows name 659ms
       ✓ records no context block, and still closes, outside a Claude Code session 752ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 598ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 735ms
     ✓ records ending held and publish false on the workflow-done row 540ms
     ✓ defaults the close row to ending done 547ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 745ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 789ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 798ms
     ✓ always writes the telemetry, whatever the runtime 634ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 552ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 793ms
     ✓ an unwritable stats path is logged and never fails the close 732ms
     ✓ appends the completeness row before the workflow-done row 814ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 658ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 582ms
     ✓ writes one completeness row per close 1089ms
     ✓ leaves out the previous run's rows that share a second with this run's start 503ms
     ✓ still closes when the completeness check throws 506ms
     ✓ still closes when the completeness row write throws 610ms
     ✓ ship: run.pr, size of the squash commit, and coverage 711ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 895ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 559ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 570ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 750ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1357ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1648ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 858ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 911ms
     ✓ --record-step writes the close step's row before workflow-done 728ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 765ms
     ✓ --number without --outbox is a usage error 764ms
     ✓ --flush is ship only 403ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 1251ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1145ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1146ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 995ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 682ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 371ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 352ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2538ms
     ✓ --flush with nothing to record commits and pushes nothing 1147ms
     ✓ --flush carries the named worktree's logs into the dev commit 2368ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3031ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 4528ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3790ms
     ✓ closePr titles the PR by the record it carries 3463ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 22228ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 9408ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 7868ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 5240ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 4249ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 4928ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 6033ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 5411ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6682ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 16079ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 5495ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 4685ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 5568ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 5036ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 4197ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 5392ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 5895ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 5622ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 4044ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 4931ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 9908ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 10296ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 7501ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 7922ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 7287ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 4865ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 7601ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 4603ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 4251ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1442ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 1070ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1607ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1157ms
       ✓ --ref, no push → route stop, no message 813ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1381ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 3851ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 4167ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2976ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3393ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2785ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 3256ms
     ✓ --push on dev never carries a row whose references name another feature 2994ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2982ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 7384ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 4649ms
     ✓ --push commits in the named worktree, not the checkout it runs from 2919ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3035ms
     ✓ preserves unlanded file deletions and ledger additions on close 6548ms
     ✓ preserves dirty work and uncertain branch evidence during close 6914ms
     ✓ preserves a local feature ref changed after its cleanup proof 6425ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3134ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2575ms
     ✓ a close that landed releases the lock 3023ms
     ✓ removes the worktree before it releases the lock 3401ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 5031ms
       ✓ a second refused close for one FID reuses the open ship-close PR 16418ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 6760ms
       ✓ closePr refuses when the PR base is unknown 4259ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2901ms
   ✓ bkit workflows promote (7)
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 436ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 619ms
     ✓ names the branch, not the remote-tracking ref, in each URL 482ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 498ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 431ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1004ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 830ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1655ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 804ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 767ms
     ✓ a second run's record does not let this FID's close commit 913ms
     ✓ record is present after workflows close and before the push 1534ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3176ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3727ms
       ✓ a run closed by workflow-failed keeps no parked copy 3534ms
       ✓ a run closed by workflow-done keeps no parked copy 3390ms
       ✓ a FAILED run gets no row 3712ms
       ✓ a DONE run gets no row 4075ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2852ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 341ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 391ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 952ms
     ✓ --plan is appended when the file exists and skipped when it does not 596ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 784ms
     ✓ a missing prompt file exits 13 536ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 709ms
     ✓ a grill file that was never appended is appended once, after a blank line 590ms
     ✓ a workflow with no grill file writes exactly the sections 428ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1417ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 820ms
     ✓ puts each --line after the summary, in flag order 839ms
     ✓ refuses --final-return without --summary-file 342ms
     ✓ --summary prints the file and keeps a copy in --outbox 923ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 815ms
   ✓ --session-dir on fail / close (3)
     ✓ a folder outside the outbox sessions folder is kept 437ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 379ms
     ✓ a resumed start with another session keeps the run's first link 493ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 516ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (320 tests) 504317ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 391ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 459ms
     ✓ a refused --continue carries git's own reason 344ms
     ✓ refuses a code conflict and aborts the rebase on the spot 359ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1005ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 688ms
     ✓ produces byte-identical output to merge=union 1112ms
     ✓ restores a trailing newline so the next append starts on its own line 771ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 503ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 675ms
     ✓ refuses a union that leaves a line which is not JSON 409ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 578ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 939ms
     ✓ refuses a lockfile whose regenerate command fails 614ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 727ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 655ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 806ms
     ✓ refuses and aborts when both sides changed the hand-written region 600ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 609ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 757ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1014ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 569ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 712ms
     ✓ refuses and aborts when a side deleted the install record 524ms
     ✓ refuses a conflicted doc the repo's script does not list 449ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 429ms
     ✓ removes a stale sentinel when the rebase succeeds 605ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 932ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1112ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 802ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1111ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1036ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 995ms
     ✓ refuses another feature's plan log and names the rule in the reason 640ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 541ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 863ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 702ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 443ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1036ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 719ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 964ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 589ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 936ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 1074ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1093ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1015ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 407ms
       ✓ skips (12) with no anchor 393ms
       ✓ skips (12) when the base is unreachable in this clone 423ms
       ✓ skips (12) when nothing landed since the base 478ms
       ✓ runs (0) with the landed path count once dev moved 923ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 451ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 870ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 539ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 765ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 2124ms
     ✓ runs exactly one git push 1473ms
     ✓ --set-upstream records the upstream 849ms
     ✓ refuses with no branch checked out 742ms
     ✓ --mode=dev refuses a feature checkout 701ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 2025ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2843ms
     ✓ --require-ci pushes as-is when dev has not moved 932ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1678ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2674ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 619ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 991ms
     ✓ --mode=abort pushes when the branch has no open PR 1027ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 958ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 599ms
     ✓ --open-pr carries the MCP answer and skips gh 787ms
     ✓ --mode=abort on dev pushes plainly without probing 812ms
     ✓ rejects an unknown mode 621ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 3379ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1450ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1650ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3692ms
     ✓ skip-ci HEAD on the replay is refused 1343ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3989ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 5828ms
     ✓ a level local dev is a plain push, recording nothing extra 2432ms
     ✓ a record with no commits pushes nothing 1519ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 1012ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1508ms
     ✓ a rewritten branch is refused, never forced 1161ms
     ✓ refuses dev and main with exit 21 and pushes nothing 1972ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 4753ms
     ✓ refuses a detached HEAD (exit 5) 1547ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 2337ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 2483ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 2093ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 2595ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 946ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1996ms
     ✓ an up-to-date branch is a no-op 1750ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2208ms
     ✓ a fetch that fails exits 10 1120ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1491ms
     ✓ scan-diff still reports a new skip when its test … 1307ms
     ✓ scan-diff reports a skip moved onto a different t… 991ms
     ✓ scan-diff does not cancel a skip moved between am… 968ms
     ✓ scan-diff does not spend an unchanged duplicate t… 1268ms
     ✓ scan-diff recognizes a renamed test file 1492ms
     ✓ scan-diff recognizes a suite moved into a differe… 1285ms
     ✓ scan-diff does not let unrelated additions hide a… 1244ms
     ✓ scan-diff attributes deletion to its old test ins… 1184ms
     ✓ scan-diff consumes each moved assertion once and … 1553ms
     ✓ scan-diff does not match identical assertions fro… 2030ms
     ✓ scan-diff does not match the same leaf test name … 1468ms
     ✓ scan-diff does not match a same-named test with d… 1637ms
     ✓ scan-diff does not match a same-named test with c… 1125ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1134ms
     ✓ --paths with no match exits 1 1249ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 1512ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 2114ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1238ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 892ms
     ✓ --marker reads a diff over 1 MiB 1172ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1118ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 1017ms
     ✓ scan-diff finds an added skip 1281ms
     ✓ scan-diff ignores a skip predating the base 905ms
     ✓ scan-diff reports a disabled test with its line 929ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1135ms
     ✓ scan-diff ignores a removed comment in a test file 927ms
     ✓ scan-diff ignores an assertion moved within the file 726ms
     ✓ scan-diff still reports a removed assertion 897ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1339ms
     ✓ scan-diff finds an added pytest mark skip 945ms
     ✓ scan-diff finds an added unittest skip 916ms
     ✓ scan-diff finds an added bare skip call 1180ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1093ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1069ms
     ✓ scan-diff ignores an assertion whose expectation changed 825ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 848ms
     ✓ scan-diff reports a deleted test file 1217ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 805ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 3205ms
     ✓ a title that already carries the marker is left alone 2115ms
     ✓ with no open PR: pushes the marker commit and edits no title 1921ms
     ✓ a re-run is deduped: no second marker commit 2071ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 2221ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 716ms
     ✓ --title-set skips gh entirely 1309ms
     ✓ refuses dev and main (exit 21) 596ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 3399ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 5275ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 3255ms
   ✓ branches sync feature reconciliation (16)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 6913ms
     ✓ continues only the explicitly recorded target through the public merge command 4642ms
     ✓ fetches the unseen feature head before classifying the base 2797ms
     ✓ fast forwards the feature before either base path is chosen 6076ms
     ✓ merges divergent feature tips without rebasing either side 3758ms
     ✓ continues the feature merge before starting a dev merge 13789ms
     ✓ publishes local code with a CI running head before bookkeeping 8440ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 9855ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 7425ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 4668ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 3486ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 6344ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2838ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 3445ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4984ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 3012ms
   ✓ branches sync (34)
     ✓ Path A when origin/dev is an ancestor of HEAD 1280ms
     ✓ Path B once dev moved; --head checks a given commit 1829ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1895ms
     ✓ --merge-docs merges dev when docs/ is behind 1975ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1721ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2688ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2170ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1979ms
     ✓ --merge-docs skips an empty bkit:generate script 1677ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1362ms
     ✓ --merge-docs never merges on dev itself 1301ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 2167ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1920ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1871ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 2166ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 1038ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 3434ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 3706ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 5720ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2502ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2270ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3123ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2136ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 3024ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1885ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 807ms
     ✓ exits 10 when the fetch fails 908ms
     ✓ refuses --merge-docs with --head, and an unknown --head 804ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2070ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2172ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 1641ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 923ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2 882ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 5122ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1344ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2157ms
     ✓ a failed install stops ship (16) 1646ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1849ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1904ms
     ✓ exits 10 when the fetch fails 1142ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 745ms
     ✓ preserves unlanded file type changes in the shared landed comparison 790ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1674ms
     ✓ names only the file whose branch version never reached dev 1681ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1672ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1658ms
     ✓ a path under a directory named : that dev never touched is not reported landed 766ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 469ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 641ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3089ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2998ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 4239ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3675ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 7716ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 9338ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1620ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1454ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1859ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 4628ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 4415ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2738ms
     ✓ uses tree entry equivalence for design and plan land cleanup 14208ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4064ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3208ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2958ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1827ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 5044ms
     ✓ land removes the worktree when only the copied .env is untracked 3663ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 4538ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 4065ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 5163ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3373ms
     ✓ landPr refuses a main-based PR without retrying 1378ms
     ✓ landPr refuses when the PR base is unknown 1751ms
     ✓ PR not open (closed): stops (17) at once, no retry 1936ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1789ms
     ✓ --attempt names the merge round in a fix commit 1848ms
     ✓ commits a rewritten and a deleted tracked file 1549ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 1549ms
     ✓ reports undeclared and runs nothing with no scripts 1027ms
     ✓ reports undeclared and runs nothing with an empty script 1083ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 2183ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 2108ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1355ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 1525ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 1373ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 1541ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 1895ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 738ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 953ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 184690ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 887ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 1715ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 2271ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 2961ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 1671ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 2169ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 1784ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 1935ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 1410ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 1907ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 2052ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 1157ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 1845ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 1284ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 1682ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1276ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 689ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 652ms
     ✓ explicit `bkit help` prints the same usage and exits 0 622ms
     ✓ `bkit check --claude` (stray module flag) errors 627ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 711ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1365ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1565ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 576ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 1715ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 2508ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 4466ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 4998ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 4552ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 4234ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 2966ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 5378ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 3529ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 6644ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 12688ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 3353ms
     ✓ a --codex install tells the reader how to act on the private-key status 3171ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 3226ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 11640ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 9540ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 10867ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 10744ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 5508ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 2983ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 5324ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 4514ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 3383ms
     ✓ preserves the contents of a legacy managed document when reinstalling 3311ms
     ✓ registers an adopted starter without duplicating project rows 5030ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 4708ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 2015ms
     ✓ built package upgrade preserves customised maps and form copies 2393ms
     ✓ built package reinstall preserves host tracker and guide choices 2756ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 153792ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1548ms
   ✓ preserves the requested event for selected-workflow verification 1167ms
   ✓ requires selected other-workflow success at the exact pushed head 2423ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1893ms
     ✓ saves the failed job count without the capstone job 707ms
     ✓ a CI selection keeps the failed job names, capstone left out 1477ms
     ✓ counts the capstone job when it is the only failed job 627ms
     ✓ saves no failed job count when no job failed 767ms
     ✓ counts fallback evidence jobs without the capstone job 538ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 488ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1183ms
     ✓ freezes explicit workflow run attempt and all failed job pages 818ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1949ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2278ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 661ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 732ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 630ms
     ✓ rejects a workflow result count smaller than its returned records 628ms
     ✓ validates normalized fallback evidence against the requested identity 391ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1826ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1988ms
     ✓ checks the named repository base and fails closed on missing evidence 1058ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 971ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 1388ms
     ✓ rejects MCP capstone jobs belonging to another run 2036ms
     ✓ --fetch refreshes origin/<branch> before gating 999ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 359ms
     ✓ config (5)
       ✓ capstone and CI workflow resolve from package.json when not passed 357ms
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 312ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 356ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 308ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 832ms
       ✓ a source change past the validated head refuses (17) and names the path 1551ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 1245ms
       ✓ --validated equal to --head is the plain head check 322ms
       ✓ --validated without --month / --fid is a usage error (2) 621ms
       ✓ a validated sha that is not an ancestor refuses (17) 841ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 669ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 739ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1163ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 881ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 2066ms
     ✓ a failed re-trigger push names the cause in the log 1881ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 2102ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3298ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1611ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 645ms
     ✓ gh-error: every poll errored 611ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1343ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1577ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 1025ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 2251ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 2381ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 831ms
     ✓ CLI: verdict JSON, body scan, exit codes 1823ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 1259ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 707ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 668ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 681ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 721ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 707ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 2175ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 7175ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 5383ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 5202ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 2022ms
     ✓ re-trigger on dev only uses the record of its own FID 2650ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 2805ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 2845ms
   ✓ bkit runs declared (2)
     ✓ exit 0 when .github/workflows/<bkit.testing.ciWorkflow> exists, 1 when not 336ms
   ✓ scanBody (8)
     ✓ flags [skip ci] inherited into the landed commit body 384ms
     ✓ flags [no ci] inherited into the landed commit body 335ms
     ✓ flags [actions skip] inherited into the landed commit body 349ms
     ✓ passes a clean body, and a deliberate token in the SUBJECT (docs-only close) 638ms
     ✓ an empty or unreadable sha is an error, not a clean result 323ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --pr gates the PR's current head 415ms
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 1069ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 560ms
     ✓ a refused capstone records FAIL with its reason 310ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1338ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 300ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 571ms
       ✓ without --repo no call gains a --repo flag 755ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2857ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 462ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 543ms
     ✓ refuses an unknown --reason 347ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 481ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 719ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 462ms
     ✓ CI_DEV refuses the slug "a/b" (exit 9) 315ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 627ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 536ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 563ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 993ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 1058ms
     ✓ debug: a failure test run is a failed run 968ms
     ✓ debug: a timed_out test run is a failed run 1080ms
     ✓ debug: a startup_failure test run is a failed run 910ms
     ✓ debug: a test run still in progress or cancelled is not returned 887ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 1019ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 956ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1736ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 419ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 735ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 938ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 951ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 834ms
     ✓ --file and --step go together 998ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 4071ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 726ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 711ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 758ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 911ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 795ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 906ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 971ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 835ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 853ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (53 tests) 246291ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1754ms
     ✓ isolates two overlapping executed gates sharing requested output paths 3138ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2820ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 4602ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 8046ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3666ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 2013ms
     ✓ uses tested on a local formal row with no source discriminator 5302ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 9816ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 8031ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 10872ms
     ✓ diagnostic comparison runs each unchanged failed file once 3259ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 3317ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1495ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 2048ms
     ✓ cannot verify a comparison when the runner edits the tracked source 2336ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 4409ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2330ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 8578ms
     ✓ does not attribute a later report generation to the original suite 4211ms
     ✓ compares distinct classes in one file with one runner invocation 3793ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7416ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2990ms
     ✓ keeps gate generations separate across resume and reused log retries 6044ms
     ✓ recognizes passing reports and custom logs by captured provenance 3836ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 14574ms
     ✓ rejects source edits and unsafe generated output claims 15941ms
     ✓ invalidates passing observations when source or capture changes during comparison 11261ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 4189ms
     ✓ a failing file absent at the base commit is the branch's 2060ms
     ✓ no JUnit report reads unknown 967ms
     ✓ an undeclared bkit:test:file reads unknown 1692ms
     ✓ a failed base install reads unknown and removes the worktree 1916ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 2675ms
     ✓ copies the worktreeCopy entries into the base checkout 2352ms
     ✓ no origin/dev ref reads unknown 1074ms
     ✓ a base file run that writes no report reads unknown 2362ms
     ✓ a missing required flag is a usage error 622ms
     ✓ a passing CI run at the exact base sha settles none without a local run 1802ms
     ✓ a CI run that cannot settle the base falls back to the local run 11430ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1153ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 906ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1002ms
     ✓ the base test run does not inherit the hooks-off git config 1028ms
     ✓ adopt follows the run's runtimeWorktrees 2230ms
     ✓ worktreeInstall off reads unknown 550ms
     ✓ preserves pinned plain base numbers and nested-report case order 5184ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 5527ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 11623ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 5591ms
     ✓ refuses to overwrite a symlink target at --out 4312ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 4539ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 11598ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (23 tests) 135305ms
   ✓ the planned-test lock across groups (7)
     ✓ a persisted cross-group code change remains readable by later steps and green 8763ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 7649ms
     ✓ blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 7415ms
     ✓ blocks a code step from reopening tests red with a committed steps done build-plan-tests row 7777ms
     ✓ blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven 8307ms
     ✓ blocks a code step from reopening tests red by forging a build-plan-verify loosened row before a committed code step 11298ms
     ✓ blocks a code step from reopening tests red with a crafted --plan file under logs/ 7183ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 2483ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 2202ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 2358ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 2598ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 2203ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 1221ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 1541ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 1692ms
     ✓ the code step's refusal identifies the recorded red to restore 1487ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 2666ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 7312ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 8305ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 13983ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 13798ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 3532ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 9525ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 76933ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 2689ms
     ✓ runs code.ts through its declared gate in the built checkout 2425ms
     ✓ runs code.ts through its declared gate in the built checkout 5049ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2709ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2702ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1995ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2671ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2452ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1594ms
     ✓ runs the full gate for replayed debug code 2374ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 3197ms
     ✓ installs local dependencies against the built target tree 2713ms
     ✓ runs the configured frozen install even without root dependencies 2721ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 2690ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 2638ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 2469ms
     ✓ never pushes local dev commits missing from origin/dev 1852ms
     ✓ dev moved: rebuilds on the new dev and pushes again 3680ms
     ✓ dev moved before every push: exhausted, nothing landed 5295ms
     ✓ any other refusal is returned, not retried 2360ms
     ✓ pushToDev replays a commit range onto origin/dev 2364ms
     ✓ a replay retries on the new dev when dev moved 4196ms
     ✓ pushToDev log line names what it lands 2054ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1959ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1652ms
     ✓ a push that fails without a server answer is returned once, never retried 1344ms
     ✓ a failed fetch is returned before anything is built 430ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2287ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1610ms
     ✓ lands from a clone whose fetch refspec omits dev 2115ms
     ✓ build throwing stops the landing and removes the throwaway checkout 619ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 116409ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 25211ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 4009ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 4105ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 3668ms
     ✓ node — with no report path the test file is left as it was 24582ms
     ✓ bats — with no report path the test file is left as it was 7089ms
     ✓ node — with no report path the test file is left as it was 5997ms
     ✓ vitest — with no report path the test file is left as it was 4581ms
     ✓ a run naming files of two kinds is refused as a usage error 801ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1154ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1169ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 683ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 579ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 840ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 880ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31048ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests) 142791ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2105ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 478ms
     ✓ expires a persisted helper when the Darwin boot session changes 647ms
     ✓ expires conservatively for unreadable Darwin identity null 719ms
     ✓ expires conservatively for unreadable Darwin identity "" 553ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 677ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 2605ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 1046ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 593ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 1123ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 844ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 1191ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 1102ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 1254ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 929ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 406ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 520ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1192ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 752ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 683ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 580ms
     ✓ PASS is 0 failures with or without reports 829ms
     ✓ clears a previous attempt's reports before the gate runs 521ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 511ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 651ms
     ✓ a log under the outbox is named main-checkout relative in the record 558ms
     ✓ a log small enough is copied whole: not clamped, raw null 570ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 697ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 2022ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 715ms
     ✓ numbers runs within the workflow's active run and per step 1699ms
     ✓ tests run --file records the tested snapshot on its test-run row 833ms
     ✓ a FAIL test-run row records each failing case as file and name 1422ms
     ✓ a PASS test-run row records no failed tests 1826ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 1105ms
     ✓ without --file no row is written and the output carries row null 1404ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 311ms
     ✓ preserves the formal result when local evidence capture is unavailable 2824ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1301ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 911ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 472ms
     ✓ the nothing-to-run row records the tested snapshot 1019ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 1779ms
     ✓ an empty selection whose raw log cannot be written records no PASS 1935ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2573ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 2079ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2572ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1967ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1547ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 332ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1459ms
     ✓ changed-since refuses a sha that names no commit 543ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1452ms
     ✓ a deleted file that no file mentions passes and the log says so 1008ms
     ✓ a failed importer search runs the whole check 1324ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1816ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 454ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1591ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1076ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 868ms
     ✓ a failing required push gate leaves the failed marker 848ms
     ✓ uncommitted code blocks the receipt until it is committed 1560ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1115ms
     ✓ only the required push gate records a receipt 1247ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1288ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 402ms
   ✓ bkit tests red / green (57)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 639ms
     ✓ a planned test that passes is a vacuous gap, exit 1 538ms
     ✓ a planned test absent from a loaded report is a missing gap 561ms
     ✓ a file that fails to load is a red of kind red-not-loaded 834ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 670ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 301ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 879ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 577ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 565ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1152ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 971ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 750ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1478ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 861ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 900ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 703ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1011ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 727ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1148ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 669ms
       ✓ a resumed tests red skips a taken-over entry 801ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 771ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1051ms
     ✓ green: a passed-accepted test is already landed, not a gap 985ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 608ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 863ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 992ms
       ✓ green leaves a changed test the plan no longer names out of changed 986ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 1110ms
       ✓ green lists a changed test when test-first is not enforced 419ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 808ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 677ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 644ms
     ✓ green: --group audits only that group's tasks 545ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 904ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1506ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 689ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1156ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 735ms
     ✓ green: lists each gap kind, with the runner output 972ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1201ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 430ms
       ✓ green clears an exception-only task from a human commit 552ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 751ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 967ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 684ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 504ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 532ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 576ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 570ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 988ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 786ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1332ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 1548ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 3099ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 2691ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 1364ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 124418ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 390ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 483ms
     ✓ adopts the main checkout even when called from a linked worktree 565ms
     ✓ design refuses to work in place on dev 358ms
     ✓ design and plan in place on main are refused 416ms
     ✓ still adopts a cloud session branch whose upstream is main 372ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2171ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 1058ms
     ✓ the adopted linked worktree holds the log directory 795ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 612ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2700ms
     ✓ says so when the adopted worktree has no hooks directory 2186ms
     ✓ does not report a ~ hooks directory that exists 1226ms
     ✓ names no package install for a missing hooks directory outside the checkout 2372ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 1897ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1832ms
     ✓ may debug in place on dev 978ms
     ✓ adopts in place when the session is already on feat/{fid} 318ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 2239ms
     ✓ debug in place on dev from a linked worktree records its own checkout 4155ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1954ms
     ✓ a new run of the same FID rewrites startSha 2922ms
     ✓ a resume of the same FID reuses the record 2496ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 3458ms
       ✓ drops a commit id that is not on the branch 3755ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 3405ms
       ✓ writes an empty commit list when the run has no run-commits row 3568ms
       ✓ ignores a row from before the open run started 3419ms
       ✓ restores the commits from the row on origin/dev when the handover landed 3988ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3701ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2663ms
       ✓ ignores the row on origin/dev when the run there is closed 2829ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2492ms
         ✓ wins over the row on origin/dev, which is then not needed 3044ms
         ✓ wins over the row in the checkout's own log while the run is open 2509ms
         ✓ still drops a commit id that is not on the branch 2750ms
         ✓ is ignored and removed when the checkout's log shows the run closed 3157ms
         ✓ is ignored when it was parked for another workflow 2762ms
         ✓ is removed once the record is rebuilt 2629ms
         ✓ is removed when the live record already stands for the open run 1732ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 829ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 841ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1297ms
     ✓ a stale record without a lock is replaced 1261ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 955ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3605ms
     ✓ names inherited commits and ship recovery in the refusal 1107ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1708ms
     ✓ ship names a missing feat branch 404ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1231ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 387ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 353ms
     ✓ fails with a fetch error when there is no origin to rebase onto 500ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 426ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 456ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 406ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 548ms
     ✓ never commits an entry only the main checkout's copy list names 367ms
   ✓ paths (2)
     ✓ resolves the same marker from inside the worktree 383ms
   ✓ bkit worktrees remove (20)
     ✓ preserves a marked worktree with uncommitted changes and its marker 589ms
     ✓ tells a caller inside the removed worktree where to cd 308ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 916ms
       ✓ preserves staged-only mode during landed cleanup 895ms
       ✓ preserves staged-only type during landed cleanup 1475ms
       ✓ preserves staged-only deletion during landed cleanup 881ms
       ✓ removes landed staged content when both index and working contents are on dev 968ms
       ✓ deletes the proved local and remote branch at their landed tips 1301ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1666ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1918ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2245ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 683ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 458ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 324ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 803ms
[feat/test c429e85] gate
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 39437ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 5913ms
     ✓ a foreign commit made mid-run never reaches the remote 5061ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 4530ms
     ✓ push from a level local dev is a plain push 2098ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 4729ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 3430ms
     ✓ two records on dev: each push selects its own FID's commits 4672ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 2605ms
     ✓ close commit tree excludes foreign files 3230ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 3165ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 38617ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 3368ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2685ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 324ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 553ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 347ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 560ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2716ms
     ✓ does not fall back through a malformed later success receipt 1274ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1387ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 782ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 880ms
     ✓ a gate that has not finished leaves no failed receipt 661ms
     ✓ the restore step leaves another worktree's .failed file alone 720ms
     ✓ a pending attempt whose process is gone is not treated as running 2721ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1956ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1828ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1588ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1579ms
     ✓ requires proof even when the pushed increment changes no files 830ms
     ✓ ignores malformed receipts 1336ms
     ✓ does not record a tracked tree 445ms
     ✓ does not record a untracked tree 517ms
     ✓ does not record a mutated tree 1198ms
     ✓ does not record a committed tree 620ms
     ✓ records no proof for a failed gate or lighter gate 1157ms
     ✓ requires integration proof when integration is declared 1473ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2199ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 1154ms
     ✓ invalidates proof when the gate definition changes 1098ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 656ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (111 tests) 47364ms
   ✓ best effort comment friction (4)
     ✓ distinguishes fallback attempts from known delivery and lost reports 356ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2104ms
   ✓ routine publication policy (10)
     ✓ postCommentOnce posts a flip-back A -> B -> A comment with a fresh section id and engine-action row 305ms
     ✓ postCommentOnce still dedupes a retry of the latest comment body after A -> B -> A 400ms
     ✓ classifies attention and terminal reports from structured purpose 362ms
     ✓ rolls over after intervening comments external edits and deletion 510ms
     ✓ starts only new source after overflow or missing source 363ms
     ✓ uses exact new comment after a failed eligibility read 350ms
   ✓ bounded nonfatal publication (10)
     ✓ preserves a human correction after lost append recognition and a later report 301ms
     ✓ contains exhausted append and create failures without fabricated success 318ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 318ms
     ✓ reserves new comment opportunity within total delivery budget 907ms
     ✓ attempts independent attention after routine uncertainty 416ms
   ✓ trackerTarget (3)
     ✓ an explicit --issue wins (# stripped); an issue-less FID gives no issue 397ms
   ✓ progress inspection (11)
     ✓ edits by verified comment id through each existing transport 1040ms
     ✓ seals unavailable or unstable representation evidence 683ms
     ✓ uses accepted final preflight eligibility without provider atomicity 502ms
     ✓ rejects marker preserving external edits 479ms
     ✓ preserves generated first line and extracts versioned h6 section markers 576ms
     ✓ returns owned comment identity and stable representation evidence 532ms
     ✓ selects newest created comment across complete pages 666ms
   ✓ github client (8)
     ✓ posts the body as JSON on stdin and returns the comment URL 651ms
     ✓ hands gh BKIT_GH_TOKEN as GH_TOKEN when it is set 929ms
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 746ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 612ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 565ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 559ms
     ✓ fetches the issue and its comments as GitHub returns them 1255ms
     ✓ github fetch marks a closed issue terminal and an open one not 1072ms
   ✓ linear client (6)
     ✓ GraphQL errors map by code; DNS failure is network 308ms
     ✓ fetches title, url, state, labels, description and comments 334ms
   ✓ jira client (MCP over HTTP) (6)
     ✓ a tool error maps to a reason; HTTP 401 on initialize is auth 499ms
     ✓ jira fetch marks a done-category status renamed Shipped terminal and an indeterminate one not 311ms
   ✓ postCommentOnce (13)
     ✓ reuses original section time without changing duplicate identity 844ms
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 1890ms
     ✓ progressBinding accepts a valid 64-hex run.progress value 850ms
     ✓ caches exact engine source with available progress identity 673ms
     ✓ keeps original body identity separate from time and changed output 975ms
     ✓ reuses matching invocation state without adopting foreign ownership 985ms
     ✓ invalidates missing corrupt and unsupported progress cache 2125ms
     ✓ contains cache read and write failures as standalone degradation 904ms
     ✓ uses legacy receipts and contains receipt failures 821ms
     ✓ skips issue-less runs and tracker none 438ms
     ✓ records an engine-action row and skips the same key + body on a re-run 822ms
     ✓ a recent identical comment counts as done (the final close comment) 661ms
     ✓ a failed post reports done false with the reason and never leaks a token 687ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 891ms
   ✓ board move (Projects v2) (3)
     ✓ looks up issue, board and Status option, adds the item, sets the option 702ms
     ✓ a board the token cannot see is scope 614ms
     ✓ an HTTP 403 from gh is scope 589ms
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 870ms
     ✓ github: no block, no blockers and no further reads 792ms
     ✓ jira: issues linked as 'is blocked by', open unless their status category is done 347ms
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ github: a recent comment carrying the same marker hash is done 705ms
     ✓ linear: markdown round-tripped by Linear still dedups on the marker 612ms
     ✓ jira: a split `_(part i/n)_` comment and an HTML page both dedup on the marker 303ms
     ✓ a different marker hash posts 643ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 672ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 50848ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 899ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 1056ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 612ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 595ms
     ✓ completes missing subagent attribution before a real append 812ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 492ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 793ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2788ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 761ms
     ✓ resolves a pending ledger intent after its invocation is stale 753ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 483ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 473ms
     ✓ prepares afresh when nothing landed and a foreign row followed 711ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 639ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 24626ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 3612ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 6091ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 819ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 2443ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 74227ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 847ms
     ✓ names each net-new and worsened finding in the log and the JSON 585ms
     ✓ fails on a net score rise with no net count change 595ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 588ms
     ✓ treats a net score at or below 0.001 as float noise 697ms
     ✓ passes when the change only resolves findings 907ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 648ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ skips (exit 0) when the base ref is not present locally, without running slop-scan 631ms
     ✓ skips (exit 0) when the base resolves to HEAD 600ms
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 727ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 565ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 336ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 1147ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 629ms
     ✓ exits 4 on a dropped net field instead of silently passing 667ms
     ✓ exits 4 on no summary instead of silently passing 631ms
     ✓ exits 4 on output that is not JSON instead of silently passing 672ms
     ✓ exits 5 when the base worktree cannot be created 389ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 910ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 1101ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1041ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 917ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 901ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1798ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 903ms
     ✓ explicit globs can select ignored prose and nested checkout files 703ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 463ms
     ✓ fails (exit 1) when vale reports alerts 680ms
     ✓ exits 6 on a vale runtime error 659ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 567ms
     ✓ falls back to vale sync when the main worktree has none 572ms
     ✓ fails when vale sync cannot restore the required styles 560ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 447ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 332ms
     ✓ is a usage error when the commit cannot be read 315ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 722ms
     ✓ exits 1 naming the code file, whatever the commit message says 629ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 504ms
     ✓ exits 1 on an all-zero remote head and on a branch that is not feat/{FID} 345ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 767ms
     ✓ exits 7 when a commit cannot be read 322ms
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 557ms
     ✓ exits 1 naming the files outside, whatever the commit message says 1214ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1977ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 1094ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 1500ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 1680ms
     ✓ a top-level glob in the setting does not reach into folders 1240ms
     ✓ a push that changes no files is not proven a min push 1264ms
     ✓ exits 7 when a commit or its base cannot be read 895ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 852ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 1217ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 1195ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 1164ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 1031ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 1031ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 1259ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 1069ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 989ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 992ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 1031ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 1219ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 1268ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 1744ms
     ✓ --target=main refuses a change to an audit template's project section only 2331ms
     ✓ --target=main accepts a plans-only range 1027ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 1607ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 893ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 746ms
     ✓ without --target, an audit-only range is still a min push 549ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 551ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 530ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 589ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 659ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 545ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 542ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 527ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 648ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 687ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 681ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 529ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 525ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 604ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 1210ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 1039ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 36146ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 922ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 690ms
     ✓ always writes the marker, even with no plan 432ms
     ✓ writes the linear marker shape, taking the tracker from package.json 516ms
     ✓ writes the jira marker shape, taking the tracker from package.json 394ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 490ms
     ✓ refuses a PR from dev, main, or the base itself 351ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 448ms
     ✓ retries a failed create once, and exits 5 when it fails twice 872ms
     ✓ exits 5 when the open-PR probe errors 422ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 448ms
     ✓ prs open still opens against any other base 631ms
     ✓ exits 6 when the created PR's base is not --base 509ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 2333ms
     ✓ refuses merged entry when current feature evidence cannot be read 777ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 989ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 557ms
     ✓ exits 1 with found=false when there is none 557ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 430ms
     ✓ --number reads one PR, mergeable included 328ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 543ms
     ✓ exits 4 when gh errors and 80 when it needs auth 690ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 464ms
     ✓ classifies a refused merge with a new dev conflict as integration 679ms
     ✓ returns an explicit terminal reason for other merge refusals 766ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 390ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 560ms
     ✓ drops the force-build marker from the title subject 399ms
     ✓ takes an explicit --subject 399ms
     ✓ runs no merge when the PR is already MERGED 388ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 500ms
     ✓ prs merge refuses a PR whose base is main 368ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 530ms
     ✓ prs merge refuses when the PR base is unknown 373ms
     ✓ prs merge reads the base from the one pr view it already makes 587ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 413ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 331ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 340ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 433ms
     ✓ never reads dev's required checks without --only-if-required 342ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 553ms
     ✓ updates when a dev ruleset requires status checks 447ms
     ✓ updates when dev's branch protection requires status checks 573ms
     ✓ ignores dev rulesets that require no checks 439ms
     ✓ updates when the repo cannot be resolved 559ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 468ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 346ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 542ms
     ✓ is not green when a check failed, naming it (exit 1) 355ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 331ms
     ✓ is not green on an empty rollup (total 0) 442ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 375ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 724ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 524ms
     ✓ is a no-op when the title already says so 423ms
     ✓ strips the marker, with or without its bkit prefix 481ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 550ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 27179ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 568ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 546ms
     ✓ snapshotting leaves the index and working tree as they were 641ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 562ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 580ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 398ms
     ✓ deletedFiles leaves out deleted bkit bookkeeping records 368ms
   ✓ importersOf (5)
     ✓ importersOf returns null when the base tree cannot be searched 301ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 1451ms
     ✓ counts files committed since --base 956ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1145ms
     ✓ runs nothing and exits 0 when no file changed 616ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 698ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 944ms
     ✓ runs the --fallback gate even when no file changed, as it did before 994ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 621ms
     ✓ exits 4 when the gate could not run 939ms
     ✓ changed-since exits 81 with the holder read from the status file 928ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 1013ms
     ✓ exits 1 when the gate exits 75 and writes no status file 1025ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 1315ms
     ✓ lists the same file when it is left uncommitted 1059ms
     ✓ leaves out a file only the previous step's own commit touched 916ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 1122ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1285ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 960ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1258ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1506ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (159 tests) 46055ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 545ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 471ms
     ✓ brand-new untracked ledger is staged and committed 472ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 399ms
     ✓ path containing a space is staged and committed 395ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 374ms
     ✓ staging failure: exit 4 and no commit is created, no false success 346ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 549ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 470ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 344ms
     ✓ --mode=stage stages the sweep but creates no commit 426ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 1456ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 550ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 554ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 396ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 311ms
     ✓ --root defaults to the working directory 378ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 756ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 631ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 464ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 598ms
     ✓ commits a deleted literal file and a filename beginning with two dots 706ms
     ✓ commits a new dangling symlink as one file 533ms
     ✓ refuses removed directories and staged directory replacements without changing the index 396ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 526ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 457ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 753ms
     ✓ --path records its commit on the run's record, like every other commit mode 1101ms
     ✓ a recorded ledger commits only the rows the run appended 1016ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1217ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 939ms
     ✓ commitBookkeeping refuses when a recorded path changed 598ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 687ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 672ms
     ✓ under --mode=commit counts the squashed paths as something to commit 680ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 372ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 410ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 354ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 483ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 531ms
     ✓ a source file in the range: exit 7, path listed 459ms
     ✓ only-bookkeeping refuses --month=* from the command line 307ms
     ✓ another FID's plan file in the range: exit 7 624ms
     ✓ from not an ancestor of to: exit 7 382ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 4036ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 1232ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 461ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 573ms
     ✓ lands a standalone corrected candidate and reports the spend 351ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 312ms
     ✓ issues the same operation for rows whose keys are reordered 316ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 469ms
   ✓ parked run commits (3)
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 304ms
     ✓ is invisible to the record listing and removes by fid 314ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests) 20339ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 10816ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5427ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4084ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 23532ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ jira reads "<id>PROJ2-7</id>" as PROJ2-7 491ms
     ✓ jira reads "<jira_issue>PROJ2-7</jira_issue>" as PROJ2-7 463ms
     ✓ linear with no key configured: a bare key names no issue, with a hint naming bkit.tracker.linear.team 386ms
     ✓ jira with no key configured: a bare key names no issue, with a hint naming bkit.tracker.jira.project 369ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 1628ms
   ✓ bkit fids resolve (12)
     ✓ 2. the current feat/ branch, when it embeds the issue 335ms
     ✓ 3. a FID logged for the issue on origin/dev, even when the working tree lacks it 330ms
     ✓ 3. several FIDs logged for the issue exit 4 and list them 310ms
     ✓ 4. mints from the title file; a JSON file with a title key also works 409ms
     ✓ 4. a stopword-only title falls back to the prompt; non-ASCII titles fold 331ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 734ms
   ✓ bkit fids design --description-file --prompt-file (5)
     ✓ none: no link and no own design doc (exit 1, nulls); a named audit path must exist 331ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 18282ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 579ms
     ✓ keeps each context's own section banner and drops every other context's 1339ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source 408ms
     ✓ clamps a ci block with the ci profile and a runtime block without it 504ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 660ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 469ms
     ✓ --base narrows the range to the commits after a group's start sha 413ms
     ✓ diff from a group start covers only the group's commits 753ms
     ✓ an empty range writes a one-line note and zero numbers 483ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 651ms
     ✓ --reset-log empties the step's clamp log before the record lands 1192ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 459ms
     ✓ whole: nothing omitted and no copy kept 479ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 403ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 488ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 388ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 520ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 932ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 933ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 369ms
     ✓ context diff without --base leaves out an unpushed local dev commit 544ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 14591ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 1209ms
     ✓ requires a provider only for installed OpenCode agents: true 914ms
     ✓ exits 0 on a minimal consumer (no crash) 988ms
     ✓ prints [bkit-doctor] log prefix 879ms
     ✓ prints Payload roots line (WS5-T1) 893ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 834ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 812ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 899ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 671ms
     ✓ writes zero files (purely read-only — write-set assertion) 578ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 576ms
     ✓ reports opencode as absent when .opencode/ does not exist 574ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 981ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 626ms
     ✓ keeps singular provider: format when only one provider installed 526ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 831ms
     ✓ marks the active provider with (active) label in doctor output 807ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (164 tests) 15219ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 322ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 306ms
   ✓ bkit decisions counts (38)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 301ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 442ms
     ✓ Try again is offered for every base verdict 754ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 13547ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 1911ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 2084ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 1815ms
     ✓ never touches the main checkout and never pushes its local dev commits 1808ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 649ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1869ms
     ✓ a refused dev push is logged, never fails the close 2134ms
     ✓ an unreachable remote is logged, never fails the close 921ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 14229ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 419ms
   ✓ bkit issues comment --post (7)
     ✓ skips tracker none and an issue-less FID 549ms
     ✓ posts the printed body; an identical recent comment is not posted twice 394ms
     ✓ renders audit comments from the report and preserves tracker adapters 755ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 352ms
   ✓ bkit issues comment workflow-run proof (7)
     ✓ session proof accepts a path under the outbox sessions folder even once deleted and refuses one outside it 336ms
     ✓ status proof accepts a status file with a run of the workflow and refuses a missing file or one without that run 405ms
     ✓ checks the run proof before skipping an issue-less call 381ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 1022ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 14534ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 681ms
     ✓ commits only a literal filename containing pathspec characters 2260ms
     ✓ all-months bookkeeping requires an explicit caller allowance 567ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2644ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 641ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 7736ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 12988ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 1768ms
     ✓ workflow progress command wiring progress specialized completion producers 7072ms
     ✓ workflow progress command wiring progress gate only completions 520ms
     ✓ progress excludes noncompletions 1920ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (294 tests) 157219ms
   ✓ reviewer repair paths (11)
     ✓ keeps redirected reviewer files and parents ineligible for repair 337ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 311ms
     ✓ re-asks for missing and empty reviewer reports without writing status 481ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3799ms
     ✓ requires nonempty unfenced reviewer sections 712ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 462ms
     ✓ requires local evidence for the Build producer named by its clamp log 840ms
     ✓ finishes validated CI evidence rounds without local clamp records 502ms
     ✓ finishes a CI round only with its own failed job count 445ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 426ms
     ✓ done --group writes group on the row 409ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 592ms
     ✓ carries extra fields, parsed as JSON when they are JSON 374ms
     ✓ reports a failed commit with exit 8 without writing the row 734ms
     ✓ a failed commit leaves no row staged in the index 590ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1235ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 762ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1428ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 694ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1117ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 365ms
     ✓ --ref reads the status file as committed on that ref, not from disk 454ms
     ✓ --ref exits 3 when the ref does not carry the status file 395ms
     ✓ fails on a placeholder left in the artifact 366ms
     ✓ fails when the row's verdict differs from the artifact's 602ms
     ✓ fails when the row does not list the artifact, or carries another attempt 528ms
     ✓ fails on a missing artifact 549ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 399ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 303ms
     ✓ fails a run-tests row missing its scope, and an empty scope 531ms
     ✓ names every missing field at once 366ms
     ✓ asks nothing of a step that writes none of them 364ms
   ✓ placeholderLines (8)
     ✓ locates visible reviewer draft markers beside completed editor comments 395ms
     ✓ flags a placeholder behind a list marker, table pipe, bold label or code span, not prose naming it 413ms
     ✓ flags the short label left at PENDING in Root cause: PENDING 579ms
     ✓ flags the short label left at PENDING in **Root cause:** PENDING 349ms
     ✓ flags the short label left at PENDING in `Strategy: PENDING` 324ms
   ✓ bkit steps finish (31)
     ✓ records each challenge finding's goal in the step row's snapshot 343ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 341ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 1741ms
     ✓ --derived-artifact (13)
       ✓ rejects an agent request supplied only derived context before report reads 351ms
       ✓ keeps derived paths out of authored readers while recording and linking them 638ms
       ✓ keeps derived text out of comment bodies and commit descriptions 1209ms
       ✓ rejects overlapping artifact roles after attempt expansion 834ms
       ✓ rejects filesystem aliases across authored and derived roles 820ms
       ✓ requires copied evidence without reading it as authored content 510ms
       ✓ refuses missing and empty required copied evidence before a row is written 556ms
       ✓ checks required copied evidence for later attempts and overlapping roles 316ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 339ms
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 366ms
       ✓ a missing --derived-artifact is skipped and not recorded 461ms
     ✓ re-asks (exit 6) when a field the prompt declares is missing 336ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 366ms
     ✓ a true | false header field is true when any agent sets it true 366ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 398ms
     ✓ records the header's Strategy on the row 495ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 305ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 882ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 663ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 1289ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1552ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 1183ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 1468ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 2203ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1594ms
     ✓ --post needs --number; without --post there is no tracker key 725ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 309ms
     ✓ --strip-header drops the prior version's own header 454ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 730ms
     ✓ checks the FID's shape for the wired tracker 438ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 525ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 1330ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 748ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 501ms
       ✓ gate --issue="" under none keeps today's check 337ms
     ✓ --attempt-of checks the row carries the derived counter 418ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 972ms
     ✓ writeStepRow refuses when a recorded path changed 1106ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 526ms
     ✓ writeStepRow appends its commit sha to the record 911ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1424ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 561ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 827ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 672ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1351ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 559ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1324ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 987ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 1018ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 530ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1048ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 480ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 495ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 726ms
     ✓ the tests step's finish passes its own group's and taken-over tests 831ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 503ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 480ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 515ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 562ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 686ms
     ✓ the refusal names the recorded baseline to restore 452ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 955ms
     ✓ refuses a later code step that changes a BLOCKED change again 827ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 748ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1406ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 490ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 753ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 698ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 486ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 646ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 566ms
     ✓ the same contradicted finish run again adds no second task or row 710ms
     ✓ exit 11 adds a takeover while the owning task is open 537ms
     ✓ a mixed refusal names both tests and words the problem for each kind 629ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 836ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 540ms
     ✓ preserves the baseline blob in a legacy additive change record 446ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 781ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 600ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 807ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 790ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 433ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 406ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 662ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 960ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1037ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 614ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 985ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 385ms
     ✓ does not count an artifact the run found committed when it started 492ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 334ms
     ✓ commits a package.json change outside bkit.workflows 479ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1507ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1533ms
     ✓ the gaps-remediate and holistic steps build the output too 2673ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 835ms
     ✓ an empty bkit:generate script counts as undeclared 793ms
     ✓ a step that is not a code step never runs bkit:generate 814ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1746ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1697ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1509ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1342ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1471ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1483ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1089ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1636ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1286ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1482ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1630ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2687ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1012ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1001ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 816ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1220ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1396ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1289ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1374ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1710ms
     ✓ refuses steps done for build-plan-tests in the build workflow 590ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 5278ms
     ✓ refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan 685ms
     ✓ allows steps finish build-plan-tests in an unenforced repo when an open test is missing or newly added, and refuses once all open tests have non-missing baselines 2189ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 5951ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 405ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1367ms
     ✓ runGit names ENOBUFS when output passes the limit 955ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1067ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 395ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 10748ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 758ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 353ms
     ✓ currency emits no hunk outside the matched set 368ms
     ✓ currency exits 0 with no hunks when no task matches 376ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 460ms
   ✓ bkit tasks takeover (28)
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 432ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the test cap 301ms
     ✓ a conflicting takeover allocation preserves the plan and status 300ms
     ✓ packs a refusal larger than the task cap and records every test exactly once 453ms
     ✓ packs a feasible mixed-file refusal after reconsidering an earlier task 371ms
     ✓ addTakeoverTasks adds a new task when the open takeover task already has a red record 322ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 423ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 698ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 553ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 513ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (56 tests) 5475ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 431ms
     ✓ counts deleted lines into changed 391ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 767ms
     ✓ is null when first is not an ancestor of last, or either is missing 399ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2768ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (73 tests) 7369ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 714ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1140ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 400ms
     ✓ challenge gate without --base sizes only the branch's own lines 825ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 6684ms
   ✓ compliance grader — git-diff boundary (no-mirror-edit) (5)
     ✓ flags a .claude/agents/ mirror edit in a real git diff 379ms
     ✓ does NOT flag a .bkit/core/workflows/ edit (canonical source, not a mirror) 447ms
     ✓ flags a .cursor/commands/ mirror edit 361ms
     ✓ returns empty violations when diff has no mirror files (ground truth: empty diff paths) 322ms
     ✓ realGitAdapter diffPaths returns POSIX paths starting with the dir prefix 329ms
   ✓ compliance grader — skip-ci-not-head boundary (2)
     ✓ flags ship phase when HEAD carries [skip ci] (ground truth: real git log) 361ms
     ✓ does NOT flag non-ship phases even with [skip ci] HEAD 471ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 620ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 1133ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 1106ms
     ✓ without --phase grades, writes no rows and says so 1151ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 5627ms
   ✓ publication ownership lock (4)
     ✓ reclaims only a proven dead matching process identity 349ms
   ✓ bkit locks release (6)
     ✓ locks release removes the FID shared-checkout record 512ms
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 560ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 5419ms
   ✓ bkit disk prune — notes (5)
     ✓ a sweep reports its notes and keeps them for that checkout until the next sweep 398ms
     ✓ a worktree of the checkout sees the main checkout's notes 311ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 3447ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ appends one compliance row per rule and returns the violations 335ms
     ✓ stamps HEAD as run.parentSha and close-gate as by.step by default 342ms
     ✓ stamps the given run's parentSha and step, so the rows join the close's other rows 328ms
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 977ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 710ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (112 tests) 4378ms
   ✓ bkit status invocation (7)
     ✓ binds group and attempt and registers setup, remediation and ship steps 343ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 2894ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 547ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 362ms
     ✓ judges codeChanged between the compared same-scope rounds 338ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3028ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1129ms
     ✓ validates adapted legacy and fallback context through the same receipt path 415ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 2123ms
   ✓ bkit guard retries (7)
     ✓ bkit guard retries › lists the retry lines since the given time 306ms
     ✓ bkit guard retries › a second roll-up over the same retries raises no count 342ms
     ✓ bkit guard retries › two roll-ups at once count each retry once 345ms
     ✓ bkit guard retries › a retry before --since is counted by a later run with an earlier --since 330ms
(node:67364) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 2368ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (138 tests) 592ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 328ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 879ms
   ✓ template bkit-ci.yml, filled in (3)
     ✓ passes actionlint 346ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (96 tests) 1682ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 2192ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (361 tests) 826ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 416ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 147ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (29 tests) 72ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 556ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 277ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 111ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 245ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 161ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-DaB9fF/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 146ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 986ms
   ✓ tipsBase (4)
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 311ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1077ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 334ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 422ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 126ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 238ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 65ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 64ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (113 tests) 137ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 94ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 112ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 32ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 73ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 76ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 69ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 45ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (13 tests) 43ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 25ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (6 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  79 passed (79)
   Affected  79 of 265 test files (related to 5 files)
      Tests  5422 passed (5422)
   Start at  14:56:14
   Duration  925.09s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796619373297-36837-3fffdcfc1b4c-cGDrUX/reports/vitest-37052.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/plan-blocks.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge

 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 17ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 47ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 293ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (73 tests) 4518ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 597ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 884ms

 Test Files  4 passed (4)
      Tests  134 passed (134)
   Start at  15:11:40
   Duration  4.93s (tests 86%, import 7%, transform 4%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796619373297-36837-3fffdcfc1b4c-cGDrUX/reports/vitest-72721.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/plan-blocks.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/plan-blocks.ts dist/commands/workflow/challenge.js dist/commands/workflow/plan-blocks.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
