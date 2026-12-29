Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1192-feature-fix-loops-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/render/models.test.ts` "parseRaisedSubagents resolves gaps-remediate and diagnose raised pins from prompts.md and steps up effort when normal and raised pins would otherwise match" | red | passed |
| 1 | `.bkit/core/engine/render/models.test.ts` "parseRaisedSubagents fails loudly when raised section or source agent pin is missing" | red | passed |
| 1 | `.bkit/core/engine/render/models.test.ts` "extendLookupsWithRaised writes no variant for ollama raised twins" | red | passed |
| 1 | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` "raised subagent pins table references existing models and effort rows" | red | passed |
| 2 | `.bkit/core/engine/render/hosts.test.ts` "rewrites both normal and raised agent tokens on a Subagent line across Cursor, OpenCode, and Antigravity" | red | passed |
| 2 | `.bkit/core/engine/render/hosts.test.ts` "rewrites every normal and raised agent token on exit-11 re-ask invoke lines across Cursor, OpenCode, and Antigravity" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "install renders raised twin agent files matching live prompts.md pins on all five hosts and omits variant on ollama" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "bkit check reports zero drift after install with raised twin agent files and preserves raised Model Overrides" | red | passed |
| 2 | `.bkit/core/engine/install/modules/index.integration.test.ts` "bkit upgrade synthesizes raised twins and uninstall rerenderOpencodeMirrors preserves them on provider switch" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters progress selects normal on round one and raises on stuck or worse in all four eligible loops" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters progress raises on repeats during closing or unknown after round one" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters progress carries a prior raise only into matching owner-granted rounds after the limit" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate" | red | passed |
| 3 | `.bkit/core/engine/ledgers/status.test.ts` "fold handles mixed historical and new step-done rows with trend, tier, model, and effort" | passed-accepted | passed |
| 3 | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` "counters progress CLI fails loudly when prompts.md omits a raised subagent entry" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish records trend, tier, model, and effort on raised and normal fix-step rows" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop" | red | not passed |

## Gaps

- Task 4 `not-green` — "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop" failure: expected +0 to be 6 // Object.is equality — Fixable: true — log: TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` — not-green — Fixable: true

## Already landed

- Task 3 `.bkit/core/engine/ledgers/status.test.ts` "fold handles mixed historical and new step-done rows with trend, tier, model, and effort" — passed at the group's red, and the tests step accepted it: toStep in ledgers/status.ts:476 already preserves the additive payload fields; all 40 file tests passed; no red is due

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 83ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 88ms
     ✓ counts handover show holds no absolute checkout path in a bound managed run 130ms
     ✓ counts shows only the owner command form for the host the run's host file names 76ms
     ✓ counts shows only the owner command form for the host the run's host file names 72ms
     ✓ check shows the same who-may-answer lines on resume 100ms
     ✓ check prints the same handover show on resume 153ms
     ✓ counts and check write no absolute checkout path to the decision file or the status log in a bound managed run 101ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 147ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions route > decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop
AssertionError: expected +0 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:5802:39
    5800|     const body = fs.readFileSync(paused.file, "utf8");
    5801|     const resumed = await run(["decisions", "check", `--file=${paused.…
    5802|     expect(resumed.code, resumed.err).toBe(EXIT_BAD_DECISION);
       |                                       ^
    5803|     expect(resumed.json.show).toEqual(initial.json.show);
    5804|     expect(resumed.json.show.join("\n")).toContain("Recommended: A) Tr…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 272 passed (273)
   Start at  09:20:24
   Duration  45.01s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-r1rdL6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
