
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/plans.js dist/commands/workflow/summary.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/plans.js dist/commands/workflow/summary.js docs/capabilities.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 293711ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 874ms
     ✓ install --claude does not write Serena or graphify examples 1221ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1048ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 836ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 813ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 774ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2716ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2842ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3198ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4790ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 5596ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 8093ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1220ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 5857ms
     ✓ an adopted copy of every template survives upgrade and check 6969ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 6501ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 6913ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 2762ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 9692ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4302ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2895ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 4073ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 5898ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 4152ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 4124ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 6435ms
     ✓ branded script migration is idempotent and dry-run writes nothing 6498ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 4451ms
     ✓ a dry-run hook and CI token migration writes nothing 2213ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5367ms
     ✓ a second check-name migration writes nothing 5106ms
     ✓ a dry-run check-name migration writes and moves nothing 2253ms
     ✓ a second Vale migration and a dry run write nothing 5367ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 3738ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3264ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 3771ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2886ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2832ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 3235ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2679ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2610ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2592ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2685ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3413ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 3764ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 3593ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1962ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 516ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 518ms
     ✓ passes -w when the consumer is a pnpm workspace root 519ms
     ✓ starts the package runner for the install and the re-exec 748ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 456ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3663ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 4060ms
     ✓ migrates legacy ownership without changing project text or core ownership 5591ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3922ms
     ✓ previews project document migration without mutating the checkout 3018ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 4246ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2787ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2755ms
     ✓ install names the missing root lint-staged config under its own log prefix 2572ms
     ✓ check names the missing root lint-staged config under its own log prefix 2444ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2133ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2742ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2904ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2758ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2543ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 5161ms
     ✓ upgrade names each retired entry it removed 2676ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2791ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 4937ms
     ✓ upgrade over a contained settings file changes only the retired line 3005ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 2082ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 4320ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 7551ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 3191ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2642ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2383ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2413ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 8870ms
     ✓ area migration runs with no tracker and with adoption declined 5293ms
     ✓ customised local guides forms and project rules survive upgrade 2623ms
     ✓ resolved migration repeats with identical repository bytes 3921ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests) 317616ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 345ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1201ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 331ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 764ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 368ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 301ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 332ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 560ms
       ✓ a new run in the same chat gets its own session row 302ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 489ms
       ✓ workflows start writes a session row with platform unknown when no host is found 507ms
       ✓ a run resumed in another host gets a second session row naming that host 733ms
     ✓ opens the next run after a finished one, and after another workflow's run 313ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 338ms
     ✓ design / plan / build / debug book in the current worktree 343ms
     ✓ --lock-held checks the lock is ours 358ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 306ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 536ms
   ✓ bkit workflows start — resume facts (12)
     ✓ an OPEN decision of an earlier run never resurfaces 337ms
     ✓ openDecision carries the Gate header 309ms
     ✓ openDecision carries the Source changed header 329ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 801ms
     ✓ openDecision gate ignores a Gate line below the header 311ms
     ✓ reads Test attempt from a tests pause 322ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1368ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 404ms
     ✓ aborts a rebase only when one is in progress 627ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 469ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 526ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 387ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1378ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 401ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 337ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 337ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 417ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 320ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 302ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 329ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 315ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 314ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 303ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 443ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 305ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1245ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1383ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 755ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 680ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 750ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 679ms
     ✓ skips an error file in the log folder that is a directory 674ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 646ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 690ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 769ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 378ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 414ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 370ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 356ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 307ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 378ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 376ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 545ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 388ms
     ✓ bkit workflows fail treats an empty --next-step as absent 324ms
     ✓ a debug run in SOAK mode always needs a handover 395ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 885ms
       ✓ counts subagents of an earlier chat the run's session rows name 793ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 830ms
       ✓ records no context block, and still closes, outside a Claude Code session 834ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 904ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 939ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1296ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 944ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 896ms
     ✓ records ending held and publish false on the workflow-done row 948ms
     ✓ defaults the close row to ending done 804ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 902ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 908ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 844ms
     ✓ always writes the telemetry, whatever the runtime 801ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 609ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 743ms
     ✓ an unwritable stats path is logged and never fails the close 761ms
     ✓ appends the completeness row before the workflow-done row 867ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 801ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 886ms
     ✓ writes one completeness row per close 1478ms
     ✓ leaves out the previous run's rows that share a second with this run's start 832ms
     ✓ still closes when the completeness check throws 852ms
     ✓ still closes when the completeness row write throws 917ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1023ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1536ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 878ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 857ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1239ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1147ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1123ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1183ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 940ms
     ✓ --record-step writes the close step's row before workflow-done 692ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 758ms
     ✓ --number without --outbox is a usage error 696ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 877ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 827ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 893ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 919ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 664ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 341ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2101ms
     ✓ --flush with nothing to record commits and pushes nothing 1104ms
     ✓ --flush carries the named worktree's logs into the dev commit 2012ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2265ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2568ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2517ms
     ✓ closePr titles the PR by the record it carries 2563ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15565ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3919ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4493ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2748ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2436ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2649ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2516ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2666ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3879ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14015ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2642ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2940ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3664ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2584ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2526ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2838ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2904ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2887ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2509ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2616ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2314ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3518ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3623ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3629ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2568ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2669ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3743ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3054ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2835ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 815ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 581ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 906ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 767ms
       ✓ --ref, no push → route stop, no message 453ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 619ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2052ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2435ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1932ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2366ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1969ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2037ms
     ✓ --push on dev never carries a row whose references name another feature 2094ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1981ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3573ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1907ms
     ✓ --push commits in the named worktree, not the checkout it runs from 947ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2524ms
     ✓ preserves unlanded file deletions and ledger additions on close 5143ms
     ✓ preserves dirty work and uncertain branch evidence during close 4654ms
     ✓ preserves a local feature ref changed after its cleanup proof 5016ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2616ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2129ms
     ✓ a close that landed releases the lock 3058ms
     ✓ removes the worktree before it releases the lock 2496ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3297ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14556ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4747ms
       ✓ closePr refuses when the PR base is unknown 2456ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2058ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 724ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 339ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 845ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 343ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1115ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 452ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 448ms
     ✓ a second run's record does not let this FID's close commit 499ms
     ✓ record is present after workflows close and before the push 1106ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2197ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1829ms
       ✓ a run closed by workflow-failed keeps no parked copy 1750ms
       ✓ a run closed by workflow-done keeps no parked copy 1951ms
       ✓ a FAILED run gets no row 2093ms
       ✓ a DONE run gets no row 1965ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1891ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 434ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 396ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 784ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 634ms
     ✓ puts each --line after the summary, in flag order 660ms
     ✓ --summary prints the file and keeps a copy in --outbox 688ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 598ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 489ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 321ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1102ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 325373ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2585ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 101341ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1207ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1051ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1003ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1428ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1463ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2262ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1190ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 760ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 531ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 815ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 806ms
     ✓ design installs dependencies like build and debug 864ms
     ✓ plan installs dependencies like build and debug 852ms
     ✓ design stops on a failed install (5) 805ms
     ✓ plan stops on a failed install (5) 811ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 743ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1058ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 799ms
     ✓ reports a package manager that could not run (127) apart from a failed install 987ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2178ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3904ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3969ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2867ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2450ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2350ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3074ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2488ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1690ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1967ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2084ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1918ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2790ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2764ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2483ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2758ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2762ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2569ms
     ✓ build: a leftover in a path with a space is set aside 2817ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2154ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1958ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2482ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2491ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2259ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2383ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2416ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1931ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2145ms
     ✓ build: restoring a file over a fully saved directory succeeds 2025ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1746ms
     ✓ build: saves an ignored submodule commit alone 3784ms
     ✓ build: saves an ignored submodule commit beside a source edit 3606ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4095ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2952ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3028ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1754ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1599ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2058ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1836ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2509ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2134ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2236ms
     ✓ build: honors a stable excludes file with different case in the config 2258ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1483ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2387ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2280ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2630ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1959ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1995ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3687ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1929ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2286ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2171ms
     ✓ build: a submodule with a changed commit survives resume 3869ms
     ✓ build: a submodule with an inner edit survives resume 3361ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2435ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2654ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2143ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2174ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2462ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 482ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1910ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2116ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2016ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2580ms
     ✓ commits leftovers when a copy entry points outside the checkout 2091ms
     ✓ never commits the entries setup copies in from the main checkout 2112ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2210ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1248ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1202ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1260ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1249ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1288ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1379ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1276ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1527ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1751ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 707ms
     ✓ leaves a clean worktree's history alone 2030ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1972ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2705ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2407ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2379ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2569ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 469ms
     ✓ refuses a code conflict and aborts the rebase on the spot 487ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 674ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 460ms
     ✓ produces byte-identical output to merge=union 1038ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 724ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 907ms
     ✓ refuses a lockfile whose regenerate command fails 674ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1167ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 946ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 601ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 620ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 747ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 949ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 552ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 624ms
       ✓ runs (0) with the landed path count once dev moved 1168ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 559ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 827ms
         ✓ compares with origin/dev when local dev is behind it 1097ms
         ✓ names the ref it skipped on when local dev and origin/dev match 695ms
         ✓ errors (2) when --against is given as well 594ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1087ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1687ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2659ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 638ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 900ms
     ✓ --mode=abort pushes when the branch has no open PR 929ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 740ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 625ms
     ✓ --open-pr carries the MCP answer and skips gh 844ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1225ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1407ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2894ms
     ✓ skip-ci HEAD on the replay is refused 905ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2301ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 922ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1393ms
     ✓ a fetch that fails exits 10 595ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 711ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 626ms
     ✓ scan-diff attributes deletion to its old test ins… 679ms
     ✓ scan-diff consumes each moved assertion once and … 791ms
     ✓ scan-diff does not match identical assertions fro… 778ms
     ✓ scan-diff does not match the same leaf test name … 815ms
     ✓ scan-diff does not match a same-named test with d… 781ms
     ✓ scan-diff does not match a same-named test with c… 787ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 699ms
     ✓ --paths with no match exits 1 643ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 496ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 922ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 996ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 775ms
     ✓ scan-diff ignores a removed comment in a test file 664ms
     ✓ scan-diff ignores an assertion moved within the file 734ms
     ✓ scan-diff still reports a removed assertion 697ms
     ✓ scan-diff reports an assertion re-added only outside the test file 780ms
     ✓ scan-diff finds an added pytest mark skip 803ms
     ✓ scan-diff finds an added unittest skip 686ms
     ✓ scan-diff finds an added bare skip call 646ms
     ✓ scan-diff ignores a quoted skip in a documentation file 729ms
     ✓ scan-diff ignores a marker literal in a non-test source file 716ms
     ✓ scan-diff ignores an assertion whose expectation changed 692ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 687ms
     ✓ scan-diff reports a deleted test file 691ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 573ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3448ms
     ✓ publishes local code with a CI running head before bookkeeping 3791ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5220ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3370ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2374ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2745ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1556ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1751ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2672ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1584ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1581ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1013ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1192ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 560ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1565ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1535ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1531ms
     ✓ --merge-docs skips an empty bkit:generate script 1467ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1125ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1425ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1977ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1382ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1711ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2144ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1270ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 615ms
     ✓ exits 10 when the fetch fails 550ms
     ✓ refuses --merge-docs with --head, and an unknown --head 600ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1454ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1430ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1231ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1319ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1288ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1322ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1009ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1282ms
     ✓ a failed install stops ship (16) 1116ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1164ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1286ms
     ✓ exits 10 when the fetch fails 924ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 654ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2310ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1760ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1974ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1086ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3313ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 547ms
     ✓ reports undeclared and runs nothing with an empty script 531ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 737ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 891ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 617ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ requires the recorded local test artifact when capture is derived 338ms
     ✓ requires local evidence for the Build producer named by its clamp log 584ms
     ✓ finishes a CI round only with its own failed job count 415ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 394ms
     ✓ carries extra fields, parsed as JSON when they are JSON 334ms
     ✓ reports a failed commit with exit 8 without writing the row 451ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 362ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 321ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 507ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 501ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 305ms
     ✓ fails a run-tests row missing its scope, and an empty scope 474ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 311ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 498ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 677ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 429ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 408ms
     ✓ a step that is not a code step never runs bkit:generate 422ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 949ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 988ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 961ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 704ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 862ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 957ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 679ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 804ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 648ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 854ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 713ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 787ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 697ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 901ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 542ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 966ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 369ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 394ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 348ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 104779ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 981ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 446ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 469ms
     ✓ explicit `bkit help` prints the same usage and exits 0 501ms
     ✓ `bkit check --claude` (stray module flag) errors 492ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 500ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1045ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1172ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2739ms
     ✓ vitest — with no report path the test file is left as it was 1382ms
     ✓ a run naming files of two kinds is refused as a usage error 686ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 892ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1033ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 597ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 698ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30937ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 139534ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1695ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2833ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2292ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3535ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5709ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2615ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1370ms
     ✓ uses tested on a local formal row with no source discriminator 3384ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4903ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6609ms
     ✓ diagnostic comparison runs each unchanged failed file once 1925ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1592ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 963ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1280ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1859ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2870ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1440ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5346ms
     ✓ does not attribute a later report generation to the original suite 2454ms
     ✓ compares distinct classes in one file with one runner invocation 2634ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 6892ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1965ms
     ✓ keeps gate generations separate across resume and reused log retries 4101ms
     ✓ recognizes passing reports and custom logs by captured provenance 2455ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 800ms
     ✓ a failing file absent at the base commit is the branch's 460ms
     ✓ an undeclared bkit:test:file reads unknown 371ms
     ✓ a failed base install reads unknown and removes the worktree 497ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 641ms
     ✓ copies the worktreeCopy entries into the base checkout 642ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 3682ms
     ✓ a pull_request-event CI run at the base sha does not settle none 703ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 686ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 642ms
     ✓ the base test run does not inherit the hooks-off git config 648ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 841ms
     ✓ a CI selection keeps the failed job names, capstone left out 394ms
     ✓ filters branch and PR discovery by configured workflow and exact head 425ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 980ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 924ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 864ms
     ✓ checks the named repository base and fails closed on missing evidence 382ms
     ✓ rejects MCP capstone jobs belonging to another run 376ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 357ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 400ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 562ms
     ✓ a failed re-trigger push names the cause in the log 343ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 682ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1156ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 546ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 317ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 423ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 436ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 574ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 604ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 673ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 664ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 457ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1348ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 378ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 443ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 332ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 354ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 353ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 347ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 362ms
