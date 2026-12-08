Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 7: OpenCode short-flag force push ordering (`git push -f*` before `git push * --force-with-lease*`) from .bkit/core/engine/install/shell-permissions.ts:377
WROTE — TASK 7: `.bkit/core/engine/install/shell-permissions.test.ts` `generated OpenCode permission.bash denies git push -fu combined with --force-with-lease`
SOURCE — TASK 8: `RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES` and `driverText` from .bkit/core/engine/install/write.ts:885
SOURCE — TASK 8: v6.2.0 `.opencode/plugin/bkit-guardrails.js` driver (`1ce76d35288a8827d609c7bdcdf3bf1b7dfdcad5cade7ea7fd9f7bfbf53c6601`) and current `sessionID` forwarding from .bkit/core/.opencode/plugin/bkit-guardrails.js:105
WROTE — TASK 8: `.bkit/core/engine/install/write.test.ts` `replaces an unedited v6.2.0 OpenCode guardrails driver and warns when an edited driver drops sessionID`
SOURCE — TASK 9: `renderOpencodeJson` `parseJson` fallback and `try/catch` swallowing `buildOpencodeShellPermissions` errors from .bkit/core/engine/install/modules/opencode.ts:294
WROTE — TASK 9: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `renderOpencodeJson fails closed instead of returning allow-all bash permissions when buildOpencodeShellPermissions throws`
SOURCE — TASK 10: `stripCommandPrefix` and `env -S` wrapper lookup in `judge` from .bkit/core/hooks/guardrails-cmd.js:271
WROTE — TASK 10: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers`
SOURCE — TASK 11: `item.dyn.has(src.script)` subshell skip in `judge` from .bkit/core/hooks/guardrails-cmd.js:364
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers`
