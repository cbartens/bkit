
> @cbartens/bkit@6.4.0 bkit:gate:changed /home/user/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/README.md .bkit/cloud.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/pipeline.md .bkit/version .bkit/workflows.md .husky/pre-push .lintstagedrc.json dist/checks/after/github.js dist/install/modules/core.js dist/shared/settings.js docs/deployments.md docs/migrations.md docs/security.md docs/testing.md package.json


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 13000ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 551ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (329 tests) 17654ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 319ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 736ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 966ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 383ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 482ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 310ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 380ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 411ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 390ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on linux
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (151 tests | 1 skipped) 4503ms
   ✓ vitest.setup.ts host session isolation (3)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 1878ms
     ✓ vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry 552ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 444ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (155 tests) 273ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 39536ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 752ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 587ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 641ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 334ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 715ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 327ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 306ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 433ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 345ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 635ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 329ms
       ✓ null/with-workflows 313ms
       ✓ array/no-workflows 308ms
       ✓ array/with-workflows 343ms
       ✓ string/no-workflows 325ms
       ✓ string/with-workflows 325ms
       ✓ deleted/no-workflows 327ms
       ✓ deleted/with-workflows 323ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 309ms
       ✓ deleted/with-workflows 306ms
       ✓ null/no-workflows 302ms
       ✓ string/with-workflows 316ms
       ✓ number/with-workflows 310ms
     ✓ steps finish bounds generation and records timeout without committing 1056ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 345ms
     ✓ the gaps-remediate and holistic steps build the output too 660ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 637ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 627ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 628ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 322ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 344ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 320ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 382ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 325ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 337ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 427ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 727ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 336ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 345ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 313ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 371ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 335ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 342ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 325ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 322ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 30961ms
   ✓ branches sync feature coverage (3)
     ✓ retains coverage across proven automatic dev integration and bookkeeping 428ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 480ms
     ✓ continues only the explicitly recorded target through the public merge command 330ms
     ✓ fast forwards the feature before either base path is chosen 447ms
     ✓ continues the feature merge before starting a dev merge 458ms
     ✓ publishes local code with a CI running head before bookkeeping 505ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 628ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 405ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 304ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 382ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 362ms
   ✓ branches sync (37)
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 532ms
   ✓ branches land (29)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 790ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 816ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 848ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 647ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 988ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1257ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 415ms
     ✓ local: names unpushed dev as the cause when the branch carries it 439ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 388ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 352ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 373ms
     ✓ uses tree entry equivalence for design and plan land cleanup 996ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 815ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 557ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 788ms
     ✓ land removes the worktree when only the copied .env is untracked 936ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 616ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 631ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 816ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 774ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 19331ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 323ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 341ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 321ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 365ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (446 tests) 755ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /tmp/bkit-tiers-test-z5NWxe/architecture.md — skipping (expected exactly one start/end)

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
[bkit] .agents/plugins/bkit/hooks.json: would remove "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.
[bkit] .agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained
[bkit] .agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.Stop, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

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

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a consumer hook beside a moved bkit hook is kept and not reported
[bkit] .agents/plugins/bkit/hooks.json: removed "node .agents/plugins/bkit/hooks/bkit-rules.cjs" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
[bkit] .agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.toString, a hook bkit now runs under SessionStart.
[bkit] .agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.constructor, a hook bkit now runs under SessionStart.
[bkit] .agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.__proto__, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
[bkit] .agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
[bkit] .agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (162 tests) 413ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (329 tests) 236ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 13797ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 376ms
   ✓ requires selected other-workflow success at the exact pushed head 584ms
   ✓ bkit runs locate (16)
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 354ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 368ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1032ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1053ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 372ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 6836ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 706ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (212 tests) 56681ms
   ✓ waiting question handovers (10)
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 673ms
   ✓ unattended workflow waiting (26)
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 525ms
   ✓ bkit workflows handover (62)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 318ms
     ✓ --flush carries the named worktree's logs into the dev commit 331ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 334ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 362ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 336ms
     ✓ closePr titles the PR by the record it carries 336ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10785ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 536ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 590ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 393ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 330ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 351ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 360ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 395ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 514ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10584ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 375ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 383ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 515ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 378ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 377ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 409ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 419ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 415ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 367ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 410ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 385ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 536ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 565ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 602ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 416ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 390ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 547ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 412ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 394ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 342ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 393ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 339ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 388ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 363ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 368ms
     ✓ --push on dev never carries a row whose references name another feature 355ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 334ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 589ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 846ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 376ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 357ms
       ✓ a run closed by workflow-failed keeps no parked copy 352ms
       ✓ a run closed by workflow-done keeps no parked copy 350ms
       ✓ a FAILED run gets no row 362ms
       ✓ a DONE run gets no row 371ms
     ✓ failed handover from dev removes the record and keeps recorded paths 353ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (122 tests) 973ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (143 tests) 2616ms
   ✓ status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop 465ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 5774ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 890ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 829ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 912ms
     ✓ counters progress raises on repeats during closing or unknown after round one 571ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 339ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 408ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (30 tests) 3585ms
   ✓ test-proof (WS-2) (30)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 384ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 421ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 367ms
     ✓ re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts 601ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (36 tests) 169ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/context.test.ts (141 tests) 3929ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section banner and drops every other context's 658ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (96 tests) 1688ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 3897ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 393ms
