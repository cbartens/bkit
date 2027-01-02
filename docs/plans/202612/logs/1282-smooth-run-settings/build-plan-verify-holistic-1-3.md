Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7. The plan has 7 groups.

## Integration Gaps

0 logged. Install, upgrade, check and uninstall share one merge, one strip and one host detection, and Tasks 14 to 16 keep the results of Tasks 1 to 13. Two weaknesses between groups were found and are described under `Notes`: one MEDIUM, one LOW. Neither breaks a `DONE WHEN`.

## Previously Attempted

- Holistic attempt 1 (`build-plan-verify-holistic-1-1.md`): `PASS`, for groups 1 to 3.
- Holistic attempt 2 (`build-plan-verify-holistic-1-2.md`): `PASS`, for groups 1 to 5.
- Group 6: attempt 1 `CONCERNS` (a `.codex/agents` path that is a file crashed host detection), fixed in `3072efb80`; attempt 2 `PASS`.
- Group 7: `PASS`.

## Notes

All 17 tasks are satisfied.

**MEDIUM (my estimate), reported and not logged as a gap: uninstall can leave a Codex config that Codex does not load.**

- **Reproduction, on strings with `dist/install/codex-config.js`:** merge an empty file, add `"~/.npm" = "write"` under `[permissions.bkit.filesystem]`, then strip. What remains is `[permissions.bkit.filesystem]` with `"~/.npm" = "write"`, and no `default_permissions`.
- **Why it matters:** `providers.md` tells consumers to add package-cache keys to that table. The knowledge row `codex-default-permissions-wins-over-sandbox-mode-in-one-file` records that Codex 0.179.0 does not load a file with `[permissions]` tables but neither `default_permissions` nor `sandbox_mode`. The consumer's other settings in the file, such as `[mcp_servers.*]`, would stop working too.
- **Not proven here:** this machine has no Codex, so the effect rests on that row. Add this file to the real Codex check on the owner's computer.
- **What it changes for the consumer:** no consumer line is removed or loosened. The file as a whole stops loading.
- **Why it is no gap:** the plan's Edge Cases ask for exactly this result, and Task 13 says that a further gap in the merge or the strip is reported with a reproduction, not fixed. No decision record accepts this consequence, so the manager or owner should see it before the landing.
- **Related:** the deferral `1282-codex-config-merge-strip-can-loosen-consumer-lines` covers the removed selector for a profile set to `":read-only"`. It does not mention that the file may not load.
- **Bug row:** `codex-config-uninstall-leaves-permissions-without-selector`.

**LOW, no gap: the note on older sandbox settings can promise a profile that never arrives (Tasks 14 and 15).**

- `projectSandboxFindings` does not check whether bkit's Codex module is installed. In a project without it, the note still says that removing `sandbox_mode` and running `bkit upgrade` adds the `bkit` profile. `bkit upgrade` leaves the file alone there, as Task 14 asks.
- The note also says that nothing is to do if the settings are intended. Task 15 asks for the note without this condition, and its planned test uses such a project. A change needs a new owner approval, because "Q69 A" covers only the two points of Task 15.
- This follows from the code and the planned tests. It was not run as a command.
- Bug row: `older-codex-sandbox-advisory-promises-profile-without-codex-module`.

**Run in this review, at `4a5f88c14`:**

- The six unit test files of the plan: 560 of 560 tests passed. The two integration test files: 362 of 362 passed.
- All 37 planned tests exist in the files the plan names.
- `pnpm typecheck`, `pnpm bkit:text:ceiling check`, `pnpm bkit:lint:prose` (0 errors, 3 warnings), `bkit-check-dist.mjs --ref=HEAD` and `node dist/cli.js check`: exit 0. The installed `.bkit/providers.md` matches its source apart from the version marker line.
- The built merge and strip on 5000 generated valid files, 1707 of them with the older settings and no selector, checked with Python's TOML parser. Every result was valid TOML and a second merge changed nothing. No profile entry was added beside the older settings, and they came back unchanged after the strip. The checker reported a planted fault.
- A scratch consumer with all five hosts and tracker `github`, run from `dist/`:
  - `install`, `check`, `upgrade --auto-apply`, `check` and `uninstall --codex` all exited 0. A further `check` and `upgrade` after the uninstall also exited 0 and did not bring Codex back.
  - `.codex/config.toml` held the planned entries, and the uninstall removed the whole `.codex` folder.
  - The Claude, Codex and Antigravity advisories and the tracker tip appeared. The home advisory carried the corrected `sandbox_mode` text.
  - The five user-level fixture files stayed byte-identical.
- A second scratch project with Claude, Antigravity and only its own `.codex/agents/reviewer.toml`: `check`, `upgrade`, `tips` and a bare `uninstall` exited 0, wrote no `.codex/config.toml` and kept the agent file.

**Host detection:** every caller of `detectInstalledHostModules` was read. Two places decide without it, and this build did not change them: `bkit status` still shows Codex as `INSTALLED` for any `.codex` folder, seen in the second scratch project, and the Antigravity module has a folder check that is used only when no module list is passed.

**Not run:**

- Edited `.codex/config.toml` files through the command line, because the guard refuses shell writes to that file. The tests and the string runs cover them. No command was refused in this review.
- Real Codex and the packed package check, which run on the owner's computer. That Codex expands `~/` in the filesystem keys stays unproven until then.
- The holistic gate, which runs separately, and `pnpm bkit:graph:refresh` (`graphify` is missing here).
- The byte-identical guard seen red once (Task 4) and the two trial edits (Task 7) are taken from the build logs.

**Test-first audits:** `Enforced: true` in the last audit of groups 6 and 7, with no gap and nothing unproven. Taken over since attempt 2:

- `flags a legacy sandbox_mode in the project Codex config` (Task 9 to 15): one quiet case now expects the new note, as Task 15 orders.
- `codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved` (Task 3 to 17): only the fixture file name changed. The audit records it as not proven failing.

**Decision records:** `build-decision-1-1.md` ("Q32 A"), `build-decision-1-4.md` ("Q65 A", "Q66 B") and `build-decision-1-5.md` ("Q69 A") hold the owner's answers, none of them assumed. Q1 of `build-decision-1-5.md` (Task 14, `hosts.ts`) is a manager answer, and `bkit decisions answers` flags it as "manager answer outside an active managed run for 1282-smooth-run-settings". `hosts.ts` is not on the plan's sensitive-file list.

**Open from earlier attempts, no gap:** the first comment line of this repo's `.codex/config.toml` (`build-codex-config-comment.patch` is not applied), `CODEX_WORKTREE_GUIDANCE` in `worktrees.ts`, and the crash of `bkit uninstall --codex` on a linked `.codex` folder.

## Identified Gaps Log

None
