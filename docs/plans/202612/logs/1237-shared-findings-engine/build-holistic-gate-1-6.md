
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/counters.js dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/commands/workflow/summary-findings.js dist/commands/workflow/summary.js dist/commands/workflow/workflows.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/counters.js dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/commands/workflow/summary-findings.js dist/commands/workflow/summary.js dist/commands/workflow/workflows.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 215051ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 455ms
     ✓ install --claude does not write Serena or graphify examples 649ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 460ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 487ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 437ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 419ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1370ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1569ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1566ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 2662ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2620ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2752ms
     ✓ malformed .mcp.json fails install instead of being overwritten 527ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2408ms
     ✓ an adopted copy of every template survives upgrade and check 2973ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 2817ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 2844ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1053ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 3918ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 2459ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1683ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 2343ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 3662ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2686ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 2463ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 4161ms
     ✓ branded script migration is idempotent and dry-run writes nothing 3830ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2464ms
     ✓ a dry-run hook and CI token migration writes nothing 1220ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 3113ms
     ✓ a second check-name migration writes nothing 3234ms
     ✓ a dry-run check-name migration writes and moves nothing 1417ms
     ✓ a second Vale migration and a dry run write nothing 3502ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2750ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2283ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2610ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1875ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1335ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1257ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1265ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1278ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1282ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1265ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2093ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 3380ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 3499ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1984ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 473ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 507ms
     ✓ passes -w when the consumer is a pnpm workspace root 518ms
     ✓ starts the package runner for the install and the re-exec 743ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 479ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3515ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 3895ms
     ✓ migrates legacy ownership without changing project text or core ownership 4906ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3144ms
     ✓ previews project document migration without mutating the checkout 1883ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 3261ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2185ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2380ms
     ✓ install names the missing root lint-staged config under its own log prefix 2316ms
     ✓ check names the missing root lint-staged config under its own log prefix 2052ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1950ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2402ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2487ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2418ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2372ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 4677ms
     ✓ upgrade names each retired entry it removed 2378ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2320ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 4421ms
     ✓ upgrade over a contained settings file changes only the retired line 2453ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1947ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3466ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 6380ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 3472ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 6231ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 4811ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 4933ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 9078ms
     ✓ area migration runs with no tracker and with adoption declined 8557ms
     ✓ customised local guides forms and project rules survive upgrade 3904ms
     ✓ resolved migration repeats with identical repository bytes 3712ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 262462ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 718ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 302ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 393ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 374ms
       ✓ workflows start writes a session row with platform unknown when no host is found 362ms
       ✓ a run resumed in another host gets a second session row naming that host 596ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 303ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 794ms
     ✓ aborts a rebase only when one is in progress 356ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 304ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 655ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 577ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 594ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 301ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 398ms
       ✓ counts subagents of an earlier chat the run's session rows name 403ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 400ms
       ✓ records no context block, and still closes, outside a Claude Code session 388ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 385ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 402ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 618ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 417ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 418ms
     ✓ records ending held and publish false on the workflow-done row 406ms
     ✓ defaults the close row to ending done 421ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 422ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 421ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 404ms
     ✓ always writes the telemetry, whatever the runtime 381ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 301ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 364ms
     ✓ an unwritable stats path is logged and never fails the close 357ms
     ✓ appends the completeness row before the workflow-done row 429ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 440ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 413ms
     ✓ writes one completeness row per close 655ms
     ✓ leaves out the previous run's rows that share a second with this run's start 375ms
     ✓ still closes when the completeness check throws 391ms
     ✓ still closes when the completeness row write throws 426ms
     ✓ ship: run.pr, size of the squash commit, and coverage 468ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 757ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 391ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 462ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 472ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 476ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 551ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 509ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 519ms
     ✓ --record-step writes the close step's row before workflow-done 390ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 406ms
     ✓ --number without --outbox is a usage error 362ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 478ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 452ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 504ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 489ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 367ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1188ms
     ✓ --flush with nothing to record commits and pushes nothing 646ms
     ✓ --flush carries the named worktree's logs into the dev commit 1241ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1357ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1880ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1671ms
     ✓ closePr titles the PR by the record it carries 1633ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13338ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2411ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2704ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1661ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1617ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1778ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1749ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1686ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2378ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12593ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2215ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2307ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3181ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2329ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2253ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2557ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2399ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2453ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2108ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2362ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1928ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3062ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3293ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3394ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2483ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2186ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3346ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2241ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2302ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 685ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 497ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 883ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 681ms
       ✓ --ref, no push → route stop, no message 414ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 538ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1876ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2298ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1728ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2168ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1907ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1802ms
     ✓ --push on dev never carries a row whose references name another feature 1780ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1733ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3252ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1719ms
     ✓ --push commits in the named worktree, not the checkout it runs from 952ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2187ms
     ✓ preserves unlanded file deletions and ledger additions on close 4438ms
     ✓ preserves dirty work and uncertain branch evidence during close 4957ms
     ✓ preserves a local feature ref changed after its cleanup proof 5499ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3319ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2786ms
     ✓ a close that landed releases the lock 3264ms
     ✓ removes the worktree before it releases the lock 3083ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3157ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14281ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4716ms
       ✓ closePr refuses when the PR base is unknown 2271ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1981ms
   ✓ bkit workflows promote (7)
     ✓ stamps the anchor from the runtime-resolved base commit 301ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 578ms
     ✓ promote copies the plan only 328ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 438ms
     ✓ names the branch, not the remote-tracking ref, in each URL 465ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1070ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 598ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 430ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 379ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1344ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 621ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1859ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 755ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 751ms
     ✓ a second run's record does not let this FID's close commit 747ms
     ✓ record is present after workflows close and before the push 1681ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2686ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2470ms
       ✓ a run closed by workflow-failed keeps no parked copy 1773ms
       ✓ a run closed by workflow-done keeps no parked copy 1775ms
       ✓ a FAILED run gets no row 2742ms
       ✓ a DONE run gets no row 2664ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2576ms
   ✓ bkit workflows input (10)
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 326ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 644ms
     ✓ --plan is appended when the file exists and skipped when it does not 401ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 612ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 350ms
     ✓ a grill file that was never appended is appended once, after a blank line 353ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1198ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1067ms
     ✓ puts each --line after the summary, in flag order 1333ms
     ✓ --summary prints the file and keeps a copy in --outbox 1082ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1071ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 325ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 560ms
     ✓ a resumed start with another session keeps the run's first link 765ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 541ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 263775ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 359ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 367ms
     ✓ a refused --continue carries git's own reason 357ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 473ms
     ✓ produces byte-identical output to merge=union 539ms
     ✓ restores a trailing newline so the next append starts on its own line 324ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 304ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 498ms
     ✓ refuses a union that leaves a line which is not JSON 309ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 408ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 608ms
     ✓ refuses a lockfile whose regenerate command fails 337ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 550ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 539ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 501ms
     ✓ refuses and aborts when both sides changed the hand-written region 323ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 357ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 428ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 562ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 320ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 399ms
     ✓ refuses and aborts when a side deleted the install record 307ms
     ✓ removes a stale sentinel when the rebase succeeds 359ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 474ms
     ✓ resolves a conflict in each of two replayed commits across rounds 438ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 390ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 572ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 443ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 494ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 303ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 454ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 408ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 415ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 314ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 436ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 358ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 373ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 455ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 544ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 509ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 366ms
         ✓ compares with origin/dev when local dev is behind it 557ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 555ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 342ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 456ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 766ms
     ✓ runs exactly one git push 609ms
     ✓ --set-upstream records the upstream 386ms
     ✓ refuses with no branch checked out 304ms
     ✓ --mode=dev refuses a feature checkout 307ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 773ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1132ms
     ✓ --require-ci pushes as-is when dev has not moved 442ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 892ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1319ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 400ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 526ms
     ✓ --mode=abort pushes when the branch has no open PR 447ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 348ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 328ms
     ✓ --open-pr carries the MCP answer and skips gh 426ms
     ✓ --mode=abort on dev pushes plainly without probing 441ms
     ✓ rejects an unknown mode 322ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1258ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 665ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 730ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1830ms
     ✓ skip-ci HEAD on the replay is refused 534ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1387ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1845ms
     ✓ a level local dev is a plain push, recording nothing extra 800ms
     ✓ a record with no commits pushes nothing 544ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 355ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 737ms
     ✓ a rewritten branch is refused, never forced 533ms
     ✓ refuses dev and main with exit 21 and pushes nothing 308ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 801ms
     ✓ refuses a detached HEAD (exit 5) 353ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 699ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 665ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 639ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 840ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 349ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 828ms
     ✓ an up-to-date branch is a no-op 453ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 701ms
     ✓ a fetch that fails exits 10 306ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 471ms
     ✓ scan-diff still reports a new skip when its test … 497ms
     ✓ scan-diff reports a skip moved onto a different t… 483ms
     ✓ scan-diff does not cancel a skip moved between am… 453ms
     ✓ scan-diff does not spend an unchanged duplicate t… 444ms
     ✓ scan-diff recognizes a renamed test file 406ms
     ✓ scan-diff recognizes a suite moved into a differe… 383ms
     ✓ scan-diff does not let unrelated additions hide a… 373ms
     ✓ scan-diff attributes deletion to its old test ins… 373ms
     ✓ scan-diff consumes each moved assertion once and … 370ms
     ✓ scan-diff does not match identical assertions fro… 405ms
     ✓ scan-diff does not match the same leaf test name … 414ms
     ✓ scan-diff does not match a same-named test with d… 376ms
     ✓ scan-diff does not match a same-named test with c… 395ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 383ms
     ✓ --paths with no match exits 1 350ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 518ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 507ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 360ms
     ✓ --marker reads a diff over 1 MiB 427ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 513ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 452ms
     ✓ scan-diff finds an added skip 473ms
     ✓ scan-diff ignores a skip predating the base 421ms
     ✓ scan-diff reports a disabled test with its line 492ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 449ms
     ✓ scan-diff ignores a removed comment in a test file 430ms
     ✓ scan-diff ignores an assertion moved within the file 420ms
     ✓ scan-diff still reports a removed assertion 421ms
     ✓ scan-diff reports an assertion re-added only outside the test file 424ms
     ✓ scan-diff finds an added pytest mark skip 467ms
     ✓ scan-diff finds an added unittest skip 439ms
     ✓ scan-diff finds an added bare skip call 424ms
     ✓ scan-diff ignores a quoted skip in a documentation file 442ms
     ✓ scan-diff ignores a marker literal in a non-test source file 453ms
     ✓ scan-diff ignores an assertion whose expectation changed 427ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 420ms
     ✓ scan-diff reports a deleted test file 452ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 365ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1053ms
     ✓ a title that already carries the marker is left alone 677ms
     ✓ with no open PR: pushes the marker commit and edits no title 691ms
     ✓ a re-run is deduped: no second marker commit 768ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 835ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 330ms
     ✓ --title-set skips gh entirely 559ms
   ✓ branches sync feature coverage (3)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 1559ms
     ✓ publishes local code with a CI running head before bookkeeping 2350ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4621ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3056ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2147ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2918ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1437ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1692ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2571ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1546ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1525ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1012ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 961ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 484ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1386ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1344ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1066ms
     ✓ --merge-docs skips an empty bkit:generate script 941ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 807ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1341ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1713ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1292ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1497ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1901ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1132ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 553ms
     ✓ exits 10 when the fetch fails 498ms
     ✓ refuses --merge-docs with --head, and an unknown --head 584ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1329ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1183ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1133ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1154ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1229ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1204ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 993ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1111ms
     ✓ a failed install stops ship (16) 1002ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1045ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1035ms
     ✓ exits 10 when the fetch fails 801ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 582ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2360ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1873ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2300ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1303ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4910ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 669ms
     ✓ reports undeclared and runs nothing with an empty script 827ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 932ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1219ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 979ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 810ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 985ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1498ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 737ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 534ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 560ms
     ✓ plan installs dependencies like build and debug 569ms
     ✓ design stops on a failed install (5) 577ms
     ✓ plan stops on a failed install (5) 600ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 554ms
     ✓ tracks origin/feat/{fid} when only the remote has it 695ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 548ms
     ✓ reports a package manager that could not run (127) apart from a failed install 705ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1570ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 902ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 978ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 901ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1042ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2147ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2405ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2391ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2437ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2416ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2230ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 4364ms
     ✓ build: a submodule with an inner edit survives resume 3982ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2844ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3611ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2450ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2167ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2364ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 478ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ requires the recorded local test artifact when capture is derived 334ms
     ✓ requires local evidence for the Build producer named by its clamp log 586ms
     ✓ finishes a CI round only with its own failed job count 373ms
   ✓ bkit steps done (24)
     ✓ done --group writes group on the row 411ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 521ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 396ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 348ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 501ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 305ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 555ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 426ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 702ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1066ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 692ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 637ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 475ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 311ms
     ✓ --attempt-of checks the row carries the derived counter 383ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 352ms
     ✓ a step that is not a code step never runs bkit:generate 326ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 800ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 771ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 754ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 617ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 856ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1058ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 575ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 644ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 516ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 709ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 854ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 632ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 596ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 780ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 419ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 778ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 305ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 540ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 416ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 98036ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2342ms
     ✓ vitest — with no report path the test file is left as it was 1433ms
     ✓ a run naming files of two kinds is refused as a usage error 565ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 775ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 894ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 491ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 957ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30808ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 155988ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1514ms
     ✓ isolates two overlapping executed gates sharing requested output paths 3286ms
     ✓ keeps a queue-only contender from changing another gate's evidence 4721ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 5587ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 7588ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2500ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1772ms
     ✓ uses tested on a local formal row with no source discriminator 4957ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 7240ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 8997ms
     ✓ diagnostic comparison runs each unchanged failed file once 1903ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1787ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 782ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1367ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1687ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2806ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1942ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 9080ms
     ✓ does not attribute a later report generation to the original suite 3906ms
     ✓ compares distinct classes in one file with one runner invocation 3817ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7989ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1479ms
     ✓ keeps gate generations separate across resume and reused log retries 3265ms
     ✓ recognizes passing reports and custom logs by captured provenance 1895ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 716ms
     ✓ a failing file absent at the base commit is the branch's 374ms
     ✓ an undeclared bkit:test:file reads unknown 332ms
     ✓ a failed base install reads unknown and removes the worktree 412ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 785ms
     ✓ copies the worktreeCopy entries into the base checkout 565ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 3148ms
     ✓ a pull_request-event CI run at the base sha does not settle none 574ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 544ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 581ms
     ✓ the base test run does not inherit the hooks-off git config 546ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 2008ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 1304ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 833ms
     ✓ explicit `bkit help` prints the same usage and exits 0 910ms
     ✓ `bkit check --claude` (stray module flag) errors 902ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 1242ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 2401ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 2202ms
