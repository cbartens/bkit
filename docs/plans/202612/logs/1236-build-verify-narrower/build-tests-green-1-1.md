Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "first reviews and ordinary production repeats stay full" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "local fix retains unchanged evidence at its original revision" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "changed earlier obligation forces full even when later reverted" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "validated challenge additions receive fresh coverage" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "tick without matching active-run evidence cannot preserve eligibility" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "missing stale nonancestor merged or partial evidence selects full" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "complete revision-bound coverage union is observational only" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "missing duplicate conflicting or wrong-revision coverage is refused" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "incomplete CONCERNS baseline is not reusable" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "unresolved gaps survive multiple fix rounds" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate report cannot tick tasks or complete production holistic verify" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "full obligation is durable before expansion begins" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "interrupted expansion resumes full within existing allowance" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "only applicable completed full report clears pending expansion" | red | not passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "uncertain handover restarts full without extra allowance" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "selected logs preserve decisions and original evidence access" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "unchanged callers and documentation remain reachable for expansion" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "missing routing proof cannot enable holistic narrowing" | red | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "disabled candidate lifecycle survives all five host renders" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "headers gaps loosened handling and decision pauses remain compatible" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "production full contract remains in every rendered verifier" | red | not passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "candidate instructions retain exact source-revision evidence" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "generated candidate instructions retain mandatory full recovery" | red | passed |

## Gaps

- Task 3 `not-green` — "only applicable completed full report clears pending expansion" failure: expected 'build-plan-verify' not to be 'build-plan-verify' // Object.is equality — Fixable: true — log: TASK 3: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `only applicable completed full report clears pending expansion` — not-green — Fixable: true
- Task 4 `not-green` — "production full contract remains in every rendered verifier" failure: expected '---\nname: bkit-build-plan-verify\nde…' to contain 'model: claude-opus-5-5' — Fixable: true — log: TASK 4: `.bkit/core/engine/render/hosts.test.ts` `production full contract remains in every rendered verifier` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```
     ✓ uncertain handover restarts full without extra allowance 2342ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1195ms
     ✓ unchanged callers and documentation remain reachable for expansion 1195ms
     ✓ missing routing proof cannot enable holistic narrowing 1865ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 4364ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 877ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 2362ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1730ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1665ms
     ✓ round-2 scope keeps a file a merge commit resolved 1462ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 1009ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 2499ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 5504ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 3142ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2364ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate mandatory expansion recovery > only applicable completed full report clears pending expansion
AssertionError: expected 'build-plan-verify' not to be 'build-plan-verify' // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:693:36
    691|     const resumed = bkit("status", "resume", `--file=${STATUS}`, "--wo…
    692|     expect(resumed.status, resumed.stderr).toBe(0);
    693|     expect(resumed.json?.step).not.toBe("build-plan-verify");
       |                                    ^
    694|     expect(
    695|       readStatusRows()

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 28 passed (29)
   Start at  11:39:57
   Duration  68.24s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-CRrrAW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/render/hosts.test.ts`

````
+ [**If** the scope is `Holistic` → the count of groups verified, and the plan's group count. **Else** → `None`. Initially set to `PENDING`.]
+
+ ## Integration Gaps
+
+ [**If** the scope is `Holistic` → the count of integration gaps, and a description of each. **Else** → `None`. Initially set to `PENDING`.]
+
+ ## Previously Attempted
+
+ [References to earlier verification attempts. **If** this is the first attempt → `None`. Initially set to `PENDING`.]
+
+ ## Notes
+
+ [A brief summary. Initially set to `PENDING`.]
+
+ ## Identified Gaps Log
+
+ [An optional gap-count line (not counted), then one line per gap ending `— Fixable: true` or `— Fixable: false`. **If** none → `None`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+ ```
+
+ > ⛔ **STOP** once every task in scope is judged and `Verdict` is set. Do not apply fixes.
+

 ❯ .bkit/core/engine/render/hosts.test.ts:92:20
     90|   it("production full contract remains in every rendered verifier", ()…
     91|     const { source, rendered } = disabledCandidateVerifiers();
     92|     expect(source).toContain("model: claude-opus-5-5");
       |                    ^
     93|     expect(source).toContain("effort: high");
     94|     expect(source).toContain("maxTurns: 100");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 150 passed (151)
   Start at  11:42:56
   Duration  744ms (tests 42%, import 30%, transform 16%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-1AXsrN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
