Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 9: Opening a second project makes the first project’s callbacks use the second project’s directory — initializer-bound callbacks in both plugins and matching mirrors; both named regression files pass (172 tests), including repeated setup/server isolation (.bkit/core/.opencode/plugin/bkit-gateguard.js)
DONE — TASK 10: Loading a shared plugin for a second project makes existing hooks apply that project’s security policy — same minimal callback binding fixes both findings; allowlist and persistent protected-file denial regressions pass, existing event/workdir handling unchanged (.bkit/core/.opencode/plugin/bkit-guardrails.js)
DONE — TASK 10: Group verification — generation exit 0 (308 render tests); bkit check exit 0 with zero writes; tests changed exit 0, every stage passed (7870 Vitest tests plus named Node and Bats checks); planned regression files 172 passed; tests unchanged (docs/plans/202612/logs/1288-opencode-v2-plugins/build-plan-tasks-4-log.md)
