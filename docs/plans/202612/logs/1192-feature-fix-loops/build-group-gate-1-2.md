
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .agents/skills/hook-development/SKILL.md .agents/skills/hook-development/examples/load-context.sh .agents/skills/hook-development/examples/validate-bash.sh .agents/skills/hook-development/examples/validate-write.sh .agents/skills/hook-development/references/advanced.md .agents/skills/hook-development/references/migration.md .agents/skills/hook-development/references/patterns.md .agents/skills/hook-development/scripts/README.md .agents/skills/hook-development/scripts/hook-linter.sh .agents/skills/hook-devel … [bkit] line shortened, 18613 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (439 tests) 1474ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (145 tests) 7990ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 414ms
   ✓ vitest.setup.ts host session isolation (3)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 2421ms
     ✓ vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry 904ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 873ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 1109ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (273 tests) 58186ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 352ms
     ✓ decisions skip exits 1 when the loop question is not Decide 321ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 544ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 916ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 403ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 443ms
     ✓ recommends Decide when the last round changed no source 330ms
     ✓ recommends Try again when the last round made progress 437ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 368ms
     ✓ Try again is offered for every base verdict 575ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 369ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 302ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 610ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 378ms
   ✓ bkit decisions route (26)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 1357ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 672ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 385ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 316ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 326ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 306ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 302ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 305ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 304ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3126ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 1239ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 4296ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1974ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2998ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1800ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2203ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1098ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 612ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2734ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 750ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 360ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 359ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 449ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 621ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 51134ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1044ms
   ✓ preserves the requested event for selected-workflow verification 468ms
   ✓ requires selected other-workflow success at the exact pushed head 1556ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 788ms
     ✓ a CI selection keeps the failed job names, capstone left out 400ms
     ✓ filters branch and PR discovery by configured workflow and exact head 440ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1040ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1060ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 928ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 891ms
     ✓ checks the named repository base and fails closed on missing evidence 363ms
     ✓ rejects MCP capstone jobs belonging to another run 339ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 346ms
     ✓ --fetch refreshes origin/<branch> before gating 400ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 334ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1088ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 322ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 458ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 636ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1060ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 490ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 330ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 421ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 408ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 531ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 598ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 343ms
     ✓ CLI: verdict JSON, body scan, exit codes 457ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1203ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 789ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 954ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 820ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 516ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 354ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1233ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 353ms
       ✓ without --repo no call gains a --repo flag 386ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1999ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 306ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 309ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 392ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 448ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 349ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 396ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1803ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 546ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 444ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 325ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 369ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 381ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 448ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 450ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 468ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 622ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (146 tests) 740ms
   ✓ buildSummary (41)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 378ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-puitOq/architecture.md — skipping (expected exactly one start/end)

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-FGLVbt/.agents/plugins/bkit/hooks.json: would remove "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-FGLVbt/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-ZSOuAF/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.Stop, a hook bkit now runs under SessionStart.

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
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-OXbaWQ/.agents/plugins/bkit/hooks.json: removed "node .agents/plugins/bkit/hooks/bkit-rules.cjs" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-p29rSL/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.toString, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-p29rSL/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.constructor, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-p29rSL/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.__proto__, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-piurMC/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-uLPfvX/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (161 tests) 960ms
   ✓ writeTier2 — retired OpenCode guardrails, gateguard and rules drivers (docs/migrations.md) (2)
     ✓ upgraded OpenCode plugins load from a 6.3.0 driver and from an edited driver that imports fileURLToPath 304ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (328 tests) 539ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 71385ms
   ✓ closed workflow runs do not supply a slop base to the full gate 987ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 829ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3272ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1234ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1008ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 333ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 327ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 342ms
     ✓ a log under the outbox is named main-checkout relative in the record 320ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 746ms
     ✓ numbers runs within the workflow's active run and per step 758ms
     ✓ tests run --file records the tested snapshot on its test-run row 332ms
     ✓ a FAIL test-run row records each failing case as file and name 309ms
     ✓ a PASS test-run row records no failed tests 797ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 314ms
     ✓ preserves the formal result when local evidence capture is unavailable 1035ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 469ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1002ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 463ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 803ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 673ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1053ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 706ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 463ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 467ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 518ms
     ✓ a deleted file that no file mentions passes and the log says so 327ms
     ✓ a failed importer search runs the whole check 479ms
     ✓ --changed-since=feature-base starts at the feature's start commit 528ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 417ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 711ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 352ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 343ms
     ✓ uncommitted code blocks the receipt until it is committed 561ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 353ms
     ✓ only the required push gate records a receipt 444ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 482ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 399ms
     ✓ a planned test absent from a loaded report is a missing gap 332ms
     ✓ a file that fails to load is a red of kind red-not-loaded 548ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 442ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 595ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 326ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 868ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 513ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 649ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 481ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 951ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 438ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 689ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 668ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 522ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 642ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 313ms
       ✓ a resumed tests red skips a taken-over entry 560ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 546ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 779ms
     ✓ green: a passed-accepted test is already landed, not a gap 377ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 362ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 445ms
     ✓ green: --group audits only that group's tasks 310ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 435ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 527ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 629ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 577ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 645ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 395ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 834ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 473ms
     ✓ green: lists each gap kind, with the runner output 460ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 781ms
       ✓ green keeps an excepted existing test that fails as not-green 356ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 398ms
       ✓ green clears an exception-only task from a human commit 374ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 591ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 458ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 319ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1311ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 340ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 348ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 310ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 344ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 402ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1024ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 344ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 330ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 335ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 321ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 464ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 388ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 372ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 639ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 35882ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 368ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 318ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 907ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 586ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 473ms
     ✓ --root defaults to the working directory 355ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 515ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 447ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 519ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 578ms
     ✓ commits a deleted literal file and a filename beginning with two dots 691ms
     ✓ commits a new dangling symlink as one file 460ms
     ✓ refuses removed directories and staged directory replacements without changing the index 459ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 517ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 437ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 670ms
     ✓ --path records its commit on the run's record, like every other commit mode 734ms
     ✓ a recorded ledger commits only the rows the run appended 993ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1100ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 828ms
     ✓ commitBookkeeping refuses when a recorded path changed 518ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 635ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 705ms
     ✓ under --mode=commit counts the squashed paths as something to commit 626ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 376ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 366ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 380ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 406ms
     ✓ another FID's plan file in the range: exit 7 301ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3302ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 349ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 396ms
     ✓ real ledger append refuses supplied attribution without changing bytes 373ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 616ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (142 tests) 8719ms
   ✓ status resume suppresses gate rerun during verification recovery 680ms
   ✓ status resume reruns the gate after a lone rerun answer before build-decision finish 542ms
   ✓ decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer 693ms
   ✓ status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop 1534ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 960ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 762ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (324 tests) 112861ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 3565ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 471ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 420ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2649ms
     ✓ requires nonempty unfenced reviewer sections 395ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 784ms
     ✓ finishes a CI round only with its own failed job count 396ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 314ms
     ✓ reports a failed commit with exit 8 without writing the row 413ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 341ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 301ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 464ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 545ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 383ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 314ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 430ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 394ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 360ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 335ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 318ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 417ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 490ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 359ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 415ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 772ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 425ms
     ✓ --post needs --number; without --post there is no tracker key 306ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 358ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 513ms
     ✓ writeStepRow refuses when a recorded path changed 574ms
     ✓ writeStepRow appends its commit sha to the record 483ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 525ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (52)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 626ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 496ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 793ms
     ✓ fix-step tier telemetry (4)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 2009ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 1778ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 1689ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 1244ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 386ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 947ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 759ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 725ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 531ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1012ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 447ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 436ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 473ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 559ms
     ✓ the tests step's finish passes its own group's and taken-over tests 658ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 303ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 320ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 326ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 358ms
     ✓ the refusal names the recorded baseline to restore 381ms
     ✓ refuses a later code step that changes a BLOCKED change again 368ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 369ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 704ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 377ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 374ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 423ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 352ms
     ✓ the same contradicted finish run again adds no second task or row 455ms
     ✓ exit 11 adds a takeover while the owning task is open 362ms
     ✓ a mixed refusal names both tests and words the problem for each kind 640ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 499ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 409ms
     ✓ preserves the baseline blob in a legacy additive change record 316ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 675ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 511ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 788ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 920ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 361ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 347ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 426ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 591ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 807ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 425ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 642ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 402ms
     ✓ does not count an artifact the run found committed when it started 484ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 464ms
     ✓ commits a bkit.workflows change that only rewords comments 443ms
     ✓ commits a package.json change outside bkit.workflows 433ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 655ms
   ✓ bkit steps finish (28)
     ✓ does not count a fenced line under ## CRITICAL as an item 305ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 335ms
     ✓ counts numbered items under ## CRITICAL 333ms
     ✓ counts plus items under ## CRITICAL 378ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 584ms
     ✓ a step that is not a code step never runs bkit:generate 496ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1196ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1081ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1005ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 621ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 947ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1036ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 828ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 624ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 524ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 753ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 606ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 591ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 555ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 728ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 519ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1036ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 400ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 434ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 413ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 717ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 901ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 591ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 434ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 662ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 412ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 360ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (123 tests) 20641ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 3475ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 3242ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 530ms
   ✓ fix-loop tier selection (5)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 423ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 4016ms
     ✓ counters progress raises on repeats during closing or unknown after round one 2533ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 1343ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 1604ms
   ✓ bkit counters route --point (9)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (133 tests) 10960ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ invalidates missing corrupt and unsupported progress cache 526ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 103521ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3061ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 497ms
     ✓ merged ship failure preserves label order while replacing stale next labels 365ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 891ms
     ✓ writes no row when status.jsonl does not exist 446ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 485ms
     ✓ aborts a rebase only when one is in progress 896ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 946ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 818ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 848ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1000ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 695ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 978ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 611ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1225ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 487ms
     ✓ --max-exceeded says a handover is due without any sentinel 417ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 307ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 303ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 367ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1209ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1514ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 631ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 581ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 546ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 523ms
     ✓ skips an error file in the log folder that is a directory 517ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 482ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 497ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 507ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 451ms
     ✓ a debug run in SOAK mode always needs a handover 364ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 780ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 734ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3762ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 585ms
       ✓ counts subagents of an earlier chat the run's session rows name 498ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 938ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 510ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1042ms
       ✓ records no context block, and still closes, outside a Claude Code session 449ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 454ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 687ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 453ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 479ms
     ✓ records ending held and publish false on the workflow-done row 523ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 430ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 547ms
     ✓ an unwritable stats path is logged and never fails the close 445ms
     ✓ appends the completeness row before the workflow-done row 515ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 492ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 631ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 862ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 600ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 592ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1248ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 443ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 464ms
     ✓ --number without --outbox is a usage error 503ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1775ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4177ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2004ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1430ms
     ✓ a close that landed releases the lock 1910ms
     ✓ removes the worktree before it releases the lock 1985ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 380ms
     ✓ refuses a code conflict and aborts the rebase on the spot 415ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 663ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 403ms
     ✓ produces byte-identical output to merge=union 865ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 562ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 723ms
     ✓ refuses a lockfile whose regenerate command fails 449ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 794ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 742ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 486ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 480ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 692ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 856ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 520ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 345ms
       ✓ runs (0) with the landed path count once dev moved 650ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 338ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 506ms
         ✓ compares with origin/dev when local dev is behind it 821ms
         ✓ names the ref it skipped on when local dev and origin/dev match 526ms
         ✓ errors (2) when --against is given as well 434ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 785ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1221ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1662ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 471ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 630ms
     ✓ --mode=abort pushes when the branch has no open PR 531ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 403ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 372ms
     ✓ --open-pr carries the MCP answer and skips gh 492ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 708ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 923ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2204ms
     ✓ skip-ci HEAD on the replay is refused 534ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1138ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 452ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 702ms
     ✓ a fetch that fails exits 10 315ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 409ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 395ms
     ✓ scan-diff attributes deletion to its old test ins… 402ms
     ✓ scan-diff consumes each moved assertion once and … 390ms
     ✓ scan-diff does not match identical assertions fro… 417ms
     ✓ scan-diff does not match the same leaf test name … 469ms
     ✓ scan-diff does not match a same-named test with d… 483ms
     ✓ scan-diff does not match a same-named test with c… 458ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 512ms
     ✓ --paths with no match exits 1 504ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 463ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 706ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 628ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 474ms
     ✓ scan-diff ignores a removed comment in a test file 533ms
     ✓ scan-diff ignores an assertion moved within the file 455ms
     ✓ scan-diff still reports a removed assertion 480ms
     ✓ scan-diff reports an assertion re-added only outside the test file 513ms
     ✓ scan-diff finds an added pytest mark skip 557ms
     ✓ scan-diff finds an added unittest skip 470ms
     ✓ scan-diff finds an added bare skip call 480ms
     ✓ scan-diff ignores a quoted skip in a documentation file 539ms
     ✓ scan-diff ignores a marker literal in a non-test source file 481ms
     ✓ scan-diff ignores an assertion whose expectation changed 441ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 473ms
     ✓ scan-diff reports a deleted test file 495ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 384ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 393ms
     ✓ reports undeclared and runs nothing with an empty script 428ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 532ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 612ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 443ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 477ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 739ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 324ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 5424ms