> [bkit] TRUNCATED HERE — 76 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 655ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3188ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1115ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 797ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 335ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 762ms
     ✓ numbers runs within the workflow's active run and per step 763ms
     ✓ tests run --file records the tested snapshot on its test-run row 320ms
     ✓ a FAIL test-run row records each failing case as file and name 340ms
     ✓ a PASS test-run row records no failed tests 789ms
     ✓ preserves the formal result when local evidence capture is unavailable 899ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 931ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 790ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1013ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 701ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 483ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 478ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 472ms
     ✓ a deleted file that no file mentions passes and the log says so 335ms
     ✓ a failed importer search runs the whole check 453ms
     ✓ --changed-since=feature-base starts at the feature's start commit 538ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 415ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 328ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 336ms
     ✓ a failing required push gate leaves the failed marker 303ms
     ✓ uncommitted code blocks the receipt until it is committed 540ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 334ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 307ms
     ✓ a file that fails to load is a red of kind red-not-loaded 350ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 336ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 485ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 696ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 792ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 338ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 342ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 478ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 479ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 472ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 359ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 468ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 321ms
     ✓ green: lists each gap kind, with the runner output 328ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 625ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 348ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 327ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3257ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 842ms
     ✓ a genuinely new finding fails the gate 649ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 629ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 618ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 433ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 396ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 412ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 349ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 981ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1112ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 806ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 920ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 945ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 567ms
     ✓ runs the full gate for replayed debug code 696ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1033ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 910ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 907ms
     ✓ a push that fails without a server answer is returned once, never retried 755ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1149ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 806ms
     ✓ lands from a clone whose fetch refspec omits dev 942ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1066ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 24514ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1750ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1651ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1782ms
     ✓ does not fall back through a malformed later success receipt 973ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 570ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 677ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 719ms
     ✓ a gate that has not finished leaves no failed receipt 488ms
     ✓ the restore step leaves another worktree's .failed file alone 478ms
     ✓ a pending attempt whose process is gone is not treated as running 1905ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1710ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 420ms
     ✓ does not record a committed tree 409ms
     ✓ records no proof for a failed gate or lighter gate 711ms
     ✓ requires integration proof when integration is declared 862ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1445ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3329ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2304ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 865ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 962ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 756ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2017ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 856ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 900ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1985ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (7 tests) 10918ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 567ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 533ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 10592ms
   ✓ bkit doctor — integration (8)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 447ms
     ✓ writes zero files (purely read-only — write-set assertion) 458ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 464ms
     ✓ reports opencode as absent when .opencode/ does not exist 471ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 578ms
     ✓ counts files committed since --base 442ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 628ms
     ✓ runs nothing and exits 0 when no file changed 365ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 388ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 541ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 824ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 334ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 7947ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 364ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1163ms
     ✓ a refused dev push is logged, never fails the close 1149ms
     ✓ an unreachable remote is logged, never fails the close 406ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 13177ms
   ✓ bkit fids parse --prompt-file (68)
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 4758ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1331ms
     ✓ runGit names ENOBUFS when output passes the limit 720ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 694ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 584ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (50 tests) 2766ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 4162ms
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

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
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 366ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 425ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 413ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 343ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 403ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 464ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 406ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 444ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 347ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 323ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 348ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 407ms
     ✓ .husky/pre-push: a gate fails → no disk prune 398ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 388ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 360ms
     ✓ a stale register stops the push before any gate runs 342ms
     ✓ bkit check fails → the push stops before any gate runs 334ms
     ✓ the dependency audit runs before any gate, when its script is present 421ms
     ✓ no dependency-audit script → skipped, the gates still run 351ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 522ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 469ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 529ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 471ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 593ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 516ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 641ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 566ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 769ms
     ✓ branch with no open PR → no check, push goes on 427ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 438ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 538ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 574ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 800ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 336ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 330ms
     ✓ untrusted .envrc still prints the direnv allow line 331ms
     ✓ no .envrc → no direnv call 539ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1358ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1506ms
     ✓ base fetch fails → warns, gates run 1873ms
     ✓ dev push → no PR lookup 1448ms
     ✓ min push of a conflicting PR → blocked 1970ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 639ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3039ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1154ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 973ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 560ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 436ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 351ms
     ✓ a log under the outbox is named main-checkout relative in the record 369ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 991ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 355ms
     ✓ numbers runs within the workflow's active run and per step 1014ms
     ✓ tests run --file records the tested snapshot on its test-run row 425ms
     ✓ a FAIL test-run row records each failing case as file and name 446ms
     ✓ a PASS test-run row records no failed tests 1093ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 403ms
     ✓ preserves the formal result when local evidence capture is unavailable 1212ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1429ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1039ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1213ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 896ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 518ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 574ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 604ms
     ✓ a deleted file that no file mentions passes and the log says so 469ms
     ✓ a failed importer search runs the whole check 655ms
     ✓ --changed-since=feature-base starts at the feature's start commit 685ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 515ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 360ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 412ms
     ✓ a failing required push gate leaves the failed marker 373ms
     ✓ uncommitted code blocks the receipt until it is committed 640ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 413ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 358ms
     ✓ a file that fails to load is a red of kind red-not-loaded 374ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 358ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 577ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 809ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 885ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 358ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 406ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 523ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 518ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 496ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 587ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 332ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 563ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 383ms
     ✓ green: lists each gap kind, with the runner output 410ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 888ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 384ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 567ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 462ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 410ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 307ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 384ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 345ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 321ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 364ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3845ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3736ms
     ✓ malformed .mcp.json fails install instead of being overwritten 673ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3339ms
