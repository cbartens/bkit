Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **TASK 14:** Every case its `DONE WHEN` names works. In scratch consumers with `install --claude` and only `.codex/agents/reviewer.toml`, `check` and `upgrade --auto-apply` leave `.codex/config.toml` byte-identical, and a bare `uninstall --dry-run` lists it as `preserve`. A `bkit-*.toml` file and an empty folder still count. The task is off the `Tasks` line only because of the gap below.
- **The gap, before and after:** With `.codex/agents` as a regular file, commit `107d0b318` returns `codex` as installed. The current code throws `ENOTDIR`.
  - Newly broken: a real `bkit uninstall` went from exit 0 with 128 files deleted to exit 1 with nothing removed, and `bkit tips` went from exit 0 to exit 1.
  - Already failing before the change: `check`, `doctor` and `upgrade` (exit 1 in both versions).
  - A link to a file throws the same way. An unreadable folder throws `EACCES`, where it counted as installed before.
  - Severity is LOW: the layout is unusual, and no setting is loosened. No `DONE WHEN` sentence names a file at that path. It is a gap because the changed line introduced the crash and the approved rule counts only a folder.
  - Bug row: `detect-installed-host-modules-throws-on-codex-agents-file` in `docs/failures.jsonl`. The open deferral `1282-smooth-run-settings-challenge-low-bkit-core-engine-install-codex-config-ts-286-a5582a14` covers the similar crash for `.codex` itself as a file, not this one.
- **TASK 15:** Satisfied. The home advisory for only `sandbox_mode = "workspace-write"` keeps its code and text. A home file with both settings and an undefined `default_permissions = "bkit"` also gets the separate selector advisory, as before. No sentence in `providers.md` claims that `sandbox_mode` overrides `default_permissions`.
- **TASK 16:** Satisfied. The probe also covered a byte order mark, CRLF, quoted keys, dotted keys, an empty table, a multi-line string and an `[[array]]` table. A second merge changed nothing in each.
- **Approvals:** The edits to `host-permissions.ts` and `codex-config.ts` stay inside the owner's `Fix now` answers to Q2 and Q3 in `build-decision-1-5.md`. In `hosts.ts` only the Codex detection changed (Q1, answered by the manager). `bkit decisions answers` flags Q1 as "manager answer outside an active managed run for 1282-smooth-run-settings".
- **Taken over:** `flags a legacy sandbox_mode in the project Codex config` (from Task 9) drops one quiet case and expects the new note for it, as TASK 15 orders. Every other assertion stays.
- **TASK 17:** The fixture rename in `codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved` is in this diff but was not judged here.
- **Checks run:** Nine affected unit test files pass (359 and 114 tests), the planned upgrade integration test passes, and `tsc --noEmit`, Oxlint, Prettier on the changed engine files and `providers.md`, and `bkit:text:ceiling check` are clean. The rest of `upgrade.integration.test.ts` was not run. `dist/` was not rebuilt here: its diff was read against the source, and the CLI runs used it.
- `bkit-text-ceiling.json` did not change.

## Identified Gaps Log

TASK 14: `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts:29-31` — a `.codex/agents` path that is a file, not a folder, makes `fs.readdirSync` throw `ENOTDIR` instead of counting as no Codex module; `bkit uninstall` (exit 0 before the change) and `bkit tips` (exit 0 before) now stop with exit 1, and the uninstall removes nothing — Fixable: true