> [bkit] TRUNCATED HERE — 94 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 103 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 419ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 328ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2124ms
     ✓ --flush with nothing to record commits and pushes nothing 1139ms
     ✓ --flush carries the named worktree's logs into the dev commit 2032ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2321ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2434ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2092ms
     ✓ closePr titles the PR by the record it carries 1856ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14285ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2685ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2712ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1668ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1837ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1864ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1981ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1930ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3034ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13394ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1864ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1875ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1320ms
     ✓ --push commits in the named worktree, not the checkout it runs from 696ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3929ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 587ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 961ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 825ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1517ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1501ms
       ✓ a run closed by workflow-failed keeps no parked copy 1478ms
       ✓ a run closed by workflow-done keeps no parked copy 1531ms
       ✓ a FAILED run gets no row 1440ms
       ✓ a DONE run gets no row 1601ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1473ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 422ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1006ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 422ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 849ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 381ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1093ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 314ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 406ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 341ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 388ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 493ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 38957ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 501ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 321ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 328ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 337ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 522ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3660ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 906ms
     ✓ a genuinely new finding fails the gate 734ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 883ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 899ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 412ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 494ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 325ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 488ms
> [bkit] TRUNCATED HERE — 88 lines omitted. Dropped content was NOT read.
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 363ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 604ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 419ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 393ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 339ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 468ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1416ms
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 1204ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 99ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 1128ms
   ✓ no test file sets a limit through a named constant (2)
     ✓ no test file sets a numeric test limit through a named constant 315ms
   ✓ a run lists each test file as it finishes, whoever starts it (2)
     ✓ names the default reporter, because Vitest picks a failures-only one for an AI agent 522ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 46ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 11ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 594ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 413ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 416ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1479ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 301ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 549ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1968ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 645ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1593ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 319ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 452ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 5565ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 478ms
     ✓ follows summary cursors even when the first page is shorter than the limit 399ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 338ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 320ms
   ✓ Vercel runtime context block (/bin/sh) (11)