(node:28440) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (154 tests) 410ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 2078ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 33023ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 469ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1076ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 492ms
     ✓ preserves unlanded file deletions and ledger additions on close 1084ms
     ✓ preserves dirty work and uncertain branch evidence during close 911ms
     ✓ preserves a local feature ref changed after its cleanup proof 803ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 501ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 374ms
     ✓ a close that landed releases the lock 484ms
     ✓ removes the worktree before it releases the lock 466ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 539ms
       ✓ a second refused close for one FID reuses the open ship-close PR 10829ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1320ms
       ✓ closePr refuses when the PR base is unknown 437ms
     ✓ leaves a worktree no workflow created, and its branch, in place 468ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (191 tests) 1257ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (84 tests) 1253ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (136 tests) 18204ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits from the row on origin/dev when the handover landed 335ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 324ms
       ✓ ignores the row on origin/dev when the run there is closed 311ms
       ✓ from the parked local copy (8)
         ✓ wins over the row on origin/dev, which is then not needed 333ms
         ✓ is ignored when it was parked for another workflow 314ms
         ✓ is removed once the record is rebuilt 330ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 462ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 336ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 326ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 776ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 309ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (159 tests) 151ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 56ms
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

 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 1478ms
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
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/shared/chats.test.ts (40 tests) 618ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 31358ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 415ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 366ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 986 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 440 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 3078ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1297ms
     ✓ runGit names ENOBUFS when output passes the limit 507ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 505ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2318ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 447ms
     ✓ a genuinely new finding fails the gate 417ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 410ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 399ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 976ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 596ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1259ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1277ms
   ✓ proveAtParent shared detached-worktree runner (8)
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2520ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 2359ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 84ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
> [bkit] TRUNCATED HERE — 63 lines omitted. Dropped content was NOT read.
     ✓ a replay retries on the new dev when dev moved 406ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 377ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 475ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 961ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 925ms
> [bkit] TRUNCATED HERE — 91 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 7548ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 460ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 500ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 382ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 359ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 1067ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 1032ms
   ✓ post-fix progress includes intermediate commits since the preceding step 845ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 519ms
   ✓ only tests pause early on stuck or worse progress 418ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 374ms