> [bkit] TRUNCATED HERE — 67 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 41303ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 467ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ skips (exit 0) when the base resolves to HEAD 308ms
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 500ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 344ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 307ms
     ✓ exits 4 on a dropped net field instead of silently passing 302ms
     ✓ exits 4 on output that is not JSON instead of silently passing 312ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4107ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 987ms
     ✓ a genuinely new finding fails the gate 778ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 736ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1022ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 442ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 442ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 473ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 463ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 495ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2716ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 979ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 843ms
   ✓ bkit tests run (14)
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 347ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 311ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 338ms
   ✓ bkit tests run --artifact (5)
     ✓ a log under the outbox is named main-checkout relative in the record 315ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 678ms
     ✓ numbers runs within the workflow's active run and per step 889ms
     ✓ a PASS test-run row records no failed tests 720ms
     ✓ preserves the formal result when local evidence capture is unavailable 846ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 814ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 650ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1013ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 863ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 749ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 526ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 535ms
     ✓ a deleted file that no file mentions passes and the log says so 500ms
     ✓ a failed importer search runs the whole check 540ms
     ✓ --changed-since=feature-base starts at the feature's start commit 564ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 464ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 366ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 545ms
     ✓ a failing required push gate leaves the failed marker 345ms
     ✓ uncommitted code blocks the receipt until it is committed 536ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 374ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 322ms
     ✓ a file that fails to load is a red of kind red-not-loaded 361ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 434ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 300ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 483ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 632ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 786ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 317ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 339ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 730ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 500ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 536ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 584ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 348ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 545ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 347ms
     ✓ green: lists each gap kind, with the runner output 352ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 738ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 303ms
       ✓ green clears an exception-only task from a human commit 317ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 516ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 342ms
