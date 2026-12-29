
> @cbartens/bkit@6.4.0 bkit:gate:changed /home/user/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts dist/checks/after/github.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts dist/checks/after/github.js

 RUN  v5.1.2 /home/user/bkit

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (329 tests) 23338ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 307ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 456ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1078ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 436ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 1465ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 526ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 621ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 417ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 486ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 542ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 322ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 488ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 39235ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 653ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 335ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 333ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1312ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 382ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 386ms
     ✓ writes one completeness row per close 302ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 345ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 363ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 678ms
     ✓ preserves unlanded file deletions and ledger additions on close 1259ms
     ✓ preserves dirty work and uncertain branch evidence during close 1207ms
     ✓ preserves a local feature ref changed after its cleanup proof 1106ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 610ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 462ms
     ✓ a close that landed releases the lock 631ms
     ✓ removes the worktree before it releases the lock 657ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 736ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11109ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1509ms
       ✓ closePr refuses when the PR base is unknown 602ms
     ✓ leaves a worktree no workflow created, and its branch, in place 574ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (136 tests) 23805ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 393ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 356ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ a new run of the same FID rewrites startSha 336ms
     ✓ a resume of the same FID reuses the record 330ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 386ms
       ✓ drops a commit id that is not on the branch 404ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 363ms
       ✓ writes an empty commit list when the run has no run-commits row 393ms
       ✓ ignores a row from before the open run started 396ms
       ✓ restores the commits from the row on origin/dev when the handover landed 486ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 460ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 415ms
       ✓ ignores the row on origin/dev when the run there is closed 473ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 432ms
         ✓ wins over the row on origin/dev, which is then not needed 479ms
         ✓ wins over the row in the checkout's own log while the run is open 435ms
         ✓ still drops a commit id that is not on the branch 421ms
         ✓ is ignored and removed when the checkout's log shows the run closed 436ms
         ✓ is ignored when it was parked for another workflow 446ms
         ✓ is removed once the record is rebuilt 427ms
         ✓ is removed when the live record already stands for the open run 377ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 613ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 442ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 364ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 360ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 513ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 436ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 368ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on linux
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 9906ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 983ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 495ms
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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (151 tests | 1 skipped) 6389ms
   ✓ vitest.setup.ts host session isolation (3)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 2915ms
     ✓ vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry 794ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 667ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 401ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 55166ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 960ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 725ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 936ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 458ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 346ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 939ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 352ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 369ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 426ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 400ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 331ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 545ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 467ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 857ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 457ms
       ✓ null/with-workflows 603ms
       ✓ array/no-workflows 462ms
       ✓ array/with-workflows 471ms
       ✓ string/no-workflows 453ms
       ✓ string/with-workflows 419ms
       ✓ deleted/no-workflows 467ms
       ✓ deleted/with-workflows 535ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 429ms
       ✓ deleted/with-workflows 490ms
       ✓ null/no-workflows 484ms
       ✓ null/with-workflows 463ms
       ✓ array/no-workflows 473ms
       ✓ array/with-workflows 403ms
       ✓ string/no-workflows 441ms
       ✓ string/with-workflows 481ms
       ✓ number/no-workflows 428ms
       ✓ number/with-workflows 448ms
     ✓ steps finish bounds generation and records timeout without committing 1089ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 605ms
     ✓ the gaps-remediate and holistic steps build the output too 1069ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 989ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 958ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 921ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 443ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 559ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 538ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 595ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 487ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 573ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 607ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1068ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 455ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 490ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 474ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 523ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 489ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 559ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 536ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 489ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 456ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 376ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 386ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (59 tests) 77536ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 1307ms
     ✓ local fix retains unchanged evidence at its original revision 645ms
     ✓ changed earlier obligation forces full even when later reverted 643ms
     ✓ validated challenge additions receive fresh coverage 1139ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 711ms
     ✓ missing stale nonancestor merged or partial evidence selects full 1042ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 587ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 741ms
     ✓ incomplete CONCERNS baseline is not reusable 577ms
     ✓ unresolved gaps survive multiple fix rounds 634ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 2252ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 482ms
     ✓ interrupted expansion resumes full within existing allowance 1459ms
     ✓ only applicable completed full report clears pending expansion 4519ms
     ✓ uncertain handover restarts full without extra allowance 1325ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 564ms
     ✓ unchanged callers and documentation remain reachable for expansion 674ms
     ✓ missing routing proof cannot enable holistic narrowing 1181ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 2632ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 1186ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 2774ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 1710ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 1825ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 1553ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 603ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 689ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 1267ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 446ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 1520ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 1797ms
     ✓ completed full review clears an uncertain-provenance pending handover 1407ms
   ✓ disabled candidate challenge round 1 findings (group 6) (5)
     ✓ challenge addition requires folded Fix now answer on its own question block 2026ms
     ✓ persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting 456ms
     ✓ candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared 480ms
     ✓ pending full review persistence omits local cwd path from tracked reports 471ms
     ✓ production verification and task ticking refuse partial or empty review coverage blocks 3156ms
   ✓ disabled candidate challenge round 1 findings (group 8) (2)
     ✓ challenge task addition requires an active owner Fix now answer for that exact question and task 2752ms
     ✓ pending full review diagnostics scrub secrets and collapse newlines within bounded length 1079ms
   ✓ disabled candidate challenge round 2 findings (group 9) (5)
     ✓ challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers 2286ms
     ✓ open takeover group finishes verify and gate without clearing unrelated pending full review 1764ms
     ✓ prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching 827ms
     ✓ uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group 1243ms
     ✓ unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers 1539ms
   ✓ disabled candidate challenge round 2 findings (group 11) (5)
     ✓ candidate path containment rejects case-varied secret files, envrc, and harvest paths 611ms
     ✓ uncertain handover preserves holistic or group scope and requires active-run plan and run match 2182ms
     ✓ production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage 2939ms
     ✓ selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order 1366ms
     ✓ steps finish enforces pending full review when invoked from a checkout subdirectory 870ms
   ✓ disabled candidate challenge round 2 findings (group 12) (1)
     ✓ selectCandidateReview and validateCandidateCoverage do not overwrite aliased sourceReport or input artifacts 834ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 423ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 956ms
     ✓ round-2 scope leaves out a file only a dev merge changed 593ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 545ms
     ✓ round-2 scope keeps a file a merge commit resolved 543ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 474ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 1385ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 2832ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 1715ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 1292ms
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

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 84474ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20217ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1420ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1903ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1174ms
     ✓ node — with no report path the test file is left as it was 20445ms
     ✓ bats — with no report path the test file is left as it was 1345ms
     ✓ node — with no report path the test file is left as it was 1801ms
     ✓ vitest — with no report path the test file is left as it was 1057ms
     ✓ a run naming files of two kinds is refused as a usage error 528ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 768ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 679ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 523ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 486ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 836ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 529ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30754ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (212 tests) 72049ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 337ms
   ✓ waiting question handovers (10)
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 707ms
   ✓ unattended workflow waiting (26)
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 561ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 317ms
   ✓ bkit workflows handover (62)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 398ms
     ✓ --flush carries the named worktree's logs into the dev commit 380ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 422ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 414ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 482ms
     ✓ closePr titles the PR by the record it carries 529ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11222ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 823ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 841ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 545ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 455ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 473ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 457ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 561ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 741ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10874ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 570ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 612ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 787ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 616ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 554ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 610ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 617ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 630ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 527ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 607ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 598ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 917ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 905ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 966ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 688ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 649ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 863ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 642ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 581ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 502ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 660ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 497ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 611ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 530ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 513ms
     ✓ --push on dev never carries a row whose references name another feature 541ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 521ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 945ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 478ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1276ms
   ✓ --post on fail / links (6)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 301ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 572ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 532ms
       ✓ a run closed by workflow-failed keeps no parked copy 571ms
       ✓ a run closed by workflow-done keeps no parked copy 589ms
       ✓ a FAILED run gets no row 577ms
       ✓ a DONE run gets no row 576ms
     ✓ failed handover from dev removes the record and keeps recorded paths 564ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 302ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 394ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 315ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 423ms
