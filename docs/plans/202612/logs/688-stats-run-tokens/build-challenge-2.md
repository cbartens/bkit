Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A committed `.bkit/stats.jsonl` outcome row whose `context.byAgent` carries an `Object.prototype` property name as a key pollutes `Object.prototype` and `Object` in the `bkit stats` and harvest report process, and its agent disappears from the report
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/analysis.ts:264` · **Goal:** out · **Confidence:** proven · **Evidence:** `computeAgentContext` (`analysis.ts:256-264`) builds `by` as a plain `{}` and runs `by[agent] ??= {...}` for every key of each row's `context.byAgent`, the same accumulator shape this diff guards in the close (`run-facts.ts:1056-1067`). Rows reach it through `runAnalysis` → `foldFrom` → `parse` (`telemetry.ts:2500-2511`), plain `JSON.parse` with no `validate`, and `JSON.parse` makes `__proto__` an own key. A `node` run of `dist/commands/analysis.js` `computeAgentContext` over one parsed outcome row with `__proto__`, `constructor` and `orchestrator` keys returned only `orchestrator`, left own `subagents`, `runs` and `peak` on both `Object.prototype` and `Object`, and made `({}).runs` read `NaN`. `bkit stats` (`stats.ts:401-411`, which writes the committed `.bkit/stats.md`) and the harvest report (`scripts/harvest/bkit-harvest.mjs:4083`, over rows copied from every dogfood checkout) both call it. The round-2 key bound (`run-facts.ts:1061-1067`, `.bkit/core/.bkit/jsonl.md` `context?` field) stops the close from writing such a key, so the input is a hand-edited, merged or foreign ledger row; `docs/security.md` § Input validation checks ledger rows only before append. LOW: no bkit writer produces the key in the code this diff leaves, and the effect is a local report; goal `out` because the plan changes no `bkit stats` reader.
  - **DONE WHEN:** `computeAgentContext` reads every key of a parsed `context.byAgent` without any property being added to `Object.prototype`, `Object` or a built-in function, and a key named after an `Object.prototype` property appears in the report as its own agent row (or under `unknown`) instead of vanishing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeAgentContext reports an agent named after an Object.prototype property without polluting built-ins` fails on the report holding only `orchestrator` for a `JSON.parse`d outcome row whose `byAgent` has own `__proto__`, `constructor` and `orchestrator` keys, and on `Object.hasOwn(Object.prototype, "runs")` being true afterwards (the test deletes `subagents`, `runs`, `peak` and `overCap` from `Object.prototype` and `Object` in a `finally`, so later tests stay clean)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An `outcome` row whose `context.byAgent` key is arbitrary host-file text or an `Object.prototype` property name still passes the stats ledger gate, because the widened agent-key bound lives only in the close's writer
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:2179` · **Goal:** out · **Confidence:** proven · **Evidence:** the `validate` loop over `Object.entries(byAgent)` (`telemetry.ts:2179-2186`) checks only that `peak` and `runs` are numbers and never tests the key, while this round widens the writer's bound (`agentKey`, `run-facts.ts:1061-1067`: `MODEL_ENTRY_AGENT`, not `orchestrator`, not `in Object.prototype`) and `.bkit/core/.bkit/jsonl.md` now states that such names are filed under `unknown`, and decision `688-context-agent-keys-bounded` says every `byAgent` key must match `MODEL_ENTRY_AGENT`. A `node` run of `dist/ledgers/telemetry.js` `validate` returned `ok: true` for a valid outcome row from this repo's `.bkit/stats.jsonl` with own `__proto__`, `constructor` and `bad key; x` keys added to its `byAgent`. The refusal reason at `telemetry.ts:2183` also echoes the raw key into the error text. LOW: in the code this diff leaves, the close is the only writer that builds `context` from host files, and it maps bad names to `unknown` first; goal `out` because the plan's Security & Privacy row keeps `validate` to value checks. · **Prior:** C1-6
  - **DONE WHEN:** `validate` refuses an outcome row whose `context.byAgent` holds a key that fails `MODEL_ENTRY_AGENT` or names an `Object.prototype` property, with a reason that names the field without echoing the raw key, and still accepts `orchestrator`, `unknown`, `codex-guardian` and every key the close writes today.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate refuses an outcome context byAgent key outside the close's agent-key bound` fails on `validate` returning `{ ok: true }` for an otherwise valid outcome row whose `context` is `JSON.parse`d with `byAgent` keys `__proto__`, `constructor` and `bad key; x`

<!-- bkit:task 2 end -->
