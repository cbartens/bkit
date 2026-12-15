
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/counters.js dist/commands/workflow/decisions.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/counters.js dist/commands/workflow/decisions.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js docs/capabilities.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 114267ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ install --claude does not write Serena or graphify examples 396ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 928ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 941ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 963ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 1634ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 1702ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 1661ms
     ✓ malformed .mcp.json fails install instead of being overwritten 307ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 1508ms
     ✓ an adopted copy of every template survives upgrade and check 2026ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 1634ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 1637ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 599ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 2306ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 1376ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1060ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1389ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 1912ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1283ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1311ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 2204ms
     ✓ branded script migration is idempotent and dry-run writes nothing 2106ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1497ms
     ✓ a dry-run hook and CI token migration writes nothing 682ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 1731ms
     ✓ a second check-name migration writes nothing 1688ms
     ✓ a dry-run check-name migration writes and moves nothing 717ms
     ✓ a second Vale migration and a dry run write nothing 1728ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1253ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1203ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1417ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1044ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 957ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1023ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 955ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 943ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 905ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1045ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1351ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1631ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1769ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1027ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ starts the package runner for the install and the re-exec 516ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1890ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2138ms
     ✓ migrates legacy ownership without changing project text or core ownership 2761ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 1944ms
     ✓ previews project document migration without mutating the checkout 1125ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2036ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1339ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1238ms
     ✓ install names the missing root lint-staged config under its own log prefix 1161ms
     ✓ check names the missing root lint-staged config under its own log prefix 1109ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1002ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1299ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1318ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1316ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1210ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2425ms
     ✓ upgrade names each retired entry it removed 1299ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1225ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2511ms
     ✓ upgrade over a contained settings file changes only the retired line 1322ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1008ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1862ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 3519ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1451ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1415ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1402ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1464ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 5216ms
     ✓ area migration runs with no tracker and with adoption declined 3125ms
     ✓ customised local guides forms and project rules survive upgrade 1519ms
     ✓ resolved migration repeats with identical repository bytes 2135ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 144144ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 394ms
     ✓ produces byte-identical output to merge=union 372ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 305ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 457ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 357ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 346ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 317ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 344ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 308ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 340ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 374ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 310ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 331ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 328ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 544ms
     ✓ runs exactly one git push 471ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 432ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 693ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 515ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 767ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 429ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 769ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 409ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 430ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1264ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 743ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1086ms
     ✓ a level local dev is a plain push, recording nothing extra 389ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 482ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 464ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 362ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 366ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 341ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 432ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 406ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 454ms
   ✓ branches scan-diff (41)
     ✓ --marker finds an added line carrying the marker outside docs/plans 319ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 618ms
     ✓ a title that already carries the marker is left alone 354ms
     ✓ with no open PR: pushes the marker commit and edits no title 366ms
     ✓ a re-run is deduped: no second marker commit 445ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 493ms
     ✓ --title-set skips gh entirely 304ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 594ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1209ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 610ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1287ms
     ✓ continues only the explicitly recorded target through the public merge command 855ms
     ✓ fetches the unseen feature head before classifying the base 585ms
     ✓ fast forwards the feature before either base path is chosen 1596ms
     ✓ merges divergent feature tips without rebasing either side 796ms
     ✓ continues the feature merge before starting a dev merge 1449ms
     ✓ publishes local code with a CI running head before bookkeeping 1830ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2553ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1733ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1143ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 856ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1474ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 851ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1053ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1462ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 906ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 897ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 570ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 632ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 426ms
     ✓ Path B once dev moved; --head checks a given commit 520ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 464ms
     ✓ --merge-docs merges dev when docs/ is behind 557ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 522ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 736ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 732ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 647ms
     ✓ --merge-docs skips an empty bkit:generate script 557ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 486ms
     ✓ --merge-docs never merges on dev itself 445ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 661ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 629ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 625ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 623ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 335ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 824ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 694ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 939ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 682ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 810ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1023ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 764ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 866ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 643ms
     ✓ refuses --merge-docs with --head, and an unknown --head 304ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 746ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 690ms
     ✓ sync writes --sentinel under a linked folder inside the repository 662ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 639ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 658ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 600ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 351ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 310ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1813ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 572ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 647ms
     ✓ a failed install stops ship (16) 505ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 588ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 550ms
     ✓ exits 10 when the fetch fails 405ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 639ms
     ✓ names only the file whose branch version never reached dev 662ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 631ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 737ms
     ✓ a path under a directory named : that dev never touched is not reported landed 301ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1339ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1305ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1309ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1296ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2981ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3321ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 524ms
     ✓ local: names unpushed dev as the cause when the branch carries it 559ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 629ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1254ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1329ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1049ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4393ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1178ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1012ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 876ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 559ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1510ms
     ✓ land removes the worktree when only the copied .env is untracked 1241ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1100ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1118ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1991ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1449ms
     ✓ landPr refuses a main-based PR without retrying 492ms
     ✓ landPr refuses when the PR base is unknown 514ms
     ✓ PR not open (closed): stops (17) at once, no retry 676ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 561ms
     ✓ --attempt names the merge round in a fix commit 557ms
     ✓ commits a rewritten and a deleted tracked file 638ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 518ms
     ✓ reports undeclared and runs nothing with no scripts 359ms
     ✓ reports undeclared and runs nothing with an empty script 377ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 519ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 534ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 400ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 540ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 474ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 533ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 540ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1169ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 308ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 363ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 163436ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 438ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 376ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 349ms
       ✓ workflows start writes a session row with platform unknown when no host is found 327ms
       ✓ a run resumed in another host gets a second session row naming that host 543ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 489ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 416ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 366ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 351ms
   ✓ bkit workflows close (31)
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 387ms
     ✓ writes one completeness row per close 433ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 438ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 323ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 337ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 382ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 346ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 334ms
   ✓ bkit workflows handover (61)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 668ms
     ✓ --flush with nothing to record commits and pushes nothing 344ms
     ✓ --flush carries the named worktree's logs into the dev commit 661ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 940ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1241ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1054ms
     ✓ closePr titles the PR by the record it carries 1010ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12004ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1478ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1622ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 999ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1077ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1022ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1031ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 957ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1791ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11864ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1314ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1269ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1766ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1320ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1364ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1315ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1309ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1325ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1205ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1319ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1253ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1992ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2039ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2139ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1401ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1317ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2057ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1299ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1301ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 407ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 394ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 388ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 506ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1045ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1188ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 959ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1146ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 956ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 994ms
     ✓ --push on dev never carries a row whose references name another feature 988ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 925ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1761ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 989ms
     ✓ --push commits in the named worktree, not the checkout it runs from 438ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1358ms
     ✓ preserves unlanded file deletions and ledger additions on close 2606ms
     ✓ preserves dirty work and uncertain branch evidence during close 2333ms
     ✓ preserves a local feature ref changed after its cleanup proof 2413ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1320ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1026ms
     ✓ a close that landed releases the lock 1311ms
     ✓ removes the worktree before it releases the lock 1321ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1621ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12407ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3170ms
       ✓ closePr refuses when the PR base is unknown 1639ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1288ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 422ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 466ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 831ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 363ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 342ms
     ✓ a second run's record does not let this FID's close commit 365ms
     ✓ record is present after workflows close and before the push 777ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1482ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1457ms
       ✓ a run closed by workflow-failed keeps no parked copy 1539ms
       ✓ a run closed by workflow-done keeps no parked copy 1714ms
       ✓ a FAILED run gets no row 1667ms
       ✓ a DONE run gets no row 1750ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1454ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 304ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 309ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 663ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 534ms
     ✓ puts each --line after the summary, in flag order 547ms
     ✓ --summary prints the file and keeps a copy in --outbox 530ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 519ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 301ms
     ✓ a resumed start with another session keeps the run's first link 398ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 179332ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 806ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 47392ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 588ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 520ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 441ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 580ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 807ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1183ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 531ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 441ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 484ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 458ms
     ✓ design installs dependencies like build and debug 485ms
     ✓ plan installs dependencies like build and debug 476ms
     ✓ design stops on a failed install (5) 456ms
     ✓ plan stops on a failed install (5) 529ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 466ms
     ✓ tracks origin/feat/{fid} when only the remote has it 575ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 476ms
     ✓ reports a package manager that could not run (127) apart from a failed install 623ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1131ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1913ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1871ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1474ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1412ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1425ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1805ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1518ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 889ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1002ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 925ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 924ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1369ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1385ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1336ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1374ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1454ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1299ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 1825ms
     ✓ build: a submodule with an inner edit survives resume 1558ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1355ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1540ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1493ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1581ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1851ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 335ms
