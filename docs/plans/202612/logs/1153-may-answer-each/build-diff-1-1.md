diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 988c0d77e..4cb860290 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -63,7 +63,7 @@ tools:
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -97,10 +97,10 @@ tools:
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
-   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task (`Gap {N}: {name}` when it has none), and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 995534c71..5285f8d3e 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -67,7 +67,7 @@ tools:
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -97,7 +97,7 @@ tools:
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
-   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index 00cff8fd8..be5cb9b75 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -54,7 +54,7 @@ tools:
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
@@ -87,7 +87,7 @@ tools:
 6. Write the tests one task at a time. For each `TEST FIRST` entry that the task's `TEST EXCEPTION` does not name:
    - Take the import path, symbol names and signatures from the task's `CREATE`, `UPDATE` and `DONE WHEN` lines exactly; the code step builds to those names.
    - For each value the test checks or fakes, read the code that produces it where that code exists, and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`. A fake that differs from what that code returns lets the test pass against code that fails for real.
-   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
index 7e3c688e1..fd7020a75 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
@@ -75,7 +75,7 @@ tools:
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
index 271ee0fea..0ca3feb62 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
@@ -56,7 +56,7 @@ tools:
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Debug on demand:** When an E2E / `@live` failure is still unexplained after local tests and existing evidence, re-run the failing tests against the deployed boundary, not only locally.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md b/.agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
index 51c9df9c8..643024c42 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
@@ -48,7 +48,7 @@ tools:
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
index adb397cd4..a50a1e182 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
@@ -63,7 +63,7 @@ tools:
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.agents/rules.md b/.agents/rules.md
index 078d108db..dab73463d 100644
--- a/.agents/rules.md
+++ b/.agents/rules.md
@@ -82,7 +82,7 @@
 - **Deferred work:** Record each deferral instead of dropping it silently: append one row per deferral to `docs/deferrals.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Every row MUST carry a `reason` from `.bkit/jsonl.md` § Deferral Reason. **If** none fits → finish the work instead.
 - **Discovered bugs:** Record each discovered bug or flaky test (passing only on retry or failing intermittently) instead of dropping it silently: append one row per item to `docs/failures.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-- **Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation; write the body per `.bkit/trackers.md` § Issue shapes.
+- **Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation. Write the body per `.bkit/trackers.md` § Issue shapes. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), the manager may create sub-issues for a child FID bound to that run within the limits of its run-start `manage-permission` grant holding the owner's own words.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
 - **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
 - **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
@@ -98,7 +98,7 @@
 > Full CI/CD matrix: `docs/deployments.md`.
 
 - **Commits:** Commit early and often, without asking for confirmation. Subagents do not commit.
-- **Commit only your files:** Assume other agents are editing the same working tree in parallel. Commit only the files you touched, named explicitly (`git commit -- {paths}`), never whatever is already staged. Use `git add -A`, `git add .` or `git commit -a` only when the whole tree is your task. **If** a file you touched also carries another agent's edits → **STOP** and ask.
+- **Commit only your files:** Assume other agents are editing the same working tree in parallel. Commit only the files you touched, named explicitly (`git commit -- {paths}`), never whatever is already staged. Use `git add -A`, `git add .` or `git commit -a` only when the whole tree is your task. **If** a file you touched also carries another agent's edits → **STOP** and ask. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), the manager may triage parallel-worker overlaps for a child FID bound to that run and escalates foreign human edits to the owner.
 - **Junk files:** Do not stage `.DS_Store`, `*.log`, editor swap files or dependency and build folders (e.g. `node_modules/`).
 - **Commit format:** Write each commit subject as `{type}({FID}): {message}`. With no feature id, put a short topic in the brackets instead (`docs(decisions): {message}`).
 - **Docs commits:** Append `bkit [skip ci]` ONLY to a commit that carries no code.
@@ -122,7 +122,7 @@
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
 - **Test first:** For a behaviour change outside a `/bkit-*` workflow, write or update the test, see it fail (red), then edit the code until it passes (green). Rewording text only an agent reads is not a behaviour change; changing text a program reads (commands, markers, output) is.
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **External context first:** Read `.agents/context.md` before concluding anything about runtime behaviour, CI, or external / upstream causes.
 - **Provider data:** For logs, errors and the database, prefer the enabled `.agents/context.md` context-fetch blocks or the provider's CLI over MCP.
@@ -162,8 +162,8 @@
 
 #### Agent Management
 
-- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
-- **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
+- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+- **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, route Group 2 stops in `.bkit/workflows.md` § Managed-run ask-point authority to the manager under `Decide or ask`, and escalate Group 4 stops to the owner.
 - **Workflows / commands:** Invoke subagents and skills with the host's native delegation and skill tools (Claude `Agent` / `Skill`, Codex `spawn_agent`, Cursor `Task`, OpenCode `subagent` / `skill`, Antigravity `invoke_subagent` / `swarm` and plugin `SKILL.md`), never by a prose request the host may or may not act on. The orchestrator provides context; the subagent executes and writes directly.
 - **Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself.
 
diff --git a/.bkit/core/.agents/rules.md b/.bkit/core/.agents/rules.md
index c0146a30a..bf0bf58f3 100644
--- a/.bkit/core/.agents/rules.md
+++ b/.bkit/core/.agents/rules.md
@@ -82,7 +82,7 @@
 - **Deferred work:** Record each deferral instead of dropping it silently: append one row per deferral to `docs/deferrals.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item. Every row MUST carry a `reason` from `.bkit/jsonl.md` § Deferral Reason. **If** none fits → finish the work instead.
 - **Discovered bugs:** Record each discovered bug or flaky test (passing only on retry or failing intermittently) instead of dropping it silently: append one row per item to `docs/failures.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
-- **Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation; write the body per `.bkit/trackers.md` § Issue shapes.
+- **Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation. Write the body per `.bkit/trackers.md` § Issue shapes. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), the manager may create sub-issues for a child FID bound to that run within the limits of its run-start `manage-permission` grant holding the owner's own words.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
 - **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
 - **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
@@ -98,7 +98,7 @@
 > Full CI/CD matrix: `docs/deployments.md`.
 
 - **Commits:** Commit early and often, without asking for confirmation. Subagents do not commit.
-- **Commit only your files:** Assume other agents are editing the same working tree in parallel. Commit only the files you touched, named explicitly (`git commit -- {paths}`), never whatever is already staged. Use `git add -A`, `git add .` or `git commit -a` only when the whole tree is your task. **If** a file you touched also carries another agent's edits → **STOP** and ask.
+- **Commit only your files:** Assume other agents are editing the same working tree in parallel. Commit only the files you touched, named explicitly (`git commit -- {paths}`), never whatever is already staged. Use `git add -A`, `git add .` or `git commit -a` only when the whole tree is your task. **If** a file you touched also carries another agent's edits → **STOP** and ask. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), the manager may triage parallel-worker overlaps for a child FID bound to that run and escalates foreign human edits to the owner.
 - **Junk files:** Do not stage `.DS_Store`, `*.log`, editor swap files or dependency and build folders (e.g. `node_modules/`).
 - **Commit format:** Write each commit subject as `{type}({FID}): {message}`. With no feature id, put a short topic in the brackets instead (`docs(decisions): {message}`).
 - **Docs commits:** Append `bkit [skip ci]` ONLY to a commit that carries no code.
@@ -122,7 +122,7 @@
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
 - **Test first:** For a behaviour change outside a `/bkit-*` workflow, write or update the test, see it fail (red), then edit the code until it passes (green). Rewording text only an agent reads is not a behaviour change; changing text a program reads (commands, markers, output) is.
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **External context first:** Read `.agents/context.md` before concluding anything about runtime behaviour, CI, or external / upstream causes.
 - **Provider data:** For logs, errors and the database, prefer the enabled `.agents/context.md` context-fetch blocks or the provider's CLI over MCP.
@@ -162,8 +162,8 @@
 
 #### Agent Management
 
-- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
-- **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
+- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+- **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, route Group 2 stops in `.bkit/workflows.md` § Managed-run ask-point authority to the manager under `Decide or ask`, and escalate Group 4 stops to the owner.
 - **Workflows / commands:** Invoke subagents and skills with the host's native delegation and skill tools (Claude `Agent` / `Skill`, Codex `spawn_agent`, Cursor `Task`, OpenCode `subagent` / `skill`, Antigravity `invoke_subagent` / `swarm` and plugin `SKILL.md`), never by a prose request the host may or may not act on. The orchestrator provides context; the subagent executes and writes directly.
 - **Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself.
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d638a63dc..bee6c3eb6 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1025,7 +1025,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
-- **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). Repeated failing tests (`repeatTests`) read every run and are not reset by a decision.
+- **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). In an active managed run, see § Managed-run ask-point authority for manager answers. Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). Repeated failing tests (`repeatTests`) read every run and are not reset by a decision.
 - **Stop:** the owner says stop → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_SHOW` and the decision file, ending with the resume line) → `workflows handover --post` (comment posted, `--push` only when `PUBLISH` is true) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
 #### Ask points
@@ -1067,6 +1067,75 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 
 - **Loop question:** `Q1`, worded so "yes" accepts `recommend`: `Another fix round?` (`Try again`) on `try-again`, else `Decide the items below instead of another fix round?` (`Decide`) when items exist, else `Stop`; items numbered from `Q2`. Every route into the pause sets `PAUSE_QUESTION` — `VERIFY_GAPS` for unfixable gaps, a fix round that changed nothing, or no round left; `TESTS_LOOP` for a failed test round with rounds left and `trend` `stuck` or `worse` (`unknown` goes on to the fix without asking); `CHALLENGE` for challenge tasks no agent can fix, or more findings than one merge takes. It picks the header, the items and the loop question, and resume reads it back from the `Question:` header.
 
