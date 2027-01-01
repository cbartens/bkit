Enforced: true
Verdict: CONCERNS
Gaps: 11
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes design across go ask and stop with held values and start comment" | red | not passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes plan across go ask and stop with parent design audits and workstreams" | red | not passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes build across go ask and stop and exits 14 on open blockers" | red | not passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none" | red | not passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid" | red | not passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state" | red | not passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes debug across go ask and stop for branch selection and start modes" | red | not passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev" | red | not passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start emits uniform held-value keys in text and json across all five workflows" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start prepares the worktree and opens the run for every phase workflow" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start releases the lock before the run opens and keeps it with its token after" | red | not passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start resumes the open run and prints the step to continue at" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start commits dirty core ledgers before the worktree and pushes nothing" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every phase workflow starts with bare repo info and one workflows start and keeps no replaced command in Steps 1 and 2" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 1 shared clauses in instructions.md cover all five phase workflows without five copies" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every phase workflow enters the worktree after workflows start and none-tracker rendering strips wired Step 1 blocks" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "workflows start formats every Step 1 ask question and Action needed prompt in the shared shape" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` "every wired phase workflow renders a non-empty workflows start --post call with explicit session-dir" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start drives an ask-then-go start opens the run and resumes it in a real git repo" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held" | red | not passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` "extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders" | red | not passed |

## Gaps

- Task 1 `not-green` — "workflows start routes design across go ask and stop with held values and start comment" failure: expected 'go' to be 'stop' // Object.is equality — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes design across go ask and stop with held values and start comment` — not-green — Fixable: true
- Task 1 `not-green` — "workflows start routes plan across go ask and stop with parent design audits and workstreams" failure: expected 'go' to be 'stop' // Object.is equality — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes plan across go ask and stop with parent design audits and workstreams` — not-green — Fixable: true
- Task 1 `not-green` — "workflows start routes build across go ask and stop and exits 14 on open blockers" failure: expected 'go' to be 'stop' // Object.is equality — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes build across go ask and stop and exits 14 on open blockers` — not-green — Fixable: true
- Task 1 `not-green` — "workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none" failure: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', issueId: '', …(1) } (93 matching properties omitted from actual) — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none` — not-green — Fixable: true
- Task 1 `not-green` — "workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid" failure: expected { route: 'go', askKind: null, …(75) } to match object { Object (route, fid) } (94 matching properties omitted from actual) — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid` — not-green — Fixable: true
- Task 1 `not-green` — "workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state" failure: expected 'go' to be 'stop' // Object.is equality — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state` — not-green — Fixable: true
- Task 2 `not-green` — "workflows start routes debug across go ask and stop for branch selection and start modes" failure: expected 'go' to be 'stop' // Object.is equality — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes debug across go ask and stop for branch selection and start modes` — not-green — Fixable: true
- Task 2 `not-green` — "workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev" failure: expected 'go' to be 'stop' // Object.is equality — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev` — not-green — Fixable: true
- Task 3 `not-green` — "workflows start releases the lock before the run opens and keeps it with its token after" failure: expected { route: 'go', askKind: null, …(75) } to match object { fid: '101-export-csv-report', …(1) } (75 matching properties omitted from actual) — Fixable: true — log: TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start releases the lock before the run opens and keeps it with its token after` — not-green — Fixable: true
- Task 5 `not-green` — "workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held" failure: expected 'go' to be 'stop' // Object.is equality — Fixable: true — log: TASK 5: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held` — not-green — Fixable: true
- Task 5 `not-green` — "extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders" failure: build: expected 'go' to be 'stop' // Object.is equality — Fixable: true — log: TASK 5: `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` `extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```
    7525|     const held = await busy.session("ship", "/bkit-ship #101").start();
    7526|     expect(held.code, held.err).toBe(0);
    7527|     expect(held.json.route).toBe("stop");
       |                             ^
    7528|     expect(held.json.message).toBeTruthy();
    7529|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start prepares the worktree and opens the run > workflows start releases the lock before the run opens and keeps it with its token after
AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { fid: '101-export-csv-report', …(1) }
(75 matching properties omitted from actual)

- Expected
+ Received

  {
    "fid": "101-export-csv-report",
-   "worktreePath": "/tmp/bkit-workflows-uDtFPt/.worktrees/101-export-csv-report",
+   "worktreePath": null,
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7719:25
    7717|     expect(opened.code, opened.err).toBe(3);
    7718|     const wt = path.join(after.cwd, ".worktrees", CSV_FID);
    7719|     expect(opened.json).toMatchObject({ fid: CSV_FID, worktreePath: wt…
       |                         ^
    7720|     expect(typesIn(opened.json.file)).toContain("workflow-started");
    7721|     expect(after.locks()).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯


 Test Files  1 failed (1)
      Tests  9 failed | 242 passed (251)
   Start at  04:32:14
   Duration  87.42s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-AENv4M/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```
     ✓ context brief --next returns group 1 after the move 352ms
   ✓ plan ask settings real-CLI integration (8)
     ✓ plan max preserves legacy and ask-only frozen booleans 1175ms
     ✓ all-points max emits ask-only plan alongside numeric loop allowances 611ms
     ✓ numeric route and grant reject ask-only plan without allowance writes 931ms
     ✓ malformed plan ask advisory prints ask-only default and ignores retired limit 15ms
     ✓ valid plan ask with invalid retired limit emits no finding 14ms
     ✓ plan counters read new old-run and old-package ask values 1203ms
     ✓ new and resumed plan runs freeze ask independently of package edits and headless override 954ms
     ✓ owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits 3628ms
   ❯ bkit workflows start through the built CLI (2)
     ✓ workflows start drives an ask-then-go start opens the run and resumes it in a real git repo 1209ms
     × workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held 1041ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > bkit workflows start through the built CLI > workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held
AssertionError: expected 'go' to be 'stop' // Object.is equality

Expected: "stop"
Received: "go"

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:1760:29
    1758|     const held = built(busy.cwd, designing.argv());
    1759|     expect(held.code, held.err).toBe(0);
    1760|     expect(held.json.route).toBe("stop");
       |                             ^
    1761|     expect(held.json.message).toBeTruthy();
    1762|     expect(busy.locks()).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 24 passed (25)
   Start at  04:33:50
   Duration  21.06s (tests 98%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-qEXLUG/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`

```
     ✓ bkit-design.md 1ms
     ✓ bkit-plan.md 1ms
     ✓ bkit-ship.md 1ms
   ✓ no workflow guesses FID from a leftover lock or the newest bucket (6)
     ✓ bkit-auto.md 0ms
     ✓ bkit-build.md 1ms
     ✓ bkit-debug.md 1ms
     ✓ bkit-design.md 0ms
     ✓ bkit-plan.md 1ms
     ✓ bkit-ship.md 1ms
   ❯ Step 1 workflows start, run as each workflow writes it (1)
     × extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders 1433ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts > Step 1 workflows start, run as each workflow writes it > extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders
AssertionError: build: expected 'go' to be 'stop' // Object.is equality

Expected: "stop"
Received: "go"

 ❯ check .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts:279:38
    277|     const second = start(logged, phase, `/bkit-${phase} #68`);
    278|     expect(second.code, `${phase}: ${second.err}`).toBe(0);
    279|     expect(second.json.route, phase).toBe("stop");
       |                                      ^
    280|     expect(second.json.message, phase).toBeTruthy();
    281|     expect(fs.readFileSync(lock, "utf-8"), phase).toBe(held);
 ❯ .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts:315:38

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 47 passed | 5 skipped (53)
   Start at  04:34:12
   Duration  7.12s (tests 95%, import 3%, transform 2%)

JUNIT report written to /tmp/bkit-test-report-zZ9XoJ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
