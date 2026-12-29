Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 32: package.json parse that throws on a non-JSON file (`JSON.parse(...).name`) from .bkit/core/hooks/gateguard-engine.js:45
SOURCE — TASK 32: fetch note text `outbound fetch` from .bkit/core/hooks/guardrails-advice.js:74
SOURCE — TASK 32: shell-edit notice text `edits files through the shell` from .bkit/core/hooks/guardrails-shell.js:467
SOURCE — TASK 32: OpenCode hold reason and fail-open swallow from .bkit/core/.opencode/plugin/bkit-guardrails.js:134
SOURCE — TASK 33: `.bkit/templates/` path routed to the package.json read by isTemplateCopy from .bkit/core/hooks/gateguard-engine.js:48
SOURCE — TASK 33: fetch note and shell-edit notice composed before the per-file blocks from .bkit/core/hooks/guardrails-advice.js:72
WROTE — TASK 32: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `keeps the OpenCode fetch hold when package.json does not parse`
WROTE — TASK 33: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `keeps the OpenCode fetch hold when package.json cannot be parsed`
WROTE — TASK 33: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` `keeps the fetch hold when package.json cannot be parsed`
