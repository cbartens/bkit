Enforced: true
Red: 15
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `tests/shell/bkit-graphify-refresh.bats` "refresh --worktree reflects unstaged code edits instead of reverting to HEAD" | red | failure |
| 1 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" | red | failure: expected { ceiling: 10, …(1) } to deeply equal { Object (ceiling, reason) } |
| 1 | `tests/shell/bkit-graphify-refresh.bats` "worktree refresh preserves staged defaults and writes only graph documents" | red | failure |
| 1 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "worktree lower preserves staged defaults and refuses increases" | red | failure: expected 8 to be 6 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses failing bkit:generate instead of silently landing stale outputs" | red | failure: expected +0 not to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/audits/repo/package-json.test.ts` "bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero" | red | failure: build cli:sync instructions:sync: expected -1 to be greater than or equal to 0 |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish rejects malformed post-generation package for both HEAD workflow shapes" | red | failure: expected +0 not to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish bounds generation and records timeout without committing" | red | failure: actual value must be number or bigint, received "undefined" |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "affected normal and takeover tests refresh exactly two graph outputs after existing locks" | red | failure: expected [] to deeply equal [ 'refresh' ] |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses a third output from a successful graph refresh" | red | failure: expected [] to deeply equal [ 'refresh' ] |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish skips an undeclared graph refresh script with Graphify available" | red | failure: expected [] to deeply equal [ 'refresh' ] |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "test graph refresh skips missing Graphify and refuses failed refresh" | red | failure: expected [] to deeply equal [ 'refresh' ] |
| 2 | `.bkit/core/engine/audits/repo/package-json.test.ts` "generate retains lock settings and skips missing Graphify with a notice" | passed-accepted | passes; accepted by the tests step: package.json bkit:generate already preserves LOCAL_STACK_LOCK_WAIT_S and skips absent Graphify with its notice. |
| 3 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files" | red | failure: .bkit/core/.agents/docs.md: missing /instruction/i in {"fullVitestUnit":false,"touchesCeiling":false,"ceilingMissing":false,"engineTs":[],"proseFiles":[],"needsTypecheck":false} |
| 3 | `scripts/gate/bkit-gate-changed.test.mjs` "changed gate executes selected checks and propagates failures" | red | failure: The input did not match the regular expression /instructions/. Input: 'related --run --passWithNoTests .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md \| lock=23\n' + '-c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/example.ts \| lock=23\n' + '--check --ignore-unknown .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md \| lock=23\n' + 'typecheck \| lock=23\n' |
| 3 | `scripts/gate/bkit-gate-changed.test.mjs` "changed gate skips missing Graphify and avoids unrelated stages" | red | failure: The input did not match the regular expression /graphify.*(missing\|unavailable\|not installed\|not found).*skip\|skip.*graphify/i. Input: '\n' + '[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/example.ts\n' + '\n' + '[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/example.ts\n' + '\n' + '[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/example.ts\n' + '\n' + '[bkit:gate:changed] types: pnpm typecheck\n' + '\n' + '[bkit:gate:changed] every stage passed\n' |

## Gaps

None.

## Lint output — `tests/shell/bkit-graphify-refresh.bats`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern tests/shell/bkit-graphify-refresh.bats

