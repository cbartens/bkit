
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/plans.js dist/commands/workflow/summary.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/plans.js dist/commands/workflow/summary.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 365029ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1282ms
     ✓ install --claude does not write Serena or graphify examples 1624ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1034ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 945ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 950ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1092ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 3755ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 3871ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3735ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 6002ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 6335ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 5869ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1029ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4826ms
     ✓ an adopted copy of every template survives upgrade and check 5733ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 5744ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 6154ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1996ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 7471ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4853ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 3128ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 4352ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 6774ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 4314ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 4439ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 6771ms
     ✓ branded script migration is idempotent and dry-run writes nothing 5820ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 4275ms
     ✓ a dry-run hook and CI token migration writes nothing 2371ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 6555ms
     ✓ a second check-name migration writes nothing 5129ms
     ✓ a dry-run check-name migration writes and moves nothing 2657ms
     ✓ a second Vale migration and a dry run write nothing 5426ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 4087ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3637ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 4544ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2824ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 4627ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 6502ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 6770ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 5535ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 4300ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 3340ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3795ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 7691ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 9413ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2954ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 547ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 549ms
     ✓ passes -w when the consumer is a pnpm workspace root 535ms
     ✓ starts the package runner for the install and the re-exec 802ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 515ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 4100ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 8238ms
     ✓ migrates legacy ownership without changing project text or core ownership 12405ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 4781ms
     ✓ previews project document migration without mutating the checkout 2304ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 10164ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 6005ms
     ✓ upgrade names the missing root lint-staged config with the copy command 5409ms
     ✓ install names the missing root lint-staged config under its own log prefix 4887ms
     ✓ check names the missing root lint-staged config under its own log prefix 4413ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 3458ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 3046ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 3120ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2864ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2682ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 8124ms
     ✓ upgrade names each retired entry it removed 4852ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 5654ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 8923ms
     ✓ upgrade over a contained settings file changes only the retired line 3377ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 2161ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3803ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 7243ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 3060ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2938ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2803ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2742ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 9872ms
     ✓ area migration runs with no tracker and with adoption declined 5439ms
     ✓ customised local guides forms and project rules survive upgrade 2776ms
     ✓ resolved migration repeats with identical repository bytes 4007ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests) 367040ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 471ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1733ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 380ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 739ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 370ms
     ✓ writes no limits for a workflow with no ask point 358ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 353ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 415ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 644ms
       ✓ a new run in the same chat gets its own session row 409ms
       ✓ names the host with no session field when the host sets no chat-id variable 347ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 605ms
       ✓ workflows start writes a session row with platform unknown when no host is found 690ms
       ✓ a run resumed in another host gets a second session row naming that host 876ms
     ✓ opens the next run after a finished one, and after another workflow's run 439ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 433ms
     ✓ design / plan / build / debug book in the current worktree 451ms
     ✓ --lock-held checks the lock is ours 470ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 422ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 651ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 420ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 400ms
     ✓ an OPEN decision of an earlier run never resurfaces 387ms
     ✓ an OPEN decision mid-build prints its header fields 428ms
     ✓ openDecision carries the Gate header 365ms
     ✓ openDecision carries the Source changed header 361ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 388ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 781ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 375ms
     ✓ openDecision gate is null without the header 354ms
     ✓ openDecision gate ignores a Gate line below the header 390ms
     ✓ reads Test attempt from a tests pause 354ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1907ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 565ms
     ✓ writes no row when status.jsonl does not exist 372ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 364ms
     ✓ aborts a rebase only when one is in progress 809ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 718ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 687ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 451ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1539ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 424ms
     ✓ --max-exceeded says a handover is due without any sentinel 414ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 409ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 422ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 482ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 346ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 379ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 342ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 347ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 393ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 325ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 416ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 382ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1360ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1323ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 637ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 597ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 557ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 606ms
     ✓ skips an error file in the log folder that is a directory 570ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 606ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 542ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 563ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 315ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 328ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 310ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 305ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 339ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 497ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 344ms
     ✓ a debug run in SOAK mode always needs a handover 366ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 752ms
       ✓ counts subagents of an earlier chat the run's session rows name 823ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 806ms
       ✓ records no context block, and still closes, outside a Claude Code session 799ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 764ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 777ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1142ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 789ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 807ms
     ✓ records ending held and publish false on the workflow-done row 755ms
     ✓ defaults the close row to ending done 818ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 823ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 930ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 937ms
     ✓ always writes the telemetry, whatever the runtime 831ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 631ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 755ms
     ✓ an unwritable stats path is logged and never fails the close 743ms
     ✓ appends the completeness row before the workflow-done row 929ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 872ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 821ms
     ✓ writes one completeness row per close 1252ms
     ✓ leaves out the previous run's rows that share a second with this run's start 733ms
     ✓ still closes when the completeness check throws 789ms
     ✓ still closes when the completeness row write throws 761ms
     ✓ ship: run.pr, size of the squash commit, and coverage 860ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1355ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 819ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 814ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1018ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1017ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1038ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 903ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1175ms
     ✓ --record-step writes the close step's row before workflow-done 792ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 739ms
     ✓ --number without --outbox is a usage error 791ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 866ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 930ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1035ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 958ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 724ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 307ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2255ms
     ✓ --flush with nothing to record commits and pushes nothing 1276ms
     ✓ --flush carries the named worktree's logs into the dev commit 2212ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2461ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2751ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2728ms
     ✓ closePr titles the PR by the record it carries 2693ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15612ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4059ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4972ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2663ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2465ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2591ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2590ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2707ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3879ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14191ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4216ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3860ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 5373ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3651ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3903ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 4176ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3828ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3453ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2947ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 4392ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3828ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 5945ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4932ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4440ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2941ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3717ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 5785ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3945ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3727ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1239ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 850ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1132ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1045ms
       ✓ --ref, no push → route stop, no message 548ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 741ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2216ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2718ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2947ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3628ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2799ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2979ms
     ✓ --push on dev never carries a row whose references name another feature 2788ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2774ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 5135ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2763ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1278ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3673ms
     ✓ preserves unlanded file deletions and ledger additions on close 5655ms
     ✓ preserves dirty work and uncertain branch evidence during close 5080ms
     ✓ preserves a local feature ref changed after its cleanup proof 4728ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3248ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2870ms
     ✓ a close that landed releases the lock 3696ms
     ✓ removes the worktree before it releases the lock 3709ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 4536ms
       ✓ a second refused close for one FID reuses the open ship-close PR 16316ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4797ms
       ✓ closePr refuses when the PR base is unknown 2540ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2253ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 319ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 690ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 342ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 805ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 434ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1287ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 469ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 461ms
     ✓ a second run's record does not let this FID's close commit 546ms
     ✓ record is present after workflows close and before the push 1103ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2181ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2215ms
       ✓ a run closed by workflow-failed keeps no parked copy 2351ms
       ✓ a run closed by workflow-done keeps no parked copy 2298ms
       ✓ a FAILED run gets no row 2169ms
       ✓ a DONE run gets no row 2129ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1954ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 450ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 460ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 948ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 761ms
     ✓ puts each --line after the summary, in flag order 724ms
     ✓ --summary prints the file and keeps a copy in --outbox 703ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 735ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 357ms
     ✓ a resumed start with another session keeps the run's first link 482ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 356ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1355ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 385772ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 530ms
     ✓ rejects missing explicit and ambiguous existing branch selections 534ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 845ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 928ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 638ms
     ✓ a refused --continue carries git's own reason 758ms
     ✓ --file records nothing for a refused rebase 565ms
     ✓ refuses a code conflict and aborts the rebase on the spot 591ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 691ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 636ms
     ✓ produces byte-identical output to merge=union 1500ms
     ✓ restores a trailing newline so the next append starts on its own line 858ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 802ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1128ms
     ✓ refuses a union that leaves a line which is not JSON 652ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 973ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 897ms
     ✓ refuses a lockfile whose regenerate command fails 734ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1282ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1190ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1150ms
     ✓ refuses and aborts when both sides changed the hand-written region 724ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 790ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 951ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1375ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 752ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 888ms
     ✓ refuses and aborts when a side deleted the install record 696ms
     ✓ refuses a conflicted doc the repo's script does not list 656ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 630ms
     ✓ removes a stale sentinel when the rebase succeeds 822ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1193ms
     ✓ resolves a conflict in each of two replayed commits across rounds 941ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 910ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1332ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1017ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1140ms
     ✓ refuses another feature's plan log and names the rule in the reason 672ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 626ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 928ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 839ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 566ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 946ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 678ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 846ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 616ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 843ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 797ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 984ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1125ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 514ms
       ✓ skips (12) with no anchor 508ms
       ✓ skips (12) when the base is unreachable in this clone 580ms
       ✓ skips (12) when nothing landed since the base 512ms
       ✓ runs (0) with the landed path count once dev moved 976ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 512ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 701ms
         ✓ compares with origin/dev when local dev is behind it 1050ms
         ✓ names the ref it skipped on when local dev and origin/dev match 586ms
         ✓ errors (2) when --against is given as well 498ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1082ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 643ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 969ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1112ms
     ✓ runs exactly one git push 1052ms
     ✓ --set-upstream records the upstream 805ms
     ✓ refuses with no branch checked out 557ms
     ✓ --mode=dev refuses a feature checkout 624ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1488ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2199ms
     ✓ --require-ci pushes as-is when dev has not moved 913ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1633ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2409ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 667ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 695ms
     ✓ --mode=abort pushes when the branch has no open PR 811ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 689ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 614ms
     ✓ --open-pr carries the MCP answer and skips gh 816ms
     ✓ --mode=abort on dev pushes plainly without probing 742ms
     ✓ rejects an unknown mode 616ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2558ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1326ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1495ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3082ms
     ✓ skip-ci HEAD on the replay is refused 993ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2533ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2990ms
     ✓ a level local dev is a plain push, recording nothing extra 1194ms
     ✓ a record with no commits pushes nothing 868ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 872ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1240ms
     ✓ a fetch that fails exits 10 532ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 621ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 706ms
     ✓ scan-diff attributes deletion to its old test ins… 719ms
     ✓ scan-diff consumes each moved assertion once and … 704ms
     ✓ scan-diff does not match identical assertions fro… 642ms
     ✓ scan-diff does not match the same leaf test name … 643ms
     ✓ scan-diff does not match a same-named test with d… 714ms
     ✓ scan-diff does not match a same-named test with c… 745ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 701ms
     ✓ --paths with no match exits 1 684ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 566ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1009ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1079ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 675ms
     ✓ scan-diff ignores a removed comment in a test file 702ms
     ✓ scan-diff ignores an assertion moved within the file 695ms
     ✓ scan-diff still reports a removed assertion 687ms
     ✓ scan-diff reports an assertion re-added only outside the test file 711ms
     ✓ scan-diff finds an added pytest mark skip 794ms
     ✓ scan-diff finds an added unittest skip 705ms
     ✓ scan-diff finds an added bare skip call 758ms
     ✓ scan-diff ignores a quoted skip in a documentation file 918ms
     ✓ scan-diff ignores a marker literal in a non-test source file 726ms
     ✓ scan-diff ignores an assertion whose expectation changed 681ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 691ms
     ✓ scan-diff reports a deleted test file 735ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 517ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 5073ms
     ✓ publishes local code with a CI running head before bookkeeping 5805ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6305ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4091ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3441ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4586ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2622ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2989ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3545ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1923ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1960ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1266ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1343ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 685ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2425ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2167ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2036ms
     ✓ --merge-docs skips an empty bkit:generate script 1713ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1440ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1837ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3046ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2016ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2369ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2792ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1716ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 765ms
     ✓ exits 10 when the fetch fails 872ms
     ✓ refuses --merge-docs with --head, and an unknown --head 786ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2021ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1952ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1651ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1769ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1729ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1866ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1251ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1374ms
     ✓ a failed install stops ship (16) 1128ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1162ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1090ms
     ✓ exits 10 when the fetch fails 887ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 654ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2698ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2158ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1921ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1015ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3707ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 599ms
     ✓ reports undeclared and runs nothing with an empty script 644ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 724ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 944ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 581ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1573ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1490ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2299ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1036ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 814ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 851ms
     ✓ plan installs dependencies like build and debug 1012ms
     ✓ design stops on a failed install (5) 849ms
     ✓ plan stops on a failed install (5) 787ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 714ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1104ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 752ms
     ✓ reports a package manager that could not run (127) apart from a failed install 981ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2278ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2605ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 3001ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2547ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2647ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3807ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3606ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3163ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3222ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 4200ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3780ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 5443ms
     ✓ build: a submodule with an inner edit survives resume 4203ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2305ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2822ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2387ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2391ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2778ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 673ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2902ms
     ✓ vitest — with no report path the test file is left as it was 1462ms
     ✓ a run naming files of two kinds is refused as a usage error 886ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1010ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1140ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 656ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 797ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31024ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 98192ms
   ✓ interrupted reviewer reports (7)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 673ms
     ✓ finishes validated CI evidence rounds without local clamp records 312ms
     ✓ finishes a CI round only with its own failed job count 450ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 454ms
     ✓ done --group writes group on the row 355ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 444ms
     ✓ reports a failed commit with exit 8 without writing the row 533ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 428ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 455ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 564ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 301ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 550ms
   ✓ bkit steps gate (8)
     ✓ --ref reads the status file as committed on that ref, not from disk 312ms
     ✓ --ref exits 3 when the ref does not carry the status file 356ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 369ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 332ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 527ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 854ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 533ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 65 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 366ms
     ✓ a step that is not a code step never runs bkit:generate 362ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 920ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 951ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1070ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 847ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1075ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1026ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 809ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 949ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 829ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1473ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1046ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1099ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1177ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1588ms
     ✓ refuses steps done for build-plan-tests in the build workflow 424ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 882ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 322ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 594ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 543ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 121782ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1153ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 503ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 550ms
     ✓ explicit `bkit help` prints the same usage and exits 0 537ms
     ✓ `bkit check --claude` (stray module flag) errors 500ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 514ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1276ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1214ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 3281ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2952ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3659ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 6057ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2875ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1637ms
     ✓ uses tested on a local formal row with no source discriminator 4079ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 5669ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 7237ms
     ✓ diagnostic comparison runs each unchanged failed file once 2200ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1877ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1028ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1569ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1853ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3346ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1967ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 6447ms
     ✓ does not attribute a later report generation to the original suite 2620ms
     ✓ compares distinct classes in one file with one runner invocation 2675ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5946ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1681ms
     ✓ keeps gate generations separate across resume and reused log retries 3624ms
     ✓ recognizes passing reports and custom logs by captured provenance 2498ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1155ms
     ✓ a failing file absent at the base commit is the branch's 697ms
     ✓ no JUnit report reads unknown 354ms
     ✓ an undeclared bkit:test:file reads unknown 585ms
     ✓ a failed base install reads unknown and removes the worktree 860ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 970ms
     ✓ copies the worktreeCopy entries into the base checkout 1229ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 4926ms
     ✓ a pull_request-event CI run at the base sha does not settle none 846ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 966ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 962ms
     ✓ the base test run does not inherit the hooks-off git config 949ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 358ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 428ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 386ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 52819ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 371ms
     ✓ names each net-new and worsened finding in the log and the JSON 401ms
     ✓ fails on a net score rise with no net count change 322ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 331ms
     ✓ treats a net score at or below 0.001 as float noise 340ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 351ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 415ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 357ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 398ms
     ✓ exits 4 on a dropped net field instead of silently passing 361ms
     ✓ exits 4 on no summary instead of silently passing 371ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5571ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1267ms
     ✓ a genuinely new finding fails the gate 999ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 985ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 928ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 326ms
     ✓ exits 1 naming the files outside, whatever the commit message says 345ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 658ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 424ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 452ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 824ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4047ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1602ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 304ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 343ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 421ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 428ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 349ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ a log small enough is copied whole: not clamped, raw null 311ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1054ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 425ms
     ✓ numbers runs within the workflow's active run and per step 1030ms
     ✓ tests run --file records the tested snapshot on its test-run row 420ms
     ✓ a FAIL test-run row records each failing case as file and name 503ms
     ✓ a PASS test-run row records no failed tests 1055ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 390ms
     ✓ preserves the formal result when local evidence capture is unavailable 1066ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 933ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 793ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1257ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1191ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 775ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 851ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 784ms
     ✓ a deleted file that no file mentions passes and the log says so 528ms
     ✓ a failed importer search runs the whole check 718ms
     ✓ --changed-since=feature-base starts at the feature's start commit 814ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 615ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 542ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 573ms
     ✓ a failing required push gate leaves the failed marker 422ms
     ✓ uncommitted code blocks the receipt until it is committed 774ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 528ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 428ms
     ✓ a file that fails to load is a red of kind red-not-loaded 435ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 421ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 647ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 332ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 959ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1127ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 427ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 532ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 669ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 592ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 638ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 690ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 439ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 674ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 454ms
     ✓ green: lists each gap kind, with the runner output 497ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 919ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 478ms
       ✓ green clears an exception-only task from a human commit 388ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 554ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 489ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 364ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 307ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 359ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 439ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 403ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 417ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 453ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1064ms
     ✓ a CI selection keeps the failed job names, capstone left out 565ms
     ✓ filters branch and PR discovery by configured workflow and exact head 631ms
     ✓ freezes explicit workflow run attempt and all failed job pages 304ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1534ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1442ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1397ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1359ms
     ✓ checks the named repository base and fails closed on missing evidence 542ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 387ms
     ✓ rejects MCP green runs from another workflow at the same head 323ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 463ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 731ms
     ✓ a failed re-trigger push names the cause in the log 467ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 998ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1758ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 848ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 537ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 684ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 663ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 324ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 907ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1021ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 937ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 651ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 458ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ BRIEF phases take the argument as the issue 329ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 322ms
     ✓ debug: a failure test run is a failed run 301ms
     ✓ debug: a timed_out test run is a failed run 309ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 342ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 691ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 521ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 605ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 407ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 399ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1830ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 474ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 399ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 394ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 474ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 516ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 514ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 519ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1852ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1911ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1359ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1393ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1396ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 803ms
     ✓ runs the full gate for replayed debug code 952ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1511ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1118ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1163ms
     ✓ a push that fails without a server answer is returned once, never retried 992ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1471ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 971ms
     ✓ lands from a clone whose fetch refspec omits dev 1175ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1541ms
