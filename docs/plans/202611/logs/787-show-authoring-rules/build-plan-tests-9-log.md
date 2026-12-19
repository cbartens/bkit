Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 30: OpenCode hold reason (throw message with RETRY marker) from .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:497
SOURCE — TASK 30: shell-hook text parsing (decision/reason) from .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1205
WROTE — TASK 30: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `holds an OpenCode shell edit once with its authoring checklist`
WROTE — TASK 30: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `acknowledges the checklist an OpenCode fetch-plus-edit hold showed`
WROTE — TASK 30: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `keeps rendered classification advice and acknowledgement equivalent`
WROTE — TASK 30: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `shell advice › a shell edit from a subfolder acknowledges the file the edit tools name`
WROTE — TASK 30: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts`
SOURCE — TASK 30: removed the opencode BUDGETS line from `bounds rendered cold-start time and complete response size` so its own lines match HEAD; `ShellHost`/`SHELL_HOSTS` restored to the four HEAD hosts, and a new `HookShellHost`/`HOOK_SHELL_HOSTS` (the four plus opencode, outside any test body) now drives the three TEST FIRST loops, `GUARDS`, `shellPayload` and `runShellHost` in .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1145
SOURCE — TASK 30: plan revision folds `HookShellHost`/`HOOK_SHELL_HOSTS` back into one `ShellHost`/`SHELL_HOSTS` that includes `"opencode"`; `GUARDS`, `shellPayload`, `runShellHost` and every shell-host loop use it, no second list, in .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1145
SOURCE — TASK 30: OpenCode `BUDGETS` entry `{ limit: 8000, unit: "chars" }` (rendered `opencode-guardrails.mjs`) and a per-host `maximum` case assertion for "edits files through the shell" from docs/plans/202611/787-show-authoring-rules-plan.md TASK 30 UPDATE `SHELL_HOSTS`
WROTE — TASK 30: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` `bounds rendered cold-start time and complete response size`