+#### Managed-run ask-point authority
+
+Every ask-the-human rule, workflow pause, and prompt confirmation check belongs to one of four authority groups (`1-4`):
+
+- **Group `1` — Already covered:** Existing workflow rules already permit orchestrator action without new wording or a standing grant.
+- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words.
+- **Group `3` — Standing permission:** In an active managed run, the manager acts only within the limits of a run-start `manage-permission` grant holding the owner's own words.
+- **Group `4` — Owner only, always:** The manager presents the decision and recommendation to the owner and waits. No manager answer or standing grant substitutes.
+
+**Active-run boundary and resolution:**
+
+- Group `2` and Group `3` exceptions apply only when `<git-common>/bkit-outbox/manage/*/active` exists and the session is dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`.
+- Standalone `/bkit-*` runs, unrelated ad hoc chats, and stale `active` files never activate Group `2` or Group `3` exceptions.
+- **If** no active managed run covers the session → apply the base rules unchanged.
+- **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
+
+<!-- prettier-ignore -->
+| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |
+| --- | --- | --- | --- | --- | --- |
+| `rule:recommend-do-not-decide` | `.agents/rules.md` § Basic Principles | Leave human choices open, and only an orchestrator settles under `Decide or ask` | `1` | — | Already delegates settlement to orchestrators under `Decide or ask`. |
+| `rule:check-gates-first` | `.agents/rules.md` § Workflows & Process | Verify every item of a gate checklist before moving past it | `1` | — | Mechanical checklist gate that raises no owner question on its own. |
+| `rule:commits` | `.agents/rules.md` § Git, CI & Merges | Commit early and often without asking for confirmation | `1` | — | Already permits commits without asking for confirmation. |
+| `rule:pre-push` | `.agents/rules.md` § Git, CI & Merges | Fix a hook failure locally, or document it and stop | `1` | — | Mechanical hook or gate stop routed through the workflow failure or decision path. |
+| `rule:no-downgrades` | `.agents/rules.md` § Testing & Debugging | Do not downgrade or disable checks, and stop if no other fix works | `1` | — | Technical stop rule routed through `Auto-apply` and the workflow decision path. |
+| `rule:clis-over-dashboards` | `.agents/rules.md` § Testing & Debugging | Check CI, deploy, and provider state with local CLIs instead of asking | `1` | — | Prohibits asking the user when a local CLI provides the answer. |
+| `rule:workflow-pushes` | `.agents/rules.md` § Git, CI & Merges | Assert branch non-empty and run one push when a workflow mandates it | `1` | — | Already covers pushes mandated by a workflow, including managed batch pushes. |
+| `rule:integration-merge` | `.agents/rules.md` § Git, CI & Merges | Feature PR squash-merge into `dev` inside a workflow is pre-approved | `1` | — | Already pre-approved inside workflows for integration-branch merges. |
+| `rule:decide-or-ask` | `.agents/rules.md` § Orchestrator Rules | Rank options by `Decision order` and ask when `ask: true` or reserved | `2` | `decision-answer` or `owner-answer` with `by: manager`, `step`, and `goal`; `directed-*` with `via: manager` for relayed owner words | Lets the manager answer Group 2 decision points as assumptions for a bound child FID while keeping Group 4 owner-only. |
+| `rule:auto-apply` | `.agents/rules.md` § Orchestrator Rules | Follow the step's route or fallback when a rule asks a person or stops | `2` | `decision-answer` or `owner-answer` with `by: manager`, `step`, and `goal` | Routes Group 2 between-step stops for a bound child FID to the manager under `Decide or ask` while escalating Group 4 stops to the owner. |
+| `rule:fix-code-not-gates` | `.agents/rules.md` § Testing & Debugging | Targeted `per-file / per-rule` config opt-out confirmed at a decision pause | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Binds manager confirmation of a targeted opt-out strictly to an active managed run at a decision pause. |
+| `prompt:gate-opt-out-forbidden` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md` | Allow a config opt-out only on a recorded `Fix now` answer with matching `fixTask` | `2` | `decision-answer` with `by` in `owner\|manager` | Accepts `Fix now` answers from `owner\|manager` so workers do not loop refusing manager-approved opt-outs. |
+| `prompt:decision-answers-override` | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md` | Run `bkit decisions answers` and override the default approach from its answers | `2` | `decision-answer` with `by` in `owner\|manager` | Accepts `by` = `owner\|manager` answers so remediation and diagnosis workers follow manager guidance. |
+| `rule:commit-only-your-files` | `.agents/rules.md` § Git, CI & Merges | Stop and ask when a file you touched also carries another agent's edits | `2` | `owner-answer` or `directed-*` with `by: manager` | Lets the manager triage parallel-worker edit overlaps for a bound child FID while escalating foreign human edits to the owner. |
+| `ask:design.grill` | `.bkit/core/workflows/bkit-design.md` § Step 3 — Grill | Interview and draft-acceptance pauses (`owner-pause` `reason=grill` or `draft`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers routine grill and draft turns as assumptions while escalating Group 4 major or scope choices. |
+| `ask:build.verify` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Group verify gap and loop pauses (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers loop routing and `Fix now` as assumptions while verify-gap accepts stay Group 4. |
+| `ask:build.holistic` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Holistic verify gap and loop pauses (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers loop routing and `Fix now` as assumptions while holistic-gap accepts stay Group 4. |
+| `ask:build.challenge` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Challenge finding pauses (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers `Fix now` and `MEDIUM` / `LOW` fixable `Accept` as assumptions while `HIGH`, `CRITICAL`, and unfixable accepts stay Group 4. |
+| `ask:build.tests` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Test loop pause on `stuck` or `worse` trend (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers `Try again` or `Stop` loop routing as an assumption. |
+| `ask:debug.fix` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug fix loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers fix-loop continuation or stop routing as an assumption. |
+| `ask:debug.soak` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug soak loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers soak-loop continuation or stop routing as an assumption. |
+| `ask:ship.merge` | `.bkit/core/workflows/bkit-ship.md` § Merge Gate | Merge-retry allowance pause when limit is used up (`owner-pause` `reason=merge`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers integration-branch merge retries while `main` merges stay Group 4. |
+| `workflow:debug.foreign-path` | `.bkit/core/workflows/bkit-debug.md` § Foreign path | Unexpected dirty path pause (`owner-pause` `reason=foreign-path`) | `2` | `owner-answer` or `directed-*` with `by: manager` | Manager triages parallel-worker dirty paths in a managed run and escalates foreign human edits to the owner. |
+| `workflow:debug.ci-run` | `.bkit/core/workflows/bkit-debug.md` § Step 2 — Worktree Setup | Post-status CI run selection pause (`Q1 — CI run`, `owner-pause` `reason=decision`) | `2` | `owner-answer` with `by: manager` | Manager picks the intended failing CI run for a bound debug worker. |
+| `workflow:startup.pre-status` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Step 1 | Pre-status startup issue or branch disambiguation (`exit 3`, `exit 8`, `exit 9`, `Q1 — Branch`) | `2` | `owner-answer` with `by: manager` once the status log starts | Manager supplies the exact issue or branch reference for a worker it dispatched. |
+| `rule:tracker-issue-creation` | `.agents/rules.md` § Workflows & Process | Suggest issues and create one only after explicit human confirmation | `3` | `manage-permission` with the owner's recorded words and limits | Manager creates sub-issues in an active managed run only within the owner's run-start standing grant, never adding `bkit:auto` unless granted. |
+| `rule:decision-order` | `.agents/rules.md` § Basic Principles | Step 1 reserves major changes, scope changes, and departures from owner decisions to the human | `4` | `owner` | Owner-only scope, major change, and owner-decision authority cannot be delegated. |
+| `rule:smallest-change` | `.agents/rules.md` § Basic Principles | Anything a smallest-change cut leaves out goes to the owner | `4` | `owner` | Dropping requested behaviour or scope requires the owner's explicit decision. |
+| `rule:scope-discipline` | `.agents/rules.md` § Basic Principles | Propose out-of-scope work separately instead of expanding or cutting scope | `4` | `owner` | Scope expansions and scope cuts always belong to the owner. |
+| `rule:major-changes` | `.agents/rules.md` § Basic Principles | Architecture, technology, process, UI/UX, and repo-wide changes always need human confirmation | `4` | `owner` | Major product or architectural changes always require owner approval. |
+| `rule:sensitive-files` | `.agents/rules.md` § Code Changes | Changing CI workflows, release, deploy, infrastructure, access, secrets, or agent guard files requires owner approval | `4` | `owner` | Sensitive files govern security, automation, and guard boundaries and always require concrete owner approval. |
+| `rule:plan-revisions` | `.agents/rules.md` § Workflows & Process | Ask the human to review any revision to tasks, approach, success criteria, test matrix, or scope | `4` | `owner` | Plan contract revisions require the owner to review the revised scope. |
+| `rule:tracker-context-cut` | `.agents/rules.md` § Workflows & Process | Add the context-cut marker only with human confirmation | `4` | `owner` | Dropping prior issue history requires explicit owner approval. |
+| `rule:pushes` | `.agents/rules.md` § Git, CI & Merges | A `main` push asks the owner | `4` | `owner` | Pushing directly to the production branch always belongs to the owner. |
+| `rule:production-merge` | `.agents/rules.md` § Git, CI & Merges | Merging into `main` requires a PR and explicit owner confirmation | `4` | `owner` | Production releases always require explicit owner confirmation. |
+| `rule:check-secrets-first` | `.agents/rules.md` § Testing & Debugging | Ask only when a required secret, token, or env var is unset | `4` | `owner` | Only the owner can supply or authorize missing credentials. |
+| `rule:project-rules-confirm` | `.agents/rules.md` § Project Rules | Any repository-specific rule below the managed block that asks for human confirmation | `4` | `owner` | Project-local confirmation rules fail closed to owner-only authority. |
+| `workflow:ship.confirm-assumed` | `.bkit/core/workflows/bkit-ship.md` § Confirm Assumed Items | Confirm assumed accepts before shipping (`owner-pause` `reason=assumed`) | `4` | `owner` | Confirming an assumed accept always belongs to the owner and defers to the owner's confirm list. |
+| `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
+| `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
+| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits | `4` | `owner` | Unapproved sensitive-file changes during build always require explicit owner approval. |
+| `workflow:build.check-harm` | `.bkit/core/workflows/bkit-build.md` § Step 11 — Build Challenge | `CHECK_HARM` hard-blocker pause before running a potentially harmful challenge validation check | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
+| `workflow:build.unsettled` | `.bkit/core/workflows/bkit-build.md` § Step 15 — Summary | `UNSETTLED` hard-blocker pause when unsettled `HIGH` / `CRITICAL` challenge findings remain at summary | `4` | `owner` | Proceeding past unsettled high-severity challenge findings always requires the owner. |
+| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `4` | `owner` | Editing a sensitive file during debugging always requires explicit owner approval. |
+| `workflow:post-summary.open-questions` | `.bkit/core/workflows/bkit-design.md` § Step 12, `bkit-plan.md` § Step 8 | Post-summary open-question answers recorded in `docs/decisions.jsonl` as owner decisions | `4` | `owner` | Only the owner may supply owner-attributed answers written to the decision ledger. |
+| `prompt:plan-confirmation-boxes` | `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans must never be ticked by an agent | `4` | `owner` | Plan acceptance checkboxes record owner sign-off and belong exclusively to the owner. |
+| `prompt:owner-decision-immutability` | `.bkit/core/prompts/bkit-utility-update-decisions.md` | Departing from or rewriting an owner-confirmed decision ledger entry | `4` | `owner` | Changing an owner-confirmed decision always requires the owner's explicit approval. |
+| `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Block any task or fix editing a sensitive file not approved in the plan or decision record | `4` | `owner` | Subagents must never edit an unapproved sensitive file without explicit owner approval. |
+| `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
+
 ### `/bkit-debug` — 11 steps
 
 **Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch. With `[repro]`, write a failing test before remediation, including when CI already supplies the failure.
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
new file mode 100644
index 000000000..548069b35
--- /dev/null
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -0,0 +1,761 @@
+/**
+ * Managed-run ask-point authority parity audit.
+ *
+ * Enforces bi-directional parity across the canonical four-group table in
+ * `.bkit/core/.bkit/workflows.md`, its rendered mirror `.bkit/workflows.md`,
+ * `ASK_POINTS` in `settings.ts`, workflow waits/pauses, rules in
+ * `.bkit/core/.agents/rules.md` / `.agents/rules.md`, and prompt clauses in
+ * `.bkit/core/prompts/*.md` and `.bkit/instructions.md`.
+ */
+
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { describe, expect, it } from "vitest";
+
+import { ASK_POINTS } from "../../shared/settings";
+import { catalogSection, parseRuleEntries, ruleBullets } from "../../tools/instructions-sources";
+
+const REPO_ROOT = path.resolve(__dirname, "../../../../..");
+const CORE_WORKFLOWS_DOC = ".bkit/core/.bkit/workflows.md";
+const RENDERED_WORKFLOWS_DOC = ".bkit/workflows.md";
+const CORE_RULES_DOC = ".bkit/core/.agents/rules.md";
+const RENDERED_RULES_DOC = ".agents/rules.md";
+const INSTRUCTIONS_DOC = ".bkit/instructions.md";
+const WORKFLOWS_DIR = ".bkit/core/workflows";
+const PROMPTS_DIR = ".bkit/core/prompts";
+const AUTHORITY_HEADING = "Managed-run ask-point authority";
+
+/** Lockstep literal verified against `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`. */
+const PRE_STATUS_WAIT = "end turn → wait for the answer; no status file yet";
+
+const EXPECTED_HEADERS = [
+  "Point",
+  "Location",
+  "Current Wording / Trigger",
+  "Group",
+  "Managed-Run Attribution",
+  "Why",
+] as const;
+
+const VALID_GROUPS = new Set(["1", "2", "3", "4"]);
+
+/** Consumer-clean prose guards for the shipped canonical table. */
+const ISSUE_REF_RE = /(^|[^A-Za-z0-9`{])#[0-9]{2,}/;
+const LEGACY_LEDGER_RE = /\b(?:KN|DE|EC|SP)-[0-9]+\b/;
+const INTERNAL_LEDGER_KEY_RE = /\b1153-[a-z0-9-]+\b/;
+const REPO_ONLY_REF_RE = /\bbkit migrations\b|\bbkit:text:ceiling\b/;
+const BARE_RECOMMENDED_NONE_RE = /\bRecommended:\s*none\s*$/;
+
+/** Synthetic consumer fail-closed key exempt from `.bkit/instructions.md` `## Rules` lookup. */
+const SYNTHETIC_RULE_KEY = "rule:project-rules-confirm";
+
+/** Detects ask/confirm/human/owner/approval/STOP phrasing in `.bkit/core/.agents/rules.md`. */
+const ASK_BEARING_RULE_RE =
+  /\b(?:asks?|asking|confirm(?:ation|ed|ing)?|human|owner|approv(?:al|ed|e))\b/i;
+const STOP_KEYWORD_RE = /\bSTOP\b/;
+
+/** Content-guarded non-ask rules that mention ask/confirm/approval words outside human asks. */
+const NON_ASK_RULE_ALLOWLIST: Readonly<Record<string, { guard: RegExp; reason: string }>> = {
+  "fetched-text": {
+    guard: /\b(?:human|owner|confirm(?:ation|ed)?|approv(?:al|ed|e))\b|\bSTOP\b/i,
+    reason: "asks a web fetch tool for short per-topic quote questions, never a human",
+  },
+  skills: {
+    guard: /\b(?:ask|asks|asking|human|owner|confirm(?:ation|ed)?)\b|\bSTOP\b/i,
+    reason: "references existing workflow, testing and approval rules without raising a new ask",
+  },
+  "verify-symbols-first": {
+    guard: /\b(?:ask|asks|asking|human|owner|approv(?:al|ed|e))\b|\bSTOP\b/i,
+    reason: "confirms symbol existence in code or docs, never by asking a human",
+  },
+  "recovery-precedence": {
+    guard: /\b(?:ask|asks|asking|human|owner|confirm(?:ation|ed)?)\b|\bSTOP\b/i,
+    reason: "prohibits recovery from granting approval without introducing a human ask",
+  },
+  "other-parallel-agents": {
+    guard: /\b(?:ask|asks|asking|human|owner|confirm(?:ation|ed)?|approv(?:al|ed|e))\b|\bSTOP\b/i,
+    reason: "forbids touching another parallel agent's changes without asking",
+  },
+  "new-worktree": {
+    guard: /\b(?:ask|asks|asking|human|owner|confirm(?:ation|ed)?|approv(?:al|ed|e))\b|\bSTOP\b/i,
+    reason: "defines worktree setup and forbids --force removal without raising a human ask",
+  },
+};
+
+/** Manager-delegation tokens forbidden on Group 4 rules and prompt clauses. */
+const GROUP4_DELEGATION_RE =
+  /\b(?:manager|orchestrator|standing permission|run-start grant|managed run|manage-permission)\b/i;
+
+/** Approved Group 4 `TEST EXCEPTION` phrase permitted alongside owner-only enforcement. */
+const PERMITTED_TEST_EXCEPTION_PHRASE = "build orchestrator after the owner approves it";
+
+interface AuthorityRow {
+  line: number;
+  point: string;
+  location: string;
+  trigger: string;
+  group: string;
+  attribution: string;
+  why: string;
+  cells: string[];
+}
+
+interface AuthorityDiagnostic {
+  file: string;
+  point: string;
+  invariant: string;
+  recovery: string;
+  line?: number;
+  detail?: string;
+}
+
+const readRepo = (rel: string): string => fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+
+const stripBackticks = (cell: string): string => cell.trim().replace(/^`+|`+$/g, "");
+
+/**
+ * Split one markdown table line into cells on unescaped `|` characters,
+ * unescaping `\|` to `|` and preserving literal `—`.
+ */
+function splitEscapedPipeRow(line: string): string[] {
+  const trimmed = line.trim();
+  const inner = trimmed.replace(/^\|/, "").replace(/(?<!\\)\|$/, "");
+  const cells: string[] = [];
+  let current = "";
+  for (let i = 0; i < inner.length; i++) {
+    const ch = inner[i]!;
+    if (ch === "\\" && inner[i + 1] === "|") {
+      current += "|";
+      i++;
+    } else if (ch === "|") {
+      cells.push(current.trim());
+      current = "";
+    } else {
+      current += ch;
+    }
+  }
+  cells.push(current.trim());
+  return cells;
+}
+
+/**
+ * Parse the markdown table inside `#### Managed-run ask-point authority` of `md`.
+ * Returns exact heading/line diagnostics when the section or table is missing or malformed.
+ */
+function parseAuthorityTable(
+  md: string,
+  file: string,
+): {
+  section: string | undefined;
+  header: string[];
+  rows: AuthorityRow[];
+  diagnostics: AuthorityDiagnostic[];
+} {
+  const diagnostics: AuthorityDiagnostic[] = [];
+  const section = catalogSection(md, AUTHORITY_HEADING);
+  if (section === undefined) {
+    diagnostics.push({
+      file,
+      point: "<section>",
+      invariant: `missing heading "#### ${AUTHORITY_HEADING}"`,
+      recovery: `Add "#### ${AUTHORITY_HEADING}" with the canonical six-column table to ${file}.`,
+    });
+    return { section, header: [], rows: [], diagnostics };
+  }
+
+  const allLines = md.split("\n");
+  const headingIndex = allLines.findIndex(
+    (l) => /^#{1,6} /.test(l) && l.replace(/^#+ /, "") === AUTHORITY_HEADING,
+  );
+  let bodyStartIdx = headingIndex >= 0 ? headingIndex + 1 : 0;
+  while (bodyStartIdx < allLines.length && allLines[bodyStartIdx]!.trim() === "") {
+    bodyStartIdx++;
+  }
+  const sectionLines = section.split("\n");
+  const firstBodyLine = bodyStartIdx + 1;
+
+  const tableLines: { line: number; cells: string[] }[] = [];
+  for (let i = 0; i < sectionLines.length; i++) {
+    const raw = sectionLines[i]!;
+    if (!raw.trim().startsWith("|")) continue;
+    const cells = splitEscapedPipeRow(raw);
+    if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue;
+    tableLines.push({ line: firstBodyLine + i, cells });
+  }
+
+  if (tableLines.length < 2) {
+    diagnostics.push({
+      file,
+      point: "<table-missing>",
+      invariant: `no markdown table rows found under "#### ${AUTHORITY_HEADING}"`,
+      line: headingIndex >= 0 ? headingIndex + 1 : undefined,
+      recovery: `Add the six-column canonical ask-point authority table under "#### ${AUTHORITY_HEADING}" in ${file}.`,
+    });
+    return { section, header: tableLines[0]?.cells ?? [], rows: [], diagnostics };
+  }
+
+  const header = tableLines[0]!.cells;
+  const rows: AuthorityRow[] = tableLines.slice(1).map(({ line, cells }) => ({
+    line,
+    point: stripBackticks(cells[0] ?? ""),
+    location: cells[1] ?? "",
+    trigger: cells[2] ?? "",
+    group: stripBackticks(cells[3] ?? ""),
+    attribution: cells[4] ?? "",
+    why: cells[5] ?? "",
+    cells,
+  }));
+
+  return { section, header, rows, diagnostics };
+}
+
+/** Validate table structure, unique keys, valid groups, and consumer-clean prose. */
+function validateAuthorityTable(md: string, file: string): AuthorityDiagnostic[] {
+  const { header, rows, diagnostics } = parseAuthorityTable(md, file);
+  if (diagnostics.length > 0) return diagnostics;
+
+  if (
+    header.length !== EXPECTED_HEADERS.length ||
+    EXPECTED_HEADERS.some((h, i) => header[i] !== h)
+  ) {
+    diagnostics.push({
+      file,
+      point: "<header>",
+      invariant: `expected six-column header ${EXPECTED_HEADERS.join(" | ")}, got ${header.join(" | ")}`,
+      recovery: `Align the table header in ${file} to ${EXPECTED_HEADERS.join(" | ")}.`,
+    });
+  }
+
+  const seen = new Set<string>();
+  for (const row of rows) {
+    if (row.cells.length !== EXPECTED_HEADERS.length) {
+      diagnostics.push({
+        file,
+        point: row.point || "<empty>",
+        line: row.line,
+        invariant: `expected ${EXPECTED_HEADERS.length} columns, got ${row.cells.length}`,
+        recovery: `Fix column count or escape literal pipes with \\| on line ${row.line} of ${file}.`,
+      });
+    }
+    if (!row.point) {
+      diagnostics.push({
+        file,
+        point: "<empty>",
+        line: row.line,
+        invariant: "empty Point key",
+        recovery: `Assign a namespaced Point key on line ${row.line} of ${file}.`,
+      });
+    } else if (seen.has(row.point)) {
+      diagnostics.push({
+        file,
+        point: row.point,
+        line: row.line,
+        invariant: "duplicate Point key",
+        recovery: `Remove or rename the duplicate Point key ${row.point} in ${file}.`,
+      });
+    } else {
+      seen.add(row.point);
+    }
+
+    if (!VALID_GROUPS.has(row.group)) {
+      diagnostics.push({
+        file,
+        point: row.point || "<empty>",
+        line: row.line,
+        invariant: `invalid Group "${row.group}" (expected 1, 2, 3, or 4)`,
+        recovery: `Set Group to 1, 2, 3, or 4 for ${row.point} in ${file}.`,
+      });
+    }
+
+    for (const [colIdx, cell] of row.cells.entries()) {
+      const colName = EXPECTED_HEADERS[colIdx] ?? `col#${colIdx + 1}`;
+      if (ISSUE_REF_RE.test(cell)) {
+        diagnostics.push({
+          file,
+          point: row.point,
+          line: row.line,
+          invariant: `leaked tracker issue reference in ${colName}`,
+          detail: cell,
+          recovery: `Remove #NNNN references from shipped table row ${row.point} in ${file}.`,
+        });
+      }
+      if (LEGACY_LEDGER_RE.test(cell) || INTERNAL_LEDGER_KEY_RE.test(cell)) {
+        diagnostics.push({
+          file,
+          point: row.point,
+          line: row.line,
+          invariant: `leaked internal ledger key in ${colName}`,
+          detail: cell,
+          recovery: `Remove internal ledger keys from shipped table row ${row.point} in ${file}.`,
+        });
+      }
+      if (REPO_ONLY_REF_RE.test(cell)) {
+        diagnostics.push({
+          file,
+          point: row.point,
+          line: row.line,
+          invariant: `leaked bkit-repo-only rule or script in ${colName}`,
+          detail: cell,
+          recovery: `Move repo-only classifications out of shipped ${file} into docs/decisions.jsonl.`,
+        });
+      }
+      if (BARE_RECOMMENDED_NONE_RE.test(cell)) {
+        diagnostics.push({
+          file,
+          point: row.point,
+          line: row.line,
+          invariant: `bare "Recommended: none" tail in ${colName}`,
+          detail: cell,
+          recovery: `Rephrase ${colName} for ${row.point} without a bare "Recommended: none" tail.`,
+        });
+      }
+    }
+  }
+
+  return diagnostics;
+}
+
+/** Check a Group 4 rule or prompt passage for forbidden manager delegation wording. */
+function findGroup4DelegationViolations(
+  entries: readonly { file: string; point: string; text: string; permitTestException?: boolean }[],
+): AuthorityDiagnostic[] {
+  const diagnostics: AuthorityDiagnostic[] = [];
+  for (const entry of entries) {
+    const scrubbed = entry.permitTestException
+      ? entry.text.replaceAll(PERMITTED_TEST_EXCEPTION_PHRASE, "")
+      : entry.text;
+    const match = GROUP4_DELEGATION_RE.exec(scrubbed);
+    if (match) {
+      diagnostics.push({
+        file: entry.file,
+        point: entry.point,
+        invariant: `Group 4 surface delegates authority via "${match[0]}"`,
+        detail: entry.text.trim().slice(0, 160),
+        recovery: `Keep ${entry.point} strictly owner-only in ${entry.file} with no manager delegation.`,
+      });
+    }
+  }
+  return diagnostics;
+}
+
+function rulesById(rulesMd: string): Map<string, string> {
+  const entries = parseRuleEntries(readRepo(INSTRUCTIONS_DOC));
+  const bullets = ruleBullets(rulesMd);
+  expect(bullets.length, "rules.md bullet count matches instructions.md ## Rules").toBe(
+    entries.length,
+  );
+  return new Map(entries.map((entry, idx) => [entry.name, bullets[idx]!]));
+}
+
+function hasBuildSensitiveFileRow(rows: readonly AuthorityRow[]): boolean {
+  return rows.some(
+    (r) =>
+      r.group === "4" &&
+      /bkit-build\.md/i.test(r.location) &&
+      /sensitive[- ]files?/i.test(`${r.point} ${r.trigger}`),
+  );
+}
+
+function hasSensitiveFilePromptRow(rows: readonly AuthorityRow[]): boolean {
+  return rows.some(
+    (r) =>
+      r.group === "4" &&
+      r.point.startsWith("prompt:") &&
+      /sensitive[- ]file/i.test(`${r.point} ${r.location} ${r.trigger}`),
+  );
+}
+
+function findInvalidRuleRows(
+  rows: readonly AuthorityRow[],
+  entryIds: ReadonlySet<string>,
+): string[] {
+  return rows
+    .filter((row) => row.point.startsWith("rule:") && row.point !== SYNTHETIC_RULE_KEY)
+    .filter((row) => !entryIds.has(row.point.slice("rule:".length)))
+    .map((row) => row.point);
+}
+
+function findUnclassifiedAskRules(
+  coreRules: ReadonlyMap<string, string>,
+  byPoint: ReadonlyMap<string, AuthorityRow>,
+): string[] {
+  return [...coreRules.entries()]
+    .filter(([, bullet]) => ASK_BEARING_RULE_RE.test(bullet) || STOP_KEYWORD_RE.test(bullet))
+    .filter(([ruleId]) => !byPoint.has(`rule:${ruleId}`) && !(ruleId in NON_ASK_RULE_ALLOWLIST))
+    .map(([ruleId]) => `rule:${ruleId}`);
+}
+
+function group4RuleRowsFrom(rows: readonly AuthorityRow[]): AuthorityRow[] {
+  return rows.filter(
+    (r) => r.group === "4" && r.point.startsWith("rule:") && r.point !== SYNTHETIC_RULE_KEY,
+  );
+}
+
+function findSensitiveFileBlockedLine(content: string): string | undefined {
+  return content.split("\n").find((l) => l.includes("Sensitive files:") && l.includes("BLOCKED"));
+}
+
+describe("managed-run ask-point authority", () => {
+  it("canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose", () => {
+    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
+    const diagnostics = validateAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
+    expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);
+
+    const { rows } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
+    const byGroup = {
+      "1": rows.filter((r) => r.group === "1"),
+      "2": rows.filter((r) => r.group === "2"),
+      "3": rows.filter((r) => r.group === "3"),
+      "4": rows.filter((r) => r.group === "4"),
+    };
+
+    expect(byGroup["1"]).toHaveLength(8);
+    expect(byGroup["2"]).toHaveLength(17);
+    expect(byGroup["3"]).toHaveLength(1);
+    expect(byGroup["4"].length).toBeGreaterThanOrEqual(20);
+
+    const byPoint = new Map(rows.map((r) => [r.point, r]));
+    expect(byPoint.has("rule:ci-edits")).toBe(false);
+    expect(byPoint.get("rule:sensitive-files")?.group).toBe("4");
+    expect(byPoint.get("rule:commits")?.attribution).toBe("—");
+
+    // Verify escaped pipe and literal em-dash preservation plus structured diagnostics on malformed rows.
+    const synthetic = [
+      `#### ${AUTHORITY_HEADING}`,
+      "",
+      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
+      "| --- | --- | --- | --- | --- | --- |",
+      "| `rule:good` | `.agents/rules.md` | Uses `a \\| b` trigger | `1` | — | Clean prose. |",
+      "| `rule:good` | `.agents/rules.md` | Duplicate key with #1153 and bkit:text:ceiling | `5` | `owner` | Leaky row. |",
+    ].join("\n");
+    const parsedSynthetic = parseAuthorityTable(synthetic, "synthetic.md");
+    expect(parsedSynthetic.rows[0]?.trigger).toBe("Uses `a | b` trigger");
+    expect(parsedSynthetic.rows[0]?.attribution).toBe("—");
+
+    const syntheticDiags = validateAuthorityTable(synthetic, "synthetic.md");
+    expect(syntheticDiags.map((d) => d.invariant)).toEqual(
+      expect.arrayContaining([
+        "duplicate Point key",
+        'invalid Group "5" (expected 1, 2, 3, or 4)',
+        "leaked tracker issue reference in Current Wording / Trigger",
+        "leaked bkit-repo-only rule or script in Current Wording / Trigger",
+      ]),
+    );
+    for (const diag of syntheticDiags) {
+      expect(diag.file).toBe("synthetic.md");
+      expect(diag.point).toBe("rule:good");
+      expect(diag.recovery.length).toBeGreaterThan(10);
+    }
+  });
+
+  it("every ASK_POINTS entry and workflow wait maps to a classified row", () => {
+    const ownerWaitSource = readRepo(".bkit/core/engine/audits/workflows/owner-wait-rows.test.ts");
+    expect(ownerWaitSource).toContain(`const PRE_STATUS_WAIT = "${PRE_STATUS_WAIT}";`);
+
+    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
+    const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
+    expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);
+
+    const byPoint = new Map(rows.map((r) => [r.point, r]));
+
+    for (const point of ASK_POINTS) {
+      const key = `ask:${point}`;
+      expect(byPoint.get(key)?.group, `missing or misclassified ${key}`).toBe("2");
+    }
+
+    // Required Group 2 non-ASK_POINTS workflow waits (including Q1=A and Q2=A).
+    expect(byPoint.get("workflow:debug.foreign-path")?.group).toBe("2");
+    expect(byPoint.get("workflow:debug.ci-run")?.group).toBe("2");
+    expect(byPoint.get("workflow:startup.pre-status")?.group).toBe("2");
+
+    // Required Group 4 workflow waits and stops.
+    expect(byPoint.get("workflow:ship.confirm-assumed")?.group).toBe("4");
+    expect(byPoint.get("workflow:build.test-exception")?.group).toBe("4");
+    expect(byPoint.get("workflow:build.hard-blocker-accept")?.group).toBe("4");
+    expect(byPoint.get("workflow:post-summary.open-questions")?.group).toBe("4");
+    expect(byPoint.get("workflow:debug.sensitive-file")?.group).toBe("4");
+
+    // Verify landed build sensitive-file, CHECK_HARM, UNSETTLED, and sensitive-file prompt clauses are classified Group 4.
+    const group4Rows = rows.filter((r) => r.group === "4");
+    const hasGroup4Row = (predicate: (r: AuthorityRow) => boolean) => group4Rows.some(predicate);
+    expect(
+      hasBuildSensitiveFileRow(rows),
+      "bkit-build.md Sensitive files Decision Pause items must have a Group 4 row",
+    ).toBe(true);
+    expect(
+      hasGroup4Row((r) => /CHECK_HARM/i.test(`${r.point} ${r.location} ${r.trigger}`)),
+      "bkit-build.md CHECK_HARM hard-blocker pause must have a Group 4 row",
+    ).toBe(true);
+    expect(
+      hasGroup4Row((r) => /UNSETTLED/i.test(`${r.point} ${r.location} ${r.trigger}`)),
+      "bkit-build.md UNSETTLED hard-blocker pause must have a Group 4 row",
+    ).toBe(true);
+    expect(
+      hasSensitiveFilePromptRow(rows),
+      "sensitive-file prompt clauses must have Group 4 row(s)",
+    ).toBe(true);
+
+    // Scan live workflow files to ensure every wait/pause site corresponds to the mapped rows above.
+    const workflowFiles = fs
+      .readdirSync(path.join(REPO_ROOT, WORKFLOWS_DIR))
+      .filter((f) => f.endsWith(".md"))
+      .sort();
+    const knownReasons = new Set([
+      "decision",
+      "grill",
+      "draft",
+      "loop",
+      "foreign-path",
+      "assumed",
+      "merge",
+    ]);
+    const workflowContents = workflowFiles.map((file) => ({
+      file,
+      content: readRepo(path.posix.join(WORKFLOWS_DIR, file)),
+    }));
+    const observedReasons = new Set(
+      workflowContents.flatMap(({ content }) =>
+        [...content.matchAll(/--workflow=\w+ --type=owner-pause --field=reason=([\w-]+)/g)].map(
+          (m) => m[1]!,
+        ),
+      ),
+    );
+    const preStatusWorkflows = workflowContents
+      .filter(({ content }) => content.includes(PRE_STATUS_WAIT))
+      .map(({ file }) => file);
+
+    expect([...observedReasons].filter((r) => !knownReasons.has(r))).toEqual([]);
+    expect(readRepo(`${WORKFLOWS_DIR}/bkit-design.md`)).toContain("reason=draft");
+    expect(readRepo(`${WORKFLOWS_DIR}/bkit-debug.md`)).toContain("**Q1 — CI run:**");
+    expect(readRepo(`${WORKFLOWS_DIR}/bkit-debug.md`)).toContain("**Q1 — Sensitive file:**");
+    expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain("`PAUSE_QUESTION` = `UNPROVEN`");
+    expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain("`PAUSE_QUESTION` = `CHECK_HARM`");
+    expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain("`PAUSE_QUESTION` = `UNSETTLED`");
+    expect(readRepo(`${WORKFLOWS_DIR}/bkit-design.md`)).toContain("answered by owner:");
+    expect(readRepo(`${WORKFLOWS_DIR}/bkit-plan.md`)).toContain("answered by owner:");
+    expect(preStatusWorkflows).toEqual([
+      "bkit-build.md",
+      "bkit-debug.md",
+      "bkit-design.md",
+      "bkit-plan.md",
+      "bkit-ship.md",
+    ]);
+  });
+
+  it("every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist", () => {
+    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
+    const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
+    expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);
+
+    const ruleEntries = parseRuleEntries(readRepo(INSTRUCTIONS_DOC));
+    const entryIds = new Set(ruleEntries.map((e) => e.name));
+    const coreRules = rulesById(readRepo(CORE_RULES_DOC));
+    const byPoint = new Map(rows.map((r) => [r.point, r]));
+
+    // Every rule:* row in the table must exist in instructions.md ## Rules, except the synthetic consumer fail-closed key.
+    expect(byPoint.get(SYNTHETIC_RULE_KEY)?.group).toBe("4");
+    expect(entryIds.has(SYNTHETIC_RULE_KEY.slice("rule:".length))).toBe(false);
+    expect(byPoint.get("rule:commit-only-your-files")?.group).toBe("2");
+    expect(byPoint.get("rule:sensitive-files")?.group).toBe("4");
+
+    expect(findInvalidRuleRows(rows, entryIds)).toEqual([]);
+
+    // Every ask-bearing bullet in .bkit/core/.agents/rules.md must be classified or explicitly allowlisted.
+    expect(findUnclassifiedAskRules(coreRules, byPoint)).toEqual([]);
+
+    // Every non-ask allowlist entry must exist and pass its content guard.
+    for (const [ruleId, { guard, reason }] of Object.entries(NON_ASK_RULE_ALLOWLIST)) {
+      const bullet = coreRules.get(ruleId);
+      expect(bullet, `allowlisted rule "${ruleId}" missing from rules.md`).toBeDefined();
+      expect(
+        guard.test(bullet!),
+        `allowlisted non-ask rule "${ruleId}" (${reason}) gained ask/confirm wording: ${bullet}`,
+      ).toBe(false);
+    }
+  });
+
+  it("rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table", () => {
+    const coreParsed = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
+    const renderedParsed = parseAuthorityTable(
+      readRepo(RENDERED_WORKFLOWS_DOC),
+      RENDERED_WORKFLOWS_DOC,
+    );
+
+    expect(coreParsed.diagnostics, JSON.stringify(coreParsed.diagnostics, null, 2)).toEqual([]);
+    expect(renderedParsed.diagnostics, JSON.stringify(renderedParsed.diagnostics, null, 2)).toEqual(
+      [],
+    );
+    expect(renderedParsed.rows.length).toBeGreaterThan(0);
+    expect(renderedParsed.rows.map((r) => r.cells)).toEqual(coreParsed.rows.map((r) => r.cells));
+    expect(renderedParsed.section).toBe(coreParsed.section);
+  });
+
+  it("Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager", () => {
+    const renderedRules = rulesById(readRepo(RENDERED_RULES_DOC));
+
+    for (const ruleId of [
+      "decide-or-ask",
+      "auto-apply",
+      "tracker-issue-creation",
+      "commit-only-your-files",
+    ]) {
+      const bullet = renderedRules.get(ruleId);
+      expect(bullet, `missing rule "${ruleId}" in ${RENDERED_RULES_DOC}`).toBeDefined();
+      expect(bullet, `${ruleId} must reference active managed-run marker`).toContain(
+        "bkit-outbox/manage/*/active",
+      );
+      expect(bullet, `${ruleId} must bind exception to a registered child FID`).toMatch(
+        /child FID|bound to/i,
+      );
+    }
+
+    const fixCodeRule = renderedRules.get("fix-code-not-gates");
+    expect(fixCodeRule).toBeDefined();
+    expect(fixCodeRule).toContain("in an active managed run");
+    expect(fixCodeRule).toContain("per-file / per-rule");
+
+    for (const prompt of [
+      "bkit-build-plan-tasks.md",
+      "bkit-build-plan-tests.md",
+      "bkit-build-plan-gaps-remediate.md",
+    ]) {
+      const lines = readRepo(`${PROMPTS_DIR}/${prompt}`).split("\n");
+      const optOutLine = lines.find((l) => l.includes("Add an opt-out only when"));
+      expect(optOutLine, `missing gate-opt-out-forbidden line in ${prompt}`).toBeDefined();
+      expect(optOutLine, `${prompt} opt-out clause must accept owner|manager`).toContain(
+        "by `owner|manager`",
+      );
+    }
+
+    for (const prompt of ["bkit-build-plan-gaps-remediate.md", "bkit-debug-failure-diagnose.md"]) {
+      const lines = readRepo(`${PROMPTS_DIR}/${prompt}`).split("\n");
+      const overrideLine = lines.find((l) =>
+        l.includes("run `bkit decisions answers --file=<it>`"),
+      );
+      expect(overrideLine, `missing decision-record-owner-words line in ${prompt}`).toBeDefined();
+      expect(overrideLine, `${prompt} decision-record clause must accept owner|manager`).toContain(
+        "`by` = `owner|manager`",
+      );
+    }
+  });
+
+  it("Group 4 rules and prompts never delegate authority to the manager", () => {
+    const renderedParsed = parseAuthorityTable(
+      readRepo(RENDERED_WORKFLOWS_DOC),
+      RENDERED_WORKFLOWS_DOC,
+    );
+    expect(renderedParsed.diagnostics, JSON.stringify(renderedParsed.diagnostics, null, 2)).toEqual(
+      [],
+    );
+
+    const group4RuleRows = group4RuleRowsFrom(renderedParsed.rows);
+    expect(group4RuleRows.length).toBeGreaterThanOrEqual(10);
+    expect(group4RuleRows.map((r) => r.point)).toContain("rule:sensitive-files");
+
+    const renderedRules = rulesById(readRepo(RENDERED_RULES_DOC));
+    const surfaces: {
+      file: string;
+      point: string;
+      text: string;
+      permitTestException?: boolean;
+    }[] = [];
+
+    for (const row of group4RuleRows) {
+      const ruleId = row.point.slice("rule:".length);
+      const bullet = renderedRules.get(ruleId);
+      expect(bullet, `missing Group 4 rule "${ruleId}" in ${RENDERED_RULES_DOC}`).toBeDefined();
+      surfaces.push({ file: RENDERED_RULES_DOC, point: row.point, text: bullet! });
+    }
+
+    // Targeted Group 4 prompt clauses: TEST EXCEPTION, confirmation boxes, owner decision immutability, sensitive files.
+    for (const prompt of [
+      "bkit-build-plan-tasks.md",
+      "bkit-build-plan-tests.md",
+      "bkit-plan-generate.md",
+      "bkit-plan-update.md",
+    ]) {
+      const file = `${PROMPTS_DIR}/${prompt}`;
+      const line = readRepo(file)
+        .split("\n")
+        .find((l) => l.startsWith("- **TEST EXCEPTION:**"));
+      expect(line, `missing TEST EXCEPTION clause in ${file}`).toBeDefined();
+      surfaces.push({
+        file,
+        point: "workflow:build.test-exception",
+        text: line!,
+        permitTestException: true,
+      });
+    }
+
+    for (const prompt of ["bkit-plan-generate.md", "bkit-plan-update.md"]) {
+      const file = `${PROMPTS_DIR}/${prompt}`;
+      const line = readRepo(file)
+        .split("\n")
+        .find((l) => /human-confirmation (?:boxes|checkbox)/i.test(l));
+      expect(line, `missing human-confirmation checkbox clause in ${file}`).toBeDefined();
+      surfaces.push({ file, point: "prompt:plan-confirmation-boxes", text: line! });
+    }
+
+    const updateDecisionsFile = `${PROMPTS_DIR}/bkit-utility-update-decisions.md`;
+    const immutabilityLine = readRepo(updateDecisionsFile)
+      .split("\n")
+      .find((l) => l.includes("`decided.by` `owner`"));
+    expect(
+      immutabilityLine,
+      `missing owner immutability line in ${updateDecisionsFile}`,
+    ).toBeDefined();
+    surfaces.push({
+      file: updateDecisionsFile,
+      point: "prompt:owner-decision-immutability",
+      text: immutabilityLine!,
+    });
+
+    for (const prompt of [
+      "bkit-build-plan-tasks.md",
+      "bkit-build-plan-gaps-remediate.md",
+      "bkit-build-plan-tests.md",
+      "bkit-debug-failure-remediate.md",
+      "bkit-debug-failure-reproduce.md",
+      "bkit-debug-failure-soak.md",
+    ]) {
+      const file = `${PROMPTS_DIR}/${prompt}`;
+      const blockedLine = findSensitiveFileBlockedLine(readRepo(file));
+      expect(blockedLine, `missing sensitive-file-blocked line in ${file}`).toBeDefined();
+      surfaces.push({ file, point: "prompt:sensitive-file-blocked", text: blockedLine! });
+    }
+
+    for (const prompt of ["bkit-build-plan-tasks.md", "bkit-build-plan-gaps-remediate.md"]) {
+      const file = `${PROMPTS_DIR}/${prompt}`;
+      const fixNowLine = readRepo(file)
+        .split("\n")
+        .find((l) => l.includes("Proceed only when `bkit decisions answers`"));
+      expect(fixNowLine, `missing sensitive-file-fix-now line in ${file}`).toBeDefined();
+      expect(fixNowLine, `${file} sensitive-file-fix-now must stay owner-only`).toContain(
+        "by `owner`",
+      );
+      expect(fixNowLine, `${file} sensitive-file-fix-now must not allow manager`).not.toContain(
+        "owner|manager",
+      );
+      surfaces.push({ file, point: "prompt:sensitive-file-fix-now", text: fixNowLine! });
+    }
+
+    const violations = findGroup4DelegationViolations(surfaces);
+    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
+
+    // Red-proof the negative check with a synthetic Group 4 delegation fixture.
+    const syntheticViolations = findGroup4DelegationViolations([
+      {
+        file: RENDERED_RULES_DOC,
+        point: "rule:sensitive-files",
+        text: "**Sensitive files:** Change one only with the owner or manager in an active managed run.",
+      },
+    ]);
+    expect(syntheticViolations).toHaveLength(1);
+    expect(syntheticViolations[0]).toMatchObject({
+      file: RENDERED_RULES_DOC,
+      point: "rule:sensitive-files",
+      invariant: expect.stringContaining("delegates authority"),
+      recovery: expect.stringContaining("strictly owner-only"),
+    });
+  });
+});
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 36013e1de..e7b94fa4b 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -64,7 +64,7 @@ maxTurns: 100
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -98,10 +98,10 @@ maxTurns: 100
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
-   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task (`Gap {N}: {name}` when it has none), and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index 2e34322f0..ff88b6fc7 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -68,7 +68,7 @@ maxTurns: 100
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -98,7 +98,7 @@ maxTurns: 100
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
-   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index c0c1818a2..01a2e7525 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -55,7 +55,7 @@ maxTurns: 100
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
@@ -88,7 +88,7 @@ maxTurns: 100
 6. Write the tests one task at a time. For each `TEST FIRST` entry that the task's `TEST EXCEPTION` does not name:
    - Take the import path, symbol names and signatures from the task's `CREATE`, `UPDATE` and `DONE WHEN` lines exactly; the code step builds to those names.
    - For each value the test checks or fakes, read the code that produces it where that code exists, and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`. A fake that differs from what that code returns lets the test pass against code that fails for real.
-   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
diff --git a/.bkit/core/prompts/bkit-debug-failure-diagnose.md b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
index 425503ab4..1c304bb92 100644
--- a/.bkit/core/prompts/bkit-debug-failure-diagnose.md
+++ b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
@@ -76,7 +76,7 @@ maxTurns: 200
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
diff --git a/.bkit/core/prompts/bkit-debug-failure-remediate.md b/.bkit/core/prompts/bkit-debug-failure-remediate.md
index 507381a63..1031c92bd 100644
--- a/.bkit/core/prompts/bkit-debug-failure-remediate.md
+++ b/.bkit/core/prompts/bkit-debug-failure-remediate.md
@@ -57,7 +57,7 @@ maxTurns: 200
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Debug on demand:** When an E2E / `@live` failure is still unexplained after local tests and existing evidence, re-run the failing tests against the deployed boundary, not only locally.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.bkit/core/prompts/bkit-debug-failure-reproduce.md b/.bkit/core/prompts/bkit-debug-failure-reproduce.md
index ad31052aa..66b2ea348 100644
--- a/.bkit/core/prompts/bkit-debug-failure-reproduce.md
+++ b/.bkit/core/prompts/bkit-debug-failure-reproduce.md
@@ -49,7 +49,7 @@ maxTurns: 200
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.bkit/core/prompts/bkit-debug-failure-soak.md b/.bkit/core/prompts/bkit-debug-failure-soak.md
index 221b98aec..b703a2556 100644
--- a/.bkit/core/prompts/bkit-debug-failure-soak.md
+++ b/.bkit/core/prompts/bkit-debug-failure-soak.md
@@ -64,7 +64,7 @@ maxTurns: 200
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index de6e0d7b9..314cc233c 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -169,3 +169,4 @@
 {"schema":3,"ts":1797389996292,"kind":"friction","key":"steps-finish-unmarked-confidence/build-challenge","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"all build-challenge findings omitted Confidence","description":"`bkit steps finish` saw 9 finding(s) in build-challenge with no **Confidence:** field; all defaulted to likely.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2c02fe0a5392f60016d383bde5e2372082eedad0"},"recurrenceCount":3,"lastConfirmed":1797389996292}
 {"schema":3,"ts":1797408990268,"kind":"friction","key":"steps-finish-unmarked-confidence/build-challenge","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"all build-challenge findings omitted Confidence","description":"`bkit steps finish` saw 9 finding(s) in build-challenge with no **Confidence:** field; all defaulted to likely.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2c02fe0a5392f60016d383bde5e2372082eedad0"},"recurrenceCount":4,"lastConfirmed":1797408990268}
 {"schema":3,"ts":1797412200604,"kind":"friction","key":"steps-finish-unmarked-confidence/build-challenge","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"all build-challenge findings omitted Confidence","description":"`bkit steps finish` saw 9 finding(s) in build-challenge with no **Confidence:** field; all defaulted to likely.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2c02fe0a5392f60016d383bde5e2372082eedad0"},"recurrenceCount":5,"lastConfirmed":1797412200604}
+{"schema":3,"ts":1797417288214,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":18,"lastConfirmed":1797417288214}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 0c4522cd8..24a1fced9 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1037,10 +1037,11 @@ Clause section lines:
   - specialised: `bkit-audit-architecture`, `bkit-audit-deferrals`, `bkit-audit-dependencies`, `bkit-audit-failures`, `bkit-audit-gates`, `bkit-audit-issues`, `bkit-audit-reliability`
 
 ```text
