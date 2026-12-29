
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/checks/tips/catalogue.ts dist/checks/tips/catalogue.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/checks/tips/catalogue.ts dist/checks/tips/catalogue.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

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

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 184322ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 520ms
     ✓ install --claude does not write Serena or graphify examples 1052ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 669ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 529ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 481ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 483ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1828ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2089ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2071ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3354ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3134ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3342ms
     ✓ malformed .mcp.json fails install instead of being overwritten 534ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2583ms
     ✓ an adopted copy of every template survives upgrade and check 2805ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 3117ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 3465ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1338ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 4185ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 3410ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2210ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 2271ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 3813ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 3054ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 2818ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 4393ms
     ✓ branded script migration is idempotent and dry-run writes nothing 3822ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2765ms
     ✓ a dry-run hook and CI token migration writes nothing 1307ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 3682ms
     ✓ a second check-name migration writes nothing 3361ms
     ✓ a dry-run check-name migration writes and moves nothing 1207ms
     ✓ a second Vale migration and a dry run write nothing 2274ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1770ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1889ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2310ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1541ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1572ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1702ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1715ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1548ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1445ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1349ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1784ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2328ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2551ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1288ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 346ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 328ms
     ✓ starts the package runner for the install and the re-exec 591ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 2284ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2864ms
     ✓ migrates legacy ownership without changing project text or core ownership 5217ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3796ms
     ✓ previews project document migration without mutating the checkout 2170ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 3112ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1826ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1947ms
     ✓ install names the missing root lint-staged config under its own log prefix 1785ms
     ✓ check names the missing root lint-staged config under its own log prefix 1595ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1150ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1787ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1696ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1565ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1370ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2923ms
     ✓ upgrade names each retired entry it removed 1521ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1514ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2843ms
     ✓ upgrade over a contained settings file changes only the retired line 1456ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1132ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 2063ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 1760ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 2690ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 708ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3129ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 4409ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1739ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1671ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1563ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1454ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 5984ms
     ✓ area migration runs with no tracker and with adoption declined 3134ms
     ✓ customised local guides forms and project rules survive upgrade 1645ms
     ✓ resolved migration repeats with identical repository bytes 2178ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 190005ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 24193ms
     ✓ a foreign commit made mid-run never reaches the remote 25529ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 25386ms
     ✓ push from a level local dev is a plain push 904ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 20651ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 25580ms
     ✓ two records on dev: each push selects its own FID's commits 23681ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 878ms
     ✓ close commit tree excludes foreign files 22163ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 21037ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (295 tests) 228470ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 859ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 482ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 426ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 390ms
       ✓ workflows start writes a session row with platform unknown when no host is found 402ms
       ✓ a run resumed in another host gets a second session row naming that host 648ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 349ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 418ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1374ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 354ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 541ms
     ✓ aborts a rebase only when one is in progress 523ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 450ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 368ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 419ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 486ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 374ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 501ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 414ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 916ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 812ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 894ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 435ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 402ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 378ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 393ms
     ✓ skips an error file in the log folder that is a directory 370ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 377ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 402ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 396ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 468ms
     ✓ a debug run in SOAK mode always needs a handover 322ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 623ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 675ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4136ms
   ✓ bkit workflows close (37)
     ✓ context peaks (9)
       ✓ records each agent type's peak from the closing Claude Code session 546ms
       ✓ counts subagents of an earlier chat the run's session rows name 560ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 885ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 406ms
       ✓ records no context block, and still closes, outside a Claude Code session 402ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 405ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 408ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 400ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 392ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 764ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 583ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 598ms
     ✓ records ending held and publish false on the workflow-done row 582ms
     ✓ defaults the close row to ending done 552ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 577ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 457ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 663ms
     ✓ always writes the telemetry, whatever the runtime 558ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 371ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 408ms
     ✓ an unwritable stats path is logged and never fails the close 350ms
     ✓ appends the completeness row before the workflow-done row 387ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 360ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 381ms
     ✓ writes one completeness row per close 667ms
     ✓ leaves out the previous run's rows that share a second with this run's start 362ms
     ✓ still closes when the completeness check throws 402ms
     ✓ still closes when the completeness row write throws 452ms
     ✓ ship: run.pr, size of the squash commit, and coverage 534ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 806ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 460ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 455ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1038ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 468ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1272ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 702ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 573ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 576ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 525ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 524ms
     ✓ --record-step writes the close step's row before workflow-done 358ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 412ms
     ✓ --number without --outbox is a usage error 383ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 527ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 600ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 613ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 586ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 398ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1069ms
     ✓ --flush with nothing to record commits and pushes nothing 531ms
     ✓ --flush carries the named worktree's logs into the dev commit 1067ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1888ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1892ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1546ms
     ✓ closePr titles the PR by the record it carries 1800ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13616ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2104ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2432ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1642ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1642ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1518ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1459ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1345ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2122ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12721ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2687ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2309ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3430ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2338ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2077ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2081ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1708ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1900ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1687ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1590ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1388ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2582ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2255ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2412ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1444ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1455ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2362ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1437ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1406ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 378ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 303ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 449ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 373ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 381ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1211ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1482ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1082ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1245ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1028ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1092ms
     ✓ --push on dev never carries a row whose references name another feature 1624ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1644ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2246ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1005ms
     ✓ --push commits in the named worktree, not the checkout it runs from 530ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2856ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1351ms
     ✓ preserves unlanded file deletions and ledger additions on close 2529ms
     ✓ preserves dirty work and uncertain branch evidence during close 3084ms
     ✓ preserves a local feature ref changed after its cleanup proof 2578ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1405ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 961ms
     ✓ a close that landed releases the lock 1445ms
     ✓ removes the worktree before it releases the lock 1325ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1837ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12494ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3040ms
       ✓ closePr refuses when the PR base is unknown 1426ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1105ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 445ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 882ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 789ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 310ms
     ✓ a second run's record does not let this FID's close commit 342ms
     ✓ record is present after workflows close and before the push 688ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1457ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1326ms
       ✓ a run closed by workflow-failed keeps no parked copy 1264ms
       ✓ a run closed by workflow-done keeps no parked copy 1312ms
       ✓ a FAILED run gets no row 1286ms
       ✓ a DONE run gets no row 1182ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1217ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 346ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 487ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 673ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 519ms
     ✓ puts each --line after the summary, in flag order 452ms
     ✓ --summary prints the file and keeps a copy in --outbox 415ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 442ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 328ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 795ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 398ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 685ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 866ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 311ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 349ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 259004ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1568ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 107037ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 862ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1028ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 821ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1284ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1233ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1947ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1043ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 752ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 586ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 768ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 725ms
     ✓ design installs dependencies like build and debug 718ms
     ✓ plan installs dependencies like build and debug 800ms
     ✓ design stops on a failed install (5) 668ms
     ✓ plan stops on a failed install (5) 651ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 624ms
     ✓ tracks origin/feat/{fid} when only the remote has it 809ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 576ms
     ✓ reports a package manager that could not run (127) apart from a failed install 624ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1349ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2702ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 2349ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1621ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1826ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1587ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1889ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1592ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 972ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1215ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1095ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1300ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1583ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1540ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1458ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1567ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1672ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1447ms
     ✓ build: a leftover in a path with a space is set aside 1519ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1282ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1336ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2476ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1817ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1462ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1542ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1656ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1236ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1225ms
     ✓ build: restoring a file over a fully saved directory succeeds 1203ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1118ms
     ✓ build: saves an ignored submodule commit alone 2284ms
     ✓ build: saves an ignored submodule commit beside a source edit 1803ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2222ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1658ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1805ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 953ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 959ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1076ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1046ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1500ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1380ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1566ms
     ✓ build: honors a stable excludes file with different case in the config 1423ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 991ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1202ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1188ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1153ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1173ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1188ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2119ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1077ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1398ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1354ms
     ✓ build: a submodule with a changed commit survives resume 2529ms
     ✓ build: a submodule with an inner edit survives resume 2150ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1786ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1730ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1569ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1680ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2016ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 427ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1809ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1423ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1332ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1705ms
     ✓ commits leftovers when a copy entry points outside the checkout 1377ms
     ✓ never commits the entries setup copies in from the main checkout 1407ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1408ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 787ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 878ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 810ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 816ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 910ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 950ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1116ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1474ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1457ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 552ms
     ✓ leaves a clean worktree's history alone 1298ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1556ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1861ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1824ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1833ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2103ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1977ms
     ✓ does not mark a resumed worktree it did not create 1023ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1058ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 806ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 373ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 305ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 354ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 572ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1028ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1495ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 766ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 75563ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 371ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 779ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 927ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 1118ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 606ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 586ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 547ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 674ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 733ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 770ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 726ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 304ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 668ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 597ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 639ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 578ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ explicit `bkit help` prints the same usage and exits 0 341ms
     ✓ `bkit check --claude` (stray module flag) errors 344ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 392ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 800ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 958ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 412ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 943ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 1555ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 2561ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 2399ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 2299ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 2441ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 1908ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 2403ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 1549ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 2320ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 2269ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 766ms
     ✓ a --codex install tells the reader how to act on the private-key status 792ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 877ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 2675ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 3095ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 2615ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 2710ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 1602ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 1716ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 2646ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 2459ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 1905ms
     ✓ preserves the contents of a legacy managed document when reinstalling 2203ms
     ✓ registers an adopted starter without duplicating project rows 3356ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 3142ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 1426ms
     ✓ built package upgrade preserves customised maps and form copies 1685ms
     ✓ built package reinstall preserves host tracker and guide choices 2007ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 109788ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 898ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1967ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1943ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2522ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 3141ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1421ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 836ms
     ✓ uses tested on a local formal row with no source discriminator 2222ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 4111ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3847ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4679ms
     ✓ diagnostic comparison runs each unchanged failed file once 1428ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1112ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 554ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 896ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1225ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2545ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1242ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3965ms
     ✓ does not attribute a later report generation to the original suite 1761ms
     ✓ compares distinct classes in one file with one runner invocation 1744ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 4040ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1266ms
     ✓ keeps gate generations separate across resume and reused log retries 2897ms
     ✓ recognizes passing reports and custom logs by captured provenance 1463ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 3587ms
     ✓ rejects source edits and unsafe generated output claims 6624ms
     ✓ invalidates passing observations when source or capture changes during comparison 4559ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 3094ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 899ms
     ✓ a failing file absent at the base commit is the branch's 453ms
     ✓ an undeclared bkit:test:file reads unknown 373ms
     ✓ a failed base install reads unknown and removes the worktree 446ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 637ms
     ✓ copies the worktreeCopy entries into the base checkout 602ms
     ✓ a base file run that writes no report reads unknown 614ms
     ✓ a CI run that cannot settle the base falls back to the local run 3049ms
     ✓ a pull_request-event CI run at the base sha does not settle none 567ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 562ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 563ms
     ✓ the base test run does not inherit the hooks-off git config 561ms
     ✓ adopt follows the run's runtimeWorktrees 1092ms
     ✓ preserves pinned plain base numbers and nested-report case order 2463ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 2613ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 8162ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 4800ms
     ✓ refuses to overwrite a symlink target at --out 3420ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1963ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 3232ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 55098ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1008ms
   ✓ preserves the requested event for selected-workflow verification 443ms
   ✓ requires selected other-workflow success at the exact pushed head 1375ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 700ms
     ✓ a CI selection keeps the failed job names, capstone left out 381ms
     ✓ filters branch and PR discovery by configured workflow and exact head 399ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1159ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1146ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1066ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1044ms
     ✓ checks the named repository base and fails closed on missing evidence 413ms
     ✓ rejects MCP capstone jobs belonging to another run 438ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 435ms
     ✓ --fetch refreshes origin/<branch> before gating 636ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 473ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1124ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 479ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 611ms
     ✓ a failed re-trigger push names the cause in the log 375ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 870ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1344ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 547ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 383ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 481ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 486ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 749ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 787ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 365ms
     ✓ CLI: verdict JSON, body scan, exit codes 568ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1071ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 952ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 913ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 768ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 468ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 372ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 493ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 518ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1235ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 348ms
       ✓ without --repo no call gains a --repo flag 318ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1723ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 420ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 360ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 558ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 337ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 359ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1865ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 418ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 387ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 384ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 358ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 375ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 337ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 338ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 339ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (313 tests) 92777ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1907ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 783ms
     ✓ finishes a CI round only with its own failed job count 355ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 304ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 340ms
     ✓ reports a failed commit with exit 8 without writing the row 371ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 419ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 425ms
   ✓ bkit steps finish (33)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 362ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 307ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 305ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 338ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 412ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 361ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 403ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 619ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 380ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 406ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 351ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 559ms
     ✓ writeStepRow refuses when a recorded path changed 669ms
     ✓ writeStepRow appends its commit sha to the record 605ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 638ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 342ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 628ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 533ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 697ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 310ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 899ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 570ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 522ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 654ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 306ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 335ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 336ms
     ✓ the tests step's finish passes its own group's and taken-over tests 539ms
     ✓ refuses a later code step that changes a BLOCKED change again 335ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 351ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 590ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 309ms
     ✓ the same contradicted finish run again adds no second task or row 338ms
     ✓ a mixed refusal names both tests and words the problem for each kind 303ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 307ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 496ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 374ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 534ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 460ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 401ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 490ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 689ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 409ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 591ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 357ms
     ✓ does not count an artifact the run found committed when it started 377ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 408ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 678ms
   ✓ bkit steps finish (28)
     ✓ counts a verify gap line ending Fixable with a trailing period 315ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1299ms
     ✓ the gaps-remediate and holistic steps build the output too 1925ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 503ms
     ✓ an empty bkit:generate script counts as undeclared 492ms
     ✓ a step that is not a code step never runs bkit:generate 542ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1074ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1116ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1018ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 640ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 993ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1188ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 723ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1145ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 892ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 849ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1435ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2080ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 781ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1190ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 696ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 850ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 658ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 713ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 730ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1171ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 667ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1309ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 526ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 313ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 513ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 370ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1267ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 812ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1249ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 778ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 595ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 877ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 479ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 417ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 330ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (226 tests) 36906ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 391ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun false when an item stands beside the loop question 449ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 364ms
     ✓ recommends Decide when the last round changed no source 387ms
     ✓ recommends Try again when the last round made progress 479ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 364ms
     ✓ Try again is offered for every base verdict 571ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 659ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 481ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 4027ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1839ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1808ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1167ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1424ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 862ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 494ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1687ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 492ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (7)
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 388ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (134 tests) 82647ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1100ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 356ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1300ms
     ✓ says so when the adopted worktree has no hooks directory 645ms
     ✓ does not report a ~ hooks directory that exists 481ms
     ✓ names no package install for a missing hooks directory outside the checkout 488ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 515ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 611ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 612ms
     ✓ debug in place on dev from a linked worktree records its own checkout 652ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 580ms
     ✓ a new run of the same FID rewrites startSha 934ms
     ✓ a resume of the same FID reuses the record 1029ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1401ms
       ✓ drops a commit id that is not on the branch 1345ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1411ms
       ✓ writes an empty commit list when the run has no run-commits row 1481ms
       ✓ ignores a row from before the open run started 1767ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2338ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1945ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1822ms
       ✓ ignores the row on origin/dev when the run there is closed 2090ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1712ms
         ✓ wins over the row on origin/dev, which is then not needed 2056ms
         ✓ wins over the row in the checkout's own log while the run is open 1589ms
         ✓ still drops a commit id that is not on the branch 1626ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1648ms
         ✓ is ignored when it was parked for another workflow 1688ms
         ✓ is removed once the record is rebuilt 1767ms
         ✓ is removed when the live record already stands for the open run 1493ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 736ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 801ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 898ms
     ✓ a stale record without a lock is replaced 1359ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 755ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2417ms
     ✓ names inherited commits and ship recovery in the refusal 743ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 723ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 699ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 411ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 369ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 381ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 363ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 363ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 871ms
       ✓ preserves staged-only mode during landed cleanup 842ms
       ✓ preserves staged-only type during landed cleanup 860ms
       ✓ preserves staged-only deletion during landed cleanup 882ms
       ✓ removes landed staged content when both index and working contents are on dev 876ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 822ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1303ms
         ✓ still refuses appended friction rows as uncommitted 638ms
         ✓ still refuses friction rows alone as uncommitted 528ms
         ✓ still refuses another dirty path as uncommitted 705ms
         ✓ still refuses an edited committed row as uncommitted 704ms
         ✓ still refuses a removed committed row as uncommitted 750ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 710ms
       ✓ deletes the proved local and remote branch at their landed tips 811ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1057ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1123ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1116ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 685ms
       ✓ still refuses as not-landed when a branch file differs from local dev 771ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 348ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 342ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 616ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1301ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 433ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 629ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 733ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1263ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 811ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 584ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 932ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 22625ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 693ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 2138ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 2329ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 506ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 3057ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 482ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 3414ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 2112ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 1916ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 1115ms
     ✓ a resumed build run moves nothing 1798ms
     ✓ a third run moves run 2's files into build-run-2 970ms
     ✓ a name clash in build-run-n fails the start and moves nothing 814ms
     ✓ context brief --next returns group 1 after the move 1233ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 29422ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 558ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 321ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 367ms
     ✓ commits a deleted literal file and a filename beginning with two dots 399ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 363ms
     ✓ --path records its commit on the run's record, like every other commit mode 437ms
     ✓ a recorded ledger commits only the rows the run appended 430ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 501ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 495ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 332ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 363ms
     ✓ under --mode=commit counts the squashed paths as something to commit 365ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 309ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3805ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 437ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 307ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 319ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 324ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 461ms
     ✓ real ledger append refuses supplied attribution without changing bytes 410ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 773ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 20691ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 523ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 624ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 366ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 309ms
     ✓ completes missing subagent attribution before a real append 305ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 448ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2345ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 463ms
     ✓ resolves a pending ledger intent after its invocation is stale 628ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 527ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 378ms
     ✓ prepares afresh when nothing landed and a foreign row followed 392ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 396ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 7838ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1063ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1535ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 364ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1215ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 11960ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 427ms
     ✓ keeps each context's own section banner and drops every other context's 1026ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 356ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 358ms
     ✓ --base narrows the range to the commits after a group's start sha 328ms
     ✓ diff from a group start covers only the group's commits 377ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 393ms
     ✓ --reset-log empties the step's clamp log before the record lands 590ms
     ✓ whole: nothing omitted and no copy kept 330ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 589ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 596ms
     ✓ context diff without --base leaves out an unpushed local dev commit 383ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 11950ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 753ms
     ✓ requires a provider only for installed OpenCode agents: true 656ms
     ✓ exits 0 on a minimal consumer (no crash) 639ms
     ✓ prints [bkit-doctor] log prefix 779ms
     ✓ prints Payload roots line (WS5-T1) 726ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 644ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 634ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 759ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 462ms
     ✓ writes zero files (purely read-only — write-set assertion) 484ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 515ms
     ✓ reports opencode as absent when .opencode/ does not exist 463ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 678ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 681ms
     ✓ keeps singular provider: format when only one provider installed 596ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 834ms
     ✓ marks the active provider with (active) label in doctor output 816ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 7371ms
   ✓ bkit review unit (27)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 418ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 542ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 932ms
     ✓ review check enforces active worktree containment and rejects drive-letter evidence-file paths 315ms
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 354ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 619ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 7800ms
   ✓ workflow progress command wiring (12)
     ✓ progress reads fresh plan groups 306ms
     ✓ progress resumes from saved run 479ms
     ✓ progress loop attempts and grants 1116ms
     ✓ workflow progress command wiring progress specialized completion producers 3758ms
     ✓ workflow progress command wiring progress gate only completions 462ms
     ✓ progress excludes noncompletions 973ms
 ✓ .bkit/core/engine/commands/lib.test.ts (85 tests) 6423ms
   ✓ repo facts on a real repository (6)
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 384ms
     ✓ a host-made linked worktree holds the run 454ms
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 402ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1336ms
     ✓ runGit names ENOBUFS when output passes the limit 742ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 696ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1031ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 5984ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 423ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 757ms
     ✓ challenge gate without --base sizes only the branch's own lines 344ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (114 tests) 3168ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 334ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 5507ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1134ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 857ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2911ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (57 tests) 1505ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (418 tests) 1108ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (101 tests) 1124ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1473ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 1445ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 508ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 468ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (131 tests) 558ms
   ✓ buildSummary (38)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 314ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 372ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 271ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-T4Lu4g/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 85ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 190ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 50ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 190ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (20 tests) 40ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 57ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 41ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 19ms

 Test Files  42 passed (42)
   Affected  42 of 278 test files (related to 2 files)
      Tests  3615 passed (3615)
   Start at  20:59:20
   Duration  368.83s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797937159367-65567-57ac16fbb28f-uAaZhM/reports/vitest-65826.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/checks/tips/catalogue.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/checks/tips/catalogue.ts dist/checks/tips/catalogue.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
