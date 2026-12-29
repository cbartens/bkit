Verdict: PASS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: Task 3 moved-hook line named the absolute path — writeTier2JsonContained takes projectRoot (upgrade passes cwd) and names the file project-relative; new write.test.ts case asserts it; failures.jsonl key closed (.bkit/core/engine/install/write.ts, upgrade.ts, write.test.ts, docs/failures.jsonl)
DONE — Gap 2: Task 5 docs/testing.md OpenCode retired keys row now names both new opencode.integration.test.ts cases (docs/testing.md)
DONE — Holistic gate: exit 0 (bkit tests changed bkit:gate:changed, every stage passed)