> [bkit] TRUNCATED HERE — 84 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 27744ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2606ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2216ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 320ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2300ms
     ✓ does not fall back through a malformed later success receipt 1283ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 869ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 838ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 883ms
     ✓ a gate that has not finished leaves no failed receipt 669ms
     ✓ the restore step leaves another worktree's .failed file alone 575ms
     ✓ a pending attempt whose process is gone is not treated as running 2115ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1795ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 405ms
     ✓ does not record a committed tree 523ms
     ✓ records no proof for a failed gate or lighter gate 676ms
     ✓ requires integration proof when integration is declared 748ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1486ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3513ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2109ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 851ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 917ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 703ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2030ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 913ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 810ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 702ms
     ✓ counts files committed since --base 427ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 492ms
     ✓ runs nothing and exits 0 when no file changed 331ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 329ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 17108ms
   ✓ the dispatch seam on a real worktree (7)
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 370ms
     ✓ writes zero files (purely read-only — write-set assertion) 389ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 380ms
     ✓ reports opencode as absent when .opencode/ does not exist 383ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ marks the active provider with (active) label in doctor output 542ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (7 tests) 9326ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 454ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 443ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 470ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 683ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 340ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 6950ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 312ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 975ms
     ✓ a refused dev push is logged, never fails the close 1093ms
     ✓ an unreachable remote is logged, never fails the close 368ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 5051ms
   ✓ workflow progress command wiring (12)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 4563ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1330ms
     ✓ runGit names ENOBUFS when output passes the limit 663ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 647ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 591ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 5560ms
   ✓ bkit tasks takeover (28)
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 402ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 339ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 390ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 549ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 498ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 561ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 369ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 394ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 365ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 442ms
     ✓ .husky/pre-push: a gate fails → no disk prune 425ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 450ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 456ms
     ✓ a stale register stops the push before any gate runs 367ms
     ✓ bkit check fails → the push stops before any gate runs 337ms
     ✓ the dependency audit runs before any gate, when its script is present 468ms
     ✓ no dependency-audit script → skipped, the gates still run 416ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 624ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 541ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 646ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 662ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 808ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 689ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 904ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 738ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 970ms
     ✓ branch with no open PR → no check, push goes on 567ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 333ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 564ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 305ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 725ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 1106ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 389ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 413ms
     ✓ untrusted .envrc still prints the direnv allow line 391ms
     ✓ no .envrc → no direnv call 644ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1977ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2064ms
     ✓ base fetch fails → warns, gates run 2378ms
     ✓ dev push → no PR lookup 1867ms
     ✓ min push of a conflicting PR → blocked 2478ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 1054ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 5330ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2250ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 392ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 430ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 430ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 334ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 336ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 350ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 640ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 402ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 369ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 303ms
     ✓ PASS is 0 failures with or without reports 553ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 324ms
     ✓ a log under the outbox is named main-checkout relative in the record 308ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 863ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 338ms
     ✓ numbers runs within the workflow's active run and per step 821ms
     ✓ tests run --file records the tested snapshot on its test-run row 355ms
     ✓ a FAIL test-run row records each failing case as file and name 379ms
     ✓ a PASS test-run row records no failed tests 1193ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 342ms
     ✓ preserves the formal result when local evidence capture is unavailable 1169ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 947ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 796ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1858ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1362ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 976ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 921ms
     ✓ changed-since refuses a sha that names no commit 329ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1032ms
     ✓ a deleted file that no file mentions passes and the log says so 664ms
     ✓ a failed importer search runs the whole check 1029ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1126ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 307ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 628ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 650ms
     ✓ a failing required push gate leaves the failed marker 639ms
     ✓ uncommitted code blocks the receipt until it is committed 1192ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 683ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 375ms
     ✓ a file that fails to load is a red of kind red-not-loaded 396ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 399ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 541ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 736ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 877ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 377ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 396ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 526ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 600ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 607ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 621ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 372ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 613ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 411ms
     ✓ green: lists each gap kind, with the runner output 417ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 813ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 434ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 403ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 337ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 363ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 332ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 404ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 320ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 335ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 403ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3625ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3713ms
     ✓ malformed .mcp.json fails install instead of being overwritten 665ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3806ms
