
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 4328ms
   ✓ publication ownership lock (4)
     ✓ reclaims only a proven dead matching process identity 406ms
   ✓ bkit locks release (6)
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 376ms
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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 255108ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 885ms
     ✓ install --claude does not write Serena or graphify examples 1296ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 898ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 917ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 961ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 962ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 3241ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 3467ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3072ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 5178ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 5277ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4867ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1001ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4907ms
     ✓ an adopted copy of every template survives upgrade and check 5756ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4378ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4438ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1671ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6274ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4174ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2467ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3551ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 5290ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 3505ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 3509ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 5256ms
     ✓ branded script migration is idempotent and dry-run writes nothing 4929ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 3757ms
     ✓ a dry-run hook and CI token migration writes nothing 1953ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 4810ms
     ✓ a second check-name migration writes nothing 4767ms
     ✓ a dry-run check-name migration writes and moves nothing 2060ms
     ✓ a second Vale migration and a dry run write nothing 4818ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 3585ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2988ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 3500ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2598ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2336ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2443ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2374ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2600ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2428ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2593ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2870ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 3406ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 3325ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1851ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 490ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 511ms
     ✓ passes -w when the consumer is a pnpm workspace root 492ms
     ✓ starts the package runner for the install and the re-exec 742ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 597ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3485ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 4183ms
     ✓ migrates legacy ownership without changing project text or core ownership 4905ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3550ms
     ✓ previews project document migration without mutating the checkout 2079ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 3464ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2652ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2497ms
     ✓ install names the missing root lint-staged config under its own log prefix 2266ms
     ✓ check names the missing root lint-staged config under its own log prefix 2289ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2005ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2444ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2425ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2603ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2326ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 4729ms
     ✓ upgrade names each retired entry it removed 2446ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2224ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 4440ms
     ✓ upgrade over a contained settings file changes only the retired line 2366ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1820ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3357ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 6254ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 2640ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2383ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2304ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2228ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 8012ms
     ✓ area migration runs with no tracker and with adoption declined 4770ms
     ✓ customised local guides forms and project rules survive upgrade 2311ms
     ✓ resolved migration repeats with identical repository bytes 3550ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 279369ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2777ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 76736ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1253ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 872ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 759ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1141ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1281ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2097ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 900ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 652ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 378ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 629ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 598ms
     ✓ design installs dependencies like build and debug 681ms
     ✓ plan installs dependencies like build and debug 653ms
     ✓ design stops on a failed install (5) 742ms
     ✓ plan stops on a failed install (5) 652ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 641ms
     ✓ tracks origin/feat/{fid} when only the remote has it 801ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 630ms
     ✓ reports a package manager that could not run (127) apart from a failed install 775ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1779ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3249ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3372ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2412ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2600ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2394ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3206ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2728ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1567ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1755ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1585ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1404ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2278ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2231ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2183ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2354ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2451ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2193ms
     ✓ build: a leftover in a path with a space is set aside 2563ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2068ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1904ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2602ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2442ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2285ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2452ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2372ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1819ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2024ms
     ✓ build: restoring a file over a fully saved directory succeeds 1915ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1600ms
     ✓ build: saves an ignored submodule commit alone 3037ms
     ✓ build: saves an ignored submodule commit beside a source edit 3027ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3532ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2574ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2716ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1499ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1497ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2018ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1685ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2068ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1966ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1893ms
     ✓ build: honors a stable excludes file with different case in the config 2061ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1396ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2005ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2019ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2189ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1764ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1798ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2882ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1775ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2007ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1668ms
     ✓ build: a submodule with a changed commit survives resume 3284ms
     ✓ build: a submodule with an inner edit survives resume 2684ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2165ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2387ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2413ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2170ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2465ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 528ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2042ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1786ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1764ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2208ms
     ✓ commits leftovers when a copy entry points outside the checkout 1719ms
     ✓ never commits the entries setup copies in from the main checkout 1874ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1814ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1097ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1031ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1038ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1001ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1201ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1129ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1286ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1587ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1868ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 649ms
     ✓ leaves a clean worktree's history alone 1721ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2082ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2372ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2192ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2312ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2729ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2246ms
     ✓ does not mark a resumed worktree it did not create 985ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 802ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 633ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 450ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 379ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 312ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 597ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 977ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1472ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 767ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 284900ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 389ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1528ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 331ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 641ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 314ms
     ✓ writes no limits for a workflow with no ask point 317ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 313ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 322ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 571ms
       ✓ a new run in the same chat gets its own session row 446ms
       ✓ names the host with no session field when the host sets no chat-id variable 308ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 563ms
       ✓ workflows start writes a session row with platform unknown when no host is found 593ms
       ✓ a run resumed in another host gets a second session row naming that host 779ms
     ✓ opens the next run after a finished one, and after another workflow's run 384ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 397ms
     ✓ design / plan / build / debug book in the current worktree 371ms
     ✓ --lock-held checks the lock is ours 415ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 346ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 573ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 319ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 312ms
     ✓ an OPEN decision of an earlier run never resurfaces 345ms
     ✓ an OPEN decision mid-build prints its header fields 316ms
     ✓ openDecision carries the Gate header 343ms
     ✓ openDecision carries the Source changed header 350ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 318ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 715ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 300ms
     ✓ openDecision gate is null without the header 305ms
     ✓ openDecision gate ignores a Gate line below the header 316ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1794ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 322ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 511ms
     ✓ writes no row when status.jsonl does not exist 323ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 324ms
     ✓ aborts a rebase only when one is in progress 756ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 597ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 625ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 416ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1363ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 356ms
     ✓ --max-exceeded says a handover is due without any sentinel 300ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 333ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 351ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 405ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 301ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 355ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 327ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 313ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 332ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1121ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1072ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 551ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 548ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 497ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 520ms
     ✓ skips an error file in the log folder that is a directory 526ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 493ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 469ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 489ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 304ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 301ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 492ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 329ms
     ✓ a debug run in SOAK mode always needs a handover 307ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 713ms
       ✓ counts subagents of an earlier chat the run's session rows name 714ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 743ms
       ✓ records no context block, and still closes, outside a Claude Code session 820ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 804ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 853ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1296ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 821ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 843ms
     ✓ records ending held and publish false on the workflow-done row 852ms
     ✓ defaults the close row to ending done 887ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 659ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 673ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 632ms
     ✓ always writes the telemetry, whatever the runtime 584ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 506ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 595ms
     ✓ an unwritable stats path is logged and never fails the close 561ms
     ✓ appends the completeness row before the workflow-done row 622ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 610ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 614ms
     ✓ writes one completeness row per close 1000ms
     ✓ leaves out the previous run's rows that share a second with this run's start 568ms
     ✓ still closes when the completeness check throws 636ms
     ✓ still closes when the completeness row write throws 600ms
     ✓ ship: run.pr, size of the squash commit, and coverage 730ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1109ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 669ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 662ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 775ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 802ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 824ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 787ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 738ms
     ✓ --record-step writes the close step's row before workflow-done 599ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 621ms
     ✓ --number without --outbox is a usage error 582ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 902ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 918ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 840ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 809ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 541ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1795ms
     ✓ --flush with nothing to record commits and pushes nothing 916ms
     ✓ --flush carries the named worktree's logs into the dev commit 1790ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2157ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2304ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2233ms
     ✓ closePr titles the PR by the record it carries 2210ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14716ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3523ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3743ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2301ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2320ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2238ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2316ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2388ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3574ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13540ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2271ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2224ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3284ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2341ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2365ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2551ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2663ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2518ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2161ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2441ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2411ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3468ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3707ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3610ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2487ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2270ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3342ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2331ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2475ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 708ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 524ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 642ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 648ms
       ✓ --ref, no push → route stop, no message 410ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 531ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1840ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2253ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1817ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2116ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1781ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1770ms
     ✓ --push on dev never carries a row whose references name another feature 1994ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1676ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3226ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1700ms
     ✓ --push commits in the named worktree, not the checkout it runs from 859ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2366ms
     ✓ preserves unlanded file deletions and ledger additions on close 4571ms
     ✓ preserves dirty work and uncertain branch evidence during close 4017ms
     ✓ preserves a local feature ref changed after its cleanup proof 4126ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2375ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1652ms
     ✓ a close that landed releases the lock 2134ms
     ✓ removes the worktree before it releases the lock 2218ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2671ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13883ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4234ms
       ✓ closePr refuses when the PR base is unknown 2179ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1759ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 695ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 313ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 639ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 329ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 982ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 412ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 360ms
     ✓ a second run's record does not let this FID's close commit 451ms
     ✓ record is present after workflows close and before the push 941ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1838ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1786ms
       ✓ a run closed by workflow-failed keeps no parked copy 1998ms
       ✓ a run closed by workflow-done keeps no parked copy 1769ms
       ✓ a FAILED run gets no row 1876ms
       ✓ a DONE run gets no row 2006ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1651ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 384ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 489ms
     ✓ refuses a code conflict and aborts the rebase on the spot 550ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 599ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 545ms
     ✓ produces byte-identical output to merge=union 1209ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 811ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 882ms
     ✓ refuses a lockfile whose regenerate command fails 710ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1178ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1087ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 760ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 757ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 837ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1131ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 643ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 563ms
       ✓ runs (0) with the landed path count once dev moved 1077ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 601ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 761ms
         ✓ compares with origin/dev when local dev is behind it 1088ms
         ✓ names the ref it skipped on when local dev and origin/dev match 566ms
         ✓ errors (2) when --against is given as well 558ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 983ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1360ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2133ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 520ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 530ms
     ✓ --mode=abort pushes when the branch has no open PR 728ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 501ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 491ms
     ✓ --open-pr carries the MCP answer and skips gh 663ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1364ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1307ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2534ms
     ✓ skip-ci HEAD on the replay is refused 810ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1935ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 655ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 982ms
     ✓ a fetch that fails exits 10 450ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 520ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 553ms
     ✓ scan-diff attributes deletion to its old test ins… 527ms
     ✓ scan-diff consumes each moved assertion once and … 545ms
     ✓ scan-diff does not match identical assertions fro… 589ms
     ✓ scan-diff does not match the same leaf test name … 535ms
     ✓ scan-diff does not match a same-named test with d… 536ms
     ✓ scan-diff does not match a same-named test with c… 542ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 608ms
     ✓ --paths with no match exits 1 520ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 467ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 774ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 737ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 609ms
     ✓ scan-diff ignores a removed comment in a test file 651ms
     ✓ scan-diff ignores an assertion moved within the file 619ms
     ✓ scan-diff still reports a removed assertion 651ms
     ✓ scan-diff reports an assertion re-added only outside the test file 704ms
     ✓ scan-diff finds an added pytest mark skip 757ms
     ✓ scan-diff finds an added unittest skip 617ms
     ✓ scan-diff finds an added bare skip call 663ms
     ✓ scan-diff ignores a quoted skip in a documentation file 602ms
     ✓ scan-diff ignores a marker literal in a non-test source file 655ms
     ✓ scan-diff ignores an assertion whose expectation changed 608ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 650ms
     ✓ scan-diff reports a deleted test file 642ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 529ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3177ms
     ✓ publishes local code with a CI running head before bookkeeping 3514ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4683ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3084ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2044ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2673ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1594ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1810ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2582ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1535ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1864ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 994ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1080ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 556ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1445ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1390ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1208ms
     ✓ --merge-docs skips an empty bkit:generate script 1110ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 947ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1303ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1866ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1266ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1507ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1874ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1295ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 533ms
     ✓ exits 10 when the fetch fails 484ms
     ✓ refuses --merge-docs with --head, and an unknown --head 512ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1302ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1286ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1117ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1150ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1193ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1224ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 1026ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1113ms
     ✓ a failed install stops ship (16) 887ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 936ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1014ms
     ✓ exits 10 when the fetch fails 711ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 512ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2076ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1756ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1578ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 857ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3168ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 554ms
     ✓ reports undeclared and runs nothing with an empty script 552ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 711ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 851ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 565ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2751ms
     ✓ vitest — with no report path the test file is left as it was 1887ms
     ✓ a run naming files of two kinds is refused as a usage error 642ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 857ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1003ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 524ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 661ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30891ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 100582ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 892ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 452ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 458ms
     ✓ explicit `bkit help` prints the same usage and exits 0 448ms
     ✓ `bkit check --claude` (stray module flag) errors 440ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 479ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1031ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1004ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ requires the recorded local test artifact when capture is derived 320ms
     ✓ requires local evidence for the Build producer named by its clamp log 549ms
     ✓ finishes a CI round only with its own failed job count 360ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 418ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 373ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 330ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 316ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 334ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 307ms
   ✓ bkit steps finish (33)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 334ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 403ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 596ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 399ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 500ms
     ✓ a step that is not a code step never runs bkit:generate 537ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1064ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1021ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1095ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 597ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 918ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 833ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 742ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 778ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 640ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 840ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 716ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 927ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 757ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 970ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 616ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1044ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 421ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 403ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 406ms
   ✓ steps finish build-challenge shared findings (2)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 2701ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2315ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3189ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5234ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2610ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1319ms
     ✓ uses tested on a local formal row with no source discriminator 3408ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4916ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6020ms
     ✓ diagnostic comparison runs each unchanged failed file once 1881ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1492ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 801ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1404ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1630ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2897ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1648ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5481ms
     ✓ does not attribute a later report generation to the original suite 2407ms
     ✓ compares distinct classes in one file with one runner invocation 2309ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5413ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1409ms
     ✓ keeps gate generations separate across resume and reused log retries 3208ms
     ✓ recognizes passing reports and custom logs by captured provenance 2250ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1068ms
     ✓ a failing file absent at the base commit is the branch's 592ms
     ✓ an undeclared bkit:test:file reads unknown 479ms
     ✓ a failed base install reads unknown and removes the worktree 540ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 696ms
     ✓ copies the worktreeCopy entries into the base checkout 806ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 3811ms
     ✓ a pull_request-event CI run at the base sha does not settle none 713ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 665ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 711ms
     ✓ the base test run does not inherit the hooks-off git config 658ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 932ms
     ✓ a CI selection keeps the failed job names, capstone left out 452ms
     ✓ filters branch and PR discovery by configured workflow and exact head 445ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 954ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 972ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 918ms
     ✓ checks the named repository base and fails closed on missing evidence 340ms
     ✓ rejects MCP capstone jobs belonging to another run 335ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 424ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 352ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 500ms
     ✓ a failed re-trigger push names the cause in the log 355ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 717ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1222ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 470ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 318ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 449ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 449ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 550ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 608ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 680ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 656ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 438ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1296ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 367ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 395ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 341ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 353ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 333ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 353ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 356ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 35336ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 304ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 307ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 360ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 354ms
     ✓ exits 4 on a dropped net field instead of silently passing 369ms
   ✓ bkit ci slop — large reports (1)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3503ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 905ms
     ✓ a genuinely new finding fails the gate 697ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 727ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 698ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 440ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 407ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 393ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 345ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 657ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3374ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1274ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 867ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 307ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 703ms
     ✓ numbers runs within the workflow's active run and per step 770ms
     ✓ tests run --file records the tested snapshot on its test-run row 343ms
     ✓ a FAIL test-run row records each failing case as file and name 337ms
     ✓ a PASS test-run row records no failed tests 722ms
     ✓ preserves the formal result when local evidence capture is unavailable 911ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 911ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 706ms
     ✓ --since-pass-of skips failing runs and steps it does not name 987ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 754ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 493ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 519ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 485ms
     ✓ a deleted file that no file mentions passes and the log says so 324ms
     ✓ a failed importer search runs the whole check 469ms
     ✓ --changed-since=feature-base starts at the feature's start commit 538ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 407ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 465ms
   ✓ bkit tests red / green (52)
     ✓ a file that fails to load is a red of kind red-not-loaded 318ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 326ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 474ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 633ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 682ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 307ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 365ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 455ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 422ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 427ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 337ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 300ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 448ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 308ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 596ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 379ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 315ms
