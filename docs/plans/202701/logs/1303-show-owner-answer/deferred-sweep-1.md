Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Plan: `docs/plans/202701/1303-show-owner-answer-plan.md`. `plans.ts`, `decisions.ts`, `repo.ts` and the test files named without a folder are in `.bkit/core/engine/commands/workflow/`.

Checks run in this sweep at `fa372f5fb`:

- `pnpm bkit:test:file` on `plans.test.ts`, `decisions.test.ts`, `repo.test.ts`, `workflows.integration.test.ts` and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: 5 files, 946 tests passed, none skipped.
- `bkit check`: exit 0, `0 write(s) would occur`.
- `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, nothing reported.
- `pnpm bkit:check:dist --ref=HEAD`: exit 0.
- Scratch repo with a space in its folder name and a linked worktree whose name holds `$(…)`, a backtick, `"` and `'`: both lines that `plans unreviewed` printed ran with `/bin/sh -c` and no `bkit` on `PATH`, and every argument arrived unchanged.

**Success criteria**

- `Delivered` — `bkit plans unreviewed` prints the standard form and the line runs as printed; the posted comment points to `bkit plans unreviewed`. Source: `plans.ts:431`, `plans.ts:474`, `plans.ts:640`. Tests: `plans.test.ts:509`, `plans.test.ts:655`, `workflows.integration.test.ts:664`. Seen in the scratch run.
- `Delivered` — The places in the plan's table show the standard form, on Codex too. A text search for `bkit decisions apply --by=owner` in the twelve source, prompt and installed files finds nothing, while the known hit `decisions apply --by=owner` is found in the same files. The remaining repo-wide hits are tests, the permission probe in `.bkit/core/engine/install/shell-permissions.ts:582` with its built copy, and `docs/testing.md:970`; the plan lists none of them. The live Codex check passed on `codex-cli 0.179.0` (issue #1303, comment 8284950941), so the `npx bkit` fallback does not apply.
- `Delivered` — A pause in a managed run prints one `Owner command:` on every host. Source: `decisions.ts:670-678`. Test: `decisions.test.ts:11116`.
- `Delivered` — Engine messages say that `--by=owner` goes first. Source: `decisions.ts:2361`, `decisions.ts:2362`, `decisions.ts:2737`. Test: `decisions.test.ts:2742`.
- `Delivered` — The installed copies match their sources (`bkit check`, above).

**Tasks (`DONE WHEN`)**

- `Delivered` — Task 1, ready command and comment pointer: evidence as for the first success criterion. `markdownCodeSpan` is gone from the repo outside `docs/plans/`.
- `Delivered` — Task 2, the other places: `.claude/commands/manage.md:90`, `.cursor/commands/manage.md:86`, `.opencode/commands/manage.md:90`, `.agents/plugins/bkit/skills/manage/SKILL.md:90` and `.agents/skills/manage/SKILL.md:93` carry the planned line. None holds "Write your host" or `` `host` ``. `.bkit/core/workflows/bkit-manage.md` does not exist, so the five files were the right ones to change. `workflow-shape.test.ts` passes and is not in the diff.
- `Delivered` — Task 3, one owner command and the hints: evidence as above. `OWNER_FORM_HOSTS`, `codexForm` and the read of the `host` file are gone, and `.bkit/core/.bkit/workflows.md` no longer describes the file.
- `Delivered` — Task 4, built and installed copies: `bkit check`, `instructions.ts` and `bkit:check:dist`, above.
- `Delivered` — Task 5, one reviewed check for both verbs: `planReviewed` at `plans.ts:538`, called at `plans.ts:730` and `plans.ts:1291`. Tests: `plans.test.ts:776`, `plans.test.ts:805`, `plans.test.ts:821`, `plans.test.ts:837`.
- `Delivered` — Task 6, escaped paths: `escapeDoubleQuoted` at `repo.ts:64`, `path.resolve` at `repo.ts:79`, used at `plans.ts:431`, `decisions.ts:670` and `decisions.ts:671`. Tests: `plans.test.ts:1284`, `decisions.test.ts:11139`, `repo.test.ts:96`. The Claude guard gave a normal, a spaced and an escaped line the same verdict (exit 0, no output), and no guard file is in the diff.
- `Delivered` — Task 7, the same question accepted in another checkout: `takesOff` at `plans.ts:588`. Test: `plans.test.ts:868`.
- `Delivered` — Task 8, a newer waiting pause stays listed: `plans.ts:588-613`. Test: `plans.test.ts:926`.
- `Delivered` — Task 9, an older pause leaves the list: the same function. Tests: `plans.test.ts:943` and the rule table at `plans.test.ts:1145`.
- `Delivered` — "Every existing test name and assertion stays" (Tasks 5 to 9): from the end of group 1 (`d8d074eec`) to `HEAD`, the four changed test files have 709 added lines and 0 removed.

