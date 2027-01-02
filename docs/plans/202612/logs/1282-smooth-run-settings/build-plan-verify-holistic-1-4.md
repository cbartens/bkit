Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

8 of 8. The plan has 8 groups.

## Integration Gaps

0. Install, upgrade, check and uninstall share one merge, one strip and one host detection. Task 18 and the directed fix `f4379cfaf` keep the results of Tasks 1 to 17.

## Previously Attempted

- Holistic attempts 1, 2 and 3 (`build-plan-verify-holistic-1-1.md` to `-1-3.md`): `PASS`, for groups 1 to 3, 1 to 5 and 1 to 7.
- Group 8: attempt 1 `CONCERNS` (comment lines inside the removed `bkit` profile stayed), fixed in `3deacc85a`; attempt 2 `PASS`.
- The MEDIUM weakness that attempt 3 reported (uninstall leaves a file that Codex does not load) is closed by Task 18 and `f4379cfaf`.

## Notes

All 18 tasks are satisfied, and no gap was found.

**Changes since attempt 3:**

- **Directed fix `f4379cfaf`:** while any `[permissions.*]` profile stays, the strip changes bkit's `default_permissions = "bkit"` to `":workspace"`. The code, `dist/`, `providers.md` and its mirror, the version hash and the closed failure row agree. The manager's instruction is the `directed-fix` row in `status.jsonl`; no decision file covers it. "Q71 B" had opened `codex-config.ts` for the Task 18 rule only.
- **Two earlier planned tests changed by that fix:** `strips only bkit keys and tables on uninstall and returns null when empty` (Task 1) and `keeps the bkit profile while a consumer profile extends it` (Task 11). Each still compares the whole result exactly and now also expects the `":workspace"` line. Nothing is loosened.
- **Merges of `dev`:** the last one brought in only documents and ledger rows. `dist/` and the mirrors still match their sources after both.
- **Corrected documents:** the first comment lines of this repo's `.codex/config.toml` now say that bkit merges its own entries. `providers.md` and the knowledge row state the same order between the project file and the home file.

**Run in this review, at `8daf71c2b`:**

- The six unit test files of the plan: 563 of 563 tests passed. `modules/index.integration.test.ts`, `upgrade.integration.test.ts` and `uninstall.integration.test.ts`: 395 of 395. Four ledger, mirror and manifest test files: 84 of 84.
- All 38 planned tests exist in the files the plan names.
- `pnpm typecheck`, `pnpm bkit:text:ceiling check`, `pnpm bkit:lint:prose` (0 errors, 3 warnings), `bkit-check-dist.mjs --ref=HEAD` and `node dist/cli.js check`: no failure. `pnpm bkit:graph:check` reports that `docs/capabilities.md` matches a rebuild. `bkit-text-ceiling.json` is unchanged.
- The built merge and strip on 5000 generated valid files, checked with Python's TOML parser:
  - Every result was valid TOML, and a second merge or strip changed nothing.
  - No file that Codex accepts by the recorded rule became one it refuses, and no strip left a new reference to a missing `bkit` profile.
  - Everything outside the `bkit` profile that the check compared stayed the same.
- A scratch consumer with all five hosts and tracker `github`, run from `dist/`: `install`, `check`, `upgrade`, `check` and `uninstall --codex` exited 0. The planned `.codex/config.toml`, the `Mcp(github:*)` entry, the Claude, Codex and Antigravity advisories and the tracker tip appeared. The uninstall removed `.codex`, and the five user-level files stayed byte-identical.
- Real Codex, `codex-cli 0.179.0`, in scratch folders with its own home folder:
  - `codex app-server --print-startup-config` exited 0 for the shipped file and for stripped files that keep a profile. A control file with a profile and no selection exited 1.
  - `codex sandbox -P bkit` allowed writes in `.git`, `~/.cache/bkit` and `~/.local/share/direnv/allow`. It refused them in `.git/hooks`, `.codex`, `.agents` and `~/.cache/other`. So Codex expands `~/` in these keys, which the plan had left as an assumption.

**Not run:**

- The whole-build gate, which runs after this review, and the packed package check, which is the owner's.
- Real Codex in a trusted checkout with a project `.codex/config.toml`. The checks above gave Codex the file as its home config, so the project layer and the sandbox with the project default stay part of the owner's check.
- The byte-identical guard seen red once (Task 4) and the two trial edits (Task 7) are taken from the build logs.

**Test-first audit:** the last one supplied (`build-tests-green-8-2.md`) has `Enforced: true`, 0 gaps and 0 unproven. It is older than the directed fix. The new test `selects :workspace again when the strip leaves a profile that bkit's selector covered` passes; that it failed first is taken from the `directed-fix` row. Task 18 took over six tests from Tasks 1, 7 and 13, as its `TEST FIRST` says, and changed only what the strip leaves inside the `bkit` profile.

**Decision records:** the owner's answers in `build-decision-1-1.md`, `-1-4.md`, `-1-5.md` (Q2, Q3) and `-1-6.md`, and the manager's answer to Q1 in `-1-5.md`, cover the changes of Tasks 9 and 13 to 18. None is assumed. The plan still shows the `listStampedFiles` entry as `NOT YET APPROVED` and the Breaking Changes box as unticked, although `build-decision-1-1.md` ("Q32 A") accepts both.

**File size:** `codex-config.ts` has 402 lines. The limit of fewer than 366 lines (Tasks 12 and 13) held when group 5 was verified. Tasks 16 and 18, which the owner approved later, and the directed fix added the rest.

**LOW, no gap: uninstall can leave a selection the project never wrote.** When a project file defines its own profile and selects none, install adds `"bkit"` and uninstall leaves `":workspace"`. If the home file selects something stricter, such as `":read-only"`, the project's line then wins over it. By the recorded rule Codex refuses such a project file on its own; whether a home selection makes it load was not checked. No ledger row names this case.

**Still open in the ledgers, no gap:** `older-codex-sandbox-advisory-promises-profile-without-codex-module` and `uninstall-linked-codex-folder-enotdir-crash` (both LOW), and the open `1282-*` deferrals, five of them MEDIUM (four `needs-decision`, one `out-of-goal`). No `DONE WHEN` asks for them.

## Identified Gaps Log

None
