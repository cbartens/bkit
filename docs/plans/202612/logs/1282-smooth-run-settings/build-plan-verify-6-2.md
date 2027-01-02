Verdict: PASS
Failures: 0
Fixable: false
Tasks: 14, 15, 16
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

`build-plan-verify-6-1.md` (CONCERNS): one TASK 14 gap, a `.codex/agents` path that is a file made `detectInstalledHostModules` throw `ENOTDIR`. Fixed in `3072efb80`, which in source changes only `hosts.ts`, its `dist/` copy and `uninstall.test.ts`.

## Notes

- **TASK 14:** Satisfied, and the earlier gap is closed. A file, a link to a file and a dangling link at `.codex/agents` now count as no Codex module. An empty folder, a folder with a `bkit-*.toml` file and a link to such a folder still count. A folder with only the project's own agents does not. `dist/install/hosts.js` gives the same results.
- **The fixer's new test against the old code:** `a bare uninstall preserves a Codex config when .codex/agents is not a folder` was run in its final table form in a throwaway copy of `94d0f9b84`. It fails there with `ENOTDIR` in `detectInstalledHostModules`; the other 122 tests in the file pass. The run stops at the first row (`a file`). A separate probe shows that the old function throws the same error for the second row (`a link to a file`).
- **Left as is, LOW:** by reading, an unreadable `.codex/agents` folder still throws `EACCES`. The closed failure row `detect-installed-host-modules-throws-on-codex-agents-file` says so. No `DONE WHEN` names it.
- **TASK 15 and TASK 16:** Satisfied. Their code has not changed since attempt 1. It was read again against `DONE WHEN`, and their planned tests pass.
- **Approvals:** The edits to `host-permissions.ts` and `codex-config.ts` stay inside the owner's `Fix now` answers to Q2 and Q3 in `build-decision-1-5.md`. In `hosts.ts` only the Codex detection differs, and the folder check fits the words of Q1 ("counts the folder only when it holds a `bkit-*.toml` file or is empty"). `bkit decisions answers` flags Q1 as "manager answer outside an active managed run for 1282-smooth-run-settings".
- **Taken over:** `flags a legacy sandbox_mode in the project Codex config` (from Task 9) drops one quiet case and expects the new note for it, as TASK 15 orders. Every other assertion stays.
- **TASK 17:** Its fixture rename is in this diff and was not judged here.
- **Checks run:** Nine affected unit test files pass (474 tests), and so does the planned upgrade integration test. Both type checks, Oxlint and Prettier on the changed files, and `bkit:text:ceiling check` are clean. `bkit-text-ceiling.json` did not change.
- **Not run:** The other 113 tests in `upgrade.integration.test.ts` were skipped by the name filter. A check of the command line in scratch consumers was refused before it started, and was not tried another way: "Blocked by bkit Claude Code guardrails: a shell write to .codex/config.toml, a live hook or permission file. NEVER write a live hook or permission file through the shell. Ask the user to change it. Rule live-file-write: repeating the call does not run it." So `bkit uninstall` and `bkit tips` were not rerun as commands on the file layout; the evidence is the unit test, which calls `runUninstall`, and the function probe.

## Identified Gaps Log

None
