Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- (plan edit) `## 👤 ⚠️ Acceptance Scenario` is incomplete. `### Narrative` reads `⚠️ MISSING` because #1143 is in the idea shape. `### Success Criteria` copies 11 bullets from the issue's idea-shape `Success criteria` list, which breaks the cap of 5 measurable outcomes. The contract takes `Success Criteria` only from a design `Acceptance Scenario`, the issue's change-shape fields, or an audit, so with none of those both fields should read `⚠️ MISSING`. The plan cannot pass Gate 1 until the owner supplies a 1-2 sentence Narrative and either merges the criteria into at most 5 or accepts the 11 as the contract (Q6). Fix: keep the `MISSING` marker, and record the owner's Narrative and criteria choice in the plan. Do not invent either.
- (plan edit) `### Derived Test Matrix` is missing rows for testable behaviours that `### Edge Cases`, the success criteria and `DONE WHEN` fields already state. No task's `TEST FIRST` lands a test for any of these:
  - "Hold-once store unreadable or unwritable → call runs, retry line records `hold: "store-error"`" (Task 1).
  - "Two worktrees append to `retries.jsonl` at once → lines never interleave" (Task 1).
  - "A bkit-manage `active` marker exists but is unreadable → counts as a managed run". Row 162 covers only a marker that exists (Task 5).
  - `git clean -x` / `-X` always counts as at risk (the `git status` assumption, Task 5).
  - "Bare `git push` with an unresolved branch, `--all` / `--mirror` / `--tags` → production" and "`git push origin feat/x` from a branch tracking `main` → refused once". Row 164 names only default-branch pushes, `v*` tags, `gh pr merge` and `gh release delete` (Task 6).
  - The allowed tier's "`bkit [skip ci]` on a code-free commit runs". Q9 B says "the tier test only asserts that the code-free case runs", but no row exists.
  - Success criterion 6, "No guard hook writes a committed file". The Concrete Example outcome also says no committed file changes. Row 191 covers only friction text.
  - Task 12's `DONE WHEN` items "a bad `--since` exits 2" and "the roll-up holds `rollup.lock`", where two concurrent roll-ups must not double count.
  - Task 7's `DONE WHEN` item "`bkit check` … prints `bkit-guard-invalid`". Row 171 tests `readBkitConfig` only, not the `checks/before/repo.ts` advisory.
  - Task 13's `--dry-run writes nothing` and its printed moved-entry summary. The Q-assumption on moved asks relies on that summary.

  Each needs a matrix row with a target file and the task that lands it, plus a `TEST FIRST` entry on that task (Tasks 1, 5 and 6 have room under the 10-test cap).
- (plan edit) Tasks 2, 3, 4 and 10 change verdicts that existing suites assert, and no task scopes those suites. Contract: "A task adding or changing logic names its own tests and fixes broken tests, never leaving tests to a later task."
  - `.bkit/core/engine/install/modules/index.integration.test.ts` has ask-tier tests at lines 1010 ("ASK on `git stash list` … all five hosts"), 1024 ("a lease push ask"), 1041, 1051, 1089 ("bkit tests jump asks … denied on codex"), 1104, 1198-1213 ("ask-tier command"), 1514 and 1716 ("an OpenCode shell fetch asks").
  - `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` has 48 `ask` matches.
  - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` has 5 `ask` matches.

  Only `guardrails-parity.integration.test.ts`, `shell-permissions.test.ts` and `write.test.ts` are named. Fix: add an `UPDATE` line and a `DONE WHEN` pass condition for each suite to the task whose change breaks it. Without that, the group gate fails mid-build on tests no task owns.
- (plan edit) `## Reuse Inventory` has no row for two capabilities that Task 12 and `#### [new] .bkit/core/engine/commands/workflow/guard.ts` introduce:
  - The roll-up's exclusive lock: a new `rollup.lock` created with flag `wx`, removed in `finally`, and "a stale lock older than 60 s reclaimed".
  - The atomic cursor write: `rollup.json` "written atomically (temp file + rename)".

  An existing candidate is `withTargetLock` in `.bkit/core/engine/ledgers/status.ts:1052`, an exclusive `<target>.bkit-lock` with a bounded wait. Its contract says "A holder that does not release in time is never reclaimed", which is the opposite of the plan's 60 s stale reclaim. A `renameSync` temp-write pattern also exists in `.bkit/core/engine/shared/bkit-latest.ts:141`. Each capability needs a row with the searches run and an `EXTEND` decision, or a `NEW` decision that names reason (b) and the broken contract or caller. The row must also justify why stale reclaim is safe when the engine's ledger lock forbids it.

## OPTIONAL

