Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 13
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

Mode `Group`, judged against `build-diff-4-1.md` and the code-step commit `dbd42e9af` (diffed against the tests-step commit `41e34201a`). The brief has no `Deviations` section. The decision records `build-decision-1-1.md` to `build-decision-1-4.md` belong to group 1 and accept nothing in tasks 11 to 13.

**Test runs** (`pnpm bkit:test:file <file> --reporter=verbose` for the two Task 12 files; plain runs for the rest; load stayed below 6):

- `.bkit/core/engine/shared/settings.test.ts`: 40 of 40 pass. The verbose line is `readBkitConfig > reads bkit.guard and reports a malformed value`, which passes.
- `.bkit/core/engine/checks/before/repo.test.ts`: 30 of 30 pass. The verbose line is `detectInvalidGuardConfig > reports bkit-guard-invalid with its fix`, which passes.
- These two tests are not under the exact planned names. Each plan name puts a literal `›` in one title. The other group-4 tests spell that `›` in their `it()` title, so they match. These two are a nested `describe` + `it`, which Vitest reports with `>`. `isNamedCase` (`tests.ts:1766`) matches only an equal name or a ` {name}` suffix, so the engine finds neither test at red (`missing`) or at green (`not-green`). The audit gaps stand at their engine `Fixable: true`. The fix is for the tests step to retitle both tests to the literal planned names, as it did for every other group-4 test. The plan-tests and plan-tasks logs both say the tests run "under the planned name". They compared `>` with `›` by eye. The matcher mismatch is recorded in `docs/failures.jsonl` under key `planned-test-name-chevron-never-matches-nested-vitest-case`.
- `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts` (T6 included), `guardrails-antigravity.integration.test.ts` and `instructions-sources.test.ts`: 287 of 287 pass.
- `gateguard-parity.integration.test.ts`, `gateguard-dogfood.integration.test.ts`, `gateguard-claude.integration.test.ts` and `gateguard-opencode.test.ts`: 504 of 504 pass.
- `.bkit/core/engine/install/modules/index.integration.test.ts`: 238 of 238 pass.

**DONE WHEN per task:**

- TASK 11: every DONE WHEN item is met. The nine tests pass. The four named suites pass. `node dist/cli.js check` in the worktree reports `0 write(s) would occur`, so the mirrors match the sources. The task is held back only by the missing `production.json` (its CREATE field). No DONE WHEN names that file: Task 11 names it only under CREATE, and Task 17 UPDATEs it. The tests-step log left the move to the code step, and the code step chose not to create it.
- TASK 12: the code is done. `bkit check` on a scratch git repo whose `package.json` holds `"bkit": { "guard": { "production": 3 } }` (`pnpm --dir <scratch> exec node dist/cli.js check`) lists `1/9 [advisory] bkit-guard-invalid` with its fix inline. That check also exits 1 on install drift, which is expected in an uninstalled scratch repo. The task is held back only by the two name gaps.
- TASK 13: satisfied. All seven tests pass. The named suites pass, T6 included. Mirrors are current. `slop:delta` passes against the branch base (see below). Live evidence: this session's own Claude GateGuard refused my first Write to a scratch path outside the repo with the `refuse-once` text, then let the identical retry through.