> [bkit] TRUNCATED HERE — 102 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 947ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1179ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 870ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 900ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 885ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 524ms
     ✓ runs the full gate for replayed debug code 658ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1024ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 818ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 825ms
     ✓ a push that fails without a server answer is returned once, never retried 690ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1040ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 795ms
     ✓ lands from a clone whose fetch refspec omits dev 838ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (202 tests) 27010ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 21338ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1575ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1553ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1630ms
     ✓ does not fall back through a malformed later success receipt 849ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 503ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 578ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 681ms
     ✓ a gate that has not finished leaves no failed receipt 423ms
     ✓ the restore step leaves another worktree's .failed file alone 411ms
     ✓ a pending attempt whose process is gone is not treated as running 1552ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1383ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 372ms
     ✓ does not record a committed tree 364ms
     ✓ records no proof for a failed gate or lighter gate 654ms
     ✓ requires integration proof when integration is declared 756ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1251ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 483ms
     ✓ counts files committed since --base 367ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 489ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 306ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 477ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 10999ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3049ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2041ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 754ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 421ms
     ✓ writes zero files (purely read-only — write-set assertion) 410ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 368ms
     ✓ reports opencode as absent when .opencode/ does not exist 361ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 352ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1111ms
     ✓ a refused dev push is logged, never fails the close 1417ms
     ✓ an unreachable remote is logged, never fails the close 515ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 5977ms
   ✓ bkit tasks currency (6)
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 504ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 970ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 337ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 3996ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4549ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1325ms
     ✓ runGit names ENOBUFS when output passes the limit 617ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 647ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 609ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1645ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 2800ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 443ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 679ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 615ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (8 tests) 1850ms
   ✓ bkit review unit (8)
