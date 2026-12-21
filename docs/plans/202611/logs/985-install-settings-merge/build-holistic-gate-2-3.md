
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs docs/testing.md

[machine-lock] ⏳ bkit tests run bkit:gate:changed 985-install-settings-merge build-holistic-gate is waiting for tests (up to 930s), 3rd in line: in use by 1785-remediate-1 — a consumer checkout/.worktrees/1785-server-proxied-web (pid 90767, since 13:36:35), last run took 10m19s; bkit tests run bkit:gate:changed 1041-host-neutral-install build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install (pid 69549, since 13:16:24), last run took 0m53s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 985-install-settings-merge build-holistic-gate is waiting for tests (still, 1 min so far) (up to 930s), 3rd in line: in use by 1785-remediate-1 — a consumer checkout/.worktrees/1785-server-proxied-web (pid 90767, since 13:36:35), last run took 10m19s; bkit tests run bkit:gate:changed 1041-host-neutral-install build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install (pid 69549, since 13:16:24), last run took 0m53s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 985-install-settings-merge build-holistic-gate is waiting for tests (still, 2 min so far) (up to 930s), 3rd in line: in use by 1785-remediate-1 — a consumer checkout/.worktrees/1785-server-proxied-web (pid 90767, since 13:36:35), last run took 10m19s; bkit tests run bkit:gate:changed 1041-host-neutral-install build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install (pid 69549, since 13:16:24), last run took 0m53s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 985-install-settings-merge build-holistic-gate is waiting for tests (still, 3 min so far) (up to 930s), 2nd in line: in use by build-1768-verify-limits — a consumer checkout/.worktrees/1768-ship-docling-inngest (pid 22341, since 13:48:21), last run took 2m47s; bkit tests run bkit:gate:changed 1041-host-neutral-install build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install (pid 69549, since 13:16:24), last run took 0m53s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 985-install-settings-merge build-holistic-gate is waiting for tests (still, 4 min so far) (up to 930s), 1st in line: in use by build-1768-verify-limits — a consumer checkout/.worktrees/1768-ship-docling-inngest (pid 22341, since 13:48:21), last run took 2m47s; 1777-green-4-2 — a consumer checkout/.worktrees/1777-email-size-gate (pid 37051, since 13:49:23), last run took 1m37s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 985-install-settings-merge build-holistic-gate is waiting for tests (still, 5 min so far) (up to 930s), 1st in line: in use by build-1768-verify-limits — a consumer checkout/.worktrees/1768-ship-docling-inngest (pid 22341, since 13:48:21), last run took 2m47s; 1777-green-4-2 — a consumer checkout/.worktrees/1777-email-size-gate (pid 37051, since 13:49:23), last run took 1m37s

[bkit:gate:changed] related: vitest related --run --passWithNoTests docs/testing.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge

No affected test files found, exiting with code 0

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797738055229-18446-22ccfcb76d1f-x3snb2/reports/vitest-25945.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/after/managed.test.ts .bkit/core/engine/checks/after/tools.test.ts .bkit/core/engine/commands/comply.test.ts .bkit/core/engine/commands/install/install.integration.test.ts .bkit/core/engine/commands/install/uninstall.integration.test.ts .bkit/core/engine/commands/install/uninstall.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/land.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/runs.test.ts .bkit/core/engine/commands/workflow/tracker.test.ts .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/install/project-docs.test.ts .bkit/core/engine/install/template-copies.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/985-install-settings-merge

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

 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 108528ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 371ms
   ✓ Scenario 2 — advisory checklist: N triggers → exit 0, checklist rendered (6)
     ✓ runPostInstallCheck adds gh-mcp-token-unset-shell when BKIT_GH_TOKEN is unset 350ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 1327ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 1346ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 1831ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 1510ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 1584ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 1206ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 1017ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 1000ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 1454ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 1183ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 437ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 1015ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 860ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 999ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 885ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 555ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 638ms
     ✓ explicit `bkit help` prints the same usage and exits 0 861ms
     ✓ `bkit check --claude` (stray module flag) errors 849ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 562ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1335ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1673ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 610ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 1696ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 2868ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 4520ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 3101ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 3345ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 3444ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 5814ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 4545ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 3216ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 4538ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 4046ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 1610ms
     ✓ a --codex install tells the reader how to act on the private-key status 1510ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 1070ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 3177ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 2800ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 2810ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 3268ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 1677ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 1715ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 3035ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 2930ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 1657ms
     ✓ preserves the contents of a legacy managed document when reinstalling 1777ms
     ✓ registers an adopted starter without duplicating project rows 3520ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 2680ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 1466ms
     ✓ built package upgrade preserves customised maps and form copies 1822ms
     ✓ built package reinstall preserves host tracker and guide choices 2478ms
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

 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 72713ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1032ms
   ✓ preserves the requested event for selected-workflow verification 523ms
   ✓ requires selected other-workflow success at the exact pushed head 1817ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1097ms
     ✓ a CI selection keeps the failed job names, capstone left out 533ms
     ✓ saves no failed job count when no job failed 319ms
     ✓ filters branch and PR discovery by configured workflow and exact head 599ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1601ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1317ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1626ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1240ms
     ✓ checks the named repository base and fails closed on missing evidence 514ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 465ms
     ✓ rejects MCP green runs from another workflow at the same head 414ms
     ✓ rejects MCP capstone jobs belonging to another run 590ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 622ms
     ✓ --fetch refreshes origin/<branch> before gating 649ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 587ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1124ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 520ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 799ms
     ✓ a failed re-trigger push names the cause in the log 519ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1021ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1954ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 790ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 621ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 886ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 995ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 438ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1109ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1257ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 699ms
     ✓ CLI: verdict JSON, body scan, exit codes 849ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 611ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1762ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1314ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1186ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1030ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 638ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 412ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 300ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1351ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 311ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 455ms
       ✓ without --repo no call gains a --repo flag 458ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2193ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 313ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 326ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 314ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 363ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 308ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 312ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 486ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 507ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 495ms
     ✓ debug: a failure test run is a failed run 478ms
     ✓ debug: a timed_out test run is a failed run 443ms
     ✓ debug: a startup_failure test run is a failed run 465ms
     ✓ debug: a test run still in progress or cancelled is not returned 373ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 398ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 519ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 416ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 642ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 599ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 537ms
     ✓ --file and --step go together 307ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2541ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 520ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 447ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 456ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 557ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 531ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 562ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 566ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 549ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 637ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 74456ms
   ✓ pushToDev (37)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1498ms
     ✓ runs code.ts through its declared gate in the built checkout 1525ms
     ✓ runs code.ts through its declared gate in the built checkout 2047ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1619ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1963ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1662ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1531ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1613ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 906ms
     ✓ runs the full gate for replayed debug code 998ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1594ms
     ✓ installs local dependencies against the built target tree 1695ms
     ✓ runs the configured frozen install even without root dependencies 1183ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1182ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1357ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1644ms
     ✓ never pushes local dev commits missing from origin/dev 1404ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2306ms
     ✓ dev moved before every push: exhausted, nothing landed 3864ms
     ✓ any other refusal is returned, not retried 1397ms
     ✓ pushToDev replays a commit range onto origin/dev 2418ms
     ✓ a replay retries on the new dev when dev moved 4075ms
     ✓ pushToDev log line names what it lands 2091ms
     ✓ runs no git hooks in the throwaway checkout, and says so 2112ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 2113ms
     ✓ a push that fails without a server answer is returned once, never retried 1717ms
     ✓ a failed fetch is returned before anything is built 427ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2471ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1253ms
     ✓ lands from a clone whose fetch refspec omits dev 2314ms
     ✓ build throwing stops the landing and removes the throwaway checkout 597ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 2642ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 4132ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 2760ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 2900ms
     ✓ still blocks the push when a landing gate exits 0 after modifying a tracked file 1495ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 5590ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (386 tests) 70642ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ claude (42)
       ✓ a .golangci.toml gate config gets the weaken-the-gate advisory 350ms
   ✓ gateguard behaviour parity — dedup (10)
     ✓ antigravity: second touch of the same file in the same session is silent 332ms
   ✓ gateguard behaviour parity — modes (15)
     ✓ antigravity: deny mode allows the retry (dedup lets the second call through) 396ms
   ✓ gateguard behaviour parity — corrupt state (4)
     ✓ claude: unparseable session state still advises, and deny does not loop 314ms
     ✓ cursor: unparseable session state still advises, and deny does not loop 417ms
     ✓ codex: unparseable session state still advises, and deny does not loop 415ms
   ✓ gateguard behaviour parity — state folders (21)
     ✓ claude: another user's shared folder does not cost the session its dedup 353ms
   ✓ gateguard structural parity (21)
     ✓ codex advises on the *** Move to: target of a renaming patch 377ms
   ✓ codex gateguard — complete-block batching (2)
     ✓ acknowledges only complete selected blocks on verified routes 309ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 1560ms
   ✓ opencode gateguard — edit coverage and boundary (1)
     ✓ preserves OpenCode edit coverage and after-execute boundary 352ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 7293ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 711ms
     ✓ bounds rendered cold-start time and complete response size 3594ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 1383ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 1239ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 1801ms
   ✓ edit tiers › a ledger hand edit is a hard deny 1143ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 2268ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 2136ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 2125ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 1222ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 1250ms
   ✓ scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host 410ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 1809ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 1795ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 1685ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 1800ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 339260ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 704ms
     ✓ install --claude does not write Serena or graphify examples 1347ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 831ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 730ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 657ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 706ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 3022ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2742ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2333ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4258ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 5278ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 6172ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1051ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 5424ms
     ✓ an adopted copy of every template survives upgrade and check 4069ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4637ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 8477ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 2149ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 8245ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4380ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 3308ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3187ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 3895ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2651ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 3030ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 4358ms
     ✓ branded script migration is idempotent and dry-run writes nothing 4860ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2882ms
     ✓ a dry-run hook and CI token migration writes nothing 1611ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 4354ms
     ✓ a second check-name migration writes nothing 3609ms
     ✓ a dry-run check-name migration writes and moves nothing 1852ms
     ✓ a second Vale migration and a dry run write nothing 3994ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 3706ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3631ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 3910ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2971ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2788ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2527ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2474ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2474ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2501ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2665ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3707ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 4284ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 4502ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2150ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 494ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 444ms
     ✓ passes -w when the consumer is a pnpm workspace root 462ms
     ✓ starts the package runner for the install and the re-exec 707ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 466ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3689ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 4723ms
     ✓ migrates legacy ownership without changing project text or core ownership 6590ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3935ms
     ✓ previews project document migration without mutating the checkout 2112ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 3845ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2593ms
     ✓ upgrade names the missing root lint-staged config with the copy command 3234ms
     ✓ install names the missing root lint-staged config under its own log prefix 2609ms
     ✓ check names the missing root lint-staged config under its own log prefix 2738ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2421ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2597ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2582ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2660ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2848ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 5077ms
     ✓ upgrade names each retired entry it removed 2832ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 5134ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 13557ms
     ✓ upgrade over a contained settings file changes only the retired line 7238ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 2270ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 3234ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 3009ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 11127ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 2475ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 6587ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 7855ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 3358ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 7090ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 6508ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 7310ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 12034ms
     ✓ area migration runs with no tracker and with adoption declined 10645ms
     ✓ customised local guides forms and project rules survive upgrade 5648ms
     ✓ resolved migration repeats with identical repository bytes 9363ms
