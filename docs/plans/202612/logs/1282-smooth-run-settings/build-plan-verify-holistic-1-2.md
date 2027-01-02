Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5. The plan has 5 groups.

## Integration Gaps

0. Install, upgrade, check and uninstall share one merge, one strip and one link check. The fixes of groups 3 to 5 keep the results of groups 1 and 2.

## Previously Attempted

- Holistic attempt 1 (`build-plan-verify-holistic-1-1.md`): `PASS`, before groups 4 and 5 existed.
- Group 4 (`build-plan-verify-4-1.md`): `FAIL` with two gaps, both closed.
  - Task 12: Task 13 carries its gap. The merge now adds nothing below a folder closed in an inline table.
  - Task 9: the owner approved the change as built (`build-decision-1-4.md`, "Q65 A"). The file has not changed since `30b516921`.
- Group 5 (`build-plan-verify-5-1.md`): `PASS`.

## Notes

All 13 tasks are satisfied, and no gap was found.

**Run in this review, at `eecaf6ec6`:**

- The six unit test files of the plan: 555 of 555 tests passed.
- `modules/index.integration.test.ts` and `upgrade.integration.test.ts`: 361 of 361 tests passed.
- All 32 planned tests exist in the files the plan names.
- `pnpm typecheck`, `pnpm bkit:text:ceiling check`, `pnpm bkit:lint:prose` (0 errors, 3 warnings), `bkit-check-dist.mjs --ref=HEAD` and `node dist/cli.js check`: exit 0.
- The built merge and strip on 6000 generated valid files, checked with Python's TOML parser. Every result was valid TOML, a second merge changed nothing, no entry was added under a stricter setting, and the strip removed exactly the entries that hold bkit's value. The checker reported a planted fault.
- A scratch consumer with its own `.codex/config.toml`, all five hosts and `--tracker=github`, run from `dist/` with every home folder inside the scratch folder:
  - A bare `uninstall` before the install left the consumer's file alone.
  - `install` kept every consumer line and added nothing under the closed folder or the server-wide `"prompt"`.
  - `check` raised the project `sandbox_mode` advisory, the Codex, Claude and Antigravity advisories, and the tracker tip. It exited 1 on `approval_policy = "never"`, and `upgrade` restored `"on-request"`.
  - `uninstall --codex` gave the consumer's file back as written, and the five user-level files stayed byte-identical.

**Taken from the build logs, not re-run:** the byte-identical guard seen red once (Task 4) and the two trial edits (Task 7).

**Not run:** the whole-build gate, which runs separately, real Codex, the packed package check, and `pnpm bkit:graph:refresh` (`graphify` is missing here). The plan's assumption that Codex expands `~/` in the filesystem keys stays unproven until the owner's real Codex check.

**Test-first audits:** `Enforced: true` in the last audit of every group, with no gap and nothing unproven. Task 6 took over one planned test and changed only its sorting. Task 13 took over three and changed only their strip expectations, as its `TEST FIRST` says.

**Decision records:** `build-decision-1-1.md` ("Q32 A") accepts the plan and its sensitive-file changes, `listStampedFiles` included. `build-decision-1-4.md` ("Q65 A", "Q66 B") covers Tasks 9 and 13. None of these owner answers is assumed. The plan still shows the `listStampedFiles` entry as `NOT YET APPROVED` and the Breaking Changes box as unticked.

**One more line the strip can loosen, no gap:** uninstall removes the selector of a `bkit` profile the consumer made read-only.

- Reproduction: merge, then strip, a file with `default_permissions = "bkit"` and `[permissions.bkit]` with `extends = ":read-only"`. The `extends` line stays and the selector goes, so the project no longer selects its read-only profile.
- It loosens something the consumer wrote. What Codex then applies depends on the home config and was not checked.
- It follows from the owner's choice that uninstall removes every line equal to bkit's (Q66 B), and a planned test expects it. `build-plan-verify-5-1.md` reported it, but the deferral `1282-codex-config-merge-strip-can-loosen-consumer-lines` names only the `.git/hooks` and `approval_policy` lines. Add this third line there.

**Open, but no gap, because no task or `DONE WHEN` asks for it:**

- The first comment line of this repo's `.codex/config.toml` still says "bkit writes no config.toml", which is no longer true. `build-codex-config-comment.patch` holds the correction and is not applied.
- `CODEX_WORKTREE_GUIDANCE` in `worktrees.ts` still names the home file (LOW deferral `1282-codex-config-merge-low-review-findings`).
- `bkit uninstall --codex` can crash on a linked `.codex` folder (LOW, `uninstall-linked-codex-folder-enotdir-crash`).

**Other work in the diff:** commit `75c452f71` changes one test helper for #1399 on the manager's instruction. Its test file was not run in this review.

## Identified Gaps Log

None