-**Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation; write the body per `.bkit/trackers.md` § Issue shapes.
+**Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation. Write the body per `.bkit/trackers.md` § Issue shapes. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), the manager may create sub-issues for a child FID bound to that run within the limits of its run-start `manage-permission` grant holding the owner's own words.
 ```
 
 ```retired
+**Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation; write the body per `.bkit/trackers.md` § Issue shapes.
 **Tracker issue creation:** NEVER create issues yourself; ONLY suggest them, and create one ONLY after explicit human confirmation; write the body per `.bkit/trackers.md` § Issue shapes.
 **Tracker issue creation:** NEVER create issues yourself; ONLY suggest; create ONLY after explicit human confirmation; body per `.bkit/trackers.md` § Issue shapes.
 ```
@@ -1266,6 +1267,10 @@ Clause section lines:
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
 
 ```text
+**Commit only your files:** Assume other agents are editing the same working tree in parallel. Commit only the files you touched, named explicitly (`git commit -- {paths}`), never whatever is already staged. Use `git add -A`, `git add .` or `git commit -a` only when the whole tree is your task. **If** a file you touched also carries another agent's edits → **STOP** and ask. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), the manager may triage parallel-worker overlaps for a child FID bound to that run and escalates foreign human edits to the owner.
+```
+
+```retired
 **Commit only your files:** Assume other agents are editing the same working tree in parallel. Commit only the files you touched, named explicitly (`git commit -- {paths}`), never whatever is already staged. Use `git add -A`, `git add .` or `git commit -a` only when the whole tree is your task. **If** a file you touched also carries another agent's edits → **STOP** and ask.
 ```
 
@@ -1603,10 +1608,11 @@ Clause section lines:
   - condensed: `gateguard-gate-config`
 
 ```text