```

## Runner output — `tests/shell/bkit-graphify-refresh.bats`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs tests/shell/bkit-graphify-refresh.bats

1..6
not ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 691 ms
# (in test file tests/shell/bkit-graphify-refresh.bats, line 62)
#   `grep -qx unstaged docs/capabilities.md' failed
not ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 740 ms
# (in test file tests/shell/bkit-graphify-refresh.bats, line 81)
#   `grep -qx unstaged docs/capabilities.md' failed
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 438 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 494 ms
ok 5 refresh drops a file deleted in the index from the build # in 485 ms
ok 6 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 513 ms
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail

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

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ❯ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (67 tests | 2 failed) 30580ms
   ✓ bkit-text-ceiling check (5)
     ✓ fails above the ceiling and names total, ceiling, grown files and the update command 104ms
     ✓ passes when a total equals its ceiling 72ms
     ✓ fails below the ceiling and names the lower command 70ms
     ✓ names only the files that grew since the record's last commit 204ms
     ✓ check in a shallow clone names the largest files when the record commit is the shallow boundary 302ms
   ✓ bkit-text-ceiling lower and update (19)
     ✓ update without a reason refuses and leaves the record unchanged 48ms
     ✓ update with a reason rewrites both ceilings and stores the reason on the folder that grew 95ms
     ✓ update with nothing to raise (every total at its ceiling) refuses before asking and leaves the record unchanged 35ms
     ✓ update with nothing to raise (a total below its ceiling) refuses before asking and leaves the record unchanged 33ms
     ✓ update with a total below its ceiling and none above names the lower command 30ms
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 354ms
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 320ms
     ✓ the typed confirmation accepts only the word UPDATE: 'UPDATE' 5ms
     ✓ the typed confirmation accepts only the word UPDATE: ' UPDATE ' 2ms
     ✓ the typed confirmation accepts only the word UPDATE: 'update' 1ms
     ✓ the typed confirmation accepts only the word UPDATE: 'RAISE' 1ms
     ✓ the typed confirmation accepts only the word UPDATE: '' 1ms
     ✓ update at a terminal shows the old and new ceilings and writes only after the typed confirmation 43ms
     ✓ update counts a closed input at the confirmation prompt as declined and leaves the record unchanged 27ms
     ✓ check run through a symlinked script path still starts and exits 1 above the ceiling 86ms
     ✓ check run with --preserve-symlinks-main through a symlinked script path exits 1 above the ceiling 160ms
     ✓ lower rewrites both ceilings and keeps each reason 172ms
     ✓ lower refuses when a total is above its ceiling 86ms
     ✓ lower's refusal names the owner-only raise and holds no ready-to-paste raise line 85ms
   ❯ bkit-text-ceiling lower on the staged text (13)
     × lower --worktree updates ceilings from unstaged prompt edits without git add 336ms
     × worktree lower preserves staged defaults and refuses increases 611ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 559ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 372ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 347ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 318ms
     ✓ lower names every counted file whose staged change is not yet committed 393ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 348ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 344ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 434ms
     ✓ update leaves out an unstaged edit and names it as not counted 296ms
     ✓ check inside a git repo counts the files on disk and fails below on an unstaged shrink 141ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 328ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 443ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 192ms
     ✓ the not-valid-JSON line names the --record path the script read 67ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1235ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 1330ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 1217ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 1102ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 1051ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 1191ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 1156ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 1157ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 1086ms
     ✓ lower refuses while a text file is still unmerged 860ms
     ✓ check and update on a record in a merge conflict name the lower command 938ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 1093ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 1070ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 922ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 1018ms
     ✓ lower refuses a cherry-pick of a raise that already landed 947ms
     ✓ lower refuses a revert run while a rebase is paused 1047ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 1069ms
     ✓ lower refuses git am -3 of a raise patch that already landed 1112ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails above the rules ceiling and names the rules file 79ms
     ✓ check passes at the rules ceiling and reports the rules total 68ms
     ✓ check fails and lower refuses when the rules file is missing, naming it 135ms
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 144ms
     ✓ lower counts a staged edit to the rules file 348ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 600ms
     ✓ lower settles a rebase between a record without a rules ceiling and one with it 640ms
   ✓ bkit-text-ceiling on the real repo (1)
     ✓ bkit's own workflow, prompt and rules text sits exactly at the committed ceilings 97ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling lower on the staged text > lower --worktree updates ceilings from unstaged prompt edits without git add
AssertionError: expected { ceiling: 10, …(1) } to deeply equal { Object (ceiling, reason) }

