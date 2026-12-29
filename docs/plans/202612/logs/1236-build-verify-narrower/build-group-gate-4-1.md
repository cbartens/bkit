
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/review.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (34 tests) 89896ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 2590ms
     ✓ local fix retains unchanged evidence at its original revision 1614ms
     ✓ changed earlier obligation forces full even when later reverted 2335ms
     ✓ validated challenge additions receive fresh coverage 1609ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1572ms
     ✓ missing stale nonancestor merged or partial evidence selects full 3662ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1939ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 3075ms
     ✓ incomplete CONCERNS baseline is not reusable 1961ms
     ✓ unresolved gaps survive multiple fix rounds 2470ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 5064ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1655ms
     ✓ interrupted expansion resumes full within existing allowance 3896ms
     ✓ only applicable completed full report clears pending expansion 7583ms
     ✓ uncertain handover restarts full without extra allowance 2506ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1330ms
     ✓ unchanged callers and documentation remain reachable for expansion 1362ms
     ✓ missing routing proof cannot enable holistic narrowing 2054ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 3824ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 2373ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 5117ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 2927ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 4179ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 3633ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 721ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1851ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1422ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1267ms
     ✓ round-2 scope keeps a file a merge commit resolved 1285ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 838ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 2070ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 4347ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 3234ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2530ms

 Test Files  1 passed (1)
   Affected  1 of 280 test files (related to .bkit/core/engine/commands/workflow/review.integration.test.ts)
      Tests  34 passed (34)
   Start at  16:53:43
   Duration  90.60s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798354380717-19192-8a35957a63be-Nb3cXA/reports/vitest-99134.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/commands/workflow/review.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (34 tests) 75411ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 2368ms
     ✓ local fix retains unchanged evidence at its original revision 1369ms
     ✓ changed earlier obligation forces full even when later reverted 1586ms
     ✓ validated challenge additions receive fresh coverage 1480ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1352ms
     ✓ missing stale nonancestor merged or partial evidence selects full 2914ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1580ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 2143ms
     ✓ incomplete CONCERNS baseline is not reusable 1536ms
     ✓ unresolved gaps survive multiple fix rounds 1719ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 3760ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1200ms
     ✓ interrupted expansion resumes full within existing allowance 2391ms
     ✓ only applicable completed full report clears pending expansion 6590ms
     ✓ uncertain handover restarts full without extra allowance 2049ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1167ms
     ✓ unchanged callers and documentation remain reachable for expansion 1110ms
     ✓ missing routing proof cannot enable holistic narrowing 1479ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 3060ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 1998ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 4458ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 2664ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 3540ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 3590ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 741ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1829ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1281ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1240ms
     ✓ round-2 scope keeps a file a merge commit resolved 1243ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 748ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 1948ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 4036ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 2786ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2452ms

 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  16:55:15
   Duration  76.70s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798354380717-19192-8a35957a63be-Nb3cXA/reports/vitest-76109.xml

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
