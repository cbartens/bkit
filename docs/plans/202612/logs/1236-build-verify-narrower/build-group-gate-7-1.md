
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1236-build-verify-narrower build-group-gate-7 is waiting for tests (up to 60s), 2nd in line: in use by bkit tests run bkit:gate:changed 1358-record-owner-answers build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1358-record-owner-answers (pid 90959, since 19:39:05), last run took 42m19s; bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores (pid 37377, since 19:22:42), last run took 60m0s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/review.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (46 tests) 94681ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 1693ms
     ✓ local fix retains unchanged evidence at its original revision 992ms
     ✓ changed earlier obligation forces full even when later reverted 1083ms
     ✓ validated challenge additions receive fresh coverage 1567ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1013ms
     ✓ missing stale nonancestor merged or partial evidence selects full 2167ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 906ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 1357ms
     ✓ incomplete CONCERNS baseline is not reusable 876ms
     ✓ unresolved gaps survive multiple fix rounds 1087ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 5212ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1578ms
     ✓ interrupted expansion resumes full within existing allowance 3637ms
     ✓ only applicable completed full report clears pending expansion 8148ms
     ✓ uncertain handover restarts full without extra allowance 2001ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1124ms
     ✓ unchanged callers and documentation remain reachable for expansion 967ms
     ✓ missing routing proof cannot enable holistic narrowing 1441ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 3002ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 1630ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 3500ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 2554ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 3436ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 3498ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 1617ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 1949ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 2262ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 829ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 2549ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 2737ms
     ✓ completed full review clears an uncertain-provenance pending handover 2232ms
   ✓ disabled candidate challenge round 1 findings (group 6) (5)
     ✓ challenge addition requires folded Fix now answer on its own question block 3932ms
     ✓ persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting 980ms
     ✓ candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared 1042ms
     ✓ pending full review persistence omits local cwd path from tracked reports 997ms
     ✓ production verification and task ticking refuse partial or empty review coverage blocks 3949ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 634ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1407ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1037ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 989ms
     ✓ round-2 scope keeps a file a merge commit resolved 991ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 687ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 1674ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 3631ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 2387ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 1697ms

 Test Files  1 passed (1)
   Affected  1 of 280 test files (related to .bkit/core/engine/commands/workflow/review.integration.test.ts)
      Tests  46 passed (46)
   Start at  20:17:26
   Duration  95.21s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798366629284-87237-40f008b4573c-mCFP4r/reports/vitest-24968.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/commands/workflow/review.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (46 tests) 87402ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 1778ms
     ✓ local fix retains unchanged evidence at its original revision 1033ms
     ✓ changed earlier obligation forces full even when later reverted 1171ms
     ✓ validated challenge additions receive fresh coverage 1621ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1122ms
     ✓ missing stale nonancestor merged or partial evidence selects full 2338ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1139ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 1521ms
     ✓ incomplete CONCERNS baseline is not reusable 1041ms
     ✓ unresolved gaps survive multiple fix rounds 1280ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 3018ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 971ms
     ✓ interrupted expansion resumes full within existing allowance 1736ms
     ✓ only applicable completed full report clears pending expansion 5456ms
     ✓ uncertain handover restarts full without extra allowance 1864ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1015ms
     ✓ unchanged callers and documentation remain reachable for expansion 995ms
     ✓ missing routing proof cannot enable holistic narrowing 1571ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 2987ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 1898ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 3730ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 2659ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 3362ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 3346ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 1616ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 1604ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 1872ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 814ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 2186ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 2462ms
     ✓ completed full review clears an uncertain-provenance pending handover 1883ms
   ✓ disabled candidate challenge round 1 findings (group 6) (5)
     ✓ challenge addition requires folded Fix now answer on its own question block 3424ms
     ✓ persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting 926ms
     ✓ candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared 888ms
     ✓ pending full review persistence omits local cwd path from tracked reports 896ms
     ✓ production verification and task ticking refuse partial or empty review coverage blocks 3842ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 710ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1626ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1078ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 967ms
     ✓ round-2 scope keeps a file a merge commit resolved 1016ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 724ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 1961ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 3739ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 2567ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 1945ms

 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  20:19:02
   Duration  88.12s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798366629284-87237-40f008b4573c-mCFP4r/reports/vitest-54777.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/review.integration.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/review.integration.test.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