> [bkit] TRUNCATED HERE — 137 lines omitted. Dropped content was NOT read.
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 542ms
     ✓ the gaps-remediate and holistic steps build the output too 833ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 531ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 511ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 564ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 328ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 640ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 478ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 409ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 392ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 360ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 484ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 365ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 440ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 499ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 583ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 314ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 566ms
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 2198ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1955ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2901ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4740ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2277ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1196ms
     ✓ uses tested on a local formal row with no source discriminator 3086ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3668ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4890ms
     ✓ diagnostic comparison runs each unchanged failed file once 1502ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1201ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 714ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 984ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1248ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2348ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1163ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3947ms
     ✓ does not attribute a later report generation to the original suite 1820ms
     ✓ compares distinct classes in one file with one runner invocation 1793ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 3428ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 905ms
     ✓ keeps gate generations separate across resume and reused log retries 2247ms
     ✓ recognizes passing reports and custom logs by captured provenance 1392ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 598ms
     ✓ a failing file absent at the base commit is the branch's 311ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 412ms
     ✓ copies the worktreeCopy entries into the base checkout 375ms
     ✓ a base file run that writes no report reads unknown 365ms
     ✓ a CI run that cannot settle the base falls back to the local run 2175ms
     ✓ a pull_request-event CI run at the base sha does not settle none 416ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 406ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 397ms
     ✓ the base test run does not inherit the hooks-off git config 404ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 378ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1813ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 755ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 695ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 564ms
     ✓ numbers runs within the workflow's active run and per step 591ms
     ✓ a PASS test-run row records no failed tests 583ms
     ✓ preserves the formal result when local evidence capture is unavailable 604ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 548ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 440ms
     ✓ --since-pass-of skips failing runs and steps it does not name 655ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 472ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 315ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 322ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 349ms
     ✓ a failed importer search runs the whole check 337ms
     ✓ --changed-since=feature-base starts at the feature's start commit 434ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 353ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ uncommitted code blocks the receipt until it is committed 316ms
   ✓ bkit tests red / green (52)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 387ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 585ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 324ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 320ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 437ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 333ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 463ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 608ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 1651ms
     ✓ vitest — with no report path the test file is left as it was 850ms
     ✓ a run naming files of two kinds is refused as a usage error 428ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 572ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 678ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 373ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 486ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30605ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 32203ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 763ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 325ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 461ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 947ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 477ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ derives handoff decisions from persisted poll observations and target identity 1116ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 325ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 314ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 307ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 322ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 25877ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 396ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 397ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2324ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 529ms
     ✓ a genuinely new finding fails the gate 418ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 412ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 426ms
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 902ms
     ✓ runs an audit template's project-section change through bkit:gate:min 899ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 643ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 668ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 675ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 388ms
     ✓ runs the full gate for replayed debug code 513ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 797ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 595ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 676ms
     ✓ a push that fails without a server answer is returned once, never retried 538ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 847ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 740ms
     ✓ lands from a clone whose fetch refspec omits dev 657ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 10437ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 657ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 382ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 392ms
     ✓ runs the --fallback gate even when no file changed, as it did before 423ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 17342ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1214ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1162ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1162ms
     ✓ does not fall back through a malformed later success receipt 628ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 380ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 462ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 544ms
     ✓ a gate that has not finished leaves no failed receipt 369ms
     ✓ the restore step leaves another worktree's .failed file alone 338ms
     ✓ a pending attempt whose process is gone is not treated as running 1300ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1205ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 312ms
     ✓ does not record a committed tree 351ms
     ✓ records no proof for a failed gate or lighter gate 567ms
     ✓ requires integration proof when integration is declared 644ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1119ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 10226ms
   ✓ bkit fids parse --prompt-file (68)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2593ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1866ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 688ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 334ms
     ✓ writes zero files (purely read-only — write-set assertion) 348ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 338ms
     ✓ reports opencode as absent when .opencode/ does not exist 324ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 445ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 855ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 322ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 4236ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4447ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1317ms
     ✓ runGit names ENOBUFS when output passes the limit 545ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 505ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 994ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 5884ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 905ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 830ms
     ✓ a refused dev push is logged, never fails the close 906ms
     ✓ an unreachable remote is logged, never fails the close 327ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (124 tests) 3485ms
   ✓ bkit status route (22)
