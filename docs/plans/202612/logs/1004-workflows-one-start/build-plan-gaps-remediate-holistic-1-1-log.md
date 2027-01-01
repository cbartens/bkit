Verdict: CONCERNS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — Gap 1: TASK 3, a second issue-less `design` / `plan` / `build` start does not resume — `start` now keeps the FID whose lock it saved and still holds, when the run has no issue and `start-state.json` was written for this workflow and prompt text (new field `lockStart`, a hash of both) (`.bkit/core/engine/commands/workflow/workflows.ts`: `startHash`, `heldFid`, `startFromPrompt`)
DONE — Gap 2: TASK 2, the issue-less `debug` re-run with `--open-pr` mints `-b` and strands the first lock — same cause and same fix (`.bkit/core/engine/commands/workflow/workflows.ts`)
NOTE — Tests added in `workflows.test.ts` (additions only; no existing case changed): `workflows start resumes a second call of an issue-less run under its first name and lock`; `workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run`; `workflows start names an issue-less run of its own for another prompt or another session`.
NOTE — Red before the source change (`vitest run workflows.test.ts -t issue-less`, exit 1, 2 failed, 2 passed): case 1 `AssertionError: design: expected { route: 'go', … } to match object { fid: 'dev-add-csv-export', … }`, received `"fid": "dev-add-csv-export-b"`, a second `lockToken`, `"resumed": false`. Case 2 expected `"fid": "work-add-csv-export"`, received `"fid": "work-add-csv-export-b"` and a second `lockToken`. Case 3 passed before the fix, as intended. After the fix the same run exited 0 (4 passed).
NOTE — Discrimination of case 3, two temporary weakenings, both removed afterwards: (a) no prompt-hash check → exit 1, the reworded prompt received `"fid": "dev-add-csv-export"`, `"resumed": true`; (b) a fresh session takes the plain name over by name alone → exit 1, the other session received `"fid": "dev-add-csv-export"`, `"resumed": true`.
NOTE — Commands after the weakenings were removed, each exit 0: `pnpm exec node scripts/ci/bkit-test-powers.mjs vitest run` on `workflows.test.ts` (277 passed), `fids.test.ts` (214), `workflows.integration.test.ts` (25), `workflows-close.test.ts` (130), `commands/conventions.test.ts` (17); `pnpm typecheck`; `pnpm exec prettier --check` and `pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern` on both source files; `pnpm build` (changes `dist/commands/workflow/workflows.js` only).
NOTE — Not run, by the caller's instruction: the holistic gate (the orchestrator runs it), `bkit tests changed` (tests run by named file only) and `pnpm bkit:generate` (it writes files outside the allowed set). No diagnosis, edit or ledger row for the `launch.integration.test.ts` case. No guard refused a command.
NOTE — Doc sentence made untrue, not edited: `.bkit/core/.bkit/workflows.md` § No issue (line 1801) says "Naming the issue-less `FID` in the next prompt is the only way to continue an earlier run". The same session calling `workflows start` again with the same prompt now continues it too. Its installed copy `.bkit/workflows.md` carries the same sentence.
NOTE — Seen by reading, not tested, not changed: `start-state.json` keeps `opened: true` across prompts, so after one opened run a call with another prompt in the same session folder would not release its lock on a failure before its run opens. A call with another prompt also replaces the saved lock, so the first prompt repeated after it gets a new name.
