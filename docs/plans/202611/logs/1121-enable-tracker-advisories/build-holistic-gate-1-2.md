
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/doctor.ts dist/checks/after/github.js dist/commands/install/doctor.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/doctor.ts dist/checks/after/github.js dist/commands/install/doctor.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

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

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (87 tests) 78596ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 345ms
     ✓ install --claude does not write Serena or graphify examples 529ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 316ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 367ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 910ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 893ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 909ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 1515ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 1607ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 1579ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 1408ms
     ✓ an adopted copy of every template survives upgrade and check 1682ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 1589ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 1515ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 558ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 2142ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 1254ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 854ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1275ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 1868ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1257ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1196ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 2318ms
     ✓ branded script migration is idempotent and dry-run writes nothing 1842ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1305ms
     ✓ a dry-run hook and CI token migration writes nothing 627ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 1613ms
     ✓ a second check-name migration writes nothing 1612ms
     ✓ a dry-run check-name migration writes and moves nothing 834ms
     ✓ a second Vale migration and a dry run write nothing 1808ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1296ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1247ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1363ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 852ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 884ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 944ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 909ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 887ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 987ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 863ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1029ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1183ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1152ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 655ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ starts the package runner for the install and the re-exec 514ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1223ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 1402ms
     ✓ migrates legacy ownership without changing project text or core ownership 1834ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 1358ms
     ✓ previews project document migration without mutating the checkout 812ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 1429ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 952ms
     ✓ upgrade names the missing root lint-staged config with the copy command 969ms
     ✓ install names the missing root lint-staged config under its own log prefix 888ms
     ✓ check names the missing root lint-staged config under its own log prefix 903ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 706ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 989ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 951ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 965ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 919ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 1959ms
     ✓ upgrade names each retired entry it removed 919ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 855ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 1738ms
     ✓ upgrade over a contained settings file changes only the retired line 918ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 698ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (1)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1305ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 115339ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 537ms
     ✓ produces byte-identical output to merge=union 373ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 580ms
     ✓ refuses a lockfile whose regenerate command fails 324ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 332ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 360ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 340ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 322ms
   ✓ branches push (21)
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 625ms
     ✓ runs exactly one git push 603ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 415ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 658ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 486ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 687ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 549ms
     ✓ --mode=abort pushes when the branch has no open PR 597ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 371ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 682ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 360ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 407ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1765ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 705ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1382ms
     ✓ a level local dev is a plain push, recording nothing extra 378ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 763ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 411ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 326ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 324ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 308ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 385ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 397ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 383ms
   ✓ branches scan-diff (41)
     ✓ --marker finds an added line carrying the marker outside docs/plans 382ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 312ms
     ✓ --marker reads a diff over 1 MiB 301ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 693ms
     ✓ a title that already carries the marker is left alone 719ms
     ✓ with no open PR: pushes the marker commit and edits no title 435ms
     ✓ a re-run is deduped: no second marker commit 494ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 577ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 595ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1081ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 608ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1229ms
     ✓ continues only the explicitly recorded target through the public merge command 795ms
     ✓ fetches the unseen feature head before classifying the base 546ms
     ✓ fast forwards the feature before either base path is chosen 1197ms
     ✓ merges divergent feature tips without rebasing either side 681ms
     ✓ continues the feature merge before starting a dev merge 1090ms
     ✓ publishes local code with a CI running head before bookkeeping 1218ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1672ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1109ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 878ms
   ✓ branches sync (28)
     ✓ Path B once dev moved; --head checks a given commit 340ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 357ms
     ✓ --merge-docs merges dev when docs/ is behind 396ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 404ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 629ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 623ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 500ms
     ✓ --merge-docs skips an empty bkit:generate script 442ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 370ms
     ✓ --merge-docs never merges on dev itself 345ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 464ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 485ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 439ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 468ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 601ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 926ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 746ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 681ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 601ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 770ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 563ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 653ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 466ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 302ms
     ✓ refuses --merge-docs with --head, and an unknown --head 305ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 447ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 536ms
     ✓ a failed install stops ship (16) 491ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 410ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 417ms
     ✓ exits 10 when the fetch fails 303ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 461ms
     ✓ names only the file whose branch version never reached dev 512ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 440ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 576ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 981ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 927ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 879ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 862ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2302ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2810ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 365ms
     ✓ local: names unpushed dev as the cause when the branch carries it 597ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 500ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1430ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1495ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 926ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4558ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 846ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1058ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1059ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 725ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1850ms
     ✓ land removes the worktree when only the copied .env is untracked 1543ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1083ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1160ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2172ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1134ms
     ✓ landPr refuses a main-based PR without retrying 615ms
     ✓ landPr refuses when the PR base is unknown 886ms
     ✓ PR not open (closed): stops (17) at once, no retry 1069ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 315ms
     ✓ --attempt names the merge round in a fix commit 362ms
     ✓ commits a rewritten and a deleted tracked file 367ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 342ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 335ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 388ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 317ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 312ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 120086ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 851ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 5446ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 654ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 552ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 528ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 652ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 946ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1214ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 591ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 487ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 487ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 479ms
     ✓ design installs dependencies like build and debug 518ms
     ✓ plan installs dependencies like build and debug 524ms
     ✓ design stops on a failed install (5) 495ms
     ✓ plan stops on a failed install (5) 755ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 631ms
     ✓ tracks origin/feat/{fid} when only the remote has it 562ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 484ms
     ✓ reports a package manager that could not run (127) apart from a failed install 573ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 943ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1580ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1625ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1103ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1408ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1102ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1526ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1376ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 823ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 844ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 797ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 792ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1094ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1119ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1064ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1275ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1297ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1121ms
     ✓ build: a leftover in a path with a space is set aside 1346ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1026ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1028ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1629ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1274ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1127ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1500ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1121ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 913ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 965ms
     ✓ build: restoring a file over a fully saved directory succeeds 910ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 819ms
     ✓ build: saves an ignored submodule commit alone 1273ms
     ✓ build: saves an ignored submodule commit beside a source edit 1282ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1552ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1281ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1289ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 819ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 848ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 975ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 931ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1077ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1016ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1021ms
     ✓ build: honors a stable excludes file with different case in the config 1030ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 770ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1112ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1061ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1044ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1081ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1033ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1481ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1131ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1008ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1136ms
     ✓ build: a submodule with a changed commit survives resume 1701ms
     ✓ build: a submodule with an inner edit survives resume 1544ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2184ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1083ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1137ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1637ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1793ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1075ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1050ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1031ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1268ms
     ✓ commits leftovers when a copy entry points outside the checkout 1078ms
     ✓ never commits the entries setup copies in from the main checkout 940ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1530ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 429ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 499ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 509ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 472ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 505ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 495ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 974ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1386ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1204ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 585ms
     ✓ leaves a clean worktree's history alone 1122ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1306ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1686ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1813ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1715ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1675ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1407ms
     ✓ does not mark a resumed worktree it did not create 928ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 310ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 543ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 774ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1202ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 744ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 46174ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 839ms
   ✓ preserves the requested event for selected-workflow verification 586ms
   ✓ requires selected other-workflow success at the exact pushed head 1225ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1393ms
     ✓ a CI selection keeps the failed job names, capstone left out 933ms
     ✓ saves no failed job count when no job failed 474ms
     ✓ filters branch and PR discovery by configured workflow and exact head 388ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 768ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1225ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 445ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 458ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 635ms
     ✓ checks the named repository base and fails closed on missing evidence 335ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 326ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 304ms
     ✓ rejects MCP capstone jobs belonging to another run 435ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 418ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 793ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1039ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 385ms
     ✓ a failed re-trigger push names the cause in the log 999ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 904ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 832ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 503ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 573ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 388ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 467ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 483ms
     ✓ CLI: verdict JSON, body scan, exit codes 361ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 462ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 631ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 583ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 578ms
     ✓ re-trigger on dev only uses the record of its own FID 308ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 311ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1109ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 647ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 599ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 719ms
     ✓ debug: a failure test run is a failed run 454ms
     ✓ debug: a timed_out test run is a failed run 671ms
     ✓ debug: a startup_failure test run is a failed run 517ms
     ✓ debug: a test run still in progress or cancelled is not returned 510ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 735ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 764ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1177ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 317ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1299ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 302ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 312ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 323ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 318ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (248 tests) 143939ms
   ✓ bkit workflows start (18)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 342ms
   ✓ bkit workflows close (26)
     ✓ writes one completeness row per close 348ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 314ms
   ✓ bkit workflows handover (61)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 650ms
     ✓ --flush with nothing to record commits and pushes nothing 352ms
     ✓ --flush carries the named worktree's logs into the dev commit 617ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1008ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1448ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1208ms
     ✓ closePr titles the PR by the record it carries 1195ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12310ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1931ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1865ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1008ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1178ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1484ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1171ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1030ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1653ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11991ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1149ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1071ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1435ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1083ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1074ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1163ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1091ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1134ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1013ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1131ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1077ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1933ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1810ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2185ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1388ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1300ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2460ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 951ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1205ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 373ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 490ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 332ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 905ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1042ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 863ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 901ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 778ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 785ms
     ✓ --push on dev never carries a row whose references name another feature 805ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 773ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1343ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1415ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 815ms
     ✓ preserves unlanded file deletions and ledger additions on close 1725ms
     ✓ preserves dirty work and uncertain branch evidence during close 1871ms
     ✓ preserves a local feature ref changed after its cleanup proof 2638ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1091ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 800ms
     ✓ a close that landed releases the lock 984ms
     ✓ removes the worktree before it releases the lock 1046ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1626ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12468ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2835ms
       ✓ closePr refuses when the PR base is unknown 1572ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1201ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 469ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 592ms
     ✓ a second run's record does not let this FID's close commit 326ms
     ✓ record is present after workflows close and before the push 591ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1229ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1137ms
       ✓ a run closed by workflow-failed keeps no parked copy 1169ms
       ✓ a run closed by workflow-done keeps no parked copy 1206ms
       ✓ a FAILED run gets no row 1190ms
       ✓ a DONE run gets no row 1143ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1042ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 491ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 437ms
     ✓ puts each --line after the summary, in flag order 362ms
     ✓ --summary prints the file and keeps a copy in --outbox 360ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 370ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 50785ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1372ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 411ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 500ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 392ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 343ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 538ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 307ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 565ms
   ✓ bkit steps finish (30)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 315ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 312ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 547ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 321ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 304ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 424ms
     ✓ writeStepRow refuses when a recorded path changed 506ms
     ✓ writeStepRow appends its commit sha to the record 411ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 594ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 319ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 322ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 379ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 648ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 422ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 422ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 604ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 360ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 357ms
     ✓ the tests step's finish passes its own group's and taken-over tests 381ms
     ✓ lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test 307ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 407ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 409ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 436ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 374ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 328ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 313ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 388ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 4288ms
     ✓ the gaps-remediate and holistic steps build the output too 669ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 346ms
     ✓ an empty bkit:generate script counts as undeclared 381ms
     ✓ a step that is not a code step never runs bkit:generate 365ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 545ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 542ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 544ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 611ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 546ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 693ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 641ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 523ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 519ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 748ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1191ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 340ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 334ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 360ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 520ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (69 tests) 56058ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 327ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 640ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 771ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 1089ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 532ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 590ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 598ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 718ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 778ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 751ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 763ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 393ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 716ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 686ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 737ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 623ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 655ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 634ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 312ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 696ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 1247ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 1971ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 1967ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 2374ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 2255ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 1419ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 2557ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 1758ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 1882ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 1867ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 610ms
     ✓ a --codex install tells the reader how to act on the private-key status 621ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 656ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 2020ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 2050ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 1684ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 1626ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 1040ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 1182ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 2165ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 1794ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 1243ms
     ✓ preserves the contents of a legacy managed document when reinstalling 1267ms
     ✓ registers an adopted starter without duplicating project rows 1904ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 1870ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 64362ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 10512ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1696ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1451ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 942ms
     ✓ node — with no report path the test file is left as it was 10426ms
     ✓ bats — with no report path the test file is left as it was 1901ms
     ✓ node — with no report path the test file is left as it was 1448ms
     ✓ vitest — with no report path the test file is left as it was 966ms
     ✓ a run naming files of two kinds is refused as a usage error 478ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 588ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 748ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 485ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 454ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 717ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 655ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30890ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (251 tests) 45427ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 746ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 493ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 300ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 348ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 312ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 312ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 365ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 464ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 328ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 480ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 337ms
     ✓ PASS is 0 failures with or without reports 373ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 309ms
     ✓ a log under the outbox is named main-checkout relative in the record 324ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 559ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 317ms
     ✓ numbers runs within the workflow's active run and per step 573ms
     ✓ tests run --file records the tested snapshot on its test-run row 337ms
     ✓ a FAIL test-run row records each failing case as file and name 308ms
     ✓ a PASS test-run row records no failed tests 580ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 328ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 428ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 389ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 642ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 560ms
     ✓ --since-pass-of skips failing runs and steps it does not name 795ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 609ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 451ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 411ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 414ms
     ✓ a failed importer search runs the whole check 434ms
     ✓ --changed-since=feature-base starts at the feature's start commit 587ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 422ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 941ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 467ms
     ✓ a failing required push gate leaves the failed marker 442ms
     ✓ uncommitted code blocks the receipt until it is committed 466ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 518ms
     ✓ only the required push gate records a receipt 473ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 529ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 353ms
     ✓ a planned test that passes is a vacuous gap, exit 1 447ms
     ✓ a planned test absent from a loaded report is a missing gap 310ms
     ✓ a file that fails to load is a red of kind red-not-loaded 377ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 363ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 810ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 302ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 310ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 578ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 322ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 376ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 501ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 398ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 437ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 404ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 461ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 378ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 447ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 309ms
       ✓ a resumed tests red skips a taken-over entry 432ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 541ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 726ms
     ✓ green: a passed-accepted test is already landed, not a gap 489ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 593ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 625ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 564ms
       ✓ green leaves a changed test the plan no longer names out of changed 504ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 517ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 356ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 457ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 498ms
     ✓ green: --group audits only that group's tasks 418ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 458ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 506ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 400ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 532ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 419ms
     ✓ green: lists each gap kind, with the runner output 414ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 666ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 21628ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 611ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 457ms
     ✓ always writes the marker, even with no plan 475ms
     ✓ writes the linear marker shape, taking the tracker from package.json 634ms
     ✓ writes the jira marker shape, taking the tracker from package.json 495ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 454ms
     ✓ retries a failed create once, and exits 5 when it fails twice 395ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 356ms
     ✓ exits 6 when the created PR's base is not --base 395ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1174ms
     ✓ refuses merged entry when current feature evidence cannot be read 429ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 380ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 365ms
     ✓ exits 1 with found=false when there is none 369ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 305ms
     ✓ exits 4 when gh errors and 80 when it needs auth 317ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 418ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 360ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 339ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 351ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 312ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 396ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 30128ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 762ms
     ✓ runs code.ts through its declared gate in the built checkout 718ms
     ✓ runs code.ts through its declared gate in the built checkout 711ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 863ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1126ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1183ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1088ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 768ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 444ms
     ✓ runs the full gate for replayed debug code 726ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 832ms
     ✓ installs local dependencies against the built target tree 1015ms
     ✓ runs the configured frozen install even without root dependencies 851ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 867ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 850ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 927ms
     ✓ never pushes local dev commits missing from origin/dev 913ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1712ms
     ✓ dev moved before every push: exhausted, nothing landed 2432ms
     ✓ any other refusal is returned, not retried 1134ms
     ✓ pushToDev replays a commit range onto origin/dev 971ms
     ✓ a replay retries on the new dev when dev moved 1598ms
     ✓ pushToDev log line names what it lands 833ms
     ✓ runs no git hooks in the throwaway checkout, and says so 850ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 990ms
     ✓ a push that fails without a server answer is returned once, never retried 859ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1266ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1133ms
     ✓ lands from a clone whose fetch refspec omits dev 1078ms
     ✓ build throwing stops the landing and removes the throwaway checkout 363ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 17487ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 2316ms
     ✓ a foreign commit made mid-run never reaches the remote 2121ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 2104ms
     ✓ push from a level local dev is a plain push 1054ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2263ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1520ms
     ✓ two records on dev: each push selects its own FID's commits 2254ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 861ms
     ✓ close commit tree excludes foreign files 1453ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1537ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (148 tests) 17443ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 536ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 315ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 336ms
     ✓ --path records its commit on the run's record, like every other commit mode 338ms
     ✓ a recorded ledger commits only the rows the run appended 493ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 688ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 620ms
     ✓ commitBookkeeping refuses when a recorded path changed 309ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 315ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 307ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 321ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 45126ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 693ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1181ms
     ✓ says so when the adopted worktree has no hooks directory 599ms
     ✓ does not report a ~ hooks directory that exists 436ms
     ✓ names no package install for a missing hooks directory outside the checkout 832ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 595ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 590ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 574ms
     ✓ debug in place on dev from a linked worktree records its own checkout 571ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 471ms
     ✓ a new run of the same FID rewrites startSha 827ms
     ✓ a resume of the same FID reuses the record 783ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 932ms
       ✓ drops a commit id that is not on the branch 942ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 887ms
       ✓ writes an empty commit list when the run has no run-commits row 957ms
       ✓ ignores a row from before the open run started 1018ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1227ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1178ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1048ms
       ✓ ignores the row on origin/dev when the run there is closed 1137ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 999ms
         ✓ wins over the row on origin/dev, which is then not needed 1199ms
         ✓ wins over the row in the checkout's own log while the run is open 1019ms
         ✓ still drops a commit id that is not on the branch 1017ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1141ms
         ✓ is ignored when it was parked for another workflow 1091ms
         ✓ is removed once the record is rebuilt 1000ms
         ✓ is removed when the live record already stands for the open run 814ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 496ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 488ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 587ms
     ✓ a stale record without a lock is replaced 660ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 484ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1973ms
     ✓ names inherited commits and ship recovery in the refusal 566ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 629ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 436ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 513ms
       ✓ preserves staged-only mode during landed cleanup 508ms
       ✓ preserves staged-only type during landed cleanup 501ms
       ✓ preserves staged-only deletion during landed cleanup 515ms
       ✓ removes landed staged content when both index and working contents are on dev 534ms
       ✓ deletes the proved local and remote branch at their landed tips 653ms
       ✓ retains the remote branch when origin refuses its conditional deletion 969ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 929ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 975ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 489ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 14078ms
   ✓ snapshotTree / changedBetween (6)
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 353ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 442ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 680ms
     ✓ counts files committed since --base 353ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 449ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 521ms
     ✓ runs the --fallback gate even when no file changed, as it did before 556ms
     ✓ exits 4 when the gate could not run 519ms
     ✓ changed-since exits 81 with the holder read from the status file 523ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 529ms
     ✓ exits 1 when the gate exits 75 and writes no status file 536ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 573ms
     ✓ lists the same file when it is left uncommitted 737ms
     ✓ leaves out a file only the previous step's own commit touched 541ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 599ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 670ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 591ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 698ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 767ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 15261ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 668ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 535ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 370ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 341ms
     ✓ completes missing subagent attribution before a real append 386ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 374ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2218ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 302ms
     ✓ resolves a pending ledger intent after its invocation is stale 332ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 5042ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 786ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1047ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 907ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (145 tests) 6690ms
   ✓ bkit decisions counts (38)
     ✓ Try again is offered for every base verdict 360ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (18 tests) 9606ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 628ms
     ✓ a failing file absent at the base commit is the branch's 340ms
     ✓ a failed base install reads unknown and removes the worktree 355ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 482ms
     ✓ copies the worktreeCopy entries into the base checkout 468ms
     ✓ a base file run that writes no report reads unknown 485ms
     ✓ a CI run that cannot settle the base falls back to the local run 2586ms
     ✓ a pull_request-event CI run at the base sha does not settle none 525ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 472ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 470ms
     ✓ the base test run does not inherit the hooks-off git config 476ms
     ✓ adopt follows the run's runtimeWorktrees 1117ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 8590ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 629ms
     ✓ requires a provider only for installed OpenCode agents: true 515ms
     ✓ exits 0 on a minimal consumer (no crash) 502ms
     ✓ prints [bkit-doctor] log prefix 534ms
     ✓ prints Payload roots line (WS5-T1) 511ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 513ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 495ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 504ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 342ms
     ✓ writes zero files (purely read-only — write-set assertion) 343ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 342ms
     ✓ reports opencode as absent when .opencode/ does not exist 348ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 509ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 487ms
     ✓ keeps singular provider: format when only one provider installed 361ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 522ms
     ✓ marks the active provider with (active) label in doctor output 524ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 8586ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 351ms
     ✓ keeps each context's own section banner and drops every other context's 814ms
   ✓ bkit context diff (10)
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 313ms
     ✓ --reset-log empties the step's clamp log before the record lands 442ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 343ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 433ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 426ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (43 tests) 2515ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 566ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 3706ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1317ms
     ✓ runGit names ENOBUFS when output passes the limit 582ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 589ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 4777ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 581ms
     ✓ workflow progress command wiring progress specialized completion producers 2251ms
     ✓ progress excludes noncompletions 944ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (104 tests) 5615ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 545ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2882ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 2260ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (52 tests) 2465ms
   ✓ bkit tasks currency (6)
     ✓ currency judges base...against (origin/dev), not base...HEAD 452ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1970ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 845ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 1584ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1258ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 1617ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 336ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (48 tests) 1324ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 351ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 593ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 698ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (355 tests) 578ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 570ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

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

 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 226ms
stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-cKSVXb/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 120ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (55 tests) 297ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 90ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (83 tests) 791ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 87ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 146ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 48ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 68ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 38ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 40ms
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

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 37ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 95ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 36ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 6ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 22ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 7ms

 Test Files  54 passed (54)
   Affected  54 of 249 test files (related to 6 files)
      Tests  4151 passed (4151)
   Start at  03:13:59
   Duration  242.30s (tests 99%, import 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1121-enable-tracker-advisories/build-holistic-gate-2.log.reports/vitest-8559.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/commands/install/doctor.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 70ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 55ms

 Test Files  2 passed (2)
      Tests  80 passed (80)
   Start at  03:18:02
   Duration  324ms (tests 33%, import 29%, transform 24%, setup 13%, worker 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1121-enable-tracker-advisories/build-holistic-gate-2.log.reports/vitest-39063.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/doctor.ts
Found 0 warnings and 0 errors.
Finished in 191ms on 4 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/doctor.ts dist/checks/after/github.js dist/commands/install/doctor.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