-**Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+**Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 ```
 
 ```retired
+**Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
 **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, made after explicit human confirmation.
 **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, made after explicit human confirmation. Inside `/bkit-*` workflows, where confirmation is unavailable, record the block per your own blocker contract and continue, without authorising the opt-out yourself.
 **Fix code not gates:** NEVER make gates (anything a `bkit:gate:*` script runs) pass by weakening them; do not use type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. ALWAYS fix root causes. If a config change is genuinely warranted, use ONLY a targeted per-file / per-rule opt-out, and ONLY after explicit human confirmation. Inside `/bkit-*` workflows, where confirmation is unavailable, record the block per your own blocker contract and continue; NEVER self-authorize the opt-out.
@@ -2123,14 +2129,22 @@ Clause section lines:
 ### decide-or-ask
 
 - rule: Orchestrator Rules › Agent Management
+- refs:
+  - `.bkit/workflows.md` § Managed-run ask-point authority
 
 ```text
+**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+```
+
+```retired
 **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
 ```
 
 ### auto-apply
 
 - rule: Orchestrator Rules › Agent Management
+- refs:
+  - `.bkit/workflows.md` § Managed-run ask-point authority
 - workflow:
   - specialised: `bkit-design`
   - cites: all
@@ -2138,10 +2152,11 @@ Clause section lines:
   - specialised: `bkit-audit-red-team`
 
 ```text
-**Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
+**Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, route Group 2 stops in `.bkit/workflows.md` § Managed-run ask-point authority to the manager under `Decide or ask`, and escalate Group 4 stops to the owner.
 ```
 
 ```retired
+**Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
 **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, pick the option you recommend and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
 **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** there is a single recommended option → document it and proceed.
 **Auto-apply:** NEVER request human confirmation between procedure steps, except at a workflow's named decision points. **If** there is a single recommended option → document it and proceed.
@@ -4323,10 +4338,11 @@ Set `Strategy` in **Create** with `Edit` to the `Strategy` value from Context. T
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`
 
 ```text
-**If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this {{scope}}.
+**If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this {{scope}}.
 ```
 
 ```retired
+**If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this {{scope}}.
 **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the strategy's default angle in this {{scope}}.
 **If** a decision record is supplied → follow the owner's words on its `Decision:` lines in this {{scope}}; they override the strategy's default angle.
 ```