> [bkit] TRUNCATED HERE — 107 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 337ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 322ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 312ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 423ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 335ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 429ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 456ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 433ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 438ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 335ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 337ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 349ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 391ms
     ✓ .husky/pre-push: a gate fails → no disk prune 416ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 418ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 366ms
     ✓ a stale register stops the push before any gate runs 342ms
     ✓ bkit check fails → the push stops before any gate runs 338ms
     ✓ the dependency audit runs before any gate, when its script is present 471ms
     ✓ no dependency-audit script → skipped, the gates still run 398ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 672ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 614ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 636ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 493ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 621ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 532ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 600ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 522ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 382ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 353ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 491ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 545ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 799ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 313ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 317ms
     ✓ untrusted .envrc still prints the direnv allow line 359ms
     ✓ no .envrc → no direnv call 555ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1211ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1228ms
     ✓ base fetch fails → warns, gates run 1591ms
     ✓ dev push → no PR lookup 1197ms
     ✓ min push of a conflicting PR → blocked 1687ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 676ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3475ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1212ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1243ms
   ✓ bkit tests run (14)
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 314ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 529ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 555ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 401ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ a log small enough is copied whole: not clamped, raw null 472ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1121ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 416ms
     ✓ numbers runs within the workflow's active run and per step 1202ms
     ✓ tests run --file records the tested snapshot on its test-run row 460ms
     ✓ a FAIL test-run row records each failing case as file and name 520ms
     ✓ a PASS test-run row records no failed tests 1214ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 455ms
     ✓ preserves the formal result when local evidence capture is unavailable 1326ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 951ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 744ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1117ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 771ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 503ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 494ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 523ms
     ✓ a deleted file that no file mentions passes and the log says so 405ms
     ✓ a failed importer search runs the whole check 517ms
     ✓ --changed-since=feature-base starts at the feature's start commit 612ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 471ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 345ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 368ms
     ✓ a failing required push gate leaves the failed marker 314ms
     ✓ uncommitted code blocks the receipt until it is committed 579ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 378ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 302ms
     ✓ a file that fails to load is a red of kind red-not-loaded 343ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 343ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 485ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 689ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 417ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 451ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 536ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 371ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 474ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 735ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3490ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3480ms
     ✓ malformed .mcp.json fails install instead of being overwritten 685ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3376ms
