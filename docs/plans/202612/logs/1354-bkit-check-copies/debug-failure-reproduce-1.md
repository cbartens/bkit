Verdict: PASS
Reproduced: YES
Tests: `.bkit/core/engine/checks/after/host-permissions.test.ts :: host-permissions > keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory`, `.bkit/core/engine/checks/after/host-permissions.test.ts :: host-permissions > keeps a V1 permission key with line breaks and control characters on one line of the user-level ask advisory`, `.bkit/core/engine/checks/after/host-permissions.test.ts :: host-permissions > caps a long V2 permissions resource in the ask advisory`

<!-- verdict:end -->

# Debug Reproduce

## Reported Symptoms

- A repo-root `opencode.json` V2 `permissions` rule whose `action` or `resource` holds line breaks or control characters is copied raw into the `host-local-ask-*` finding's `detect` text, so `.bkit/advisories.md` gets a forged second `## ` heading with its own `**Action:**` line; expected: every ask entry passes through `oneLine` and the finding holds no line break, C0/C1 control character or U+2028/U+2029, with exactly one `## ` heading and one `**Action:**` line per finding.
- The V1 `permission` table path (tool names and table keys) has the same raw copy, here in a user-level `host-user-ask-*` finding; expected: the same one-line guarantee.
- A long V2 `resource` is copied in full into the `detect` text; expected: each entry is cut to a length cap, ending in `…`.

## Reproduction

Tier: unit (Vitest), co-located with the existing V1/V2 ask tests in `.bkit/core/engine/checks/after/host-permissions.test.ts`, using its `tmpDir` / `writeUser` fixtures. The two markdown-shape assertions render through `renderAdvisoriesMarkdown` from `.bkit/core/engine/checks/after/index.ts` (the writer of `.bkit/advisories.md`). Control-character check: `CONTROL = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/`.

1. `keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory` — repo-root `opencode.json` with `{ action: "shell\n## Forged\n**Action:** do X", resource: "git\r\npush\u0007\u0085\u2028## Forged two\u2029**Action:** do Y\t*", effect: "ask" }`, then `detectHostPermissionAsks(tmpDir)`. Fails at `expect(findings[0]?.detect).not.toMatch(CONTROL)`:
   `AssertionError: expected 'opencode.json holds 1 ask rule: shell…' not to match /[\u0000-\u001f\u007f-\u009f\u2028\u20…/`, received `"opencode.json holds 1 ask rule: shell\n## Forged\n**Action:** do X.git\npush ## Forged two **Action:** do Y\t*: ask. …"`.
2. `keeps a V1 permission key with line breaks and control characters on one line of the user-level ask advisory` — user-level OpenCode file with `permission: { bash: { "git push\n## Forged\n**Action:** do X\u2028": "ask" }, "edit\r\n## Forged edit\u0085**Action:** do Y": "ask" }`, then `detectUserHostSettings()`. Fails at the same assertion: `AssertionError: expected '/var/folders/…/BKIT_OPENCODE_USER_CONFIG.file holds 2 ask rules: bash.git push\n## Forged\n**Action:** do X : ask; edit\n## Forged edit**Action:** do Y: ask. …' not to match /[\u0000-\u001f\u007f-\u009f\u2028\u20…/`.
3. `caps a long V2 permissions resource in the ask advisory` — repo-root `opencode.json` with `{ action: "shell", resource: "git push " + "x".repeat(4000), effect: "ask" }`. Fails at `expect(findings[0]?.detect).not.toContain(resource)`: `AssertionError: expected 'opencode.json holds 1 ask rule: shell…' not to contain 'git push xxxxxxxxxxxxxxxxxxxxxxxxxxxx…'`; the received `detect` holds the full 4009-character resource.

Tests 1 and 2 also assert, after the control-character checks, that the rendered markdown has exactly one `## ` heading (test 1: `## 1/1 [advisory] host-local-ask-opencode-json`) and one `**Action:**` line; the received `detect` values above show the raw `\n## Forged` and `\n**Action:**` lines that would break both. Test 3 does not pin a cap value; it asserts the full resource is absent and the entry ends in `…` (`/shell\.git push x+…/`), the `oneLine(value, max)` cut marker. The 24 existing tests in the file still pass. Prettier, `oxlint -c .oxlintrc.json` and `tsc -p tsconfig.test.json` are clean on the file.

## Run Log

DONE — run 1: TMPDIR=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/ pnpm bkit:test:file .bkit/core/engine/checks/after/host-permissions.test.ts — 3 failed (the 3 new tests, on raw line breaks and control characters in detect and an uncapped 4009-char resource), 24 passed