@@ -9232,6 +9248,10 @@ When the turn cap is near, stop after the current task's log line and set this v
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`
 
 ```text
+Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
+```
+
+```retired
 Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
 ```
 
@@ -11711,7 +11731,7 @@ Give it that name as one literal string, not a name built when the tests run (a
 `HANDOVER` = at least one planned test has neither a `WROTE`, `PASSES` nor `BLOCKED` log entry, whether or not another ended `BLOCKED`. When the turn cap is near, stop after the current task's log line and set this verdict. The caller re-runs with a fresh brief.
 `FAIL` = every planned test has a `WROTE`, `PASSES` or `BLOCKED` log entry, and at least one ends `BLOCKED` with no later `WROTE` or `PASSES`.
 **If** the brief's `Planned tests taken over from earlier tasks` section names the test → an earlier task wrote it, and this task's change makes it wrong. Rewrite that test case so it asserts this task's behaviour and fails until this task's code exists; you may remove or change its old expectations. The engine records it `taken-over`.
-[no-downgrades; fix-code-not-gates] **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+[no-downgrades; fix-code-not-gates] **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
 **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry.
 ```
 
diff --git a/.bkit/version b/.bkit/version
index 1dafb4436..ec0df3df5 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -20,12 +20,12 @@
     ".claude/agents/bkit-build-challenge-1.md": "168b26ef7433cebd45a850d4aa0b0e17556ca4bc8d50cea3558722ad0531e126",
     ".claude/agents/bkit-build-challenge-2.md": "4e15a829190e5cd03f01c0e3796c35e8159689807c19a1bb0edb4bcca0ebe6a7",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "9e29d4b7f3cc9d33450502ff38bfcdcf9b0b2b7602f93a8645899bca37678d6b",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "eb55f0e053a944f02591f86b58a6b8b7913a0a4f78883e64cf4dff3e028e045e",
     ".claude/agents/bkit-build-plan-verify.md": "bc6d320a48ecb10280dc63f604a19f630eec498e372cdf36986458513844e618",
     ".claude/agents/bkit-debug-abort-handover.md": "fd799f1108449bd77c2373432f5d0761a86d99c00c55c58e9cb6af0eec3b584c",
-    ".claude/agents/bkit-debug-failure-diagnose.md": "23a3ab8a6a9965ac86db42229bb098f127ad3a68490dc8b313976b611b440af3",
-    ".claude/agents/bkit-debug-failure-remediate.md": "d00b5d041d1bcc50600b201c3cb3c8788d89bab820ac79d2ee7a070661841674",
-    ".claude/agents/bkit-debug-failure-soak.md": "b154823559f21322e87651e55dba828418569285b95009530e049cb001954456",
+    ".claude/agents/bkit-debug-failure-diagnose.md": "47b9291a12577884bc964814ceac8b120932648f7a891d04251b69ed764718b3",
+    ".claude/agents/bkit-debug-failure-remediate.md": "36636a233fd1478183c5b93498c1ee3055b8e20da4524f5db26128cc7cf0ffb2",
+    ".claude/agents/bkit-debug-failure-soak.md": "6a5b5d20e7bb700d6136e5c02252352b42693bc693aa121a3feb716e05d191af",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "57ed62758268d126118312511ca5ffa546d0d230056bd4c3db11b00cf4f25971",
     ".claude/agents/bkit-design-brainstorm-ideate-2.md": "677c8d1e0fa1886ab3f676b0a247d5b755967f0e0a79b5cb9c0c27f118cb2b2d",
     ".claude/agents/bkit-design-brainstorm-ideate-3.md": "638545c118487cb43371e46027a70478460b6bf5709d6d612153a4ac4529699d",
@@ -52,12 +52,12 @@
     ".cursor/agents/bkit-build-challenge-1.md": "3c414f02f3493baabe04ddc48c8b44f0d86b1a8d5ccdea4d15a66a0286eb7f15",
     ".cursor/agents/bkit-build-challenge-2.md": "e5abf222c4b73cd1735d87dde10308fb3d3611dd7b4b7627d9289020a165907f",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "6eff245715756b310cabf2821b1ea49c77665a59a8848d1feb01e05a141f8977",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "4e57751d7b6fb6d4653dce968f3c52a1db47056d5c9d6fc1b0ed7887b3803bbf",
     ".cursor/agents/bkit-build-plan-verify.md": "554ec8b3fc684ffb85647931c0f0776f9f91ebe6c794d80e7ca0e3fe903c1b69",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
