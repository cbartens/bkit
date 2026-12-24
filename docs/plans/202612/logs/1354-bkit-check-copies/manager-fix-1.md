# Manager Fix 1 — File-Label Regression Test

Verdict: PASS

<!-- verdict:end -->

## Why

The landing review found one in-goal MEDIUM: `const file = oneLine(where)` (`.bkit/core/engine/checks/after/host-permissions.ts:249`) had no regression test, so deleting it failed no test. This is a manager-directed fix (episode 1), and it changes only the test file. No source file changed.

## Change

- `.bkit/core/engine/checks/after/host-permissions.test.ts`: added the test `keeps a Codex rules file name with a line break on one line of the ask advisory`.
  - It writes a repo-local Codex rules file named `a\n## Forged\r**Action:** do X\u2028.rules`, which holds one `decision="prompt"` rule.
  - It asserts that `detect` and `action` hold no control character (same `CONTROL` pattern as the other ask tests).
  - It asserts that `renderAdvisoriesMarkdown` output has exactly one `## ` heading and one `**Action:**` line.

## Red: without the fold

The scratch copy `tmp/manage-1094/rev1354-red/host-permissions.ts` had `const file = oneLine(where);` replaced by `const file = where;` and its relative imports pointed at the real modules. A scratch copy of the test file imported it. Command: `pnpm exec vitest run --root tmp/manage-1094/rev1354-red -t "keeps a Codex rules file name with a line break"`, exit 1:

```text
 FAIL  host-permissions.red.test.ts > host-permissions > keeps a Codex rules file name with a line break on one line of the ask advisory
AssertionError: expected '.codex/rules/a\n## Forged\r**Action:*…' not to match /[\u0000-\u001f\u007f-\u009f\u2028\u20…/
+ Received:
".codex/rules/a
## Forged**Action:** do X .rules holds 1 ask rule: prefix_rule(decision=\"prompt\", pattern=[\"netlify\", \"deploy\"]). The guard refuses a recoverable command once instead of asking, so an ask here halts a run until a person answers."
 ❯ host-permissions.red.test.ts:179:37
 Test Files  1 failed (1)
      Tests  1 failed | 27 skipped (28)
```

The scratch folder was deleted after the run.

## Green: real source

`pnpm exec vitest run .bkit/core/engine/checks/after/host-permissions.test.ts -t "keeps a Codex rules file name with a line break"`, exit 0:

```text
 Test Files  1 passed (1)
      Tests  1 passed | 27 skipped (28)
```

## Checks

- Unit tier: `pnpm exec vitest run .bkit/core/engine/checks/after/host-permissions.test.ts .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts`, exit 0: `Test Files  2 passed (2)`, `Tests  33 passed (33)`.
- `pnpm typecheck`, exit 0.
- `prettier --check` and `oxlint` on the test file: clean.
- All runs used the short `TMPDIR` `/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/`.

## Resume

The run holds at Step 11 (Close). Nothing is committed: the manager commits the test file, this file and `status.jsonl` as part of the landing.