> [bkit] TRUNCATED HERE — 102 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 485ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1121ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 369ms
     ✓ aborts a rebase only when one is in progress 504ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 351ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 394ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 869ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 703ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 676ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 387ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 332ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 336ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 325ms
     ✓ skips an error file in the log folder that is a directory 331ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 393ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 328ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 366ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 326ms
     ✓ a debug run in SOAK mode always needs a handover 301ms
   ✓ bkit workflows close (31)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 882ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 569ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 563ms
     ✓ records ending held and publish false on the workflow-done row 540ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 450ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 487ms
     ✓ an unwritable stats path is logged and never fails the close 473ms
     ✓ appends the completeness row before the workflow-done row 675ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 538ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 778ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1237ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 712ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 527ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 527ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 522ms
     ✓ --number without --outbox is a usage error 489ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 591ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 635ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 437ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1544ms
     ✓ --flush with nothing to record commits and pushes nothing 1117ms
     ✓ --flush carries the named worktree's logs into the dev commit 2044ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2461ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2838ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2678ms
     ✓ closePr titles the PR by the record it carries 2696ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15517ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3046ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3011ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2232ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1827ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1503ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1527ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1965ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2577ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12599ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1831ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1793ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3906ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2247ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1722ms
     ✓ a close that landed releases the lock 2250ms
     ✓ removes the worktree before it releases the lock 2270ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1670ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1276ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 388ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 421ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 543ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1007ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1012ms
       ✓ a run closed by workflow-failed keeps no parked copy 1035ms
       ✓ a run closed by workflow-done keeps no parked copy 982ms
       ✓ a FAILED run gets no row 982ms
       ✓ a DONE run gets no row 987ms
     ✓ failed handover from dev removes the record and keeps recorded paths 937ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 390ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 349ms
     ✓ refuses a code conflict and aborts the rebase on the spot 352ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 590ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 321ms
     ✓ produces byte-identical output to merge=union 769ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 604ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 830ms
     ✓ refuses a lockfile whose regenerate command fails 552ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 832ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 711ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 446ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 510ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 614ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 760ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 385ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 501ms
       ✓ runs (0) with the landed path count once dev moved 942ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 397ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 526ms
         ✓ compares with origin/dev when local dev is behind it 750ms
         ✓ names the ref it skipped on when local dev and origin/dev match 412ms
         ✓ errors (2) when --against is given as well 329ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 673ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1395ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2110ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 464ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 771ms
     ✓ --mode=abort pushes when the branch has no open PR 548ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 386ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 442ms
     ✓ --open-pr carries the MCP answer and skips gh 598ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 859ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 954ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1893ms
     ✓ skip-ci HEAD on the replay is refused 900ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2244ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 884ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1250ms
     ✓ a fetch that fails exits 10 552ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 731ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 470ms
     ✓ scan-diff attributes deletion to its old test ins… 461ms
     ✓ scan-diff consumes each moved assertion once and … 468ms
     ✓ scan-diff does not match identical assertions fro… 482ms
     ✓ scan-diff does not match the same leaf test name … 470ms
     ✓ scan-diff does not match a same-named test with d… 497ms
     ✓ scan-diff does not match a same-named test with c… 483ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 570ms
     ✓ --paths with no match exits 1 493ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 420ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 764ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 625ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 504ms
     ✓ scan-diff ignores a removed comment in a test file 723ms
     ✓ scan-diff ignores an assertion moved within the file 603ms
     ✓ scan-diff still reports a removed assertion 445ms
     ✓ scan-diff reports an assertion re-added only outside the test file 588ms
     ✓ scan-diff finds an added pytest mark skip 510ms
     ✓ scan-diff finds an added unittest skip 410ms
     ✓ scan-diff finds an added bare skip call 400ms
     ✓ scan-diff ignores a quoted skip in a documentation file 381ms
     ✓ scan-diff ignores a marker literal in a non-test source file 370ms
     ✓ scan-diff ignores an assertion whose expectation changed 369ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 408ms
     ✓ scan-diff reports a deleted test file 363ms
   ✓ branches force-build (8)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2361ms
     ✓ publishes local code with a CI running head before bookkeeping 3040ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3994ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2423ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1842ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2203ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1196ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1446ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2039ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1237ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1334ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 737ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 840ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 424ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1124ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1133ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 966ms
     ✓ --merge-docs skips an empty bkit:generate script 1042ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1022ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1212ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1764ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1325ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1433ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2012ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1098ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 520ms
     ✓ exits 10 when the fetch fails 493ms
     ✓ refuses --merge-docs with --head, and an unknown --head 574ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1630ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1573ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1328ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1427ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1517ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1467ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 1159ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1313ms
     ✓ a failed install stops ship (16) 1063ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1038ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 948ms
     ✓ exits 10 when the fetch fails 743ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 532ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1488ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1412ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1148ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 674ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1860ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ commits a rewritten and a deleted tracked file 481ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 406ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 359ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 443ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 305ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 622ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 28824ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8202ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8162ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 1651ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 454ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 29598ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 402ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 437ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2958ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 800ms
     ✓ a genuinely new finding fails the gate 605ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 559ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 554ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 396ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 422ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 429ms
     ✓ --target=main refuses a change to an audit template's project section only 337ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 401ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 811ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 331ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (68 tests) 2785ms
