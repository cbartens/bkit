Verdict: CONCERNS
Failures: 5
Fixable: true
Tasks: 41, 42
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 13

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`: tasks 38-42 judged against `build-diff-13-1.md` (`.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-context.js`, `.bkit/core/.bkit/providers.md`, `docs/security.md`, the two `guardrails-tiers` test files, one `.bkit/friction.jsonl` row).
- Test runs (this verify, each file alone): `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` 35/35 passed; `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` 35/35 passed; `.bkit/core/engine/tools/instructions-sources.test.ts` 22 passed, 1 failed (`Hook Text › every hook message has an entry and every entry is still emitted`, the missing `live-file-write` entry).
- TASK 41: `flagValueIs` reads `--by=owner`, `--by owner` and a `$` / backtick value; the row now carries `flag: "--by"`, `value: "owner"`. The planned test asserts not-deny outside a managed run, hard deny after `writeActiveMarker()`, and not-deny for `--by worker`. `shell-permissions.ts` generates globs from `SHELL_DENY_TABLE` only, so the row change does not reach the permission files. Satisfied.
- TASK 42: `GUARD_FID_RE` is now the engine `none` pattern `^[a-z0-9][a-z0-9-]*$`, a superset of the github, linear and jira patterns, and it rejects `/`, `.` and `..`. The planned test checks the hard verdict for `gh pr merge 1` and `guardContext` `mode: "workflow"` with `fid` set for `eng-12-login` and `login-form`. Satisfied.
- TASK 38: the code path is right for single files (`--theirs` / `--ours` on unmerged files skips the work-at-risk check; a modified, not-unmerged `b.txt` keeps the hard deny; the planned test discriminates both). Not satisfied: the fixture clause and a folder pathspec edge case (gap log).
- TASK 39: `gh-release-create` (`gh-ops`) and `gh-api-write` rows, with `ghApiWritesProduction` reading `-X` / `--method` (also `--method=` and `-XPUT`) and the body flags, are production; the planned test checks ask in a prompting chat, hard deny in workflow and managed runs, and no ask for reads. Not satisfied only for the fixture clause. Observation, not a gap: the `### guardrails-production` entry `fires:` line in `.bkit/instructions.md` (line 9691) still lists only `gh pr merge` and `gh release delete`; the checker compares message text only, so it passes.
- TASK 40, the question about one shared pattern: met as written. The DONE WHEN defines "one shared pattern" by the ledger precedent, and that precedent is itself two copies (`EDIT_LEDGER_PATTERN` in `gateguard-engine.js:390`, the regex in `isLedgerTarget` in `guardrails-tiers.js:1049`) tied by comments, with no parity test. `LIVE_FILE_PATTERNS` (`guardrails-tiers.js:1053-1059`) is byte-identical to `EDIT_LIVE_PATTERNS` (`gateguard-engine.js:382-388`) and points to it; a direct reference was not possible on every host, because the OpenCode guardrails plugin does not splice `gateguard-engine.js`. Not logged: the gateguard side has no comment pointing back to the copy (the ledger pair has comments both ways), and no test fails if the two lists drift. Proposed separately: move both lists into a part every guardrails and gateguard hook splices (`guardrails-context.js` is spliced into all of them), or add a parity test.
- TASK 40, the `pnpm bkit:generate` failure: a real gap. `bkit:generate` runs `instructions:sync`, which fails on the missing `## Hook Text` entry, so the mirror refresh (`bkit upgrade`), the render snapshots and the graph refresh after it never run; the `.bkit/instructions.md` row of the plan `Documentation Updates` requires the entry in the task that changes the message, and the full suite fails `instructions-sources.test.ts`. A one-entry source edit fixes it (gap log).
- Out-of-scope find (group 12, Task 36), not logged against this group: the same missing `guardrails-shell.js` splice means the shell `ledger-write` hard deny also never fires on OpenCode, although `.bkit/core/.bkit/providers.md` calls it a hard deny on every host. The Task 40 fix (giving OpenCode the shell target analysis) closes both. Not appended to `docs/failures.jsonl`: the caller limited edits to this report.
- Test-first audit `build-tests-green-13-1.md`: `Enforced: true`, 5 tests red then green, Gaps 0, Unproven 0; no `Taken over`, `Updated tests` or `Already landed` sections.
- Decision records `build-decision-1-1.md` to `build-decision-1-7.md` (read with `bkit decisions answers`): none answers Tasks 38-42 (Task 49 accepted by the owner in `build-decision-1-7.md`, not in this group).
- Known, not gaps (caller): stale host mirrors until the end-of-run refresh; the 4 `.bkit/core/engine/install/shell-permissions.test.ts` failures from group 12 Task 35.
- `Derived Test Matrix`: no row belongs to tasks 38-42 (challenge findings). `docs/observability.md`: the new `guardPathsUnmerged` has no catch; a failed `git ls-files` returns false through `guardRunGit`, so no logging contract applies.
- Log-entry method: the second TASK 38 entry names the restore command, so it was appended with the Edit tool instead of `echo >>`, to keep that text off a Bash command line as the caller requires.

