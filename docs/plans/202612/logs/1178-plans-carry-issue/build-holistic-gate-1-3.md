
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1178-plans-carry-issue
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .bkit/core/docs/templates/bkit-plan.md .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/prompts/bkit-plan-generate.md .bkit/core/prompts/bkit-plan-review-1.md .bkit/core/prompts/bkit-plan-review-2.md .bkit/core/prompts/bkit-plan-scope-check.md .bkit/core/prompts/bkit-plan-update.md .bkit/instructions.md .bkit/version .claude/agents/bkit-plan-generate.md .claude/agents/bkit-plan-review-1.md .claude/agents/bkit-plan-review-2.md .claude/agents/bkit-plan-scope-check.md .claude/agents/bkit-plan-update.md .codex/agents/bkit-plan-generate.toml .codex/agents/bkit-plan-review-1.toml .codex/agents/bkit-plan-review-2.toml .codex/agents/bkit-plan-scope-check.toml .codex/agents/bkit-plan-update.toml .cursor/agents/bkit-plan-generate.md .cursor/agents/bkit-plan-review-1.md .cursor/agents/bkit-plan-review-2.md .cursor/agents/bkit-plan-scope-check.md .cursor/agents/bkit-plan-update.md .opencode/agents/bkit-plan-generate.md .opencode/agents/bkit-plan-review-1.md .opencode/agents/bkit-plan-review-2.md .opencode/agents/bkit-plan-scope-check.md .opencode/agents/bkit-plan-update.md dist/commands/workflow/ledgers.js docs/templates/bkit-plan.md scripts/gate/bkit-text-ceiling.json