- Q1 A leaves a gap against success criterion 2, "Inside a `/bkit-*` workflow … it never returns `ask`". A workflow that runs in the main checkout itself (for example a `/bkit-ship` step) is classed as a chat, so a production command there would get an ask and hang the run. Q1 states that no workflow step issues production commands, but no test or check enforces this. Consider treating any live lock whose run has the main checkout as its worktree as workflow context, or add a matrix row that proves the gap is unreachable.
- The Open Questions break the plain-English-first rule in places. Q4's first body sentence and Q5's first sentence name `bkit decisions apply --by=owner` and `gh pr merge 42` before saying in plain words what is at stake. Q5 A and Q9 A also lead their option text with identifiers. The titles are plain. The missing part is a plain description of what each option does before naming the command.
- Task 15's `TEST FIRST` reads `n/a — test-only task`. That is not one of the allowed `n/a` categories (docs, config, pure refactor, E2E / `@live` only). Reword it to `n/a — no behaviour change: …`, or have Task 15 pin the matrix's fixture schema with a test that can fail first.
- Task 18 is a 0-test, hand-run task, but its `DONE WHEN` allows code changes: "A permission location that differs from Task 14's is fixed in `host-permissions.ts` with its tests". A logic change there has no planned red test. Split it into a follow-up task with a named test, or make Task 18 surface the difference to the owner.
- Task 5 changes the setup of Task 3's lost-work and chained-form tests ("pass a context with `workAtRisk` stubbed to unknown"). Per the `TEST FIRST` rule, name those Task 3 tests on Task 5's `TEST FIRST` too (Task 5 has room for one more test, so this may need a split).
- Task 10's `DONE WHEN` requires only its five new tests and one `write.test.ts` case. It should also require the full `.bkit/core/engine/install/shell-permissions.test.ts` and `.bkit/core/engine/install/modules/opencode.integration.test.ts` to pass, because the generated deny and ask rows change shape.
- `guardContext` and `workAtRisk` spawn `git rev-parse` and `git status` from inside a PreToolUse hook, on every shell call, with 2 s timeouts.
  - Add a matrix row or `DONE WHEN` bound for the added latency per call.
  - Strip inherited `GIT_DIR` / `GIT_WORK_TREE` / `GIT_INDEX_FILE` before spawning, since a hook run under a leaked `GIT_DIR` would check the wrong repo.
  - Test the stripping.
- The managed-run marker path `<git-common>/bkit-outbox/manage/{PARENT_FID}/active` comes from the #260 design, not from code: no engine file writes it today (no `manage*.ts` under `.bkit/core/engine/commands/`). Record this as an assumption, with what breaks if #1073 picks another path.
- Success criterion 7 names the "matching local and user files of Cursor … and Antigravity". The plan's assumption covers Cursor user-level `~/.cursor/cli-config.json` only, and Antigravity's user preset only. Say explicitly that the repo-local `.cursor/cli.json` is regenerated whole on install, so it needs no migration, and that Antigravity has no repo-local ask file. Otherwise the criterion reads as partly unaddressed.
- After Task 3, the hold-once store in `os.tmpdir()/bkit-antigravity-retry-{uid}` becomes the refusal gate on all five hosts, and a store error lets the command run. Deferral `1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77` (symlink-following, world-readable digests at `antigravity-hook.js:284`) is about this same store. `## Suggested Scope Expansion` lists the related `787-…-gateguard-engine-js-211` row but not this one.
- Task 3 turns the analysis-limit branch into a hard deny. Deferral `967-review-deny-parse-cut-fails-open` (a command cut at 256 KiB, or one past the parse deadline, is judged only up to the cut) is not mentioned. State whether the size and deadline cuts count as "the analysis limit". If they do, the deferral can close.
- Tasks 2 and 10 rewrite the `force-push` row and the OpenCode deny globs. Deferral `1006-make-shell-hooks-challenge-low-bkit-core-engine-install-shell-permissions-ts-373` (`--force-if-includes` hard-denied by broad `--force*` globs) is about the same lines and is not listed. Add a matrix row that decides the `--force-if-includes` tier.

## OUT OF SCOPE

- Close deferral `1006-make-shell-hooks-challenge-low-bkit-core-opencode-plugin-bkit-guardrails-js-45` (OpenCode hold-once cache keeps abandoned holds) as moot at ship, since Task 3 deletes `ocPendingHolds`. The plan's `Suggested Scope Expansion` does not list it.
- Harden the shared hold-once store (owner-only `0700` folder, refuse symlinks and special files, size cap) as its own issue if the owner keeps deferral `1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77` out of this plan.
- A policy for computed program names (`967-review-computed-program-name`): the tier model could treat a computed program name as refused once. This is a separate guard-policy change.