stdout | .bkit/core/engine/commands/install/uninstall.integration.test.ts > surgical uninstall — heavy-customised consumer fixture > AGENTS.md: bkit block stripped, consumer rules preserved byte-identical
[bkit-uninstall-surgical-test] strip-block: AGENTS.md
[bkit-uninstall-surgical-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-surgical-test] delete: .bkit/version
[bkit-uninstall-surgical-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.integration.test.ts > surgical uninstall — heavy-customised consumer fixture > .husky/pre-commit: heavily customised legacy fixture preserved byte-identically
[bkit-uninstall-surgical-test] strip-block: AGENTS.md
[bkit-uninstall-surgical-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-surgical-test] delete: .bkit/version
[bkit-uninstall-surgical-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] strip-json-scope: .claude/settings.json
[bkit-uninstall-surgical-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-surgical-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.integration.test.ts > surgical uninstall — heavy-customised consumer fixture > package.json: a full uninstall leaves every script and devDep, bkit defaults included (#489)
[bkit-uninstall-surgical-test] strip-block: AGENTS.md
[bkit-uninstall-surgical-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-surgical-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-surgical-test] delete: .bkit/version
> [bkit] TRUNCATED HERE — 304 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 464ms
     ✓ continues after friction and diagnostic writes fail without recursion 326ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 614ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 3126ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ classifies attention and terminal reports from structured purpose 356ms
     ✓ rolls over after intervening comments external edits and deletion 471ms
     ✓ uses exact new comment after a failed eligibility read 328ms
   ✓ bounded nonfatal publication (10)
     ✓ falls back to a new comment after failed or uncertain append 309ms
     ✓ preserves a human correction after lost append recognition and a later report 466ms
     ✓ contains exhausted append and create failures without fabricated success 351ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 422ms
     ✓ keeps positive acknowledgment after receipt cache or postflight failure 304ms
     ✓ reserves new comment opportunity within total delivery budget 958ms
     ✓ contains preparation state lock and reconciliation exceptions 326ms
     ✓ attempts independent attention after routine uncertainty 444ms
     ✓ seals an acknowledged segment after a postflight intervening comment 408ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 373ms
     ✓ invalidates missing corrupt and unsupported progress cache 964ms
     ✓ contains cache read and write failures as standalone degradation 327ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 433ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ a different marker hash posts 344ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 359ms
stdout | .bkit/core/engine/install/template-copies.integration.test.ts > install copies the template set into .bkit/templates/ > copies exactly the set, raw, keeping each file's mode, with no hash record
[bkit-test] Running core payload pass
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 165 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 182 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 184 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 165 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 165 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 939 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 724ms
     ✓ passes every rule on a clean head 330ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 409ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > deletes .bkit/version on a full/core uninstall (bkit install-state, zero-footprint)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 187 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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


stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 3758ms
   ✓ runUninstall — idempotency (2)
     ✓ strip-block is idempotent: running on already-stripped file no-ops 398ms
   ✓ runUninstall — bkit's own repository (3)
     ✓ leaves .bkit/templates/ and the payload links in a linked worktree of the package root 421ms
     ✓ still deletes .bkit/templates/ and the payload links in an ordinary consumer folder 341ms
     ✓ install and uninstall agree on a linked worktree: neither changes .bkit/templates/ 483ms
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

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 682ms
   ✓ starter section citations (1)
     ✓ every shipped docs/{topic}.md § citation resolves to a starter heading 372ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 4303ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ preserves a new-only map and creates the canonical starter when neither exists 343ms
     ✓ area migration dry run and completed rerun write nothing 331ms
     ✓ retains recoverable originals after a partial write failure 521ms
     ✓ keeps non-semver tag citations when run from a linked worktree 451ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 727ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 719ms
   ✓ detectProjectDocs (32)
     ✓ reports the canonical area map when missing or unpopulated 334ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 3514ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 822ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 176ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 340ms
(node:30604) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:30604) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (86 tests) 255ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 182ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (334 tests) 440577ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 381ms
     ✓ rejects missing explicit and ambiguous existing branch selections 468ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 944ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 828ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 514ms
     ✓ a refused --continue carries git's own reason 640ms
     ✓ --file records nothing for a refused rebase 447ms
     ✓ refuses a code conflict and aborts the rebase on the spot 523ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 676ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 501ms
     ✓ produces byte-identical output to merge=union 1891ms
     ✓ restores a trailing newline so the next append starts on its own line 963ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 730ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1030ms
     ✓ refuses a union that leaves a line which is not JSON 510ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 737ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 941ms
     ✓ refuses a lockfile whose regenerate command fails 856ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1214ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 968ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 910ms
     ✓ refuses and aborts when both sides changed the hand-written region 540ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 671ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 785ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1191ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1254ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1298ms
     ✓ refuses and aborts when a side deleted the install record 877ms
     ✓ refuses a conflicted doc the repo's script does not list 679ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 919ms
     ✓ removes a stale sentinel when the rebase succeeds 1324ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1804ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1120ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1288ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1897ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1147ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1153ms
     ✓ refuses another feature's plan log and names the rule in the reason 615ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 562ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 787ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 730ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 449ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 664ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 575ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 1004ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 512ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 820ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 786ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1063ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1099ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 417ms
       ✓ skips (12) with no anchor 1151ms
       ✓ skips (12) when the base is unreachable in this clone 2504ms
       ✓ skips (12) when nothing landed since the base 1749ms
       ✓ runs (0) with the landed path count once dev moved 1343ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 760ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1075ms
         ✓ compares with origin/dev when local dev is behind it 1448ms
         ✓ names the ref it skipped on when local dev and origin/dev match 884ms
         ✓ errors (2) when --against is given as well 600ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1930ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 1167ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1077ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1365ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 2638ms
     ✓ runs exactly one git push 1473ms
     ✓ --set-upstream records the upstream 967ms
     ✓ refuses with no branch checked out 775ms
     ✓ --mode=dev refuses a feature checkout 803ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1531ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2055ms
     ✓ --require-ci pushes as-is when dev has not moved 740ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1276ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1704ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 478ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 678ms
     ✓ --mode=abort pushes when the branch has no open PR 554ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 439ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 414ms
     ✓ --open-pr carries the MCP answer and skips gh 576ms
     ✓ --mode=abort on dev pushes plainly without probing 547ms
     ✓ rejects an unknown mode 391ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2197ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 949ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1061ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2319ms
     ✓ skip-ci HEAD on the replay is refused 709ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2001ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2574ms
     ✓ a level local dev is a plain push, recording nothing extra 878ms
     ✓ a record with no commits pushes nothing 606ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 442ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 840ms
     ✓ a rewritten branch is refused, never forced 695ms
     ✓ refuses dev and main with exit 21 and pushes nothing 523ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1363ms
     ✓ refuses a detached HEAD (exit 5) 500ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1282ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 910ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 861ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1094ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 427ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1181ms
     ✓ an up-to-date branch is a no-op 771ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1154ms
     ✓ a fetch that fails exits 10 763ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 703ms
     ✓ scan-diff still reports a new skip when its test … 623ms
     ✓ scan-diff reports a skip moved onto a different t… 503ms
     ✓ scan-diff does not cancel a skip moved between am… 510ms
     ✓ scan-diff does not spend an unchanged duplicate t… 594ms
     ✓ scan-diff recognizes a renamed test file 637ms
     ✓ scan-diff recognizes a suite moved into a differe… 612ms
     ✓ scan-diff does not let unrelated additions hide a… 783ms
     ✓ scan-diff attributes deletion to its old test ins… 761ms
     ✓ scan-diff consumes each moved assertion once and … 896ms
     ✓ scan-diff does not match identical assertions fro… 816ms
     ✓ scan-diff does not match the same leaf test name … 884ms
     ✓ scan-diff does not match a same-named test with d… 798ms
     ✓ scan-diff does not match a same-named test with c… 936ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 800ms
     ✓ --paths with no match exits 1 634ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 511ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 987ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1091ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 836ms
     ✓ --marker reads a diff over 1 MiB 786ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 966ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 916ms
     ✓ scan-diff finds an added skip 899ms
     ✓ scan-diff ignores a skip predating the base 826ms
     ✓ scan-diff reports a disabled test with its line 996ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 828ms
     ✓ scan-diff ignores a removed comment in a test file 817ms
     ✓ scan-diff ignores an assertion moved within the file 724ms
     ✓ scan-diff still reports a removed assertion 751ms
     ✓ scan-diff reports an assertion re-added only outside the test file 744ms
     ✓ scan-diff finds an added pytest mark skip 870ms
     ✓ scan-diff finds an added unittest skip 719ms
     ✓ scan-diff finds an added bare skip call 749ms
     ✓ scan-diff ignores a quoted skip in a documentation file 759ms
     ✓ scan-diff ignores a marker literal in a non-test source file 748ms
     ✓ scan-diff ignores an assertion whose expectation changed 664ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 754ms
     ✓ scan-diff reports a deleted test file 741ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 623ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1504ms
     ✓ a title that already carries the marker is left alone 1232ms
     ✓ with no open PR: pushes the marker commit and edits no title 1238ms
     ✓ a re-run is deduped: no second marker commit 1724ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 2047ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 694ms
     ✓ --title-set skips gh entirely 1349ms
     ✓ refuses dev and main (exit 21) 553ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 2769ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 4071ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1919ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4069ms
     ✓ continues only the explicitly recorded target through the public merge command 3328ms
     ✓ fetches the unseen feature head before classifying the base 2185ms
     ✓ fast forwards the feature before either base path is chosen 5315ms
     ✓ merges divergent feature tips without rebasing either side 2574ms
     ✓ continues the feature merge before starting a dev merge 3940ms
     ✓ publishes local code with a CI running head before bookkeeping 4553ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6397ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4479ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3019ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 2026ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3400ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1970ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2713ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3323ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2367ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2284ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 2213ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 2127ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1124ms
     ✓ Path B once dev moved; --head checks a given commit 1841ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1774ms
     ✓ --merge-docs merges dev when docs/ is behind 2003ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1888ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2658ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2642ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2261ms
     ✓ --merge-docs skips an empty bkit:generate script 2054ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1822ms
     ✓ --merge-docs never merges on dev itself 1485ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1797ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1688ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1462ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1606ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 899ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2110ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2288ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 4275ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2691ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2975ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3565ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2395ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2328ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1782ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 765ms
     ✓ exits 10 when the fetch fails 704ms
     ✓ refuses --merge-docs with --head, and an unknown --head 804ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2101ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1760ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1804ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 2046ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2310ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2499ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 1137ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 1313ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 7112ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 2016ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1783ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2222ms
     ✓ a failed install stops ship (16) 2280ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1676ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1413ms
     ✓ exits 10 when the fetch fails 984ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 687ms
     ✓ preserves unlanded file type changes in the shared landed comparison 765ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1831ms
     ✓ names only the file whose branch version never reached dev 1995ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1800ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 2275ms
     ✓ a path under a directory named : that dev never touched is not reported landed 995ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 599ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 873ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 4731ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 4694ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 4902ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 4917ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 9903ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 7311ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1516ms
     ✓ local: names unpushed dev as the cause when the branch carries it 2471ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 2433ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 4574ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 4806ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2857ms
     ✓ uses tree entry equivalence for design and plan land cleanup 14390ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 3966ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2642ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2306ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2019ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1870ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3741ms
     ✓ land removes the worktree when only the copied .env is untracked 3106ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 3131ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3081ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4539ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3074ms
     ✓ landPr refuses a main-based PR without retrying 722ms
     ✓ landPr refuses when the PR base is unknown 711ms
     ✓ PR not open (closed): stops (17) at once, no retry 1107ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1129ms
     ✓ --attempt names the merge round in a fix commit 1065ms
     ✓ commits a rewritten and a deleted tracked file 1000ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 775ms
     ✓ reports undeclared and runs nothing with no scripts 593ms
     ✓ reports undeclared and runs nothing with an empty script 616ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 797ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 913ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 648ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 950ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 743ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 855ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 847ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1865ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 436ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 541ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 441613ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2752ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 108632ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1502ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1143ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1156ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1508ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1412ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2612ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1304ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 824ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 681ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 988ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 886ms
     ✓ design installs dependencies like build and debug 969ms
     ✓ plan installs dependencies like build and debug 1051ms
     ✓ design stops on a failed install (5) 1030ms
     ✓ plan stops on a failed install (5) 850ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 872ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1007ms
     ✓ fails without minting when origin cannot be reached 334ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 865ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1055ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2360ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 5114ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 5981ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 4351ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3625ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 3129ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 4319ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3522ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2874ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2802ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2289ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2166ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3157ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3263ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3076ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3627ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3631ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3280ms
     ✓ build: a leftover in a path with a space is set aside 3106ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2650ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2710ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3532ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3324ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 3500ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 5111ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 5140ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 3788ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 3617ms
     ✓ build: restoring a file over a fully saved directory succeeds 3936ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 3606ms
     ✓ build: saves an ignored submodule commit alone 4463ms
     ✓ build: saves an ignored submodule commit beside a source edit 4329ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 7745ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 6177ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 5570ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2178ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2509ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2926ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2501ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 4184ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 4540ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 4191ms
     ✓ build: honors a stable excludes file with different case in the config 4539ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 3384ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 5255ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 3543ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2969ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 3486ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 3417ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 5550ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 3552ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 4159ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 3394ms
     ✓ build: a submodule with a changed commit survives resume 5944ms
     ✓ build: a submodule with an inner edit survives resume 5796ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 4650ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3384ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 3182ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3998ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 4819ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 911ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 4671ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 4272ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 4008ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 4424ms
     ✓ commits leftovers when a copy entry points outside the checkout 4302ms
     ✓ never commits the entries setup copies in from the main checkout 3836ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2976ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1552ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1500ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1507ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1602ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1427ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1509ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1566ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1839ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2733ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 875ms
     ✓ leaves a clean worktree's history alone 2559ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2665ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3249ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2902ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2725ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3352ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2569ms
     ✓ does not mark a resumed worktree it did not create 1243ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1204ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 1041ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 466ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 384ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 427ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 580ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1189ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1955ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 910ms

 Test Files  23 passed (23)
      Tests  2619 passed (2619)
   Start at  13:51:02
   Duration  441.96s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797738055229-18446-22ccfcb76d1f-x3snb2/reports/vitest-25970.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797738055229-18446-22ccfcb76d1f-x3snb2/reports/node-25930.xml scripts/gate/bkit-gate-changed.test.mjs
✔ format skips a changed symlink instead of failing on it (1125.492458ms)
✔ format still fails a changed regular file prettier would rewrite (1181.811ms)
✔ passes the limit args to the node --test stage (1520.609333ms)
✔ a changed workflow or prompt file runs the text ceiling test (189792.602916ms)
✔ a deleted tracked prompt file runs the text ceiling test (108.937875ms)
✔ a missing ceiling test file fails the named stage when a text path changed (86.333208ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (111.099333ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (91.303208ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (39.2365ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1701.388417ms)
✔ prose stage passes on a clean changed covered .md file (1664.072125ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1396.242958ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1360.011834ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (5418.660416ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2448.190875ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2662.719417ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (12.819167ms)
ℹ tests 17
ℹ suites 0
ℹ pass 17
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 210945.722208

[bkit:gate:changed] format: prettier --check --ignore-unknown docs/testing.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 1 file.
passed: true
skipped: null
files: 1

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1591 of 4100 lines (135 KB of 324 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