[bkit:gate:changed] related: vitest related --run --passWithNoTests .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .bkit/core/docs/templates/bkit-plan.md .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/prompts/bkit-plan-generate.md .bkit/core/prompts/bkit-plan-review-1.md .bkit/core/prompts/bkit-plan-review-2.md .bkit/core/prompts/bkit-plan-scope-check.md .bkit/core/prompts/bkit-plan-update.md .bkit/instructions.md .bkit/version .claude/agents/bkit-plan-generate.md .claude/agents/bkit-plan-review-1.md .claude/agents/bkit-plan-review-2.md .claude/agents/bkit-plan-scope-check.md .claude/agents/bkit-plan-update.md .codex/agents/bkit-plan-generate.toml .codex/agents/bkit-plan-review-1.toml .codex/agents/bkit-plan-review-2.toml .codex/agents/bkit-plan-scope-check.toml .codex/agents/bkit-plan-update.toml .cursor/agents/bkit-plan-generate.md .cursor/agents/bkit-plan-review-1.md .cursor/agents/bkit-plan-review-2.md .cursor/agents/bkit-plan-scope-check.md .cursor/agents/bkit-plan-update.md .opencode/agents/bkit-plan-generate.md .opencode/agents/bkit-plan-review-1.md .opencode/agents/bkit-plan-review-2.md .opencode/agents/bkit-plan-scope-check.md .opencode/agents/bkit-plan-update.md dist/commands/workflow/ledgers.js docs/templates/bkit-plan.md scripts/gate/bkit-text-ceiling.json

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1178-plans-carry-issue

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

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (53 tests) 172938ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 2242ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2677ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2393ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 3896ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 6686ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2751ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1476ms
     ✓ uses tested on a local formal row with no source discriminator 4386ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 7707ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4802ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6947ms
     ✓ diagnostic comparison runs each unchanged failed file once 2056ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1952ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1190ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1824ms
     ✓ cannot verify a comparison when the runner edits the tracked source 2004ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3714ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2129ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 7606ms
     ✓ does not attribute a later report generation to the original suite 3226ms
     ✓ compares distinct classes in one file with one runner invocation 3111ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 9079ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2024ms
     ✓ keeps gate generations separate across resume and reused log retries 4262ms
     ✓ recognizes passing reports and custom logs by captured provenance 2504ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 8262ms
     ✓ rejects source edits and unsafe generated output claims 11682ms
     ✓ invalidates passing observations when source or capture changes during comparison 7172ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1192ms
     ✓ a failing file absent at the base commit is the branch's 682ms
     ✓ an undeclared bkit:test:file reads unknown 759ms
     ✓ a failed base install reads unknown and removes the worktree 739ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 885ms
     ✓ copies the worktreeCopy entries into the base checkout 909ms
     ✓ no origin/dev ref reads unknown 492ms
     ✓ a base file run that writes no report reads unknown 866ms
     ✓ a passing CI run at the exact base sha settles none without a local run 572ms
     ✓ a CI run that cannot settle the base falls back to the local run 5153ms
     ✓ a pull_request-event CI run at the base sha does not settle none 958ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 753ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 720ms
     ✓ the base test run does not inherit the hooks-off git config 657ms
     ✓ adopt follows the run's runtimeWorktrees 1433ms
     ✓ worktreeInstall off reads unknown 349ms
     ✓ preserves pinned plain base numbers and nested-report case order 3588ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 4104ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 9950ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 5881ms
     ✓ refuses to overwrite a symlink target at --out 4843ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 2283ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 4881ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 295072ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 778ms
     ✓ install --claude does not write Serena or graphify examples 1819ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 703ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 696ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 827ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 688ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2382ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2864ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3118ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4536ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4230ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 5325ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1126ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3924ms
     ✓ an adopted copy of every template survives upgrade and check 3854ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4168ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4064ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1605ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6469ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4081ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2584ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 4384ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 5937ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 3765ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 3766ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 8422ms
     ✓ branded script migration is idempotent and dry-run writes nothing 5854ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 3893ms
     ✓ a dry-run hook and CI token migration writes nothing 2378ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5743ms
     ✓ a second check-name migration writes nothing 5313ms
     ✓ a dry-run check-name migration writes and moves nothing 2524ms
     ✓ a second Vale migration and a dry run write nothing 5418ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 4330ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3992ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 4338ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 3488ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2277ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2332ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2410ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2321ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2878ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 3081ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3502ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 4175ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 4019ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2750ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 675ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 630ms
     ✓ passes -w when the consumer is a pnpm workspace root 598ms
     ✓ starts the package runner for the install and the re-exec 1085ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 509ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 4516ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 5079ms
     ✓ migrates legacy ownership without changing project text or core ownership 7195ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 4550ms
     ✓ previews project document migration without mutating the checkout 2326ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 4268ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 4585ms
     ✓ upgrade names the missing root lint-staged config with the copy command 3590ms
     ✓ install names the missing root lint-staged config under its own log prefix 2887ms
     ✓ check names the missing root lint-staged config under its own log prefix 3764ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 3986ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 4504ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 3425ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 4549ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 3463ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 7160ms
     ✓ upgrade names each retired entry it removed 3116ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 3883ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 5938ms
     ✓ upgrade over a contained settings file changes only the retired line 3088ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 2409ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3943ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 6615ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 2720ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2598ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2465ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2361ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 9210ms
     ✓ area migration runs with no tracker and with adoption declined 4612ms
     ✓ customised local guides forms and project rules survive upgrade 2339ms
     ✓ resolved migration repeats with identical repository bytes 3242ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (253 tests) 349602ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1727ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 432ms
     ✓ --lock-held checks the lock is ours 308ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 339ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 430ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 311ms
   ✓ bkit workflows fail (48)
     ✓ writes workflow-failed, releases its lock, and reports no handover 503ms
     ✓ writes no row when status.jsonl does not exist 398ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 308ms
     ✓ aborts a rebase only when one is in progress 757ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 646ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 829ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 512ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1588ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 461ms
     ✓ --max-exceeded says a handover is due without any sentinel 420ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 348ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 449ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 308ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 310ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 354ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1047ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 932ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 470ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 537ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 609ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 536ms
     ✓ skips an error file in the log folder that is a directory 469ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 549ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 612ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 675ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 327ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 463ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 386ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 517ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 388ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 444ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 440ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 386ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 530ms
       ✓ counts subagents of an earlier chat the run's session rows name 591ms
       ✓ records no context block, and still closes, outside a Claude Code session 628ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 569ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 536ms
     ✓ records ending held and publish false on the workflow-done row 565ms
     ✓ defaults the close row to ending done 510ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 544ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 556ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 577ms
     ✓ always writes the telemetry, whatever the runtime 499ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 477ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 560ms
     ✓ an unwritable stats path is logged and never fails the close 531ms
     ✓ appends the completeness row before the workflow-done row 625ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 616ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 632ms
     ✓ writes one completeness row per close 972ms
     ✓ leaves out the previous run's rows that share a second with this run's start 495ms
     ✓ still closes when the completeness check throws 587ms
     ✓ still closes when the completeness row write throws 581ms
     ✓ ship: run.pr, size of the squash commit, and coverage 644ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 972ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 760ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 555ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 748ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 767ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 811ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 790ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1006ms
     ✓ --record-step writes the close step's row before workflow-done 598ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 721ms
     ✓ --number without --outbox is a usage error 646ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 987ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 914ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 902ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1105ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 716ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 346ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 353ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2385ms
     ✓ --flush with nothing to record commits and pushes nothing 1268ms
     ✓ --flush carries the named worktree's logs into the dev commit 2674ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2957ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3521ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3524ms
     ✓ closePr titles the PR by the record it carries 3217ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 18114ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5304ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5296ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3590ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3338ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3389ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3388ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3735ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5046ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15394ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3348ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3474ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4762ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3360ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3748ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 4006ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 4104ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 4000ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3714ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 4461ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3703ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 5083ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 6697ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 6731ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 5480ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 6320ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 6263ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 4943ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 4237ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1324ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 1232ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1447ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1032ms
       ✓ --ref, no push → route stop, no message 590ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1517ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 4045ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3775ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2626ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3277ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2622ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2485ms
     ✓ --push on dev never carries a row whose references name another feature 2357ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2018ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3707ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2217ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1025ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2108ms
     ✓ preserves unlanded file deletions and ledger additions on close 4112ms
     ✓ preserves dirty work and uncertain branch evidence during close 3871ms
     ✓ preserves a local feature ref changed after its cleanup proof 3901ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2197ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1672ms
     ✓ a close that landed releases the lock 2083ms
     ✓ removes the worktree before it releases the lock 2119ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3054ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14725ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4564ms
       ✓ closePr refuses when the PR base is unknown 2526ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1607ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 629ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 333ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 907ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 397ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 356ms
     ✓ a second run's record does not let this FID's close commit 478ms
     ✓ record is present after workflows close and before the push 843ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1833ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1955ms
       ✓ a run closed by workflow-failed keeps no parked copy 2371ms
       ✓ a run closed by workflow-done keeps no parked copy 1917ms
       ✓ a FAILED run gets no row 1925ms
       ✓ a DONE run gets no row 2578ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2402ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 365ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 314ms
     ✓ a run with no issue holds the prompt alone 366ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 630ms
     ✓ --plan is appended when the file exists and skipped when it does not 405ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 576ms
     ✓ a missing prompt file exits 13 303ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 356ms
     ✓ a grill file that was never appended is appended once, after a blank line 339ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 896ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 642ms
     ✓ puts each --line after the summary, in flag order 685ms
     ✓ --summary prints the file and keeps a copy in --outbox 647ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 658ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 314ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (320 tests) 379116ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 445ms
     ✓ rejects missing explicit and ambiguous existing branch selections 658ms
   ✓ branches rebase: classification (32)
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 435ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 847ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 722ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 504ms
     ✓ a refused --continue carries git's own reason 610ms
     ✓ --file records nothing for a refused rebase 620ms
     ✓ refuses a code conflict and aborts the rebase on the spot 516ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1039ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 503ms
     ✓ produces byte-identical output to merge=union 1216ms
     ✓ restores a trailing newline so the next append starts on its own line 954ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 857ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 953ms
     ✓ refuses a union that leaves a line which is not JSON 741ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1024ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1450ms
     ✓ refuses a lockfile whose regenerate command fails 895ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1227ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1069ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 985ms
     ✓ refuses and aborts when both sides changed the hand-written region 583ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 663ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 825ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1098ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 596ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 752ms
     ✓ refuses and aborts when a side deleted the install record 820ms
     ✓ refuses a conflicted doc the repo's script does not list 648ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 539ms
     ✓ removes a stale sentinel when the rebase succeeds 868ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1243ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1155ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1215ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1134ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 710ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 843ms
     ✓ refuses another feature's plan log and names the rule in the reason 500ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 506ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 695ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 676ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 436ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 682ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 574ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 706ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 484ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 736ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 760ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 854ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1064ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 388ms
       ✓ skips (12) with no anchor 381ms
       ✓ skips (12) when the base is unreachable in this clone 490ms
       ✓ skips (12) when nothing landed since the base 450ms
       ✓ runs (0) with the landed path count once dev moved 820ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 503ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1022ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 626ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 729ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1241ms
     ✓ runs exactly one git push 1114ms
     ✓ --set-upstream records the upstream 989ms
     ✓ refuses with no branch checked out 616ms
     ✓ --mode=dev refuses a feature checkout 596ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1600ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2264ms
     ✓ --require-ci pushes as-is when dev has not moved 968ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1732ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2611ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 652ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 969ms
     ✓ --mode=abort pushes when the branch has no open PR 1293ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1147ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 672ms
     ✓ --open-pr carries the MCP answer and skips gh 739ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1219ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1566ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3407ms
     ✓ skip-ci HEAD on the replay is refused 979ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2945ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1117ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1498ms
     ✓ a fetch that fails exits 10 614ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 832ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 841ms
     ✓ scan-diff attributes deletion to its old test ins… 906ms
     ✓ scan-diff consumes each moved assertion once and … 818ms
     ✓ scan-diff does not match identical assertions fro… 892ms
     ✓ scan-diff does not match the same leaf test name … 814ms
     ✓ scan-diff does not match a same-named test with d… 820ms
     ✓ scan-diff does not match a same-named test with c… 871ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 813ms
     ✓ --paths with no match exits 1 706ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 594ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 996ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1094ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 926ms
     ✓ scan-diff ignores a removed comment in a test file 789ms
     ✓ scan-diff ignores an assertion moved within the file 892ms
     ✓ scan-diff still reports a removed assertion 840ms
     ✓ scan-diff reports an assertion re-added only outside the test file 767ms
     ✓ scan-diff finds an added pytest mark skip 846ms
     ✓ scan-diff finds an added unittest skip 826ms
     ✓ scan-diff finds an added bare skip call 1101ms
     ✓ scan-diff ignores a quoted skip in a documentation file 961ms
     ✓ scan-diff ignores a marker literal in a non-test source file 737ms
     ✓ scan-diff ignores an assertion whose expectation changed 646ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 646ms
     ✓ scan-diff reports a deleted test file 605ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 477ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4608ms
     ✓ publishes local code with a CI running head before bookkeeping 6046ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6555ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4111ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 4635ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4368ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2726ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 4624ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 5485ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 2585ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2710ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2983ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1833ms
     ✓ --merge-docs skips an empty bkit:generate script 1648ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1482ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2157ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2519ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1841ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1804ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2184ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1300ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 646ms
     ✓ exits 10 when the fetch fails 575ms
     ✓ refuses --merge-docs with --head, and an unknown --head 542ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1270ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1386ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 1124ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 545ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 902ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1283ms
     ✓ a failed install stops ship (16) 1407ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 998ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 934ms
     ✓ exits 10 when the fetch fails 747ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 551ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2445ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2180ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1761ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1107ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4051ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 938ms
     ✓ reports undeclared and runs nothing with an empty script 943ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1152ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1375ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1042ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 812ms
     ✓ finishes validated CI evidence rounds without local clamp records 371ms
     ✓ finishes a CI round only with its own failed job count 434ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 305ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 392ms
     ✓ reports a failed commit with exit 8 without writing the row 534ms
     ✓ a failed commit leaves no row staged in the index 348ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 549ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 476ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 554ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 317ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 745ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 361ms
     ✓ --ref reads the status file as committed on that ref, not from disk 402ms
     ✓ --ref exits 3 when the ref does not carry the status file 418ms
     ✓ fails on a placeholder left in the artifact 311ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 326ms
   ✓ bkit steps finish (30)
     ✓ --commit=auto never stages a copied-in worktree.copy file 368ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 421ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 645ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 401ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 67 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 906ms
     ✓ a step that is not a code step never runs bkit:generate 929ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 2269ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1857ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1928ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1934ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1912ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1924ms
     ✓ --commit=none does not run bkit:generate 346ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1303ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 985ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1198ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 964ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1153ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 980ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 2060ms
     ✓ refuses steps done for build-plan-tests in the build workflow 426ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 3500ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ allows steps finish build-plan-tests in an unenforced repo when an open test is missing or newly added, and refuses once all open tests have non-missing baselines 2477ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests) 133620ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1806ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 342ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects CI rounds without active matching debug selection 412ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 601ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 518ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 640ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 608ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 691ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 711ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 553ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 468ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 818ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 746ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 576ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 686ms
     ✓ PASS is 0 failures with or without reports 778ms
     ✓ clears a previous attempt's reports before the gate runs 589ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 722ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 567ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1662ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 908ms
     ✓ numbers runs within the workflow's active run and per step 1933ms
     ✓ tests run --file records the tested snapshot on its test-run row 1291ms
     ✓ a FAIL test-run row records each failing case as file and name 879ms
     ✓ a PASS test-run row records no failed tests 1902ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 974ms
     ✓ without --file no row is written and the output carries row null 841ms
     ✓ preserves the formal result when local evidence capture is unavailable 2207ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1963ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 2508ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2286ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1506ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1662ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1199ms
     ✓ changed-since refuses a sha that names no commit 408ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1511ms
     ✓ a deleted file that no file mentions passes and the log says so 666ms
     ✓ a failed importer search runs the whole check 1300ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1232ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1043ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1720ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1091ms
     ✓ a failing required push gate leaves the failed marker 1062ms
     ✓ uncommitted code blocks the receipt until it is committed 1367ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 783ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 916ms
     ✓ a planned test absent from a loaded report is a missing gap 567ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1002ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 721ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 317ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 902ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 542ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 687ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 855ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 784ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 755ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1002ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 751ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1368ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 849ms
     ✓ green: lists each gap kind, with the runner output 750ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1817ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 585ms
       ✓ green clears an exception-only task from a human commit 437ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 837ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1032ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 618ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 804ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 582ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 923ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 553ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 818ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 740ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 2264ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 3053ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 5041ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1630ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1199ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 2036ms
     ✓ plan installs dependencies like build and debug 1264ms
     ✓ design stops on a failed install (5) 1280ms
     ✓ plan stops on a failed install (5) 1371ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1217ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1633ms
     ✓ fails without minting when origin cannot be reached 493ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1313ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1828ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 3235ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2053ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1974ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1927ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2112ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2585ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2637ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2273ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2592ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2570ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2453ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 5887ms
     ✓ build: a submodule with an inner edit survives resume 5294ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 4118ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3707ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 3625ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3994ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 4392ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 722ms
