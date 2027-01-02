Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

9 of 9. The plan has 9 groups.

## Integration Gaps

0. Install, upgrade, check and uninstall share one merge, one strip and one host detection. Tasks 19 and 20 keep the results of Tasks 1 to 18, and the two merges of `dev` changed none of this feature's source files.

## Previously Attempted

- Holistic attempts 1 to 4 (`build-plan-verify-holistic-1-1.md` to `-1-4.md`): `PASS`, for groups 1 to 3, 1 to 5, 1 to 7 and 1 to 8.
- Group 9 (`build-plan-verify-9-1.md`): `PASS`.

## Notes

All 20 tasks are satisfied, and no gap was found.

**Changes since attempt 4:**

- **Task 19:** while `permissions` is an inline table at the root, the merge neither adds nor changes `default_permissions`. `approval_policy` and the four `codex_app` approvals still arrive.
- **Task 20:** a project's own `default_permissions = ":workspace"` stays through merge and strip. A file without a selector still gets `"bkit"`.
- `providers.md` states both rules. Its installed copy, the hash in `.bkit/version` and `dist/` match.
- **Merges of `dev`** (`16d6aec49`, `441f09961`): the files they share with this feature are `providers.md` with its copy and hash, `DETAILS.md`, `docs/capabilities.md` and ledgers. `providers.md` holds the text of both sides, and the capability register matches a rebuild.

**Run in this review, at `441f09961`:**

- Seven unit test files (the plan's six and `manifest.test.ts`): 615 of 615 tests passed. `modules/index.integration.test.ts`, `upgrade.integration.test.ts` and `uninstall.integration.test.ts`: 395 of 395. Seven more files for the merged code, the ledgers and the mirrors: 609 of 609.
- All 41 planned tests exist in the files the plan names.
- `pnpm typecheck`, `pnpm bkit:text:ceiling check`, `pnpm bkit:lint:prose` (0 errors, 3 warnings), `bkit-check-dist.mjs --ref=HEAD`, `pnpm bkit:graph:check` and `node dist/cli.js check`: exit 0. `bkit-text-ceiling.json` is unchanged.
- The built merge and strip on 5766 generated valid files, checked with Python's TOML parser. The checker reported a planted fault.
  - Every result was valid TOML, and a second merge or strip changed nothing.
  - A project's own `":workspace"`, `":read-only"` or named selection never changed, and neither did a selector beside an inline `permissions` table.
  - By the recorded rule for what Codex accepts, none of the 3509 accepted files became a refused one.
- A scratch project with all five hosts and tracker `github`, run from `dist/`: `install`, `check`, `upgrade`, `check`, `uninstall --codex` and `check` exited 0.
  - The planned `.codex/config.toml`, the `Mcp(github:*)` entry, the Claude, Codex and Antigravity advisories and the tracker tip appeared.
  - The upgrade left the Codex file byte-identical, and the uninstall removed `.codex`.
  - The seeded Claude, Codex and Antigravity user files stayed byte-identical. The integration test covers all five hosts.
- Real Codex, `codex-cli 0.179.0`, with a throwaway `CODEX_HOME`:
  - The scratch project was marked as trusted, and Codex read the project file that bkit wrote. `codex app-server --print-startup-config` exited 0 from the project and from the home folder.
  - `codex sandbox`, with the project default and with `-P bkit`, allowed writes in `.git`, `~/.cache/bkit` and `~/.local/share/direnv/allow`. It refused them in `.git/hooks`, `.codex`, `.agents` and `~/.cache/other`. Attempt 4 had left the project default open.
  - Group 9's texts, given as the home config, loaded after the merge and after the strip. A control with the behaviour before Task 19 exited 1 with "default_permissions refers to undefined profile `bkit`".

**Not run:**

- The whole-build gate, which runs after this review, and the packed package check, which is the owner's.
- Tasks 19 and 20 through the command line with a project's own file, because the shell may not write `.codex/config.toml`. They were checked on strings, and the code that calls the merge and strip did not change in group 9.
- Codex Desktop and the `bkit` picker item.
- The byte-identical guard seen red once (Task 4) and the two trial edits (Task 7) are taken from the build logs.

**Test-first audit** (`build-tests-green-9-1.md`): `Enforced: true`, 0 gaps, 0 unproven. Two tests were taken over, `strips only bkit keys and tables on uninstall and returns null when empty` (Task 1) and `keeps the bkit profile while a consumer profile extends it` (Task 11). Both still compare the whole result and now also expect the `":workspace"` line, as Task 20 says.

**Decision records:** `build-decision-1-7.md` holds Fix now for Task 19 (manager) and Task 20 (owner, "Q98 B"), neither assumed. The records for earlier groups are as attempt 4 lists them. The plan still shows the `listStampedFiles` entry as `NOT YET APPROVED` and the Breaking Changes box as unticked, although `build-decision-1-1.md` ("Q32 A") accepts both.

**File size:** `codex-config.ts` has 408 lines. The limit of fewer than 366 lines (Tasks 12 and 13) held when group 5 was verified. Later approved tasks and the directed fix added the rest.

**For the landing, no gap, because no `DONE WHEN` asks for it:**

- `docs/decisions.jsonl` has rows for the owner's answers Q69 A and Q71 B, but none for Q98 B.
- Point 1 of the deferral `1282-codex-config-merge-strip-can-loosen-consumer-lines` is partly out of date: since Task 18, uninstall removes a `bkit` profile that extends `":read-only"` instead of keeping it.
- After an uninstall that leaves `":workspace"`, a new install keeps that line, so the `bkit` profile stays unselected and no message says so. This follows from Q98 B, and `providers.md` states the rule.
- The open `1282-*` deferrals and the LOW failure rows `older-codex-sandbox-advisory-promises-profile-without-codex-module` and `uninstall-linked-codex-folder-enotdir-crash` stay open.

## Identified Gaps Log

None
