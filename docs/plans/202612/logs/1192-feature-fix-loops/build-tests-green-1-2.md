Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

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
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop" | vacuous | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop" | taken-over | passed |

## Gaps

None.

## Already landed

- Task 3 `.bkit/core/engine/ledgers/status.test.ts` "fold handles mixed historical and new step-done rows with trend, tier, model, and effort" — passed at the group's red, and the tests step accepted it: toStep in ledgers/status.ts:476 already preserves the additive payload fields; all 40 file tests passed; no red is due

## Taken over

- Task 9 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop", async () => {
       const paused = testsTierPause([4, 4]);
       const initial = await paused.count();
       expect(initial.code, initial.err).toBe(0);
       expect(initial.json.loopRecommended).toBe("Try again");
       expect(initial.json.show.join("\n")).toContain("one more fix round runs at the raised tier");
       const body = fs.readFileSync(paused.file, "utf8");
       const resumed = await run(["decisions", "check", `--file=${paused.file}`], paused.root);
       expect(resumed.code, resumed.err).toBe(0);
       expect(resumed.json.show).toEqual(initial.json.show);
       expect(resumed.json.show.join("\n")).toContain("Recommended: A) Try again — step 2:");
       expect(paused.countsRows().at(-1)).toMatchObject({
         loop: { raised: true, recommended: "Try again" },
       });
       expect(fs.readFileSync(paused.file, "utf8")).toBe(body);
   
       const cases = [
         {
           loop: "fix",
           failures: [4, 4],
           attempt: 2,
           trend: "stuck",
           recommended: "Try again",
           raised: true,
           recommendation: "Recommended: B) Try again — step 2:",
         },
         {
           loop: "fix",
           failures: [4, 5],
           attempt: 2,
           trend: "worse",
           recommended: "Try again",
           raised: true,
           recommendation: "Recommended: B) Try again — step 2:",
         },
         {
           loop: "fix",
           failures: [4, 4],
           attempt: 3,
           trend: "stuck",
           recommended: "Stop",
           raised: false,
           recommendation: "Recommended: A) Stop",
         },
         {
           loop: "soak",
           failures: [4, 4],
           attempt: 2,
           trend: "stuck",
           recommended: "Stop",
           raised: false,
           recommendation: "Recommended: A) Stop",
         },
         {
           loop: "soak",
           failures: [4, 5],
           attempt: 2,
           trend: "worse",
           recommended: "Stop",
           raised: false,
           recommendation: "Recommended: A) Stop",
         },
         {
           loop: "soak",
           failures: [4, 4],
           attempt: 3,
           trend: "stuck",
           recommended: "Stop",
           raised: false,
           recommendation: "Recommended: A) Stop",
         },
       ];
       for (const item of cases) {
         const f = debugTierStatus(item.loop, item.failures);
         const before = fs.readFileSync(f.status, "utf8");
         const result = await run(
           [
             "decisions",
             "counts",
             `--loop=${item.loop}`,
             `--file=${f.status}`,
             `--attempt=${item.attempt}`,
             "--max=2",
           ],
           f.root,
         );
         expect(result.code, result.err).toBe(0);
         expect(result.json).toMatchObject({
           askNow: true,
           trend: item.trend,
           recommended: item.recommended,
           raised: item.raised,
           options: ["Stop", "Try again"],
         });
         const shown = result.json.show.join("\n");
         expect(shown).toContain(item.recommendation);
         expect(shown.includes("B) Try again — one more attempt runs at the raised tier")).toBe(
           item.raised,
         );
         expect(fs.readFileSync(f.status, "utf8")).toBe(before);
       }
     });
  ```


## Unproven

- Task 4 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