> [bkit] TRUNCATED HERE — 645 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > removes bkit's github entry and keeps a consumer server and top-level key
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .mcp.json

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > removes bkit's linear entry and keeps a consumer server and top-level key
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .mcp.json

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > removes bkit's jira entry and keeps a consumer server and top-level key
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .mcp.json

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > deletes the file when bkit's github entry was all it held
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .cursor/mcp.json
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > deletes the file when bkit's linear entry was all it held
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .cursor/mcp.json
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > deletes the file when bkit's jira entry was all it held
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .cursor/mcp.json
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > deletes a 100%-bkit markered-text file (residual == shipped scaffold, not a dead husk)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after strip): .claude/hooks/bkit-preflight.sh
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude/hooks
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > preserves a markered-text file when the consumer added content outside the block
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] strip-block: .claude/hooks/bkit-preflight.sh
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > deletes opencode.json on full uninstall (renders @@sentinel@@ keys before strip-scope)
[bkit-uninstall-test] delete (empty after JSON scope strip): .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .opencode

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > deletes opencode.json holding every provider block and tracker entry earlier installs left
[bkit-uninstall-test] delete (empty after JSON scope strip): .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .opencode

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a github tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a linear tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a jira tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > preserves opencode.json when the consumer added their own key
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > deletes .bkit/version on a full/core uninstall (bkit install-state, zero-footprint)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/version
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps .bkit/version on a targeted (non-core) uninstall
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > prunes deleted paths from .bkit/version on a targeted (non-core) uninstall
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete mirror: .claude/agents/bkit-foo.md
[bkit-uninstall-test] prune empty dir: .claude/agents
[bkit-uninstall-test] update version pin: .bkit/version (pruned 1)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > leaves .bkit/version byte-identical on a targeted uninstall that prunes nothing
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > does not rewrite .bkit/version on a targeted dry-run (no writes)
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do