## Identified Gaps Log

TASK 38: `tests/fixtures/guard-tiers/lost-work.json` carries no `--theirs` / `--ours` rows; the DONE WHEN clause "the rows in tests/fixtures/guard-tiers/lost-work.json carry both cases" is unmet, because the conflicted and the not-unmerged probes sit inline in `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` and the group diff touches no fixture file — Fixable: true
TASK 38: `guardPathsUnmerged` (`.bkit/core/hooks/guardrails-context.js`) counts a folder as unmerged when it holds any unmerged path, so `git checkout --ours -- src/` or `git restore --theirs src/` with `src/a.txt` unmerged and `src/b.txt` carrying unstaged edits skips the work-at-risk check in `rowAtRisk` (`.bkit/core/hooks/guardrails-tiers.js:602-611`) and runs in a feature worktree; git takes a side only for unmerged paths and overwrites `src/b.txt` from the index, so the edit is lost for good. The DONE WHEN keeps the work-at-risk check for the same flags on a path that is not unmerged; `.` is still caught by the `git-checkout-tree` / `git-restore-tree` rows, a named folder is not. Fix: count only exact unmerged file paths (or require every changed path under a folder to be unmerged), and add a folder probe to the test — Fixable: true
TASK 39: `tests/fixtures/guard-tiers/production.json` gained no probe; the DONE WHEN clause "the probes join tests/fixtures/guard-tiers/production.json" is unmet, because `GH_WRITES` and `GH_READS` sit inline in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` and the group diff touches no fixture file — Fixable: true
TASK 40: the new fix text "NEVER write a live hook or permission file through the shell. Ask the user to change it." (`.bkit/core/hooks/guardrails-tiers.js` `classifyShell`) has no `## Hook Text` entry in `.bkit/instructions.md`, so `.bkit/core/engine/tools/instructions-sources.test.ts` `Hook Text › every hook message has an entry and every entry is still emitted` fails (run here: 1 failed, 22 passed) and `pnpm bkit:generate` stops at `instructions:sync`, before `bkit upgrade`, the render snapshots and the graph refresh run; the plan `Documentation Updates` row for `.bkit/instructions.md` requires the hand-kept `## Hook Text` copy to change in the task that changes a hook message. Fix: add a `### guardrails-live-file-write` entry (hook Guardrails, hosts All five, source `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`) beside `### guardrails-ledger-write` — Fixable: true
TASK 40: no `live-file-write` deny on OpenCode: `.bkit/core/.opencode/plugin/bkit-guardrails.js` does not splice `guardrails-shell.js` (its parts are advice, shell-lex, cmd, deny, tiers, read, context, antigravity-hook, retry; the rendered `.opencode/plugin/bkit-guardrails.js` holds 0 `function shellEditTargets` against 1 in `.claude/hooks/bkit-guardrails.cjs`), so `classifyShell` sets `edits` to null there and skips the live-file check; the DONE WHEN asks for the hard deny on all five hosts, and `docs/security.md` § Shell-Edit Inspection and `.bkit/core/.bkit/providers.md` now claim it. The planned test does not catch this: it loads `FETCH_PARTS` (which include `guardrails-shell.js`) for every host label instead of each host real part list. Fix: give the OpenCode guardrails plugin the shell target analysis and prove the deny through the real OpenCode plugin (as `guardrails-parity.integration.test.ts` loads it) — Fixable: true