> [bkit] TRUNCATED HERE — 973 lines omitted. Dropped content was NOT read.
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
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 404ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1341ms
     ✓ runGit names ENOBUFS when output passes the limit 941ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 863ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1039ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 145ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 188ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 301ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 314ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 301ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 89ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (57 tests | 3 skipped) 1437ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 5565ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 1356ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 1157ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 1501ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2544ms
     ✓ publishes local code with a CI running head before bookkeeping 2804ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3669ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2826ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1792ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1990ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1131ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1354ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2012ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1225ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1181ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 771ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 935ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 485ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1174ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1179ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 962ms
     ✓ --merge-docs skips an empty bkit:generate script 926ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 813ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1084ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1504ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1001ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1201ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1601ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1068ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 677ms
     ✓ exits 10 when the fetch fails 508ms
     ✓ refuses --merge-docs with --head, and an unknown --head 519ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1160ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 987ms
     ✓ sync writes --sentinel under a linked folder inside the repository 894ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1053ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1034ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 941ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 768ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1002ms
     ✓ a failed install stops ship (16) 841ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 881ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 856ms
     ✓ exits 10 when the fetch fails 673ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 455ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2278ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1932ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1820ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1055ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3494ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4960ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3542ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1369ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1665ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1178ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2774ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1722ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1626ms
> [bkit] TRUNCATED HERE — 65 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 571ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1454ms
     ✓ a refused dev push is logged, never fails the close 1563ms
     ✓ an unreachable remote is logged, never fails the close 527ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (25 tests) 1469ms
