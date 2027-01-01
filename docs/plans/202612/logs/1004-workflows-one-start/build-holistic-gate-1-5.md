
> @cbartens/bkit@6.4.0 bkit:gate:changed /home/user/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/fids.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/fids.js dist/commands/workflow/workflows.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/fids.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/fids.js dist/commands/workflow/workflows.js docs/capabilities.md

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

 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (90 tests) 108453ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 1879ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 1044ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 1098ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 1034ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 1128ms
       ✓ label removed gives label-absent, skip and a summary row 1122ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 1181ms
       ✓ jira marker AB2-12 dispatches 690ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 634ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 607ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 1136ms
       ✓ %s fetch output is unreadable reason=output-unparseable 1173ms
       ✓ feat branch with no marker and no feature row gives no-issue 588ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 1873ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 1188ms
       ✓ dev subject naming several issues is a no-FID no-op 1121ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 1260ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 1213ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 2927ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 1702ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 1179ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 1109ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 2170ms
     ✓ fix/** is not a routed surface (3)
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 634ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 631ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 1213ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 676ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 617ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 727ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 724ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 1236ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 1253ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 1235ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 1162ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 1170ms
       ✓ a branch with no status.jsonl dispatches as before 1123ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 1638ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 1677ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 1642ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 1760ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 1675ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 1180ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 1232ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 1235ms
   ✓ bkit-cloud.yml waiting-question gate and build resume (14)
     ✓ both CI triggers skip an unanswered build and report waiting 3791ms
     ✓ CI success routes ship to the answered build 5146ms
     ✓ CI failure routes debug to the answered build 5034ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: stale answer only on dev 3476ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: automatic Stop answer 3607ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: answer for another decision file 3747ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: rerun answer 3743ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer: manager answer in CI 3634ms
     ✓ recent activity permits only a released and answered build to resume 7072ms
     ✓ bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 3355ms
     ✓ active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 3434ms
     ✓ bkit_gate fails closed on bkit:question when pr-head has no pushed pause record 3420ms
     ✓ bkit_gate routes an answered debug wait on green CI to debug instead of ship 1923ms
     ✓ answered debug wait dispatched on green CI succeeds through runs context without exit 8 2565ms
 ✓ .bkit/core/engine/commands/workflow/tracker.integration.test.ts (29 tests) 93291ms
   ✓ CLI close persists next label alongside phase and unrelated labels 1448ms
   ✓ workflow comment lifecycle across real CLI processes (28)
     ✓ keeps auto startup with PR metadata and dispatch in one progress comment 2748ms
     ✓ redacts malformed Jira authorization from live probe diagnostics 642ms
     ✓ keeps published build completion and PR links in one terminal comment 3529ms
     ✓ continues after the prepared completion source disappears 1864ms
     ✓ records preparation and session association failures despite successful delivery 1923ms
     ✓ associates startup and run across restart or starts fresh safely 2723ms
     ✓ keeps successive phase runs separate in adopted and worktree execution 7151ms
     ✓ keeps auto and phase progress separate across worktrees 3816ms
     ✓ continues close and cleanup after lost terminal response 2734ms
     ✓ starts fresh progress after cleanup and on a fresh clone 3134ms
     ✓ preserves substantive step results under a preparation comment boundary fault 4390ms
     ✓ preserves substantive step results under a cache comment boundary fault 4241ms
     ✓ preserves substantive step results under a receipt comment boundary fault 4463ms
     ✓ preserves substantive step results under a lock comment boundary fault 4147ms
     ✓ preserves substantive step results under a read comment boundary fault 4296ms
     ✓ preserves substantive step results under a append comment boundary fault 4358ms
     ✓ preserves substantive step results under a create comment boundary fault 4133ms
     ✓ preserves substantive step results under a reconciliation comment boundary fault 4315ms
     ✓ preserves substantive step results under a diagnostic comment boundary fault 4246ms
     ✓ keeps clean build progress and completion to two comments 5596ms
     ✓ preserves legacy receipts issue less skips and exact fallback through resume 3509ms
     ✓ an ad-hoc comment with no run proof exits 2 and reaches no tracker 585ms
     ✓ accepts a session minted in the main checkout from a linked worktree 1212ms
     ✓ keeps one progress comment when the status file moves to the main checkout 2011ms
     ✓ keeps one progress comment across checkouts for a run started with no session 1389ms
     ✓ joins the run's progress comment with the Owner Answers after workflows close 3434ms
     ✓ keeps two Owner Answers rounds in one comment after a terminal close comment 4060ms
     ✓ a --file post whose status file holds no run of the workflow exits 2 1189ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (112 tests) 215751ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1073ms
     ✓ install --claude does not write Serena or graphify examples 799ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 794ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 840ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 840ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 834ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2039ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2048ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1959ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3543ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3561ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3455ms
     ✓ malformed .mcp.json fails install instead of being overwritten 647ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3055ms
     ✓ an adopted copy of every template survives upgrade and check 3174ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 3346ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 3765ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1202ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 4720ms
   ✓ generated cloud setup docs through install, upgrade, check and uninstall (5)
     ✓ codex: gitignored at 0600, regenerated by upgrade, clean in check, removed 3100ms
     ✓ antigravity: gitignored at 0600, regenerated by upgrade, clean in check, removed 3119ms
     ✓ git ignores every keys file after install, and after an upgrade that adds the lines 2492ms
     ✓ a repo without the Antigravity host gets no Antigravity doc from install or upgrade 1942ms
     ✓ install and upgrade keep bkit.cloud.environments; a full uninstall removes it 2555ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2005ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 2751ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 3948ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2557ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 2552ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 4496ms
     ✓ branded script migration is idempotent and dry-run writes nothing 4463ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2910ms
     ✓ a dry-run hook and CI token migration writes nothing 1596ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 3673ms
     ✓ a second check-name migration writes nothing 3280ms
     ✓ a dry-run check-name migration writes and moves nothing 1547ms
     ✓ a second Vale migration and a dry run write nothing 3525ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2508ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2453ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2806ms
   ✓ upgrade-render (12)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (7)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2057ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1870ms
       ✓ rejected override reported: upgrade names an override row whose model ID is not accepted, exit 0 1953ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1856ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1930ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1849ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1820ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1910ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2354ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2475ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2753ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1455ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 497ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 456ms
     ✓ passes -w when the consumer is a pnpm workspace root 449ms
     ✓ starts the package runner for the install and the re-exec 473ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 463ms
   ✓ bkit upgrade where it cannot run (7)
     ✓ without package.json it writes nothing, says what to run and exits 1 529ms
     ✓ without .git/HEAD it writes nothing, says what to run and exits 1 505ms
     ✓ without .bkit/version it writes nothing, says what to run and exits 1 475ms
     ✓ refuses before a self-bump 453ms
     ✓ refuses a dry run too 454ms
     ✓ upgrades an install whose version record is missing 804ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 2592ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 3040ms
     ✓ migrates legacy ownership without changing project text or core ownership 3779ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2700ms
     ✓ previews project document migration without mutating the checkout 1629ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2668ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1835ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1829ms
     ✓ install names the missing root lint-staged config under its own log prefix 1762ms
     ✓ check names the missing root lint-staged config under its own log prefix 1611ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1482ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1809ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1874ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1920ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1761ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3575ms
     ✓ upgrade names each retired entry it removed 1733ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1746ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 3449ms
     ✓ upgrade over a contained settings file changes only the retired line 1793ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1503ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 2293ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 1961ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 3467ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 763ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 2626ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 4919ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 2055ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2095ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1793ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1737ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 5983ms
     ✓ area migration runs with no tracker and with adoption declined 3440ms
     ✓ customised local guides forms and project rules survive upgrade 1839ms
     ✓ resolved migration repeats with identical repository bytes 2801ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (366 tests) 282414ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 381ms
     ✓ refuses when the lock is live, writing no row 820ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 1259ms
   ✓ waiting question handovers (10)
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 397ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 1081ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 346ms
   ✓ unattended workflow waiting (26)
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 346ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 855ms
     ✓ waiting locates the feature build from main for ship and debug 367ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 365ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 310ms
   ✓ bkit workflows handover (69)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 707ms
     ✓ --flush carries the named worktree's logs into the dev commit 587ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 572ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 657ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 606ms
     ✓ closePr titles the PR by the record it carries 608ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11320ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 943ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1014ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 633ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 590ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 601ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 673ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 751ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 965ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11023ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 634ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 659ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 846ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 658ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 611ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 783ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 775ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 733ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 724ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 750ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 697ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1067ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 989ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1146ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 637ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 662ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 904ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 647ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 641ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 637ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 721ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 550ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 1032ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 540ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 545ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 959ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 598ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 652ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 589ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 631ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 605ms
     ✓ --push on dev never carries a row whose references name another feature 605ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 648ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1180ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 514ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1536ms
   ✓ --post on fail / links (6)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 334ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 387ms
     ✓ record is present after workflows close and before the push 323ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 609ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 665ms
       ✓ a run closed by workflow-failed keeps no parked copy 683ms
       ✓ a run closed by workflow-done keeps no parked copy 672ms
       ✓ a FAILED run gets no row 623ms
       ✓ a DONE run gets no row 699ms
     ✓ failed handover from dev removes the record and keeps recorded paths 636ms
   ✓ bkit workflows input (17)
     ✓ workflows input keeps the text a conversion read 1812ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 486ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 484ms
     ✓ a debug run in place on dev leaves the localDev report to its push 633ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 483ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 466ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 702ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 424ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 327ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 365ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 1384ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 1059ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 2465ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 974ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 1069ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 726ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 1027ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 3008ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1977ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 3838ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1782ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 6488ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 3067ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 2143ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1506ms
     ✓ workflows start resumes the open run and prints the step to continue at 1613ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 2101ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 1230ms
     ✓ workflows start takes debug's PR push mode and number from the probe 557ms
     ✓ workflows start prints the open decision of a resumed build 1218ms
     ✓ workflows start checks the language server and books in the prepared worktree 2605ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1957ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1624ms
     ✓ workflows start prints exactly its declared output keys in text and json 6364ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 5766ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 3051ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 600ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1670ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1520ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 1446ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1753ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 619ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 580ms
     ✓ tells the owner who holds the lock and since when on a held design start 377ms
     ✓ tells the owner who holds the lock and since when on a held plan start 385ms
     ✓ tells the owner who holds the lock and since when on a held build start 446ms
     ✓ tells the owner who holds the lock and since when on a held debug start 421ms
     ✓ tells the owner who holds the lock and since when on a held ship start 429ms
     ✓ tags a diagnostic line with the verb's prefix once 528ms
     ✓ prints no route when the start fails 1123ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 407ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 471ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 1067ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 982ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1701ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 763ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 747ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 5713ms
     ✓ workflows start stops on the full Stop option of the branch question 445ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 1056ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 1430ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 910ms
     ✓ workflows start asks again when the issue reply names two issues 635ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 895ms
     ✓ workflows start takes the name given with the letter of Name another branch 2671ms
     ✓ workflows start reads an option letter in bold 2905ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 1076ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 1357ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 567ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 497ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 5261ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 5062ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 5106ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 1006ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 1134ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 1538ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 2489ms
     ✓ workflows start ships an existing branch the prompt names without a slash 3562ms
     ✓ workflows start asks again when the answer names more than one issue 4023ms
     ✓ workflows start does not take the issue an answer rules out 910ms
   ✓ bkit workflows start — words that only name the merge target (4)
     ✓ workflows start ships the feature branch for `into main` 702ms
     ✓ workflows start ships the feature branch for `onto dev` 777ms
     ✓ workflows start ships the feature branch for `into the dev branch` 790ms
     ✓ workflows start ships the feature branch for `and merge to main.` 769ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1646ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1660ms
     ✓ workflows start reads a reference followed only by `continue` 3265ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 337ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 340ms
     ✓ workflows start does not take a reference from inside the word `!#101` 342ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 337ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 7474ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 883ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 936ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 883ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 1100ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (45)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 1215ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 1116ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 1160ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 1139ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 1116ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 940ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 973ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 951ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 940ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 1022ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 970ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 1249ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 680ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 914ms
     ✓ workflows start ignores a merge target that is not dev or main: `to staging` 742ms
     ✓ workflows start ignores a merge target that is not dev or main: `into staging` 816ms
     ✓ workflows start ignores a merge target that is not dev or main: `to the `staging` branch` 781ms
     ✓ workflows start ignores a merge target that is not dev or main: `and merge to production` 866ms
     ✓ workflows start ignores a merge target that is not dev or main: `feat/101-export-csv-report to staging` 879ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 719ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 679ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 995ms
> [bkit] TRUNCATED HERE — 113 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 1850ms
     ✓ vitest — with no report path the test file is left as it was 1117ms
     ✓ a run naming files of two kinds is refused as a usage error 543ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 756ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 709ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 517ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 619ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30728ms
stdout | .bkit/core/engine/install/modules/index.integration.test.ts > installed disabled candidate lifecycle > disabled candidate lifecycle survives all five host renders
[bkit-install] Running core payload pass
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 201 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 690ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 392ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 429ms
     ✓ explicit `bkit help` prints the same usage and exits 0 468ms
     ✓ `bkit check --claude` (stray module flag) errors 453ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 486ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 776ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 750ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ keeps a newer remote feature tip while closing the landed local tip 4072ms
   ✓ bkit worktrees setup — mint (create) (27)
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 433ms
     ✓ an install with a time limit repeats once inside the same limit 5054ms
   ✓ bkit worktrees setup — mint (resume) (86)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 385ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 493ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 429ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 399ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 593ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 610ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 602ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 641ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 666ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 586ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 823ms
     ✓ build: a submodule with an inner edit survives resume 643ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 505ms
     ✓ build: a staged edit outside the record never rides into the carry commit 658ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 575ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 543ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 609ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 554ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — ship (2)
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 344ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (130 tests) 47599ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 556ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 336ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 345ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1221ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 346ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 379ms
     ✓ writes one completeness row per close 306ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 381ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev after ship DONE and ends finalReturn with the line 783ms
     ✓ a blocked local dev sync still exits 0 695ms
     ✓ a failed frozen install after the fast-forward exits 0 and names the re-run 717ms
     ✓ the ship close posts its comment before the local dev install runs 776ms
     ✓ the ship close removes the worktree and releases the lock after the local dev install 702ms
     ✓ a ship close whose comment step fails still removes the worktree and the lock after the sync 682ms
     ✓ the ship close's comment file outlives the worktree 765ms
     ✓ starts the detached min disk clean-up after the close 768ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 1249ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 790ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 522ms
     ✓ a close that landed releases the lock 745ms
     ✓ removes the worktree before it releases the lock 753ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 914ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 459ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 365ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 884ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 325ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 346ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 425ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 505ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 431ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 794ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
       ✓ number/no-workflows 407ms
       ✓ number/with-workflows 384ms
     ✓ steps finish bounds generation and records timeout without committing 1075ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 484ms
     ✓ the gaps-remediate and holistic steps build the output too 884ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 844ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 858ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 815ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 409ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 474ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 443ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 425ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 437ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 485ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 461ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 484ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 481ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 444ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 385ms
   ✓ bkit steps finish — compaction advice (9)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 521ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 550ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 521ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 572ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 1717ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1553ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1098ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 1848ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 896ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 477ms
     ✓ uses tested on a local formal row with no source discriminator 1238ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 1565ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2117ms
     ✓ diagnostic comparison runs each unchanged failed file once 646ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 516ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 452ms
     ✓ cannot verify a comparison when the runner edits the tracked source 516ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 859ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 495ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 1850ms
     ✓ does not attribute a later report generation to the original suite 864ms
     ✓ compares distinct classes in one file with one runner invocation 834ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 1782ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 512ms
     ✓ keeps gate generations separate across resume and reused log retries 1148ms
     ✓ recognizes passing reports and custom logs by captured provenance 674ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 714ms
     ✓ publishes local code with a CI running head before bookkeeping 783ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1066ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 649ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 463ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 608ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 315ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 431ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 586ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 339ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 308ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 367ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 337ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 774ms
   ✓ branches land (35)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 918ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 799ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 991ms
     ✓ a runtime that cannot push dev emits localDev not-applicable 312ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 790ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 827ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 842ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 830ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 394ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 354ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 964ms
     ✓ land removes the worktree when only the copied .env is untracked 908ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders 25099ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (25 tests) 32426ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 306ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 1177ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 1191ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 503ms
> [bkit] TRUNCATED HERE — 88 lines omitted. Dropped content was NOT read.
     ✓ session ship lists and defers an unreviewed plan without owner pause 2280ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 2745ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 1258ms
     ✓ a failed deferral keeps every item listed for the retry 2462ms
     ✓ the local landing deferral command runs as documented 1968ms
     ✓ CLI decision provenance survives persistence and resume 2838ms
> [bkit] TRUNCATED HERE — 67 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (336 tests) 23758ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 844ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 341ms
   ✓ bkit tests run --changed-since (21)
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 300ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3213ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 631ms
     ✓ a genuinely new finding fails the gate 582ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 578ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 565ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 341ms
     ✓ runs an audit template's project-section change through bkit:gate:min 386ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 314ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 355ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 339ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 380ms
     ✓ installs local dependencies against the built target tree 395ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ a replay retries on the new dev when dev moved 588ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 460ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 508ms
     ✓ lands from a clone whose fetch refspec omits dev 320ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 318ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 13144ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 1088ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1104ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 603ms
     ✓ does not fall back through a malformed later success receipt 313ms
     ✓ a pending attempt whose process is gone is not treated as running 579ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 701ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 307ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 636ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 502ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 514ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 1435ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 1318ms
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 371ms
   ✓ post-fix progress includes intermediate commits since the preceding step 1172ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 718ms
   ✓ only tests pause early on stuck or worse progress 604ms
   ✓ loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false 419ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 1238ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 734ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 325ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1348ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 321ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 305ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 437ms
     ✓ writes zero files (purely read-only — write-set assertion) 476ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 464ms
     ✓ reports opencode as absent when .opencode/ does not exist 477ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (131 tests) 7586ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 1054ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 1086ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 1207ms
     ✓ counters progress raises on repeats during closing or unknown after round one 757ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 504ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 563ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/lib.test.ts (100 tests) 5500ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1308ms
     ✓ runGit names ENOBUFS when output passes the limit 629ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 667ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 4637ms
   ✓ buildSummary (67)
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 531ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 1117ms
     ✓ a guard fix gives FAIL when a line of a host's hook command test went 343ms
     ✓ a guard fix that names a hook test without its folder gives FAIL when a case went 322ms
     ✓ a guard fix that names a hook source no list names gives FAIL when a case went 407ms
 ✓ .bkit/core/engine/audits/repo/local-dev-reachability.test.ts (2 tests) 3573ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 3406ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 385ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 399ms
     ✓ a refused dev push is logged, never fails the close 348ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (13 tests) 2247ms
   ✓ workflow progress command wiring (13)
> [bkit] TRUNCATED HERE — 125 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
 RUN  v5.1.2 /home/user/bkit

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 114 lines omitted. Dropped content was NOT read.
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 997ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 510ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 377ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 966ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 396ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 394ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 480ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 605ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 485ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 965ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
       ✓ number/no-workflows 431ms
       ✓ number/with-workflows 420ms
     ✓ steps finish bounds generation and records timeout without committing 1095ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 538ms
     ✓ the gaps-remediate and holistic steps build the output too 934ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 954ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 942ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 953ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 493ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 465ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 459ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 461ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 428ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 534ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 450ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 457ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 459ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 451ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 427ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 353ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 382ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (130 tests) 51986ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 612ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 389ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 346ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 386ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1368ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 422ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 424ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 326ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev after ship DONE and ends finalReturn with the line 853ms
     ✓ a blocked local dev sync still exits 0 804ms
     ✓ a failed frozen install after the fast-forward exits 0 and names the re-run 741ms
     ✓ the ship close posts its comment before the local dev install runs 889ms
     ✓ the ship close removes the worktree and releases the lock after the local dev install 777ms
     ✓ a ship close whose comment step fails still removes the worktree and the lock after the sync 832ms
     ✓ the ship close's comment file outlives the worktree 799ms
     ✓ starts the detached min disk clean-up after the close 795ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 1373ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 811ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 551ms
     ✓ a close that landed releases the lock 871ms
     ✓ removes the worktree before it releases the lock 838ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3365ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3348ms
     ✓ malformed .mcp.json fails install instead of being overwritten 576ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2858ms
> [bkit] TRUNCATED HERE — 120 lines omitted. Dropped content was NOT read.
     ✓ push after a replay reports the pushToDev sha not HEAD 614ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 341ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 614ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 564ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 670ms
> [bkit] TRUNCATED HERE — 981 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 399 lines omitted. Dropped content was NOT read.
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — cursor: generated cloud file .cursor/.env.bkit-cloud > leaves .cursor/.env.bkit-cloud untouched when cursor is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/bkit-cloud.md > deletes .codex/bkit-cloud.md when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/bkit-cloud.md (generated cloud setup file)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/bkit-cloud.md > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/rules/bkit.rules                          | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/bkit-cloud.md > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/bkit-cloud.md > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/.env.bkit-cloud > deletes .codex/.env.bkit-cloud when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/.env.bkit-cloud (generated cloud setup file)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/.env.bkit-cloud > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/rules/bkit.rules                          | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/.env.bkit-cloud > leaves .codex/.env.bkit-cloud untouched when codex is NOT in the uninstall set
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/.env.bkit-cloud > leaves .codex/.env.bkit-cloud untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/bkit-cloud.md > deletes .agents/plugins/bkit/bkit-cloud.md when the antigravity host is uninstalled
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .agents/plugins/bkit/bkit-cloud.md (generated cloud setup file)
[bkit-uninstall-test] prune empty dir: .agents/plugins/bkit
[bkit-uninstall-test] prune empty dir: .agents/plugins
[bkit-uninstall-test] prune empty dir: .agents

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/bkit-cloud.md > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.agents/plugins/bkit/plugin.json                 | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks.json                  | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-gateguard.cjs    | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-readguard.cjs    | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-guardrails.cjs   | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-rules.cjs        | skip-absent            | file not found — nothing to do
GEMINI.md                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/bkit-cloud.md > leaves .agents/plugins/bkit/bkit-cloud.md untouched when antigravity is NOT in the uninstall set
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/bkit-cloud.md > leaves .agents/plugins/bkit/bkit-cloud.md untouched when antigravity is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/.env.bkit-cloud > deletes .agents/plugins/bkit/.env.bkit-cloud when the antigravity host is uninstalled
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .agents/plugins/bkit/.env.bkit-cloud (generated cloud setup file)
[bkit-uninstall-test] prune empty dir: .agents/plugins/bkit
[bkit-uninstall-test] prune empty dir: .agents/plugins
[bkit-uninstall-test] prune empty dir: .agents

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/.env.bkit-cloud > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.agents/plugins/bkit/plugin.json                 | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks.json                  | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-gateguard.cjs    | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-readguard.cjs    | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-guardrails.cjs   | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-rules.cjs        | skip-absent            | file not found — nothing to do
GEMINI.md                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/.env.bkit-cloud > leaves .agents/plugins/bkit/.env.bkit-cloud untouched when antigravity is NOT in the uninstall set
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/.env.bkit-cloud > leaves .agents/plugins/bkit/.env.bkit-cloud untouched when antigravity is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)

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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (120 tests) 771ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 783ms
(node:32555) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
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

 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (155 tests) 579ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row and the file when docs/areas.md does not exist
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row untouched when docs/areas.md is already indexed
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > migrates a bkit map whose purpose line the project rewrote when docs/areas.md is absent
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 591ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 183ms
(node:604) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:604) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 128ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (254 tests) 127ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (82 tests) 117ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 37ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (22 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 29ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 34ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (366 tests) 277305ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 397ms
     ✓ refuses when the lock is live, writing no row 879ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 1316ms
   ✓ waiting question handovers (10)
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 398ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 1135ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 327ms
   ✓ unattended workflow waiting (26)
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 319ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 866ms
     ✓ waiting locates the feature build from main for ship and debug 345ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 374ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 364ms
   ✓ bkit workflows handover (69)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 590ms
     ✓ --flush carries the named worktree's logs into the dev commit 584ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 538ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 580ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 575ms
     ✓ closePr titles the PR by the record it carries 565ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11258ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 893ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 956ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 551ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 523ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 515ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 558ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 597ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 808ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10893ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 598ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 633ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 903ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 626ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 622ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 658ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 716ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 669ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 575ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 667ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 654ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 856ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 949ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1059ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 730ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 675ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 902ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 684ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 639ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 695ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 709ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 527ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 1051ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 644ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 549ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 967ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 574ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 623ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 584ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 525ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 556ms
     ✓ --push on dev never carries a row whose references name another feature 529ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 591ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1089ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 484ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1417ms
   ✓ --post on fail / links (6)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 301ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 315ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 592ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 595ms
       ✓ a run closed by workflow-failed keeps no parked copy 593ms
       ✓ a run closed by workflow-done keeps no parked copy 591ms
       ✓ a FAILED run gets no row 577ms
       ✓ a DONE run gets no row 608ms
     ✓ failed handover from dev removes the record and keeps recorded paths 609ms
   ✓ bkit workflows input (17)
     ✓ workflows input keeps the text a conversion read 1706ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 471ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 462ms
     ✓ a debug run in place on dev leaves the localDev report to its push 609ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 434ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 446ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 638ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 302ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 426ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 314ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 385ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 1367ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 1009ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 2467ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 1002ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 1004ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 759ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 992ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 2932ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1863ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 3638ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1588ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 5876ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 2816ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1992ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1398ms
     ✓ workflows start resumes the open run and prints the step to continue at 1463ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1953ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 1138ms
     ✓ workflows start takes debug's PR push mode and number from the probe 546ms
     ✓ workflows start prints the open decision of a resumed build 1156ms
     ✓ workflows start checks the language server and books in the prepared worktree 2415ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 2054ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1610ms
     ✓ workflows start prints exactly its declared output keys in text and json 6159ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 5622ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 2888ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 575ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1572ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1472ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 1430ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1678ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 569ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 635ms
     ✓ tells the owner who holds the lock and since when on a held design start 395ms
     ✓ tells the owner who holds the lock and since when on a held plan start 395ms
     ✓ tells the owner who holds the lock and since when on a held build start 404ms
     ✓ tells the owner who holds the lock and since when on a held debug start 378ms
     ✓ tells the owner who holds the lock and since when on a held ship start 384ms
     ✓ tags a diagnostic line with the verb's prefix once 495ms
     ✓ prints no route when the start fails 1124ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 370ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 463ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 1140ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 931ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1563ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 690ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 671ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 5444ms
     ✓ workflows start stops on the full Stop option of the branch question 407ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 1014ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 1403ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 821ms
     ✓ workflows start asks again when the issue reply names two issues 642ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 901ms
     ✓ workflows start takes the name given with the letter of Name another branch 2845ms
     ✓ workflows start reads an option letter in bold 2976ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 1120ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 1356ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 639ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 505ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 5213ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 5276ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 4909ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 1028ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 1138ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 1392ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 2460ms
     ✓ workflows start ships an existing branch the prompt names without a slash 3436ms
     ✓ workflows start asks again when the answer names more than one issue 4405ms
     ✓ workflows start does not take the issue an answer rules out 1003ms
   ✓ bkit workflows start — words that only name the merge target (4)
     ✓ workflows start ships the feature branch for `into main` 815ms
     ✓ workflows start ships the feature branch for `onto dev` 779ms
     ✓ workflows start ships the feature branch for `into the dev branch` 854ms
     ✓ workflows start ships the feature branch for `and merge to main.` 778ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1651ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1633ms
     ✓ workflows start reads a reference followed only by `continue` 3096ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 348ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 342ms
     ✓ workflows start does not take a reference from inside the word `!#101` 333ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 315ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 8414ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 1316ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 1158ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 1148ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 1115ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (45)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 1097ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 1233ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 1254ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 1128ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 1137ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 933ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 881ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 1004ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 911ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 1012ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 1060ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 1225ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 729ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 978ms
     ✓ workflows start ignores a merge target that is not dev or main: `to staging` 807ms
     ✓ workflows start ignores a merge target that is not dev or main: `into staging` 818ms
     ✓ workflows start ignores a merge target that is not dev or main: `to the `staging` branch` 857ms
     ✓ workflows start ignores a merge target that is not dev or main: `and merge to production` 763ms
     ✓ workflows start ignores a merge target that is not dev or main: `feat/101-export-csv-report to staging` 805ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 642ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 650ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 876ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 875ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 827ms
     ✓ workflows start stops ship on `main.` 516ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 779ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 788ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 735ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 782ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 826ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 769ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 837ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 758ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 676ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 678ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 693ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 707ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 699ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 643ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 702ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 723ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 357ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 320ms
     ✓ workflows start asks when a sentence holds a longer linear reference 334ms
     ✓ workflows start asks when a sentence holds a longer jira reference 347ms

 Test Files  21 passed (21)
      Tests  2876 passed (2876)
   Start at  20:39:40
   Duration  278.10s (tests 99%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798835358455-7605-90b9caa37ae1-vrbQsO/reports/vitest-4472.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/tmp/bkit-gate-exec-gen-1798835358455-7605-90b9caa37ae1-vrbQsO/reports/node-7748.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (54.623515ms)
✔ changed gate executes selected checks and propagates failures (1903.220075ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (338.993804ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (42.898844ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (49.313586ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (167.417323ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (106.383707ms)
✔ format skips a changed symlink instead of failing on it (1274.062454ms)
✔ format still fails a changed regular file prettier would rewrite (1379.715744ms)
✔ passes the limit args to the node --test stage (1562.836246ms)
✔ a changed workflow or prompt file runs the text ceiling test (108489.061758ms)
✔ a changed or deleted rules master runs the text ceiling test (54.967534ms)
✔ a deleted tracked prompt file runs the text ceiling test (28.36716ms)
✔ a missing ceiling test file fails the named stage when a text path changed (23.160189ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (50.99109ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (34.04716ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (30.63312ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1640.373423ms)
✔ prose stage passes on a clean changed covered .md file (1559.042392ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1327.748591ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1570.25978ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (5390.430381ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2826.671793ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2779.373471ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (9.190708ms)
✔ every failing stage writes a JUnit case (1940.653721ms)
✔ the template gate writes a JUnit case for a failing stage without a report (609.51194ms)
✔ both gates stay green with a folder named like a report in the report folder (277.381003ms)
✔ the gate ends with an error when git's list of tracked files is cut (299.023266ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (255.273464ms)
✔ the gate fails its named stage when git grep's list of tests is cut (457.361486ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (242.245773ms)
ℹ tests 32
ℹ suites 0
ℹ pass 32
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 137010.470614

[bkit:gate:changed] named: bats --report-formatter junit --output /tmp/bkit-gate-exec-gen-1798835358455-7605-90b9caa37ae1-vrbQsO/reports/bats-lFbwlS tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..16
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 248 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 394 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 236 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 288 ms
ok 5 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 257 ms
ok 6 refresh drops a file deleted in the index from the build # in 192 ms
ok 7 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 260 ms
ok 8 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 155 ms
ok 9 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 325 ms
ok 10 a run replaces the text between the markers and leaves the text outside them unchanged # in 151 ms
ok 11 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 99 ms
ok 12 an absent doc is built from the starter # in 87 ms
ok 13 a doc with one marker stops the run and is not written # in 74 ms
ok 14 a doc with the markers out of order stops the run and is not written # in 83 ms
ok 15 a hand-written doc without markers stops the run and is not written # in 60 ms
ok 16 a marker named inside a sentence is not taken for a marker line # in 69 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/fids.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/fids.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/fids.js dist/commands/workflow/workflows.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /home/user/bkit
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /home/user/bkit
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /home/user/bkit
> bkit ci slop

[bkit-ci] base ce8e3fcc1f4638a92a14d3b7e071615bbafe7c00 (ce8e3fcc1f4638a92a14d3b7e071615bbafe7c00) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: ce8e3fcc1f4638a92a14d3b7e071615bbafe7c00
base: ce8e3fcc1f4638a92a14d3b7e071615bbafe7c00
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.4.0 bkit:graph:check /home/user/bkit
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 45 file(s) not classified (no supported extension or shebang), skipped: .env.example, .gitattributes, .gitignore, .graphifyignore, .npmignore, .nvmrc (+39 more)
[graphify watch] Incremental: none of the 590 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2027-01-01/
Graph has 10735 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 297 community nodes, 1994 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10735 nodes, 29745 edges, 297 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (29746 links total)
Loading existing graph...
Graph: 10735 nodes, 29745 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2027-01-01/
Done - 297 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 0060312db.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md

0/1 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2407 of 12134 lines (200 KB of 891 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
