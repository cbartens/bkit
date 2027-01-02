Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 4, 6
Loosened: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18`

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **TASK 4:** Satisfied. `checkLanding` runs the gate inside `underTestsLock` and throws the exported `LandLockWait` (code `EXIT.NO`) on `lock-wait`; a failed gate still throws its earlier error. `land.test.ts` passes 52/52 via `pnpm bkit:test:file`.
- **TASK 5:** Not satisfied, only because its `DONE WHEN` needs all of `branches-sync.test.ts` to pass via `pnpm bkit:test:file`. The audit's `not-green` gap is a wrong test, not wrong code. By reading, `branches.ts` does what the field asks: exit 81 on all three waits, exit 19 with the lock file named, and a shell-quoted repeat command on every stop except exits 0, 18, 19 and 80. The audit's pnpm run has 113 of 114 passing. My run of the same runner scripts without `pnpm`, which leaves this repo's `bkit` off PATH, passes 114/114. I did not repeat the failing pnpm run.
- **TASK 6:** Satisfied. Both workflows carry the same landing routes, and nothing detects or resumes a stopped run. The seven test files its `DONE WHEN` names pass via `pnpm bkit:test:file`. `pnpm bkit:text:ceiling check` (workflows 59205, ceiling file unchanged), the instruction store's check mode and `node dist/cli.js check` exit 0.
- **Not re-run:** `pnpm build`, `cli.ts upgrade` and `pnpm instructions:sync` write files, so this check did not run them. The execution log lists the build, the upgrade and `pnpm bkit:generate` (which calls the sync) without their exit codes. The `dist/` diff matches the source diff by reading.
- **Documentation:** Both `Documentation Updates` rows are done. The **Tests-lock wait** bullet names only the tests lock for a PR-close push; a load wait in that push also exits 81, which the sentence before it says for `bkit branches push`. Not a gap.
- **Generated files:** `DETAILS.md` and `docs/capabilities.md` change only symbol and edge counts.

## Identified Gaps Log

TASK 5: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18` — test-wrong: it reads the calls of a stand-in `node_modules/.bin/bkit` that `runPrinted` writes into the fixture repo only after `branches land` has printed its command, so under `pnpm bkit:test:file` `resolveBkitBinary` has already picked this repo's own `bkit` from PATH and the stand-in is never called (ENOENT on `calls`); it should write the stand-in and the `node_modules/` exclude into the fixture repo before the `land` call, so that the printed command names the pinned binary — Fixable: true