> [bkit] TRUNCATED HERE — 83 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 382ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 512ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 460ms
(node:36839) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
> [bkit] TRUNCATED HERE — 101 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 154458ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 303ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag on a commit no origin branch holds → gates run 488ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 378ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 322ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 364ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 421ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 364ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 454ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 347ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 338ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 342ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 387ms
     ✓ .husky/pre-push: a gate fails → no disk prune 421ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 421ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 385ms
     ✓ a stale register stops the push before any gate runs 353ms
     ✓ bkit check fails → the push stops before any gate runs 342ms
     ✓ the dependency audit runs before any gate, when its script is present 449ms
     ✓ no dependency-audit script → skipped, the gates still run 377ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 550ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 498ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 581ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 514ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 628ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 551ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 621ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 576ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 501ms
     ✓ branch with no open PR → no check, push goes on 475ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 473ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 603ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 653ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1227ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1220ms
     ✓ base fetch fails → warns, gates run 1644ms
     ✓ dev push → no PR lookup 1279ms
     ✓ min push of a conflicting PR → blocked 1807ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2376ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2453ms
     ✓ malformed .mcp.json fails install instead of being overwritten 544ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2553ms
> [bkit] TRUNCATED HERE — 100 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 313ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 686ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 319ms
     ✓ aborts a rebase only when one is in progress 304ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 593ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 497ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 522ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 876ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 542ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 630ms
     ✓ records ending held and publish false on the workflow-done row 588ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 488ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 568ms
     ✓ an unwritable stats path is logged and never fails the close 527ms
     ✓ appends the completeness row before the workflow-done row 600ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 595ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 703ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1021ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 618ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 598ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 491ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 548ms
     ✓ --number without --outbox is a usage error 572ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 669ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 702ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 532ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1766ms
     ✓ --flush with nothing to record commits and pushes nothing 896ms
     ✓ --flush carries the named worktree's logs into the dev commit 1632ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2085ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2341ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2144ms
     ✓ closePr titles the PR by the record it carries 2129ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14500ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3311ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3598ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1977ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1986ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2038ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2065ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2058ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2913ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12930ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1988ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2060ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3531ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1886ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1470ms
     ✓ a close that landed releases the lock 1797ms
     ✓ removes the worktree before it releases the lock 1760ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1785ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1311ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 437ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 479ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 678ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1437ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1373ms
       ✓ a run closed by workflow-failed keeps no parked copy 1244ms
       ✓ a run closed by workflow-done keeps no parked copy 1217ms
       ✓ a FAILED run gets no row 1199ms
       ✓ a DONE run gets no row 1223ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1094ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 500ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ branches rebase: behaviour (32)
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 325ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 472ms
     ✓ produces byte-identical output to merge=union 552ms
     ✓ restores a trailing newline so the next append starts on its own line 320ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 371ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 614ms
     ✓ refuses a lockfile whose regenerate command fails 407ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 574ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 499ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 441ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 306ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 319ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 434ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 338ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 364ms
       ✓ runs (0) with the landed path count once dev moved 734ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 421ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 500ms
         ✓ compares with origin/dev when local dev is behind it 744ms
         ✓ names the ref it skipped on when local dev and origin/dev match 429ms
         ✓ errors (2) when --against is given as well 392ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 782ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1299ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1864ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 486ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 697ms
     ✓ --mode=abort pushes when the branch has no open PR 653ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 477ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 438ms
     ✓ --open-pr carries the MCP answer and skips gh 603ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 973ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1097ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2439ms
     ✓ skip-ci HEAD on the replay is refused 767ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1890ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 654ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1013ms
     ✓ a fetch that fails exits 10 450ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 550ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 568ms
     ✓ scan-diff attributes deletion to its old test ins… 547ms
     ✓ scan-diff consumes each moved assertion once and … 580ms
     ✓ scan-diff does not match identical assertions fro… 554ms
     ✓ scan-diff does not match the same leaf test name … 572ms
     ✓ scan-diff does not match a same-named test with d… 541ms
     ✓ scan-diff does not match a same-named test with c… 585ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 549ms
     ✓ --paths with no match exits 1 479ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 428ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 798ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 790ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 649ms
     ✓ scan-diff ignores a removed comment in a test file 652ms
     ✓ scan-diff ignores an assertion moved within the file 504ms
     ✓ scan-diff still reports a removed assertion 470ms
     ✓ scan-diff reports an assertion re-added only outside the test file 533ms
     ✓ scan-diff finds an added pytest mark skip 606ms
     ✓ scan-diff finds an added unittest skip 565ms
     ✓ scan-diff finds an added bare skip call 551ms
     ✓ scan-diff ignores a quoted skip in a documentation file 565ms
     ✓ scan-diff ignores a marker literal in a non-test source file 554ms
     ✓ scan-diff ignores an assertion whose expectation changed 549ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 566ms
     ✓ scan-diff reports a deleted test file 648ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 442ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2678ms
     ✓ publishes local code with a CI running head before bookkeeping 3341ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4334ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2627ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1818ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2308ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1284ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1513ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2070ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1232ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1214ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 804ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 887ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 445ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1213ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1232ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1041ms
     ✓ --merge-docs skips an empty bkit:generate script 954ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 786ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1055ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1567ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1117ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1309ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1577ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 930ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 452ms
     ✓ exits 10 when the fetch fails 443ms
     ✓ refuses --merge-docs with --head, and an unknown --head 445ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1053ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 993ms
     ✓ sync writes --sentinel under a linked folder inside the repository 935ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 922ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 933ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 955ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 881ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1010ms
     ✓ a failed install stops ship (16) 874ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 909ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 808ms
     ✓ exits 10 when the fetch fails 631ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 477ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1505ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1386ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1206ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 702ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2209ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 520ms
     ✓ reports undeclared and runs nothing with an empty script 460ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 572ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 723ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 492ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 31455ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 338ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8233ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8199ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 320ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 1921ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 559ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2649ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1001ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 816ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 313ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 627ms
     ✓ numbers runs within the workflow's active run and per step 579ms
     ✓ tests run --file records the tested snapshot on its test-run row 314ms
     ✓ a PASS test-run row records no failed tests 701ms
     ✓ preserves the formal result when local evidence capture is unavailable 846ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 697ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 562ms
     ✓ --since-pass-of skips failing runs and steps it does not name 835ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 605ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 374ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 381ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 402ms
     ✓ a failed importer search runs the whole check 391ms
     ✓ --changed-since=feature-base starts at the feature's start commit 445ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 336ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 426ms
   ✓ bkit tests red / green (52)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 379ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 502ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 452ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 484ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 589ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 334ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 525ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 373ms
     ✓ green: lists each gap kind, with the runner output 349ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 663ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 303ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 349ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 343ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 39619ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 509ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 324ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 337ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 320ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 335ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 303ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 536ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3720ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 943ms
     ✓ a genuinely new finding fails the gate 708ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 697ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 685ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 430ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 443ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 316ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 335ms
