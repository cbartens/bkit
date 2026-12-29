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
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds" | changed | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop" | vacuous | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop" | changed | passed |
| 5 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build takes a further test round without asking unless the trend is stuck or worse" | passed-accepted | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish converts missing prompts.md raised section into CommandError EXIT.NO instead of uncaught throw" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters progress resets repeatTests after a clean holistic PASS and honours explicit --gate in loopTier" | red | passed |
| 13 | `.bkit/core/engine/render/models.test.ts` "extendLookupsWithRaised resolves effort and clamping against direct raised Model Overrides" | red | passed |
| 14 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge skips challenge-merge append instead of crashing or creating a headless status.jsonl when status.jsonl is absent" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd" | red | passed |
| 19 | `.bkit/core/engine/render/models.test.ts` "parseModelOverrides rejects control characters in model overrides and stops at the next heading" | red | passed |
| 20 | `.bkit/core/engine/render/models.test.ts` "parseRaisedSubagents rejects path-traversing, non-bkit, or base-colliding raised agent names" | red | passed |
| 20 | `.bkit/core/engine/render/hosts.test.ts` "rewritePromptFrontmatter rejects line breaks and treats dollar replacement tokens literally" | red | passed |
| 21 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds" | passed-accepted | passed |
| 23 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters progress resets repeatTests after a clean holistic PASS that followed a red-gate rerun" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate" | red | passed |

## Gaps

None.

## Test exceptions

- Task 4 — honoured; cleared the red for `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop"
- Task 9 — honoured; cleared the red for `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop"

## Already landed

- Task 3 `.bkit/core/engine/ledgers/status.test.ts` "fold handles mixed historical and new step-done rows with trend, tier, model, and effort" — passed at the group's red, and the tests step accepted it: toStep in ledgers/status.ts:476 already preserves the additive payload fields; all 40 file tests passed; no red is due
- Task 5 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build takes a further test round without asking unless the trend is stuck or worse" — passed at the group's red, and the tests step accepted it: Already landed on dev (post-#1000 loops next --loop=tests in .bkit/core/workflows/bkit-build.md:1160-1168 and existing test at workflow-shape.test.ts:3363); no red is due
- Task 21 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds" — passed at the group's red, and the tests step accepted it: Task 14 in Group 3 already updated .bkit/core/workflows/bkit-debug.md lines 157 and 167 to clear LOOP_RECOMMENDED alongside LOOP_ROUTINE before error fallback and restrict LOOP_ASK = false auto-continue to LOOP_POINT = fix with LOOP_LIMIT != true; no red is due

## Unproven

- Task 4 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
