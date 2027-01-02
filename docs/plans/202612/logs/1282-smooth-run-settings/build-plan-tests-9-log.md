Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 19: default_permissions value "bkit" and the managed entries from .bkit/core/engine/install/codex-config.ts:46
WROTE — TASK 19: `.bkit/core/engine/install/codex-config.test.ts` `selects no bkit profile while the project writes permissions as an inline table`
SOURCE — TASK 20: strip writes ":workspace" while another profile stays from .bkit/core/engine/install/codex-config.ts:319
WROTE — TASK 20: `.bkit/core/engine/install/codex-config.test.ts` `keeps a project's own :workspace selection through merge and strip`
WROTE — TASK 20: `.bkit/core/engine/install/codex-config.test.ts` `selects :workspace again when the strip leaves a profile that bkit's selector covered`

## Old-versus-new evidence for the two tests taken over without a red

Run by the manager of managed run #1147, with both tests in their text of commit 343a42413:

EVIDENCE — TASK 20: on the code of f4379cfaf^ (before that fix), `strips only bkit keys and tables on uninstall and returns null when empty` and `keeps the bkit profile while a consumer profile extends it` failed (2 failed): the line `default_permissions = ":workspace"` is missing from the result, which is the reason the plan names
EVIDENCE — TASK 20: on 343a42413, the same two tests passed (2 passed)