**Recorded red tests not edited or loosened.** The code step changed no planned test. `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `settings.test.ts` and `repo.test.ts` are not in `dbd42e9af`. In `gateguard-parity.integration.test.ts` the code step only wrapped four `template copies` tests (not planned) in an `inDir` chdir and removed no expectation. It also fixed tests that the new edit tier broke:

- `gateguard-claude.integration.test.ts`: passed `cwd`, and moved the `.md`-only density probe from `docs/knowledge.jsonl`, now a ledger and a hard deny, to `docs/plans/notes.jsonl`.
- `gateguard-opencode.test.ts`: chdir into the temp dir.
- `guardrails-antigravity.integration.test.ts` and `index.integration.test.ts`: changed as their planned UPDATE fields say.

**Point 3, slop:delta.** Plain `pnpm bkit:slop:delta` fails with one added `structure.pass-through-wrappers` finding at `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176`. Its base is `origin/dev` = `c177c65f7`, which is behind the branch base. The file was last changed by `5baecce2e`, an ancestor of the branch base `94c5f8e2b`. No commit since `94c5f8e2b` touches it, and the working tree does not either. The finding comes from unpushed local `dev`, so it is not net-new on this branch. `pnpm bkit:slop:delta --base=94c5f8e2b` passes: added 1, resolved 1, net 0. That run is the basis for "slop:delta passes" in Tasks 12 and 13.

**Point 2, finding (severity Medium, not logged as a gap, as the caller directed).** The installed `.cursor/hooks/bkit-gateguard.cjs` differs from its source `.bkit/core/.cursor/hooks/bkit-gateguard.cjs`. The source driver passes `cwd: Array.isArray(cursorPayload.workspace_roots) ? cursorPayload.workspace_roots[0] : undefined,` (source line 104). The installed driver has no `cwd` (installed lines 1495-1504). The installed copy also carries a dogfood-only `dogfoodAuthoringAdvisory`, which is intended. The `cwd` line sits below `// bkit:end` (source line 68), and plan § Host drivers cites the decision `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`. So `bkit upgrade` never delivers that line, to bkit's own checkout or to any existing consumer install; only a fresh install gets it. `bkit check` reports no drift for it. Without `cwd`, `editTier` judges the path from the hook process's own working directory. If Cursor does not start hooks in the workspace root, the edit tiers silently do not apply on Cursor, or are judged against the wrong repository. The plan's Architecture says each driver "calls `editTier` first inside its `bkit:start` block". A fix that keeps to the plan derives the Cursor `cwd` from `workspace_roots` inside the marker block, for example in `gateguard-edit-payload.js`. The code agent reported that the host refused its edit of the installed copy. I did not edit that file.

**Other observations (not gaps):**

- Task 11's `index.integration.test.ts` UPDATE names "the default-branch push and `gh pr merge` rows". Neither row exists in `SHELL_GATES`, now or at `94c5f8e2b`. The code step adjusted only the existing `gh release delete` row, adding an Antigravity `deny`. Production behaviour on all five hosts is covered by `guardrails-parity.integration.test.ts`.
- `pushIsProduction` treats `git push` with no arguments as production. `git push origin` (a remote, no refspec) falls through to refuse-once, so its identical retry runs. When the current branch is `main`, or its upstream is `main`, that pushes the default branch. The plan's wording ("a bare push with an unresolved branch") can be read either way. This is worth the owner's eye.
- The generated backstop added `Bash(gh pr merge:*)` to `.claude/settings.json` and `"gh pr merge*": "ask"` to `.opencode/opencode.json`. These are new ask rules until Task 14 removes all asks.
- `guardPrefixList` in the hook drops empty strings and keeps the rest. `invalidGuardConfig` reports the whole list invalid and says "the shell guard ignores it". For a list such as `["pnpm deploy", ""]` that advisory text is inaccurate (minor).
- There are no `Taken over`, `Updated tests` or `Already landed` gaps to decide. The engine's three `Already landed` tests and their accepted reasons: Task 11 "a push to a feature branch that tracks main is refused once" (the `git-push` row already refused every push); Task 12 "a malformed bkit.guard falls back to the shipped tiers" (no reader existed yet); Task 13 "an edit to bkit's own hook sources, shipped settings or a template copy is not a live file" (no edit tier existed yet). `Unproven`: the two Task 12 tests above, left `missing` by the tests step. The owner answers them at the end of the build.

## Identified Gaps Log

Gaps: 3

TASK 12: `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value` — not-green: the test exists only as `describe("readBkitConfig") > it("reads bkit.guard and reports a malformed value")`, reported as `readBkitConfig > reads bkit.guard and reports a malformed value`, which `isNamedCase` (`.bkit/core/engine/commands/workflow/tests.ts:1766`) never matches to the planned `›` name; it passes under that `>` name — Fixable: true
TASK 12: `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix` — not-green: the test exists only as `describe("detectInvalidGuardConfig") > it("reports bkit-guard-invalid with its fix")`, reported as `detectInvalidGuardConfig > reports bkit-guard-invalid with its fix`, which never matches the planned `›` name; it passes under that `>` name — Fixable: true
TASK 11: `tests/fixtures/guard-tiers/production.json` — CREATE field not done: the file does not exist (`ls tests/fixtures/guard-tiers` lists only `hard.json`, `lost-work.json`, `refuse-once.json`, `secret.json`); the production probes stay inline as `PRODUCTION_COMMANDS` / `PRODUCTION_SWEEPS` in `guardrails-tiers.test.ts` and `PRODUCTION_PROBES` in `guardrails-parity.integration.test.ts`, and Task 17 UPDATEs this file and reads every `tests/fixtures/guard-tiers/*.json` — Fixable: true

