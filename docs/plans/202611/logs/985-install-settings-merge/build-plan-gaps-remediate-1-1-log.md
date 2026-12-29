Verdict: PASS
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: TASK 1 contained opencode.json test missing — added `a contained opencode.json still loses its retired key and keeps key order` (.bkit/core/engine/install/modules/opencode.integration.test.ts)
DONE — Gap 2: TASK 2 clean opencode.json advisory test missing — added `a clean opencode.json records no retired-settings-entry advisory` (.bkit/core/engine/install/modules/opencode.integration.test.ts)
DONE — Gap 3: TASK 3 consumer-hook test missing — added `a consumer hook beside a moved bkit hook is kept and not reported` (.bkit/core/engine/install/write.test.ts); also moved conditionals in two existing Task 1 tests into helpers so `pnpm lint` passes, assertions unchanged
DONE — Gap 4: knowledge row `changed-generated-shell-permission-rows-linger-as-consumer-rows` rewritten for the single RETIRED_SETTINGS_ENTRIES list, reporting and the retired-settings-entry advisory, kept ACTIVE as the gotcha can still occur (docs/knowledge.jsonl)
DONE — bkit:generate: exit 0 (DETAILS.md and docs/capabilities.md regenerated; first two attempts timed out on the machine test lock)
DONE — Group gate: exit 0 (bkit tests changed --fallback=bkit:gate:static-unit, bkit:gate:changed every stage passed, verdict PASS)
