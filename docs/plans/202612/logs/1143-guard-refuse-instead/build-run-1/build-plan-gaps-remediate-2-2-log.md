Verdict: PASS
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: Task 5 `guardrails-retry-suffix` entry — `fires`, `hosts`, `source` lines changed (fires every refuse-once refusal and Antigravity's first call of an advisory; hosts All five; source `adviseOnceDelivery`). The entry check attributes a literal to the function that precedes it, so `AG_RETRY_SUFFIX` moved from after `adviseOnce` to right after `adviseOnceDelivery` in antigravity-hook.js (.bkit/instructions.md, .bkit/core/hooks/antigravity-hook.js)
DONE — Gap 2: Task 6 `envSentOffMachine` — a curl / wget call whose header, address or body holds a `$(…)` that reads a .env file is now a hard deny (new `substitutedIntoFetch`); plain `cat .env`, `cat .env; curl url` and `cat .env | curl url` stay refuse-once; three probe rows added to `envUploads` in tests/fixtures/guard-tiers/secret.json (.bkit/core/hooks/guardrails-tiers.js)
DONE — Mirrors: sync-mirrors.ts run after each hook edit (five root bkit-guardrails mirrors)
DONE — tests: guardrails-tiers.test.ts 22 passed; guardrails-parity.integration.test.ts 72 passed; instructions-sources.test.ts 23 passed; guardrails-cursor.integration.test.ts 127 passed
