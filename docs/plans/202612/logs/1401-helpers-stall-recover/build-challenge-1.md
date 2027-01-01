Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A project lies in a folder named `Büro` or `app[1]`, the search for a stopped helper's leftover commands prints nothing although one still runs, and the workflow starts the new helper beside it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:48` · **Goal:** in · **Confidence:** proven · **Evidence:** the four **Provider stop** bullets, `bkit-build.md:142` and `.bkit/core/.bkit/workflows.md:53` give `lsof -d cwd | grep "{WORKTREE_PATH}"`. Two kinds of folder name make it miss a running process. First, without a UTF-8 locale `lsof` prints each non-ASCII letter as an escape: a `sleep` started in `…/café` was listed as `…/caf\xc3\xa9`, and `grep` found nothing and exited 1, both with `LC_ALL=C` and with `LANG`, `LC_ALL` and `LC_CTYPE` all unset. With `LC_ALL=en_US.UTF-8`, `LC_ALL=C.UTF-8` and `LC_CTYPE=UTF-8` it was found. Second, `grep` reads the path as a pattern: a `sleep` in `…/proj[1]` was not found with either `C` or `en_US.UTF-8`. Folders with a space, `+`, `$` or plain letters were found. This ran on macOS; `lsof` on Linux was not tried. An empty list reads as "none of its commands still run", so the check passes without a warning. It needs a provider stop, a leftover command and such a folder name together, so it is rare.
  - **DONE WHEN:** in all six places the command also finds a process whose checkout path holds `[`, `]` or a non-ASCII letter, in a shell with no locale set, and still prints no full command lines. The clause `workflow-provider-stop` and the copies on the five hosts match. The Jira header of `bkit-build` stays under 20,000 characters (it has 19,996 now), and the workflows stay within the 400 words of "Q45 A" (103 are left). The planned test of TASK 11 holds the exact text of the command, so this task takes that test over. The words of these files were approved one by one (`build-decision-1-3.md` Q1), so the change needs a new approval.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the check for leftover commands finds a process in a folder with any name` takes the command from the **Provider stop** bullet, runs it with no locale set for a process that the test started in a temporary folder `café[1]`, and fails on the process ID missing from the output (skipped only where `lsof` is not installed)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Two timer checks run at the same moment, one sees the other's half-written snapshot, and a hung helper gets its whole budget back
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:2772` · **Goal:** in · **Confidence:** proven · **Evidence:** the engine code is unchanged since round 2. `helperSnapshot` still writes each snapshot to `.bkit-helper-progress-*/snapshot` beside the real file and then renames it, and `helperActivity` still counts that file while it is empty or already gone. The probe with an empty temporary file gave the same result again: the idle helper got its charged time back when the file appeared (`extendedMs` 845) and again when it went (1278). Checks that run one after the other do not meet this: two idle helpers with both snapshots in the checkout reached `remainingMs` 0 and stayed there. The cost is a late stop, not an endless one. `docs/data-schema.md:77` says that `activity` leaves out every helper snapshot, which is not true for this temporary file. `docs/deferrals.jsonl` holds the finding as an open row. · **Prior:** C2-2
  - **DONE WHEN:** the temporary file of a helper snapshot never counts as activity, whether it is empty, complete or already gone, so an idle helper is charged while another helper's snapshot is being written; any other new file still restores the budget
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress ignores a helper snapshot that is still being written` fails on the idle helper getting its budget back (`extendedMs` above 0) when an empty `timers/.bkit-helper-progress-x/snapshot` appears in the checkout

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A plan names `app/[slug]/page.tsx`, and `bkit tasks currency` prints the diff of the unrelated `app/s/page.tsx` under it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:1013` · **Goal:** in · **Confidence:** proven · **Evidence:** the line is unchanged, and each path still goes to `git diff` as a plain pathspec, which Git also reads as a pattern. The probe gave the same result again: the `files` entry of `app/[slug]/page.tsx` also held the diff of `app/s/page.tsx`. `docs/deferrals.jsonl` holds the finding as an open row. · **Prior:** C1-3
  - **DONE WHEN:** each `files` entry holds the diff of its own path and of no other, also for a path with `[`, `]`, `*` or `?` in its name and for a file that became a folder
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency gives each files entry only its own diff` fails on the entry of `app/[slug]/page.tsx` also holding the diff of `app/s/page.tsx`, and on the entry of `src/foo` also holding the diff of `src/foo/a.ts`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A helper keeps editing files inside a Git submodule, and the timer counts it as idle and stops it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:2752` · **Goal:** in · **Confidence:** proven · **Evidence:** `helperActivity` still reads a changed submodule as one path, its folder, whose size and time do not change when a file deeper inside it does. The probe with four edits to one file in a submodule gave the same result again: the first edit restored the budget, and the next three were charged (`chargedMs` 435, 859, 1282). `docs/deferrals.jsonl` holds the finding as an open row. The location is kept from round 1, so that the merge finds that row; the line that hashes the folder is now 2776. · **Prior:** C1-4
  - **DONE WHEN:** each new edit to a file inside a submodule of the helper's checkout changes the fingerprint and restores an unspent budget, and a submodule that stays dirty without a new edit does not
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress counts each edit inside a submodule` fails on the second edit in the submodule being charged

<!-- bkit:task 4 end -->
