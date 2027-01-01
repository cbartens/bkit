Verdict: FAIL
Failures: 2
Fixable: false
Tasks: 8, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Tasks 8, 10 and 11 are satisfied. Tasks 9 and 12 each have one gap, and both need a decision, not a fix round.

**Task 12, the inline table:** `"~/.cache" = { "." = "deny" }` and `"~/.cache"."." = "deny"` are the same TOML value (Python's `tomllib` reads them as equal), but only the second stops the grant. `"~" = { ".cache" = "deny" }` has the same result. After the merge, `bkit check` reports no drift. Inline tables for the profile, `:workspace_roots` and the `codex_app` server add nothing below them, as wanted. The other cases of the task work. That the real Codex lets the longer path win was not run here. The task agent recorded the case itself, as `codex-config-merge-adds-grant-under-inline-table-deny` (MEDIUM, OPEN) in `docs/failures.jsonl`; a ledger row does not satisfy a `DONE WHEN`.

**Task 9, the approval:** the owner's approvals for `host-permissions.ts` name other changes in that file. The new advisory only reads and loosens nothing.

**A second weakness in the strip, no gap because Task 11 asks for this behaviour:** when a consumer adds a stricter setting after bkit's install, uninstall keeps bkit's own entries.

- Reproduction: merge an empty file, add `default_tools_approval_mode = "prompt"` to the `codex_app` server, then strip. The four `approval_mode = "approve"` lines stay.
- The same happens after `extends` becomes `":read-only"` (network and write entries stay) and after `"~/.cache" = "deny"` is added.
- A later merge also leaves those lines in place, so `bkit check` reports nothing.
- Task 11 says such an entry stays "because bkit did not write it", which is not true here. It is recorded as `codex-config-uninstall-keeps-entries-after-consumer-tightens` (MEDIUM, OPEN). The manager asked to hear of any further gap above LOW in the merge or the strip.

**Run in this review, at `30b516921`:**

- `codex-config.test.ts`, `host-permissions.test.ts` and `uninstall.test.ts`: 165 of 165 passed.
- `pnpm typecheck`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check` and `bkit-check-dist.mjs --ref=HEAD`: exit 0, so `dist/` matches the source.
- 25 merge and strip probes: source and `dist/` gave the same text, and a second merge changed nothing.
- The hash of `.bkit/providers.md` matches `.bkit/version`.
- The source diffs of the three files edited through shell scripts were read in full. They hold no change outside the tasks.

**Not run:** real Codex, the packed package check, and a full `install`, `check` and `uninstall` in a scratch project.

**Test-first audit:** `Enforced: true`, 7 of 7 tests red then green, no gap, nothing unproven. The group removed no line from any test file.

**Small limits, no gap:**

- The Task 9 advisory misses a quoted key (`"sandbox_mode" = ...`) and a `sandbox_mode` below a root array whose inner line starts with `[`. The home-file advisories use the same reader.
- The merge does not see a closed folder written as an absolute path or as `"~/.cache/**"`. Whether Codex accepts the second form was not checked.
- `":root"` or `"/"` set to `"read"` covers the home grants but not the workspace `.git` entry, by design of the code.

**Also in the diff:** `tracker-comment/comment-source` rows that the workflow added to `.bkit/friction.jsonl`. They belong to no task.

## Identified Gaps Log

TASK 12: `.bkit/core/engine/install/codex-config.ts` `isCovered` — the merge still adds a write grant below a folder the consumer closed in an inline table. Reproduction: merge a file holding `[permissions.bkit.filesystem]` and `"~/.cache" = { "." = "deny" }`; the result gains `"~/.cache/bkit" = "write"`. The same value written as `"~/.cache"."." = "deny"` is skipped correctly. The manager's instruction allows no further fix on this file, so the manager must choose: fix, simplify the merge or accept — Fixable: false
TASK 9: `.bkit/core/engine/checks/after/host-permissions.ts` `projectSandboxFindings` — sensitive file (`bkit check` code) changed without a recorded owner approval of this change. The plan's `Sensitive-file changes` list no project `sandbox_mode` advisory, and the manager's answer names no owner words or decision link. The code meets the task's DONE WHEN; only the approval is missing — Fixable: false