stdout | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1226ms
     ✓ counts files committed since --base 705ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 954ms
     ✓ runs nothing and exits 0 when no file changed 587ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 632ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 33416ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 596ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 741ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 514ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2227ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 704ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1021ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2756ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1999ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1993ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 5361ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 4404ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1379ms
   ✓ post-fix progress includes intermediate commits since the preceding step 3925ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 1960ms
   ✓ only tests pause early on stuck or worse progress 1657ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 647ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1528ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1714ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1443ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1511ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1451ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 849ms
     ✓ runs the full gate for replayed debug code 1022ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1696ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1064ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1061ms
     ✓ a push that fails without a server answer is returned once, never retried 833ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1169ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 858ms
     ✓ lands from a clone whose fetch refspec omits dev 1082ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1069ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ takes owner/repo from gh when it answers 434ms
     ✓ counts commits behind origin/dev and the divergence age 302ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 417ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 375ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 467ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 73ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 27ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 323ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (52 tests) 4030ms
   ✓ bkit runtime detect — the table (19)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 302ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 32511ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2732ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2569ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1834ms
     ✓ does not fall back through a malformed later success receipt 978ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 669ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 757ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 793ms
     ✓ a gate that has not finished leaves no failed receipt 479ms
     ✓ the restore step leaves another worktree's .failed file alone 438ms
     ✓ a pending attempt whose process is gone is not treated as running 1791ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2111ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1334ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ takes the tests lock whole and skips the load wait, and its command sees neither switch 1040ms
       ✓ runs at normal speed and says so when the lock script is too old 1254ms
       ✓ changes nothing when the variable is '' 1202ms
       ✓ changes nothing when the variable is '0' 1207ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 981ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1063ms
     ✓ requires proof even when the pushed increment changes no files 655ms
     ✓ ignores malformed receipts 638ms
     ✓ does not record a tracked tree 332ms
     ✓ does not record a untracked tree 321ms
     ✓ does not record a mutated tree 400ms
     ✓ does not record a committed tree 426ms
     ✓ records no proof for a failed gate or lighter gate 696ms
     ✓ requires integration proof when integration is declared 855ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1438ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 679ms
     ✓ invalidates proof when the gate definition changes 657ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 367ms
     ✓ passes opts.env only to the gate child process without mutating process.env 790ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 67ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 88ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 28ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 163ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 45ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 31ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1501ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 12ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qtEIOP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-EueFsd/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PZvGI0/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PVT8Ub/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PkMiHH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2101ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 745ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yJfJUn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 499ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 40ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 24ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 57ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 31ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1047ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 114ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 134ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 42ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 19ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 256ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 6636ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 334ms
     ✓ commits only a literal filename containing pathspec characters 1359ms
     ✓ all-months bookkeeping requires an explicit caller allowance 339ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1266ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 3052ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 195ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 14ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 124ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 27ms