> [bkit] TRUNCATED HERE — 65 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1084ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 538ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 580ms
     ✓ explicit `bkit help` prints the same usage and exits 0 575ms
     ✓ `bkit check --claude` (stray module flag) errors 547ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 573ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1342ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1411ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2793ms
     ✓ vitest — with no report path the test file is left as it was 1571ms
     ✓ a run naming files of two kinds is refused as a usage error 755ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 932ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1171ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 658ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 772ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30895ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 130441ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1481ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 2348ms
     ✓ saves the failed job count without the capstone job 893ms
     ✓ a CI selection keeps the failed job names, capstone left out 1623ms
     ✓ counts the capstone job when it is the only failed job 978ms
     ✓ saves no failed job count when no job failed 880ms
     ✓ counts fallback evidence jobs without the capstone job 470ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 497ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1602ms
     ✓ freezes explicit workflow run attempt and all failed job pages 961ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 2387ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2852ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 2380ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 3181ms
     ✓ checks the named repository base and fails closed on missing evidence 1801ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 1494ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 1548ms
     ✓ rejects MCP capstone jobs belonging to another run 1691ms
     ✓ --fetch refreshes origin/<branch> before gating 767ms
     ✓ tells an API error (20) from no run (10) 380ms
     ✓ an unparseable jobs response is an API error (20), not a missing capstone (13) 368ms
     ✓ BKIT_SHIP_GATE_OVERRIDE (4)
       ✓ pinned to the refused head turns the refusal into 0 and appends the audit row 300ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ bookkeeping-only commits on a green head pass without CI at the head 764ms
       ✓ a source change past the validated head refuses (17) and names the path 730ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 783ms
       ✓ --validated without --month / --fid is a usage error (2) 605ms
       ✓ a validated sha that is not an ancestor refuses (17) 685ms
   ✓ bkit runs mirror (18)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 1003ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 2132ms
     ✓ a failed re-trigger push names the cause in the log 1964ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 3047ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3295ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1753ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 726ms
     ✓ gh-error: every poll errored 670ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1769ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1764ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 919ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1774ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 560ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 526ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 488ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 569ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 2040ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 2051ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 835ms
     ✓ re-trigger on dev only uses the record of its own FID 997ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 1060ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 353ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 470ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 319ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 428ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 397ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 432ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 733ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 942ms
     ✓ debug: a failure test run is a failed run 807ms
     ✓ debug: a timed_out test run is a failed run 1047ms
     ✓ debug: a startup_failure test run is a failed run 724ms
     ✓ debug: a test run still in progress or cancelled is not returned 699ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 906ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 782ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1536ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 494ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 682ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 738ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 737ms
     ✓ --file and --step go together 648ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3414ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 646ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 665ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 625ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 771ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 780ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 754ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 800ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 378ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 389ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 465ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1496ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1589ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1269ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1257ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1813ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 830ms
     ✓ runs the full gate for replayed debug code 1318ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1666ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 3806ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 4191ms
     ✓ a push that fails without a server answer is returned once, never retried 3818ms
     ✓ a failed fetch is returned before anything is built 1216ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 4798ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 3056ms
     ✓ lands from a clone whose fetch refspec omits dev 4262ms
     ✓ build throwing stops the landing and removes the throwaway checkout 833ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 19548ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 68318ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 1093ms
     ✓ names each net-new and worsened finding in the log and the JSON 692ms
     ✓ fails on a net score rise with no net count change 755ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 924ms
     ✓ treats a net score at or below 0.001 as float noise 1074ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 599ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 313ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 732ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 833ms
     ✓ exits 4 on a dropped net field instead of silently passing 898ms
     ✓ exits 4 on no summary instead of silently passing 757ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 1006ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 1247ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1105ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1013ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 1160ms
     ✓ explicit globs can select ignored prose and nested checkout files 760ms
     ✓ fails closed when the git index cannot be read 485ms
     ✓ fails closed when a selected prose source cannot be read 402ms
     ✓ fails when vale is not installed 386ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 534ms
     ✓ fails (exit 1) when vale reports alerts 634ms
     ✓ exits 6 on a vale runtime error 698ms
     ✓ skips with exit 0 when no file matches 351ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 815ms
     ✓ falls back to vale sync when the main worktree has none 710ms
     ✓ fails when vale sync cannot restore the required styles 704ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 1021ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 795ms
     ✓ is a usage error when the commit cannot be read 592ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 875ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 699ms
     ✓ exits 1 naming the files outside, whatever the commit message says 943ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1440ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 884ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 737ms