All 16 rows of the plan's `Derived Test Matrix` have their test, and the test-first audit in `build-tests-green-final.md` records each planned test red first, then passed.

## Blocking Deferrals

None

## Test Coverage Review

`bkit branches scan-diff --disabled-tests --base=dev` returned a complete result with 19 hits, all removed assertions. No hit is a disabling marker, and a separate search of the added test lines for `skip`, `todo`, `only`, `skipIf`, `runIf` and `fails` found none. The base is `1dc4a7621`.

Every cited test is enabled and passed in this sweep. Runner entry points: `pnpm bkit:test:file {file}` and `pnpm test`; `pnpm test:integration` for `workflows.integration.test.ts`.

**Approvals used for `Retired`**

- **Q1 B, owner, 26 December 2026** (issue #1303, comment 8086266469; plan § Open Questions, item 1): the posted plan summary comment holds no owner-answer command and no path, and points to `bkit plans unreviewed`. It retires the command in that comment, with its file path, quoting and code span.
- **Q2 A, owner, 1 January 2027** (issue #1303, comment 8280008707; `docs/decisions.jsonl` row `1303-codex-shows-the-standard-owner-answer-form`, `decided.by` owner): Codex shows the same form as every other host. It retires the `npx bkit` form, the two labelled forms and the choice by `host` file. Its condition, the live Codex check, passed (comment 8284950941).

**`decisions.test.ts:11085`, 3 hits** — base test `counts shows the manager command and both owner command forms with the absolute decision file path`, base lines 11058 to 11063. The scanner names a neighbouring test.

- The Codex line exists, holds the file path and is labelled Codex; the other line is labelled Claude → `Retired` by Q2 A. One line serves all hosts now.
- The quoted-path line exists and holds the decision file path → `Preserved` at `decisions.test.ts:11085-11088` (exactly one owner line, in the quoted form, with the path), for the same inputs: no `host` file and an unknown host.

**`decisions.test.ts:11123`, 3 hits** — base test `counts shows only the owner command form for the host the run's host file names`, base lines 11101 to 11103.

- `text.includes(CODEX_FORM)` and the `OTHER_FORM` match for each host → `Retired` by Q2 A. The replacement at `decisions.test.ts:11116` asserts the exact single line for `codex`, `claude`, an unknown host and no `host` file (11130), and no `npx` (11134).
- `text` contains `--by=manager` → `Preserved` at `decisions.test.ts:11081-11084`, which also checks the path and the bkit binary. The base ran it for `codex` and `claude`; `decisions.ts` no longer reads the `host` file (the read at base line 678 is gone), so the host is not an input any more.

**`plans.test.ts:542`, 2 hits** — base test `bkit plans unreviewed prints count and per-plan owner-runnable review commands`, base lines 529 and 530.

- The command contains `bkit decisions apply --by=owner` and `--answer=Q1=A` → `Preserved` at `plans.test.ts:543` and `plans.test.ts:551`, which run the line and compare every argument.

**`plans.test.ts:665`, `:670` and `:794` (twice), 4 hits** — base test `extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile`, base lines 636, 639, 645 and 647.

- `recordLine` is defined → `Preserved` at `plans.test.ts:665`, which checks the exact line.
- The code span around the command → `Retired` by Q1 B.
- The command in the comment parses and its arguments match → `Retired` by Q1 B. `plans.test.ts:666-667` checks that the comment holds no command and no path. The file-path quoting that `plans unreviewed` still uses (`plans.ts:428-430`, unchanged) has its own test at `plans.test.ts:588` with `$(…)` and `"` in the path (651).
- Not blocking: the retired test was the only one with a backtick in the `--file` path of `plans.ts`. A backtick takes the same branch as `$(…)`, because every character outside the list at `plans.ts:411` is single-quoted, and the scratch run with a backtick passed.

**`plans.test.ts:1400`, 1 hit** — base test `bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment`, base line 734.

- The comment holds the repo-relative `--file` → `Retired` by Q1 B. `plans.test.ts:1400-1402` checks the pointer and that neither the path nor the folder is in the comment.

**`plans.test.ts:1451`, `:1463` and `:1477` (twice), 4 hits** — base test `plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative`, base lines 784, 796, 810 and 811.

- The comment holds the repo-relative `--file`, three times → `Retired` by Q1 B. The same three inputs are still accepted and give the pointer line (`plans.test.ts:1451`, `:1463`, `:1477`).
- The comment does not hold `../` and the path → `Preserved` at `plans.test.ts:1478`, which refuses the path in any form.

**`plans.test.ts:1635`, 1 hit** — base test `bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths`, base line 968.

- The comment holds the repo-relative `--file` → `Retired` by Q1 B. The refusal of paths outside the repo is unchanged in the source and in the same test (`plans.test.ts:1563`).

**`workflows.integration.test.ts:711`, 1 hit** — base test `bkit plans summary on a converted plan with missing sections emits not in this plan and review command`, base line 711.

- The comment holds the command → `Retired` by Q1 B. `workflows.integration.test.ts:711-716` checks the pointer, and that no command, decision file path or checkout path is in the comment.

No hit is `Blocked`.

## Exempt Deferrals

**Declared in the plan before the work started**

- **A test that scans the repo for other forms of the command** — § Out of Scope and § Dropped. Dropped by the owner on 1 January 2027 (issue #1303, comment 8276275691). A new line in another form can slip in unnoticed.
- **The guard and its tests** — § Out of Scope. They accept every form and stay as they are.
- **Archived `docs/plans/**` logs, `*.jsonl` ledger rows and `CHANGELOG.md`** — § Out of Scope and § Edge Cases. They are history, not instructions.
- **Lines with `--by=worker` or `--by=manager`** — § Edge Cases and § Alternative Approaches, item 3.
- **Other `bkit` verbs with a bare `bkit`** — § Open Questions, item 4. One form for every verb is a separate, wider decision.
- **The `decisions answers` call on the `Owner answers` line, and mentions of `--by=owner` such as `escalate to --by=owner`** — § Alternative Approaches, item 3. They are other verbs, or do not tell an agent to add the flag.

**Advisory preconditions**

- **`Breaking Changes confirmed` is unticked** — § Human Confirmation. The manager accepted the plan review, and no owner review is recorded (`build-summary.md` § Decisions Taken Without You).
- **Overlap with #1073** — § Open Questions, item 5. Whichever lands second merges `dev` and keeps both changes.
- **Two older decision rows**, `1234-codex-standard-owner-command` and `1300-manager-host-file-picks-owner-command-form` — `build-summary.md` § Landing Notes. The manager supersedes them at the landing.

**Open ledger rows** (`docs/deferrals.jsonl`, by `build-challenge`, 2 January 2027 local time). `bkit ledgers triage` put all 15 rows of this feature in `Exempt` with no test applied and wrote nothing. Ten are open. The keys start with `1303-show-owner-answer-`.

- `challenge-low-claude-commands-manage-md-90-eeb58590` — `low-severity`. The `manage` prompts give no source for `{BKIT}` when no pause is open.
- `challenge-low-bkit-core-engine-commands-workflow-plans-ts-430-427b841f` — `low-severity`. A control character in the bkit path still gives a runnable line.
- `challenge-low-bkit-core-engine-commands-workflow-repo-ts-64-a0f63842` — `low-severity`. A folder name with `!` breaks the pasted line in an interactive shell.
- `challenge-low-bkit-core-engine-commands-workflow-plans-ts-661-2a9f8e74` — `low-severity`. Every accepted plan is checked twice, so the list is slower.
- `challenge-low-bkit-core-engine-commands-workflow-plans-ts-668-08449aaa` — `low-severity`. A `Plan:` line may name a file outside the checkout, another feature's plan or a special file.
- `challenge-low-bkit-core-engine-commands-workflow-plans-ts-579-cafe82d8` — `low-severity`. With bkit installed only in a worktree, the printed line names a bkit that does not exist.
- `plans-unreviewed-missing-plan-line` — `low-severity`. A review without a `Plan:` line is not matched to the plan of its run.
- `plans-unreviewed-accept-hides-stop` — `low-severity`. An `Accept` in one checkout hides a `Stop` in another.
- `plans-unreviewed-older-review-returns` — `low-severity`. An older review comes back when the accepted plan grows later.
- `challenge-out-of-goal-bkit-core-engine-commands-workflow-decisions-ts-2361-6f2741cc` — `out-of-goal`, `MEDIUM`. In a managed run, the hint for a missing `--by` names only `--by=owner`.

**Closed ledger rows, nothing left uncovered**

- `challenge-low-bkit-core-engine-commands-workflow-plans-ts-552-f86c405b` — settled by Task 6 (`repo.test.ts:96`).
- `challenge-low-bkit-core-engine-commands-workflow-repo-ts-65-245d5985` — duplicate of `…-repo-ts-64-a0f63842`.
- `challenge-low-bkit-core-engine-commands-workflow-plans-ts-430-046abe58` — duplicate of `…-plans-ts-430-427b841f`.
- `challenge-out-of-goal-bkit-core-engine-commands-workflow-decisions-ts-2362-07eefcf3` and `…-2362-6f2741cc` — duplicates of `…-decisions-ts-2361-6f2741cc`.

## Lazy Deferrals

None

## Handover Notes

None