(node:15254) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:15254) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:15254) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:15254) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 51ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1462ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 105ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 211ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 32ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (5 tests) 37ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 2728ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 403ms
     ✓ with a step name returns the commit of the row before that step's latest row 377ms
     ✓ falls back to the run start commit, and null with no run 359ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 472ms
     ✓ skips a build-takeover row written inside the step it measures 364ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 463ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 78ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 891ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 341ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 2945ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 2937ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 15ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 65ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 13ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 18ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 25ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1167ms
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 512ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 68ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1425ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 96ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 91ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1082ms
   ✓ featureBase and defaultRange (3)
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 472ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 352ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 10ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 8858ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 4944ms
     ✓ every fence parses under zsh -n 3859ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  207 passed (207)
      Tests  10739 passed | 3 skipped (10742)
   Start at  09:50:41
   Duration  404.96s (tests 98%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798415441240-49933-243f2a4fcefb-oNG75j/reports/vitest-51488.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798415441240-49933-243f2a4fcefb-oNG75j/reports/node-51351.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/ci/bkit-check-capstone.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-limits.test.mjs scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (156.717625ms)
  ok   every lane succeeded and the counted lane ran tests: passes
  ok   with a plan: scope, every lane and every count good passes
  ok   a failed lane fails, naming the lane and its result
  ok   a skipped or cancelled lane fails when the lane was expected to run
  ok   with a plan, a failed lane fails naming the run level
  ok   a lane whose result was never wired in fails
  ok   a failed scope job fails even when every lane succeeded
  ok   run_level=none with every lane skipped passes
  ok   run_level=none but a lane ran (success) fails
  ok   run_level=none but a lane ran (failure) fails
  ok   run_level=none ignores counts on skipped lanes
  ok   a lane that succeeded having run 0 tests fails
  ok   a zero written with leading zeros is still zero
  ok   a non-numeric count fails
  ok   an empty count fails by default
  ok   a positive count passes
  ok   each counted lane is checked on its own
  ok   a lane with no <LANE>_RAN variable is not count-checked
  ok   a count on a lane that did not succeed is not double-reported
  ok   a plan that is not JSON fails
  ok   an empty plan fails (a planner that emitted nothing)
  ok   a plan that is not an object, or has no run_level, fails
  ok   an unparseable plan never lets a skipped lane pass as 'nothing planned'
  ok   a <LANE>_CACHE_SKIP variable excuses no count
  ok   EMPTY_COUNT=warn turns an unreported count into a warning, not a failure
  ok   EMPTY_COUNT=warn still fails a zero or non-numeric count
  ok   an EMPTY_COUNT value other than warn is the strict default
  ok   no LANES fails: a gate that watches nothing proves nothing
  ok   a lane name that cannot be an env prefix fails
  ok   a hyphenated lane reads <LANE>_ variables with underscores
  ok   lane names tolerate spaces around the commas
  ok   exits 0 and prints a pass line when the lanes are good
  ok   exits 1 and prints ::error:: lines when a lane failed
  ok   exits 1 on a zero count, and prints ::warning:: for an unreported one
  ok   exits 1 on a plan that will not parse

35 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs (495.47325ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (166.204125ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (778.934917ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (645.577458ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (594.286959ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (731.174292ms)
    ✔ direct cancellation waits for SIGTERM cleanup (212.564375ms)
    ✔ shell cancellation waits for SIGTERM cleanup (329.247125ms)
    ✔ direct cancellation waits for SIGINT cleanup (201.919875ms)
    ✔ shell cancellation waits for SIGINT cleanup (356.27375ms)
    ✔ direct cancellation waits for SIGHUP cleanup (238.177125ms)
    ✔ shell cancellation waits for SIGHUP cleanup (350.719958ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (479.543875ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1070.628166ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1036.3215ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (924.33525ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (145.481333ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (920.885459ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (123.908958ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (246.519792ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (116.625667ms)
  ✔ live-process (9505.930667ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3858.537792ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9930.463209ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (488.913708ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1007.972083ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3686.439916ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (650.425208ms)
    ✔ preserves arguments, output and nonzero exit status (121.235625ms)
    ✔ runs an entire shell chain and retains its failure (79.041542ms)
    ✔ reports a missing command as 127 (80.979125ms)
    ✔ requires a command (61.163333ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1314.609708ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (301.499792ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (142.68025ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1500.97425ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1327.968167ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (73.109708ms)
    ✔ --hold-s and --grace-s need whole numbers (259.538166ms)
    ✔ holds a real macOS assertion only while the command runs (207.991083ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3107.003792ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4545.348125ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3848.05425ms)
  ✔ worker-pool (19443.519ms)
  ✔ ships a command-scoped sleep prevention wrapper (97.797584ms)
✔ bkit-test-awake (19449.102042ms)
  ok   a cancelled push's changes stay in scope: base is the last green run, not event.before
  ok   no green run on the branch yet → event.before
  ok   a force-push rewrote the branch (last green head not an ancestor) → event.before
  ok   nothing at all → empty base (the planner's run-to-be-safe path)
  ok   the newest green run wins by run number, whatever order the API lists them in
  ok   no usable run → empty sha (the caller falls back to event.before)
  ok   a git failure while testing ancestry exits 0 with event.before
  ok   unparseable gh output exits 0 with event.before
  ok   a green ancestor run reports last-green-run as the source
  ok   a run list that could not be read is named in the source
  ok   local mode names origin/<branch> as the fallback
  ok   owner/repo comes out of https, ssh and scp-style remote URLs
  ok   --local, --branch and --head are read from argv
  ok   CI mode: an unreadable run list falls back to event.before and says so
  ok   local mode: last green run is an ancestor of --head → that run's head
  ok   local mode: ancestry is tested against --head, not HEAD
  ok   local mode: gh fails → origin/dev, the reason on stderr, env REPO / BEFORE_SHA unused

17 passed, 0 failed
✔ .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2694.992042ms)
  ok   every lane succeeded and the counted lane ran tests: passes
  ok   with a plan: scope, every lane and every count good passes
  ok   a failed lane fails, naming the lane and its result
  ok   a skipped or cancelled lane fails when the lane was expected to run
  ok   with a plan, a failed lane fails naming the run level
  ok   a lane whose result was never wired in fails
  ok   a failed scope job fails even when every lane succeeded
  ok   run_level=none with every lane skipped passes
  ok   run_level=none but a lane ran (success) fails
  ok   run_level=none but a lane ran (failure) fails
  ok   run_level=none ignores counts on skipped lanes
  ok   a lane that succeeded having run 0 tests fails
  ok   a zero written with leading zeros is still zero
  ok   a non-numeric count fails
  ok   an empty count fails by default
  ok   a positive count passes
  ok   each counted lane is checked on its own
  ok   a lane with no <LANE>_RAN variable is not count-checked
  ok   a count on a lane that did not succeed is not double-reported
  ok   a plan that is not JSON fails
  ok   an empty plan fails (a planner that emitted nothing)
  ok   a plan that is not an object, or has no run_level, fails
  ok   an unparseable plan never lets a skipped lane pass as 'nothing planned'
  ok   a <LANE>_CACHE_SKIP variable excuses no count
  ok   EMPTY_COUNT=warn turns an unreported count into a warning, not a failure
  ok   EMPTY_COUNT=warn still fails a zero or non-numeric count
  ok   an EMPTY_COUNT value other than warn is the strict default
  ok   no LANES fails: a gate that watches nothing proves nothing
  ok   a lane name that cannot be an env prefix fails
  ok   a hyphenated lane reads <LANE>_ variables with underscores
  ok   lane names tolerate spaces around the commas
  ok   exits 0 and prints a pass line when the lanes are good
  ok   exits 1 and prints ::error:: lines when a lane failed
  ok   exits 1 on a zero count, and prints ::warning:: for an unreported one
  ok   exits 1 on a plan that will not parse

35 passed, 0 failed
✔ scripts/ci/bkit-check-capstone.test.mjs (550.266292ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (196.827333ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (751.98275ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (619.67025ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (610.804292ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (721.191625ms)
    ✔ direct cancellation waits for SIGTERM cleanup (222.437959ms)
    ✔ shell cancellation waits for SIGTERM cleanup (333.218542ms)
    ✔ direct cancellation waits for SIGINT cleanup (244.660375ms)
    ✔ shell cancellation waits for SIGINT cleanup (347.296666ms)
    ✔ direct cancellation waits for SIGHUP cleanup (232.897166ms)
    ✔ shell cancellation waits for SIGHUP cleanup (369.593958ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (508.709667ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1088.056125ms)
    ✔ shell cancellation preserves a nested machine-lock owner (941.68825ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (926.15625ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (140.025625ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (901.04225ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (122.811708ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (218.987709ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (114.554833ms)
  ✔ live-process (9418.089416ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3860.373667ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9971.4625ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (475.526292ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1020.816541ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3677.019ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (660.17825ms)
    ✔ preserves arguments, output and nonzero exit status (121.601125ms)
    ✔ runs an entire shell chain and retains its failure (78.615208ms)
    ✔ reports a missing command as 127 (79.255208ms)
    ✔ requires a command (73.170792ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1317.4495ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (298.830042ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (143.416917ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1532.784292ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1337.691583ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (70.248375ms)
    ✔ --hold-s and --grace-s need whole numbers (267.517209ms)
    ✔ holds a real macOS assertion only while the command runs (209.638875ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3121.765667ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4567.250041ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3812.144417ms)
  ✔ worker-pool (19509.1975ms)
  ✔ ships a command-scoped sleep prevention wrapper (154.674416ms)
✔ bkit-test-awake (19513.003291ms)
✔ gives --test-timeout from the integration budget and --test-force-exit (14.238833ms)
✔ gives the bats limit in whole seconds, 30 under CI (1.318541ms)
  ok   a cancelled push's changes stay in scope: base is the last green run, not event.before
  ok   no green run on the branch yet → event.before
  ok   a force-push rewrote the branch (last green head not an ancestor) → event.before
  ok   nothing at all → empty base (the planner's run-to-be-safe path)
  ok   the newest green run wins by run number, whatever order the API lists them in
  ok   no usable run → empty sha (the caller falls back to event.before)
  ok   a git failure while testing ancestry exits 0 with event.before
  ok   unparseable gh output exits 0 with event.before
  ok   a green ancestor run reports last-green-run as the source
  ok   a run list that could not be read is named in the source
  ok   local mode names origin/<branch> as the fallback
  ok   owner/repo comes out of https, ssh and scp-style remote URLs
  ok   --local, --branch and --head are read from argv
  ok   CI mode: an unreadable run list falls back to event.before and says so
  ok   local mode: last green run is an ancestor of --head → that run's head
  ok   local mode: ancestry is tested against --head, not HEAD
  ok   local mode: gh fails → origin/dev, the reason on stderr, env REPO / BEFORE_SHA unused

17 passed, 0 failed
✔ scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2783.645917ms)
✔ format skips a changed symlink instead of failing on it (5902.250042ms)
✔ format still fails a changed regular file prettier would rewrite (1319.936875ms)
✔ passes the limit args to the node --test stage (1520.562ms)
✔ a changed workflow or prompt file runs the text ceiling test (73749.533458ms)
✔ a changed or deleted rules master runs the text ceiling test (63.366ms)
✔ a deleted tracked prompt file runs the text ceiling test (57.946708ms)
✔ a missing ceiling test file fails the named stage when a text path changed (41.771834ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (56.821958ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (47.391292ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (19.084166ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1212.370208ms)
✔ prose stage passes on a clean changed covered .md file (926.666583ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (730.027209ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (942.872875ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3576.723292ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1542.031167ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1671.856333ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (11.580625ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1416.490375ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (194.306167ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (866.16125ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (386.56275ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (379.193417ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (331.467166ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (527.060083ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (477.651083ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (437.12ms)
ℹ tests 118
ℹ suites 6
ℹ pass 118
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 94066.328541

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798415441240-49933-243f2a4fcefb-oNG75j/reports/bats-KZS222 tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..48
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 376 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 171 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 182 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 173 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 174 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 176 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 161 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 238 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 281 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 287 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 252 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 224 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 212 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 215 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 692 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 440 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 171 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 196 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 173 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 205 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 182 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 172 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 181 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 280 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 18 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 19 ms
ok 27 stub: the response selector is cleared before running its body # in 18 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 26 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 28 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 22 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 18 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 26 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 17 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 41 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 68 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 505 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 295 ms
ok 38 refresh drops a file deleted in the index from the build # in 228 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 306 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 153 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 97 ms
ok 42 an absent doc is built from the starter # in 75 ms
ok 43 a doc with one marker stops the run and is not written # in 73 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 75 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 72 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 70 ms
ok 47 the sweep prints the summary line the lane greps for # in 416 ms
ok 48 the lane's grep pattern rejects output without the summary line # in 13 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts .bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/templates/settings-ask-rules.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/audits/workflows/models-table-parity.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts .bkit/core/engine/checks/after/host-permissions.test.ts .bkit/core/engine/checks/after/host-permissions.ts .bkit/core/engine/checks/before/files.integration.test.ts .bkit/core/engine/checks/before/files.ts .bki … [bkit] line shortened, 4405 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-auto/SKILL.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills.md .agents/skills/bkit-auto/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .agents/skills/hook-development/SKILL.md .agents/skills/hook-development/examples/load-context.sh .agents/skills/hook-development/examples/validate-bash.sh .agents/skills/hook-development/examples/validate-write.sh .agents/skills/hook-development/references/advanced.md .agents/skills/hook-development/references/migration.md .agents/skills/hook-development/references/patterns.md .agents/skills/hook-development/scripts/README.md .agents/skills/hook-development/scripts/hook-linter.sh .agents/skills/hook-development/scripts/test-hook.sh .agents/s … [bkit] line shortened, 18524 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/docs.md --glob=.agents/rules.md --glob=.agents/skills.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-audit-generate.md --glob=.bkit/core/prompts/bkit-build-challenge-1.md --glob=.bkit/core/prompts/bkit-build-challenge-2.md --glob=.bkit/core/prompts/bkit-build-install-skills.md --glob=.bkit/core/prompts/bkit-build-plan-convert.md --glob=.bkit/core/prompts/bkit-build-plan-current.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-build-plan-verify.md --glob=.bkit/core/prompts/bkit-debug-abort-handover.md --glob=.bkit/core/prompts/bkit-debug-failure-diagnose.md --glob=.bkit/core/prompts/bkit-debug-failure-remediate.md --glob=.bkit/core/prompts/bkit-debug-failure-reproduce.md --glob=.bkit/core/prompts/bkit-debug-failure-soak.md --glob=.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md --glob=.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md --glob=.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md --glob=.bkit/core/prompts/bkit-design-generate.md --glob=.bkit/core/prompts/bkit-design-organise.md --glob=.bkit/core/prompts/bkit-design-review-1.md --glob=.bkit/core/prompts/bkit-design-review-2.md --glob=.bkit/core/prompts/bkit-design-spike.md --glob=.bkit/core/prompts/bkit-design-update.md --glob=.bkit/core/prompts/bkit-plan-generate.md --glob=.bkit/core/prompts/bkit-plan-review-1.md --glob=.bkit/core/prompts/bkit-plan-review-2.md --glob=.bkit/core/prompts/bkit-plan-scope-check.md --glob=.bkit/core/prompts/bkit-plan-update.md --glob=.bkit/core/prompts/bkit-ship-confli … [bkit] line shortened, 1090 bytes dropped

 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 68 files.
passed: true
skipped: null
files: 68

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 4 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2021 of 4637 lines (176 KB of 433 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
