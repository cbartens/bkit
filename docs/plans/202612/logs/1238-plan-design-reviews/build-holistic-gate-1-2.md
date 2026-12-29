
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/rules.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .bkit/core/.agents/rules.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/template-ci-yml.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/scrub-secrets.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/render/__snapshots__/bkit-design.none.txt .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt .bkit/core/engine/tools/instructions.test.ts .bkit/core/workflows/bkit-design.md .bkit/core/workflows/bkit-plan.md .bkit/instructions.md .bkit/providers.md .bkit/templates.md .bkit/templates/.github/workflows/bkit-ci.yml .bkit/templates/scripts/ci/bkit-unit-budget.mjs .bkit/version .bkit/workflows.md .claude/commands/bkit-design.md .claude/commands/bkit-plan.md .cursor/commands/bkit-design.md .cursor/commands/bkit-plan.md .opencode/commands/bkit-design.md .opencode/commands/bkit-plan.md DETAILS.md dist/commands/workflow/review-findings.js dist/commands/workflow/review.js dist/commands/workflow/scrub-secrets.js dist/commands/workflow/ … [bkit] line shortened, 169 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews

 ❯ .bkit/core/engine/commands/conventions.test.ts (16 tests | 2 failed) 641ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 548ms
     ✓ have unique nouns 0ms
     ✓ are reachable: bkit <noun> <verb> --help routes to the command 12ms
   ❯ command sources (4)
     × each export a command, and every exported command is in COMMANDS (reachable) 43ms
     × each have a test file next to them 2ms
     ✓ the engine's shared/ helpers each have a test file next to them 1ms
     ✓ write only through ctx.log / ctx.emit, so stderr is always tagged [bkit-<noun>] 13ms
   ✓ the convention checker rejects what it should (9)
     ✓ accepts a conforming command 1ms
     ✓ rejects a camelCase flag 0ms
     ✓ rejects a snake_case output key 1ms
     ✓ rejects no output keys 0ms
     ✓ rejects a shared-range exit code 0ms
     ✓ rejects an uppercase noun 0ms
     ✓ rejects a command whose source can exit with a code no --help lists 0ms
     ✓ reads the exit codes a help text actually lists, so the help check can fail 0ms
     ✓ finds the own exit codes a real source can return, through constants and exit-code maps 15ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (312 tests) 164986ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 320ms
     ✓ requires content in an unfinished list section before recording the review 358ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 350ms
     ✓ accepts section suffixes and ignores commented completion sections 588ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 385ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 306ms
     ✓ repairs two unfinished siblings individually before recording the review 573ms
     ✓ re-asks for missing and empty reviewer reports without writing status 507ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4648ms
     ✓ requires nonempty unfenced reviewer sections 687ms
     ✓ repairs one review in place and completes the original attempt once 387ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 375ms
     ✓ requires the recorded local test artifact when capture is derived 780ms
     ✓ requires local evidence for the Build producer named by its clamp log 2058ms
     ✓ finishes an empty changed test scope with no named artifact 415ms
     ✓ finishes validated CI evidence rounds without local clamp records 687ms
     ✓ finishes a CI round only with its own failed job count 803ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 465ms
     ✓ done --group writes group on the row 392ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 837ms
     ✓ carries extra fields, parsed as JSON when they are JSON 502ms
     ✓ reports a failed commit with exit 8 without writing the row 625ms
     ✓ a failed commit leaves no row staged in the index 567ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 712ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 674ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 651ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 434ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 691ms
   ✓ bkit steps verdict (11)
     ✓ bad failures artifact exits 4 329ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 362ms
     ✓ --ref reads the status file as committed on that ref, not from disk 589ms
     ✓ --ref exits 3 when the ref does not carry the status file 488ms
     ✓ fails on a placeholder left in the artifact 399ms
     ✓ fails when the row's verdict differs from the artifact's 388ms
     ✓ fails when the row does not list the artifact, or carries another attempt 406ms
     ✓ fails on a missing artifact 370ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 429ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 543ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 389ms
     ✓ records each challenge finding's goal in the step row's snapshot 416ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 685ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 921ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 608ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 800ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 506ms
       ✓ keeps derived text out of comment bodies and commit descriptions 689ms
       ✓ rejects filesystem aliases across authored and derived roles 351ms
       ✓ requires copied evidence without reading it as authored content 355ms
       ✓ refuses missing and empty required copied evidence before a row is written 414ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 330ms
       ✓ a missing --derived-artifact is skipped and not recorded 446ms
     ✓ a true | false header field is true when any agent sets it true 496ms
     ✓ finishes debug-failure-remediate without a Strategy header 417ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 458ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 501ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 382ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 888ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 949ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 934ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 1012ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1373ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 780ms
     ✓ --post needs --number; without --post there is no tracker key 583ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 399ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 812ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 607ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 360ms
     ✓ --attempt-of checks the row carries the derived counter 375ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1250ms
     ✓ writeStepRow refuses when a recorded path changed 1502ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 535ms
     ✓ writeStepRow appends its commit sha to the record 961ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1031ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 562ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1047ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 984ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1360ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 543ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1468ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1242ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 869ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 553ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1292ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 606ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 671ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 708ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 699ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1229ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 689ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 569ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 721ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 1013ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 592ms
     ✓ the refusal names the recorded baseline to restore 533ms
     ✓ refuses a later code step that changes a BLOCKED change again 644ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 647ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1246ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 927ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 665ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 715ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 700ms
     ✓ the same contradicted finish run again adds no second task or row 961ms
     ✓ exit 11 adds a takeover while the owning task is open 797ms
     ✓ a mixed refusal names both tests and words the problem for each kind 766ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 780ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 599ms
     ✓ preserves the baseline blob in a legacy additive change record 604ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1059ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 783ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1003ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 1007ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 535ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 458ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 727ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 945ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1017ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 654ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 1071ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 524ms
     ✓ does not count an artifact the run found committed when it started 598ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 339ms
     ✓ commits a package.json change outside bkit.workflows 624ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1213ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 375ms
     ✓ reads None under ## CRITICAL as zero items 318ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 383ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 334ms
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 356ms
     ✓ does not count a fenced line under ## CRITICAL as an item 386ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 484ms
     ✓ counts numbered items under ## CRITICAL 562ms
     ✓ counts plus items under ## CRITICAL 490ms
     ✓ counts a verify gap line ending Fixable with a trailing period 343ms
     ✓ counts a verify gap line ending Fixable with a bold label 346ms
     ✓ counts a verify gap line ending Fixable with a code span 474ms
     ✓ reads a gap-count line that names Fixable values without counting it 334ms
     ✓ never counts the gap-count line 7 gaps: 6 `Fixable: true`, 1 `Fixable: false`., however it ends 301ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 315ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 333ms
     ✓ never counts the gap-count line 6 gaps, all `Fixable: true`., however it ends 311ms
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 333ms
     ✓ counts a first gap line that carries no list marker 328ms
   ✓ required sections in every agent's report (24)
     ✓ finishes a filled bkit-debug-failure-diagnose report 329ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1488ms
     ✓ the gaps-remediate and holistic steps build the output too 2419ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 798ms
     ✓ an empty bkit:generate script counts as undeclared 751ms
     ✓ a step that is not a code step never runs bkit:generate 743ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1480ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1355ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1297ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 978ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1347ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1422ms
     ✓ --commit=none does not run bkit:generate 434ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 883ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1483ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1100ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1124ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1549ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2680ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 986ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 893ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 802ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1143ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 964ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1130ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1005ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1573ms
     ✓ refuses steps done for build-plan-tests in the build workflow 520ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1104ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1840ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 752ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 531ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 883ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 617ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1784ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1359ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1648ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1064ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 800ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1099ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 624ms
   ✓ steps finish build-challenge shared findings (8)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 349ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 561ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 501ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 337ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 208489ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 611ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 23218ms
     ✓ every prompt and workflow has the three header blocks 597ms
     ✓ sync has nothing left to rewrite 14171ms
     ✓ every clause reaches the cut-off of one surface it applies to 2380ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 23830ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 22897ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 23209ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 302ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 22083ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 22027ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 27058ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 25557ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (58 tests) 41912ms
   ✓ bkit-text-ceiling check (5)
     ✓ names only the files that grew since the record's last commit 332ms
     ✓ check in a shallow clone names the largest files when the record commit is the shallow boundary 466ms
   ✓ bkit-text-ceiling lower and update (19)
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 585ms
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 449ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 782ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 535ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 511ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 475ms
     ✓ lower names every counted file whose staged change is not yet committed 605ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 585ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 650ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 858ms
     ✓ update leaves out an unstaged edit and names it as not counted 615ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 733ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 714ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 355ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2265ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 2628ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 1775ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 1914ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 1689ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 1766ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 1957ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 1586ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 1428ms
     ✓ lower refuses while a text file is still unmerged 1201ms
     ✓ check and update on a record in a merge conflict name the lower command 1290ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 1410ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 1442ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 1202ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 1156ms
     ✓ lower refuses a cherry-pick of a raise that already landed 1319ms
     ✓ lower refuses a revert run while a rebase is paused 1426ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 1438ms
     ✓ lower refuses git am -3 of a raise patch that already landed 1634ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (284 tests) 103767ms
   ✓ closed workflow runs do not supply a slop base to the full gate 999ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 778ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3955ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2287ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 370ms
     ✓ expires a persisted helper when the Darwin boot session changes 352ms
     ✓ expires conservatively for unreadable Darwin identity null 339ms
     ✓ expires conservatively for unreadable Darwin identity "" 333ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 324ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1365ms
     ✓ rejects CI rounds without active matching debug selection 328ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 318ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 341ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 331ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 319ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 365ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 308ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 764ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 316ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 360ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 316ms
     ✓ PASS is 0 failures with or without reports 783ms
     ✓ clears a previous attempt's reports before the gate runs 327ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 365ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 570ms
     ✓ a log under the outbox is named main-checkout relative in the record 592ms
     ✓ a log small enough is copied whole: not clamped, raw null 474ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 433ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1314ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 471ms
     ✓ numbers runs within the workflow's active run and per step 1522ms
     ✓ tests run --file records the tested snapshot on its test-run row 597ms
     ✓ a FAIL test-run row records each failing case as file and name 565ms
     ✓ a PASS test-run row records no failed tests 1344ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 507ms
     ✓ without --file no row is written and the output carries row null 311ms
     ✓ preserves the formal result when local evidence capture is unavailable 1780ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 975ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 2136ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 847ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 565ms
     ✓ the nothing-to-run row records the tested snapshot 650ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 587ms
     ✓ an empty selection whose raw log cannot be written records no PASS 588ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1782ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1386ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2027ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1448ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 826ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 794ms
     ✓ changed-since refuses a sha that names no commit 348ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 945ms
     ✓ a deleted file that no file mentions passes and the log says so 704ms
     ✓ a failed importer search runs the whole check 1009ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1004ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 778ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1368ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 672ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 589ms
     ✓ a failing required push gate leaves the failed marker 531ms
     ✓ uncommitted code blocks the receipt until it is committed 942ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 569ms
     ✓ only the required push gate records a receipt 736ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 779ms
   ✓ bkit tests red / green (55)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 602ms
     ✓ a planned test that passes is a vacuous gap, exit 1 453ms
     ✓ a planned test absent from a loaded report is a missing gap 366ms
     ✓ a file that fails to load is a red of kind red-not-loaded 591ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 532ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 346ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 707ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 365ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 346ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1134ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 558ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 920ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 672ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1522ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 583ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 672ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 930ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 633ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 828ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 380ms
       ✓ a resumed tests red skips a taken-over entry 636ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 780ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1213ms
     ✓ green: a passed-accepted test is already landed, not a gap 541ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 503ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 632ms
     ✓ green: --group audits only that group's tasks 386ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 566ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 685ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 653ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 669ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 735ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 421ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 755ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 645ms
     ✓ green: lists each gap kind, with the runner output 531ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1102ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 532ms
       ✓ green clears an exception-only task from a human commit 398ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 693ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 627ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 528ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 442ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1828ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 468ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 541ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 470ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 581ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 597ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1673ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 605ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 138727ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 307ms
     ✓ adopts the main checkout even when called from a linked worktree 393ms
     ✓ design and plan in place on main are refused 317ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1608ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 383ms
     ✓ the adopted linked worktree holds the log directory 459ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 557ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1983ms
     ✓ says so when the adopted worktree has no hooks directory 1159ms
     ✓ does not report a ~ hooks directory that exists 1293ms
     ✓ names no package install for a missing hooks directory outside the checkout 1139ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 984ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1286ms
     ✓ may debug in place on dev 637ms
     ✓ adopts in place when the session is already on feat/{fid} 326ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1351ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1685ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1588ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 322ms
     ✓ fails with a fetch error when there is no origin to rebase onto 524ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 516ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ preserves a marked worktree with uncommitted changes and its marker 382ms
     ✓ tells a caller inside the removed worktree where to cd 367ms
     ✓ fails with its own exit code when git cannot remove a marked path 318ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1232ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 875ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1260ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 500ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1773ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 683ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1141ms
     ✓ a CI selection keeps the failed job names, capstone left out 638ms
     ✓ counts the capstone job when it is the only failed job 363ms
     ✓ saves no failed job count when no job failed 334ms
     ✓ filters branch and PR discovery by configured workflow and exact head 651ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1640ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1690ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1292ms
     ✓ checks the named repository base and fails closed on missing evidence 443ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 333ms
     ✓ rejects MCP capstone jobs belonging to another run 490ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 498ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 713ms
     ✓ a failed re-trigger push names the cause in the log 465ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 970ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1464ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 627ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 409ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 641ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 605ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 324ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 772ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 921ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 868ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 575ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 394ms
     ✓ a refused capstone records FAIL with its reason 386ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1248ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1595ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 322ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 367ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 345ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 587ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 398ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 356ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1726ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 425ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 364ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 366ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 462ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 467ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 456ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 510ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1370ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1586ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1159ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1226ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1205ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 747ms
     ✓ runs the full gate for replayed debug code 903ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1738ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1173ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1366ms
     ✓ a push that fails without a server answer is returned once, never retried 937ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1359ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 931ms
     ✓ lands from a clone whose fetch refspec omits dev 1122ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1255ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 767ms
     ✓ refuses a code conflict and aborts the rebase on the spot 899ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 976ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 709ms
     ✓ produces byte-identical output to merge=union 1692ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1561ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1384ms
     ✓ refuses a lockfile whose regenerate command fails 924ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1559ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1466ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 893ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1074ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1192ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1475ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 899ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 615ms
       ✓ runs (0) with the landed path count once dev moved 1703ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 618ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 853ms
         ✓ compares with origin/dev when local dev is behind it 1163ms
         ✓ names the ref it skipped on when local dev and origin/dev match 725ms
         ✓ errors (2) when --against is given as well 651ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1416ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1960ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 3415ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 909ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1031ms
     ✓ --mode=abort pushes when the branch has no open PR 1120ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 761ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 683ms
     ✓ --open-pr carries the MCP answer and skips gh 932ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1562ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1593ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3152ms
     ✓ skip-ci HEAD on the replay is refused 1164ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3298ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 959ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1590ms
     ✓ a fetch that fails exits 10 703ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 813ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 832ms
     ✓ scan-diff attributes deletion to its old test ins… 771ms
     ✓ scan-diff consumes each moved assertion once and … 903ms
     ✓ scan-diff does not match identical assertions fro… 828ms
     ✓ scan-diff does not match the same leaf test name … 741ms
     ✓ scan-diff does not match a same-named test with d… 773ms
     ✓ scan-diff does not match a same-named test with c… 889ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 931ms
     ✓ --paths with no match exits 1 768ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 715ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1194ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1328ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1056ms
     ✓ scan-diff ignores a removed comment in a test file 860ms
     ✓ scan-diff ignores an assertion moved within the file 868ms
     ✓ scan-diff still reports a removed assertion 839ms
     ✓ scan-diff reports an assertion re-added only outside the test file 816ms
     ✓ scan-diff finds an added pytest mark skip 932ms
     ✓ scan-diff finds an added unittest skip 798ms
     ✓ scan-diff finds an added bare skip call 756ms
     ✓ scan-diff ignores a quoted skip in a documentation file 810ms
     ✓ scan-diff ignores a marker literal in a non-test source file 702ms
     ✓ scan-diff ignores an assertion whose expectation changed 676ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 733ms
     ✓ scan-diff reports a deleted test file 735ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 637ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3250ms
     ✓ publishes local code with a CI running head before bookkeeping 4204ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5362ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4521ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3123ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4966ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2300ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2696ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4092ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2867ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2904ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1771ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1907ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 925ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2297ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2279ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1886ms
     ✓ --merge-docs skips an empty bkit:generate script 1664ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1342ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2058ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2749ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1883ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2241ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3115ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1683ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 654ms
     ✓ exits 10 when the fetch fails 627ms
     ✓ refuses --merge-docs with --head, and an unknown --head 642ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1516ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1490ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1603ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1687ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1909ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2061ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1436ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1709ms
     ✓ a failed install stops ship (16) 1415ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1606ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1462ms
     ✓ exits 10 when the fetch fails 976ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 737ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2630ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2168ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1631ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 984ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3514ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 605ms
     ✓ reports undeclared and runs nothing with an empty script 629ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 805ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 922ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 617ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 43865ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 594ms
     ✓ names each net-new and worsened finding in the log and the JSON 409ms
     ✓ fails on a net score rise with no net count change 380ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 443ms
     ✓ treats a net score at or below 0.001 as float noise 430ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 378ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 394ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 351ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 305ms
     ✓ exits 4 on a dropped net field instead of silently passing 341ms
     ✓ exits 4 on no summary instead of silently passing 326ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4191ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1060ms
     ✓ a genuinely new finding fails the gate 769ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 704ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 654ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 502ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 503ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 334ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 533ms
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 336ms
     ✓ reads Test attempt from a tests pause 593ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3506ms
     ✓ workflows fail before the lock keeps the waiting next label 367ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 577ms
     ✓ merged ship failure preserves label order while replacing stale next labels 336ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1073ms
     ✓ writes no row when status.jsonl does not exist 644ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 560ms
     ✓ aborts a rebase only when one is in progress 1325ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1314ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 1148ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1042ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1218ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 963ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1062ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 917ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2368ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 693ms
     ✓ --max-exceeded says a handover is due without any sentinel 641ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 534ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 553ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 609ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 356ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 323ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 358ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 495ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 482ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 732ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 408ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 470ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 368ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 630ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 420ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2226ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2577ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1110ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 922ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1239ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1112ms
     ✓ skips an error file in the log folder that is a directory 1263ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1138ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1220ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1325ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 401ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 412ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 427ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 403ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 341ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 459ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 409ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 473ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 965ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 480ms
     ✓ bkit workflows fail treats an empty --next-step as absent 426ms
     ✓ a debug run in SOAK mode always needs a handover 888ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1429ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1566ms
     ✓ workflows fail derives every closed-list cause and validates --cause 8530ms
   ✓ bkit workflows close (37)
     ✓ context peaks (9)
       ✓ records each agent type's peak from the closing Claude Code session 1448ms
       ✓ counts subagents of an earlier chat the run's session rows name 1025ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1902ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 959ms
       ✓ records no context block, and still closes, outside a Claude Code session 1278ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1685ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 933ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 926ms
     ✓ records ending held and publish false on the workflow-done row 870ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 652ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 826ms
     ✓ an unwritable stats path is logged and never fails the close 748ms
     ✓ appends the completeness row before the workflow-done row 839ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 848ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1408ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1774ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1094ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1022ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 2063ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 770ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 822ms
     ✓ --number without --outbox is a usage error 696ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1011ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 396ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 372ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2539ms
     ✓ --flush with nothing to record commits and pushes nothing 1285ms
     ✓ --flush carries the named worktree's logs into the dev commit 2248ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2818ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3165ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3486ms
     ✓ closePr titles the PR by the record it carries 3076ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16744ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4247ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5934ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3782ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2889ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2846ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2819ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2713ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3866ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13945ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2728ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3596ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2148ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1150ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5403ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2809ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4805ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2539ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1869ms
     ✓ a close that landed releases the lock 2477ms
     ✓ removes the worktree before it releases the lock 2696ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 306ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 718ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 369ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 351ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1187ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 411ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1930ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1827ms
       ✓ a run closed by workflow-failed keeps no parked copy 1885ms
       ✓ a run closed by workflow-done keeps no parked copy 1827ms
       ✓ a FAILED run gets no row 1843ms
       ✓ a DONE run gets no row 2107ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2095ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 611ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1127ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 448ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 984ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 471ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1306ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 398ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 424ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 338ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 381ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 437ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (226 tests) 38380ms
   ✓ bkit decisions skip (9)
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 25471ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 1706ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1697ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 317ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1672ms
     ✓ does not fall back through a malformed later success receipt 909ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 593ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 626ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 627ms
     ✓ a gate that has not finished leaves no failed receipt 456ms
     ✓ the restore step leaves another worktree's .failed file alone 403ms
     ✓ a pending attempt whose process is gone is not treated as running 1614ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1278ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 444ms
     ✓ does not record a committed tree 417ms
     ✓ records no proof for a failed gate or lighter gate 713ms
     ✓ requires integration proof when integration is declared 892ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1580ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3499ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2557ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 925ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1230ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 780ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2256ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1055ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1062ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 15159ms
   ✓ best effort comment friction (4)
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 846ms
     ✓ counts files committed since --base 480ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 630ms
     ✓ runs nothing and exits 0 when no file changed 417ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 436ms
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
     ✓ takes owner/repo from gh when it answers 390ms
     ✓ counts commits behind origin/dev and the divergence age 331ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 495ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 462ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 347ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1001ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 370ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 4141ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 312ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1316ms
     ✓ runGit names ENOBUFS when output passes the limit 642ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 581ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 994ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 8399ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 356ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1252ms
     ✓ a refused dev push is logged, never fails the close 1414ms
     ✓ an unreachable remote is logged, never fails the close 399ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (81 tests) 1527ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (31 tests) 1558ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 316ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 434ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > strips only the managed blocks of .agents/context.md and .agents/skills.md, marker included