> [bkit] TRUNCATED HERE — 105 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 419ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1003ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 357ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 333ms
     ✓ aborts a rebase only when one is in progress 470ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 380ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 415ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 870ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 796ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 703ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 362ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 321ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 314ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 364ms
     ✓ skips an error file in the log folder that is a directory 341ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 336ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 384ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 373ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 326ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 784ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 512ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 549ms
     ✓ records ending held and publish false on the workflow-done row 546ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 377ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 433ms
     ✓ an unwritable stats path is logged and never fails the close 485ms
     ✓ appends the completeness row before the workflow-done row 495ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 474ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 562ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 802ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 468ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 500ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 442ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 574ms
     ✓ --number without --outbox is a usage error 481ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 677ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 672ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 463ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1463ms
     ✓ --flush with nothing to record commits and pushes nothing 890ms
     ✓ --flush carries the named worktree's logs into the dev commit 1775ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2261ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2654ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2386ms
     ✓ closePr titles the PR by the record it carries 2311ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14859ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3908ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4421ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2470ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2290ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2393ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2394ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2716ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3545ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13751ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2660ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2754ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4422ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2430ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1912ms
     ✓ a close that landed releases the lock 2395ms
     ✓ removes the worktree before it releases the lock 2318ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2308ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1854ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 631ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 724ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 321ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2027ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1904ms
       ✓ a run closed by workflow-failed keeps no parked copy 1736ms
       ✓ a run closed by workflow-done keeps no parked copy 1717ms
       ✓ a FAILED run gets no row 1771ms
       ✓ a DONE run gets no row 1731ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1649ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 388ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
   ✓ retry log › two processes appending at once never interleave lines 318ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 452ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8300ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 342ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8270ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 359ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 464ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 426ms
     ✓ refuses a code conflict and aborts the rebase on the spot 400ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 566ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 321ms
     ✓ produces byte-identical output to merge=union 792ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 507ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 706ms
     ✓ refuses a lockfile whose regenerate command fails 411ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 717ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 681ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 422ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 428ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 560ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 690ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 437ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 347ms
       ✓ runs (0) with the landed path count once dev moved 615ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 375ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 461ms
         ✓ compares with origin/dev when local dev is behind it 700ms
         ✓ names the ref it skipped on when local dev and origin/dev match 412ms
         ✓ errors (2) when --against is given as well 352ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 782ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1075ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1517ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 410ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 631ms
     ✓ --mode=abort pushes when the branch has no open PR 516ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 417ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 354ms
     ✓ --open-pr carries the MCP answer and skips gh 500ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 983ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1032ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2000ms
     ✓ skip-ci HEAD on the replay is refused 647ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1904ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 683ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1060ms
     ✓ a fetch that fails exits 10 499ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 696ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 846ms
     ✓ scan-diff attributes deletion to its old test ins… 884ms
     ✓ scan-diff consumes each moved assertion once and … 726ms
     ✓ scan-diff does not match identical assertions fro… 692ms
     ✓ scan-diff does not match the same leaf test name … 769ms
     ✓ scan-diff does not match a same-named test with d… 727ms
     ✓ scan-diff does not match a same-named test with c… 711ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 726ms
     ✓ --paths with no match exits 1 628ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 520ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 945ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 983ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 679ms
     ✓ scan-diff ignores a removed comment in a test file 647ms
     ✓ scan-diff ignores an assertion moved within the file 664ms
     ✓ scan-diff still reports a removed assertion 694ms
     ✓ scan-diff reports an assertion re-added only outside the test file 694ms
     ✓ scan-diff finds an added pytest mark skip 724ms
     ✓ scan-diff finds an added unittest skip 639ms
     ✓ scan-diff finds an added bare skip call 630ms
     ✓ scan-diff ignores a quoted skip in a documentation file 723ms
     ✓ scan-diff ignores a marker literal in a non-test source file 662ms
     ✓ scan-diff ignores an assertion whose expectation changed 713ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 721ms
     ✓ scan-diff reports a deleted test file 682ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 493ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2936ms
     ✓ publishes local code with a CI running head before bookkeeping 3421ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4540ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3049ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1958ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2488ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1359ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1566ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2349ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1589ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1690ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1028ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1162ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 690ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1474ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1418ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1224ms
     ✓ --merge-docs skips an empty bkit:generate script 1067ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 933ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1293ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1696ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1127ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1457ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1865ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1298ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 629ms
     ✓ exits 10 when the fetch fails 576ms
     ✓ refuses --merge-docs with --head, and an unknown --head 632ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1460ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1386ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1315ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1224ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1371ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1256ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 942ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1223ms
     ✓ a failed install stops ship (16) 1039ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1081ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1039ms
     ✓ exits 10 when the fetch fails 741ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 579ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2265ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1718ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1529ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 890ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2966ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 556ms
     ✓ reports undeclared and runs nothing with an empty script 544ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 687ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 810ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 555ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 964ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 337ms
     ✓ stops the step when the command crashed or was misused 516ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 44457ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 537ms
     ✓ names each net-new and worsened finding in the log and the JSON 373ms
     ✓ fails on a net score rise with no net count change 330ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 332ms
     ✓ treats a net score at or below 0.001 as float noise 316ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 355ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 352ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 361ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 330ms
     ✓ exits 4 on a dropped net field instead of silently passing 347ms
     ✓ exits 4 on no summary instead of silently passing 379ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4288ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1197ms
     ✓ a genuinely new finding fails the gate 817ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 741ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 917ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 531ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 534ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 363ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 310ms
