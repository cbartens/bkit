Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: base model pins and medium/high/xhigh role efforts from .bkit/core/.bkit/prompts.md:204
SOURCE — TASK 1: gaps-remediate normal model/effort from .bkit/core/.bkit/prompts.md:212
SOURCE — TASK 1: gaps-remediate raised model source from .bkit/core/.bkit/prompts.md:211
SOURCE — TASK 1: diagnose normal and raised model source from .bkit/core/.bkit/prompts.md:216
SOURCE — TASK 1: diagnose raised effort source from .bkit/core/.bkit/prompts.md:218
SOURCE — TASK 1: Google default and model effort caps from .bkit/core/.bkit/prompts.md:168
SOURCE — TASK 1: OpenCode Go gemini-4-argon high cap from .bkit/core/engine/render/hosts.ts:130
SOURCE — TASK 1: lookup parser Map signature from .bkit/core/engine/render/models.ts:21
WROTE — TASK 1: `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents resolves gaps-remediate and diagnose raised pins from prompts.md and steps up effort when normal and raised pins would otherwise match`
SOURCE — TASK 1: strict missing, malformed, duplicate and unresolved raised-pin cases from docs/plans/202612/logs/1192-feature-fix-loops/build-brief-tests-1-1.md:92
WROTE — TASK 1: `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents fails loudly when raised section or source agent pin is missing`
SOURCE — TASK 1: Ollama skips variant and drops effort, while below-bar OpenCode Go maps medium to max then clamps Argon to high, from .bkit/core/engine/render/hosts.ts:230
SOURCE — TASK 1: base prompt frontmatter for raised Ollama render fixtures from .bkit/core/prompts/bkit-build-plan-gaps-remediate.md:2
SOURCE — TASK 1: diagnose prompt frontmatter for raised Ollama render fixtures from .bkit/core/prompts/bkit-debug-failure-diagnose.md:2
WROTE — TASK 1: `.bkit/core/engine/render/models.test.ts` `extendLookupsWithRaised writes no variant for ollama raised twins`
SOURCE — TASK 1: raised table model and effort references from docs/plans/202612/logs/1192-feature-fix-loops/build-brief-tests-1-1.md:91
SOURCE — TASK 1: effort tier rows and source-agent membership from .bkit/core/.bkit/prompts.md:97
WROTE — TASK 1: `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `raised subagent pins table references existing models and effort rows`
SOURCE — TASK 2: Cursor and OpenCode invocation spelling from .bkit/core/engine/render/hosts.ts:390
SOURCE — TASK 2: Antigravity agent file spelling from .bkit/core/engine/render/hosts.ts:585
WROTE — TASK 2: `.bkit/core/engine/render/hosts.test.ts` `rewrites both normal and raised agent tokens on a Subagent line across Cursor, OpenCode, and Antigravity`
SOURCE — TASK 2: actionable exit-11 invoke line shape from .bkit/core/workflows/bkit-build.md:962
WROTE — TASK 2: `.bkit/core/engine/render/hosts.test.ts` `rewrites every normal and raised agent token on exit-11 re-ask invoke lines across Cursor, OpenCode, and Antigravity`
SOURCE — TASK 2: real source CLI subprocess options and scratch consumer setup from .bkit/core/engine/install/modules/index.integration.test.ts:1976
SOURCE — TASK 2: configuredModel host paths and fields from .bkit/core/engine/render/models.ts:374
SOURCE — TASK 2: model cells and raised source roles from .bkit/core/.bkit/prompts.md:204
SOURCE — TASK 2: unchanged host body transforms and Ollama omission from .bkit/core/engine/render/hosts.ts:230
WROTE — TASK 2: `.bkit/core/engine/install/modules/index.integration.test.ts` `install renders raised twin agent files matching live prompts.md pins on all five hosts and omits variant on ollama`
SOURCE — TASK 2: consumer override table and known-agent filtering from .bkit/core/engine/render/models.ts:175
SOURCE — TASK 2: supported opt-in Google models and Cursor composer pins from .bkit/core/.bkit/prompts.md:168
WROTE — TASK 2: `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit check reports zero drift after install with raised twin agent files and preserves raised Model Overrides`
SOURCE — TASK 2: existing-install missing-file upgrade fixture and --auto-apply from .bkit/core/engine/commands/install/upgrade.integration.test.ts:938
SOURCE — TASK 2: surgical uninstall chooses the remaining provider and rerenders mirrors from .bkit/core/engine/commands/install/uninstall.ts:1215
WROTE — TASK 2: `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit upgrade synthesizes raised twins and uninstall rerenderOpencodeMirrors preserves them on provider switch`
SOURCE — TASK 3: loop check/fix/gate names and workflow scopes from .bkit/core/engine/commands/workflow/loops.ts:28
SOURCE — TASK 3: test-run failedTests identities and attempt matching from .bkit/core/engine/ledgers/status.ts:1542
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress selects normal on round one and raises on stuck or worse in all four eligible loops`
SOURCE — TASK 3: raised diagnosis completion differs from the remediation round counter from docs/plans/202612/1192-feature-fix-loops-plan.md:341
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress raises on repeats during closing or unknown after round one`
SOURCE — TASK 3: allowance-granted point, group and value fields from .bkit/core/engine/commands/workflow/counters.ts:980
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress carries a prior raise only into matching owner-granted rounds after the limit`
SOURCE — TASK 3: group gate failure summation and per-attempt matching from .bkit/core/engine/commands/workflow/counters.ts:738
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate`
SOURCE — TASK 3: fold strips routing fields and retains step payloads from .bkit/core/engine/ledgers/status.ts:476
PASSES — TASK 3: `.bkit/core/engine/ledgers/status.test.ts` `fold handles mixed historical and new step-done rows with trend, tier, model, and effort`: toStep in ledgers/status.ts:476 already preserves the additive payload fields; all 40 file tests passed
SOURCE — TASK 3: package docs root test seam from .bkit/core/engine/shared/package-roots.ts:186
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `counters progress CLI fails loudly when prompts.md omits a raised subagent entry`
SOURCE — TASK 4: installed Codex model and model_reasoning_effort fields from .bkit/core/engine/render/models.ts:377
SOURCE — TASK 4: host ancestry and environment isolation fixture from .bkit/core/engine/commands/workflow/steps.test.ts:6599
SOURCE — TASK 4: normal and raised source model and effort pins from .bkit/core/.bkit/prompts.md:211
SOURCE — TASK 4: diagnosis report Mode NORMAL and required sections from .bkit/core/prompts/bkit-debug-failure-diagnose.md:128
SOURCE — TASK 4: gaps-remediate report Fixed field from .bkit/core/prompts/bkit-build-plan-gaps-remediate.md:132
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records trend, tier, model, and effort on raised and normal fix-step rows`
SOURCE — TASK 4: challenge group title and resume-row shape from docs/plans/202612/logs/1192-feature-fix-loops/build-brief-tests-1-2.md:192
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier`
SOURCE — TASK 4: header reask agent and artifact fields from .bkit/core/engine/commands/workflow/steps.ts:1625
SOURCE — TASK 4: planned-test red blob and exit-11 refusal fixture from .bkit/core/engine/commands/workflow/steps.test.ts:3221
SOURCE — TASK 4: diagnosis normal high and raised soak xhigh Codex pins from .bkit/core/.bkit/prompts.md:216
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured`
SOURCE — TASK 4: decision-counts loop and initial/resumed display fields from .bkit/core/engine/commands/workflow/decisions.ts:1000
SOURCE — TASK 4: base-check all verdict and required fields from .bkit/core/engine/commands/workflow/decisions.ts:150
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds`
SOURCE — TASK 4: debug loop question options, attempt boundary and display from .bkit/core/engine/commands/workflow/decisions.ts:236
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop`
SOURCE — TASK 9: decisions check exit code contract (EXIT.OK with pauseDisplay show when valid, EXIT_BAD_DECISION with show [] when invalid) from .bkit/core/engine/commands/workflow/decisions.ts:1089
PASSES — TASK 9: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop`: decisionsCommand.verbs.check in .bkit/core/engine/commands/workflow/decisions.ts:1089 already returns EXIT.OK (0) with pauseDisplay(file) when problem === null, and Task 4 raised-tier resume and debug loop-question code is already landed; all 273 file tests passed