> [bkit] TRUNCATED HERE — 150 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 809ms
     ✓ a CI selection keeps the failed job names, capstone left out 440ms
     ✓ filters branch and PR discovery by configured workflow and exact head 458ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1356ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1042ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1006ms
     ✓ checks the named repository base and fails closed on missing evidence 371ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 377ms
     ✓ rejects MCP green runs from another workflow at the same head 430ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 356ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 556ms
     ✓ a failed re-trigger push names the cause in the log 322ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 992ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1256ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 512ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 326ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 501ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 475ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 614ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 923ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 960ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 827ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 731ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 341ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 486ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 421ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 467ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ derives handoff decisions from persisted poll observations and target identity 1603ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 394ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 332ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 567ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 424ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 420ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 407ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 463ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1151ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1634ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1007ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1064ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1024ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 771ms
     ✓ runs the full gate for replayed debug code 933ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1453ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 972ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1033ms
     ✓ a push that fails without a server answer is returned once, never retried 808ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1500ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 854ms
     ✓ lands from a clone whose fetch refspec omits dev 976ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (42 tests) 19675ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 835ms
     ✓ counts files committed since --base 461ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 639ms
     ✓ runs nothing and exits 0 when no file changed 372ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 390ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 25837ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1992ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1798ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 301ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1760ms
     ✓ does not fall back through a malformed later success receipt 1204ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 624ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 666ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 734ms
     ✓ a gate that has not finished leaves no failed receipt 515ms
     ✓ the restore step leaves another worktree's .failed file alone 494ms
     ✓ a pending attempt whose process is gone is not treated as running 1947ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1642ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 429ms
     ✓ does not record a committed tree 428ms
     ✓ records no proof for a failed gate or lighter gate 755ms
     ✓ requires integration proof when integration is declared 857ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1755ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 312ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1052ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 347ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (5 tests) 7503ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 13474ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3324ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2325ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 935ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 436ms
     ✓ writes zero files (purely read-only — write-set assertion) 436ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 451ms
     ✓ reports opencode as absent when .opencode/ does not exist 413ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 367ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1136ms
     ✓ a refused dev push is logged, never fails the close 1072ms
     ✓ an unreachable remote is logged, never fails the close 397ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (20 tests) 4395ms
   ✓ bkit review unit (20)
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4946ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1330ms
     ✓ runGit names ENOBUFS when output passes the limit 655ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 611ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 970ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (68 tests) 3317ms
   ✓ pause settlement and live source change (9)
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 328ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 650ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 587ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 944ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 665ms
> [bkit] TRUNCATED HERE — 103 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 327ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 310ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 335ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 422ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 350ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 386ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 478ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 387ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 439ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 334ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 326ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 326ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 375ms
     ✓ .husky/pre-push: a gate fails → no disk prune 354ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 368ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 334ms
     ✓ a stale register stops the push before any gate runs 321ms
     ✓ bkit check fails → the push stops before any gate runs 306ms
     ✓ the dependency audit runs before any gate, when its script is present 392ms
     ✓ no dependency-audit script → skipped, the gates still run 342ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 519ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 463ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 529ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 455ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 614ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 552ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 568ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 495ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 371ms
     ✓ branch with no open PR → no check, push goes on 420ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 407ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 515ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 564ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1359ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1293ms
     ✓ base fetch fails → warns, gates run 1706ms
     ✓ dev push → no PR lookup 1292ms
     ✓ min push of a conflicting PR → blocked 1721ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3442ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3586ms
     ✓ malformed .mcp.json fails install instead of being overwritten 700ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3212ms