stdout | .bkit/core/engine/install/modules/index.integration.test.ts
[test] core: .bkit/allowlist.json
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
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
[bkit-install] write: .opencode/agents/bkit-audit-generate.md
[bkit-install] write: .opencode/agents/bkit-build-challenge-1.md
[bkit-install] write: .opencode/agents/bkit-build-challenge-2.md
[bkit-install] write: .opencode/agents/bkit-build-install-skills.md
[bkit-install] write: .opencode/agents/bkit-build-plan-convert.md
[bkit-install] write: .opencode/agents/bkit-build-plan-current.md
[bkit-install] write: .opencode/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .opencode/agents/bkit-build-plan-tasks.md
[bkit-install] write: .opencode/agents/bkit-build-plan-tests.md
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-build-test-proof.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .opencode/agents/bkit-design-generate.md
[bkit-install] write: .opencode/agents/bkit-design-organise.md
[bkit-install] write: .opencode/agents/bkit-design-review-1.md
[bkit-install] write: .opencode/agents/bkit-design-review-2.md
[bkit-install] write: .opencode/agents/bkit-design-spike.md
[bkit-install] write: .opencode/agents/bkit-design-update.md
[bkit-install] write: .opencode/agents/bkit-plan-generate.md
[bkit-install] write: .opencode/agents/bkit-plan-review-1.md
[bkit-install] write: .opencode/agents/bkit-plan-review-2.md
[bkit-install] write: .opencode/agents/bkit-plan-scope-check.md
[bkit-install] write: .opencode/agents/bkit-plan-update.md
[bkit-install] write: .opencode/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .opencode/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .opencode/agents/bkit-ship-update-docs.md
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 660ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 401ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 411ms
     ✓ explicit `bkit help` prints the same usage and exits 0 393ms
     ✓ `bkit check --claude` (stray module flag) errors 411ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 406ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 771ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 734ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3048ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3326ms
     ✓ malformed .mcp.json fails install instead of being overwritten 612ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2793ms