> [bkit] TRUNCATED HERE — 969 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 396 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1428ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 609ms
     ✓ stops a child that ignores SIGTERM at the remaining time 305ms
> [bkit] TRUNCATED HERE — 91 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 116 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-XLvXRm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 180ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7Cyd8j/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-koQ1cQ/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-D8oGtH/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (328 tests) 500ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-m4hms5/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-JTpls0/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 534ms
(node:54544) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 626ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 414ms
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests | 1 failed) 448ms
   ✓ consumer CI template (.bkit/templates/.github/workflows/bkit-ci.yml) (23)
     ✓ template file exists 2ms
     ✓ does NOT contain Configure private-repo auth step 1ms
     ✓ does NOT contain insteadOf git auth-shim 0ms
     ✓ install step no longer carries a BKIT_GH_TOKEN_INSTALL env block (public npm) 0ms
     ✓ install step runs a plain pnpm install --frozen-lockfile (no registry auth) 1ms
     ✓ still contains token placeholders {{DEFAULT_BRANCH}} and {{NODE_VERSION}} 0ms
     ✓ [verbose ci] NODE_OPTIONS knob (5)
       ✓ never writes NODE_OPTIONS to $GITHUB_ENV 13ms
       ✓ no template comment says a marker is inert on workflow_dispatch 1ms
       ✓ no template doc says markers are inert on a dispatch 3ms
       ✓ every job declaring VERBOSE_CI also declares a marker-gated job-level NODE_OPTIONS 2ms
       ✓ gates NODE_OPTIONS on the spelled-out contains() test, not env.VERBOSE_CI 1ms
     ✓ Check Default Branch Lags Dev step (promotion-lag warning) (5)
       ✓ ships the Check Default Branch Lags Dev step 0ms
       ✓ fires only on dev pushes (not PRs, not other branches) 0ms
       ✓ keys ONLY on consumed-from-default-branch surfaces (renovate config + workflows) 0ms
       ✓ is token-free (default branch read at runtime, so the step is identical per repo) 0ms
       ✓ is non-blocking — warns via ::warning:: and never exits non-zero 0ms
     ✓ ships the bkit-stub:coverage block commented, per-tier (unit + integration reports) 0ms
     ✓ ships the unit coverage report reading the floor file and running on every event 0ms
     ✓ ships the bkit-stub:e2e-coverage block commented (Playwright E2E coverage report) 0ms
     ✓ ships the reference lane-name stubs (web, device, reset, deploy, health) 1ms
     ✓ never inlines a PR title into a run: body (GitHub Actions script injection) 0ms
     ✓ parts of the workflow that guard something (2)
       ✓ the capstone runs on !cancelled(), never always() 0ms
       ✓ a pull request keys its run on its number and the default branch queues 0ms
   ✓ consumer renovate template (.bkit/templates/.github/renovate.json5) (26)
     ✓ template file exists 0ms
     ✓ targets the dev branch (required for bkit branch-protection convention) 0ms
     ✓ merges base-branch config so dev-side renovate.json5 edits take effect 0ms
     ✓ ships chore(deps): commit-message prefix to match conventional-commit history 0ms
     ✓ extends Renovate's config:best-practices baseline (digest pinning, abandonment flags, config migration) 0ms
     ✓ restores the 7-day npm release-age gate that config:best-practices lowers to 3 days 0ms
     ✓ never rebases a Renovate PR by itself (no CI re-run when another PR merges) 0ms
     ✓ does not extend a renovate-local preset (the copy is the whole config) 0ms
     ✓ holds routine updates on the dependency dashboard and disables automerge by default 0ms
     ✓ enables osvVulnerabilityAlerts (CVE-driven PRs bypass dashboard approval and schedule) 0ms
     ✓ enables lockFileMaintenance behind dashboard approval with automerge off 0ms
     ✓ ships the pnpm-11 OOM mitigation: worker-cap env + Renovate minimumReleaseAge (#308) 0ms
     ✓ does not fence bkit-renovate.yml (the consumer owns that runner) 0ms
     ✓ does not fence bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ ignores the bkit-owned mirror trees so Renovate doesn't scan them (#132) 0ms
     ✓ keeps archived plans, test directories and fixtures out of the scan, and repeats the preset's defaults 0ms
     ✓ holds major bumps on the dependency dashboard until approved 0ms
     ✓ tracks off-manifest pins through one regex custom manager (Dockerfile, bkit-cloud.md, workflows) 0ms
     ✓ disables Renovate for the @cbartens/bkit package itself (#132) 0ms
     ✓ uses pinDigests for the github-actions manager (KN-3 SHA-pinning) 0ms
     ✓ collapses routine non-major bumps into one shared group with automerge disabled 0ms
     ✓ scopes multi-package ecosystem groups to majors only (non-majors fold into the unified group) 0ms
     ✓ sets root and lockfile schedules to at any time so approved ticks open on the next wake 1ms
     ✓ renovate groups custom.regex updates into one pinned-tools PR, pnpm into the non-major group 1ms
     ✓ references the JSON schema for editor validation 0ms
     ✓ no longer carries a GitHub Packages read-auth hostRules anchor 0ms
   ✓ self-hosted renovate workflow template (.bkit/templates/.github/workflows/bkit-renovate.yml) (#325) (12)
     ✓ template file exists 0ms
     ✓ runs renovatebot/github-action SHA-pinned (KN-CORE-5) on the configurable runner (#362) 0ms
     ✓ pins an exact Renovate release with a dated-lookup annotation the custom manager reads 0ms
     ✓ wires RENOVATE_GIT_AUTHOR from a repo variable (portable commit author for org repos) 0ms
     ✓ wakes on a schedule cron + workflow_dispatch (logLevel / dryRun inputs) 0ms
     ✓ serialises runs (concurrency group, no cancel-in-progress) 0ms
     ✓ authenticates with BKIT_GH_TOKEN, never the default GITHUB_TOKEN 0ms
     ✓ no longer injects private-registry auth (bkit is on the public npm registry) 0ms
     ✓ scopes to this repo only (no org-wide autodiscover) 0ms
     ✓ allow-lists the PNPM_* env so renovate.json5's env block is not rejected (allowedEnv) 0ms
     ✓ never INJECTS model/tracker secrets into the runner (security.md § token isolation) 0ms
     ✓ uses least-privilege job permissions (contents: read) 0ms
   ✓ trivy scan workflow template (.bkit/templates/.github/workflows/bkit-trivy.yml) (#547) (9)
     ✓ runs the trivy image pinned by tag and digest, never the hijackable actions 0ms
     ✓ never pins a release published by the March 2026 compromise (0.69.4 - 0.69.6) 0ms
     ✓ scans dev dependencies, or a dev-tooling lockfile reads as zero packages 0ms
     ✓ fails on HIGH and CRITICAL across lockfiles, config and secrets 0ms
     ✓ skips the bkit-owned templates tree 0ms
     ✓ leaves pnpm-lock.yaml to the dependency-audit gate once that gate is adopted 0ms
     ✓ reads .trivyignore.yaml only when the repo has one 0ms
     ✓ runs daily as well as on change, since advisories land without a code change 0ms
     ✓ uses a read-only token and reads no secret 0ms
   ✓ cursor cloud agent Dockerfile template (.bkit/templates/.cursor/Dockerfile) (#1126) (2)
     ✓ switches to a non-root USER after the consumer-extensions section (Trivy DS-0002) 0ms
     ✓ ensures the ubuntu user exists, sets a writable WORKDIR, and exposes Corepack/pnpm paths for non-root installs 0ms
   ✓ health check workflow template (.bkit/templates/.github/workflows/bkit-health.yml) (6)
     ✓ runs after every finished bkit-ci run on the default branch, whatever its conclusion 0ms
     ✓ probes only when production serves the CI run's commit 0ms
     ✓ fails, rather than skips, when it cannot read what production serves 0ms
     ✓ passes the CI run's commit through env:, never inlined into a run: body 0ms
     ✓ names every job with the bkit- prefix 0ms
     ✓ is the one health workflow the CI template points at 1ms
   ✓ example dependabot template (.bkit/templates/.github/dependabot.yml) (4)
     ✓ does not exclude bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ holds new releases behind a 7-day cooldown 0ms
     ✓ disables automatic version-update PRs by default (open-pull-requests-limit: 0) while keeping security updates 0ms
     ✓ never rebases a Dependabot PR by itself (no CI re-run when another PR merges) 0ms
   ✓ .bkit/.env.example keys are BKIT_-prefixed (direnv isolation) (3)
     ✓ assigns BKIT_GH_TOKEN (and no retired install token), not GH_BKIT_* 1ms
     ✓ every assigned key starts with BKIT_ 0ms
     ✓ vendor API keys are BKIT_-prefixed 0ms
   ✓ consumer .prettierignore template (.bkit/templates/prettierignore.example) (7)
     ✓ template file exists 0ms
     ✓ carries no bkit:start / bkit:end block (bkit never writes a template) 0ms
     ✓ prettier ignores the committed run log run-tests-1.md: true 5ms
     ✓ prettier ignores the committed run log build-group-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log build-subplan-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log context-tests-local-1.md: true 1ms
     ✓ prettier ignores the committed run log build-plan-verify-1-1.md: true 1ms
   ❯ templates (4)
     × every template that can carry a comment says it is an example bkit install does not write 21ms
     ✓ no template carries a bkit:start / bkit:end block (bkit never writes a template) 18ms
     ✓ keeps capability rules as a starter, not a product register 0ms
     ✓ generates capabilities.md and Mermaid from the wrapper 0ms
   ✓ launchd GUI-env templates (.bkit/templates/scripts/launchd/) (9)
     ✓ ships the loader, the LaunchAgent plist and the env example 0ms
     ✓ bkit-launchd-env.sh (5)
       ✓ is POSIX shell that fails on unset variables but not on one failing key 0ms
       ✓ reads the env file from the positional arg or BKIT_LAUNCHD_ENV 0ms
       ✓ checks key identifiers against [A-Za-z0-9_] 0ms
       ✓ skips without launchctl on PATH (Linux CI) 0ms
       ✓ hands the value to launchctl, but logs key names only 0ms
     ✓ bkit-launchd.plist (2)
       ✓ is a LaunchAgent that loads at login and re-runs on env-file writes 0ms
       ✓ keeps {{SCRIPT_PATH}} / {{ENV_FILE}} raw for the consumer to fill 0ms
     ✓ bkit-launchd.env.example (1)
       ✓ ships example BKIT_ token keys with empty values 0ms
   ✓ .bkit/templates.md gate tool scripts (consumers copy and run them) (5)
     ✓ lists bkit:slop:delta as the bkit ci slop verb 0ms
     ✓ lists the graphify scripts under bkit:graph names 0ms
     ✓ lists a lint value that runs Oxlint type-aware with the shipped config and fails on any hit 0ms
     ✓ ships the .oxlintrc.json the lint value names, with its five test rules at error 0ms
     ✓ lists every script the default gates chain, except test and build 0ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 280ms
     ✓ excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates 5ms
     ✓ names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh 0ms
   ✓ tracker filing guide and authoring diagram exception (#1079) (8)
     ✓ tracker guide retains every required baseline section and role field 2ms
     ✓ tracker adoption requires a complete approved proposal before writes 1ms
     ✓ tracker guide preserves local reruns and refreshes during ordinary template adoption 1ms
     ✓ tracker guide examples parse with installed plan and blocker readers 3ms
     ✓ tracker hierarchy matches the approved diagram and text ownership 1ms
     ✓ tracker diagram exception remains confined to the guide hierarchy 8ms
     ✓ tracker guide treats tracker content as untrusted data 2ms
     ✓ tracker guide reuses only a collaborator-authored guide issue and locks its conversation 2ms
   ✓ shipped GitHub issue form starters (#1079) (4)
     ✓ filing starters expose exactly Feature Task and Bug types and labels 7ms
     ✓ filing starters preserve all consumed headings and reference fields 12ms
     ✓ shipped and adopted issue forms capture smallest fix and discovery evidence 8ms
     ✓ a settled Feature can use change evidence and enter planning 2ms
   ✓ adopted tracker guide and audit ownership contracts (#1079) (4)
     ✓ project-owned guide pointer is the only adoption signal 1ms
     ✓ adopted audit findings have delivery parents and durable audit references 3ms
     ✓ missing guide pointer retains existing audit filing behaviour 2ms
     ✓ standing audit lookup includes adopted templates awaiting first run 1ms
   ✓ tracker review and issues audit follow the six-role guide (#1079) (4)
     ✓ standing area audit manage and guide records have readiness exemptions 5ms
     ✓ only Task and Bug roles receive executable size estimates 1ms
     ✓ feature phase selection preserves later phases and child-only evidence 1ms
     ✓ guide consultation preserves tracker utility mutation limits 0ms
   ✓ Linear and Jira filing-to-closure walkthroughs (#1079) (6)
     ✓ Linear walkthrough uses the required blocker direction and workflow states 1ms
     ✓ Jira walkthrough preserves hierarchy limits fields and workflow states 1ms
     ✓ provider walkthrough CLI rejects build while a prerequisite is open 1ms
     ✓ tracker fallback preserves supplied Markdown and machine markers 1ms
     ✓ Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule 1ms
     ✓ guide uses work type for Jira and links the Linear issue-property page 1ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 268ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 758ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-Yo0JqJ/architecture.md — skipping (expected exactly one start/end)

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

 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 76ms
stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 275ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 200ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 210ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (27 tests) 71ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 173ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 189ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 58ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 200ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 278ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 121ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 300ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 220ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 134ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 90ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 139ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (83 tests) 119ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 100ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (60 tests) 146ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 174ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 68ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 204ms
 ✓ .bkit/core/engine/shared/settings.test.ts (49 tests) 120ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 136ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 113ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 110ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 52ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 98ms
(node:56915) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:56915) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (86 tests) 83ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 103ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 81ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 90ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 79ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-PCSz23/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 84ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 65ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 78ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 63ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 61ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 64ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 56ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (53 tests) 57ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 21ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 38ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 74ms
(node:57505) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:57505) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:57505) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:57505) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 40ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 52ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 20ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 48ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 45ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 58ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 60ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (16 tests) 31ms
stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 106ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 40ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 48ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 34ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (20 tests) 45ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 31ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 16ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 34ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 21ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 23ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 24ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 52ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 32ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 23ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 26ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797580892971.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797580892973.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797580892974.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797580892979.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 16ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 17ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 13ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 18ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 13ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 8ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 10ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 19ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 6ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/conventions.test.ts > command sources > each export a command, and every exported command is in COMMANDS (reachable)
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "commands/workflow/scrub-secrets.ts: exports no command",
+ ]

 ❯ .bkit/core/engine/commands/conventions.test.ts:254:22
    252|     const problems: string[] = [];
    253|     for (const rel of sources) problems.push(...(await exportProblems(…
    254|     expect(problems).toEqual([]);
       |                      ^
    255|   });
    256|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/conventions.test.ts > command sources > each have a test file next to them
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "commands/workflow/scrub-secrets.ts",
+ ]

 ❯ .bkit/core/engine/commands/conventions.test.ts:261:22
    259|       (s) => !fs.existsSync(path.join(SRC, s.replace(/\.ts$/, ".test.t…
    260|     );
    261|     expect(untested).toEqual([]);
       |                      ^
    262|   });
    263|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > templates > every template that can carry a comment says it is an example bkit install does not write
AssertionError: scripts/ci/bkit-unit-budget.mjs: expected '#!/usr/bin/env node\n// Copy into scr…' to match /Example|Starter document\.|Generated …/

- Expected:
/Example|Starter document\.|Generated document\./

+ Received:
"#!/usr/bin/env node
// Copy into scripts/ci/ next to the test launcher. Read the lock budget before Turbo filters the environment.
import { pathToFileURL } from \"node:url\";

function positiveInteger(value, name) {
  if (!/^[1-9]\\d*$/.test(String(value)) || !Number.isSafeInteger(Number(value))) {
    throw new Error(`${name} must be a positive integer`);
  }
  return Number(value);
}

export function allocateUnitBudget(packages, budget = process.env.BKIT_TEST_WORKERS) {
  const count = positiveInteger(packages, \"--packages\");
  if (budget === undefined || budget === \"\") return null;
  const total = positiveInteger(budget, \"BKIT_TEST_WORKERS\");
  const concurrency = Math.min(count, total);
  return { concurrency, workers: Math.floor(total / concurrency) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const args = process.argv.slice(2);
    if (args.length !== 1 || !args[0].startsWith(\"--packages=\")) {
      throw new Error(\"Expected --packages=<count>\");
    }
    const limits = allocateUnitBudget(args[0].slice(\"--packages=\".length));
    if (limits) {
      console.log(`concurrency=${limits.concurrency}\\nworkers=${limits.workers}`);
    }
  } catch (error) {
    console.error(`[unit-budget] ${error.message}`);
    process.exitCode = 1;
  }
}
"

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:792:25
    790|     for (const rel of templates) {
    791|       const text = fs.readFileSync(path.join(root, rel), "utf-8");
    792|       expect(text, rel).toMatch(/Example|Starter document\.|Generated …
       |                         ^
    793|       expect(text, rel).toMatch(/does not write this file|does not wri…
    794|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  2 failed | 201 passed (203)
      Tests  3 failed | 10347 passed | 3 skipped (10353)
   Start at  17:52:48
   Duration  526.54s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797580096881-51538-8d3251e8c0ae-1nMgGD/reports/vitest-2285.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797580096881-51538-8d3251e8c0ae-1nMgGD/reports/node-2233.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (68.8825ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (67.625875ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (69.035083ms)
✔ format skips a changed symlink instead of failing on it (2227.1925ms)
✔ format still fails a changed regular file prettier would rewrite (786.499333ms)
✔ passes the limit args to the node --test stage (700.212042ms)
✔ a changed workflow or prompt file runs the text ceiling test (93731.025833ms)
✔ a deleted tracked prompt file runs the text ceiling test (58.189ms)
✔ a missing ceiling test file fails the named stage when a text path changed (43.776166ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (59.362125ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (49.449333ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (20.551792ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1217.263875ms)
✔ prose stage passes on a clean changed covered .md file (827.106083ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (679.598958ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (842.351208ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4474.623542ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1414.723666ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1415.544458ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (7.620959ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (698.469833ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (105.321958ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (469.345875ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (241.8935ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (250.831542ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (215.043333ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (295.016833ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (228.765625ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (230.603333ms)
ℹ tests 29
ℹ suites 0
ℹ pass 29
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 108680.235625

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797580096881-51538-8d3251e8c0ae-1nMgGD/reports/bats-cvkHXc tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..48
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 399 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 152 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 152 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 145 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 144 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 146 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 112 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 144 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 143 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 139 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 155 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 162 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 164 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 158 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 767 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 351 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 148 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 146 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 148 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 174 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 140 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 142 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 152 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 237 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 20 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 22 ms
ok 27 stub: the response selector is cleared before running its body # in 18 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 24 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 27 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 23 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 20 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 36 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 19 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 44 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 66 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 547 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 283 ms
ok 38 refresh drops a file deleted in the index from the build # in 224 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 290 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 118 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 80 ms
ok 42 an absent doc is built from the starter # in 62 ms
ok 43 a doc with one marker stops the run and is not written # in 60 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 61 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 67 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 59 ms
ok 47 the sweep prints the summary line the lane greps for # in 306 ms
ok 48 the lane's grep pattern rejects output without the summary line # in 10 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/template-ci-yml.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/scrub-secrets.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/tools/instructions.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/rules.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .bkit/core/.agents/rules.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/template-ci-yml.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/scrub-secrets.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/render/__snapshots__/bkit-design.none.txt .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt .bkit/core/engine/tools/instructions.test.ts .bkit/core/workflows/bkit-design.md .bkit/core/workflows/bkit-plan.md .bkit/instructions.md .bkit/providers.md .bkit/templates.md .bkit/templates/.github/workflows/bkit-ci.yml .bkit/templates/scripts/ci/bkit-unit-budget.mjs .bkit/version .bkit/workflows.md .claude/commands/bkit-design.md .claude/commands/bkit-plan.md .cursor/commands/bkit-design.md .cursor/commands/bkit-plan.md .opencode/commands/bkit-design.md .opencode/commands/bkit-plan.md DETAILS.md dist/commands/workflow/review-findings.js dist/commands/workflow/review.js dist/commands/workflow/scrub-secrets.js dist/commands/workflow/status.js dist/commands/workflow/step … [bkit] line shortened, 132 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/rules.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/workflows/bkit-design.md --glob=.bkit/core/workflows/bkit-plan.md --glob=DETAILS.md --glob=docs/capabilities.md

 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 2 warnings and 0 suggestions in 9 files.
passed: true
skipped: null
files: 9

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2071 of 4701 lines (170 KB of 386 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