> [bkit] TRUNCATED HERE — 100 lines omitted. Dropped content was NOT read.
       ✓ a run resumed in another host gets a second session row naming that host 659ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 431ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 893ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 334ms
     ✓ aborts a rebase only when one is in progress 391ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 321ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 314ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 785ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 736ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 765ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 393ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 357ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 393ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 337ms
     ✓ skips an error file in the log folder that is a directory 338ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 358ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 374ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 378ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 447ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1130ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 857ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 909ms
     ✓ records ending held and publish false on the workflow-done row 841ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 613ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 675ms
     ✓ an unwritable stats path is logged and never fails the close 640ms
     ✓ appends the completeness row before the workflow-done row 755ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 740ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 830ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1294ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 741ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 706ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 639ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 739ms
     ✓ --number without --outbox is a usage error 755ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 822ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 588ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 342ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2015ms
     ✓ --flush with nothing to record commits and pushes nothing 1040ms
     ✓ --flush carries the named worktree's logs into the dev commit 1893ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2439ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3097ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2702ms
     ✓ closePr titles the PR by the record it carries 2579ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15549ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4445ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4599ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2842ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2644ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2638ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2710ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3246ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3668ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13921ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3818ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3937ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 6545ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3985ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2956ms
     ✓ a close that landed releases the lock 3794ms
     ✓ removes the worktree before it releases the lock 3658ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2679ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2247ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 614ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 327ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 700ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 319ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1935ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2018ms
       ✓ a run closed by workflow-failed keeps no parked copy 1876ms
       ✓ a run closed by workflow-done keeps no parked copy 2081ms
       ✓ a FAILED run gets no row 1927ms
       ✓ a DONE run gets no row 1888ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1775ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 451ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 45061ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 596ms
     ✓ names each net-new and worsened finding in the log and the JSON 383ms
     ✓ fails on a net score rise with no net count change 332ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 337ms
     ✓ treats a net score at or below 0.001 as float noise 355ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 348ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 381ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 335ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 411ms
     ✓ exits 4 on a dropped net field instead of silently passing 348ms
     ✓ exits 4 on no summary instead of silently passing 336ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4337ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1059ms
     ✓ a genuinely new finding fails the gate 852ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 823ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 835ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit ci min-push (44)
     ✓ exits 1 naming the files outside, whatever the commit message says 312ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 710ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 491ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 360ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 394ms
     ✓ refuses a code conflict and aborts the rebase on the spot 375ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 608ms
     ✓ produces byte-identical output to merge=union 589ms
     ✓ restores a trailing newline so the next append starts on its own line 420ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 609ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 670ms
     ✓ refuses a lockfile whose regenerate command fails 342ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 528ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 516ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 357ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 393ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 406ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 570ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 359ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 445ms
       ✓ runs (0) with the landed path count once dev moved 882ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 464ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 677ms
         ✓ compares with origin/dev when local dev is behind it 1090ms
         ✓ names the ref it skipped on when local dev and origin/dev match 520ms
         ✓ errors (2) when --against is given as well 543ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1116ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1643ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2343ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 618ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 805ms
     ✓ --mode=abort pushes when the branch has no open PR 729ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 584ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 495ms
     ✓ --open-pr carries the MCP answer and skips gh 824ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1249ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1238ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2521ms
     ✓ skip-ci HEAD on the replay is refused 881ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2170ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 846ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1575ms
     ✓ a fetch that fails exits 10 739ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 831ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 659ms
     ✓ scan-diff attributes deletion to its old test ins… 675ms
     ✓ scan-diff consumes each moved assertion once and … 738ms
     ✓ scan-diff does not match identical assertions fro… 709ms
     ✓ scan-diff does not match the same leaf test name … 707ms
     ✓ scan-diff does not match a same-named test with d… 907ms
     ✓ scan-diff does not match a same-named test with c… 921ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 793ms
     ✓ --paths with no match exits 1 731ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 553ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1040ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1062ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 802ms
     ✓ scan-diff ignores a removed comment in a test file 755ms
     ✓ scan-diff ignores an assertion moved within the file 785ms
     ✓ scan-diff still reports a removed assertion 743ms
     ✓ scan-diff reports an assertion re-added only outside the test file 706ms
     ✓ scan-diff finds an added pytest mark skip 838ms
     ✓ scan-diff finds an added unittest skip 752ms
     ✓ scan-diff finds an added bare skip call 750ms
     ✓ scan-diff ignores a quoted skip in a documentation file 743ms
     ✓ scan-diff ignores a marker literal in a non-test source file 797ms
     ✓ scan-diff ignores an assertion whose expectation changed 808ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 833ms
     ✓ scan-diff reports a deleted test file 883ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 677ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3468ms
     ✓ publishes local code with a CI running head before bookkeeping 4827ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7230ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5130ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2485ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3325ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1642ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2523ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4002ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2595ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2404ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1543ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1687ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 915ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1517ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1454ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1822ms
     ✓ --merge-docs skips an empty bkit:generate script 1841ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1416ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1936ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2731ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1952ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2285ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2909ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1134ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 513ms
     ✓ exits 10 when the fetch fails 466ms
     ✓ refuses --merge-docs with --head, and an unknown --head 565ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1285ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1464ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1121ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1216ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1224ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1188ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1460ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1763ms
     ✓ a failed install stops ship (16) 1502ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1656ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1641ms
     ✓ exits 10 when the fetch fails 1143ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 907ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2247ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1909ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1705ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 901ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3263ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 559ms
     ✓ reports undeclared and runs nothing with an empty script 524ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 664ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 751ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 535ms