> [bkit] TRUNCATED HERE — 97 lines omitted. Dropped content was NOT read.
     ✓ requires the recorded local test artifact when capture is derived 321ms
     ✓ requires local evidence for the Build producer named by its clamp log 543ms
     ✓ finishes a CI round only with its own failed job count 358ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 347ms
     ✓ reports a failed commit with exit 8 without writing the row 446ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 361ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 471ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 542ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 330ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 352ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 403ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 609ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 407ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ the gaps-remediate and holistic steps build the output too 1245ms
     ✓ a step that is not a code step never runs bkit:generate 301ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 733ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 784ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 894ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 699ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 827ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 918ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 602ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 751ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 583ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 882ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 673ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 710ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 707ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 880ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 489ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 891ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 341ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 362ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 379ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 241491ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 398ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1171ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 337ms
     ✓ aborts a rebase only when one is in progress 457ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 408ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 406ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 819ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 729ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 689ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 366ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 386ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 361ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 346ms
     ✓ skips an error file in the log folder that is a directory 360ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 390ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 380ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 373ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 309ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 757ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 562ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 547ms
     ✓ records ending held and publish false on the workflow-done row 524ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 365ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 434ms
     ✓ an unwritable stats path is logged and never fails the close 457ms
     ✓ appends the completeness row before the workflow-done row 490ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 465ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 597ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 876ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 572ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 572ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 468ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 491ms
     ✓ --number without --outbox is a usage error 480ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 602ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 779ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 494ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1450ms
     ✓ --flush with nothing to record commits and pushes nothing 889ms
     ✓ --flush carries the named worktree's logs into the dev commit 1469ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1502ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1883ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1790ms
     ✓ closePr titles the PR by the record it carries 1828ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13740ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2725ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3091ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1868ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1765ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1774ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1797ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1829ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2736ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12899ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1937ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1946ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3786ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2147ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1526ms
     ✓ a close that landed releases the lock 2068ms
     ✓ removes the worktree before it releases the lock 1911ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2117ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1712ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 590ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 646ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 327ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1723ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1675ms
       ✓ a run closed by workflow-failed keeps no parked copy 1659ms
       ✓ a run closed by workflow-done keeps no parked copy 1633ms
       ✓ a FAILED run gets no row 1685ms
       ✓ a DONE run gets no row 2091ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1542ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 380ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 365ms
     ✓ refuses a code conflict and aborts the rebase on the spot 373ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 376ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 343ms
     ✓ produces byte-identical output to merge=union 760ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 516ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 477ms
     ✓ refuses a lockfile whose regenerate command fails 419ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 685ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 689ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 458ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 515ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 573ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 757ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 409ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 351ms
       ✓ runs (0) with the landed path count once dev moved 647ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 397ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 442ms
         ✓ compares with origin/dev when local dev is behind it 755ms
         ✓ names the ref it skipped on when local dev and origin/dev match 380ms
         ✓ errors (2) when --against is given as well 363ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 656ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1159ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1655ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 446ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 478ms
     ✓ --mode=abort pushes when the branch has no open PR 619ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 462ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 407ms
     ✓ --open-pr carries the MCP answer and skips gh 523ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 869ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 996ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2198ms
     ✓ skip-ci HEAD on the replay is refused 652ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1616ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 574ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 921ms
     ✓ a fetch that fails exits 10 395ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 479ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 466ms
     ✓ scan-diff attributes deletion to its old test ins… 478ms
     ✓ scan-diff consumes each moved assertion once and … 500ms
     ✓ scan-diff does not match identical assertions fro… 474ms
     ✓ scan-diff does not match the same leaf test name … 471ms
     ✓ scan-diff does not match a same-named test with d… 542ms
     ✓ scan-diff does not match a same-named test with c… 484ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 510ms
     ✓ --paths with no match exits 1 411ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 335ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 558ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 556ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 586ms
     ✓ scan-diff ignores a removed comment in a test file 511ms
     ✓ scan-diff ignores an assertion moved within the file 461ms
     ✓ scan-diff still reports a removed assertion 468ms
     ✓ scan-diff reports an assertion re-added only outside the test file 468ms
     ✓ scan-diff finds an added pytest mark skip 542ms
     ✓ scan-diff finds an added unittest skip 503ms
     ✓ scan-diff finds an added bare skip call 483ms
     ✓ scan-diff ignores a quoted skip in a documentation file 481ms
     ✓ scan-diff ignores a marker literal in a non-test source file 502ms
     ✓ scan-diff ignores an assertion whose expectation changed 462ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 461ms
     ✓ scan-diff reports a deleted test file 494ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 346ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2557ms
     ✓ publishes local code with a CI running head before bookkeeping 3010ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3933ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2680ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1782ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2325ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1341ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1559ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2190ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1419ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1517ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 863ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 939ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 517ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1245ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1255ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1050ms
     ✓ --merge-docs skips an empty bkit:generate script 893ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 810ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1279ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1549ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1102ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1356ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1696ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 994ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 451ms
     ✓ exits 10 when the fetch fails 483ms
     ✓ refuses --merge-docs with --head, and an unknown --head 510ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1115ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1043ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1181ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1017ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1017ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1006ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 878ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1046ms
     ✓ a failed install stops ship (16) 849ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 921ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 876ms
     ✓ exits 10 when the fetch fails 696ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 503ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1939ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1748ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1536ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 883ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2944ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 509ms
     ✓ reports undeclared and runs nothing with an empty script 530ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 594ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 795ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 488ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 40407ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 514ms
     ✓ names each net-new and worsened finding in the log and the JSON 321ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 306ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 319ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 322ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 302ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 308ms
     ✓ exits 4 on a dropped net field instead of silently passing 319ms
     ✓ exits 4 on no summary instead of silently passing 403ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3896ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 951ms
     ✓ a genuinely new finding fails the gate 714ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 738ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 708ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 499ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 463ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 326ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 547ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 587ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2744ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1154ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 898ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 354ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 327ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 788ms
     ✓ numbers runs within the workflow's active run and per step 783ms
     ✓ tests run --file records the tested snapshot on its test-run row 321ms
     ✓ a FAIL test-run row records each failing case as file and name 326ms
     ✓ a PASS test-run row records no failed tests 776ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 318ms
     ✓ preserves the formal result when local evidence capture is unavailable 931ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 835ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 737ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1436ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 748ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 463ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 490ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 531ms
     ✓ a deleted file that no file mentions passes and the log says so 380ms
     ✓ a failed importer search runs the whole check 496ms
     ✓ --changed-since=feature-base starts at the feature's start commit 565ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 439ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 368ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 361ms
     ✓ a failing required push gate leaves the failed marker 376ms
     ✓ uncommitted code blocks the receipt until it is committed 545ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 458ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 333ms
     ✓ a file that fails to load is a red of kind red-not-loaded 358ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 400ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 503ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 698ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 855ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 344ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 402ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 511ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 502ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 506ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 610ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 334ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 547ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 414ms
     ✓ green: lists each gap kind, with the runner output 390ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 690ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 376ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 355ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 303ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 342ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 314ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 302ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 368ms