- Expected
+ Received

  {
-   "ceiling": 7,
+   "ceiling": 10,
    "reason": "prompts reason",
  }

 ❯ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:517:36
    515|     const result = run(["lower", "--worktree"], fx);
    516|     expect(result.status, result.out).toBe(0);
    517|     expect(readRecord(fx).prompts).toEqual({ ceiling: 7, reason: "prom…
       |                                    ^
    518|     expect(readRecord(fx).workflows.ceiling).toBe(10);
    519|     expect(readRecord(fx).rules.ceiling).toBe(RULES_WORDS);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling lower on the staged text > worktree lower preserves staged defaults and refuses increases
AssertionError: expected 8 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 8

 ❯ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:534:44
    532|     const lower = run(["lower", "--worktree"], fx);
    533|     expect(lower.status, lower.out).toBe(0);
    534|     expect(readRecord(fx).prompts.ceiling).toBe(6);
       |                                            ^
    535|     const before = fs.readFileSync(fx.record, "utf-8");
    536|     fs.writeFileSync(promptFile(fx, "p1.md"), words(4));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 65 passed (67)
   Start at  14:52:06
   Duration  30.84s (tests 100%)

JUNIT report written to /private/tmp/bkit1197.ZcefTHfL/bkit-test-report-JUIi9y/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/steps.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/steps.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts (323 tests | 7 failed) 118031ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 193ms
     ✓ requires content in an unfinished list section before recording the review 165ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 157ms
     ✓ refuses an unfilled output-template section 68ms
     ✓ requires visible content in Surface-Area Map containing - None 70ms
     ✓ requires visible content in Surface-Area Map containing 1. None.
2. None 74ms
     ✓ requires visible content in OUT OF SCOPE containing <!-- Draft note about documentation
 81ms
     ✓ requires visible content in OUT OF SCOPE containing None
<!-- Draft note about documentation
 69ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 155ms
     ✓ accepts section suffixes and ignores commented completion sections 237ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 164ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 181ms
     ✓ repairs two unfinished siblings individually before recording the review 238ms
     ✓ re-asks for missing and empty reviewer reports without writing status 239ms
     ✓ re-asks for a pending reviewer body beneath a final header 77ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2700ms
     ✓ requires nonempty unfenced reviewer sections 349ms
     ✓ repairs one review in place and completes the original attempt once 214ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 232ms
     ✓ requires the recorded local test artifact when capture is derived 370ms
     ✓ requires local evidence for the Build producer named by its clamp log 1355ms
     ✓ finishes an empty changed test scope with no named artifact 286ms
     ✓ finishes validated CI evidence rounds without local clamp records 581ms
     ✓ finishes a CI round only with its own failed job count 556ms
     ✓ preserves local clamp enforcement when completing test rounds 94ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 198ms
     ✓ done prints progressLine 113ms
     ✓ progress output metadata 0ms
     ✓ gate progress number validation 134ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 307ms
     ✓ done --group writes group on the row 267ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 531ms
     ✓ --commit=none writes the row and leaves it uncommitted 158ms
     ✓ build-group-start records parentSha and group 124ms
     ✓ carries extra fields, parsed as JSON when they are JSON 257ms
     ✓ refuses artifact ["--artifact=logs/missing.md"] before writing anything 108ms
     ✓ refuses artifact ["--artifact=../outside.md"] before writing anything 106ms
     ✓ refuses an empty artifact 106ms
     ✓ rejects ["--verdict=PASS","--failures=1"] 99ms
     ✓ rejects ["--verdict=FAIL","--failures=0"] 151ms
     ✓ rejects ["--verdict=MAYBE"] 138ms
     ✓ rejects ["--strategy=STANDARD"] 133ms
     ✓ rejects ["--failures=-1"] 131ms
     ✓ rejects ["--field=verdict=PASS"] 122ms
     ✓ rejects ["--status=SKIPPED"] 128ms
     ✓ needs a message unless --commit=none 128ms
     ✓ reports a failed commit with exit 8 without writing the row 550ms
     ✓ a failed commit leaves no row staged in the index 253ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 671ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 561ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 733ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 386ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 791ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 176ms
     ✓ reads a header with a leftover Fingerprint line 140ms
     ✓ a missing artifact exits 4 126ms
     ✓ empty artifact exits 0 133ms
     ✓ pending artifact exits 1 168ms
     ✓ no marker artifact exits 2 148ms
     ✓ disallowed artifact exits 3 143ms
     ✓ bad failures artifact exits 4 125ms
     ✓ a required field that is absent is invalid (re-prompt) 137ms
     ✓ takes the allowed values from the subagent's own prompt, or from --allowed 114ms
     ✓ only reads above the marker 180ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 435ms
     ✓ fails when no row was written for the step 132ms
     ✓ --ref reads the status file as committed on that ref, not from disk 399ms
     ✓ --ref exits 3 when the ref does not carry the status file 432ms
     ✓ fails on a placeholder left in the artifact 372ms
     ✓ fails when the row's verdict differs from the artifact's 416ms
     ✓ fails when the row does not list the artifact, or carries another attempt 328ms
     ✓ fails on a missing artifact 356ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 466ms
     ✓ refuses a negative or non-integer attempt (2) 272ms
     ✓ records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set 186ms
     ✓ records a create-PR row's URL in artifacts, not a prUrl field 175ms
     ✓ the ship timeout row keeps its snake_case timeout_s key 139ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a row missing its attempt 144ms
     ✓ passes attempt 0, and gate --attempt=0 matches it 137ms
     ✓ passes a diagnose row with only attempt (no strategy) 195ms
     ✓ fails a run-tests row missing its scope, and an empty scope 505ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 293ms
     ✓ names every missing field at once 163ms
     ✓ asks nothing of a step that writes none of them 157ms
     ✓ ROW_FIELDS lists exactly the fields each workflow's `steps done|finish` call writes 17ms
   ✓ ledger writer references (1)
     ✓ every configured writer has a prompt file 1ms
   ✓ placeholderLines (8)
     ✓ locates visible reviewer draft markers beside completed editor comments 203ms
     ✓ flags a bare PENDING or a field left at PENDING, not prose that mentions it 8ms
     ✓ flags a placeholder behind a list marker, table pipe, bold label or code span, not prose naming it 159ms
     ✓ flags the short label left at PENDING in Root cause: PENDING 156ms
     ✓ flags the short label left at PENDING in **Root cause:** PENDING 129ms
     ✓ flags the short label left at PENDING in `Strategy: PENDING` 184ms
     ✓ flags the short label left at PENDING in Strategy: `PENDING`. 184ms
     ✓ flags the short label left at PENDING in | Scope: PENDING | 122ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 274ms
     ✓ records each challenge finding's goal in the step row's snapshot 286ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 523ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 822ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 677ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 716ms
     ✓ re-asks on a PENDING header (exit 5) and writes nothing 157ms
     ✓ --derived-artifact (13)
       ✓ rejects an agent request supplied only derived context before report reads 170ms
       ✓ keeps derived paths out of authored readers while recording and linking them 554ms
       ✓ keeps derived text out of comment bodies and commit descriptions 711ms
       ✓ rejects overlapping artifact roles after attempt expansion 326ms
       ✓ rejects filesystem aliases across authored and derived roles 294ms
       ✓ requires copied evidence without reading it as authored content 358ms
       ✓ refuses missing and empty required copied evidence before a row is written 332ms
       ✓ requires a local file for required copied evidence 168ms
       ✓ checks required copied evidence for later attempts and overlapping roles 126ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 348ms
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 129ms
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 185ms
       ✓ a missing --derived-artifact is skipped and not recorded 278ms
     ✓ re-asks (exit 6) when a field the prompt declares is missing 166ms
     ✓ refuses (exit 1) a row that would miss a field its gate requires, writing nothing 159ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 322ms
     ✓ a true | false header field is true when any agent sets it true 536ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 334ms
     ✓ finishes debug-failure-remediate without a Strategy header 370ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 480ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 663ms
     ✓ rejects --attempt with --attempt-of, and --agent with --verdict 167ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 401ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 797ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1052ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 714ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 528ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 829ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 870ms
     ✓ --post needs --number; without --post there is no tracker key 674ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 116ms
     ✓ --strip-header drops the prior version's own header 164ms
     ✓ refuses --result-file as an unknown flag 134ms
     ✓ exits 4 when the prior version is missing or empty 145ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 144ms
     ✓ checks the FID's shape for the wired tracker 203ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 328ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 115ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 388ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 261ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 174ms
       ✓ gate --issue without --fid is a usage error 73ms
       ✓ gate --issue="" under none keeps today's check 92ms
     ✓ --attempt-of checks the row carries the derived counter 194ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 537ms
     ✓ writeStepRow refuses when a recorded path changed 572ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 301ms
     ✓ writeStepRow appends its commit sha to the record 495ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 507ms
   ❯ bkit steps finish — the tests step touches only tests, the code steps never touch a test (52)
     × affected normal and takeover tests refresh exactly two graph outputs after existing locks 1200ms
     × steps finish refuses a third output from a successful graph refresh 828ms
     × steps finish skips an undeclared graph refresh script with Graphify available 841ms
     × test graph refresh skips missing Graphify and refuses failed refresh 2016ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 311ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 594ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 484ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 653ms
     ✓ finds the run's plan beside its status file 0ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 336ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 843ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 601ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 502ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 244ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 734ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 359ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 388ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 377ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 362ms
     ✓ the tests step's finish passes its own group's and taken-over tests 563ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 292ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 277ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 301ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 341ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 317ms
     ✓ the refusal names the recorded baseline to restore 281ms
     ✓ the exit 11 help names restoration and takeover 0ms
     ✓ refuses a later code step that changes a BLOCKED change again 353ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 345ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 658ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 309ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 295ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 339ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 329ms
     ✓ the same contradicted finish run again adds no second task or row 415ms
     ✓ exit 11 adds a takeover while the owning task is open 326ms
     ✓ a mixed refusal names both tests and words the problem for each kind 362ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 380ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 307ms
     ✓ preserves the baseline blob in a legacy additive change record 303ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 553ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 420ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 578ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 558ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 299ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 264ms
     ✓ exit codes list 11 as planned tests touched and 15 as source touched in the tests step 0ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 526ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 588ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 733ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 432ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 576ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ refuses (exit 12) an attempt below the highest saved artifact, writing nothing 103ms
     ✓ passes the highest saved attempt, and ignores another group's artifacts 327ms
     ✓ does not count an artifact the run found committed when it started 427ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 218ms
     ✓ refuses (exit 13) a commit that would change bkit.testing.maxLoadPerCore, naming it 239ms
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 578ms
     ✓ commits a bkit.workflows change that only rewords comments 623ms
     ✓ commits a package.json change outside bkit.workflows 439ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 643ms
   ✓ promptHeader (1)
     ✓ reads the Failures count rule of bkit-plan-review-1 2ms
   ✓ headerDeclaration (1)
     ✓ refuses an unknown count declaration 1ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 244ms
     ✓ reads None under ## CRITICAL as zero items 184ms
     ✓ refuses a verify Fixable that disagrees with its gap lines 84ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 214ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 190ms
     ✓ refuses a challenge PASS with a HIGH task block 89ms
     ✓ refuses a challenge CONCERNS with a CRITICAL task block 87ms
     ✓ hands back a challenge task block it cannot read 96ms
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 216ms
     ✓ refuses a report the old render wrote whose Failures counted an OPTIONAL item 107ms
     ✓ checks each agent's count in a two-agent finish 92ms
     ✓ does not count a fenced line under ## CRITICAL as an item 222ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 239ms
     ✓ counts numbered items under ## CRITICAL 250ms
     ✓ counts plus items under ## CRITICAL 256ms
     ✓ refuses a line under ## CRITICAL that is no item, naming the line, instead of reading zero 95ms
     ✓ counts a verify gap line ending Fixable with a trailing period 227ms
     ✓ counts a verify gap line ending Fixable with a bold label 232ms
     ✓ counts a verify gap line ending Fixable with a code span 249ms
     ✓ refuses a verify gap line whose Fixable value it cannot read, naming the line 84ms
     ✓ reads a gap-count line that names Fixable values without counting it 212ms
     ✓ never counts the gap-count line 7 gaps: 6 `Fixable: true`, 1 `Fixable: false`., however it ends 204ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 230ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 266ms
     ✓ never counts the gap-count line 6 gaps, all `Fixable: true`., however it ends 285ms
     ✓ never counts the gap-count line 2 gaps, both `Fixable: true`., however it ends 220ms
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 210ms
     ✓ counts a first gap line that carries no list marker 194ms
   ✓ required sections in every agent's report (24)
     ✓ names every non-review prompt that declares report sections 16ms
     ✓ re-asks bkit-build-plan-current for a header-only report 102ms
     ✓ re-asks bkit-build-plan-gaps-remediate for a header-only report 107ms
     ✓ re-asks bkit-build-plan-tasks for a header-only report 166ms
     ✓ re-asks bkit-build-plan-tests for a header-only report 111ms
     ✓ re-asks bkit-build-plan-verify for a header-only report 99ms
     ✓ re-asks bkit-debug-failure-diagnose for a header-only report 86ms
     ✓ re-asks bkit-debug-failure-remediate for a header-only report 86ms
     ✓ re-asks bkit-debug-failure-reproduce for a header-only report 86ms
     ✓ re-asks bkit-debug-failure-soak for a header-only report 83ms
     ✓ re-asks bkit-design-organise for a header-only report 81ms
     ✓ re-asks bkit-design-spike for a header-only report 80ms
     ✓ re-asks bkit-ship-conflict-resolve for a header-only report 78ms
     ✓ re-asks bkit-ship-deferred-sweep for a header-only report 80ms
     ✓ names a missing heading apart from one left without content 83ms
     ✓ refuses None in a verify section whose prompt asks for content 89ms
     ✓ re-asks bkit-build-plan-verify for a placeholder left in a section 81ms
     ✓ re-asks bkit-debug-failure-diagnose for a placeholder left in a section 80ms
     ✓ re-asks bkit-ship-deferred-sweep for a placeholder left in a section 76ms
     ✓ re-asks bkit-build-plan-current for a placeholder left in a section 79ms
     ✓ finishes a filled bkit-build-plan-verify report 172ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 209ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 189ms
     ✓ finishes a filled bkit-build-plan-current report 185ms
   ✓ generateFailure (5)
     ✓ an output buffer overflow is a failure that names the buffer limit, though the exit status is 0 0ms
     ✓ a kill by a signal is a failure that names the signal 0ms
     ✓ a non-zero exit is a failure that names the exit code 0ms
     ✓ no exit code, no signal and no error is a failure whose text holds no null 0ms
     ✓ exit 0 with no signal and no error is no failure 0ms
   ❯ bkit steps finish — a build code step makes the generated output current first (33)
     × steps finish refuses failing bkit:generate instead of silently landing stale outputs 934ms
     × steps finish rejects malformed post-generation package for both HEAD workflow shapes 1084ms
     × steps finish bounds generation and records timeout without committing 1555ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1118ms
     ✓ the gaps-remediate and holistic steps build the output too 1620ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 427ms
     ✓ an empty bkit:generate script counts as undeclared 477ms
     ✓ a step that is not a code step never runs bkit:generate 459ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 949ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 940ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1052ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 787ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 940ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1047ms
     ✓ --commit=none does not run bkit:generate 224ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 564ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 921ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 706ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 664ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 988ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1749ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 675ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 625ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 460ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 692ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 574ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 621ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 581ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 836ms
     ✓ refuses steps done for build-plan-tests in the build workflow 186ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 599ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1312ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 467ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 358ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 670ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 707ms
   ✓ steps without strategy flags or row fields (1)
     ✓ steps gate requires no strategy on fix or diagnose rows and steps done/finish reject --strategy 207ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1478ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 856ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 918ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 616ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 524ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 651ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 430ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 252ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 360ms
     ✓ steps finish excludes same-round attempts from priorIds on a reformat retry 150ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 184ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 310ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 216ms
     ✓ steps finish refuses plan or design report with level-3 finding heading or invalid confidence via reask report repair 69ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 180ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 187ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — the tests step touches only tests, the code steps never touch a test > affected normal and takeover tests refresh exactly two graph outputs after existing locks
AssertionError: expected [] to deeply equal [ 'refresh' ]

- Expected
+ Received

- [
-   "refresh",
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:3323:26
    3321|       const result = await fx.finish();
    3322|       expect(result.code, result.err).toBe(0);
    3323|       expect(fx.calls()).toEqual(["refresh"]);
       |                          ^
    3324|       expect(git(fx.cwd, "show", "HEAD:src/a.test.ts")).toContain("toB…
    3325|       expect(git(fx.cwd, "show", "HEAD:docs/capabilities.md")).toBe("n…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — the tests step touches only tests, the code steps never touch a test > steps finish refuses a third output from a successful graph refresh
AssertionError: expected [] to deeply equal [ 'refresh' ]

- Expected
+ Received

- [
-   "refresh",
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:3343:24
    3341|     const fx = graphFinishFixture({ extra: "unexpected.txt" });
    3342|     const result = await fx.finish();
    3343|     expect(fx.calls()).toEqual(["refresh"]);
       |                        ^
    3344|     expect(fs.readFileSync(path.join(fx.cwd, "docs/capabilities.md"), …
    3345|       "new capabilities\n",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — the tests step touches only tests, the code steps never touch a test > steps finish skips an undeclared graph refresh script with Graphify available
AssertionError: expected [] to deeply equal [ 'refresh' ]

- Expected
+ Received

- [
-   "refresh",
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:3369:26
    3367|       expect(git(fx.cwd, "rev-parse", "HEAD")).not.toBe(fx.head);
    3368|       expect(git(fx.cwd, "show", "HEAD:src/a.test.ts")).toContain("toB…
    3369|       expect(fx.calls()).toEqual(calls);
       |                          ^
    3370|       expect(fs.existsSync(path.join(fx.bin, "undeclared-attempt"))).t…
    3371|       expect(git(fx.cwd, "show", "HEAD:docs/capabilities.md")).toBe(ca…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — the tests step touches only tests, the code steps never touch a test > test graph refresh skips missing Graphify and refuses failed refresh
AssertionError: expected [] to deeply equal [ 'refresh' ]

- Expected
+ Received

- [
-   "refresh",
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:3386:28
    3384|     const failed = graphFinishFixture({ fail: true });
    3385|     const result = await failed.finish();
    3386|     expect(failed.calls()).toEqual(["refresh"]);
       |                            ^
    3387|     expect(result.code).not.toBe(0);
    3388|     expect(result.err).toMatch(/graph|refresh/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — a build code step makes the generated output current first > steps finish refuses failing bkit:generate instead of silently landing stale outputs
AssertionError: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:5611:29
    5609|       vi.unstubAllEnvs();
    5610|     }
    5611|     expect(result.code).not.toBe(0);
       |                             ^
    5612|     expect(result.err).toContain("generation-failed");
    5613|     expect(git(cwd, "rev-parse", "HEAD")).toBe(head);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — a build code step makes the generated output current first > steps finish rejects malformed post-generation package for both HEAD workflow shapes
AssertionError: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:5638:31
    5636|       const head = git(cwd, "rev-parse", "HEAD");
    5637|       const result = await run(cwd, EXECUTE);
    5638|       expect(result.code).not.toBe(0);
       |                               ^
    5639|       expect(result.err).toMatch(
    5640|         /package\.json.*(parse|invalid|malformed|JSON)|(parse|invalid|…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — a build code step makes the generated output current first > steps finish bounds generation and records timeout without committing
TypeError: actual value must be number or bigint, received "undefined"
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:5674:23
    5672|     }
    5673|     expect(bounds).toHaveLength(1);
    5674|     expect(bounds[0]).toBeGreaterThan(0);
       |                       ^
    5675|     expect(Number.isFinite(bounds[0])).toBe(true);
    5676|     expect(result.code).not.toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 316 passed (323)
   Start at  14:52:39
   Duration  119.08s (tests 99%)

JUNIT report written to /private/tmp/bkit1197.ZcefTHfL/bkit-test-report-UETb48/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/repo/package-json.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/package-json.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/package-json.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/package-json.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail

 ❯ .bkit/core/engine/audits/repo/package-json.test.ts (11 tests | 1 failed) 147ms
   ❯ package.json manifest invariants (BAR-138) (11)
     × bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero 58ms
     ✓ generate retains lock settings and skips missing Graphify with a notice 85ms
     ✓ bkit's root package.json wraps every test-running bkit:gate script in the tests lock 1ms
     ✓ bkit:text:ceiling runs scripts/gate/bkit-text-ceiling.mjs 0ms
     ✓ private is false (package must be publishable) 0ms
     ✓ publishConfig.registry equals https://registry.npmjs.org/ 0ms
     ✓ publishConfig.access equals public 0ms
     ✓ repository.url is bare HTTPS (no git+ prefix) 0ms
     ✓ description does not claim a private git dependency 0ms
     ✓ files array carries no `!` negations (pnpm pack ignores them) 1ms
     ✓ pnpm.overrides never shadows a direct pin 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/package-json.test.ts > package.json manifest invariants (BAR-138) > bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero
AssertionError: build
cli:sync
instructions:sync: expected -1 to be greater than or equal to 0
 ❯ .bkit/core/engine/audits/repo/package-json.test.ts:71:38
     69|     const format = calls.findIndex((line) => /format|prettier.*--write…
     70|     const upgrade = calls.findIndex((line) => line.startsWith("bkit up…
     71|     expect(format, calls.join("\n")).toBeGreaterThanOrEqual(0);
       |                                      ^
     72|     expect(upgrade).toBeGreaterThan(format);
     73|     expect(calls.indexOf("instructions:sync")).toBeLessThan(upgrade);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  14:54:40
   Duration  358ms (tests 66%, transform 16%, setup 14%, worker 2%, import 2%)

JUNIT report written to /private/tmp/bkit1197.ZcefTHfL/bkit-test-report-9ChTZ4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/gate/bkit-gate-changed.test.mjs

```

## Runner output — `scripts/gate/bkit-gate-changed.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/gate/bkit-gate-changed.test.mjs

✖ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (112.595125ms)
✖ changed gate executes selected checks and propagates failures (305.777542ms)
✖ changed gate skips missing Graphify and avoids unrelated stages (274.396417ms)
✔ format skips a changed symlink instead of failing on it (1133.131334ms)
✔ format still fails a changed regular file prettier would rewrite (1269.479958ms)
✔ passes the limit args to the node --test stage (1366.327875ms)
✔ a changed workflow or prompt file runs the text ceiling test (216312.193125ms)
✔ a changed or deleted rules master runs the text ceiling test (133.305875ms)
✔ a deleted tracked prompt file runs the text ceiling test (103.0475ms)
✔ a missing ceiling test file fails the named stage when a text path changed (80.891666ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (99.503833ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (83.575792ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (32.721042ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1822.721417ms)
✔ prose stage passes on a clean changed covered .md file (1887.218042ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1413.210834ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1442.776584ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (5371.169417ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2944.157167ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (3525.089667ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (16.475708ms)
ℹ tests 21
ℹ suites 0
ℹ pass 18
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 239955.858917

✖ failing tests:

test at scripts/gate/bkit-gate-changed.test.mjs:124:1
✖ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (112.595125ms)
  AssertionError [ERR_ASSERTION]: .bkit/core/.agents/docs.md: missing /instruction/i in {"fullVitestUnit":false,"touchesCeiling":false,"ceilingMissing":false,"engineTs":[],"proseFiles":[],"needsTypecheck":false}
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail/scripts/gate/bkit-gate-changed.test.mjs:133:14)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:387:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at scripts/gate/bkit-gate-changed.test.mjs:137:1
✖ changed gate executes selected checks and propagates failures (305.777542ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /instructions/. Input:
  
  'related --run --passWithNoTests .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md | lock=23\n' +
    '-c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/example.ts | lock=23\n' +
    '--check --ignore-unknown .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md | lock=23\n' +
    'typecheck | lock=23\n'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail/scripts/gate/bkit-gate-changed.test.mjs:143:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: 'related --run --passWithNoTests .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md | lock=23\n-c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/example.ts | lock=23\n--check --ignore-unknown .bkit/core/.agents/docs.md .bkit/core/engine/example.ts docs/changed.md | lock=23\ntypecheck | lock=23\n',
    expected: /instructions/,
    operator: 'match',
    diff: 'simple'
  }

test at scripts/gate/bkit-gate-changed.test.mjs:157:1
✖ changed gate skips missing Graphify and avoids unrelated stages (274.396417ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /graphify.*(missing|unavailable|not installed|not found).*skip|skip.*graphify/i. Input:
  
  '\n' +
    '[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/example.ts\n' +
    '\n' +
    '[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/example.ts\n' +
    '\n' +
    '[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/example.ts\n' +
    '\n' +
    '[bkit:gate:changed] types: pnpm typecheck\n' +
    '\n' +
    '[bkit:gate:changed] every stage passed\n'
  
      at TestContext.<anonymous> (file:///Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail/scripts/gate/bkit-gate-changed.test.mjs:161:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: '\n[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/example.ts\n\n[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/example.ts\n\n[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/example.ts\n\n[bkit:gate:changed] types: pnpm typecheck\n\n[bkit:gate:changed] every stage passed\n',
    expected: /graphify.*(missing|unavailable|not installed|not found).*skip|skip.*graphify/i,
    operator: 'match',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```
