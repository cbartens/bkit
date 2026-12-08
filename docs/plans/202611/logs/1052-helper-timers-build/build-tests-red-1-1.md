Enforced: true
Red: 16
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 2

Plan: `docs/plans/202611/1052-gate-evidence-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "captures the original local gate generation at completion" | red | failure: expected undefined to match object { version: 1, …(3) } |
| 1 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "isolates two overlapping executed gates sharing requested output paths" | red | failure: expected { type: 'test-run', …(12) } to match object { verdict: 'FAIL', failures: 1, …(1) } (10 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps a queue-only contender from changing another gate's evidence" | red | failure: expected { type: 'test-run', …(11) } to match object { verdict: 'FAIL', failures: 1, …(1) } (10 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "preserves the formal result when local evidence capture is unavailable" | red | failure: expected '[bkit-tests] running pnpm bkit:gate:s…' to match /\[bkit-tests\].*(?:evidence\|capture)/i |
| 1 | `.bkit/core/engine/ledgers/status.test.ts` "validates optional local evidence references without rejecting older rows" | red | failure: null: expected null not to be null |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "does not attribute a later report generation to the original suite" | red | failure: expected undefined to match object { version: 1, …(3) } |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "compares distinct classes in one file with one runner invocation" | red | failure: expected undefined to match object { version: 1, …(3) } |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "requires one proven observation for each original occurrence" | red | failure: expected { verdict: 'unknown', …(7) } to match object { verdict: 'PASS', …(2) } (5 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps formal counts when original evidence is incomplete or legacy" | red | failure: expected { verdict: 'PASS', …(7) } to match object { verdict: 'unknown', …(5) } (2 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "preserves pinned plain base numbers and nested-report case order" | red | failure: expected { verdict: 'some', reason: null, …(8) } to deeply equal { verdict: 'some', reason: null, …(8) } |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "returns unknown for two formal failures sharing one journal and normalized log" | red | failure: expected undefined to match object { version: 1, …(3) } |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps gate generations separate across resume and reused log retries" | red | failure: expected undefined to match object { version: 1, …(3) } |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "recognizes passing reports and custom logs by captured provenance" | red | failure: expected undefined to match object { version: 1, …(3) } |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "recognizes an unchanged prior diagnostic output on the next invocation" | red | failure: expected undefined to match object { version: 1, …(3) } |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "rejects source edits and unsafe generated output claims" | red | failure: expected undefined to match object { version: 1, …(3) } |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "invalidates passing observations when source or capture changes during comparison" | red | failure: expected undefined to match object { version: 1, …(3) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 220ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (47 tests | 14 failed) 33537ms
   ❯ local gate evidence capture (3)
     × captures the original local gate generation at completion 328ms
     × isolates two overlapping executed gates sharing requested output paths 1591ms
     × keeps a queue-only contender from changing another gate's evidence 1311ms
   ❯ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 1477ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2564ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1265ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 670ms
     ✓ uses tested on a local formal row with no source discriminator 1768ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 2533ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 1782ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2280ms
     ✓ diagnostic comparison runs each unchanged failed file once 922ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 706ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 411ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 580ms
     ✓ cannot verify a comparison when the runner edits the tracked source 502ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 920ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 517ms
     × diagnostic comparison preserves a verified lock wait without a test verdict 267ms
     × does not attribute a later report generation to the original suite 260ms
     × compares distinct classes in one file with one runner invocation 272ms
     × keeps formal counts when original evidence is incomplete or legacy 732ms
     × returns unknown for two formal failures sharing one journal and normalized log 283ms
     × keeps gate generations separate across resume and reused log retries 298ms
     × recognizes passing reports and custom logs by captured provenance 298ms
     × recognizes an unchanged prior diagnostic output on the next invocation 258ms
     × rejects source edits and unsafe generated output claims 289ms
     × invalidates passing observations when source or capture changes during comparison 278ms
   ❯ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 427ms
     ✓ a failing file absent at the base commit is the branch's 229ms
     ✓ no JUnit report reads unknown 106ms
     ✓ an undeclared bkit:test:file reads unknown 225ms
     ✓ a failed base install reads unknown and removes the worktree 261ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 374ms
     ✓ copies the worktreeCopy entries into the base checkout 375ms
     ✓ no origin/dev ref reads unknown 116ms
     ✓ a base file run that writes no report reads unknown 349ms
     ✓ a missing required flag is a usage error 95ms
     ✓ a passing CI run at the exact base sha settles none without a local run 199ms
     ✓ a CI run that cannot settle the base falls back to the local run 2006ms
     ✓ a pull_request-event CI run at the base sha does not settle none 361ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 496ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 447ms
     ✓ the base test run does not inherit the hooks-off git config 472ms
     ✓ adopt follows the run's runtimeWorktrees 888ms
     ✓ worktreeInstall off reads unknown 178ms
     × preserves pinned plain base numbers and nested-report case order 572ms

⎯⎯⎯⎯⎯⎯ Failed Tests 14 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > local gate evidence capture > captures the original local gate generation at completion
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:648:19

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > local gate evidence capture > isolates two overlapping executed gates sharing requested output paths
AssertionError: expected { type: 'test-run', …(12) } to match object { verdict: 'FAIL', failures: 1, …(1) }
(10 matching properties omitted from actual)

- Expected
+ Received

  {
    "failedTests": [
-     "tests/a.test.ts > alpha",
+     "tests/b.test.ts > beta1",
+     "tests/b.test.ts > beta2",
    ],
-   "failures": 1,
+   "failures": 2,
    "verdict": "FAIL",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:797:20
    795|       const row1 = res1.json!.row as Record<string, unknown>;
    796|       const row2 = res2.json!.row as Record<string, unknown>;
    797|       expect(row1).toMatchObject({
       |                    ^
    798|         verdict: "FAIL",
    799|         failures: 1,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > local gate evidence capture > keeps a queue-only contender from changing another gate's evidence
AssertionError: expected { type: 'test-run', …(11) } to match object { verdict: 'FAIL', failures: 1, …(1) }
(10 matching properties omitted from actual)

- Expected
+ Received

  {
-   "failedTests": [
-     "tests/a.test.ts > held",
-   ],
-   "failures": 1,
+   "failures": null,
    "verdict": "FAIL",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:905:25
    903|       expect(holderRes.code, holderRes.err).toBe(1);
    904|       const holderRow = holderRes.json!.row as Record<string, unknown>;
    905|       expect(holderRow).toMatchObject({
       |                         ^
    906|         verdict: "FAIL",
    907|         failures: 1,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > diagnostic comparison preserves a verified lock wait without a test verdict
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:1374:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > does not attribute a later report generation to the original suite
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:1467:19

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > compares distinct classes in one file with one runner invocation
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:1546:20

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > keeps formal counts when original evidence is incomplete or legacy
AssertionError: expected { verdict: 'PASS', …(7) } to match object { verdict: 'unknown', …(5) }
(2 matching properties omitted from actual)

- Expected
+ Received

  {
    "cause": "unknown",
-   "evidenceStatus": "unverified",
-   "files": [],
+   "evidenceStatus": "complete",
+   "files": [
+     {
+       "cases": [
+         {
+           "classname": "tests/a.test.ts",
+           "detail": "",
+           "file": "tests/a.test.ts",
+           "message": "",
+           "name": "one",
+           "state": "passed",
+         },
+       ],
+       "command": [
+         "pnpm",
+         "bkit:test:file",
+         "tests/a.test.ts",
+       ],
+       "exitCode": 0,
+       "file": "tests/a.test.ts",
+       "log": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-base-4ooleG/logs/gate.log.diagnostic-Djqbgv/0.log",
+       "verdict": "PASS",
+     },
+     {
+       "cases": [
+         {
+           "classname": "tests/b.test.ts",
+           "detail": "",
+           "file": "tests/b.test.ts",
+           "message": "",
+           "name": "two",
+           "state": "passed",
+         },
+       ],
+       "command": [
+         "pnpm",
+         "bkit:test:file",
+         "tests/b.test.ts",
+       ],
+       "exitCode": 0,
+       "file": "tests/b.test.ts",
+       "log": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-base-4ooleG/logs/gate.log.diagnostic-Djqbgv/1.log",
+       "verdict": "PASS",
+     },
+   ],
    "formalFailures": 2,
    "sourceCommit": "da0e8669973f79b9ad5940b6af5596bcacf4903e",
-   "verdict": "unknown",
+   "verdict": "PASS",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:1664:39
    1662|     const legacyRes = await diagnose(legacy);
    1663|     expect(legacyRes.code).toBe(0);
    1664|     expect(legacyRes.json.diagnostic).toMatchObject({
       |                                       ^
    1665|       verdict: "unknown",
    1666|       cause: "unknown",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > returns unknown for two formal failures sharing one journal and normalized log
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:1769:19

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > keeps gate generations separate across resume and reused log retries
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:1834:19

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > recognizes passing reports and custom logs by captured provenance
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:1937:18

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > recognizes an unchanged prior diagnostic output on the next invocation
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:1999:18

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > rejects source edits and unsafe generated output claims
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:2121:18

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > unchanged failed-file diagnosis > invalidates passing observations when source or capture changes during comparison
AssertionError: expected undefined to match object { version: 1, …(3) }

- Expected:
{
  "id": StringMatching /^[A-Za-z0-9._-]+$/,
  "manifest": Any<String>,
  "sha256": StringMatching /^[0-9a-f]{64}$/,
  "version": 1,
}

+ Received:
undefined

 ❯ validateBoundCapture .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:472:15
    470|   expect(testRunProblem(row)).toBeNull();
    471|   const ref = row.localEvidence as LocalEvidenceRef | undefined;
    472|   expect(ref).toMatchObject({
       |               ^
    473|     version: 1,
    474|     id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
 ❯ runFailedGate .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:555:19
 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:2269:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.integration.test.ts > bkit tests base > preserves pinned plain base numbers and nested-report case order
AssertionError: expected { verdict: 'some', reason: null, …(8) } to deeply equal { verdict: 'some', reason: null, …(8) }

- Expected
+ Received

@@ -3,18 +3,18 @@
    "base": "a5424886b649e80382d63ca6aee2477313594eb8",
    "baseRed": 1,
    "branch": 1,
    "cases": [
      {
-       "atBase": "red",
-       "file": "tests/root.test.ts",
-       "name": "root failure",
-     },
-     {
        "atBase": "pass",
        "file": "tests/nested.test.ts",
        "name": "nested failure",
+     },
+     {
+       "atBase": "red",
+       "file": "tests/root.test.ts",
+       "name": "root failure",
      },
    ],
    "failing": 2,
    "reason": null,
    "source": "local",

 ❯ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:2754:20
    2752|     const r = await testsBase(f);
    2753|     expect(r.code).toBe(0);
    2754|     expect(r.json).toEqual({
       |                    ^
    2755|       verdict: "some",
    2756|       reason: null,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/14]⎯


 Test Files  1 failed (1)
      Tests  14 failed | 33 passed (47)
   Start at  14:43:17
   Duration  34.01s (tests 99%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-YPW1cu/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 267ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (268 tests | 1 failed) 85028ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1130ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 37ms
     ✓ helper budget charges held places running work and unknown observations 24ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 25ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 29ms
   ✓ helper progress charges an unknown holder matching its verified waiter 60ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 136ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 191ms
     ✓ expires a persisted helper when the Darwin boot session changes 185ms
     ✓ expires conservatively for unreadable Darwin identity null 219ms
     ✓ expires conservatively for unreadable Darwin identity "" 223ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 219ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 32ms
     ✓ records the selected run's failed job count 26ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 36ms
     ✓ runs local gates only after current-generation remediation or soak 866ms
     ✓ rejects CI rounds without active matching debug selection 29ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 28ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 48ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 57ms
     ✓ no package.json, no scripts, or unparseable -> null 95ms
     ✓ debug's live-first chain stops at the deepest declared tier 43ms
     ✓ with no e2e gate, debug runs the integration gate build runs 45ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 668ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 575ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 22ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 347ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 456ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 806ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 401ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 1016ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 138ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 59ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 80ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 290ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 458ms
     ✓ --gate and --log are required 19ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 434ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 557ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 553ms
     ✓ PASS is 0 failures with or without reports 391ms
     ✓ clears a previous attempt's reports before the gate runs 292ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 505ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 310ms
     ✓ a log under the outbox is named main-checkout relative in the record 328ms
     ✓ a log small enough is copied whole: not clamped, raw null 270ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 490ms
     ✓ --artifact needs --fid and --step 32ms
   ❯ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 607ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 346ms
     ✓ numbers runs within the workflow's active run and per step 788ms
     ✓ tests run --file records the tested snapshot on its test-run row 370ms
     ✓ a FAIL test-run row records each failing case as file and name 727ms
     ✓ a PASS test-run row records no failed tests 753ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 643ms
     ✓ without --file no row is written and the output carries row null 330ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 27ms
     × preserves the formal result when local evidence capture is unavailable 415ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 560ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 537ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 228ms
     ✓ the nothing-to-run row records the tested snapshot 251ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 247ms
     ✓ an empty selection whose raw log cannot be written records no PASS 242ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1133ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1261ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1500ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 975ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1048ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 224ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 950ms
     ✓ changed-since refuses a sha that names no commit 187ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 695ms
     ✓ a deleted file that no file mentions passes and the log says so 367ms
     ✓ a failed importer search runs the whole check 821ms
     ✓ --changed-since=feature-base starts at the feature's start commit 715ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 170ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 708ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 715ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 906ms
     ✓ a failing required push gate leaves the failed marker 716ms
     ✓ uncommitted code blocks the receipt until it is committed 1199ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 746ms
     ✓ only the required push gate records a receipt 785ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1149ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 36ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 34ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 34ms
     ✓ keeps each case's classname and file attribute 35ms
     ✓ no testcase elements -> empty 30ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 40ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 29ms
     ✓ state: no report (misspelled path) 27ms
     ✓ state: load error named after the file 33ms
     ✓ state: zero tests 41ms
     ✓ state: the named test passed (code written first) 33ms
     ✓ state: the named test skipped (filter matched nothing) 29ms
     ✓ state: other tests only 30ms
     ✓ a name only matches whole trailing segments 29ms
     ✓ green needs every case of the named test to pass 34ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 35ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 40ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 40ms
     ✓ narrows to one group's tasks 68ms
     ✓ reads no task from old-format task lines 46ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 39ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 41ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 37ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 40ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 64ms
     ✓ lockBaselines follows a takeover chain to the newest lines 47ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 38ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 37ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 43ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 45ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 38ms
     ✓ refuses a task that depends on itself 40ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 35ms
     ✓ reads a CRLF plan's Reuse Inventory 33ms
     ✓ flags adjacent unticked groups that fit in one group 31ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 39ms
     ✓ ignores packing when an adjacent group has completed tasks 33ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 40ms
     ✓ the change-shape example in trackers.md parses 49ms
     ✓ change issue form example passes plan-check 111ms
     ✓ trackers.md change example shows every task field 70ms
     ✓ the shipped change form shows every plan cap with its settings default 43ms
     ✓ this repo's change form shows every plan cap with its settings default 45ms
     ✓ trackers.md shows each plan cap it names with its settings default 53ms
     ✓ README.md shows each plan cap it names with its settings default 49ms
     ✓ this repo's change form shows the caps this repo's package.json sets 37ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 184ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 125ms
     ✓ states the caps the template and workflows doc name 69ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 74ms
     ✓ plan-check refuses a task without DONE WHEN 89ms
     ✓ plan-check refuses DEPENDS ON a later group 154ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 210ms
     ✓ plan-check matches a Markdown heading symbol 177ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 84ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 93ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 88ms
     ✓ plan-check skips existence on ticked tasks 98ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 152ms
     ✓ plan-check refuses an unmapped matrix row 83ms
     ✓ plan-check refuses a delete with no supersession row 118ms
     ✓ plan-check refuses a matrix row mapped to two tasks 93ms
     ✓ plan-check refuses rows left in the old column order under the template header 79ms
     ✓ plan-check refuses rows with an extra cell under the template header 78ms
     ✓ plan-check refuses a task no matrix row maps to 96ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 107ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 73ms
     ✓ plan-check refuses a matrix header with an extra leading # column 73ms
     ✓ plan-check refuses a matrix header with Task not last 69ms
     ✓ plan-check refuses synonym matrix column names 69ms
     ✓ plan-check refuses a matrix header with no closing pipe 69ms
     ✓ plan-check accepts the template matrix header in any letter case 82ms
     ✓ plan-check refuses a Task cell naming an undefined task 113ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 113ms
     ✓ plan-check refuses a group with 6 tasks 71ms
     ✓ plan-check refuses a group with 26 planned tests 90ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 89ms
     ✓ plan-check report lists groups, not a verdict 80ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 74ms
     ✓ plan-check follows bkit.workflows.tasks 179ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 114ms
     ✓ a missing plan file is a usage error 32ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 233ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 90ms
       ✓ refuses a missing or unfilled Ledger rows line 191ms
       ✓ passes when the plan parses and every key has a decision or deferral row 147ms
       ✓ leaves the Ledger rows line unchecked without the flag 108ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 33ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 31ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 34ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 33ms
     ✓ starts at the call when the name sits on its own line under an open paren 33ms
     ✓ is stack-agnostic: pytest 48ms
     ✓ is stack-agnostic: go 50ms
     ✓ is stack-agnostic: rspec 61ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 33ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 36ms
     ✓ falls back to a suite line when nothing else carries the name 34ms
     ✓ is null when the name is not in the file, or there is no file 36ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 35ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 39ms
       ✓ tells two templates apart by their literal text 36ms
       ✓ finds one block for every row of the table 48ms
       ✓ reads an object-row `$name` placeholder 39ms
       ✓ matches no name with a template that holds no literal text 41ms
       ✓ prefers a test that carries the name literally over a template that matches it 38ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 39ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 55ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 41ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 48ms
       ✓ counts neighbouring placeholders as one hole 31ms
       ✓ matches a template's literal pieces only in order 36ms
       ✓ is null when neither a line nor a template matches the name 41ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 167ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 150ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 125ms
         ✓ starts a backtick table at its opening line, and locks its rows 124ms
         ✓ is null when a shallower line comes before the line that opens the table 40ms
         ✓ finds no each-title in console.log 35ms
         ✓ finds no each-title in util.format 32ms
         ✓ finds no each-title in a trailing comment 31ms
         ✓ finds no each-title in a SQL `$1` string 29ms
         ✓ finds no each-title in it("costs $5") 35ms
         ✓ matches a broad each-title only when its table holds the hole's text 32ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 96ms
         ✓ is null for a table held in a variable 32ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 46ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 39ms
         ✓ takes `%#` and `%$` as digits, without the table check 33ms
         ✓ reads Jest's `%p` placeholder 30ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 107ms
   ✓ blockedTests (3)
     ✓ reads the file, name, reason and task from a TASK or Gap BLOCKED test line 33ms
     ✓ reads a name holding escaped backticks whole, with real backticks 30ms
     ✓ ignores a BLOCKED line that names no test 36ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 874ms
     ✓ a planned test that passes is a vacuous gap, exit 1 469ms
     ✓ a planned test absent from a loaded report is a missing gap 711ms
     ✓ a file that fails to load is a red of kind red-not-loaded 962ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 642ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 278ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 905ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 624ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 503ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 182ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1624ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 605ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 713ms
       ✓ a later unproven result never replaces a proven red of the same lines 120ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1412ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 992ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 639ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1270ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 925ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 1067ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 823ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 594ms
       ✓ a resumed tests red skips a taken-over entry 878ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 840ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 987ms
     ✓ green: a passed-accepted test is already landed, not a gap 600ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 725ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 822ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 682ms
       ✓ green leaves a changed test the plan no longer names out of changed 1654ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 782ms
       ✓ green lists a changed test when test-first is not enforced 223ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 1334ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 634ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 154ms
     ✓ green refuses a plan with no task markers 141ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 655ms
     ✓ green: --group audits only that group's tasks 573ms
     ✓ green: --group naming a group with no tasks is refused 140ms
     ✓ green: a code fence never closed is the reason, not missing task markers 132ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 1153ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1455ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 996ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1567ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1311ms
     ✓ green: lists each gap kind, with the runner output 1206ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1794ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 389ms
       ✓ green clears an exception-only task from a human commit 312ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests run --file > preserves the formal result when local evidence capture is unavailable