> [bkit] TRUNCATED HERE — 90 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 38551ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2904ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2631ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 366ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 417ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 423ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3053ms
     ✓ does not fall back through a malformed later success receipt 1770ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1061ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1017ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1253ms
     ✓ a gate that has not finished leaves no failed receipt 1007ms
     ✓ the restore step leaves another worktree's .failed file alone 961ms
     ✓ a pending attempt whose process is gone is not treated as running 2875ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2180ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 740ms
     ✓ does not record a committed tree 631ms
     ✓ records no proof for a failed gate or lighter gate 913ms
     ✓ requires integration proof when integration is declared 1159ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2133ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1575ms
     ✓ counts files committed since --base 847ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 932ms
     ✓ runs nothing and exits 0 when no file changed 534ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 575ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
   ✓ bounded nonfatal publication (10)
     ✓ preserves a human correction after lost append recognition and a later report 310ms
     ✓ contains exhausted append and create failures without fabricated success 304ms
     ✓ reserves new comment opportunity within total delivery budget 848ms
     ✓ attempts independent attention after routine uncertainty 355ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 391ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 368ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 812ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 348ms
     ✓ fetches the issue and its comments as GitHub returns them 907ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 820ms
     ✓ invalidates missing corrupt and unsupported progress cache 1611ms
     ✓ contains cache read and write failures as standalone degradation 651ms
     ✓ uses legacy receipts and contains receipt failures 824ms
     ✓ records an engine-action row and skips the same key + body on a re-run 701ms
     ✓ a recent identical comment counts as done (the final close comment) 427ms
     ✓ a failed post reports done false with the reason and never leaks a token 1161ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 696ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ github: a recent comment carrying the same marker hash is done 561ms
     ✓ a different marker hash posts 651ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 587ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 30125ms
   ✓ the dispatch seam on a real worktree (7)
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 579ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2193ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 466ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 5330ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 15361ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 711ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2212ms
     ✓ a refused dev push is logged, never fails the close 3311ms
     ✓ an unreachable remote is logged, never fails the close 843ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 43188ms
   ✓ bkit prs open (36)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 473ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 577ms
     ✓ retries a failed create once, and exits 5 when it fails twice 583ms
     ✓ exits 5 when the open-PR probe errors 483ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 790ms
     ✓ prs open still opens against any other base 429ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 352ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 763ms
     ✓ exits 4 when gh errors and 80 when it needs auth 766ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 808ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 381ms
     ✓ runs no merge when the PR is already MERGED 716ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 662ms
     ✓ prs merge refuses a PR whose base is main 478ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 442ms
     ✓ prs merge refuses when the PR base is unknown 416ms
     ✓ prs merge reads the base from the one pr view it already makes 370ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ asks gh to refresh the PR head server-side 341ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 371ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 568ms
     ✓ never reads dev's required checks without --only-if-required 361ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 366ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 367ms
     ✓ is not green when a check failed, naming it (exit 1) 1033ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 1518ms
     ✓ is not green on an empty rollup (total 0) 487ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 382ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 1143ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 653ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5949ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4237ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (44 tests) 5679ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 588ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1161ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 466ms
     ✓ challenge gate without --base sizes only the branch's own lines 596ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 3458ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 606ms
     ✓ writes zero files (purely read-only — write-set assertion) 609ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 606ms
     ✓ reports opencode as absent when .opencode/ does not exist 634ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 414ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 328ms
     ✓ staging failure: exit 4 and no commit is created, no false success 350ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 467ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 429ms
