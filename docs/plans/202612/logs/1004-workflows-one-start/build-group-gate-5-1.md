
> @cbartens/bkit@6.4.0 bkit:gate:changed /home/user/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts dist/commands/workflow/workflows.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=junit --reporter=json --outputFile.json=/tmp/bkit-related-LnWZIX/related.json .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts dist/commands/workflow/workflows.js

 RUN  v5.1.2 /home/user/bkit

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

 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (90 tests) 72245ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 1281ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 730ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 832ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 773ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 765ms
       ✓ label removed gives label-absent, skip and a summary row 748ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 796ms
       ✓ jira marker AB2-12 dispatches 433ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 410ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 404ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 771ms
       ✓ %s fetch output is unreadable reason=output-unparseable 779ms
       ✓ feat branch with no marker and no feature row gives no-issue 397ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 1168ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 746ms
       ✓ dev subject naming several issues is a no-FID no-op 733ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 782ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 744ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 2003ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 1079ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 770ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 726ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 1484ms
     ✓ fix/** is not a routed surface (3)
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 379ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 387ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 740ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 381ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 395ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 386ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 417ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 794ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 856ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 828ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 814ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 794ms
       ✓ a branch with no status.jsonl dispatches as before 735ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 1065ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 1130ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 1043ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 1069ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 1034ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 696ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 738ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 744ms
   ✓ bkit-cloud.yml waiting-question gate and build resume (14)
     ✓ both CI triggers skip an unanswered build and report waiting 2291ms
     ✓ CI success routes ship to the answered build 3392ms
     ✓ CI failure routes debug to the answered build 3394ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: stale answer only on dev 2355ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: automatic Stop answer 2372ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: answer for another decision file 2382ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: rerun answer 2374ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: manager answer in CI 2382ms
     ✓ recent activity permits only a released and answered build to resume 4949ms
     ✓ bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 2432ms
     ✓ active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 2550ms
     ✓ bkit_gate fails closed on bkit:question when pr-head has no pushed pause record 2658ms
     ✓ bkit_gate routes an answered debug wait on green CI to debug instead of ship 1452ms
     ✓ answered debug wait dispatched on green CI succeeds through runs context without exit 8 1836ms
 ✓ .bkit/core/engine/commands/workflow/tracker.integration.test.ts (29 tests) 67266ms
   ✓ CLI close persists next label alongside phase and unrelated labels 1018ms
   ✓ workflow comment lifecycle across real CLI processes (28)
     ✓ keeps auto startup with PR metadata and dispatch in one progress comment 2132ms
     ✓ redacts malformed Jira authorization from live probe diagnostics 505ms
     ✓ keeps published build completion and PR links in one terminal comment 2457ms
     ✓ continues after the prepared completion source disappears 1335ms
     ✓ records preparation and session association failures despite successful delivery 1435ms
     ✓ associates startup and run across restart or starts fresh safely 1898ms
     ✓ keeps successive phase runs separate in adopted and worktree execution 4951ms
     ✓ keeps auto and phase progress separate across worktrees 2726ms
     ✓ continues close and cleanup after lost terminal response 1929ms
     ✓ starts fresh progress after cleanup and on a fresh clone 2187ms
     ✓ preserves substantive step results under a preparation comment boundary fault 3065ms
     ✓ preserves substantive step results under a cache comment boundary fault 3159ms
     ✓ preserves substantive step results under a receipt comment boundary fault 3132ms
     ✓ preserves substantive step results under a lock comment boundary fault 3058ms
     ✓ preserves substantive step results under a read comment boundary fault 3185ms
     ✓ preserves substantive step results under a append comment boundary fault 3083ms
     ✓ preserves substantive step results under a create comment boundary fault 3090ms
     ✓ preserves substantive step results under a reconciliation comment boundary fault 3023ms
     ✓ preserves substantive step results under a diagnostic comment boundary fault 3228ms
     ✓ keeps clean build progress and completion to two comments 4109ms
     ✓ preserves legacy receipts issue less skips and exact fallback through resume 2563ms
     ✓ an ad-hoc comment with no run proof exits 2 and reaches no tracker 433ms
     ✓ accepts a session minted in the main checkout from a linked worktree 957ms
     ✓ keeps one progress comment when the status file moves to the main checkout 1488ms
     ✓ keeps one progress comment across checkouts for a run started with no session 1070ms
     ✓ joins the run's progress comment with the Owner Answers after workflows close 2451ms
     ✓ keeps two Owner Answers rounds in one comment after a terminal close comment 2799ms
     ✓ a --file post whose status file holds no run of the workflow exits 2 798ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (114 tests) 153606ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 728ms
     ✓ install --claude does not write Serena or graphify examples 572ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 590ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 588ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 607ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 578ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1361ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1347ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1325ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 2298ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2319ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2182ms
     ✓ malformed .mcp.json fails install instead of being overwritten 412ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2055ms
     ✓ an adopted copy of every template survives upgrade and check 2086ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 2255ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 2307ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 769ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 3091ms
   ✓ generated cloud setup docs through install, upgrade, check and uninstall (7)
     ✓ codex: gitignored at 0600, regenerated by upgrade, clean in check, removed 2052ms
     ✓ antigravity: gitignored at 0600, regenerated by upgrade, clean in check, removed 2052ms
     ✓ git ignores every keys file after install, and after an upgrade that adds the lines 1587ms
     ✓ upgrade merges bkit keys into existing .codex/config.toml without dropping consumer mcp_servers 1210ms
     ✓ upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents 1713ms
     ✓ a repo without the Antigravity host gets no Antigravity doc from install or upgrade 1206ms
     ✓ install and upgrade keep bkit.cloud.environments; a full uninstall removes it 1563ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1178ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1726ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 2684ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1753ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1766ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 2927ms
     ✓ branded script migration is idempotent and dry-run writes nothing 2863ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1888ms
     ✓ a dry-run hook and CI token migration writes nothing 1056ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 2530ms
     ✓ a second check-name migration writes nothing 2243ms
     ✓ a dry-run check-name migration writes and moves nothing 1104ms
     ✓ a second Vale migration and a dry run write nothing 2575ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1972ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1951ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2228ms
   ✓ upgrade-render (12)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (7)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1500ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1402ms
       ✓ rejected override reported: upgrade names an override row whose model ID is not accepted, exit 0 1505ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1354ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1315ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1295ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1253ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1334ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1663ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1857ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1912ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1094ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 350ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 353ms
     ✓ passes -w when the consumer is a pnpm workspace root 341ms
     ✓ starts the package runner for the install and the re-exec 349ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 326ms
   ✓ bkit upgrade where it cannot run (7)
     ✓ without package.json it writes nothing, says what to run and exits 1 316ms
     ✓ without .git/HEAD it writes nothing, says what to run and exits 1 337ms
     ✓ without .bkit/version it writes nothing, says what to run and exits 1 329ms
     ✓ refuses before a self-bump 339ms
     ✓ refuses a dry run too 333ms
     ✓ upgrades an install whose version record is missing 570ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1848ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2104ms
     ✓ migrates legacy ownership without changing project text or core ownership 2781ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2003ms
     ✓ previews project document migration without mutating the checkout 1175ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 1946ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1341ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1313ms
     ✓ install names the missing root lint-staged config under its own log prefix 1312ms
     ✓ check names the missing root lint-staged config under its own log prefix 1292ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1096ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1297ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1326ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1290ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1241ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2561ms
     ✓ upgrade names each retired entry it removed 1321ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1268ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2566ms
     ✓ upgrade over a contained settings file changes only the retired line 1303ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1080ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 1687ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 1508ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 2604ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 631ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1970ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 3588ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1439ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1466ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1244ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1188ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 4235ms
     ✓ area migration runs with no tracker and with adoption declined 2492ms
     ✓ customised local guides forms and project rules survive upgrade 1340ms
     ✓ resolved migration repeats with identical repository bytes 1981ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 59297ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 352ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 675ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 847ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 1387ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 603ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 629ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 701ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 784ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 804ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 839ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 785ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 432ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 750ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 688ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 663ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 653ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 388ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 373ms
     ✓ explicit `bkit help` prints the same usage and exits 0 384ms
     ✓ `bkit check --claude` (stray module flag) errors 370ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 388ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 682ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 657ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 345ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 656ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 1219ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 2135ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 2059ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 1985ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 1868ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 1163ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 1757ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 1230ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 1856ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 1865ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 613ms
     ✓ a --codex install tells the reader how to act on the private-key status 627ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 625ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 1987ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 1909ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 2024ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 1997ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 1276ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 1269ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 2144ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 1738ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 1236ms
     ✓ preserves the contents of a legacy managed document when reinstalling 1360ms
     ✓ registers an adopted starter without duplicating project rows 1930ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 1926ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 904ms
     ✓ built package upgrade preserves customised maps and form copies 1058ms
     ✓ built package reinstall preserves host tracker and guide choices 1261ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 79728ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19646ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1225ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1606ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 949ms
     ✓ node — with no report path the test file is left as it was 19777ms
     ✓ bats — with no report path the test file is left as it was 986ms
     ✓ node — with no report path the test file is left as it was 1295ms
     ✓ vitest — with no report path the test file is left as it was 790ms
     ✓ a run naming files of two kinds is refused as a usage error 361ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 489ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 476ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 335ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 323ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 497ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 449ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30517ms
stdout | .bkit/core/engine/install/modules/index.integration.test.ts
[test] core: .bkit/allowlist.json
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
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored; its keys are in .claude/.env.bkit-cloud)
[bkit-install] write: .opencode/agents/bkit-audit-generate.md
[bkit-install] write: .opencode/agents/bkit-build-challenge-1.md
[bkit-install] write: .opencode/agents/bkit-build-challenge-2.md
[bkit-install] write: .opencode/agents/bkit-build-install-skills.md
[bkit-install] write: .opencode/agents/bkit-build-plan-convert.md
[bkit-install] write: .opencode/agents/bkit-build-plan-current.md
[bkit-install] write: .opencode/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .opencode/agents/bkit-build-plan-tasks.md
[bkit-install] write: .opencode/agents/bkit-build-plan-tests.md
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-build-test-proof.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .opencode/agents/bkit-design-generate.md
[bkit-install] write: .opencode/agents/bkit-design-organise.md
[bkit-install] write: .opencode/agents/bkit-design-review-1.md
[bkit-install] write: .opencode/agents/bkit-design-review-2.md
[bkit-install] write: .opencode/agents/bkit-design-spike.md
[bkit-install] write: .opencode/agents/bkit-design-update.md
[bkit-install] write: .opencode/agents/bkit-plan-generate.md
[bkit-install] write: .opencode/agents/bkit-plan-review-1.md
[bkit-install] write: .opencode/agents/bkit-plan-review-2.md
[bkit-install] write: .opencode/agents/bkit-plan-scope-check.md
[bkit-install] write: .opencode/agents/bkit-plan-update.md
[bkit-install] write: .opencode/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .opencode/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .opencode/agents/bkit-ship-update-docs.md
[bkit-install] write: .opencode/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .opencode/agents/bkit-utility-update-decisions.md
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .opencode/agents/bkit-utility-update-tracker.md
[bkit-install] write: .opencode/commands/bkit-auto.md
[bkit-install] write: .opencode/commands/bkit-build.md
[bkit-install] write: .opencode/commands/bkit-debug.md
[bkit-install] write: .opencode/commands/bkit-design.md
[bkit-install] write: .opencode/commands/bkit-plan.md
[bkit-install] write: .opencode/commands/bkit-ship.md
[bkit-install] opencode: .opencode/opencode.json
[bkit-install] opencode: .opencode/plugin/bkit-gateguard.js
[bkit-install] opencode: .opencode/plugin/bkit-readguard.js
[bkit-install] opencode: .opencode/plugin/bkit-rules.js
[bkit-install] opencode: .opencode/plugin/bkit-guardrails.js

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (493 tests) 266907ms
   ✓ bkit workflows start (22)
     ✓ refuses when the lock is live, writing no row 561ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 856ms
   ✓ waiting question handovers (10)
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 679ms
   ✓ unattended workflow waiting (26)
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 498ms
   ✓ bkit workflows handover (74)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 383ms
     ✓ --flush carries the named worktree's logs into the dev commit 393ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 334ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 375ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 386ms
     ✓ closePr titles the PR by the record it carries 368ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10844ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 575ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 658ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 416ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 339ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 349ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 379ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 412ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 553ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10600ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 377ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 368ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ --push on dev keeps a staged ledger in the checkout and names it 377ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 707ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 379ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 351ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 602ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 396ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 416ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 418ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a second --push on dev lands the run's rewritten log, not only new files 789ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 313ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1008ms
     ✓ a failed run's new handover gets one failure-handover row 529ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 385ms
     ✓ the push and the flush save the failure-handover row 1171ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 439ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 431ms
       ✓ a run closed by workflow-failed keeps no parked copy 402ms
       ✓ a run closed by workflow-done keeps no parked copy 425ms
       ✓ a FAILED run gets no row 411ms
       ✓ a DONE run gets no row 441ms
     ✓ failed handover from dev removes the record and keeps recorded paths 420ms
   ✓ bkit workflows input (68)
     ✓ workflows input keeps the text a conversion read 1230ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 518ms
     ✓ a build started again after a failed build gets the handover start moved aside 389ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 360ms
     ✓ a build input keeps the earlier plan section and picks its own handover 406ms
     ✓ the next input holds the handover that workflows handover recorded 638ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 458ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 348ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 1781ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 677ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 728ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 535ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 725ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1319ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 2572ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1207ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 4284ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1283ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 432ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 475ms
     ✓ tells the owner who holds the lock and since when on a held build start 324ms
     ✓ tells the owner who holds the lock and since when on a held ship start 308ms
     ✓ tags a diagnostic line with the verb's prefix once 378ms
     ✓ prints no route when the start fails 894ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 322ms
> [bkit] TRUNCATED HERE — 224 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-test-proof.toml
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
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy writes no wait_ms= / held_ms= timings to the lock status file); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then lock-wait and held-time durations stay 0 until merged
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-test-proof.toml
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 180 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-test-proof.toml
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 176 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
stdout | .bkit/core/engine/install/modules/index.integration.test.ts > permissions-parity > cross-host gate parity — network allowlist > every derived base reaches the fetch tool on every host, and an OpenCode shell fetch is not gated
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/install/modules/index.integration.test.ts (248 tests) 61353ms
   ✓ installed disabled candidate lifecycle (1)
     ✓ disabled candidate lifecycle survives all five host renders 9575ms
   ✓ permissions-parity (209)
     ✓ cross-host gate parity — reset, stash and push ask (7)
       ✓ a force push stays denied while a plain push and a lease push ask — all five hosts 728ms
       ✓ workflow forms of bkit branches push stay allowed on all five hosts while a raw git push asks 1008ms
     ✓ bkit tests jump needs the human's approval (3)
       ✓ path-prefixed bkit tests jump forms get the same verdicts on every host 504ms
     ✓ shell reads of secret files — script hosts gate, permission tables do not (85)
       ✓ every script host denies shell reads of private-key files 454ms
     ✓ cross-host gate parity — curl / wget in a shell (6)
       ✓ a fetch wrapped in sh -c, $( ), backticks or ( ) is gated like a bare one 683ms
       ✓ a wrapped fetch to an allowlisted host is not interrupted on any host 383ms
     ✓ cross-host gate parity — network allowlist (4)
       ✓ every host's hook finds the allowlist from the payload's repo dirs, whatever its own cwd 397ms
   ✓ codex rules (1)
     ✓ codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/ 2675ms
   ✓ raised fix-loop twin installation (3)
     ✓ install renders raised twin agent files matching live prompts.md pins on all five hosts and omits variant on ollama 5626ms
     ✓ bkit check reports zero drift after install with raised twin agent files and preserves raised Model Overrides 2792ms
     ✓ bkit upgrade synthesizes raised twins and uninstall rerenderOpencodeMirrors preserves them on provider switch 4041ms
   ✓ smooth-run host settings (5)
     ✓ install --codex writes .codex/config.toml, check detects drift, and uninstall strips only bkit entries 3058ms
     ✓ fresh install --cursor --tracker=github writes the tracker pre-approval into .cursor/cli.json 549ms
     ✓ all five hosts ship aligned smooth-run settings with matching hard denies and no stray ask rules 1060ms
     ✓ install, upgrade, check and uninstall leave every host's user-level config byte-identical 2608ms
     ✓ install and uninstall leave a linked project Codex config and its target unchanged 2506ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (124 tests | 3 skipped) 43328ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 369ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 3004ms
   ✓ bkit worktrees setup — mint (create) (27)
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 328ms
     ✓ an install with a time limit repeats once inside the same limit 5031ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 327ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 694ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 653ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 419ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 423ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 445ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 584ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 400ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 325ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 415ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 403ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 397ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 411ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 408ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 388ms
     ✓ build: a leftover in a path with a space is set aside 405ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 341ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 324ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 412ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 410ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 386ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 427ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 418ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 306ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 308ms
     ✓ build: restoring a file over a fully saved directory succeeds 324ms
     ✓ build: saves an ignored submodule commit alone 534ms
     ✓ build: saves an ignored submodule commit beside a source edit 533ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 673ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 501ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 532ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 330ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 302ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 420ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 364ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 360ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 400ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 396ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 324ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 327ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 551ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 322ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 384ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 315ms
     ✓ build: a submodule with a changed commit survives resume 567ms
     ✓ build: a submodule with an inner edit survives resume 468ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 363ms
     ✓ build: a staged edit outside the record never rides into the carry commit 461ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 451ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 371ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 415ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 353ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 362ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 328ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 432ms
     ✓ commits leftovers when a copy entry points outside the checkout 345ms
     ✓ never commits the entries setup copies in from the main checkout 329ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 354ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 387ms
     ✓ leaves a clean worktree's history alone 303ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 333ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 364ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 349ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 358ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 419ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 355ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (360 tests) 38101ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 624ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 476ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 607ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 330ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 665ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 301ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 392ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 335ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 619ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 313ms
       ✓ null/with-workflows 310ms
       ✓ array/no-workflows 326ms
       ✓ array/with-workflows 319ms
       ✓ string/no-workflows 304ms
       ✓ string/with-workflows 308ms
       ✓ deleted/no-workflows 320ms
       ✓ deleted/with-workflows 316ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 339ms
       ✓ deleted/with-workflows 344ms
       ✓ null/no-workflows 341ms
       ✓ null/with-workflows 354ms
       ✓ array/no-workflows 326ms
       ✓ array/with-workflows 337ms
       ✓ string/no-workflows 332ms
       ✓ string/with-workflows 334ms
       ✓ number/no-workflows 341ms
       ✓ number/with-workflows 321ms
     ✓ steps finish bounds generation and records timeout without committing 1064ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 377ms
     ✓ the gaps-remediate and holistic steps build the output too 716ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 641ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 666ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 653ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 315ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 342ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 327ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 399ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 317ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 334ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 427ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 713ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 334ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 343ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 360ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 326ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 316ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 328ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 322ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (130 tests) 37547ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 437ms
     ✓ workflows fail derives every closed-list cause and validates --cause 882ms
   ✓ bkit workflows close --flush (ship) (23)
     ✓ fast-forwards local dev after ship DONE and ends finalReturn with the line 602ms
     ✓ a blocked local dev sync still exits 0 527ms
     ✓ a failed frozen install after the fast-forward exits 0 and names the re-run 515ms
     ✓ the ship close posts its comment before the local dev install runs 567ms
     ✓ the ship close removes the worktree and releases the lock after the local dev install 516ms
     ✓ a ship close whose comment step fails still removes the worktree and the lock after the sync 521ms
     ✓ the ship close's comment file outlives the worktree 597ms
     ✓ starts the detached min disk clean-up after the close 603ms
     ✓ preserves newer feature work when closing an already merged PR 588ms
     ✓ preserves unlanded file deletions and ledger additions on close 1163ms
     ✓ preserves dirty work and uncertain branch evidence during close 1085ms
     ✓ preserves a local feature ref changed after its cleanup proof 948ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 570ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 348ms
     ✓ a close that landed releases the lock 539ms
     ✓ removes the worktree before it releases the lock 564ms
     ✓ close PR (dev refused the push) (6)
       ✓ closePr with base dev still merges 528ms
       ✓ a second refused close for one FID reuses the open ship-close PR 10797ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1223ms
       ✓ an unmerged close PR reports localDev pending and fetches nothing 462ms
       ✓ a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch 427ms
       ✓ closePr refuses when the PR base is unknown 398ms
     ✓ leaves a worktree no workflow created, and its branch, in place 476ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 34071ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 362ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1182ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1081ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 806ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 1290ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 623ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 346ms
     ✓ uses tested on a local formal row with no source discriminator 849ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 1486ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 1145ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 1510ms
     ✓ diagnostic comparison runs each unchanged failed file once 502ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 393ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 332ms
     ✓ cannot verify a comparison when the runner edits the tracked source 375ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 660ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 372ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 1327ms
     ✓ does not attribute a later report generation to the original suite 612ms
     ✓ compares distinct classes in one file with one runner invocation 630ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 1318ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 374ms
     ✓ keeps gate generations separate across resume and reused log retries 856ms
     ✓ recognizes passing reports and custom logs by captured provenance 488ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 1176ms
     ✓ rejects source edits and unsafe generated output claims 2238ms
     ✓ invalidates passing observations when source or capture changes during comparison 1238ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 740ms
   ✓ bkit tests base (19)
     ✓ a CI run that cannot settle the base falls back to the local run 914ms
     ✓ adopt follows the run's runtimeWorktrees 342ms
     ✓ preserves pinned plain base numbers and nested-report case order 775ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 689ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 1898ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 1197ms
     ✓ refuses to overwrite a symlink target at --out 725ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 380ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 701ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (110 tests) 33199ms
   ✓ branches sync feature coverage (3)
     ✓ retains coverage across proven automatic dev integration and bookkeeping 436ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 489ms
     ✓ continues only the explicitly recorded target through the public merge command 347ms
     ✓ fast forwards the feature before either base path is chosen 492ms
     ✓ continues the feature merge before starting a dev merge 460ms
     ✓ publishes local code with a CI running head before bookkeeping 530ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 669ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 463ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 333ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 416ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 400ms
   ✓ branches sync (37)
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 538ms
   ✓ branches land (35)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 649ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 576ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 755ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 598ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 569ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 550ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 565ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 579ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 908ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1067ms
     ✓ local: names unpushed dev as the cause when the branch carries it 307ms
     ✓ unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 307ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 323ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 371ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 394ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1111ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 598ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 578ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 734ms
     ✓ land removes the worktree when only the copied .env is untracked 649ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 582ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 666ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 728ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 601ms
 ✓ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts (27 tests) 36092ms
   ✓ bkit-design.md local close squash (9)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 889ms
     ✓ the close JSON reports localDev blocked: edited-files and exits 0 914ms
     ✓ a close that moves local dev under the main checkout runs one frozen install 949ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 877ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 898ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 574ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 918ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 936ms
     ✓ a second run of the land line after its landing reports the landing and exits 0 1879ms
   ✓ bkit-plan.md local close squash (9)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 885ms
     ✓ the close JSON reports localDev blocked: edited-files and exits 0 915ms
     ✓ a close that moves local dev under the main checkout runs one frozen install 935ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 914ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 883ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 575ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 901ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 919ms
     ✓ a second run of the land line after its landing reports the landing and exits 0 1842ms
   ✓ bkit-plan.md close run again after its landing (5)
     ✓ lands a kept branch with nothing new again, and keeps it and its uncommitted file 1489ms
     ✓ still lands a kept branch that gained a row, a doc or a hand-written line since its landing 6220ms
     ✓ reports the given merge commit on a --pr re-run only when the branch is gone 2089ms
     ✓ recognises a landing under the PR title, with or without GitHub's number suffix 1814ms
     ✓ takes no other title for this workflow's landing 2194ms
   ✓ bkit-design.md close with no issue (1)
     ✓ lands an issue-less run with a FID-only marker 619ms
   ✓ bkit-build.md held close (2)
     ✓ held close leaves origin refs unchanged, keeps the branch and worktree, releases the lock 1234ms
     ✓ held close records the rows, summary and worktree-only roadmap row 1193ms
   ✓ ship close stopped during the local dev install (1)
     ✓ a ship close stopped during the local dev install is run again and finishes 1633ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (368 tests) 24326ms
   ✓ bkit decisions route (30)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 309ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 702ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 954ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 396ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 450ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 359ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 395ms
   ✓ bkit decisions apply --by=manager (61)
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 375ms
     ✓ apply --by=manager compares the cases when the question names only a case file or the hook folder 684ms
     ✓ apply --by=manager refuses a consumer's own hook when there are no must-block cases 304ms
     ✓ apply --by=manager refuses an edit guard fix when a line of its test went 555ms
     ✓ apply --by=manager refuses a guard fix when a line of a host's hook command test went 540ms
     ✓ apply --by=manager compares the cases when only the plan task of the question names a guard file 331ms
     ✓ apply --by=manager compares the cases when the question names a hook test without its folder 535ms
     ✓ apply --by=manager compares the cases when the question names a hook source that no list names 808ms
     ✓ record --by=manager compares the cases for a hook source by any name and stores the guard files 512ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (240 tests) 23157ms
   ✓ branches push (27)
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 311ms
     ✓ the own-commit replay log names a manual step, not git pull --rebase 379ms
     ✓ --mode=dev replay emits localDev with the routine debug wording 413ms
     ✓ --mode=dev with nothing to push still emits localDev 311ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 392ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 398ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 408ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 425ms
   ✓ branches scan-diff --since-step (7)
     ✓ a step's base is found in a linked worktree and in a submodule's checkout 310ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (18 tests) 22546ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 1522ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1149ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 875ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 821ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 848ms
   ✓ planned-test refusal and takeover (8)
     ✓ a fix that removes lines of an open task's planned test in its own group 803ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 756ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 410ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 454ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 431ms
     ✓ a later run's tests step finishes when dev changed an earlier run's planned test before the run started 520ms
     ✓ a later run's refusal of its own edit names the run-start lines to restore 476ms
     ✓ the code step's refusal identifies the recorded red to restore 447ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 879ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 2735ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 3715ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 1396ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 4307ms
 ✓ .bkit/core/engine/commands/workflow/local-dev.test.ts (39 tests) 21841ms
   ✓ syncLocalDev (39)
     ✓ two concurrent syncs in one clone end level and never move dev backwards 386ms
     ✓ an install that outlives its time limit reports installed false 1137ms
     ✓ an install that outlives its time limit ends with every process it started 2166ms
     ✓ the time limit still ends the install when the process list cannot be read 4281ms
     ✓ a stop signal to the caller's process group ends the install 1663ms
     ✓ SIGHUP to the caller's process group while the time limit ends the install leaves no process behind 2197ms
     ✓ SIGINT to the caller's process group while the time limit ends the install leaves no process behind 2202ms
     ✓ SIGTERM to the caller's process group while the time limit ends the install leaves no process behind 2188ms
     ✓ the time limit ends no process whose parent was not paused before the list was read 1140ms
 ✓ .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts (53 tests | 5 skipped) 23965ms
   ✓ Step 1 workflows start, run as each workflow writes it (1)
     ✓ extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders 18004ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (25 tests) 22457ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 852ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 848ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ the posted plan summary comment holds no owner-answer command and no decision file path 383ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 2527ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 363ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 2496ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 1434ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 1276ms
   ✓ workflows start (5)
     ✓ context brief --next returns group 1 after the move 369ms
   ✓ plan ask settings real-CLI integration (8)
     ✓ plan max preserves legacy and ask-only frozen booleans 1294ms
     ✓ all-points max emits ask-only plan alongside numeric loop allowances 648ms
     ✓ numeric route and grant reject ask-only plan without allowance writes 963ms
     ✓ plan counters read new old-run and old-package ask values 1397ms
     ✓ new and resumed plan runs freeze ask independently of package edits and headless override 1053ms
     ✓ owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits 3808ms
   ✓ bkit workflows start through the built CLI (2)
     ✓ workflows start drives an ask-then-go start opens the run and resumes it in a real git repo 1257ms
     ✓ workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held 958ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (139 tests) 16760ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits from the row on origin/dev when the handover landed 343ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 326ms
       ✓ ignores the row on origin/dev when the run there is closed 309ms
       ✓ from the parked local copy (8)
         ✓ wins over the row on origin/dev, which is then not needed 322ms
         ✓ wins over the row in the checkout's own log while the run is open 305ms
         ✓ still drops a commit id that is not on the branch 317ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 440ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 310ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 325ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 303ms
 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (18 tests) 20532ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 770ms
     ✓ ship gates on CI and merges the pinned head 1511ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (11)
     ✓ the build, debug and design lines end in summaries listing every choice 1427ms
     ✓ the comment body and the final message carry the same section 1092ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 2218ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 1958ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 2284ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 972ms
     ✓ a failed deferral keeps every item listed for the retry 2138ms
     ✓ the local landing deferral command runs as documented 1750ms
     ✓ CLI decision provenance survives persistence and resume 2116ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 765ms
   ✓ shipped ledger search lines (built CLI) (2)
     ✓ the shipped plan Step 4 searches write the four related files with only matching rows 740ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (342 tests) 17070ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 537ms
   ✓ helper timer follows activity (6)
     ✓ progress ignores the snapshot of another helper 345ms
   ✓ bkit tests plan-check (69)
     ✓ plan-check ignores a comment block in every container and hides no condition after it 1388ms
     ✓ plan-check ends a code fence with the quote or list item it opens in 392ms
(node:6588) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGHUP listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(Use `node --trace-warnings ...` to show where the warning was created)
(node:6588) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGINT listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(node:6588) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGTERM listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(node:8419) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGHUP listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(Use `node --trace-warnings ...` to show where the warning was created)
(node:8419) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGINT listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(node:8419) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGTERM listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (239 tests) 16098ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 397ms
   ✓ requires selected other-workflow success at the exact pushed head 565ms
   ✓ bkit runs locate (16)
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 358ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 369ms
   ✓ bkit runs gate (78)
     ✓ runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes 418ms
     ✓ runs gate prints next ask for every used-up limit with mergeAsk false when ask is off or headless 655ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1027ms
   ✓ bkit runs dispatch on dev (a debug run in place) (10)
     ✓ non-empty re-trigger via pushBranch emits localDev 473ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1053ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 391ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (189 tests) 15984ms
   ✓ commitOwnSet (16)
     ✓ a foreign index.lock stays in place and nothing is committed 339ms
     ✓ a slow fast-forward beside a rows commit lets both end well with a clean tree 6187ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 762ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 12584ms
   ✓ pushToDev (37)
     ✓ dev moved: rebuilds on the new dev and pushes again 389ms
     ✓ dev moved before every push: exhausted, nothing landed 573ms
     ✓ a replay retries on the new dev when dev moved 390ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 406ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 497ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 1068ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 1001ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 1048ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 1105ms
1-minute load 3.48, limit 0.00, waited 1 s — not started
1-minute load 3.36, limit 0.00, waited 1 s — not started
1-minute load 3.36, limit 0.00, waited 1 s — not started
[feat/test d42f1e8] gate
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (27 tests) 9244ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 1707ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 1069ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 617ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1305ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1270ms
   ✓ proveAtParent shared detached-worktree runner (8)
     ✓ records tests-replay test-span including load-high contention waitMs 1109ms
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 406ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 10797ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 824ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 800ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 428ms
     ✓ a pending attempt whose process is gone is not treated as running 442ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 781ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 456ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ runs at normal speed and says so when the lock script is too old 1062ms
       ✓ changes nothing when the variable is '' 1049ms
       ✓ changes nothing when the variable is '0' 1054ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 360ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 14042ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 3272ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2372ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 503ms
     ✓ a genuinely new finding fails the gate 449ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 456ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 400ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 392ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 744ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 6171ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 1989ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 1641ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 404ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (25 tests) 7125ms
   ✓ bkit doctor — integration (7)
     ✓ requires a provider only for installed OpenCode agents: false 483ms
     ✓ requires a provider only for installed OpenCode agents: true 442ms
     ✓ exits 0 on a minimal consumer (no crash) 452ms
     ✓ prints [bkit-doctor] log prefix 442ms
     ✓ prints Payload roots line (WS5-T1) 462ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 448ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 455ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 373ms
     ✓ writes zero files (purely read-only — write-set assertion) 360ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 335ms
     ✓ reports opencode as absent when .opencode/ does not exist 366ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 429ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 359ms
     ✓ keeps singular provider: format when only one provider installed 394ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 458ms
     ✓ marks the active provider with (active) label in doctor output 501ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 8426ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 499ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 548ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 414ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 440ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 1195ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 1073ms
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 313ms
   ✓ post-fix progress includes intermediate commits since the preceding step 1000ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 605ms
   ✓ only tests pause early on stuck or worse progress 466ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 6289ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 385ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 588ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (132 tests) 5961ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 821ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 833ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 938ms
     ✓ counters progress raises on repeats during closing or unknown after round one 581ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 370ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 415ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on linux
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 6203ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 808ms
     ✓ a foreign commit made mid-run never reaches the remote 753ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 776ms
     ✓ push from a level local dev is a plain push 377ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 814ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 510ms
     ✓ two records on dev: each push selects its own FID's commits 812ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ close commit tree excludes foreign files 489ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 570ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > keeps an unreadable archived copy of a known Codex descendant in scope after close
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > A Codex rollout that cannot be read while listing makes the host's idle null
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when a subagent chat of a single-host run cannot be read
[bkit-telemetry] chat file agent-1.jsonl not read: EACCES: permission denied, open 'agent-1.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (76 tests) 4435ms
   ✓ question option format: the Step 1 issue-and-branch stops in the shared shape (4)
     ✓ every workflow's Step 1 ambiguous-issue stop asks a formatted question 821ms
     ✓ every workflow's Step 1 issue question shows Recommended: none and a Default if unanswered line 734ms
     ✓ every workflow's Step 1 slug and bare-number stops show the Action needed line 1055ms
   ✓ question option format: the Step 1 questions workflows start prints (1)
     ✓ workflows start formats every Step 1 ask question and Action needed prompt in the shared shape 734ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (151 tests | 1 skipped) 4895ms
   ✓ vitest.setup.ts host session isolation (3)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 2069ms
     ✓ vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry 592ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 527ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 321ms
 ✓ .bkit/core/engine/commands/lib.test.ts (101 tests) 4777ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1303ms
     ✓ runGit names ENOBUFS when output passes the limit 580ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 540ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 4241ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 391ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (156 tests) 4027ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section banner and drops every other context's 651ms
 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (30 tests) 3546ms
   ✓ test-proof (WS-2) (30)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 400ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 394ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 373ms
     ✓ re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts 602ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (124 tests) 3385ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 3296ms
   ✓ buildSummary (67)
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 387ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 844ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 3368ms
 ✓ .bkit/core/engine/audits/repo/local-dev-reachability.test.ts (2 tests) 2408ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (46 tests) 2979ms
   ✓ bkit roadmap mirror (9)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 475ms
     ✓ emits localDev after landing the row 466ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 432ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 406ms
     ✓ never touches the main checkout and never pushes its local dev commits 316ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 325ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (140 tests) 2854ms
   ✓ status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop 506ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (76 tests) 2597ms
   ✓ tasks rejects escaped plan green and decision inputs before reading or ticking 336ms
   ✓ bkit tasks takeover (28)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 354ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 314ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 2315ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (12 tests) 1972ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 464ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 436ms
     ✓ without --phase grades, writes no rows and says so 471ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (96 tests) 1794ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (13 tests) 1816ms
   ✓ workflow progress command wiring (13)
     ✓ workflow progress command wiring progress specialized completion producers 917ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 1645ms
   ✓ ledger selection boundaries (6)
     ✓ commits only a literal filename containing pathspec characters 341ms
     ✓ subdirectory root checks HEAD ancestors relative to root 335ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 721ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 992ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (47 tests) 1490ms
   ✓ plan review summary and unreviewed listing (29)
     ✓ an owner Accept in another checkout takes a waiting pause off the list by the same question, then by age 618ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 1489ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 918ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (107 tests) 1253ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (466 tests) 842ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 678ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 517ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (108 tests) 484ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 284ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 397ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (62 tests) 535ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 359ms
(node:18777) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (156 tests) 406ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 426ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (60 tests | 3 skipped) 391ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests | 1 skipped) 291ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 387ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (7 tests) 246ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 193ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (21 tests) 196ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 248ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 52ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 53ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 75ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 172ms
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
[bkit-upgrade] Template not found: /tmp/bkit-upgrade-test-rnhYjw/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 95ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 54ms
 ✓ .bkit/core/engine/cli.test.ts (154 tests) 49ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (32 tests) 95ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 61ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 56ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 48ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 29ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (26 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 20ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms

 Test Files  93 passed (93)
   Affected  93 of 291 test files (related to 3 files)
      Tests  7584 passed | 13 skipped (7597)
   Start at  07:07:23
   Duration  484.54s (tests 99%, import 1%)

JSON report written to /tmp/bkit-related-LnWZIX/related.json
JUNIT report written to /tmp/bkit-gate-exec-gen-1798873642351-32122-17f664d5fd66-lpmTDb/reports/vitest-32285.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/generated-marker.test.ts .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts

 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (84 tests) 72ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 132ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (22 tests) 19ms

 Test Files  5 passed (5)
      Tests  247 passed (247)
   Start at  07:15:29
   Duration  372ms (tests 57%, setup 18%, import 12%, transform 9%, worker 4%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798873642351-32122-17f664d5fd66-lpmTDb/reports/vitest-19647.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts dist/commands/workflow/workflows.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /home/user/bkit
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /home/user/bkit
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /home/user/bkit
> bkit ci slop

[bkit-ci] base ce8e3fcc1f4638a92a14d3b7e071615bbafe7c00 (ce8e3fcc1f4638a92a14d3b7e071615bbafe7c00) vs working tree
[bkit-ci] added 4, resolved 4, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: ce8e3fcc1f4638a92a14d3b7e071615bbafe7c00
base: ce8e3fcc1f4638a92a14d3b7e071615bbafe7c00
added: 4
resolved: 4
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.4.0 bkit:graph:check /home/user/bkit
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 45 file(s) not classified (no supported extension or shebang), skipped: .env.example, .gitattributes, .gitignore, .graphifyignore, .npmignore, .nvmrc (+39 more)
[graphify watch] Incremental: none of the 593 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2027-01-02/
Graph has 10918 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 321 community nodes, 2213 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10918 nodes, 30250 edges, 321 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (30251 links total)
Loading existing graph...
Graph: 10918 nodes, 30250 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2027-01-02/
Done - 321 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 2271d4762.

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2074 of 9342 lines (155 KB of 646 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