[bkit-uninstall-test] [dry-run] update version pin: .bkit/version (pruned 1)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (github)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (linear)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (jira)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (github)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (linear)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (jira)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — nuke > --nuke --yes deletes all present files without interactive prompt
[bkit-uninstall-test] delete: AGENTS.md
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/.env.example
[bkit-uninstall-test] delete: .bkit/version
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > strips allow/deny/ask together, including install's WebFetch enrichment
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > preserves a permission the consumer added themselves
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > deletes .claude/bkit-cloud.md when the claude host is uninstalled
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > leaves .claude/bkit-cloud.md untouched when claude is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > deletes .cursor/bkit-cloud.md when the cursor host is uninstalled
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .cursor/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.cursor/hooks.json                               | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/cli.json                                 | skip-absent            | file not found — nothing to do
.cursor/rules/bkit-rules.mdc                     | skip-absent            | file not found — nothing to do
.cursor/mcp.json                                 | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > leaves .cursor/bkit-cloud.md untouched when cursor is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > deletes .codex/bkit-cloud.md when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/rules/bkit.rules                          | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > leaves .bkit/templates/ and the payload links in a linked worktree of the package root
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > still deletes .bkit/templates/ and the payload links in an ordinary consumer folder
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/templates/
[bkit-uninstall-test] delete: .bkit/core (payload view link)
[bkit-uninstall-test] delete: .bkit/shared (payload view link)
[bkit-uninstall-test] prune empty dir: .bkit

 ✓ .bkit/core/engine/commands/workflow/review.test.ts (8 tests) 1860ms
   ✓ bkit review unit (8)
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 565ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > install and uninstall agree on a linked worktree: neither changes .bkit/templates/
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
AGENTS.md                                        | skip-absent            | file not found — nothing to do
.gitignore                                       | skip-absent            | file not found — nothing to do
.gitattributes                                   | skip-absent            | file not found — nothing to do
.bkit/.env.example                               | skip-absent            | file not found — nothing to do
.bkit/version                                    | skip-absent            | file not found — nothing to do
.bkit/allowlist.json                             | skip-absent            | file not found — nothing to do
.bkit/authoring.md                               | skip-absent            | file not found — nothing to do
.bkit/cloud.md                                   | skip-absent            | file not found — nothing to do
.bkit/cli.md                                     | skip-absent            | file not found — nothing to do
.bkit/comparison.md                              | skip-absent            | file not found — nothing to do
.bkit/install.md                                 | skip-absent            | file not found — nothing to do
.bkit/jsonl.md                                   | skip-absent            | file not found — nothing to do
.bkit/LICENSE.md                                 | skip-absent            | file not found — nothing to do
.bkit/pipeline.md                                | skip-absent            | file not found — nothing to do
.bkit/providers.md                               | skip-absent            | file not found — nothing to do
.bkit/prompts.md                                 | skip-absent            | file not found — nothing to do
.bkit/router.md                                  | skip-absent            | file not found — nothing to do
.bkit/templates.md                               | skip-absent            | file not found — nothing to do
.bkit/trackers.md                                | skip-absent            | file not found — nothing to do
.bkit/workflows.md                               | skip-absent            | file not found — nothing to do
.bkit/README.md                                  | skip-absent            | file not found — nothing to do
.agents/context.md                               | skip-absent            | file not found — nothing to do
.agents/docs.md                                  | skip-absent            | file not found — nothing to do
.agents/rules.md                                 | skip-absent            | file not found — nothing to do
.agents/skills.md                                | skip-absent            | file not found — nothing to do
.agents/shortcuts.md                             | skip-absent            | file not found — nothing to do
.bkit/lite.md                                    | skip-absent            | file not found — nothing to do


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1560ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/architecture.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/setup.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/testing.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/observability.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/data-schema.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/deployments.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > inserts later adoptions around existing topics, equivalents and project-specific rows
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > migrates the wrapper and registers a row, then repeats as a no-op
[bkit-install] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > writes nothing on a dry run
[bkit-install] [dry-run] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] [dry-run] register: docs/noise.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > keeps an ambiguous wrapper and reports it
[bkit-install] docs/noise.md: left as it is — one of `bkit:start` / `bkit:end` is missing, so bkit cannot tell its wrapper from your text. Delete any `bkit:start` / `bkit:end` / `bkit:managed` lines by hand; the file is yours.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row when an indexed equivalent covers the topic
[bkit-install] skip: docs/noise.md — .agents/docs.md already lists docs/other/noise.md for this topic, so no row was added. Add a row by hand if both documents matter.

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > reports instead of throwing when docs is a regular file
[bkit-install] docs/technology.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/design.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/architecture.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/setup.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/security.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/testing.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/observability.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/data-schema.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/deployments.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/noise.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers a present default doc when its only equivalent row points at a missing file
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 15165ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 473ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 454ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2144ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 340ms
     ✓ resolves a pending ledger intent after its invocation is stale 391ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 5115ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 746ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1246ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1308ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row and the file when docs/areas.md does not exist
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row untouched when docs/areas.md is already indexed
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > migrates a bkit map whose purpose line the project rewrote when docs/areas.md is absent
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 756ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1072ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a UI catalogue titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a doc with only some of bkit's headings titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > treats an edited docs/areas.md beside the legacy map as before
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Repository purpose" (#repository-purpose). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Constraints" (#constraints). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Primary workflows" (#primary-workflows). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Delivery and ownership" (#delivery-and-ownership). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Main journeys" (#main-journeys). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Shared foundations" (#shared-foundations). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Scope" (#scope). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Related views" (#related-views). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1401ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (17 tests) 475ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 317ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 354ms
(node:83495) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 208ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 438ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 317ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 198ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 111ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (79 tests) 113ms
(node:84495) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:84495) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 105ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 30ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (42 tests) 15461ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 728ms
     ✓ counts files committed since --base 348ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 435ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 438ms
     ✓ runs the --fallback gate even when no file changed, as it did before 450ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 368ms
     ✓ exits 4 when the gate could not run 524ms
     ✓ changed-since exits 81 with the holder read from the status file 461ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 440ms
     ✓ exits 1 when the gate exits 75 and writes no status file 427ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 892ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1341ms
     ✓ lists a file the subagent committed after the last step-done commit 553ms
     ✓ lists the same file when it is left uncommitted 472ms
     ✓ leaves out a file only the previous step's own commit touched 682ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 593ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 709ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 768ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 693ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 771ms

 Test Files  34 passed (34)
      Tests  3768 passed (3768)
   Start at  23:04:15
   Duration  291.52s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797339324268-21177-411a93c4c466-0iLlys/reports/vitest-84264.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797339324268-21177-411a93c4c466-0iLlys/reports/bats-uQ9Kfm tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 637 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 488 ms
ok 3 refresh drops a file deleted in the index from the build # in 365 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 482 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 234 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 158 ms
ok 7 an absent doc is built from the starter # in 119 ms
ok 8 a doc with one marker stops the run and is not written # in 116 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 120 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 116 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 116 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2283 of 4517 lines (193 KB of 375 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
