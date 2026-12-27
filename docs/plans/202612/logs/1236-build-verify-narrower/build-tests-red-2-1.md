Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "only applicable completed full report clears pending expansion" | taken-over | taken over from TASK 3 and passing after its rewrite: changed hands, not proven failing |
| 7 | `.bkit/core/engine/render/hosts.test.ts` "production full contract remains in every rendered verifier" | taken-over | taken over from TASK 4 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 392ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate evidence selection > first reviews and ordinary production repeats stay full
[bkit-context] full review required: first review or missing source report coverage; task 2 implementation applicability is uncertain; unchanged obligation evidence requires full review
[bkit-context] full review required: production full scope requested; first review or missing source report coverage; task 2 implementation applicability is uncertain; unchanged obligation evidence requires full review

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate evidence selection > changed earlier obligation forces full even when later reverted
[bkit-context] full review required: intermediate earlier obligation changed for task 1

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate evidence selection > validated challenge additions receive fresh coverage
[bkit-context] full review required: intermediate non-task plan obligations or grouping changed; task 3 addition lacks challenge decision or planned-check evidence; comparison artifact does not cover the complete current range; unexplained changed paths require full impact review

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate evidence selection > tick without matching active-run evidence cannot preserve eligibility
[bkit-context] full review required: source report lacks matching active-run completion evidence; task 1 tick lacks matching active-run evidence; unexplained changed paths require full impact review

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate evidence selection > missing stale nonancestor merged or partial evidence selects full
[bkit-context] full review required: incomplete, stale or wrong-revision baseline coverage
[bkit-context] full review required: incomplete, stale or wrong-revision baseline coverage
[bkit-context] full review required: incomplete, stale or wrong-revision baseline coverage
[bkit-context] full review required: incomplete, stale or wrong-revision baseline coverage
[bkit-context] full review required: incomplete, stale or wrong-revision baseline coverage
[bkit-context] full review required: merged or unavailable comparison history; invalid intermediate plan revision; comparison artifact does not cover the complete current range; unexplained changed paths require full impact review
[bkit-context] full review required: first review or missing source report coverage; task 2 implementation applicability is uncertain; unchanged obligation evidence requires full review

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate coverage > incomplete CONCERNS baseline is not reusable
[bkit-context] full review required: incomplete, stale or wrong-revision baseline coverage; task 2 implementation applicability is uncertain; unchanged obligation evidence requires full review

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate coverage > unresolved gaps survive multiple fix rounds
[bkit-context] full review required: comparison artifact does not cover the complete current range

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate mandatory expansion recovery > full obligation is durable before expansion begins
[bkit-context] pending full review: run 1 attempt 2 review-fixture-2: earlier obligation changed

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate mandatory expansion recovery > interrupted expansion resumes full within existing allowance
[bkit-context] pending full review: run 1 attempt 2 review-fixture-2: uncertain wider impact

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate mandatory expansion recovery > only applicable completed full report clears pending expansion
[bkit-context] pending full review: run 1 attempt 2 review-fixture-2: coverage uncertainty

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate mandatory expansion recovery > uncertain handover restarts full without extra allowance
[bkit-context] pending full review: run 1 attempt 2 review-fixture-2: uncertain source provenance

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate compatibility > missing routing proof cannot enable holistic narrowing
[bkit-context] full review required: mechanical-gate-first routing proof prerequisite missing

stderr | .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate compatibility > headers gaps loosened handling and decision pauses remain compatible
[bkit-context] pending full review: run 1 attempt 2 review-fixture-2: unresolved gaps and loosened tests

 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (29 tests) 59349ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 2738ms
     ✓ local fix retains unchanged evidence at its original revision 1656ms
     ✓ changed earlier obligation forces full even when later reverted 1641ms
     ✓ validated challenge additions receive fresh coverage 1572ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1349ms
     ✓ missing stale nonancestor merged or partial evidence selects full 2629ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1198ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 1824ms
     ✓ incomplete CONCERNS baseline is not reusable 1280ms
     ✓ unresolved gaps survive multiple fix rounds 1457ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 3592ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1043ms
     ✓ interrupted expansion resumes full within existing allowance 2164ms
     ✓ only applicable completed full report clears pending expansion 6756ms
     ✓ uncertain handover restarts full without extra allowance 2291ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1205ms
     ✓ unchanged callers and documentation remain reachable for expansion 1223ms
     ✓ missing routing proof cannot enable holistic narrowing 1924ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 3420ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 742ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 2120ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1363ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1187ms
     ✓ round-2 scope keeps a file a merge commit resolved 1175ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 776ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 2012ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 4168ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 2771ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2070ms

 Test Files  1 passed (1)
      Tests  29 passed (29)
   Start at  12:30:08
   Duration  60.60s (tests 99%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-0ot5wB/junit.xml
```

## Lint output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/render/hosts.test.ts

Found 0 warnings and 0 errors.
Finished in 259ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/render/hosts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/render/hosts.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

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

 ✓ .bkit/core/engine/render/hosts.test.ts (151 tests) 190ms

 Test Files  1 passed (1)
      Tests  151 passed (151)
   Start at  12:31:11
   Duration  891ms (tests 40%, import 28%, transform 21%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-J3H2oV/junit.xml
```