> [bkit] TRUNCATED HERE — 208 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 580 lines omitted. Dropped content was NOT read.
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > deletes markered-text file when stripping leaves only whitespace
[bkit-uninstall-test] delete (empty after strip): AGENTS.md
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > preserves markered-text file when no bkit markers present (100% consumer)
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1732ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1264ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 913ms
(node:81109) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (26 tests) 1464ms
   ✓ plan review summary and unreviewed listing (12)
     ✓ plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative 389ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 466ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 431ms
(node:84353) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:84353) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (85 tests) 136ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 393ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 583ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 170ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 298ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 252ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 456ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 375ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (80 tests) 148ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 40ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (121 tests) 152ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 33ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 23727ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 336ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 326ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 421ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 436ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 347ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 898ms
     ✓ counts files committed since --base 523ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 767ms
     ✓ runs nothing and exits 0 when no file changed 414ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 443ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 637ms
     ✓ runs the --fallback gate even when no file changed, as it did before 660ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 435ms
     ✓ exits 4 when the gate could not run 627ms
     ✓ changed-since exits 81 with the holder read from the status file 631ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 657ms
     ✓ exits 1 when the gate exits 75 and writes no status file 703ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 679ms
     ✓ tests changed prints the waiting-for-room note while it waits 667ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1517ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 2106ms
     ✓ lists a file the subagent committed after the last step-done commit 670ms
     ✓ lists the same file when it is left uncommitted 547ms
     ✓ leaves out a file only the previous step's own commit touched 738ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 648ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 894ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 899ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1013ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 974ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 20981ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 673ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 735ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 434ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 362ms
     ✓ completes missing subagent attribution before a real append 394ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 455ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2409ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 545ms
     ✓ resolves a pending ledger intent after its invocation is stale 517ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 348ms
     ✓ prepares afresh when nothing landed and a foreign row followed 352ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 8505ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1183ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1119ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 901ms

 Test Files  34 passed (34)
      Tests  3751 passed (3751)
   Start at  22:17:13
   Duration  340.48s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797422851632-40394-478f2f3d609b-TVOc0J/reports/vitest-41203.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797422851632-40394-478f2f3d609b-TVOc0J/reports/bats-5dPXeU tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 681 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 488 ms
ok 3 refresh drops a file deleted in the index from the build # in 368 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 530 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 235 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 162 ms
ok 7 an absent doc is built from the starter # in 124 ms
ok 8 a doc with one marker stops the run and is not written # in 128 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 126 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 119 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 120 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/plans.js dist/commands/workflow/summary.js docs/capabilities.md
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
> [bkit] TRUNCATED — kept 2310 of 4706 lines (193 KB of 392 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