> [bkit] TRUNCATED HERE — 103 lines omitted. Dropped content was NOT read.
   ✓ context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 310ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 447ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8308ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 414ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8265ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 409ms
   ✓ lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout 306ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ opencode: files no agent reads get no authoring advisory 471ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (7 tests) 12580ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 622ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 609ms
> [bkit] TRUNCATED HERE — 612 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1180ms
     ✓ counts files committed since --base 436ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 593ms
     ✓ runs nothing and exits 0 when no file changed 413ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 388ms
> [bkit] TRUNCATED HERE — 56 lines omitted. Dropped content was NOT read.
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

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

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

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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


stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1735ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1505ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1243ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 898ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 21612ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ skips a call made outside the run's worktree 305ms
     ✓ a call launched from a git hook writes no engine-call row 589ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 652ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 401ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 344ms
     ✓ completes missing subagent attribution before a real append 401ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 457ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2465ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 504ms
     ✓ resolves a pending ledger intent after its invocation is stale 553ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 348ms
     ✓ prepares afresh when nothing landed and a foreign row followed 313ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 7994ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1228ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1682ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 357ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1319ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 461ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 440ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (23 tests) 552ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (72 tests) 4716ms
   ✓ pause settlement and live source change (9)
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 494ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 434ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 305ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 413ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 943ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 663ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 1023ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 413ms
(node:50793) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 185ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 532ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 298ms
(node:52086) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:52086) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (85 tests) 134ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 452ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 374ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (80 tests) 154ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 241ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 42ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 28ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (117 tests) 138ms

 Test Files  35 passed (35)
      Tests  3748 passed (3748)
   Start at  18:23:17
   Duration  403.39s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797408712029-63680-a40c5ff7e5c5-OCLzqU/reports/vitest-31060.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797408712029-63680-a40c5ff7e5c5-OCLzqU/reports/bats-Lwywm0 tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 709 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 551 ms
ok 3 refresh drops a file deleted in the index from the build # in 416 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 517 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 224 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 169 ms
ok 7 an absent doc is built from the starter # in 124 ms
ok 8 a doc with one marker stops the run and is not written # in 121 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 115 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 113 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 120 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/plans.js dist/commands/workflow/summary.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 2364 of 4883 lines (200 KB of 408 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