-    ".cursor/agents/bkit-debug-failure-diagnose.md": "2ba46c415816c4092deb301d69d630b3ecb0c17600685289ba5273d8c1d94ee4",
-    ".cursor/agents/bkit-debug-failure-remediate.md": "defe87ef65d71550e36aaa6c0098a8aeb69a2a0cf151e1bc3a080e7bd4a1778a",
-    ".cursor/agents/bkit-debug-failure-soak.md": "010b2ca498fd0a3e581fa46d88d0c4878fb5ac3b554d037e5fd4b487705407d0",
+    ".cursor/agents/bkit-debug-failure-diagnose.md": "b98d2a383b92c94e657daf1983e0c99c1d72c12a96cf76225721f6d486de58d8",
+    ".cursor/agents/bkit-debug-failure-remediate.md": "8940c84b1e5aafb41e6efcd605aa4d71c2ff60912738d096ec21c1b155a4ea3d",
+    ".cursor/agents/bkit-debug-failure-soak.md": "b6ab9f58807a5d964a4840b30a21e0500515813b51d06647f3acb933ead7ba1c",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "820b2164e38e2fc2b9f2c036a2331b80037190cac58d49d917740e1e146f87fb",
     ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "ae446b856f6719785348b74431a3879d89c0983f77daf65c1a727f3a0ded24ac",
     ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "a6f7b0f2096ad2bc359f7af22b8f1b6b8428fcadf2e56107a9cb69ec262807b2",
@@ -78,12 +78,12 @@
     ".opencode/agents/bkit-build-challenge-1.md": "2402b6cdccbc813be5413a10f99ef7408b9dca77b3a68dbe2a1573fa340e1847",
     ".opencode/agents/bkit-build-challenge-2.md": "eb6dc5b31035155649ba5b61a0b24669f739d957634bbf3f00c1f3a0c95dbdd8",
     ".opencode/agents/bkit-build-install-skills.md": "0708da65441cd8554bf20b19bdcdb7dd81efd95346ec9a8721b52a33d4b2378a",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "4db66b9e9a835d1b6139a5d418e67166245ee4524a2554e25ab520c3116de414",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "05ea1bc0b1fa7a792f0886361421e683f9b9732f5c4760fee790a2b5e9d0d493",
     ".opencode/agents/bkit-build-plan-verify.md": "fc889d21fa6860b28571a770119d2b124439ccb4f4b849d2f14b36810b9702e8",
     ".opencode/agents/bkit-debug-abort-handover.md": "f5d90be4963227448c06d2175ed6c47f679382d63d27412da48bb61a4a94b614",
-    ".opencode/agents/bkit-debug-failure-diagnose.md": "203c0210d889a6fbc8ec6791d216d4ba80debe68ab55d2fc4f686aee98a1b846",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "f5ddfde2fdecfa524637e033f0872b6a3b3ab7b825e674cae1ed8ff820fc9330",
-    ".opencode/agents/bkit-debug-failure-soak.md": "37b47912e0976722294f41f792ad05e4963d263819c0afb401fc806588ba786a",
+    ".opencode/agents/bkit-debug-failure-diagnose.md": "90cededcca3a56c063ffb864727868043760aa30b8da2c24980da765c2213de3",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "4a2cba0b8fd59932dc6c6cfa911926c32e10045713cb3d87a99bd79e78ef4f93",
+    ".opencode/agents/bkit-debug-failure-soak.md": "212dce076c9b751ce6a0d5ecd96fc1ec5dcbcdf58c03a42e796eb8c5a3fafcf7",
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "e338f8529b446b0ace1f4d202bcdce814f0facf0a458f0bc0f3a80382d2f3942",
     ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "af8bedbb6d5246c11f0eda0a461200fcf5352a6175af7592355a55dc56c29f1f",
     ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "08391209d40eec6f23aea35ce2da797388cc7a13f024a444fbb061989a03eba7",
@@ -118,12 +118,12 @@
     ".codex/agents/bkit-build-challenge-2.toml": "14adf844aed88d66880702fa6aa81797069305f6a1c7aa48d6f44790b2190e8c",
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
     ".codex/agents/bkit-build-plan-current.toml": "fde8333e3cda4683d13f7f11c2545271ebd8b73211fa815738e8d870ad7efbf4",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "09e0eebae9109826106efd079b1158d4661af61a275bef5083f8b5aeb58e2e5f",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "8c24251909a4714168ecd6ef4ea7a7276d95a745d8026a64a65fd07b8156a73c",
     ".codex/agents/bkit-build-plan-verify.toml": "d05afc996c26c59c76f6a042f404e51254bef61b651eb4d9ed4113fb2f04295e",
     ".codex/agents/bkit-debug-abort-handover.toml": "e5a376dec4472fc8b856e7e45c3fb0061e5f0afa3ffb12d5c6bfe27889555241",
-    ".codex/agents/bkit-debug-failure-diagnose.toml": "1110dadf6be7d903c1987471faa17547f51fe9362ce51331527c12becf7f3cf1",
-    ".codex/agents/bkit-debug-failure-remediate.toml": "637089e05bc9b87e07b3ec725a75dadbe450724757ee1e03a4f1274db35493b4",
-    ".codex/agents/bkit-debug-failure-soak.toml": "b9137ff25581fb7ff57f5b97d9c2cd192a47ed68d70b734a759fc038552cf533",
+    ".codex/agents/bkit-debug-failure-diagnose.toml": "3fae10f3bbe65be8c68741d496202521d1bbf01b203b42d6fe620c8507786b29",
+    ".codex/agents/bkit-debug-failure-remediate.toml": "145530fcb291443fd9d6e1060fbbbf99d23f0c19c12e2be89642af66fd571902",
+    ".codex/agents/bkit-debug-failure-soak.toml": "b16399d2c41ce282c71b09b6bc544e92aa1bfe2ed2822bb6141d90cd7d936f01",
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "60e0e11d0a6b3dab492ad811a2b0239060537201092bbd392d80ac9904e2e4ae",
     ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "45f4f84b0ac159fe0537b09b061bbfc4ad8c4129fe05894d2e6c141cbae70917",
     ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "96cbdb1409feb2ce2300f145628c3a385a6eef48323d3bb26084f69ed2eb515e",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "aea9167ad26c0d8066060e2e6d7de6c2b6c6911d773a22c92d282210726400fb",
     ".bkit/prompts.md": "12f05b6653bba37c0f8fe9d68b5c6fd95bd025dfba8f4a00c98c85d141913e75",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "72bbc21b0928a4259f3f2323296f6b895353179856d6c0e6b0a905463a05def6",
+    ".bkit/workflows.md": "0c2f9d85462b8f67461d898b922cc4fefdb5a3c7da46a272c0999cc7a9e13f88",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
@@ -230,10 +230,10 @@
     ".opencode/plugin/bkit-readguard.js": "3d96c54c72de91d99b8526e8d8e65792374f5bef94702a9889cdaf316463638e",
     ".codex/hooks/bkit-readguard.cjs": "8eee344a3ba6b73ceedbc846b80883645a9a08715d3461233ff496f57c0d9b89",
     ".bkit/pipeline.md": "cc04369a562ca5fe7e04589dd959e37ab98fd44ea7604b188f5ccda71912ecb7",
-    ".claude/agents/bkit-debug-failure-reproduce.md": "dd3b307c3dbdf26ed33918b745acc7c5089dedadae824c156b38708fe3bec7dc",
-    ".cursor/agents/bkit-debug-failure-reproduce.md": "9455f84214ad1d667fbc6ab260ef125245d58b4380396605e35f62690e921523",
-    ".opencode/agents/bkit-debug-failure-reproduce.md": "d600f745aee38b7a0808230b9e2a3ee27f665f9764450dbb7a1ded0253035dff",
-    ".codex/agents/bkit-debug-failure-reproduce.toml": "5b9ff7851c587c41f97da1f836ca6bfa69fa898b0d0340c22fb89ebd40dde4cc",
+    ".claude/agents/bkit-debug-failure-reproduce.md": "009a67bd94c23c95e3491a83ffb27a870d91c35faa29e88d90ebbce8a44bf41b",
+    ".cursor/agents/bkit-debug-failure-reproduce.md": "0463b44cbb1c1d0bd53f1a99d43f3c8a753ab4a89aec0f6747d061bf560eadf8",
+    ".opencode/agents/bkit-debug-failure-reproduce.md": "ce81b6b3d096bcbe6386200bde21b4e399b916e434d6e026e2e23cf74ea8aa04",
+    ".codex/agents/bkit-debug-failure-reproduce.toml": "bf2e6533023febbb560d49223b5b95f9e35d03688f2257e1c399f2c797fa4fdc",
     ".bkit/allowlist.json": "a7bcca1006307208f5abd00c56ecedfa38cb6ed8908c867ee6f8f9f08bfaba8f",
     ".claude/agents/bkit-utility-update-tracker.md": "d41b5b08c41eee5d459fcd03e54b4b9452872299e82aff603d8b82fc9dcbdb1f",
     ".cursor/agents/bkit-utility-update-tracker.md": "518b8eb8be9b5d28e2d7ec79f91a1fd243713fed19cd31b8f8b7e7bff01d8925",
@@ -252,14 +252,14 @@
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "5eaedd216d96f7955db333b4263d3c2a1294091179823a0c55e556536a6bcc7c",
-    ".claude/agents/bkit-build-plan-tests.md": "5f3f9db02e91e72cdfbc4342500cb92abd914c6fc0235aa9b98c3643f8f272af",
-    ".cursor/agents/bkit-build-plan-tests.md": "c220c1a3f0080e07a1e83e94c25776e17aed5ceaeac22abb44b3090c1f44b33a",
-    ".opencode/agents/bkit-build-plan-tests.md": "96dae278e37d0dba00ca8cb2d7adfc735b57b94e1d8851f0e47ba1d39451868c",
-    ".codex/agents/bkit-build-plan-tests.toml": "a938439d1be1bee1c2addae31c2925930733b258595f1052b305f341c038a1d4",
-    ".claude/agents/bkit-build-plan-tasks.md": "54260a6cd5ce7c3471ecc24c618268937787011b4c36cd748645b7ecda5a8897",
-    ".cursor/agents/bkit-build-plan-tasks.md": "dbe63f1d5c7cf6d5089067a500690d0fc253d5780b822a223aaaec37164b35a9",
-    ".opencode/agents/bkit-build-plan-tasks.md": "6bc96d208b0f164b2e36f7d55d83a549fc5a2e2dd9abb9a7b196d34b0df02e24",
-    ".codex/agents/bkit-build-plan-tasks.toml": "b7405079df5a9400c94d9689f7894398308d356fef0033223d50969fa0e5af4c",
+    ".claude/agents/bkit-build-plan-tests.md": "e0ff3b76a455b986d7092fa02121d1ed7b29a5ea3dd73235612fd087db199886",
+    ".cursor/agents/bkit-build-plan-tests.md": "efc111bd3ab04e92161185bc70ec7e39b0a1dca1d34d3eee7612831a25739255",
+    ".opencode/agents/bkit-build-plan-tests.md": "0a6db050668b0678a692e4d54f9354cbad450613ec4ad399778f7382f85d05df",
+    ".codex/agents/bkit-build-plan-tests.toml": "0ebccb960f7e2c30889ad070ec655784c11440ae3e3f35d6a03ae485a623dfbf",
+    ".claude/agents/bkit-build-plan-tasks.md": "b2d789884086af331b1bd06a10e120a5cbe29eb18da0376ed27d1df7e460d6da",
+    ".cursor/agents/bkit-build-plan-tasks.md": "ff495d65122b7bc0552dc2133313ef5247b00dc1f2e5836a0f43c6699ce48fbe",
+    ".opencode/agents/bkit-build-plan-tasks.md": "eb9d5b50c34dba62f3f872c6708285813d2932536b06b6a6bf82ed906bd2d590",
+    ".codex/agents/bkit-build-plan-tasks.toml": "b8637f1099991ee334d34ae66bc02aa81bb0ff1da27e9fe69a40e237599508b4",
     ".opencode/plugin/bkit-guardrails.js": "bc064fed735b3a00afa63c29752a546cfd5c160277dc2aedb9ec1788de3240de",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 213fd2d1b..8093ee412 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1025,7 +1025,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