> [bkit] TRUNCATED HERE — 172 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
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

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > shipped Google role defaults render Neon while an explicit Carbon override affects only its role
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md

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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes the cloud setup doc at 0600, and its own sweeps leave it there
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > a dry run writes no secrets
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] [dry-run] antigravity: .agents/plugins/bkit/plugin.json
[test] [dry-run] antigravity: GEMINI.md
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks.json
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 347ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 10256ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 764ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 722ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 404ms
     ✓ a pending attempt whose process is gone is not treated as running 388ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 732ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 387ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ runs at normal speed and says so when the lock script is too old 1062ms
       ✓ changes nothing when the variable is '' 1043ms
       ✓ changes nothing when the variable is '0' 1053ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 332ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 179ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests | 1 skipped) 245ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 560ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 350ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 69ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 199ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 21ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 41ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 1326ms
   ✓ ledger selection boundaries (6)
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 587ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 433ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 42ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 981ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 303ms
     ✓ emits complete receipts only after all selected job logs succeed 476ms
 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests | 1 failed) 217ms
   ✓ the test budget is CI-strict and a fixed multiple locally (7)
     ✓ limitFactor returns 1 under CI 2ms
     ✓ limitFactor returns LOCAL_HANG_FACTOR off CI 0ms
     ✓ tierTimeouts gives the strict bases under CI 1ms
     ✓ tierTimeouts gives 6x the bases locally 0ms
     ✓ localLimit scales a file's own limit locally only 0ms
     ✓ keeps the 5s unit and 30s integration bases 0ms
     ✓ the budget reads no load 0ms
   ✓ the configs read the fixed budget (2)
     ✓ vitest.config.ts spreads unitTimeouts and plans no load 0ms
     ✓ the bats local default matches the integration hang limit 1ms
   ❯ no test file sets a bare limit (2)
     × no test file sets a bare numeric test or hook limit 67ms
     ✓ CONTROL — a bare numeric test limit is caught 0ms
   ✓ no test file sets a limit through a named constant (2)
     ✓ CONTROL — a test limit set through a named numeric constant is caught 1ms
     ✓ no test file sets a numeric test limit through a named constant 52ms
   ✓ a run lists each test file as it finishes, whoever starts it (2)
     ✓ names the default reporter, because Vitest picks a failures-only one for an AI agent 81ms
     ✓ keeps the JUnit report of a gate run and the annotations of a GitHub Actions run 9ms
   ✓ the runners re-read the budget per test file (4)
     ✓ vitest.config.ts spreads the unit budget 0ms
     ✓ vitest.setup.ts re-reads it with vi.setConfig 0ms
     ✓ CONTROL — a setup that hard-codes a timeout is caught 0ms
     ✓ CONTROL — a config without the spread is caught 0ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 233ms