> [bkit] TRUNCATED HERE — 111 lines omitted. Dropped content was NOT read.
     ✓ keeps a newer remote feature tip while closing the landed local tip 3665ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 383ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 374ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 417ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 412ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 358ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 361ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 529ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 537ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 492ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 533ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 540ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 497ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 659ms
     ✓ build: a submodule with an inner edit survives resume 591ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 453ms
     ✓ build: a staged edit outside the record never rides into the carry commit 594ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 504ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 443ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 519ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 458ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-test-proof.toml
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy writes no wait_ms= / held_ms= timings to the lock status file); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then lock-wait and held-time durations stay 0 until merged
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-test-proof.toml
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
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 179 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-test-proof.toml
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
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 175 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
[bkit-install] core: .bkit/README.md
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.agents/plugins/bkit-serena/mcp_config.json
[bkit-install] template added: .bkit/templates/.agents/plugins/bkit-serena/plugin.json
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/post-merge
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/areas.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.context.yml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.cursor.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.locked.context.yml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-install] core: added bkit.tracker, bkit.providers, bkit.workflows, bkit.testing, bkit.cloud, bkit.dependencies, bkit.advisories, bkit.prompts to package.json
[bkit-install] write version pin: .bkit/version (6.4.0)

stdout | .bkit/core/engine/install/modules/index.integration.test.ts > .husky/pre-push is the consumer's file > install does not create .husky/pre-push when absent
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.agents/plugins/bkit-serena/mcp_config.json
[bkit-install] template added: .bkit/templates/.agents/plugins/bkit-serena/plugin.json
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/post-merge
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/areas.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.context.yml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.cursor.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.locked.context.yml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-install] core: added bkit.tracker, bkit.providers, bkit.workflows, bkit.testing, bkit.cloud, bkit.dependencies, bkit.advisories, bkit.prompts to package.json
[bkit-install] write version pin: .bkit/version (6.4.0)

