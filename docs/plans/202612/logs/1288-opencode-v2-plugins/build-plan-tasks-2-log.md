Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 6: Resolve the plugin folder without a managed-block import — both drivers derive the folder from import.meta.dirname (URL fallback) with no import; mirrors upgraded; write.test.ts (134) passes, pnpm build exits 0, failures row closed (.bkit/core/.opencode/plugin/bkit-gateguard.js, bkit-guardrails.js, .opencode/plugin/*.js, docs/failures.jsonl)
BLOCKED — TASK 6: .opencode/plugin/bkit-gateguard.js needs `import { fileURLToPath } from "node:url";` below `// bkit:end` (its dogfood tail `bkitRepoRoot()` at line ~1604 uses it; the managed block no longer declares it), so 5 opencode cases in gateguard-dogfood.integration.test.ts fail; the live-file guard refuses Edit and shell writes to that file, so the owner must add the import line right after `// bkit:end` — Sensitive files