AssertionError: expected '[bkit-tests] running pnpm bkit:gate:s…' to match /\[bkit-tests\].*(?:evidence|capture)/i

- Expected:
/\[bkit-tests\].*(?:evidence|capture)/i

+ Received:
"[bkit-tests] running pnpm bkit:gate:static-unit-integration — full output in logs/test.md
[bkit-tests] verdict FAIL (exit 1)
"

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:1333:25
    1331|     expect(blocked.json.row).not.toHaveProperty("localEvidence");
    1332|     expect(testRunProblem(blocked.json.row)).toBeNull();
    1333|     expect(blocked.err).toMatch(/\[bkit-tests\].*(?:evidence|capture)/…
       |                         ^
    1334|     expect(blocked.err).not.toContain("secret-assertion-body");
    1335|     expect(blocked.err).not.toContain("raw-report-body");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 267 passed (268)
   Start at  14:43:52
   Duration  85.77s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-60qfKA/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/status.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/status.test.ts

Found 0 warnings and 0 errors.
Finished in 410ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/status.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/ledgers/status.test.ts (22 tests | 1 failed) 165ms
   ✓ CI evidence selection contract (3)
     ✓ validates atomic CI and local selections with stable evidence identities 4ms
     ✓ validates failedJobCount as a positive whole number outside the identity 1ms
     ✓ validates failedJobs as an array of job names outside the identity 1ms
   ❯ testRunProblem (3)
     ✓ testRunProblem rejects a tested value that is not a full commit sha 1ms
     ✓ testRunProblem rejects a failedTests that is not an array of strings 0ms
     × validates optional local evidence references without rejecting older rows 7ms
   ✓ fold — event log → run array (8)
     ✓ folds a single run, step-done appends to the open run 2ms
     ✓ carries the workflow-started progress link onto its run 0ms
     ✓ preserves multiple phase runs in one log (design → plan → build) 1ms
     ✓ attaches step-done to the latest run of its workflow across two runs of the same phase 1ms
     ✓ de-dupes identical lines (union duplication) — keeps one 0ms
     ✓ orders interleaved (union-shuffled) lines by `at` 0ms
     ✓ fold reads an old subPlan row as its group 1ms
     ✓ merges workflow-meta onto the run (debugAttempt) 0ms
   ✓ appendLine (1)
     ✓ serializes one event as a newline-terminated JSON line 0ms
   ✓ engine-action rows (4)
     ✓ key joins its parts with /, an absent part as -; hash is sha256 hex 1ms
     ✓ records a row and finds it only by the same key and hash 6ms
     ✓ skips malformed lines 1ms
     ✓ the fold ignores them 2ms
   ✓ ledger operation receipts (1)
     ✓ preserves tracker changed-hash actions while rejecting ledger operation collisions 5ms
   ✓ ledger operation effect (1)
     ✓ the row block is stored once per operation 116ms
   ✓ CI handoff events (1)
     ✓ preserves handoff events across status folding and rejects stale CI selection 9ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/status.test.ts > testRunProblem > validates optional local evidence references without rejecting older rows
AssertionError: null: expected null not to be null
 ❯ .bkit/core/engine/ledgers/status.test.ts:238:89
    236|       { ...validEvidence, sha256: 123 },
    237|     ]) {
    238|       expect(testRunProblem({ ...local, localEvidence: bad }), JSON.st…
       |                                                                                         ^
    239|     }
    240|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  14:45:21
   Duration  702ms (transform 37%, tests 35%, import 17%, setup 10%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-m9SAao/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.test.ts

Found 0 warnings and 0 errors.
Finished in 247ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts (10 tests | 1 failed) 1650ms
   ✓ baseVerdict (6)
     ✓ all when every failing case also fails at base 3ms
     ✓ some with the base-red and branch counts 0ms
     ✓ none when each case passes, is absent, or its file is absent at base 1ms
     ✓ unknown with a reason when no case is base-red and one is undetermined 1ms
     ✓ some with an undetermined case names it in the reason 1ms
     ✓ unknown when a red gate has no failing case 1ms
   ✓ caseFile (3)
     ✓ resolves from file, then a classname path, then one matching tracked basename 1ms
     ✓ a classname matching two tracked basenames leaves the case undetermined 0ms
     ✓ an untracked or outside-repo file attribute leaves the case undetermined 1ms
   ❯ diagnostic case matching (1)
     × requires one proven observation for each original occurrence 1638ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > diagnostic case matching > requires one proven observation for each original occurrence
AssertionError: expected { verdict: 'unknown', …(7) } to match object { verdict: 'PASS', …(2) }
(5 matching properties omitted from actual)

- Expected
+ Received

  {
-   "evidenceStatus": "complete",
+   "evidenceStatus": "unverified",
    "formalFailures": 2,
-   "verdict": "PASS",
+   "verdict": "unknown",
  }

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:290:26
    288|         "</testsuite>",
    289|     });
    290|     expect(distinctPass).toMatchObject({
       |                          ^
    291|       verdict: "PASS",
    292|       evidenceStatus: "complete",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  14:45:24
   Duration  2.43s (tests 74%, transform 11%, import 11%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-tAcZoY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
