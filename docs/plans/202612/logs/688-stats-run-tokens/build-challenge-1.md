Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A run worked inside a spawned worker chat gets an outcome row whose `models` names the unnamed manager chat's model as the run's `main` and lists the sibling workers and their subagents, while the same row's `context` now leaves them out
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:1478` · **Goal:** out · **Confidence:** proven · **Evidence:** a probe over the rebuilt `dist/` with an OpenCode tree `ses_mgr` → `ses_w1` (named on the run's `session` row and as the closing chat) and `ses_mgr` → `ses_w2` (`planner`) → `ses_w2_kid` (`explore`) returned `models` = `[main mgr-model, subagent w1-model build, subagent w2-model planner, subagent x-model explore, main null]` and `context.byAgent` = `{orchestrator: {peak: 10, runs: 1}}`. `modelsBlock` reads `readChatSync(entry)` (`run-facts.ts:1478`), whose `main` is `members[0]`, the entry's root, and whose `subs` are every other member (`shared/chats.ts:1916-1919`); `found` holds only the root's fingerprint (`run-facts.ts:1474`), so the `session` row naming the worker adds a second `main` entry with a null model (`run-facts.ts:1519-1525`). `hostContextBlock` now counts only descendants of the named chats (`run-facts.ts:1092-1104`). `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields `outcome` `models?` defines `main` as a chat the run's `session` rows or the closing chat name (`source: "read"`), and `bkit stats` shows each run's first `main` entry, so the run is reported with the manager's model. The owner's C1-2 answer (`build-decision-1-1.md` Q1 = B) is framed on context peaks and does not name `outcome.models`.
  - **DONE WHEN:** the owner decides one of: (a) `outcome.models` follows the rule `outcome.context` now uses (each named chat is a `main` entry, its descendants are `subagent` entries, and the unnamed root and its other subtrees are left out), which changes the `models` contract in `.bkit/core/.bkit/jsonl.md` and widens this plan beyond `outcome.context`; or (b) the split is accepted and `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields `outcome` `models?` states that `main` is the entry's root even when the run names one of its child chats. No agent can settle it, because the plan's Success Criteria cover `outcome.context` only and the recorded C1-2 decision does not name `outcome.models`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `modelsBlock records a run worked in a named child chat with that chat as main and leaves out its unnamed root and siblings` fails on the `main` entry carrying the unnamed root `ses_mgr`'s model, on `subagent` entries for the sibling `ses_w2` and its `explore` child, and on a second `main` entry with a null model for the named `ses_w1`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A `.bkit/stats.jsonl` outcome row whose `context.byAgent` holds a key named after an `Object.prototype` property (for example `constructor`) loses that agent's peak in `bkit stats` and sets `runs` and `subagents` on the global `Object`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/analysis.ts:264` · **Goal:** out · **Confidence:** proven · **Evidence:** a probe of `computeAgentContext` with one row `byAgent: {constructor: {peak: 200000, runs: 2}, explore: {peak: 1000, runs: 1}}` returned agents `["explore"]` (the 200,000-token peak, over the 160,000 cap, is gone) and left `Object.hasOwn(Object, "runs")` and `Object.hasOwn(Object, "subagents")` true; the cause is `by[agent] ??= {...}` on a plain `{}` (`analysis.ts:256`, `:264`), the pattern the round-2 `agentKey` guard fixed in the writer (`run-facts.ts:1061-1067`). `validate` accepts any `byAgent` key with numeric `peak` and `runs` (`telemetry.ts:2179-2186`). LOW because no writer in the code the diff leaves produces such a key: the close now files it under `unknown`, and older closes never made an inherited name an own key, so only a hand-written or foreign row reaches it. The C1-6 deferral would bound keys with `MODEL_ENTRY_AGENT`, which `constructor` passes, and deferral `952-stats-split-build-challenge-low-bkit-core-engine-commands-analysis-ts-158-8aa3b760` covers `computeFailureStats` only.
  - **DONE WHEN:** `computeAgentContext` accumulates per-agent totals in a prototype-free map (a `Map` or `Object.create(null)`); a row whose `byAgent` holds `constructor` or `toString` is reported under that name with its peak, runs and over-cap count; and neither `Object.prototype` nor `Object` gains a property.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeAgentContext reports an agent named after an Object.prototype property without polluting built-ins` fails on the report's `byAgent` lacking `constructor` and on `Object.hasOwn(Object, "runs")` being true afterwards (the test deletes `runs` and `subagents` from `Object` in a `finally`, so later tests stay clean)

<!-- bkit:task 2 end -->
