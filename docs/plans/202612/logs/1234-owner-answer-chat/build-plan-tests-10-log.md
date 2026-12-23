Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 24: generated ask rows `Bash("/*/bkit" decisions apply --by=owner)`, `... --by=owner *)` and their `cd * &&` forms from .bkit/core/engine/install/shell-permissions.ts:375 (buildClaudeShellPermissions, read live in the test)
SOURCE — TASK 24: bkit-own row filter BKIT_OWNER_ASK_ROW from .bkit/core/engine/checks/after/host-permissions.ts:177
PASSES — TASK 24: `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory`: the fixture is now built from buildClaudeShellPermissions().ask (the standard quoted-absolute-path rows); BKIT_OWNER_ASK_ROW at .bkit/core/engine/checks/after/host-permissions.ts:177 already matches `"/*/bkit"` and `cd * && "/*/bkit"` rows, and TASK 22 (group 8) code already generates them, so the test cannot honestly fail against the branch
SOURCE — TASK 25: base-key merge `buildOpencodeShellPermissions(base?)` (base keys first, then ask globs, then deny globs) from .bkit/core/engine/install/shell-permissions.ts:457
SOURCE — TASK 25: shared OpenCode bash map `{"*": "allow"}` from .bkit/shared/.opencode/opencode.json:18
SOURCE — TASK 25: install renders the bash map the same way, `buildOpencodeShellPermissions(baseBash)`, at .bkit/core/engine/install/modules/opencode.ts:315
PASSES — TASK 25: `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner`: the rendered pass now uses buildOpencodeShellPermissions(readSharedOpencodeBash()) and also checks that the shared `"*": "allow"` base key comes first; buildOpencodeShellPermissions at .bkit/core/engine/install/shell-permissions.ts:457 already accepts a base map and puts the generated ask and deny globs after it, so every assertion (sudo forms deny, standard form asks, bare form allow, parity empty) passes on the branch. The test-only interface type at the top of the file gained the optional `base` parameter so the call type-checks
