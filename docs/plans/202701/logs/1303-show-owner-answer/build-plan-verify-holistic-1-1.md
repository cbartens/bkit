Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1

## Integration Gaps

0. The plan has one group, so the joins checked are those between its tasks:

- `plans unreviewed` (Task 1) and the `Owner command:` under a pause (Task 3) print the same program word, because both resolve it with `resolveBkitBinary(mainCheckoutRoot(…))`.
- The `manage` prompts (Task 2) take `{BKIT}` from the `Owner command:` line, and the engine prints exactly one such line on every host (Task 3).
- The `host` file has no writer in the five prompts, no reader in the engine and no description in `.bkit/core/.bkit/workflows.md` (Tasks 2 and 3).
- The posted comment points to `bkit plans unreviewed`, and that command prints the ready line.

## Previously Attempted

None at holistic scope. `build-plan-verify-1-1.md` judged group 1 as `PASS`. There is no gaps-remediate log.

## Notes

- **Tests:** `pnpm bkit:test:file` on `plans.test.ts`, `decisions.test.ts`, `workflows.integration.test.ts` and `workflow-shape.test.ts` passed: 4 files, 882 tests. All five `Derived Test Matrix` rows have their test, and `build-tests-green-1-1.md` records each one red first, then passed.
- **Run from start to finish:** In a scratch repo whose path holds a space, the built CLI (`dist/cli.js`) ran behind a pinned `node_modules/.bin/bkit`. `plans unreviewed --json`, called from a worktree, printed the quoted absolute path with `--by=owner` first. `/bin/sh -c` ran that line with no `bkit` on `PATH`, exited 0 and recorded an owner answer. `plans unreviewed` then listed 0 plans.
- **Every host:** `decisions counts` printed the same single `Owner command:` for `codex`, `claude`, an unknown host and no `host` file. `handoverShow` held no command line.
- **Messages:** The two plain messages were seen in the scratch run. The third, for a Fix now already recorded, is covered by its test.
- **Drift:** `node dist/cli.js check` exited 0 with advisories and setup tips only. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 and reported nothing.
- **`dist/`:** Read against the source diff, it carries the same changes. It was not rebuilt, because this step may not build.
- **Leftover old form:** The remaining hits for `bkit decisions apply --by=owner` are guard and permission fixtures, test titles and comments, one permission probe in `shell-permissions.ts` with its built copy, and one row in `docs/testing.md` about the guard tests. The plan leaves these out.
- **Plan summary wording:** The review line is the pointer only. A plan whose own Narrative mentions `decisions apply`, as this one does, still has those words quoted in its summary. That is not a runnable command and holds no path.
- **Unplanned test edits:** Four more tests in `plans.test.ts` and `workflows.integration.test.ts` changed because they expected the old comment or a bare `bkit`. They follow from the planned behaviour.
- **Sensitive files:** `build-decision-1-1.md` has a manager `Accept`, and its question lists every sensitive file changed (assumed, not the owner's acceptance). `.bkit/core/engine/ledgers/telemetry.ts` is not on that list, but the accepted question names it, and only a comment changed.
- **Generated files:** `DETAILS.md` and `docs/capabilities.md` changed only in symbol counts and one graph edge.
- **Outside the plan, no gap:** In `docs/decisions.jsonl` the row `1234-codex-standard-owner-command` (use `npx bkit` for owner decisions on Codex) is still `ACTIVE`, beside the newer `1303-codex-shows-the-standard-owner-answer-form`, which decides the opposite. No task covers it; `@bkit-utility-update-decisions` can supersede the old row.

## Identified Gaps Log

None