> [bkit] TRUNCATED HERE — 66 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 308ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 348ms
       ✓ real appended decision revisions reach only their run summary after resume 922ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 19990ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ renders header fields in the order the flags were given 306ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1084ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 355ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (94 tests) 1951ms
> [bkit] TRUNCATED HERE — 646 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/commands/workflow/review.test.ts (18 tests) 4218ms
   ✓ bkit review unit (18)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 374ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 513ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 728ms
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


stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1376ms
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

 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (94 tests) 5904ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 439ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 768ms
     ✓ challenge gate without --base sizes only the branch's own lines 317ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1292ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (22 tests) 1329ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 408ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1057ms
(node:68490) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 322ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 746ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 285ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 236ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 204ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (79 tests) 118ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 372ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 127ms
(node:73167) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:73167) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 110ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 25ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 414ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 348ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 27ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (42 tests) 19305ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 426ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 323ms
     ✓ snapshotting leaves the index and working tree as they were 344ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 389ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 409ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 833ms
     ✓ counts files committed since --base 439ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 644ms
     ✓ runs nothing and exits 0 when no file changed 402ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 382ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 579ms
     ✓ runs the --fallback gate even when no file changed, as it did before 598ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 372ms
     ✓ exits 4 when the gate could not run 614ms
     ✓ changed-since exits 81 with the holder read from the status file 616ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 609ms
     ✓ exits 1 when the gate exits 75 and writes no status file 630ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1199ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1804ms
     ✓ lists a file the subagent committed after the last step-done commit 572ms
     ✓ lists the same file when it is left uncommitted 562ms
     ✓ leaves out a file only the previous step's own commit touched 604ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 555ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 680ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 459ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 617ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 634ms

 Test Files  35 passed (35)
      Tests  3853 passed (3853)
   Start at  03:04:12
   Duration  293.44s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797353913634-10498-57a6ae27078d-PK4vyV/reports/vitest-39958.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797353913634-10498-57a6ae27078d-PK4vyV/reports/bats-rsccHw tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 614 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 379 ms
ok 3 refresh drops a file deleted in the index from the build # in 320 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 423 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 199 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 139 ms
ok 7 an absent doc is built from the starter # in 100 ms
ok 8 a doc with one marker stops the run and is not written # in 100 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 105 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 101 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 101 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/counters.js dist/commands/workflow/decisions.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js docs/capabilities.md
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
> [bkit] TRUNCATED — kept 2061 of 4170 lines (175 KB of 348 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