> [bkit] TRUNCATED HERE — 90 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 829ms
     ✓ passes every rule on a clean head 326ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 370ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 7019ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 422ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1357ms
     ✓ runGit names ENOBUFS when output passes the limit 1820ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1203ms
> [bkit] TRUNCATED HERE — 124 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ reclaims only a proven dead matching process identity 432ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 402ms
   ✓ bkit locks release (6)
     ✓ removes its own lock, by token or by workflow and fid 330ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ keeps published build completion and PR links in one terminal comment 7693ms
     ✓ continues after the prepared completion source disappears 4396ms
     ✓ records preparation and session association failures despite successful delivery 4268ms
     ✓ associates startup and run across restart or starts fresh safely 6925ms
     ✓ keeps successive phase runs separate in adopted and worktree execution 17637ms
> [bkit] TRUNCATED HERE — 84 lines omitted. Dropped content was NOT read.
     ✓ wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts 7678ms
     ✓ parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers 2392ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 1453ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 3932ms
     ✓ env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers 3795ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 10291ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 27909ms
stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 640ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 620ms
     ✓ .bkit/templates/.husky/pre-push: first and last lines name the log 383ms
     ✓ .bkit/templates/.husky/pre-push: the hook body runs once 493ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 531ms
     ✓ .husky/pre-push: first and last lines name the log 427ms
     ✓ .husky/pre-push: the hook body runs once 430ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 742ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 617ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 720ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 836ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 697ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 937ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 598ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 652ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 687ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 704ms
     ✓ .husky/pre-push: a gate fails → no disk prune 912ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 704ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 939ms
     ✓ a stale register stops the push before any gate runs 638ms
     ✓ bkit check fails → the push stops before any gate runs 865ms
     ✓ the dependency audit runs before any gate, when its script is present 736ms
     ✓ no dependency-audit script → skipped, the gates still run 813ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1096ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 1033ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1052ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 785ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1049ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 1014ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1622ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 879ms
   ✓ graphify register pre-push gate (18)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ branch with an open PR into dev, register current → push goes on 950ms
     ✓ branch with no open PR → no check, push goes on 1000ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 850ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 489ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 883ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 1334ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 568ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 576ms
     ✓ untrusted .envrc still prints the direnv allow line 556ms
     ✓ no .envrc → no direnv call 860ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 5154ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2989ms
     ✓ base fetch fails → warns, gates run 4346ms
     ✓ dev push → no PR lookup 4036ms
     ✓ min push of a conflicting PR → blocked 6086ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (71 tests) 200373ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 8324ms
       ✓ dev CI success is a no-op — skip=true, no dispatch, no counter write 1198ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 5941ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 7341ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 5758ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
       ✓ refuses to dispatch uncounted when package.json cannot be read 2437ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 4838ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 3298ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 6441ms
     ✓ fix/** is not a routed surface (3)
       ✓ the workflow_run trigger filter covers feat/** and dev only 600ms
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 3788ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 2645ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 5290ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 2043ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 1967ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 3495ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 4226ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 4515ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 4034ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 4021ms
       ✓ a branch with no status.jsonl dispatches as before 4302ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 4587ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 5364ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 3857ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 4004ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 677ms
     ✓ refuses a code conflict and aborts the rebase on the spot 695ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1097ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 701ms
     ✓ produces byte-identical output to merge=union 1577ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1113ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1468ms
     ✓ refuses a lockfile whose regenerate command fails 1253ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1491ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1435ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 901ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1361ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1151ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1388ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 842ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 554ms
       ✓ runs (0) with the landed path count once dev moved 1079ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 566ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1144ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1782ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2894ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 771ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1122ms
     ✓ --mode=abort pushes when the branch has no open PR 1118ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 934ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 668ms
     ✓ --open-pr carries the MCP answer and skips gh 803ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1562ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1635ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3356ms
     ✓ skip-ci HEAD on the replay is refused 954ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2547ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1131ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2101ms
     ✓ a fetch that fails exits 10 876ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1031ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 953ms
     ✓ scan-diff attributes deletion to its old test ins… 957ms
     ✓ scan-diff consumes each moved assertion once and … 1086ms
     ✓ scan-diff does not match identical assertions fro… 1098ms
     ✓ scan-diff does not match the same leaf test name … 1181ms
     ✓ scan-diff does not match a same-named test with d… 1051ms
     ✓ scan-diff does not match a same-named test with c… 1044ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 906ms
     ✓ --paths with no match exits 1 703ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 529ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1033ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 978ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1264ms
     ✓ scan-diff ignores a removed comment in a test file 1150ms
     ✓ scan-diff ignores an assertion moved within the file 1065ms
     ✓ scan-diff still reports a removed assertion 1225ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1106ms
     ✓ scan-diff finds an added pytest mark skip 1249ms
     ✓ scan-diff finds an added unittest skip 1034ms
     ✓ scan-diff finds an added bare skip call 1076ms
     ✓ scan-diff ignores a quoted skip in a documentation file 999ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1331ms
     ✓ scan-diff ignores an assertion whose expectation changed 1283ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1340ms
     ✓ scan-diff reports a deleted test file 1206ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 1246ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 5961ms
     ✓ publishes local code with a CI running head before bookkeeping 6690ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 9085ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5705ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 4377ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4208ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2326ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2670ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3793ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 2219ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 3368ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 3103ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2699ms
     ✓ --merge-docs skips an empty bkit:generate script 2123ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 2267ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 4391ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 8061ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 4816ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 5236ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 5412ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 3903ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1764ms
     ✓ exits 10 when the fetch fails 1807ms
     ✓ refuses --merge-docs with --head, and an unknown --head 2694ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 5679ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 3694ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 3718ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 2352ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 4307ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 4103ms
     ✓ a failed install stops ship (16) 4004ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 3500ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 2484ms
     ✓ exits 10 when the fetch fails 1900ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1338ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4868ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 4593ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 3752ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1806ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 7064ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1801ms
     ✓ reports undeclared and runs nothing with an empty script 1089ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1155ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1387ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1114ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 16244ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 9714ms
     ✓ malformed .mcp.json fails install instead of being overwritten 2874ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 12559ms
> [bkit] TRUNCATED HERE — 110 lines omitted. Dropped content was NOT read.
     ✓ an OPEN decision of an earlier run never resurfaces 323ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 571ms
   ✓ bkit workflows fail (48)
     ✓ writes workflow-failed, releases its lock, and reports no handover 482ms
     ✓ writes no row when status.jsonl does not exist 485ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 492ms
     ✓ aborts a rebase only when one is in progress 840ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 579ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 680ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 530ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1868ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 472ms
     ✓ --max-exceeded says a handover is due without any sentinel 551ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 327ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 745ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 679ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 320ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 418ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 345ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 329ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 573ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 704ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 734ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 510ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 671ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 608ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 721ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 680ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1910ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2106ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1012ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1024ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 620ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 782ms
     ✓ skips an error file in the log folder that is a directory 1223ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 771ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 916ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 933ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 739ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 872ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 703ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 773ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 626ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 547ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 494ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 399ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 693ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 392ms
     ✓ bkit workflows fail treats an empty --next-step as absent 562ms
     ✓ a debug run in SOAK mode always needs a handover 1407ms
   ✓ bkit workflows close (27)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 2161ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1488ms
     ✓ an unwritable stats path is logged and never fails the close 2013ms
     ✓ appends the completeness row before the workflow-done row 2166ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1694ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1561ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 2630ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1505ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1849ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 1312ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1413ms
     ✓ --number without --outbox is a usage error 1656ms
     ✓ --flush is ship only 663ms
   ✓ bkit workflows handover (61)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 1357ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 1037ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 6415ms
     ✓ --flush with nothing to record commits and pushes nothing 4259ms
     ✓ --flush carries the named worktree's logs into the dev commit 5567ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 6934ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 5676ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 7686ms
     ✓ closePr titles the PR by the record it carries 7313ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 21868ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 7931ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 8732ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4967ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 5057ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 5396ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4786ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 5345ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 7856ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 18735ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 5691ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 5499ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 5083ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3245ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2564ms
     ✓ a close that landed releases the lock 2510ms
     ✓ removes the worktree before it releases the lock 3253ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 301ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 668ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 375ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2312ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2177ms
       ✓ a run closed by workflow-failed keeps no parked copy 2232ms
       ✓ a run closed by workflow-done keeps no parked copy 1823ms
       ✓ a FAILED run gets no row 2053ms
       ✓ a DONE run gets no row 1898ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1831ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 424ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 4377ms
     ✓ keeps a queue-only contender from changing another gate's evidence 4939ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 5163ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 7738ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3944ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1795ms
     ✓ uses tested on a local formal row with no source discriminator 4756ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 9355ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 9677ms
     ✓ diagnostic comparison runs each unchanged failed file once 2729ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2226ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1124ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1510ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1749ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3512ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1824ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 7244ms
     ✓ does not attribute a later report generation to the original suite 3033ms
     ✓ compares distinct classes in one file with one runner invocation 2580ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7224ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1902ms
     ✓ keeps gate generations separate across resume and reused log retries 4744ms
     ✓ recognizes passing reports and custom logs by captured provenance 3022ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 889ms
     ✓ a failing file absent at the base commit is the branch's 510ms
     ✓ an undeclared bkit:test:file reads unknown 436ms
     ✓ a failed base install reads unknown and removes the worktree 484ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 678ms
     ✓ copies the worktreeCopy entries into the base checkout 680ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 3790ms
     ✓ a pull_request-event CI run at the base sha does not settle none 694ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 754ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 779ms
     ✓ the base test run does not inherit the hooks-off git config 720ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 172 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 137 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests) 93424ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1741ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1340ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 409ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 751ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 384ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 381ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 374ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 376ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 358ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 312ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 551ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 474ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 363ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 373ms
     ✓ PASS is 0 failures with or without reports 714ms
     ✓ clears a previous attempt's reports before the gate runs 374ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 404ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 443ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1128ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 526ms
     ✓ numbers runs within the workflow's active run and per step 1042ms
     ✓ tests run --file records the tested snapshot on its test-run row 586ms
     ✓ a FAIL test-run row records each failing case as file and name 548ms
     ✓ a PASS test-run row records no failed tests 1107ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 526ms
     ✓ without --file no row is written and the output carries row null 374ms
     ✓ preserves the formal result when local evidence capture is unavailable 1277ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1257ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 985ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1413ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1290ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 907ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1020ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1016ms
     ✓ a deleted file that no file mentions passes and the log says so 489ms
     ✓ a failed importer search runs the whole check 1435ms
     ✓ --changed-since=feature-base starts at the feature's start commit 956ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 829ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 627ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 630ms
     ✓ a failing required push gate leaves the failed marker 946ms
     ✓ uncommitted code blocks the receipt until it is committed 1017ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 606ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 440ms
     ✓ a planned test absent from a loaded report is a missing gap 465ms
     ✓ a file that fails to load is a red of kind red-not-loaded 593ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 572ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 693ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 423ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 439ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 651ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 539ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 559ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 728ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 544ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 764ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 612ms
     ✓ green: lists each gap kind, with the runner output 567ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1082ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 371ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 651ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 607ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 497ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 460ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 481ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 552ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 497ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 543ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 591ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1028ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 533ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 497ms
     ✓ explicit `bkit help` prints the same usage and exits 0 809ms
     ✓ `bkit check --claude` (stray module flag) errors 696ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 499ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1215ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1135ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 658ms
     ✓ finishes validated CI evidence rounds without local clamp records 387ms
     ✓ finishes a CI round only with its own failed job count 385ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 320ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 447ms
     ✓ carries extra fields, parsed as JSON when they are JSON 323ms
     ✓ reports a failed commit with exit 8 without writing the row 726ms
     ✓ a failed commit leaves no row staged in the index 531ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 651ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 629ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 838ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 895ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 903ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 334ms
     ✓ --ref reads the status file as committed on that ref, not from disk 330ms
     ✓ --ref exits 3 when the ref does not carry the status file 333ms
     ✓ fails when the row's verdict differs from the artifact's 480ms
     ✓ fails when the row does not list the artifact, or carries another attempt 617ms
     ✓ fails on a missing artifact 396ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 344ms
     ✓ fails a run-tests row missing its scope, and an empty scope 518ms
   ✓ bkit steps finish (30)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 446ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 626ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 883ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 474ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 826ms
     ✓ a step that is not a code step never runs bkit:generate 730ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1308ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1404ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1522ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1297ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1374ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1413ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 849ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 740ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 605ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 828ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 808ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 865ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 855ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1116ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 2492ms
     ✓ refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan 670ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 149 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 107 lines omitted. Dropped content was NOT read.
     ✓ consumer-added extra key in opencode.json → check exits 0 (deep-contain, not drift) 1814ms
     ✓ opencode installed but no provider recorded → check exits 1 and names the fix 1427ms
     ✓ a consumer with no opencode host at all is not failed for a missing provider 2287ms
   ✓ #1053 — bkit check fails on a wrong entry for a rendered output (1)
     ✓ a wrong entry for a rendered mirror fails check and names the file, a wrong package.json entry does not 3532ms
   ✓ bkit check — antigravity detected from any plugin file (1)
     ✓ deleted plugin.json + neutered guardrails command + deleted guardrails hook → check exits 1 naming each 4019ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ bkit check with stale consumer prompts.md does not emit Missing model lookup 733ms
   ✓ Scenario: bkit check stale-marker gate is branch-scoped (#256) (2)
     ✓ on main: hard-fails (exit 1) and names the bkit-managed-stale BLOCKER 727ms
     ✓ on a feature branch: surfaces a non-blocking ADVISORY, no marker-drift hard-fail line 719ms
   ✓ cloud bootstrap fingerprint compare — adoption signal (1)
     ✓ bkit check reports a stale adopted cloud bootstrap with the template block to copy 660ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1322ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1450ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1131ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1247ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1120ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 737ms
     ✓ runs the full gate for replayed debug code 1084ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1427ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1468ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1513ms
     ✓ a push that fails without a server answer is returned once, never retried 1371ms
     ✓ a failed fetch is returned before anything is built 453ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2188ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1638ms
     ✓ lands from a clone whose fetch refspec omits dev 1773ms
     ✓ build throwing stops the landing and removes the throwaway checkout 571ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 44528ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 750ms
     ✓ names each net-new and worsened finding in the log and the JSON 533ms
     ✓ fails on a net score rise with no net count change 541ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 546ms
     ✓ treats a net score at or below 0.001 as float noise 578ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 793ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 580ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 717ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 713ms
     ✓ exits 4 on a dropped net field instead of silently passing 690ms
     ✓ exits 4 on no summary instead of silently passing 708ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 832ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 878ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 867ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 776ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ explicit globs can select ignored prose and nested checkout files 363ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 378ms
     ✓ fails (exit 1) when vale reports alerts 419ms
     ✓ exits 6 on a vale runtime error 432ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 675ms
     ✓ falls back to vale sync when the main worktree has none 425ms
     ✓ fails when vale sync cannot restore the required styles 394ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 370ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 340ms
     ✓ exits 1 naming the files outside, whatever the commit message says 339ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 645ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 424ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 380ms
> [bkit] TRUNCATED HERE — 501 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 164 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 165 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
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
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 212 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 178 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 182 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 460 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 141 lines omitted. Dropped content was NOT read.
     ✓ blocks force-push and refuses once git reset, git stash and git push after space-separated --attr-source 402ms
   ✓ cursor guardrails.cjs — tiers judge the commands that run, not quoted text (10)
     ✓ a force push behind timeout, env and nice is refused 492ms
     ✓ a heredoc body of data is allowed and a heredoc fed to bash is judged 425ms
     ✓ a command over 256 KiB is cut on a character boundary 322ms
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 63 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 77 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 47025ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2277ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2384ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 319ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 306ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 374ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2685ms
     ✓ does not fall back through a malformed later success receipt 1452ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1142ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1085ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1187ms
     ✓ a gate that has not finished leaves no failed receipt 908ms
     ✓ the restore step leaves another worktree's .failed file alone 752ms
     ✓ a pending attempt whose process is gone is not treated as running 3431ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2028ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 673ms
     ✓ does not record a committed tree 956ms
     ✓ records no proof for a failed gate or lighter gate 1275ms
     ✓ requires integration proof when integration is declared 1921ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 4630ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 1107ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 1131ms
     ✓ stops the step when the command crashed or was misused 1349ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 477ms
     ✓ continues after friction and diagnostic writes fail without recursion 440ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 391ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2328ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 467ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 495ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 565ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 535ms
     ✓ fetches the issue and its comments as GitHub returns them 622ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 763ms
     ✓ invalidates missing corrupt and unsupported progress cache 1747ms
     ✓ contains cache read and write failures as standalone degradation 761ms
     ✓ uses legacy receipts and contains receipt failures 658ms
     ✓ skips issue-less runs and tracker none 372ms
     ✓ records an engine-action row and skips the same key + body on a re-run 1141ms
     ✓ a recent identical comment counts as done (the final close comment) 646ms
     ✓ a failed post reports done false with the reason and never leaks a token 892ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 709ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ jira: a split `_(part i/n)_` comment and an HTML page both dedup on the marker 324ms
     ✓ a different marker hash posts 1105ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 895ms
(node:57373) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
> [bkit] TRUNCATED HERE — 407 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 1026ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 657ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 1491ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 687ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 566ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 540ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 504ms
     ✓ an unpinned repo reports nulls and asks no registry 483ms
   ✓ bkit repo preflight (4)
     ✓ reports the Actions permissions read is available, advisory false 334ms
     ✓ warns and carries on (exit 0, no MCP route) when the gh api read fails 333ms
     ✓ resolves owner/repo from the origin remote when --owner-repo is absent 483ms
     ✓ exits 3 when owner/repo cannot be resolved, or the flag is malformed 386ms
> [bkit] TRUNCATED HERE — 88 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4603ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2504ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts (28 tests) 16321ms
   ✓ antigravity guardrails.cjs — secret-file reads (view_file + read_file) (6)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ uses top-level payload.cwd when args.Cwd is absent 488ms
     ✓ persists and consumes all digests when parallel hook processes run concurrently 1143ms
     ✓ recovers adviseOnce delivery after failing open on a corrupt or schema-invalid retry file 1218ms
     ✓ recovers adviseOnce advisories after a corrupt retry file fails open once 460ms
     ✓ fails open within timeout when a retry lock cannot be broken 2892ms
 ✓ .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts (139 tests) 13982ms
   ✓ readguard behaviour parity — shell reads (57)
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ Codex: the dependency install runs in the repo after a download step leaves it 459ms
     ✓ Claude session hook: context-fetch provisioning (3)
       ✓ runs every recipe through bkit context provision and tells the agent on stdout what failed 1090ms
       ✓ prints nothing to stdout when every recipe succeeds 1020ms
       ✓ logs and carries on when the installed bkit has no provision verb 462ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 401ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1260ms
     ✓ a refused dev push is logged, never fails the close 1960ms
     ✓ an unreachable remote is logged, never fails the close 545ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 422ms
     ✓ writes zero files (purely read-only — write-set assertion) 356ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 372ms
     ✓ reports opencode as absent when .opencode/ does not exist 363ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 610ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 446ms
     ✓ follows summary cursors even when the first page is shorter than the limit 488ms
     ✓ reports excluded intervals as unread even when pagination finishes 422ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 447ms
     ✓ reports an unread remainder at the page cap 407ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 387ms
     ✓ rejects missing summaries instead of treating them as empty results 320ms
     ✓ reports a failed first page as unavailable 342ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 424ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 419ms
     ✓ follows summary cursors even when the first page is shorter than the limit 506ms
     ✓ reports excluded intervals as unread even when pagination finishes 502ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 594ms
     ✓ reports an unread remainder at the page cap 356ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 394ms
     ✓ rejects missing summaries instead of treating them as empty results 523ms
     ✓ reports a failed first page as unavailable 422ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 370ms
 ✓ .bkit/core/engine/audits/templates/secrets-sync.integration.test.ts (17 tests) 5855ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 325ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1327ms
     ✓ runGit names ENOBUFS when output passes the limit 677ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 678ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 171 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 181 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (45 tests) 32630ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 493ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 417ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 455ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 443ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 541ms
     ✓ check, lower and raise each fail with one line naming the record when it is not valid JSON 344ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1763ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-test] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-test] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 278 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 456 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 424 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 181 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 328 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 184 lines omitted. Dropped content was NOT read.
docs/templates/bkit-audit-documentation.md       | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-duplication.md         | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-failures.md            | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-flakes.md              | delete                 | bkit-owned docs template — removed on full/core uninstall
docs/templates/bkit-audit-gates.md               | delete                 | bkit-owned docs template — removed on full/core uninstall
> [bkit] TRUNCATED HERE — 321 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 181 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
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
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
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

stdout | .bkit/core/engine/install/modules/claude.integration.test.ts > Scenario: .envrc (template) and the .bkit/.env gitignore entry > install never writes .envrc (a template the consumer copies)
[bkit-test] write: .claude/commands/bkit-auto.md
[bkit-test] write: .claude/commands/bkit-build.md
[bkit-test] write: .claude/commands/bkit-debug.md
[bkit-test] write: .claude/commands/bkit-design.md
[bkit-test] write: .claude/commands/bkit-plan.md
[bkit-test] write: .claude/commands/bkit-ship.md
[bkit-test] write: .claude/agents/bkit-audit-generate.md
[bkit-test] write: .claude/agents/bkit-build-challenge-1.md
[bkit-test] write: .claude/agents/bkit-build-challenge-2.md
[bkit-test] write: .claude/agents/bkit-build-install-skills.md
[bkit-test] write: .claude/agents/bkit-build-plan-convert.md
[bkit-test] write: .claude/agents/bkit-build-plan-current.md
[bkit-test] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit-test] write: .claude/agents/bkit-build-plan-tasks.md
[bkit-test] write: .claude/agents/bkit-build-plan-tests.md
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

 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 549ms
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

 ✓ .bkit/core/engine/install/modules/claude.integration.test.ts (36 tests) 763ms
(node:57631) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (138 tests) 400ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 222ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (312 tests) 522ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (9 tests) 336ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (59 tests) 162ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 267ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 292ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 211ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (102 tests) 181ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 537ms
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

 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 121ms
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

 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 104ms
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

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (354 tests) 560ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 358ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 156ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-sSehgo/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (66 tests) 370ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

(node:58800) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:58800) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 100ms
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
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (131 tests) 293ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 279ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 128ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 65ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 50ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 221ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 86ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 28ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 305ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (23 tests) 19ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 53ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (29 tests) 797ms
   ✓ the repo (7)
     ✓ has no coverage findings 638ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-NPY7SQ/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 101ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 68ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 20ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 136ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 47ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 23ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 23ms
stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 125ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (112 tests) 93ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (30 tests) 39ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796615008419.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796615008423.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796615008424.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1796615008432.js — skipping

 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 59ms
 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 25ms
 ✓ .bkit/core/engine/checks/before/files.integration.test.ts (13 tests) 37ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 38ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (39 tests) 50ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 28ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 30ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 24ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 36ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 23ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 32ms
 ✓ .bkit/core/engine/install/write.integration.test.ts (4 tests) 11ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 18ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (13 tests) 37ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (23 tests) 65ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 7ms

 Test Files  124 passed (124)
      Tests  8101 passed | 3 skipped (8104)
   Start at  13:25:57
   Duration  1052.42s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796613150045-17924-b3160dc9f807-eKqb6X/reports/vitest-6561.xml

[bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796613150045-17924-b3160dc9f807-eKqb6X/reports/node-18116.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (42.335583ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (40.142834ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (558.965542ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (62.820708ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (281.679291ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (138.203833ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (147.00525ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (135.071042ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (199.271ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (190.054125ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (205.138291ms)
ℹ tests 11
ℹ suites 0
ℹ pass 11
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 2004.625

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796613150045-17924-b3160dc9f807-eKqb6X/reports/bats-QhTzNn tests/shell/bkit-gh-stub.bats
1..11
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 33 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 36 ms
ok 3 stub: the response selector is cleared before running its body # in 35 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 46 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 119 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 79 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 85 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 94 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 86 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 146 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 232 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/tools/instructions.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .bkit/core/docs/templates/bkit-plan.md .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/prompts/bkit-plan-generate.md .bkit/core/prompts/bkit-plan-review-1.md .bkit/core/prompts/bkit-plan-review-2.md .bkit/core/prompts/bkit-plan-scope-check.md .bkit/core/prompts/bkit-plan-update.md .bkit/instructions.md .bkit/version .claude/agents/bkit-plan-generate.md .claude/agents/bkit-plan-review-1.md .claude/agents/bkit-plan-review-2.md .claude/agents/bkit-plan-scope-check.md .claude/agents/bkit-plan-update.md .codex/agents/bkit-plan-generate.toml .codex/agents/bkit-plan-review-1.toml .codex/agents/bkit-plan-review-2.toml .codex/agents/bkit-plan-scope-check.toml .codex/agents/bkit-plan-update.toml .cursor/agents/bkit-plan-generate.md .cursor/agents/bkit-plan-review-1.md .cursor/agents/bkit-plan-review-2.md .cursor/agents/bkit-plan-scope-check.md .cursor/agents/bkit-plan-update.md .opencode/agents/bkit-plan-generate.md .opencode/agents/bkit-plan-review-1.md .opencode/agents/bkit-plan-review-2.md .opencode/agents/bkit-plan-scope-check.md .opencode/agents/bkit-plan-update.md dist/commands/workflow/ledgers.js docs/templates/bkit-plan.md scripts/gate/bkit-text-ceiling.json
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1178-plans-carry-issue
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1178-plans-carry-issue
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 4228 of 30650 lines (309 KB of 2.1 MB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