> [bkit] TRUNCATED HERE — 87 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 723ms
     ✓ counts files committed since --base 391ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 534ms
     ✓ runs nothing and exits 0 when no file changed 347ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 344ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 33433ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 387ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8267ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8241ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 458ms
   ✓ lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout 305ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 320ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1105ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 342ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
> [bkit] TRUNCATED HERE — 657 lines omitted. Dropped content was NOT read.

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > preserves byte-equal-text file when hash unknown
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] preserve: .bkit/.env.example (byte-equal-text: no recorded install-time hash — preserve (consumer may have modified it))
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > reclaims an unedited owned byte-equal file via canonicalHashes
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > preserves byte-equal-text file when hash mismatches (consumer modified)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] preserve: .bkit/.env.example (byte-equal-text: content differs from install-time hash — consumer modified, preserve)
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

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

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

 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (95 tests) 2006ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 312ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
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


stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1516ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1345ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 19175ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 532ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 638ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 398ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 321ms
     ✓ completes missing subagent attribution before a real append 351ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 377ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2371ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 475ms
     ✓ resolves a pending ledger intent after its invocation is stale 482ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 333ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 7025ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1102ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1421ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 353ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1176ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 728ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1041ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (22 tests) 1375ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 443ms
(node:16639) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 280ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 217ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 456ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 344ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 118ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 191ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 366ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (79 tests) 124ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 398ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 329ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 75ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (114 tests) 122ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 31ms
(node:19383) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:19383) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 109ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 20ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 17ms

 Test Files  42 passed (42)
      Tests  4506 passed (4506)
   Start at  03:43:40
   Duration  318.53s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797356088021-94373-9063b2d261b8-YcdzK8/reports/vitest-2472.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797356088021-94373-9063b2d261b8-YcdzK8/reports/bats-zV2DXb tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 673 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 583 ms
ok 3 refresh drops a file deleted in the index from the build # in 345 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 433 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 194 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 146 ms
ok 7 an absent doc is built from the starter # in 108 ms
ok 8 a doc with one marker stops the run and is not written # in 100 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 100 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 101 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 96 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/counters.js dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/commands/workflow/summary-findings.js dist/commands/workflow/summary.js dist/commands/workflow/workflows.js docs/capabilities.md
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
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 2319 of 4815 lines (197 KB of 406 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
