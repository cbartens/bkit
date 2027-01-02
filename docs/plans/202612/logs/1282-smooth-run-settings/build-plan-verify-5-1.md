Verdict: PASS
Failures: 0
Fixable: false
Tasks: 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 5`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Task 13 meets every part of its `DONE WHEN`:

- **Merge:** `isCovered` treats any value but `"write"` on the nearest folder key as closed. Inline, multi-line inline, dotted and table-header forms all gave no bkit key below the closed folder.
- **Strip:** the exception for covered entries is gone. The `bkit` profile stays while a remaining line names it.
- **`READ_ONLY`:** the list stays, because the `stricter` lists in `MANAGED` still use it. `isCovered` no longer does.
- **Size:** `codex-config.ts` has 362 lines, against 366 at `574cbeba8`.
- **Comments:** the changed comments match the code.
- **`dist/`:** `bkit-check-dist.mjs --ref=HEAD` exited 0.
- **Scope:** `host-permissions.ts` is unchanged since `30b516921`, as the owner's answer Q65 A requires. The owner's answer Q66 B in `build-decision-1-4.md` approves this task.

**Run in this review, at `0ea917a73`:**

- `codex-config.test.ts`: 16 of 16 passed.
- `uninstall.test.ts` and `host-permissions.test.ts`: 151 of 151 passed.
- Type check of the source and of the tests, and lint and format of the two changed source files: exit 0 or no finding.
- 16 merge and strip probes: source and `dist/` gave the same text, and a second merge changed nothing in the 10 merge cases.

**Not run:** the group gate, the integration tests, real Codex, and a full `install`, `check` and `uninstall` in a scratch project.

**Test-first audit:** `Enforced: true`, 5 of 5 tests red then green, no gap, nothing unproven.

**Taken over:** three earlier planned tests were rewritten. Only their strip expectations changed, as `TEST FIRST` and the `Derived Test Matrix` rows of Task 13 say, and every merge, second-merge and drift assertion is unchanged:

- `adds no codex_app tool approval under a stricter server-wide approval mode` (from Task 10)
- `adds no network or write grant to a bkit profile that extends read-only` (from Task 12)
- `adds no write grant below a folder the consumer denied or made read-only` (from Task 12)

**Further behaviour outside the `DONE WHEN`, reported and not fixed:**

1. **Merge, loosens something the consumer wrote.** An unknown value on one of bkit's own keys is replaced. Reproduction: merge `[permissions.bkit.filesystem]` with `"~/.cache/bkit" = "some-later-mode"`; the result holds `"write"`. The same happens to `".git"`, and to `create_thread.approval_mode`, which becomes `"approve"`. This group did not change it, and the `stricter` comment in `ManagedEntry` documents it. It differs from the new rule for the folder above, where an unknown value counts as closed.
2. **Strip, can loosen something the consumer wrote.** The plan says that removing a consumer's line equal to bkit's only makes the config stricter. That does not hold for `".git/hooks" = "read"`, which is a restriction. Reproduction: strip a file whose `[permissions.bkit]` has `extends = "locked"` and whose `":workspace_roots"` table has `"." = "write"` and `".git/hooks" = "read"`; `"." = "write"` stays and the hooks line goes. The code before this group kept that line. The effect is limited, because the strip also removes the project's `default_permissions = "bkit"`, so the profile applies only when something outside the file selects it. The code does what Q66 B and the `DONE WHEN` ask, so this is no gap.
3. **Strip, tightened profile loses its selector.** After `extends` is set to `":read-only"` in a merged file, uninstall keeps that line and removes bkit's `default_permissions = "bkit"`, so the project no longer selects the read-only profile. The planned test expects this result, and the selector was removed before this group too.
4. **Merge, only leaves bkit's own entry out.** `"~/.cache" = { "." = "write" }` counts as closed, so `"~/.cache/bkit"` is not added. The rule "any value but `"write"`" asks for this.

**Ledger:** `codex-config-uninstall-keeps-entries-after-consumer-tightens` and `codex-config-merge-adds-grant-under-inline-table-deny` in `docs/failures.jsonl` are fixed by this task and still `OPEN`. No task field asks to close them.

**Also in the diff:** a `tracker-comment/comment-source` row that the workflow added to `.bkit/friction.jsonl`. It belongs to no task.

## Identified Gaps Log

None