stdout | .bkit/core/engine/install/modules/claude.test.ts > renderClaudeAgentsCommands & applyClaudeAutoCompactWindow > renderClaudeAgentsCommands inserts configured autoCompactWindow as last frontmatter key on agents only
[bkit] write: .claude/commands/bkit-auto.md
[bkit] write: .claude/commands/bkit-build.md
[bkit] write: .claude/commands/bkit-debug.md
[bkit] write: .claude/commands/bkit-design.md
[bkit] write: .claude/commands/bkit-plan.md
[bkit] write: .claude/commands/bkit-ship.md
[bkit] write: .claude/agents/bkit-audit-generate.md
[bkit] write: .claude/agents/bkit-build-challenge-1.md
[bkit] write: .claude/agents/bkit-build-challenge-2.md
[bkit] write: .claude/agents/bkit-build-install-skills.md
[bkit] write: .claude/agents/bkit-build-plan-convert.md
[bkit] write: .claude/agents/bkit-build-plan-current.md
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit] write: .claude/agents/bkit-build-plan-tasks.md
[bkit] write: .claude/agents/bkit-build-plan-tests.md
[bkit] write: .claude/agents/bkit-build-plan-verify.md
[bkit] write: .claude/agents/bkit-build-test-proof.md
[bkit] write: .claude/agents/bkit-debug-abort-handover.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit] write: .claude/agents/bkit-debug-failure-soak.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit] write: .claude/agents/bkit-design-generate.md
[bkit] write: .claude/agents/bkit-design-organise.md
[bkit] write: .claude/agents/bkit-design-review-1.md
[bkit] write: .claude/agents/bkit-design-review-2.md
[bkit] write: .claude/agents/bkit-design-spike.md
[bkit] write: .claude/agents/bkit-design-update.md
[bkit] write: .claude/agents/bkit-plan-generate.md
[bkit] write: .claude/agents/bkit-plan-review-1.md
[bkit] write: .claude/agents/bkit-plan-review-2.md
[bkit] write: .claude/agents/bkit-plan-scope-check.md
[bkit] write: .claude/agents/bkit-plan-update.md
[bkit] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit] write: .claude/agents/bkit-ship-update-docs.md
[bkit] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit] write: .claude/agents/bkit-utility-update-decisions.md
[bkit] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit] write: .claude/agents/bkit-utility-update-documentation.md
[bkit] write: .claude/agents/bkit-utility-update-failures.md
[bkit] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit] write: .claude/agents/bkit-utility-update-tracker.md
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate-raised.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose-raised.md

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 50ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 22ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 18ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 66ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 34ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 18ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (12 tests) 89ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 19ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 1372ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 68ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 40ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 41ms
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

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records widenedFingerprint of the Cursor and Codex list
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves widenedFingerprint when allowed-domains changes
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 68ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 14ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 13ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 567ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 417ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 111ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 244ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests | 1 skipped) 997ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 985ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 38ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 458ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 18ms
(node:1523) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:1523) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:1523) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:1523) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 62ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 45ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 47ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 351ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 59ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 25ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 2461ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 2449ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 9ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 10ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 10ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 313ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 18ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 7ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 52ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 180ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 6ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 26ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1416ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 303ms
     ✓ limits execSync and execFileSync the same way 605ms
     ✓ stops a child that ignores SIGTERM at the remaining time 301ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 28ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 19ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 7ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27667) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 20409ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 19007ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts > no test file sets a bare limit > no test file sets a bare numeric test or hook limit
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/engine/audits/repo/lint-staged.integration.test.ts",
+ ]

 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts:124:23
    122|     );
    123|     const offenders = files.filter((f) => BARE.test(read(f)));
    124|     expect(offenders).toEqual([]);
       |                       ^
    125|   });
    126|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 210 passed (211)
      Tests  1 failed | 11217 passed | 6 skipped (11224)
   Start at  02:24:14
   Duration  168.45s (tests 94%, transform 3%, import 3%, setup 1%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798597453477-27731-61be11a40f24-oxm4O9/reports/vitest-27943.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/tmp/bkit-gate-exec-gen-1798597453477-27731-61be11a40f24-oxm4O9/reports/node-27912.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (77.828813ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (86.109369ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (35.460515ms)
✔ changed gate executes selected checks and propagates failures (797.270837ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (179.825181ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (37.659488ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (42.745842ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (132.213747ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (74.039063ms)
✔ format skips a changed symlink instead of failing on it (929.232874ms)
✔ format still fails a changed regular file prettier would rewrite (972.51364ms)
✔ passes the limit args to the node --test stage (1061.795541ms)
✔ a changed workflow or prompt file runs the text ceiling test (83100.798979ms)
✔ a changed or deleted rules master runs the text ceiling test (42.910956ms)
✔ a deleted tracked prompt file runs the text ceiling test (22.609491ms)
✔ a missing ceiling test file fails the named stage when a text path changed (17.616753ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (43.792622ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (28.292163ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (24.39714ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1282.800041ms)
✔ prose stage passes on a clean changed covered .md file (1355.083276ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1066.35793ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1183.951446ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4042.545137ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2193.541346ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2197.550304ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (7.764946ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (538.895549ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (71.948131ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (348.711502ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (168.576353ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (177.163314ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (144.043775ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (201.75651ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (168.734987ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (187.772128ms)
ℹ tests 36
ℹ suites 0
ℹ pass 36
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 101070.025711

[bkit:gate:changed] named: bats --report-formatter junit --output /tmp/bkit-gate-exec-gen-1798597453477-27731-61be11a40f24-oxm4O9/reports/bats-wUNgbj tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats
1..35
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 74 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 72 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 75 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 73 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 75 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 75 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 66 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 70 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 76 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 72 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 72 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 68 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 75 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 79 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 235 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 240 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 75 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 74 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 76 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 91 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 78 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 76 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 75 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 116 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 9 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 10 ms
ok 27 stub: the response selector is cleared before running its body # in 9 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 13 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 15 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 12 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 10 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 14 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 8 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 21 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 36 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/README.md .bkit/cloud.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/pipeline.md .bkit/workflows.md .lintstagedrc.json dist/checks/after/github.js dist/install/modules/core.js dist/shared/settings.js docs/deployments.md docs/migrations.md docs/security.md docs/testing.md package.json
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/cloud.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/workflows.md --glob=docs/deployments.md --glob=docs/migrations.md --glob=docs/security.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 8 files.
passed: true
skipped: null
files: 8

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /home/user/bkit
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /home/user/bkit
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /home/user/bkit
> bkit ci slop

[bkit-ci] base 726feefb7c0af82d10fc4839d184f2e8fd7a7b9e (726feefb7c0af82d10fc4839d184f2e8fd7a7b9e) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 726feefb7c0af82d10fc4839d184f2e8fd7a7b9e
base: 726feefb7c0af82d10fc4839d184f2e8fd7a7b9e
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] instructions: tsx .bkit/core/engine/tools/instructions.ts

[bkit:gate:changed] mirror: bkit check
[bkit-check] Running in check (dry-run) mode
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] Running template copies pass
[bkit-check] 0 write(s) would occur.
[bkit] What's new in v6.4.0: [6.4.0] — 2026-12-29
Added, Changed, Fixed, Upgrade Notes

==========================================================
bkit advisories
==========================================================

12 finding(s) — 0 blocker, 12 advisory.

INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.

--- 1/12 [advisory] plan-task-markers-missing ---
Detect: 3 plans have no task markers and will be converted to group and task blocks on the next `/bkit-build` of their FID: `docs/plans/202610/504-example-project-plan.md`, `docs/plans/202610/650-workflows-prompt-alone-plan.md`, `docs/plans/202610/651-sops-env-backup-plan.md`.
Action: Nothing to do by hand: this matters only for builds still to run, and plans of shipped FIDs are not listed.

--- 2/12 [advisory] cursor-gui-isolation ---
Detect: Cursor's MCP token placeholders (${BKIT_GH_TOKEN}, …) resolve from process.env. Dock/Finder-launched Cursor does not inherit the login-shell / direnv env.
Action: [cursor] Use `bkit cursor` to launch Cursor — it execs the binary directly with .bkit/.env merged into the environment so MCP tokens resolve correctly. Quit Cursor first (a running instance will not see the new env). Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) then relaunch from Dock.

--- 3/12 [advisory] opencode-setup ---
Detect: opencode host installed (provider: openrouter). The opencode CLI and your provider credentials are required before running agents.
Action: opencode setup for provider "openrouter":

  1. Set BKIT_OPENROUTER_API_KEY in your environment / .bkit/.env:
     BKIT_OPENROUTER_API_KEY=<your-api-key>
  2. Provider base URL is pre-seeded: https://openrouter.ai/api/v1.
  3. Launch opencode: `opencode` (CLI, reads .opencode/opencode.json automatically), or
     `bkit opencode` to launch the desktop app with .bkit/.env merged into its environment.
     macOS GUI apps launched from the Dock/Finder do not inherit the login-shell / direnv
     env — {env:KEY} placeholders in opencode.json resolve empty without this. Quit the
     running app first (a running instance ignores the new env).
  4. Model IDs: all four providers (openrouter, ollama, opencode-zen, opencode-go) install ready-to-run curated per-agent pins. Re-pin any agent via .bkit/prompts.md § Model Overrides or by probing the provider's live /v1/models — see .bkit/providers.md § Provider models. NOTE: every ollama pin (deepseek-v4.1-flash:1214) needs a paid Ollama plan. opencode-go pins (deepseek-v4.1-flash, gemini-4-argon) — prefer pins that stay within the Go 5h usage window; opencode-zen pins are existence-validated via models.dev (the /zen/v1/models REST probe cannot see Go-only models — models.dev is the source of truth).
  5. Verify with: `bkit doctor` (credentials + tools) and `bkit status` (installed hosts + providers).

--- 4/12 [advisory] codex-setup ---
Detect: codex host installed (.codex/agents + .agents/skills/bkit-*).
Action: Four things that differ from the other hosts:
1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.
2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.
3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.
4. SHELL READS OF SECRET FILES. Private-key shell reads are configured to deny, not verified on a real Codex host: a command that prints a private key's content or sends it off the machine (`cat`, `head`, `grep`, `dd if=`, `git show HEAD:key.pem`, `openssl rsa -in`, `curl -d @key.pem`, `scp key.pem host:`) for `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `*.pem`, `*.p12`, `*.pfx` or `*.key`, or for a glob that can match one (`~/.ssh/*`). A command that only uses a key (`ssh -i`, `curl --cacert`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and `xargs`, `find -exec` or a script language are not caught. To act on it: trust the `.codex/` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the `.codex/` layer, write a synthetic `id_rsa` containing no real key, ask Codex to run `cat ./id_rsa`, and confirm a control that the same hook denies (`bkit tests jump`) is also denied; if the control is not denied the hook did not run. A shell read of a `.env` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (`.envrc`) and do not rely on this hook to protect `.env` files.

--- 5/12 [advisory] antigravity-setup ---
Detect: antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).
Action: Three things that differ from the other hosts:
1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).
3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.

--- 6/12 [advisory] antigravity-codex-skill-overlap ---
Detect: Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).
Action: In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.

--- 7/12 [advisory] tracker-setup-github ---
Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, the Marketplace plugin account sign-in where offered; else run `agy mcp add --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" github https://api.githubcopilot.com/mcp/`, then `chmod 600 ~/.gemini/config/mcp_config.json` (that file holds the token in plain text).

--- 8/12 [advisory] cloud-router ---
Detect: Cloud agents: post-CI auto-routing is configured for `claude` (`.github/workflows/bkit-cloud.yml` present). The Claude GitHub App is required — run `/install-github-app` (Claude Code CLI) once if not already done.
Action: The workflow requires: the `BKIT_ANTHROPIC_API_KEY` repo secret OR the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (keyless workload identity federation), the Claude GitHub App (`/install-github-app`), and GitHub Actions write permissions (org AND repo). See the `bkit-auto-setup` advisory (emitted by `bkit install --auto=claude`) and bkit's `cloud.md` § Post-CI auto-routing for the full checklist.

bkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".

--- 9/12 [advisory] cloud-secrets-three-locations ---
Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
Action: Set each secret in the required locations:

1. **GitHub Actions** (used by bkit-cloud.yml and your own workflows):
       gh secret set BKIT_ANTHROPIC_API_KEY --body='<value>'

       Verify: `gh secret list | grep -E 'BKIT_ANTHROPIC_API_KEY'`

       Keyless alternative for bkit-cloud.yml (workload identity federation): leave the secret unset and set the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (`gh variable set`) from a Claude Console federation rule.

       BKIT_ANTHROPIC_API_KEY is read from the Anthropic dashboard (https://console.anthropic.com/settings/keys); `.bkit/.env` holds the same value. The Claude GitHub App (`/install-github-app`) is also required for `cloud=claude`.

2. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → **Secrets** → **New secret**. Add each line of the **Needed** block in `.cursor/bkit-cloud.md` (gitignored) as a **Runtime secret**, which programs read as an env var and the agent's transcript hides. The tools come from `.cursor/Dockerfile` and `.cursor/environment.json` in the repo; secrets come from this dashboard only.

3. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the **Needed** block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads all three from the environment, NOT from the repo, so changes here do not require a commit.

4. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the **Needed** block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.

5. **Antigravity Remote Agents**: open `https://antigravity.google.com` → your project → **Project Settings > Environment** → **+ Add variable**. Paste the **Needed** block from `.agents/plugins/bkit/bkit-cloud.md` (gitignored), which also carries the setup script.

**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.

Same VALUE in all places.

--- 10/12 [advisory] test-integration-env-not-asserted ---
Detect: `package.json#scripts.test:integration` exists, but no real-service env gating (TEST_REAL_APIS, SUPABASE_SERVICE_ROLE, service-role URL, or a `supabase start` chain) was found in the script, the CI workflow lane that runs it, or the vitest integration config.
Action: Confirm integration tests actually exercise real services — otherwise the CI integration step (your own, or the one in bkit's bkit-ci.yml template once adopted) is a no-op (KN-23 false-confidence loop). Provision the real-service env at ANY one of these layers (all are recognised):

  - script: "test:integration": "TEST_REAL_APIS=true SUPABASE_URL=$SUPABASE_DEV_URL vitest run --config=vitest.integration.config.ts"
  - CI lane: set `TEST_REAL_APIS` / export the service-role URL / chain `supabase start` around `turbo run test:integration` in the `.github/workflows/*.yml` job that runs it (keeps local `pnpm test:integration` env-agnostic)
  - vitest integration config: document/enforce the per-file `TEST_REAL_APIS` guard in the config the script `--config`s to.

Mocked by design (real-service coverage lives in E2E)? Opt out in the root package.json:

    "bkit": { "advisories": { "ignore": ["test-integration-env-not-asserted"] } }

--- 11/12 [advisory] workflow-lint-tools-missing ---
Detect: Local workflow-lint tooling incomplete (missing: actionlint, shellcheck). `pnpm bkit:lint:workflows` soft-skips without actionlint, and actionlint skips shellcheck on `run:` blocks without shellcheck — so GHA-expression and shell issues in .github/workflows/* are caught only in CI.
Action: Install both for pre-push parity (actionlint runs shellcheck automatically when it is on PATH):

    brew install actionlint shellcheck    # macOS

Then `pnpm bkit:lint:workflows` lints `.github/workflows/*` locally before you push.

--- 12/12 [advisory] mcp-env-missing-dotenv ---
Detect: .bkit/.env.example exists but .bkit/.env does not. MCP servers and agent tooling will not have access to BKIT_GH_TOKEN.
Action: [mcp-env] Copy .bkit/.env.example to .bkit/.env and fill in your tokens (BKIT_GH_TOKEN) — in a git worktree, copy the main checkout's .bkit/.env instead, or run `bkit worktrees setup` to link it. Then run `direnv allow` to auto-export them into your shell. .bkit/.env is gitignored and safe to commit-skip.

--- Setup tips ---
Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.

1. Summarise long sessions earlier (compaction-window)
   Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
   Why: Each request re-reads the whole session so far. Left at the default, most hosts let a session grow close to the model's full size before it summarises, and most subagents never summarise at all. An earlier summarise point keeps every request smaller.
   Caution: Summaries lose some detail. A summarise point set too low can stop agents mid-run. 400,000 tokens is a starting value, not yet checked on a real build.
   Ask your agent: "Update `model_auto_compact_token_limit` at the top of .codex/config.toml (above the first `[section]`) from 300000 to 400000 to match `bkit.providers.autoCompactWindow`. For Antigravity CLI, export `AGY_CLI_AUTO_COMPACT_OVERRIDE=400000` in your shell profile."
   Agent steps: `.bkit/providers.md` § Context compaction. Codex: set `model_auto_compact_token_limit = 400000` in `.codex/config.toml`, above the first `[section]` header (currently 300000; differs from `bkit.providers.autoCompactWindow`: 400000). Antigravity CLI: export `AGY_CLI_AUTO_COMPACT_OVERRIDE=400000`.

==========================================================

[bkit-check] Wrote .bkit/advisories.md (12 items).

[bkit:gate:changed] graph: skipped — graphify is not installed

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .bkit/core/.bkit/README.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/workflows.md docs/deployments.md docs/migrations.md docs/security.md docs/testing.md

0/8 files need formatting

[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 1623 of 3716 lines (133 KB of 307 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