stdout | .bkit/core/engine/install/modules/index.integration.test.ts > permissions-parity > cross-host gate parity — network allowlist > every derived base reaches the fetch tool on every host, and an OpenCode shell fetch is not gated
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/install/modules/index.integration.test.ts (243 tests) 70882ms
   ✓ installed disabled candidate lifecycle (1)
     ✓ disabled candidate lifecycle survives all five host renders 12316ms
   ✓ permissions-parity (209)
     ✓ cross-host gate parity — reset, stash and push ask (7)
       ✓ a force push stays denied while a plain push and a lease push ask — all five hosts 1068ms
       ✓ workflow forms of bkit branches push stay allowed on all five hosts while a raw git push asks 1480ms
     ✓ bkit tests jump needs the human's approval (3)
       ✓ path-prefixed bkit tests jump forms get the same verdicts on every host 779ms
       ✓ bkit tests jump chained after another ask-tier command asks; a hard-deny part denies 349ms
     ✓ shell reads of secret files — script hosts gate, permission tables do not (85)
       ✓ every script host denies shell reads of private-key files 655ms
       ✓ a private-key read combined with an ask-tier command is denied on every script host 332ms
     ✓ shell-as-edit-channel — advisory on every script host (18)
       ✓ keeps existing shell consumers working with structured evidence 356ms
     ✓ cross-host gate parity — curl / wget in a shell (6)
       ✓ the allowlist is host-matched, not substring-matched, on every host that parses it 364ms
       ✓ a bare mention of curl in another command does not trip the gate 349ms
       ✓ a fetch wrapped in sh -c, $( ), backticks or ( ) is gated like a bare one 853ms
       ✓ a wrapped fetch to an allowlisted host is not interrupted on any host 499ms
     ✓ cross-host gate parity — network allowlist (4)
       ✓ every host's hook finds the allowlist from the payload's repo dirs, whatever its own cwd 505ms
   ✓ codex rules (1)
     ✓ codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/ 3516ms
   ✓ raised fix-loop twin installation (3)
     ✓ install renders raised twin agent files matching live prompts.md pins on all five hosts and omits variant on ollama 7617ms
     ✓ bkit check reports zero drift after install with raised twin agent files and preserves raised Model Overrides 3845ms
     ✓ bkit upgrade synthesizes raised twins and uninstall rerenderOpencodeMirrors preserves them on provider switch 5723ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 48489ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 572ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1620ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1480ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1068ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 1887ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 887ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 445ms
     ✓ uses tested on a local formal row with no source discriminator 1186ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 1998ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 1610ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2140ms
     ✓ diagnostic comparison runs each unchanged failed file once 706ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 542ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 487ms
     ✓ cannot verify a comparison when the runner edits the tracked source 534ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 971ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 532ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 1970ms
     ✓ does not attribute a later report generation to the original suite 905ms
     ✓ compares distinct classes in one file with one runner invocation 864ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 1879ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 512ms
     ✓ keeps gate generations separate across resume and reused log retries 1187ms
     ✓ recognizes passing reports and custom logs by captured provenance 721ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 1664ms
     ✓ rejects source edits and unsafe generated output claims 3139ms
     ✓ invalidates passing observations when source or capture changes during comparison 1732ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 975ms
   ✓ bkit tests base (19)
     ✓ a CI run that cannot settle the base falls back to the local run 1264ms
     ✓ adopt follows the run's runtimeWorktrees 481ms
     ✓ preserves pinned plain base numbers and nested-report case order 1134ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1004ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 2841ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 1644ms
     ✓ refuses to overwrite a symlink target at --out 1168ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 601ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1089ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 42926ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 393ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 649ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 368ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 736ms
     ✓ continues only the explicitly recorded target through the public merge command 507ms
     ✓ fetches the unseen feature head before classifying the base 369ms
     ✓ fast forwards the feature before either base path is chosen 721ms
     ✓ merges divergent feature tips without rebasing either side 447ms
     ✓ continues the feature merge before starting a dev merge 727ms
     ✓ publishes local code with a CI running head before bookkeeping 760ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1028ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 655ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 463ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 361ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 646ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 334ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 435ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 574ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 364ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 369ms
   ✓ branches sync (37)
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 359ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 366ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 342ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 437ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 416ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 429ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 315ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 370ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 348ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 774ms
   ✓ shared landed comparison (7)
     ✓ names only the file whose branch version never reached dev 306ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 352ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 320ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 871ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 953ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 824ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 805ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 1294ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1489ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 416ms
     ✓ local: names unpushed dev as the cause when the branch carries it 436ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 425ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 540ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 550ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 306ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1633ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 770ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 681ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 428ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 373ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1042ms
     ✓ land removes the worktree when only the copied .env is untracked 867ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 741ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 772ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 967ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 851ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (23 tests) 35694ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 352ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 1997ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 1949ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 460ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 3311ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 466ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 3596ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 1956ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 2492ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 554ms
     ✓ a resumed build run moves nothing 1088ms
     ✓ a third run moves run 2's files into build-run-2 562ms
     ✓ a name clash in build-run-n fails the start and moves nothing 535ms
     ✓ context brief --next returns group 1 after the move 1015ms
   ✓ plan ask settings real-CLI integration (8)
     ✓ plan max preserves legacy and ask-only frozen booleans 1767ms
     ✓ all-points max emits ask-only plan alongside numeric loop allowances 891ms
     ✓ numeric route and grant reject ask-only plan without allowance writes 1456ms
     ✓ plan counters read new old-run and old-package ask values 2381ms
     ✓ new and resumed plan runs freeze ask independently of package edits and headless override 2742ms
     ✓ owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits 6036ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 30003ms
   ✓ branches push (22)
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 403ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 389ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 413ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 547ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 310ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 558ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 534ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 558ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 349ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 18324ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 542ms
   ✓ requires selected other-workflow success at the exact pushed head 860ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 395ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 535ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 529ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1037ms
   ✓ bkit runs dispatch (21)
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 311ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1081ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 345ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 540ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (18 tests) 30534ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 2336ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1618ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1265ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1093ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1110ms
   ✓ planned-test refusal and takeover (8)
     ✓ a fix that removes lines of an open task's planned test in its own group 1057ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1031ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 559ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 619ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 539ms
     ✓ a later run's tests step finishes when dev changed an earlier run's planned test before the run started 617ms
     ✓ a later run's refusal of its own edit names the run-start lines to restore 658ms
     ✓ the code step's refusal identifies the recorded red to restore 556ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1107ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 3445ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 4976ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 1987ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 5957ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 18984ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 4170ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3561ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 643ms
     ✓ a genuinely new finding fails the gate 612ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 584ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 602ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 558ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1089ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 18313ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 773ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 387ms
   ✓ bkit tests run --changed-since (21)
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 313ms
     ✓ --since-pass-of skips failing runs and steps it does not name 309ms