-- **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). Repeated failing tests (`repeatTests`) read every run and are not reset by a decision.
+- **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). In an active managed run, see § Managed-run ask-point authority for manager answers. Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). Repeated failing tests (`repeatTests`) read every run and are not reset by a decision.
 - **Stop:** the owner says stop → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_SHOW` and the decision file, ending with the resume line) → `workflows handover --post` (comment posted, `--push` only when `PUBLISH` is true) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
 #### Ask points
@@ -1067,6 +1067,75 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 
 - **Loop question:** `Q1`, worded so "yes" accepts `recommend`: `Another fix round?` (`Try again`) on `try-again`, else `Decide the items below instead of another fix round?` (`Decide`) when items exist, else `Stop`; items numbered from `Q2`. Every route into the pause sets `PAUSE_QUESTION` — `VERIFY_GAPS` for unfixable gaps, a fix round that changed nothing, or no round left; `TESTS_LOOP` for a failed test round with rounds left and `trend` `stuck` or `worse` (`unknown` goes on to the fix without asking); `CHALLENGE` for challenge tasks no agent can fix, or more findings than one merge takes. It picks the header, the items and the loop question, and resume reads it back from the `Question:` header.
 
+#### Managed-run ask-point authority
+
+Every ask-the-human rule, workflow pause, and prompt confirmation check belongs to one of four authority groups (`1-4`):
+
+- **Group `1` — Already covered:** Existing workflow rules already permit orchestrator action without new wording or a standing grant.
+- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words.
+- **Group `3` — Standing permission:** In an active managed run, the manager acts only within the limits of a run-start `manage-permission` grant holding the owner's own words.
+- **Group `4` — Owner only, always:** The manager presents the decision and recommendation to the owner and waits. No manager answer or standing grant substitutes.
+
+**Active-run boundary and resolution:**
+
+- Group `2` and Group `3` exceptions apply only when `<git-common>/bkit-outbox/manage/*/active` exists and the session is dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`.
+- Standalone `/bkit-*` runs, unrelated ad hoc chats, and stale `active` files never activate Group `2` or Group `3` exceptions.
+- **If** no active managed run covers the session → apply the base rules unchanged.
+- **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
+
+<!-- prettier-ignore -->
+| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |
+| --- | --- | --- | --- | --- | --- |
+| `rule:recommend-do-not-decide` | `.agents/rules.md` § Basic Principles | Leave human choices open, and only an orchestrator settles under `Decide or ask` | `1` | — | Already delegates settlement to orchestrators under `Decide or ask`. |
+| `rule:check-gates-first` | `.agents/rules.md` § Workflows & Process | Verify every item of a gate checklist before moving past it | `1` | — | Mechanical checklist gate that raises no owner question on its own. |
+| `rule:commits` | `.agents/rules.md` § Git, CI & Merges | Commit early and often without asking for confirmation | `1` | — | Already permits commits without asking for confirmation. |
+| `rule:pre-push` | `.agents/rules.md` § Git, CI & Merges | Fix a hook failure locally, or document it and stop | `1` | — | Mechanical hook or gate stop routed through the workflow failure or decision path. |
+| `rule:no-downgrades` | `.agents/rules.md` § Testing & Debugging | Do not downgrade or disable checks, and stop if no other fix works | `1` | — | Technical stop rule routed through `Auto-apply` and the workflow decision path. |
+| `rule:clis-over-dashboards` | `.agents/rules.md` § Testing & Debugging | Check CI, deploy, and provider state with local CLIs instead of asking | `1` | — | Prohibits asking the user when a local CLI provides the answer. |
+| `rule:workflow-pushes` | `.agents/rules.md` § Git, CI & Merges | Assert branch non-empty and run one push when a workflow mandates it | `1` | — | Already covers pushes mandated by a workflow, including managed batch pushes. |
+| `rule:integration-merge` | `.agents/rules.md` § Git, CI & Merges | Feature PR squash-merge into `dev` inside a workflow is pre-approved | `1` | — | Already pre-approved inside workflows for integration-branch merges. |
+| `rule:decide-or-ask` | `.agents/rules.md` § Orchestrator Rules | Rank options by `Decision order` and ask when `ask: true` or reserved | `2` | `decision-answer` or `owner-answer` with `by: manager`, `step`, and `goal`; `directed-*` with `via: manager` for relayed owner words | Lets the manager answer Group 2 decision points as assumptions for a bound child FID while keeping Group 4 owner-only. |
+| `rule:auto-apply` | `.agents/rules.md` § Orchestrator Rules | Follow the step's route or fallback when a rule asks a person or stops | `2` | `decision-answer` or `owner-answer` with `by: manager`, `step`, and `goal` | Routes Group 2 between-step stops for a bound child FID to the manager under `Decide or ask` while escalating Group 4 stops to the owner. |
+| `rule:fix-code-not-gates` | `.agents/rules.md` § Testing & Debugging | Targeted `per-file / per-rule` config opt-out confirmed at a decision pause | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Binds manager confirmation of a targeted opt-out strictly to an active managed run at a decision pause. |
+| `prompt:gate-opt-out-forbidden` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md` | Allow a config opt-out only on a recorded `Fix now` answer with matching `fixTask` | `2` | `decision-answer` with `by` in `owner\|manager` | Accepts `Fix now` answers from `owner\|manager` so workers do not loop refusing manager-approved opt-outs. |
+| `prompt:decision-answers-override` | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md` | Run `bkit decisions answers` and override the default approach from its answers | `2` | `decision-answer` with `by` in `owner\|manager` | Accepts `by` = `owner\|manager` answers so remediation and diagnosis workers follow manager guidance. |
+| `rule:commit-only-your-files` | `.agents/rules.md` § Git, CI & Merges | Stop and ask when a file you touched also carries another agent's edits | `2` | `owner-answer` or `directed-*` with `by: manager` | Lets the manager triage parallel-worker edit overlaps for a bound child FID while escalating foreign human edits to the owner. |
+| `ask:design.grill` | `.bkit/core/workflows/bkit-design.md` § Step 3 — Grill | Interview and draft-acceptance pauses (`owner-pause` `reason=grill` or `draft`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers routine grill and draft turns as assumptions while escalating Group 4 major or scope choices. |
+| `ask:build.verify` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Group verify gap and loop pauses (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers loop routing and `Fix now` as assumptions while verify-gap accepts stay Group 4. |
+| `ask:build.holistic` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Holistic verify gap and loop pauses (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers loop routing and `Fix now` as assumptions while holistic-gap accepts stay Group 4. |
+| `ask:build.challenge` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Challenge finding pauses (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers `Fix now` and `MEDIUM` / `LOW` fixable `Accept` as assumptions while `HIGH`, `CRITICAL`, and unfixable accepts stay Group 4. |
+| `ask:build.tests` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Test loop pause on `stuck` or `worse` trend (`owner-pause` `reason=decision`) | `2` | `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers `Try again` or `Stop` loop routing as an assumption. |
+| `ask:debug.fix` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug fix loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers fix-loop continuation or stop routing as an assumption. |
+| `ask:debug.soak` | `.bkit/core/workflows/bkit-debug.md` § Loop Question | Debug soak loop pause on `stuck` or `worse` trend (`owner-pause` `reason=loop`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers soak-loop continuation or stop routing as an assumption. |
+| `ask:ship.merge` | `.bkit/core/workflows/bkit-ship.md` § Merge Gate | Merge-retry allowance pause when limit is used up (`owner-pause` `reason=merge`) | `2` | `owner-answer` or `decision-answer` with `by: manager`, `step`, and `goal` | Manager answers integration-branch merge retries while `main` merges stay Group 4. |
+| `workflow:debug.foreign-path` | `.bkit/core/workflows/bkit-debug.md` § Foreign path | Unexpected dirty path pause (`owner-pause` `reason=foreign-path`) | `2` | `owner-answer` or `directed-*` with `by: manager` | Manager triages parallel-worker dirty paths in a managed run and escalates foreign human edits to the owner. |
+| `workflow:debug.ci-run` | `.bkit/core/workflows/bkit-debug.md` § Step 2 — Worktree Setup | Post-status CI run selection pause (`Q1 — CI run`, `owner-pause` `reason=decision`) | `2` | `owner-answer` with `by: manager` | Manager picks the intended failing CI run for a bound debug worker. |
+| `workflow:startup.pre-status` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Step 1 | Pre-status startup issue or branch disambiguation (`exit 3`, `exit 8`, `exit 9`, `Q1 — Branch`) | `2` | `owner-answer` with `by: manager` once the status log starts | Manager supplies the exact issue or branch reference for a worker it dispatched. |
+| `rule:tracker-issue-creation` | `.agents/rules.md` § Workflows & Process | Suggest issues and create one only after explicit human confirmation | `3` | `manage-permission` with the owner's recorded words and limits | Manager creates sub-issues in an active managed run only within the owner's run-start standing grant, never adding `bkit:auto` unless granted. |
+| `rule:decision-order` | `.agents/rules.md` § Basic Principles | Step 1 reserves major changes, scope changes, and departures from owner decisions to the human | `4` | `owner` | Owner-only scope, major change, and owner-decision authority cannot be delegated. |
+| `rule:smallest-change` | `.agents/rules.md` § Basic Principles | Anything a smallest-change cut leaves out goes to the owner | `4` | `owner` | Dropping requested behaviour or scope requires the owner's explicit decision. |
+| `rule:scope-discipline` | `.agents/rules.md` § Basic Principles | Propose out-of-scope work separately instead of expanding or cutting scope | `4` | `owner` | Scope expansions and scope cuts always belong to the owner. |
+| `rule:major-changes` | `.agents/rules.md` § Basic Principles | Architecture, technology, process, UI/UX, and repo-wide changes always need human confirmation | `4` | `owner` | Major product or architectural changes always require owner approval. |
+| `rule:sensitive-files` | `.agents/rules.md` § Code Changes | Changing CI workflows, release, deploy, infrastructure, access, secrets, or agent guard files requires owner approval | `4` | `owner` | Sensitive files govern security, automation, and guard boundaries and always require concrete owner approval. |
+| `rule:plan-revisions` | `.agents/rules.md` § Workflows & Process | Ask the human to review any revision to tasks, approach, success criteria, test matrix, or scope | `4` | `owner` | Plan contract revisions require the owner to review the revised scope. |
+| `rule:tracker-context-cut` | `.agents/rules.md` § Workflows & Process | Add the context-cut marker only with human confirmation | `4` | `owner` | Dropping prior issue history requires explicit owner approval. |
+| `rule:pushes` | `.agents/rules.md` § Git, CI & Merges | A `main` push asks the owner | `4` | `owner` | Pushing directly to the production branch always belongs to the owner. |
+| `rule:production-merge` | `.agents/rules.md` § Git, CI & Merges | Merging into `main` requires a PR and explicit owner confirmation | `4` | `owner` | Production releases always require explicit owner confirmation. |
+| `rule:check-secrets-first` | `.agents/rules.md` § Testing & Debugging | Ask only when a required secret, token, or env var is unset | `4` | `owner` | Only the owner can supply or authorize missing credentials. |
+| `rule:project-rules-confirm` | `.agents/rules.md` § Project Rules | Any repository-specific rule below the managed block that asks for human confirmation | `4` | `owner` | Project-local confirmation rules fail closed to owner-only authority. |
+| `workflow:ship.confirm-assumed` | `.bkit/core/workflows/bkit-ship.md` § Confirm Assumed Items | Confirm assumed accepts before shipping (`owner-pause` `reason=assumed`) | `4` | `owner` | Confirming an assumed accept always belongs to the owner and defers to the owner's confirm list. |
+| `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
+| `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
+| `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits | `4` | `owner` | Unapproved sensitive-file changes during build always require explicit owner approval. |
+| `workflow:build.check-harm` | `.bkit/core/workflows/bkit-build.md` § Step 11 — Build Challenge | `CHECK_HARM` hard-blocker pause before running a potentially harmful challenge validation check | `4` | `owner` | Running a check that could cause harm always requires explicit owner approval. |
+| `workflow:build.unsettled` | `.bkit/core/workflows/bkit-build.md` § Step 15 — Summary | `UNSETTLED` hard-blocker pause when unsettled `HIGH` / `CRITICAL` challenge findings remain at summary | `4` | `owner` | Proceeding past unsettled high-severity challenge findings always requires the owner. |
+| `workflow:debug.sensitive-file` | `.bkit/core/workflows/bkit-debug.md` § Step 6 and Step 8 | `Q1 — Sensitive file` approval pause before remediating or soaking a sensitive file (`owner-pause` `reason=decision`) | `4` | `owner` | Editing a sensitive file during debugging always requires explicit owner approval. |
+| `workflow:post-summary.open-questions` | `.bkit/core/workflows/bkit-design.md` § Step 12, `bkit-plan.md` § Step 8 | Post-summary open-question answers recorded in `docs/decisions.jsonl` as owner decisions | `4` | `owner` | Only the owner may supply owner-attributed answers written to the decision ledger. |
+| `prompt:plan-confirmation-boxes` | `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans must never be ticked by an agent | `4` | `owner` | Plan acceptance checkboxes record owner sign-off and belong exclusively to the owner. |
+| `prompt:owner-decision-immutability` | `.bkit/core/prompts/bkit-utility-update-decisions.md` | Departing from or rewriting an owner-confirmed decision ledger entry | `4` | `owner` | Changing an owner-confirmed decision always requires the owner's explicit approval. |
+| `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Block any task or fix editing a sensitive file not approved in the plan or decision record | `4` | `owner` | Subagents must never edit an unapproved sensitive file without explicit owner approval. |
+| `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
+
 ### `/bkit-debug` — 11 steps
 
 **Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch. With `[repro]`, write a failing test before remediation, including when CI already supplies the failure.
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index 70c84b49d..e6ceacfb3 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -66,7 +66,7 @@ autoCompactWindow: 300000
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -100,10 +100,10 @@ autoCompactWindow: 300000
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
-   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task (`Gap {N}: {name}` when it has none), and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index a3a2f920f..0f8888115 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -70,7 +70,7 @@ autoCompactWindow: 300000
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -100,7 +100,7 @@ autoCompactWindow: 300000
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
-   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index e78151195..92dbd0d37 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -57,7 +57,7 @@ autoCompactWindow: 300000
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
@@ -90,7 +90,7 @@ autoCompactWindow: 300000
 6. Write the tests one task at a time. For each `TEST FIRST` entry that the task's `TEST EXCEPTION` does not name:
    - Take the import path, symbol names and signatures from the task's `CREATE`, `UPDATE` and `DONE WHEN` lines exactly; the code step builds to those names.
    - For each value the test checks or fakes, read the code that produces it where that code exists, and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`. A fake that differs from what that code returns lets the test pass against code that fails for real.
-   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
diff --git a/.claude/agents/bkit-debug-failure-diagnose.md b/.claude/agents/bkit-debug-failure-diagnose.md
index e2d4d30f2..79c6ad920 100644
--- a/.claude/agents/bkit-debug-failure-diagnose.md
+++ b/.claude/agents/bkit-debug-failure-diagnose.md
@@ -78,7 +78,7 @@ autoCompactWindow: 300000
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
diff --git a/.claude/agents/bkit-debug-failure-remediate.md b/.claude/agents/bkit-debug-failure-remediate.md
index 91ecf8e62..0f073e1d1 100644
--- a/.claude/agents/bkit-debug-failure-remediate.md
+++ b/.claude/agents/bkit-debug-failure-remediate.md
@@ -59,7 +59,7 @@ autoCompactWindow: 300000
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Debug on demand:** When an E2E / `@live` failure is still unexplained after local tests and existing evidence, re-run the failing tests against the deployed boundary, not only locally.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.claude/agents/bkit-debug-failure-reproduce.md b/.claude/agents/bkit-debug-failure-reproduce.md
index d000a5405..c35d388f7 100644
--- a/.claude/agents/bkit-debug-failure-reproduce.md
+++ b/.claude/agents/bkit-debug-failure-reproduce.md
@@ -51,7 +51,7 @@ autoCompactWindow: 300000
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.claude/agents/bkit-debug-failure-soak.md b/.claude/agents/bkit-debug-failure-soak.md
index 52630f79a..531834dae 100644
--- a/.claude/agents/bkit-debug-failure-soak.md
+++ b/.claude/agents/bkit-debug-failure-soak.md
@@ -66,7 +66,7 @@ autoCompactWindow: 300000
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 59e8a87a1..4d50b779d 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -53,7 +53,7 @@ developer_instructions = """
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -87,10 +87,10 @@ developer_instructions = """
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
-   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task (`Gap {N}: {name}` when it has none), and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index 4122bb4ea..096eca63f 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -57,7 +57,7 @@ developer_instructions = """
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -87,7 +87,7 @@ developer_instructions = """
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
-   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index b37c6a3d4..e8938bdc2 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -44,7 +44,7 @@ developer_instructions = """
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
@@ -77,7 +77,7 @@ developer_instructions = """
 6. Write the tests one task at a time. For each `TEST FIRST` entry that the task's `TEST EXCEPTION` does not name:
    - Take the import path, symbol names and signatures from the task's `CREATE`, `UPDATE` and `DONE WHEN` lines exactly; the code step builds to those names.
    - For each value the test checks or fakes, read the code that produces it where that code exists, and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`. A fake that differs from what that code returns lets the test pass against code that fails for real.
-   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
diff --git a/.codex/agents/bkit-debug-failure-diagnose.toml b/.codex/agents/bkit-debug-failure-diagnose.toml
index 2fd224847..ed9dff9a3 100644
--- a/.codex/agents/bkit-debug-failure-diagnose.toml
+++ b/.codex/agents/bkit-debug-failure-diagnose.toml
@@ -63,7 +63,7 @@ developer_instructions = """
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
diff --git a/.codex/agents/bkit-debug-failure-remediate.toml b/.codex/agents/bkit-debug-failure-remediate.toml
index d197af4d4..6f08d45d4 100644
--- a/.codex/agents/bkit-debug-failure-remediate.toml
+++ b/.codex/agents/bkit-debug-failure-remediate.toml
@@ -46,7 +46,7 @@ developer_instructions = """
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Debug on demand:** When an E2E / `@live` failure is still unexplained after local tests and existing evidence, re-run the failing tests against the deployed boundary, not only locally.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.codex/agents/bkit-debug-failure-reproduce.toml b/.codex/agents/bkit-debug-failure-reproduce.toml
index 44c4a84fe..54c08836d 100644
--- a/.codex/agents/bkit-debug-failure-reproduce.toml
+++ b/.codex/agents/bkit-debug-failure-reproduce.toml
@@ -38,7 +38,7 @@ developer_instructions = """
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.codex/agents/bkit-debug-failure-soak.toml b/.codex/agents/bkit-debug-failure-soak.toml
index 3e2760174..8a303d03b 100644
--- a/.codex/agents/bkit-debug-failure-soak.toml
+++ b/.codex/agents/bkit-debug-failure-soak.toml
@@ -51,7 +51,7 @@ developer_instructions = """
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 9a3e8cc61..335171ed7 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -63,7 +63,7 @@ tools:
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -97,10 +97,10 @@ tools:
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
-   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task (`Gap {N}: {name}` when it has none), and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index 91c52b509..0e8c25d4f 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -67,7 +67,7 @@ tools:
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -97,7 +97,7 @@ tools:
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
-   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index 21554b11a..511a5c5db 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -54,7 +54,7 @@ tools:
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
@@ -87,7 +87,7 @@ tools:
 6. Write the tests one task at a time. For each `TEST FIRST` entry that the task's `TEST EXCEPTION` does not name:
    - Take the import path, symbol names and signatures from the task's `CREATE`, `UPDATE` and `DONE WHEN` lines exactly; the code step builds to those names.
    - For each value the test checks or fakes, read the code that produces it where that code exists, and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`. A fake that differs from what that code returns lets the test pass against code that fails for real.
-   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
diff --git a/.cursor/agents/bkit-debug-failure-diagnose.md b/.cursor/agents/bkit-debug-failure-diagnose.md
index 5b95d48a4..5e97c053d 100644
--- a/.cursor/agents/bkit-debug-failure-diagnose.md
+++ b/.cursor/agents/bkit-debug-failure-diagnose.md
@@ -75,7 +75,7 @@ tools:
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
diff --git a/.cursor/agents/bkit-debug-failure-remediate.md b/.cursor/agents/bkit-debug-failure-remediate.md
index 2d21cbe3f..b38174530 100644
--- a/.cursor/agents/bkit-debug-failure-remediate.md
+++ b/.cursor/agents/bkit-debug-failure-remediate.md
@@ -56,7 +56,7 @@ tools:
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Debug on demand:** When an E2E / `@live` failure is still unexplained after local tests and existing evidence, re-run the failing tests against the deployed boundary, not only locally.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.cursor/agents/bkit-debug-failure-reproduce.md b/.cursor/agents/bkit-debug-failure-reproduce.md
index 46fb9915e..28279ced2 100644
--- a/.cursor/agents/bkit-debug-failure-reproduce.md
+++ b/.cursor/agents/bkit-debug-failure-reproduce.md
@@ -48,7 +48,7 @@ tools:
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.cursor/agents/bkit-debug-failure-soak.md b/.cursor/agents/bkit-debug-failure-soak.md
index 972def314..b64835251 100644
--- a/.cursor/agents/bkit-debug-failure-soak.md
+++ b/.cursor/agents/bkit-debug-failure-soak.md
@@ -63,7 +63,7 @@ tools:
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 92c6d99f3..d11ed11f1 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -64,7 +64,7 @@ tools:
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -98,10 +98,10 @@ tools:
    - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
    - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
    - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation.
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
-   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task (`Gap {N}: {name}` when it has none), and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index 119c2f22a..3d430c89e 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -68,7 +68,7 @@ tools:
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Slop gate:** When the gate runs `bkit:slop:delta`, fix only net-new findings, not the baseline. Do not delete, move or merge files, or rewire callers, to clear structural findings.
@@ -98,7 +98,7 @@ tools:
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
-   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines; refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index 576b36516..3ef7ec933 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -55,7 +55,7 @@ tools:
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
@@ -88,7 +88,7 @@ tools:
 6. Write the tests one task at a time. For each `TEST FIRST` entry that the task's `TEST EXCEPTION` does not name:
    - Take the import path, symbol names and signatures from the task's `CREATE`, `UPDATE` and `DONE WHEN` lines exactly; the code step builds to those names.
    - For each value the test checks or fakes, read the code that produces it where that code exists, and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`. A fake that differs from what that code returns lets the test pass against code that fails for real.
-   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; refuse every other claim, wherever it stands; downgrades stay forbidden.
+   - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
    - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
diff --git a/.opencode/agents/bkit-debug-failure-diagnose.md b/.opencode/agents/bkit-debug-failure-diagnose.md
index 90599e7b3..1e78cccb3 100644
--- a/.opencode/agents/bkit-debug-failure-diagnose.md
+++ b/.opencode/agents/bkit-debug-failure-diagnose.md
@@ -76,7 +76,7 @@ tools:
      - **If** the plan or problem is wrong, **or** the root cause is upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`.
    - For every other failure → run a targeted diagnosis.
    - **If** no failure is repeated → set `Prior Attempts Reviewed` to `None`.
-   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this diagnosis.
+   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner|manager` answers and the file's `Owner:` lines override the default approach in this diagnosis.
 6. Read the historical gotchas:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine folds, so run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief` instead of reading the file, follow `nextCursor` until null, and route on `coverage.status`: `missing` = no rows, `partial` = use rows and report diagnosed lines, `unreadable` = stop and report.
    - Match candidate rows from `summary` by symptom, error class or workflow step, then open each candidate in full with `bkit ledgers query --ledger=knowledge --key=<key>`.
diff --git a/.opencode/agents/bkit-debug-failure-remediate.md b/.opencode/agents/bkit-debug-failure-remediate.md
index c29e6a3fc..7f832aa1d 100644
--- a/.opencode/agents/bkit-debug-failure-remediate.md
+++ b/.opencode/agents/bkit-debug-failure-remediate.md
@@ -57,7 +57,7 @@ tools:
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **No downgrades:** Do not fix a failure by moving to an older version or by turning off or removing what raises the error. **If** no other fix works → **STOP**.
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Debug on demand:** When an E2E / `@live` failure is still unexplained after local tests and existing evidence, re-run the failing tests against the deployed boundary, not only locally.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.opencode/agents/bkit-debug-failure-reproduce.md b/.opencode/agents/bkit-debug-failure-reproduce.md
index 7f51ffec3..e3da6a48b 100644
--- a/.opencode/agents/bkit-debug-failure-reproduce.md
+++ b/.opencode/agents/bkit-debug-failure-reproduce.md
@@ -49,7 +49,7 @@ tools:
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
 - **Reproduce first:** Fix a reported failure only once you can reproduce it: add a failing test and see it fail (red) before touching code. This rule covers failure remediation; build tasks follow the plan's `TEST FIRST` (red → green).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/.opencode/agents/bkit-debug-failure-soak.md b/.opencode/agents/bkit-debug-failure-soak.md
index 9518a1f56..503d2e5ed 100644
--- a/.opencode/agents/bkit-debug-failure-soak.md
+++ b/.opencode/agents/bkit-debug-failure-soak.md
@@ -64,7 +64,7 @@ tools:
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
-- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.
+- **Fix code not gates:** Make gates (anything a `bkit:gate:*` script runs) pass by fixing root causes, not by weakening them: no type-system escapes (e.g. TS `as any`, `as unknown as`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`; Python `# type: ignore`), linter disables (e.g. `eslint-disable`, `//nolint`), test skips (e.g. `.skip`, `xfail`), deleted assertions, error-swallowing, empty catches, or mocking away the units under test. Warranted config changes are ONLY targeted per-file / per-rule opt-outs, confirmed at a decision pause by the owner or, in an active managed run, the manager. Every other route is refused.
 - **Check gotchas first:** Before touching code, run `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, then read each row that bears on the task in full with `--key={key}`. An agent without a shell reads the query output its caller names under **Read**.
 - **Local tests:** While working and before a commit, run only affected tests (importing changed code or naming a changed file's path), targeted repros, and static checks on changed files. Name each test file, never a folder, a pattern, the full suite or a `bkit:gate:*` script, because the pre-push hook and CI run the full suite and gates. A `/bkit-*` step's named command is the only wider run.
 - **Shared local stack:** Worktrees share every local service with a fixed name or port (Docker database, emulator), so start, reset, stop and test against those services only through the repo's locked scripts (`.bkit/templates.md` § Machine lock); NEVER run the raw CLI (e.g. `supabase db reset`, `docker compose down`).
diff --git a/docs/testing.md b/docs/testing.md
index 56eaa261c..6a43f8250 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -803,6 +803,7 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted The holistic grant is asserted on `decisions route` (`grantLoopAllowance`), not on a `counters grant` line in `bkit-build.md`. |
 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Unit (markdown-invariant) | Every owner question lists lettered options with effects, a Recommended line and a Default line; Debug's Loop Question is checked on the lines `bkit decisions counts --loop=fix\|soak` prints. |
 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=headless --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
+| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Unit (markdown-invariant) | Managed-run ask-point authority parity: validates the canonical four-group table in `.bkit/core/.bkit/workflows.md` (unique `Point` keys, valid Group `1-4` values, consumer-clean prose) and its rendered `.bkit/workflows.md` mirror, maps every `ASK_POINTS` entry, workflow wait or pause, and ask-bearing `.agents/rules.md` bullet (or content-guarded non-ask allowlist entry) to a classified row, verifies active managed-run scoping on Group 2 and Group 3 rules and `owner\|manager` on paired build and debug prompt clauses, and asserts Group 4 rules and prompt clauses never delegate authority to the manager. |
 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | Unit (markdown-invariant) | The `Sensitive files` rule in build and debug: build prompts (`plan-tasks`, `plan-gaps-remediate`, `plan-tests`) log an unnamed sensitive-file change `BLOCKED` against the plan's `Sensitive-file changes` list (with `Fix now` bound to `owner`, `fixTask`, file, rule, and approved change) and `plan-convert` resets unconfirmed lists to `None`; the build Decision Pause titles task-owned gaps with `Task {N}`, asks with `Recommended: none`, keeps blocked unticked tasks in place on `Fix now`, and routes Step 14 `TESTS_LOOP` sensitive-file blocks using the latest remediation/diagnosis logs; debug asks `**Q1 — Sensitive file:**` between Steps 6 and 7 (after the soak switch, and on resume only after exit-4/`CI_GENERATION` checks) and before Step 8 soak `steps finish`, routing headless on `RUNTIME_HEADLESS`, re-asking unknown replies, scoping approval to file and change, starting soak with none, and stopping with a handover, never the Failure Path; `reproduce` carries the rule |
 
 ### Deterministic bookkeeping test coverage
