Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `tests/shell/bkit-graphify-refresh.bats` "refresh --worktree reflects unstaged code edits instead of reverting to HEAD" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" | red | not passed |
| 1 | `tests/shell/bkit-graphify-refresh.bats` "worktree refresh preserves staged defaults and writes only graph documents" | red | passed |
| 1 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "worktree lower preserves staged defaults and refuses increases" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses failing bkit:generate instead of silently landing stale outputs" | red | passed |
| 2 | `.bkit/core/engine/audits/repo/package-json.test.ts` "bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish rejects malformed post-generation package for both HEAD workflow shapes" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish bounds generation and records timeout without committing" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "affected normal and takeover tests refresh exactly two graph outputs after existing locks" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses a third output from a successful graph refresh" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish skips an undeclared graph refresh script with Graphify available" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "test graph refresh skips missing Graphify and refuses failed refresh" | red | passed |
| 2 | `.bkit/core/engine/audits/repo/package-json.test.ts` "generate retains lock settings and skips missing Graphify with a notice" | passed-accepted | passed |
| 3 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files" | red | passed |
| 3 | `scripts/gate/bkit-gate-changed.test.mjs` "changed gate executes selected checks and propagates failures" | red | passed |
| 3 | `scripts/gate/bkit-gate-changed.test.mjs` "changed gate skips missing Graphify and avoids unrelated stages" | red | passed |

## Gaps

- Task 1 `not-green` — "lower --worktree updates ceilings from unstaged prompt edits without git add" failure: expected 'w0 w1 w2 w3 w4\n' to be 'w0 w1 w2 w3 w4' // Object.is equality — Fixable: true — log: TASK 1: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` — not-green — Fixable: true

## Already landed

- Task 2 `.bkit/core/engine/audits/repo/package-json.test.ts` "generate retains lock settings and skips missing Graphify with a notice" — passed at the group's red, and the tests step accepted it: package.json bkit:generate already preserves LOCAL_STACK_LOCK_WAIT_S and skips absent Graphify with its notice.; no red is due

## Runner output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails above the rules ceiling and names the rules file 93ms
     ✓ check passes at the rules ceiling and reports the rules total 98ms
     ✓ check fails and lower refuses when the rules file is missing, naming it 158ms
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 189ms
     ✓ lower counts a staged edit to the rules file 521ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 918ms
     ✓ lower settles a rebase between a record without a rules ceiling and one with it 821ms
   ✓ bkit-text-ceiling on the real repo (1)
     ✓ bkit's own workflow, prompt and rules text sits exactly at the committed ceilings 117ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling lower on the staged text > lower --worktree updates ceilings from unstaged prompt edits without git add
AssertionError: expected 'w0 w1 w2 w3 w4\n' to be 'w0 w1 w2 w3 w4' // Object.is equality

- Expected
+ Received

  w0 w1 w2 w3 w4
+

 ❯ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:521:44
    519|     expect(readRecord(fx).rules.ceiling).toBe(RULES_WORDS);
    520|     expect(git("write-tree").out).toBe(index);
    521|     expect(git("show", `:${P}/p1.md`).out).toBe(words(5).trim());
       |                                            ^
    522|   });
    523|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 66 passed (67)
   Start at  13:12:56
   Duration  54.40s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-report-7et08r/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