1-minute load 3.27, limit 0.00, waited 1 s — not started
1-minute load 3.27, limit 0.00, waited 1 s — not started
1-minute load 3.27, limit 0.00, waited 1 s — not started
[feat/test 16b29f3] gate
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 17138ms
   ✓ pushToDev (37)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 357ms
     ✓ runs code.ts through its declared gate in the built checkout 354ms
     ✓ runs code.ts through its declared gate in the built checkout 358ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 345ms
     ✓ runs an audit template's project-section change through bkit:gate:min 380ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 316ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 320ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 337ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 377ms
     ✓ installs local dependencies against the built target tree 384ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 332ms
     ✓ never pushes local dev commits missing from origin/dev 314ms
     ✓ dev moved: rebuilds on the new dev and pushes again 590ms
     ✓ dev moved before every push: exhausted, nothing landed 885ms
     ✓ any other refusal is returned, not retried 322ms
     ✓ pushToDev replays a commit range onto origin/dev 351ms
     ✓ a replay retries on the new dev when dev moved 586ms
     ✓ pushToDev log line names what it lands 313ms
     ✓ runs no git hooks in the throwaway checkout, and says so 316ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 340ms
     ✓ a push that fails without a server answer is returned once, never retried 315ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 535ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 520ms
     ✓ lands from a clone whose fetch refspec omits dev 331ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 372ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 1447ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 1392ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 1333ms
     ✓ still blocks the push when a landing gate exits 0 after modifying a tracked file 313ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 1248ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 13662ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 1048ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1028ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 644ms
     ✓ does not fall back through a malformed later success receipt 300ms
     ✓ a pending attempt whose process is gone is not treated as running 551ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1052ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 663ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ takes the tests lock whole and skips the load wait, and its command sees neither switch 336ms
       ✓ runs at normal speed and says so when the lock script is too old 1072ms
       ✓ changes nothing when the variable is '' 1065ms
       ✓ changes nothing when the variable is '0' 1073ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 375ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 417ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 433ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (27 tests) 12485ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 2496ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 1422ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 831ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 344ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 354ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1371ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 331ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 340ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1371ms
   ✓ proveAtParent shared detached-worktree runner (8)
     ✓ records tests-replay test-span including load-high contention waitMs 1131ms
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 1452ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 9513ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 607ms
     ✓ requires a provider only for installed OpenCode agents: true 534ms
     ✓ exits 0 on a minimal consumer (no crash) 583ms
     ✓ prints [bkit-doctor] log prefix 592ms
     ✓ prints Payload roots line (WS5-T1) 526ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 518ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 558ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 528ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 406ms
     ✓ writes zero files (purely read-only — write-set assertion) 458ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 502ms
     ✓ reports opencode as absent when .opencode/ does not exist 448ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 558ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 461ms
     ✓ keeps singular provider: format when only one provider installed 471ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 643ms
     ✓ marks the active provider with (active) label in doctor output 633ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 11601ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 672ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 322ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 755ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 547ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 563ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 1709ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 1531ms
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 417ms
   ✓ post-fix progress includes intermediate commits since the preceding step 1298ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 805ms
   ✓ only tests pause early on stuck or worse progress 636ms
   ✓ loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false 452ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 7948ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 1210ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 1108ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 1344ms
     ✓ counters progress raises on repeats during closing or unknown after round one 792ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 525ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 618ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 7567ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 1084ms
     ✓ a foreign commit made mid-run never reaches the remote 1000ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 920ms
     ✓ push from a level local dev is a plain push 443ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 948ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 624ms
     ✓ two records on dev: each push selects its own FID's commits 943ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 370ms
     ✓ close commit tree excludes foreign files 581ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 651ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 6911ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2020ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 1992ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 422ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 387ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 5811ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 496ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 709ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 5066ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 423ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (141 tests) 4848ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 320ms
     ✓ keeps each context's own section banner and drops every other context's 793ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 4234ms
 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (30 tests) 4462ms
   ✓ test-proof (WS-2) (30)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 504ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 484ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 478ms
     ✓ re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts 807ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 3782ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 4189ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1315ms
     ✓ runGit names ENOBUFS when output passes the limit 745ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 737ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 3162ms
   ✓ tasks rejects escaped plan green and decision inputs before reading or ticking 476ms
   ✓ bkit tasks takeover (28)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 425ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 375ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (143 tests) 3764ms
   ✓ status resume suppresses gate rerun during verification recovery 323ms
   ✓ decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer 320ms
   ✓ status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop 640ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 314ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 3162ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 303ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 2394ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 571ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 572ms
     ✓ without --phase grades, writes no rows and says so 595ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 2596ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 385ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 343ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 380ms
     ✓ never touches the main checkout and never pushes its local dev commits 376ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 369ms
     ✓ a refused dev push is logged, never fails the close 372ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (96 tests) 2288ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 2089ms
   ✓ ledger selection boundaries (6)
     ✓ commits only a literal filename containing pathspec characters 445ms
     ✓ subdirectory root checks HEAD ancestors relative to root 425ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 894ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (13 tests) 2284ms
   ✓ workflow progress command wiring (13)
     ✓ workflow progress command wiring progress specialized completion producers 1078ms
     ✓ progress excludes noncompletions 311ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 2061ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 1347ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 1284ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (84 tests) 1733ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 707ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (61 tests) 702ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (446 tests) 1106ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 663ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (103 tests) 633ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (36 tests) 614ms
(node:19128) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (154 tests) 586ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 589ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 531ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (57 tests | 3 skipped) 540ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (155 tests) 438ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 457ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 511ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests | 1 skipped) 465ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 412ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 326ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/commands/install/doctor.test.ts (21 tests) 320ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 366ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 298ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 222ms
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
[bkit-upgrade] Template not found: /tmp/bkit-upgrade-test-MW12pA/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 112ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 268ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (79 tests) 146ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 102ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 88ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 77ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 76ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 57ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 117ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 50ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 71ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 68ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 27ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 43ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 33ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 22ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms

 Test Files  87 passed (87)
   Affected  87 of 286 test files (related to 3 files)
      Tests  6851 passed | 8 skipped (6859)
   Start at  14:10:36
   Duration  406.30s (tests 98%, import 1%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798553434717-18876-d31a15bce398-AMx67h/reports/vitest-19069.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/checks/after/github.test.ts

 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/checks/after/github.test.ts (79 tests) 133ms

 Test Files  1 passed (1)
      Tests  79 passed (79)
   Start at  14:17:24
   Duration  466ms (tests 43%, transform 24%, import 23%, setup 9%, worker 2%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798553434717-18876-d31a15bce398-AMx67h/reports/vitest-20173.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts dist/checks/after/github.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /home/user/bkit
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /home/user/bkit
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /home/user/bkit
> bkit ci slop

[bkit-ci] base 703c1a6c38e861fd87c0e4dc33b0fb27f070c994 (703c1a6c38e861fd87c0e4dc33b0fb27f070c994) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 703c1a6c38e861fd87c0e4dc33b0fb27f070c994
base: 703c1a6c38e861fd87c0e4dc33b0fb27f070c994
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: skipped — graphify is not installed

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2042 of 9000 lines (148 KB of 616 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
