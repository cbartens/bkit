## Session Prompt — this run's, newer than everything below

/bkit-build #1400 publish=false

## Issue description — oldest

### Narrative

Three faults in the check scripts and settings bkit ships as templates.

1. **A gate can pass without running (`HIGH`).** Each script runs its main part only when the path it was called by equals its own path. Node resolves symlinks in one of the two and not in the other. So a script called by its full path through a symlinked folder does nothing and exits 0, and the gate reads as passed. Calls by relative path work.
2. **The changed-files gate runs some tests twice.** `bkit-gate-changed.mjs` first runs the tests that import a changed file (`related`), then the tests that name one (`named`). A test that does both runs in both.
3. **Throwaway spike code reaches the gates.** A design spike keeps its probe code under the plan's log folder. The slop and dead-code checks read it there and refuse the push.

### Success Criteria

- Every shipped script with this start check runs its main part when it is called through a symlinked folder, by full or relative path.
- A test file that a passing `related` run has already reported does not run again in `named`.
- The shipped slop settings ignore `docs/plans/**/spike/**`, and the template guide says to add the same folder to the dead-code tool.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The script is imported by a test or another script | The main part does not run, as today |
| The `related` run fails or reports no file list | `named` runs every file it found, as today |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Each template script with a start check runs its main part through a symlinked folder | contract | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` |
| A test that both imports and names a changed file runs once | unit | `scripts/gate/bkit-gate-changed.test.mjs` |
| The shipped slop settings ignore the spike folder | contract | `.bkit/core/engine/audits/templates/templates-content.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Shipped gate scripts and settings
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Compare real paths in every start check
  - **UPDATE:** `.bkit/templates/scripts/ci/`: `bkit-gate-changed.mjs`, `bkit-test-awake.mjs`, `bkit-check-accepted-divergences.mjs`, `bkit-check-capstone.mjs`, `bkit-check-dependency-audit.mjs`, `bkit-unit-budget.mjs` and `lanes/bkit-resolve-push-base.mjs`: use `fs.realpathSync(process.argv[1])` in the start check
  - **UPDATE:** `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: the same
  - **UPDATE:** bkit's own copies under `scripts/ci/`, `scripts/cleanup/` and `scripts/gate/`: the same
  - **READ:** `.bkit/templates/scripts/secrets/bkit-secrets.mjs`: its start check already does this
  - **DONE WHEN:** no template or own copy compares an unresolved `process.argv[1]`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder` fails on a script that exits 0 without output
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Run each test file once in the changed-files gate
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` and `scripts/gate/bkit-gate-changed.mjs`: leave files that a passing `related` run reported out of the `named` batch
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a test that imports and names a changed file runs once, and a failed `related` run leaves `named` unchanged
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `a test reported by related is left out of named` fails on the second run
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Keep spike code out of the slop and dead-code checks
  - **UPDATE:** `.bkit/templates/slop-scan.config.json` and `slop-scan.config.json`: ignore `docs/plans/**/spike/**`
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: say to add the same folder to the dead-code tool's ignore list
  - **DONE WHEN:** probe code in a spike folder raises no slop finding
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `slop settings ignore the spike folder` fails on the missing pattern
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Sensitive files:** these scripts and settings are gates, so the owner approves the exact edits before they are made. Task 2 changes which checks run.

### Smallest fix

Task 1 alone removes the false pass. Tasks 2 and 3 touch the same files and settings.

### How often

Each of the three was recorded once: 3 times in total up to 29 December 2026.

**Decided (owner, 2026-12-30):** the priority is `High`, although the count alone would give `Low`.

### How it was found

The December 2026 friction audit. The false pass was reproduced with a two-line copy of the start check. The other two come from recorded runs and reading the code.

### References

**Audit reports:** docs/audits/202612/friction.md (findings friction-7, friction-48, friction-54)

- #843 — Friction triage: https://github.com/cbartens/bkit/issues/843
- `docs/failures.jsonl` keys `symlink-entrypoint-noop`, `gate-runs-tests-twice`, `spike-code-reds-gates`

## Issue comment — posted 2026-12-29T23:46:55.000Z

**Priority raised from `Low` to `High`**

The owner decided this on 30 December 2026. The count alone would give `Low`, because each fault was recorded once. But a gate that passes without running shows no error, so the real number is probably higher.

The board and the section "How often" in the issue text are updated. The scope and the tasks are unchanged.

## Issue comment — posted 2026-12-30T07:11:19.000Z

Answered: A All three, by owner, 30 December 2026, 07:17 UTC

## Q57 — May the build change bkit's check scripts exactly as listed here?

**Background.** This issue fixes three faults in the check scripts that bkit ships. The worst one: a check that is called through a symbolic link (a folder that only points to another folder) does nothing and still reports a pass.

**Why you decide.** These files decide what counts as a pass, so you approve the exact changes before the build starts.

**The exact changes**

1. **Start check (Task 1).** Each script compares the path it was called by with its own path. In future it compares the real path on disk, with `fs.realpathSync(process.argv[1])`. Nothing else in the scripts changes. The files:
   - Shipped, in `.bkit/templates/scripts/ci/`: `bkit-check-accepted-divergences.mjs`, `bkit-check-capstone.mjs`, `bkit-check-dependency-audit.mjs`, `bkit-gate-changed.mjs`, `bkit-test-awake.mjs`, `bkit-unit-budget.mjs`, `lanes/bkit-resolve-push-base.mjs`
   - Shipped, in `.bkit/templates/scripts/cleanup/`: `bkit-tmp-prune.mjs`
   - bkit's own copies: `scripts/ci/bkit-check-capstone.mjs`, `scripts/ci/bkit-check-dependency-audit.mjs`, `scripts/ci/bkit-test-awake.mjs`, `scripts/ci/bkit-test-file.mjs`, `scripts/ci/lanes/bkit-resolve-push-base.mjs`, `scripts/cleanup/bkit-tmp-prune.mjs`, `scripts/gate/bkit-gate-changed.mjs`
   - `scripts/harvest/bkit-harvest.mjs`: the same line. The issue does not name this file. It is bkit's own and is not shipped.
2. **No test twice (Task 2).** Both copies of `bkit-gate-changed.mjs` leave a test file out of the second test stage when the first stage has already run it and passed. If the first stage fails, the second one runs everything, as today.
3. **Spike code (Task 3).** Both copies of `slop-scan.config.json` ignore `docs/plans/**/spike/**`, the throwaway code of a design. Your decision to move that code to `tmp/bkit/` is built later with [#1382 — Keep run logs out of Git; save what resume, stats and harvest need](https://github.com/cbartens/bkit/issues/1382). Until then it still lies in this folder.

**A) All three.** The false pass is gone, long test runs get shorter, and spike code no longer blocks a push.

**B) Only the start check.** The false pass is gone. Tests still run twice, and spike code can still block a push.

**I recommend A** (`Decision order` step 4, goal "Quality code out"). No check gets weaker: every test still runs once. The test runs of this managed run took 20 to 40 minutes each today, so the second change also saves real time.

**Meanwhile:** this build can start in a free cloud place as soon as [#1435 — Close the remaining gaps in how host launchers load .bkit/.env](https://github.com/cbartens/bkit/issues/1435) and [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399) have landed on local `dev`.

Reply in the manager's chat: `Q57 A`

## Issue comment — posted 2026-12-30T12:08:34.000Z

Answered: A Yes, the same line in this file too, by owner, 30 December 2026, 12:16 UTC

## Q73 — May the build also correct the start check in `scripts/ci/bkit-test-powers.mjs`?

**Background.** With `Q57 A` you approved one corrected line in a fixed list of check scripts: https://github.com/cbartens/bkit/issues/1400#issuecomment-8213239547. After your answer, the first part of [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399) landed on local `dev`. It added `scripts/ci/bkit-test-powers.mjs`, the script that starts bkit's own tests without two of `root`'s file powers. It carries the same faulty line.

**The fault, checked today.** Called by its full path through a linked folder, the script starts nothing, prints nothing and exits 0. That reads as "tests passed". `package.json` calls it by a relative path, and that way it works, so no test run has been skipped by this.

**The exact change.** Line 49 compares the real path on disk, with `fs.realpathSync(process.argv[1])`, as in the other scripts. Nothing else in the file changes. It is bkit's own file and is not shipped.

**Why you decide.** The recorded answer to Q57 says that any other change to a check is a new question.

**A) Yes, the same line in this file too.**

**B) No.** The other scripts are corrected and this one keeps the fault. The issue's `DONE WHEN` ("no template or own copy compares an unresolved `process.argv[1]`") is then not met.

**I recommend A** (`Decision order` step 7: it follows Q57 A).

**What it holds up:** nothing today. #1400 starts in the cloud after #1435 has landed and `dev` is pushed.

Reply in the manager's chat: `Q73 A`

## Issue comment — posted 2027-01-01T01:19:22.000Z

## Cloud build stopped at the plan review: waiting for the owner's answer

The plan is written and pushed. No code or test has been written yet.

- **Commit:** `b405ec15c1f3ef6a2851fa018c3bcaea654eec78` on `feat/1400-gate-scripts-symlink`
- **Plan:** [1400-gate-scripts-symlink-plan.md](https://github.com/cbartens/bkit/blob/b405ec15c1f3ef6a2851fa018c3bcaea654eec78/docs/plans/202701/1400-gate-scripts-symlink-plan.md) (one group, 3 tasks, 7 planned tests; `tests plan-check` reports 0 problems)
- **Answer goes into:** `docs/plans/202701/logs/1400-gate-scripts-symlink/build-decision-1-1.md`, question `Q1 — Plan review`

The list of protected files in the plan is the manager's list: the same 19 files, none added and none left out. My own search finds the same 17 start checks that compare an unresolved path.

## What the approved lines do not cover

### Two open questions, to settle before the plan is accepted

An accepted plan takes option A for both. Option B of either changes the plan, and for the first one also `Sensitive-file changes`, so it has to go in before the approval.

**Plan Q1 — Compare real paths on one side or on both?** The approved line resolves only the path the script was called by. When Node is started with `--preserve-symlinks-main` (or `NODE_PRESERVE_SYMLINKS_MAIN=1`), the script's own path keeps the link. A call through a linked folder runs today in that case, and after the approved line it would do nothing and exit 0. I reproduced this on Node 24. The repository's scripts and settings do not use that option.

- A) The approved line only. It fixes the normal call and leaves that case as a new silent pass.
- B) Also resolve the script's own path, `fs.realpathSync(fileURLToPath(import.meta.url))`, in the 17 start checks, as `scripts/gate/bkit-text-ceiling.mjs` already does.
- **Recommended: B**, because of the limit "a gate must never check less than today".

**Plan Q2 — Record the hash of the wrapper that is replaced?** `bkit upgrade` replaces an unedited copy of `bkit-test-awake.mjs` only when its hash is in `SHIPPED_AWAKE_HASHES` (`.bkit/core/engine/install/modules/core.ts`). Today's text, `4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8`, is not in that list. The plan of [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399) named it, but that build took its wrapper change out again.

- A) Leave `core.ts` unchanged. A project with an unedited copy keeps the faulty start check after an upgrade, until it copies the template again.
- B) Add the hash, with an upgrade test in `core.integration.test.ts`, a fixture under `tests/fixtures/machine-lock/`, a row in `docs/migrations.md` and the rebuilt `dist/`. These files are outside the allowed list, and `tests/fixtures/` was to stay as it is.
- **Recommended: B**, because the upgrade then carries the fix.

### Small additions inside the protected files

- **Imports.** The approved call needs an import in five files: both copies of `bkit-check-capstone.mjs` (`import path` becomes `import fs`), both copies of `bkit-test-awake.mjs` (`realpathSync` joins the `node:fs` import) and `bkit-unit-budget.mjs` (`import fs` is added).
- **How the gate learns what `related` ran.** In both copies of `bkit-gate-changed.mjs`, the `related` run also writes a Vitest JSON report to a temporary path, which is removed afterwards. Its present reporters stay.

### Other files and tests the issue does not name

- `docs/testing.md`: the `Changed files` bullet, which would otherwise be wrong.
- `.bkit/templates.md`: the installed copy, rebuilt by `bkit upgrade`.
- Four more tests: bkit's own scripts through a linked folder; a start check that cannot resolve its path; and one per gate copy for a failed `related` run and a missing, empty, cut-off or partial report.

### One assumption to check

A script that is imported while `process.argv[1]` names no existing file (for example a plain argument after `node -e`) will now fail with `ENOENT` instead of skipping its main part. The plan accepts this, because an unresolved path must not turn into a silent pass.

## Next

I wait for the commit that holds the owner's answer. Then I merge it with `--ff-only`, read it with `bkit decisions answers` and go on.

## Notes so far for [#1293](https://github.com/cbartens/bkit/issues/1293) (1 January 2027, UTC)

- **Times:** branch fetched 01:08:55, Step 1 from 01:09:13, Steps 2 and 3 done by 01:10:35, plan written by 01:16:08, pushed by 01:19:05.
- **Push:** about 1 min 40 s. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and the gate passed.
- **Agents:** `bkit-build-plan-convert`, 5 min 22 s. I asked for the foreground, but the host started it in the background. Its report came back in a later turn, without a new message from you.
- **Refusals:** two one-time holds from the bkit guard, on the first `git switch` and the first `git push`. The identical retry ran both times.
- **Did not fit:** `fids parse` stopped with exit 8, because your message also links #1383. I took #1400, as the message says. The engine could not find its progress comment, so it posted a new comment for each step and added three friction rows.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T01:21:00.000Z

Answered: Q102 A Both sides, Q103 A Add the fingerprint, by owner, 1 January 2027, 01:25 UTC

## Q102 and Q103: two points in the plan of #1400 that go beyond "Q57 A"

The plan is written and holds exactly the 19 protected files you approved with "Q57 A" and "Q73 A": [1400-gate-scripts-symlink-plan.md](https://github.com/cbartens/bkit/blob/b405ec15c1f3ef6a2851fa018c3bcaea654eec78/docs/plans/202701/1400-gate-scripts-symlink-plan.md). Your recorded answer says that any other change to a check is a new question, so these two come to you. No code is written yet.

### Q102 — Should the start check compare real paths on both sides?

**Background.** You approved one corrected line for the start check of each script: `fs.realpathSync(process.argv[1])`. It looks up the real path by which the script was *called*. The script's *own* path stays as Node reports it.

**What was found.** I ran the three versions of the line on this computer, each called through a linked folder (a folder that only points to another one):

<!-- prettier-ignore -->
| Start check | Normal call | Node started with `--preserve-symlinks-main` |
| --- | --- | --- |
| Today | does nothing, reports a pass | runs |
| The line you approved | runs | does nothing, reports a pass |
| Both sides looked up | runs | runs |

So the approved line fixes the normal call, and adds the same fault for anyone who starts Node with that option. bkit does not use the option, except in one test.

- **A) Both sides.** All 17 start checks also look up the script's own real path: `fs.realpathSync(fileURLToPath(import.meta.url))`. `scripts/gate/bkit-text-ceiling.mjs` already does this. Cost: one more call in each of the same 17 lines, and no further file.
- **B) Only the line you approved.** The case with the option stays as a new silent pass.

**I recommend A** (`Decision order` step 6: more reliable, and nothing gets worse).

### Q103 — Should `bkit upgrade` bring the corrected `bkit-test-awake.mjs` to projects?

**Background.** `scripts/ci/bkit-test-awake.mjs` keeps the computer awake during tests. `bkit upgrade` replaces a project's copy of it, but only when that copy is unedited. It knows unedited copies by a list of fingerprints, `SHIPPED_AWAKE_HASHES` in `.bkit/core/engine/install/modules/core.ts`.

**What was found.** The text that came with releases 6.3.0 and 6.4.0 is not in that list. After #1400 changes the script, an upgrade would therefore leave the faulty copy in place. Your approved list does not include `core.ts`, and an addition to an upgrade rewrite needs your yes.

- **A) Add the fingerprint.** The next upgrade replaces unedited copies. Edited copies stay as they are. It adds one line in `core.ts`, one upgrade test with its sample file under `tests/fixtures/machine-lock/`, the row in `docs/migrations.md` and the rebuilt `dist/`. It rewrites 0 files in this repository.
- **B) Leave `core.ts` as it is.** Projects get the corrected script only when they copy it again by hand.

**I recommend A** (`Decision order` step 7: it keeps the way the five earlier versions of this script were handled).

**What it holds up:** only #1400. After your answer I put both choices into the plan, and the build goes on in the cloud.

Reply in the manager's chat: `Q102 A, Q103 A`

## Issue comment — posted 2027-01-01T01:32:10.000Z

## Cloud build stopped

**Why:** the plan now holds both answers of the owner ("Q102 A, Q103 A", [question comment](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247)), and it waits for the answer to the plan review. No test and no code is written.

- **New commit:** `427f6eee8f23fd2b275f860ff3e2d015638f1c78` on `feat/1400-gate-scripts-symlink` (the plan itself is in `2189242ab60488d492ad5a04b21240c1401599ba`). The branch on GitHub is at that commit.
- **Plan check:** 0 problems, 4 tasks, 8 planned tests, 1 group.
- **Question to answer:** Q1 in `docs/plans/202701/logs/1400-gate-scripts-symlink/build-decision-1-1.md`. It shows the same 24 entries as the plan. It is open, and I recorded no answer.
- **Push:** the hook printed `trial branch — bkit:gate:min instead of the full gate`, and the gate passed (360 tests).

### Lines of `Sensitive-file changes` that changed since `b405ec15c`

**Start checks (Q102 A).** In these files the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`:

- `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`
- `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`; as before, `import path from "node:path"`, used nowhere else, becomes `import fs from "node:fs"`
- `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`
- `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`; the text about `named` is unchanged
- `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`; `import fs from "node:fs"` is added, and in the `node:url` import `pathToFileURL`, used nowhere else, becomes `fileURLToPath`
- `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`
- `scripts/ci/bkit-test-file.mjs`
- `scripts/ci/bkit-test-powers.mjs` (line 49)
- `scripts/gate/bkit-gate-changed.mjs`; the text about `named` is unchanged
- `scripts/harvest/bkit-harvest.mjs`

Two files use their own form:

- `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: `if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {`; `realpathSync` joins the existing `node:fs` import; in the `node:url` import `pathToFileURL`, used nowhere else, becomes `fileURLToPath`
- `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: `if (fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url))) {`; in the `node:url` import `pathToFileURL`, used nowhere else, becomes `fileURLToPath`

**New entries (Q103 A):**

- `.bkit/core/engine/install/modules/core.ts`: `SHIPPED_AWAKE_HASHES` gains the entry `"4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8"`, the text of releases 6.3.0 and 6.4.0
- `dist/install/modules/core.js`: rebuilt by `pnpm build` from that change, with the same entry
- `.bkit/core/engine/install/modules/core.integration.test.ts`: one new test, `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once`. No existing test changes
- `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs`: new, byte for byte `.bkit/templates/scripts/ci/bkit-test-awake.mjs` of tag `v6.4.0`
- `docs/migrations.md`: in the row `Machine-lock copies without the hold limit`, the versions `6.1.0-6.2.x` become `6.1.0-6.4.x`

**Same wording, new content:** five entries say "the same bytes as its template", so these copies follow the new template lines: `scripts/ci/bkit-check-capstone.mjs`, `scripts/ci/bkit-check-dependency-audit.mjs`, `scripts/ci/bkit-test-awake.mjs`, `scripts/ci/lanes/bkit-resolve-push-base.mjs`, `scripts/cleanup/bkit-tmp-prune.mjs`. Both `slop-scan.config.json` entries are unchanged.

**Beyond the letter of the answers:** the `pathToFileURL` → `fileURLToPath` import changes above. The new line needs them.

### Other plan changes

- Two new success criteria and two new edge cases: start through a linked folder with `--preserve-symlinks-main`, and an edited copy of `bkit-test-awake.mjs` that an upgrade leaves alone.
- The two tests that call the scripts through a link now also use that flag.
- Task 1 has the new lines. New Task 4 holds the upgrade work and depends on Task 1.
- `Out of Scope` names the one new sample file as the exception under `tests/fixtures/`.
- Q1 and Q2 are marked as decided by the owner, with the link. The assumption about the flag is gone.

### For information, not in the plan

`scripts/prettier/bkit-insert-ignore.mjs`, `scripts/secrets/bkit-secrets.mjs` and their template copies already resolve the called path, but not their own. Called through a linked folder with `--preserve-symlinks-main`, they still do nothing and exit 0 (I tried it). They are not among the 17, so they stay as they are.

### Notes for #1293 ([earlier notes](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269951402))

- **Times, 1 January 2027, UTC:** this turn began 01:26:00, commits done 01:28:43, push done by 01:30:53.
- **Agents:** none started in this turn. I edited the plan myself, as the message asked.
- **Refusals:** the guard held `git push` once more after the session resumed; the identical retry ran.
- **Did not fit:** the progress comment could not be found, so each step posted a new comment and added a row to `.bkit/friction.jsonl` (three rows).

**Next:** record the answer on the branch and send me the commit. I fetch it, merge it with `--ff-only`, read it with `bkit decisions answers` and go on with the build.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T01:44:08.000Z

## Cloud build stopped

**Why:** git refused to merge the commit with the recorded answer. The branch on GitHub is at `315e79dd9d0aee5fd9083c16f4bf42e002c37e37`, as announced. My clone is still at `427f6eee8f23fd2b275f860ff3e2d015638f1c78`. I have changed nothing, and no test or code is written.

`git merge --ff-only origin/feat/1400-gate-scripts-symlink` exited 1:

```
error: Your local changes to the following files would be overwritten by merge:
	docs/plans/202701/logs/1400-gate-scripts-symlink/status.jsonl
Please commit your changes or stash them before you merge.
Aborting
```

**Cause:** bkit adds one line to this run's log each time the session stops and starts again. My clone has two such lines that are not committed:

```
{"type":"engine-call","workflow":"build","at":"2027-01-01T01:31:49Z","noun":"context","verb":"provision","flags":[]}
{"type":"engine-call","workflow":"build","at":"2027-01-01T01:43:36Z","noun":"context","verb":"provision","flags":[]}
```

Your commit adds five other lines at the end of the same file. It changes nothing else. I had said that I would stop in this case, and your message did not cover it, so I did not work around the refusal.

**Q1 — Log lines:** may I move these lines out of the way for the merge and put them back after it?

- A) Move and put back — I copy the uncommitted lines to a file under `tmp/`, remove only them from `status.jsonl`, run the same `--ff-only` merge, and add them again at the end. No line is lost, and the next workflow commit takes them along. I do the same at every later merge of an answer, if the only local change is `context provision` lines in this file.
- B) Drop them — I remove the lines and merge. The log loses the record of these automatic calls.
- C) Stop — the build waits.

Recommended: A) Move and put back — it loses nothing, and without a standing answer every later answer commit would stop the same way.
Default if unanswered: the build waits for you.

**For #1293:** a resumed cloud session writes to the tracked `status.jsonl` before its first turn, so an answer commit that touches that file can never be merged with `--ff-only` right away. Fetch at 01:43:41 UTC, refused merge at 01:43:58 UTC, 1 January 2027. No agent was started, and nothing was pushed.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T01:47:31.000Z

## Cloud build stopped

**Why:** the merge worked, but bkit does not accept the recorded approval in this clone. If I went on, the agents that write the tests and the code would have to refuse every protected edit. No test and no code is written.

**The merge, as you described it:** I committed the two automatic log lines (`268d61dd5`) and merged without a conflict. Every row of both sides is still in `status.jsonl`, no other file differs, and `315e79dd9d0aee5fd9083c16f4bf42e002c37e37` is on the branch. The pushed commit is `e42444c2f8149860df169abb434ef6c08a740f15`. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and the gate passed (360 tests).

**What `bkit decisions answers` prints here:**

```
status: ASSUMED
| q | title | answer | by | assumed | rejected | deferred | fixTask | flag |
| 1 | Plan review | null | manager | true | false | false | null | manager answer outside an active managed run for 1400-gate-scripts-symlink |
approvedSensitive: null
```

**Cause:** bkit counts a manager's answer only where the clone has a marker file for the managed run, `.git/bkit-outbox/manage/{N}/active`, with a line that names this feature or its issue number (`managedRunFor` in `.bkit/core/engine/commands/lib.ts`). That file is on the owner's computer. Git never transfers it, so this clone has none. The same answer is probably accepted on your side.

**Q1 — Approval:** how should this clone learn that your answer counts?

- A) Marker in this clone — I create `.git/bkit-outbox/manage/1147/active` with the one line `1400-gate-scripts-symlink`. I then read the answer again, and go on only if it shows `Accept` with the full list of protected edits. The file is local and never committed. It also makes your later answers on this branch count here, and makes a failed build go to you first.
- B) Owner's confirmation — you record the approval as the owner's with `bkit decisions apply --by=owner --q=1 --confirm --reason-file=…` and push it. That is right only if the owner has approved this list in their own words. Later answers from you would hit the same problem.
- C) Stop — the build waits.

Recommended: A) Marker in this clone — it states what is already true, keeps the record of who answered, and solves it for every later answer.
Default if unanswered: the build waits for you.

I did not create the marker myself, because it decides whether an approval of protected files counts.

**For #1293**

- **Did not fit:** the marker of a managed run exists only on the owner's computer, so a cloud worker cannot use any answer that the manager records.
- **Times, 1 January 2027, UTC:** merge at 01:45:00, push done by 01:47:09.
- **Agents:** none started.
- **Refusals:** the guard held `git push` once, and the identical retry ran.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T02:13:33.000Z

## Cloud build stopped

**Why:** the approved list names a sample file that makes the slop check fail, so the group could not be pushed. Another file name fixes it, but that changes one line of the approved list, and I may not do that myself.

**Where the build is**

- The marker is in place. `bkit decisions answers` shows `Accept (assumed)` by `manager` without a flag, and `approvedSensitive` holds all 24 entries of the plan.
- The plan review is settled, and Steps 5 and 6 are done. The branch on GitHub is at `5926458e1699fb120843b7eca53290f01a3f9ffd`, and its push gate passed.
- The test agent wrote all 8 planned tests. It reports that the 8 fail because the behaviour is missing, and that the other tests in those files pass. bkit's own recorded run of the failing tests is still to come. No code of the four tasks is written.
- **Not pushed:** the four changed test files and the sample file exist only in this cloud clone. The push check would refuse them now because of the problem below.

**The problem:** the list says `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs`. That file is a third copy of the functions in `bkit-test-awake.mjs`, after the template and bkit's own copy. `pnpm bkit:slop:delta` then exits 1 with 33 added `structure.duplicate-function-signatures` findings, 11 for each of the three files.

I named the same file `bkit-test-awake-6.4.0.mjs.txt` for a trial: the slop check exits 0 with 0 findings. Then I put the approved name back. The build of #1399 met the same problem and used the same `.mjs.txt` name. The knowledge ledger records it as `third-copy-fixture-of-a-shipped-script-trips-duplicate-signature-slop`. The plan missed that entry.

**Q1 — Sample file:** how should the build get past the slop check?

- A) Name it `.mjs.txt` — in the list, the file name becomes `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`, with the same bytes and the same hash. I change that name in the plan and in the new test, and nothing else. I write the list into a new review question, `build-decision-1-2.md`, and push the plan and the question. You then record the approval of the corrected list, as before.
- B) Exception in the slop settings — the name stays, and `slop-scan.config.json` gets an exception for this file and this rule. That loosens a check and adds a further protected edit.
- C) Stop — the build waits.

Recommended: A) Name it `.mjs.txt` — it loosens no check, it follows the ledger and the earlier build, and it still fits the owner's "Q103 A", one sample file in that folder.
Default if unanswered: the build waits for you.

With A, the push of the plan and the question must come before the sample file and the tests are committed. They stay in the clone until the approval is there.

**For #1293**

- **Times, 1 January 2027, UTC:** answer read 01:57:49; decision settled 01:57:55; skills step done by 01:59:02; push done by 02:00:56; tests written by 02:12:18.
- **Agents:** `bkit-build-install-skills`, 35 s, report in the same turn. `bkit-build-plan-tests`, 11 min 7 s, started in the background although I asked for the foreground, report in a later turn.
- **Refusals:** the guard held `git push` once, and the identical retry ran.
- **Process note:** the test agent made two edits to test files through the shell instead of the edit tools, so the checks before an edit did not see them. It linted and ran both files afterwards.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T02:18:07.000Z

## Cloud build stopped

**Why:** the corrected list of protected edits is ready, and it waits for your recorded approval.

- **New commit:** `e9731a67dd36f4866ef9737579e7ae4a040227c4`, pushed to `feat/1400-gate-scripts-symlink`. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and the gate passed (360 tests).
- **Question to answer:** Q1 in `docs/plans/202701/logs/1400-gate-scripts-symlink/build-decision-1-2.md`. It is open, and I recorded no answer.

**The one line of the list that changed** (still 24 entries, the other 23 are identical):

- before: `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs`
- now: `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`

The rest of the line is unchanged: "new, byte for byte `.bkit/templates/scripts/ci/bkit-test-awake.mjs` of tag `v6.4.0`".

**Other changes in the plan:** the same name in the new-file note, the reuse table, the file section and the `CREATE` line of TASK 4. The note now says "The extra `.txt` keeps the slop check from reading it as code." The Derived Test Matrix does not name the file. The plan check reports 0 problems.

**Also in the commit:** the log rows and the new plan-check report, `build-plan-check.md`. The report lists the 8 planned test names as "already in use". That is expected, because the tests are already written in this clone. It is information only and not a problem.

**Not pushed, only in this clone:** the four test files, the sample file under its new name, and three logs of this step (two briefs and the test agent's log). `core.integration.test.ts` now reads the new name. With these files in place, the slop check passes with 0 findings.

**For the next merge:** your standing answer says to stop if any other file has local changes, and these files will be there. I read your last message as allowing exactly these files. I will merge only if your commit touches none of them, and stop otherwise.

**For #1293**

- **Times, 1 January 2027, UTC:** turn began 02:15:17, push done by 02:17:57.
- **Agents:** none started.
- **Refusals:** the guard held `git push` once, and the identical retry ran.

**Next:** record the approval and send me the commit. I merge it, read the answer and go on with the recorded run of the failing tests. Every agent I start from now on is told to change files with the edit and write tools only.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T03:22:27.000Z

## Cloud build stopped

The code for all four tasks is written and pushed (`746f4664f`), but group 1 is not verified yet. The build stopped because two generated files must change and they are not on the list of allowed files.

**Q1 — Two generated files:** May this build commit the new symbol count in `DETAILS.md` and `docs/capabilities.md`?

These files hold a generated map of the code. The changed-files gate gained one function, so `gate<br/>100 symbols · 4 files` becomes `gate<br/>101 symbols · 4 files`, on one line in `DETAILS.md` and two lines in `docs/capabilities.md`. Nothing else in them changes.

- A) Allow both files, for the output of the repo's own generator only. The build goes on with Step 8. Later fix rounds may move the same generated numbers again.
- B) Keep both files out. The code agent's `graph` check failed on the old count in `docs/capabilities.md`, so I expect the holistic gate to fail there too. Each `steps finish` that runs the generator also writes the numbers again, and I would have to undo them each time.

Recommended: A. The numbers only describe code that is already approved, and the repo's own check asks for them.
Default if unanswered: the run waits.

**What happened with these files:** I first undid the agent's change. `bkit steps finish` for the code step then ran the generator itself and committed both files in `b2b752363`. I took the three lines back out in `746f4664f`, so the pushed tree holds both files unchanged.

**State of the build**
- Recorded run of the failing tests: 8 of 8 planned tests failed for the missing behaviour, with no gaps.
- Tasks 2, 3 and 4 are logged `DONE` by the code agent. Its run of the changed-files checks had 2418 `related` and 8064 `named` Vitest tests passing, and 2 failing. It was not repeated after the generator ran.
- Task 1: the source changes are written, but 2 of its 3 tests still fail. They are `every template script with a start check runs through a symlinked folder` and `every bkit-own script with a start check runs through a symlinked folder`, in `ci-scripts.test.ts`. Their search expects `if (` and `process.argv[1]` on one line, and Prettier splits the approved check over several lines. The agent reports that all 3 pass in a scratch copy with a corrected search pattern on line 571. No planned test was edited. I plan to take this through the normal verify and test-restore steps, which needs no answer.
- Push: the hook printed `trial branch — bkit:gate:min instead of the full gate`, and its 360 tests passed.

**Also changed:** the code agent added one row to `docs/knowledge.jsonl`. It says that a new `ignores` entry in the slop template must go above `**/.bkit/templates/**`.

**For #1293**
- Red run 02:47:33–02:50:13 UTC. The code agent (`bkit-build-plan-tasks`) took 26 min 36 s, was started in the background by the host, and reported in a later turn.
- Refusals: the one-time hold on `git push`, and a one-time hold on the agent's first write to its scratch folder. Both identical retries ran.
- Did not fit: `steps finish` regenerates and commits `DETAILS.md` and `docs/capabilities.md`, which the list of allowed files does not cover.

Next after A: Step 8, starting with the recorded check of the planned tests.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T04:58:03.000Z

### Cloud build stopped

The fix for the review finding is written and its tests pass, but I cannot record it. Auto mode refused the repo's generator, and one of the two gate edits may need its own approval. Pushed: `f9856dbad`. There is no fix commit yet: the code is uncommitted in this clone and saved as `docs/plans/202701/logs/1400-gate-scripts-symlink/build-pending-group-2.patch`.

**Q1 — Generator:** May this build run `pnpm bkit:generate`?

Auto mode refused the code agent's call. The refusal as the agent reported it: "denied `pnpm bkit:generate` ([Destructive or Unwanted Actions])". `bkit steps finish` runs the same script itself when it records a code step. The answer of 03:22 UTC allows that, but after the refusal I did not start it, because that would do the refused thing another way. The script syncs the CLI list, formats the bkit sources, runs `pnpm build`, syncs the shared instructions, runs `bkit upgrade`, updates the render snapshots and refreshes the code graph. In group 1 the same step ran without a refusal.

- A) Allow — `pnpm bkit:generate` is allowed in this session, also through `steps finish`, and the build goes on
- B) Take over — the patch is applied and recorded on the owner's computer, and this session ends

Recommended: A) Allow — the script is the repo's own, and the workflow needs it after each code step
Default if unanswered: the run waits for you

**Q2 — Reporters in the shipped gate:** May `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` keep the reporters that a project's Vitest config sets?

Round 1 of the Build Challenge proved a second way in which this branch made the copied gate looser (MEDIUM, TASK 5). Without `BKIT_TEST_REPORT_DIR`, `related` now names its own reporters, and `--reporter` replaces the configured ones. A project's reporter that fails a run is then dropped, and the gate passes. The comment line you asked for is in, but it does not close this. The edit reads the configured reporters in a child process and names them beside `json`. If one cannot be named, `related` runs without `--reporter`, `named` leaves nothing out, and one line says so.

The decision row `1400-gate-script-edits-approved-as-listed` says "Any other change to a gate is a new question", and your instruction covers only the several-projects fix and the comment line.

- A) Accept — the edit stays as it is in the patch
- B) Comment only — the edit is taken out, the comment line stays, and the MEDIUM finding stays open for the owner to accept

Recommended: A) Accept — step 2: without it, the gate checks less than before this branch
Default if unanswered: the run waits for you

**State of the work**

- **Several projects (TASK 6), in both gates:** a file is left out of `named` only when the `related` report holds at least as many passed entries for it as `vitest list --filesOnly {files} --json` prints, and no entry that is not passed. If the list fails or is unreadable, nothing is left out and one line says so. The header of `scripts/gate/bkit-gate-changed.mjs` and `docs/testing.md` follow.
- **Your question on the JSON report:** it holds one entry for each project and file, checked with the installed Vitest 5.1.2. Your suggested way is safe.
- **Tests first:** three new tests, all red on the old code for the expected reason (`build-tests-red-2-2.md`). The code agent reports 38 of 38 tests passed in `scripts/gate/bkit-gate-changed.test.mjs`, and a pass of the gate for changed files. No existing assertion changed. The verify step has not run yet.
- **First red run not counted:** it lost the results of the last three tests. This is the known fault `gate-changed-test-file-ends-before-its-last-tests`; its row now holds this third case.
- **LOW row:** `insert-ignore-and-secrets-start-checks-miss-preserve-symlinks-main` is in `docs/failures.jsonl`.
- **Small point still open:** the fix moved the `lint` line in that header by one space. I correct it when the build goes on.

**Next after your answers:** record the code, verify group 2, push, holistic verify and gate, review round 2, push. I still stop before Step 12.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T04:59:39.000Z

Answered: Q106 A Allow it in the cloud session, Q107 B Keep today's behaviour there, by owner, 2027-01-01 05:20 UTC

**Two questions for the owner, from the stop of 04:58 UTC**

**Q106 — May the cloud build of #1400 run the repo's own generator?**

- **Background:** the fix for the last review finding is written and its tests pass. To record it, the workflow runs `pnpm bkit:generate`, which rebuilds the files that bkit generates from its sources. Claude's own safety check in the cloud session refused that command, although the same step ran there earlier today. Only the owner can allow it, because a manager may not talk a session past a refusal.
- **A) Allow it in the cloud session:** the owner types the sentence below into that session. The build goes on there and uses nothing of the owner's computer until its last test step.
- **B) Bring the build home:** the session stops, and a worker on the owner's computer applies the saved patch and finishes the build. It takes one of the three local slots on a computer that is already short of memory.

Recommended: A.

**Q107 — How should the shipped gate script keep a project's own test reporters?**

- **Background:** #1400 makes `bkit:gate:changed` skip a test file that has just passed. For that, the script asks Vitest (the test runner) for an extra report, and asking replaces the reporters that a project has set up itself. A project whose own reporter can fail a run would lose that failure. This touches only the copy that bkit ships to projects, and only when the script runs without a report folder: by hand or through `bkit tests changed`. The workflow's own gates, `bkit tests run`, always set that folder. The owner's earlier answer says that any other change to a gate is a new question.
- **A) Read the project's reporters:** the script starts a small second program that reads the project's Vitest settings and names the same reporters again. It is written and tested. It adds about 55 lines to a script that every project carries, and it depends on how each Vitest version presents its settings. If it cannot read them, it runs everything.
- **B) Keep today's behaviour there:** without a report folder, the script runs exactly as it does today and skips nothing. The 55 lines go, and two tests of this build follow. Price: runs by hand and through `bkit tests changed` in projects still repeat some test files, and the build needs one more round for the tests.
- **C) Comment only:** the script says in a comment that a project must name its reporters there. The gap stays open, and the owner accepts it.

Recommended: B (`Smallest change`, fewer moving parts). A and B both close the gap.

Until both are answered, this build waits. Everything else goes on.

## Issue comment — posted 2027-01-01T05:51:14.000Z

## Cloud build stopped

**Why:** only the owner's permission for `pnpm bkit:generate` is missing (Q106). It has to be typed by the owner in the cloud session, and it is not there yet. The edits for Q107 are done and pushed.

**Pushed:** `8265ad187fa1c4877fa24731d18ee753bdae25b9` on `feat/1400-gate-scripts-symlink`. The hook printed `trial branch — bkit:gate:min instead of the full gate`, and its 360 tests passed.

### What changed

- `aa2586eb3`: a test file is left out of `named` only when every Vitest project that includes it passed it. This is the fix for the landing review's MEDIUM finding, in both gate copies.
- `8265ad187`: the owner's answer Q107. Without `BKIT_TEST_REPORT_DIR`, the shipped gate calls `vitest related` as on `dev`: no `--reporter`, no JSON report, no `vitest list`, and `named` leaves no file out. With a report folder it works as before. bkit's own copy keeps the every-project check in both cases.
- The shifted `lint` line in the header of `scripts/gate/bkit-gate-changed.mjs` is corrected.

### Tests

- Changed through the takeover route, with decision row `1400-shipped-gate-skips-nothing-without-a-report-folder` as the reason: `the template gate leaves out only what a passing related run reported` and `both gates leave a file out only when every project passed it`. They now set a report folder and also assert that every file runs without one. No other assertion was loosened.
- Recorded before the code: 3 red, 0 gaps.
- After the code: 38 of 38 pass in `scripts/gate/bkit-gate-changed.test.mjs`, as the code agent reported. The independent check of group 2 has not run yet.

### Next, once the owner has typed the permission

Record the code of group 2, verify it, push, run the whole-build verify and gate, run challenge round 2, push, and stop before Step 12.

### Question for the owner

Do you allow `pnpm bkit:generate` to run in this session, also when `bkit steps finish` starts it? It rewrites only files the repo generates itself, such as `DETAILS.md` and `docs/capabilities.md`. Please type the answer in the cloud session: https://claude.ai/code/session_01JiT1Hq9vX2z8DDqy5ZP6ug

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2027-01-01T06:21:38.000Z

## Cloud build handed to the owner's computer

**Final SHA:** `25133271a47e2da56ae1efb5f2f0f5df0d33b271` on `feat/1400-gate-scripts-symlink`. It adds only log rows to `8265ad187`. The working tree here is clean, nothing is unpushed, and no agent is running. This session writes nothing more to the branch.

### Exact next step

Workflow Step 7 (Plan Execute), sub-step 8, for group 2: `bkit steps finish --step=build-plan-tasks --group=2`, with `--tier=normal` because this is a challenge group. The code is already committed, but **this step is not recorded**. It runs `pnpm bkit:generate` itself.

`build-plan-tasks-2-log.md` says `Verdict: FAIL` only because of its two `BLOCKED — bkit:generate` lines. TASKS 5, 6 and 7 are logged `DONE`, and `tasks open` lists none for group 2. Once the generator has run, have the code agent (`bkit-build-plan-tasks`) close those two lines before the step is recorded.

After that:
1. Step 8 for group 2: `tests green`, verify agent, group gate, first attempt.
2. Push.
3. Step 10, attempt 2: whole-build verify and gate.
4. Step 11, challenge round 2 of at most 3 (size large).
5. Step 12, the full test run.

### Generator

- Auto mode refused `pnpm bkit:generate` here earlier, for a code agent: `[Destructive or Unwanted Actions]`.
- The owner then typed the permission in this session, and I started it at about 06:19 UTC. The manager's handover arrived seconds later, so I stopped it while it was still checking formatting. It changed no file and gave no result. **Treat it as not run since the group 2 code.**
- Files it wrote for group 1: `DETAILS.md`, `docs/capabilities.md`, `dist/install/modules/core.js`, `.bkit/templates.md`, `.bkit/version`. Expect some of them to change again.

### Results not recorded in the workflow

- Reported by the code agent after TASK 7, not independently verified: 38 of 38 tests pass in `scripts/gate/bkit-gate-changed.test.mjs`, lint exits 0, and `bkit tests changed --fallback=bkit:gate:static` passes.
- I read the diffs against Q107 and found no loosened assertion. That does not replace Step 8.
- The whole-build verify and gate passed for group 1 only. Neither has run on the group 2 code.
- Both pushes of the group 2 code printed the trial-branch line and passed the short gate (360 tests). The full gate has not run.

### Open points

- **Challenge round 1:** security PASS, bugs CONCERNS with one MEDIUM finding, which became TASK 5. The landing review's MEDIUM finding became TASK 6, and Q107 became TASK 7. All three are built and wait for Step 8. I know of no other open finding.
- **For the reviewers:** the plan's `Sensitive-file changes` line for the shipped gate does not mention the report-folder condition. The edit follows Q107 (decision row `1400-shipped-gate-skips-nothing-without-a-report-folder`). I left the list alone, because extending it cancels the approval.
- **Runner fault, cause unknown:** `tests red` and `tests green` sometimes lose the last tests of `bkit-gate-changed.test.mjs`. It did not come back in 8 short repeats. If a few tests show as missing, check the count against 38 first. Ledger row: `gate-changed-test-file-ends-before-its-last-tests`.
- **LOW, recorded only:** `insert-ignore-and-secrets-start-checks-miss-preserve-symlinks-main` in `docs/failures.jsonl`.

### Answers and commits to look at

- **Several Vitest projects:** the JSON report holds one entry per project and file, and `vitest list --filesOnly --json` prints one entry per project and file. `--json` must come last, because a path after it is taken as the output file. Knowledge row: `vitest-reporter-flag-replaces-config-and-list-json-takes-an-output-path`.
- **Fix commits:** `aa2586eb3` (every-project rule, first version; its reporter-reading code was removed later) and `8265ad187` (final).

### Exists only in this cloud clone

- The managed-run marker and the workflow lock. I did not release the lock.
- The session folder with the manager's instructions (`prompt.md`, `brief-note.md`). The briefs made from them are on the branch.
- Raw gate logs in the outbox and `tmp/`. Their summaries are on the branch.

### For #1293 (Feature: Let /bkit-manage run cloud workers alongside local ones, https://github.com/cbartens/bkit/issues/1293), since the last stop comment

Times in UTC.

- Answers Q106 and Q107 merged about 05:33. Takeover test agent 3 min 2 s. Red run 3 recorded by 05:41. TASK 7 code agent 6 min 31 s. Push finished by 05:51. Permission typed by 06:19. Last push finished by 06:22.
- Both agents were started in the background and reported in a later turn.
- **Refusals:** the one-time hold on `git push` in each new turn, and the generator refusal above.
- **Did not fit:** the tests step refuses while source edits are uncommitted, so a first code version had to be committed before the tests were recorded. A permission that only the owner can type stopped the run for about half an hour.


---
_Generated by [Claude Code](https://claude.ai/code)_

## Plan — docs/plans/202701/1400-gate-scripts-symlink-plan.md — last committed 2027-01-01T05:34:56.000Z

# Gate scripts pass without running when called through a symlink Implementation Plan

## Context

[#1400](https://github.com/cbartens/bkit/issues/1400), managed run [#1147](https://github.com/cbartens/bkit/issues/1147). It fixes audit findings friction-7, friction-48 and friction-54 (`docs/audits/202612/friction.md`): ledger keys `symlink-entrypoint-noop`, `gate-runs-tests-twice` and `spike-code-reds-gates` in `docs/failures.jsonl`.

**Decided (owner, 2026-12-30):** the priority is `High`, although the count alone would give `Low`.

## Narrative

Three faults in the check scripts and settings bkit ships as templates.

1. **A gate can pass without running (`HIGH`).** Each script runs its main part only when the path it was called by equals its own path. Node resolves symlinks in one of the two and not in the other. So a script called by its full path through a symlinked folder does nothing and exits 0, and the gate reads as passed. Calls by relative path work.
2. **The changed-files gate runs some tests twice.** `bkit-gate-changed.mjs` first runs the tests that import a changed file (`related`), then the tests that name one (`named`). A test that does both runs in both.
3. **Throwaway spike code reaches the gates.** A design spike keeps its probe code under the plan's log folder. The slop and dead-code checks read it there and refuse the push.

## Success Criteria

- Every shipped script with this start check runs its main part when it is called through a symlinked folder, by full or relative path.
- A test file that a passing `related` run has already reported does not run again in `named`.
- The shipped slop settings ignore `docs/plans/**/spike/**`, and the template guide says to add the same folder to the dead-code tool.
- A gate never checks less than today: a test file runs at least once in every case, also when `related` passes for only some of its files.
- A start check that cannot resolve its path does not turn into a silent pass.
- Each of the 17 start checks runs the main part through a symlinked folder also when Node is started with `--preserve-symlinks-main`.
- `bkit upgrade` replaces an unedited `bkit-test-awake.mjs` of releases 6.3.0 and 6.4.0 with the corrected one.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The script is imported by a test or another script | The main part does not run, as today |
| The `related` run fails or reports no file list | `named` runs every file it found, as today |
| The `related` report is missing, empty or incomplete | Every file the report does not show as passed runs in `named` |
| `related` passes for only some of the files `named` found | The files it did not report run in `named` |
| The start check cannot resolve its path (the file was removed while it ran) | The script ends with an error, not exit 0 |
| Node is started with `--preserve-symlinks-main` (or `NODE_PRESERVE_SYMLINKS_MAIN=1`) and the script is called through a symlinked folder | The main part runs, as today |
| `bkit upgrade` finds an edited `bkit-test-awake.mjs` | The copy stays as it is, as today |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Each template script with a start check runs its main part through a symlinked folder, also with `--preserve-symlinks-main` | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| Each of bkit's own scripts with a start check runs its main part through a symlinked folder, also with `--preserve-symlinks-main` | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| A start check that cannot resolve its path ends with an error | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| A test that both imports and names a changed file runs once, with the installed Vitest | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| Only a file that a passing `related` run reported is left out of `named`, in both gates | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| The shipped slop settings ignore the spike folder | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| The upgrade replaces an unedited 6.4.0 `bkit-test-awake.mjs` with the current template | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 4 |
| the template gate keeps the reporters the project configures | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 5 |
| both gates run a file again that one of its projects has not run | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| both gates leave a file out only when every project passed it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| the template gate leaves out only what a passing related run reported | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 7 |
| both gates leave a file out only when every project passed it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 7 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Edge Cases and Derived Test Matrix above. They correctly describe what "done" looks like.

## Out of Scope

From the session prompt of this build:

- "Every other place that already compares real paths stays as it is, and so do `tests/experiments/` and `tests/fixtures/`." One exception, from the owner's answer ["Q103 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247): `tests/fixtures/machine-lock/` gains one new file. Every existing file there stays as it is.

From the owner's answer "Q57 A":

- "Your decision to move that code to `tmp/bkit/` is built later with [#1382 — Keep run logs out of Git; save what resume, stats and harvest need](https://github.com/cbartens/bkit/issues/1382). Until then it still lies in this folder."

## Breaking Changes & Naming Review

No database, route or API contract changes. One new file: the fixture `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`. The extra `.txt` keeps the slop check from reading it as code.

**Behaviour that reaches projects**, when they copy the templates again (`bkit upgrade` does not rewrite these copies, except an unedited `bkit-test-awake.mjs`):

- A gate called through a symlinked folder now runs, so it can fail where it passed without running.
- The changed-files gate no longer runs a test twice.
- The slop check no longer reads spike folders.

The owner approved these edits on 30 December 2026: ["Q57 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8213239547) and, for `scripts/ci/bkit-test-powers.mjs`, ["Q73 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8220365047). On 1 January 2027 the owner added the script's own real path in the 17 start checks and the five files of TASK 4: ["Q102 A, Q103 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247). The list below is complete. It gives each start check on one line; Prettier breaks the ones longer than 100 characters over several lines.

**Sensitive-file changes:**

- `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`; `import path from "node:path"`, used nowhere else, becomes `import fs from "node:fs"`.
- `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the start check becomes `if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {`; `realpathSync` joins the existing `node:fs` import; in the `node:url` import, `pathToFileURL`, used nowhere else, becomes `fileURLToPath`.
- `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`; `import fs from "node:fs"` is added; in the `node:url` import, `pathToFileURL`, used nowhere else, becomes `fileURLToPath`.
- `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: the start check becomes `if (fs.realpathSync(process.argv[1] ?? "") === fs.realpathSync(fileURLToPath(import.meta.url))) {`; in the `node:url` import, `pathToFileURL`, used nowhere else, becomes `fileURLToPath`.
- `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `scripts/ci/bkit-check-capstone.mjs`: the same bytes as its template.
- `scripts/ci/bkit-check-dependency-audit.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-awake.mjs`: the same bytes as its template.
- `scripts/ci/bkit-test-file.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `scripts/ci/bkit-test-powers.mjs`: the start check (line 49) becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same bytes as its template.
- `scripts/cleanup/bkit-tmp-prune.mjs`: the same bytes as its template.
- `scripts/gate/bkit-gate-changed.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`. A test file that a passing `related` run has reported is left out of `named`; if `related` fails or reports no file list, `named` runs everything, as today.
- `scripts/harvest/bkit-harvest.mjs`: the start check becomes `if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {`.
- `.bkit/templates/slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.
- `slop-scan.config.json`: `ignores` gains `docs/plans/**/spike/**`.
- `.bkit/core/engine/install/modules/core.ts`: `SHIPPED_AWAKE_HASHES` gains the entry `"4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8"`, the text of releases 6.3.0 and 6.4.0.
- `dist/install/modules/core.js`: rebuilt by `pnpm build` from that change, with the same entry.
- `.bkit/core/engine/install/modules/core.integration.test.ts`: one new test, `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once`. No existing test changes.
- `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`: new, byte for byte `.bkit/templates/scripts/ci/bkit-test-awake.mjs` of tag `v6.4.0`.
- `docs/migrations.md`: in the row `Machine-lock copies without the hold limit`, the versions `6.1.0-6.2.x` become `6.1.0-6.4.x`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

From the issue:

- **Sensitive files:** these scripts and settings are gates, so the owner approves the exact edits before they are made. Task 2 changes which checks run.

Found while planning:

- **Assumption:** whatever imports one of these scripts has an existing file or no path in `process.argv[1]`. [check this first] With any other value, such as a plain argument after `node -e`, `fs.realpathSync` throws `ENOENT`, so the import fails instead of skipping the main part.
- **Assumption:** a file path in the Vitest report can be matched to the test name Git lists. A path that does not match only makes that file run twice.
- **Q1 — Compare real paths on one side or both:** decided by the owner on 1 January 2027, ["Q102 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247): both sides. Each of the 17 start checks also resolves the script's own path, `fs.realpathSync(fileURLToPath(import.meta.url))`, as `scripts/gate/bkit-text-ceiling.mjs` does. With `--preserve-symlinks-main`, Node keeps the link path as the script's own path, so resolving only the called path would skip the main part with exit 0.
- **Q2 — The hash of the replaced wrapper:** decided by the owner on 1 January 2027, ["Q103 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247): add it. TASK 1 makes today's text of `bkit-test-awake.mjs` (releases 6.3.0 and 6.4.0) an older one, and `SHIPPED_AWAKE_HASHES` must hold it for `bkit upgrade` to replace an unedited copy. This extends a migration and rewrites 0 files in this repository.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations

- **Smallest approach:** correct only the start check. It leaves out the `named` filter and the spike pattern, and gives up the success criteria on double test runs and spike code. Not taken: the owner chose all three with "Q57 A" (`Decision order` step 4, goal "Quality code out").
  - Suggestion, "Smallest fix", word for word: "Task 1 alone removes the false pass. Tasks 2 and 3 touch the same files and settings."
  - Suggestion, "How it was found", word for word: "The December 2026 friction audit. The false pass was reproduced with a two-line copy of the start check. The other two come from recorded runs and reading the code."
- **Reading the JUnit report to learn what `related` ran:** not recommended. The template gate writes one only when `BKIT_TEST_REPORT_DIR` is set, and the engine's parser is not available to a copied script. Vitest's built-in JSON reporter lists each file with its status (step 6).
- **One shared start-check helper:** rejected. Each template is copied on its own, and the approval allows only the line change (`Scope discipline`).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None |
| Security | `docs/security.md` | yes | `docs/security.md` § Shell Injection | partial | Nothing on start checks. The issue and the owner's answers are the evidence. No task passes input to a shell |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Where tests live, § Test first, § Local test sleep prevention, § Runner configuration | partial | TASK 2 rewrites the `Changed files` bullet of § Runner configuration |
| Data schema | `docs/data-schema.md` | no: no database | none | none | None |
| Design | `docs/design.md` | no: no UI | none | none | None |
| Observability | `docs/observability.md` | no: no log names change | none | none | None |
| Deployments | `docs/deployments.md` | no: CI and release are unchanged | none | none | None |
| Setup | `docs/setup.md` | no: no command changes | none | none | None |
| Noise | `docs/noise.md` | no: no signal is lowered | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Start a script's main part through a symlinked folder | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` and the 16 other start-check files under `Sensitive-file changes` | `git grep -n "process\.argv\[1\]" -- '*.mjs' '*.js' '*.cjs' '*.ts' ':!dist'` | `scripts/gate/bkit-text-ceiling.mjs` already resolves both paths | EXTEND | Each start check takes the same two calls |
| Prove a script runs through a symlinked folder | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | `ls .bkit/core/engine/audits/templates/`; `grep -n` of the file's tests | The file already runs every shipped `.test.mjs` as its own process | EXTEND | Add tests in a block of their own |
| Know which test files `related` ran | `scripts/gate/bkit-gate-changed.mjs` and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` | `grep -n "related\|named"` on both gates; `git grep -n "testResults\|parseJunit"`; `class JsonReporter` in the installed Vitest; `grep -niE "gate-changed\|spike\|realpath" docs/capabilities.md` (no owner) | Vitest's built-in JSON reporter; `parseJunit` in the engine, which a copied script cannot import | EXTEND | Both gates ask `related` for the JSON report and filter `named` by it |
| Keep spike code out of the slop check | `.bkit/templates/slop-scan.config.json` and `slop-scan.config.json` | `cat` of both files; `grep -n "slop\|knip\|dead-code" .bkit/core/.bkit/templates.md` | The `ignores` list of each file | EXTEND | One pattern in each |
| Replace an unedited older wrapper on upgrade | `.bkit/core/engine/install/modules/core.ts` | `grep -n "SHIPPED_AWAKE_HASHES" -A22` of the file; `grep -n "machine-lock/"` of `core.integration.test.ts` | `migrateHoldSupervisor` replaces each copy whose hash is in `SHIPPED_AWAKE_HASHES` | EXTEND | One more entry in the list |
| Hold the 6.4.0 wrapper text for the upgrade test | `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt` | `ls tests/fixtures/machine-lock/`; `sha256sum` of the wrapper template at each tag from `v6.1.0` to `v6.4.0` | `bkit-test-awake-6.1.1.mjs` holds another text | NEW | The test needs the exact bytes of that release |

## Architecture & Component Changes

**Ledger rows:** None

### Gate scripts

#### [MODIFY] `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`

- **Existence Check:** the file exists, as do `scripts/gate/bkit-gate-changed.mjs` and the other start-check files.
- Start check (all 17 files) and, in the two gates, the `named` filter.

### Settings and guide

#### [MODIFY] `.bkit/templates/slop-scan.config.json`

- **Existence Check:** the file exists, as does `slop-scan.config.json`.
- One `ignores` pattern, and one line in `.bkit/core/.bkit/templates.md`.

### Upgrade

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** the file exists, as do `core.integration.test.ts`, `docs/migrations.md` and `dist/install/modules/core.js`.
- One entry in `SHIPPED_AWAKE_HASHES`.

#### [NEW] `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`

- **Existence Check:** the folder holds only the 6.1.1 text of this wrapper.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Shipped gate scripts and settings

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Compare real paths in every start check
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`: start check, exactly as listed under `Sensitive-file changes`
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`: the same, with its import swap
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`: the same
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the same
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the same, with its imports
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`: the same, with its imports
  - **UPDATE:** `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same, with its import, keeping `?? ""`
  - **UPDATE:** `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: the same
  - **UPDATE:** `scripts/ci/bkit-check-capstone.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/ci/bkit-check-dependency-audit.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/ci/bkit-test-file.mjs`: start check
  - **UPDATE:** `scripts/ci/bkit-test-powers.mjs`: start check
  - **UPDATE:** `scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/cleanup/bkit-tmp-prune.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: start check
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: start check
  - **UPDATE:** `.bkit/core/engine/audits/templates/ci-scripts.test.ts`: the three tests below, in a block of their own
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: its start check already resolves both paths
  - **READ:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: which own copies must match their template byte for byte
  - **DONE WHEN:** `git grep -nE 'path\.resolve\(process\.argv\[1\]\)|pathToFileURL\(process\.argv\[1\]' -- .bkit/templates/scripts scripts` prints nothing, so no template or own copy compares an unresolved `process.argv[1]`; each of the 17 start checks also resolves the script's own path, exactly as listed; no start check catches a failure of `fs.realpathSync`; the symlink tests call each script by full and by relative path, and each of the 17 also by full path with `--preserve-symlinks-main`, from a scratch folder so no script acts on this checkout (`bkit-harvest.mjs` under `tsx`); importing a script still runs no main part; `dogfood-templates.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder` fails on a script that exits 0 without output, in a normal start or with `--preserve-symlinks-main`
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder` fails on a script that exits 0 without output, in a normal start or with `--preserve-symlinks-main`
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `a start check that cannot resolve its path does not pass` fails on a script that runs or ends without the resolve error when `fs.realpathSync` throws for its called path

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Run each test file once in the changed-files gate
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: `related` writes a Vitest JSON report to a fresh temporary path, and `named` leaves out the files it shows as passed, only when `related` exited 0
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: the same
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the three tests below, as new `test()` blocks
  - **UPDATE:** `docs/testing.md`: the `Changed files` bullet says `named` leaves out what a passing `related` run reported
  - **READ:** `runnerCommand` in `scripts/ci/bkit-test-file.mjs`: how the `named` batch starts Vitest
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a test that imports and names a changed file runs once; a failed `related` run, or a missing, empty, truncated or partial report, leaves every unreported file in `named`; no Vitest run starts with an empty file list; `node` and `bats` files are never left out; the `related` run keeps every reporter it has today (a `--reporter` argument replaces the configured ones, so the console and JUnit reporters are named too); the report is removed afterwards
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `a test reported by related is left out of named` fails on the second run of a test that imports and names a changed file, with the installed Vitest in a scratch repository
    - `scripts/gate/bkit-gate-changed.test.mjs` `the gate leaves out only what a passing related run reported` fails on a reported file running again in `named`; it also holds that an unreported file, a failed run and a missing, empty or truncated report keep their files in `named`
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate leaves out only what a passing related run reported` fails on a reported file running again in `named`; it holds the same cases for the template copy

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Keep spike code out of the slop and dead-code checks
  - **UPDATE:** `.bkit/templates/slop-scan.config.json`: ignore `docs/plans/**/spike/**`
  - **UPDATE:** `slop-scan.config.json`: the same
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: say to add the same folder to the dead-code tool's ignore list
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: the test below, in a block of its own
  - **READ:** `.bkit/authoring.md`: the sections its `Which Sections Apply` table lists for `.bkit/*.md`
  - **DONE WHEN:** probe code in a spike folder raises no slop finding; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered the installed guide and `pnpm bkit check` reports no drift; `pnpm bkit:lint:prose` and `dogfood-templates.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `slop settings ignore the spike folder` fails on the missing pattern

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Let the upgrade replace the older wrapper
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: the `SHIPPED_AWAKE_HASHES` entry, exactly as listed under `Sensitive-file changes`
  - **CREATE:** `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt`: byte for byte `git show v6.4.0:.bkit/templates/scripts/ci/bkit-test-awake.mjs`
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: the test below, beside the 6.1.1 one; it reads the fixture inside the test, so a missing file fails only this test
  - **UPDATE:** `docs/migrations.md`: the versions of the row `Machine-lock copies without the hold limit`, as listed
  - **UPDATE:** `dist/install/modules/core.js`: rebuilt by `pnpm build`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the SHA-256 of the fixture is the new entry; an unedited copy of that text becomes the current template, and an edited copy stays as it is; `pnpm build` leaves no further change in `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once` fails on the older wrapper staying in place

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A project's own Vitest reporter refuses a run, and the copied changed-files gate now passes it, because `related` drops that reporter and `named` then leaves the file out
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:579` · **Round:** 1
  - **DONE WHEN:** without `BKIT_TEST_REPORT_DIR`, the template's `related` run also runs the reporters the project's Vitest config sets, so a reporter that fails the run fails the gate; one comment line at the reporter list for `BKIT_TEST_REPORT_DIR` says that a repo whose own Vitest config names other reporters must name them there too, because `--reporter` replaces them; the way to do it is TASK 7, as the owner decided (`docs/decisions.jsonl`, key `1400-shipped-gate-skips-nothing-without-a-report-folder`)
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the `related` reporters, and the comment line
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the test below, as a new `test()` block
  - **READ:** `reportingGate` in `scripts/gate/bkit-gate-changed.test.mjs`: its scratch repository holds no `vitest` package today
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate keeps the reporters the project configures` fails on the template gate exiting 0, with the installed Vitest in a scratch repository whose configured reporter sets exit code 1 for a file that ran no test

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The changed-files gate leaves a test file out after one Vitest project passed it, so a failure of the same file in another project is never seen
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:748` · **Round:** 1
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: leave a file out only when `related` reported it as passed in every project that includes it
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: the same; the `named` line of its header names the exception
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the two tests below, as new `test()` blocks; the fake tool of `reportingGate` also answers `list`, with no existing assertion changed
  - **UPDATE:** `docs/testing.md`: the `Changed files` bullet says that every project must have passed the file
  - **DEPENDS ON:** 5
  - **DONE WHEN:** in both gates, `named` leaves a file out only when the `related` report holds at least as many passed entries for it as `vitest list --filesOnly {files} --json` prints, the list prints at least one, and the report holds no entry for it that is not passed; `--json` is the last argument, because Vitest reads a path after it as an output file; the list is called only when a file could be left out; when the call fails or prints something unreadable, nothing is left out and one line says so; neither script reads the Vitest config for the word `projects`
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates run a file again that one of its projects has not run` fails on a gate exiting 0, with the installed Vitest and two projects `a` and `b` that both include `two.test.ts`, which names `impl.a.js`, is related to it only in `a`, passes in `a` and fails in `b`
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates leave a file out only when every project passed it` fails on a file left out with fewer passed entries than the list prints, with an entry that is not passed, or after a list that failed, was unreadable or was empty; it also holds that a file with a passed entry for every project is left out, and that no list is called without a file to leave out

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Without a report folder, the shipped changed-files gate names no reporter and leaves no test file out
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: without `BKIT_TEST_REPORT_DIR`, `related` runs without any `--reporter` and without the JSON report, and `named` runs every file; `READ_REPORTERS`, `configuredReporterArgs` and everything only they need go
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: only the spacing of the `lint` line in its header; its several-projects check stays as it is
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the two tests below; the cases that expect the template gate to leave a file out get a report folder, and one new assertion in each shows that the template gate without one runs every file and calls no list; no other assertion gets looser, and `the template gate keeps the reporters the project configures` stays as it is
  - **UPDATE:** `docs/testing.md`: where it describes the shipped gate
  - **UPDATE:** `docs/knowledge.jsonl`: the row `vitest-reporter-flag-replaces-config-and-list-json-takes-an-output-path`, where it describes the shipped gate
  - **READ:** `docs/decisions.jsonl`: key `1400-shipped-gate-skips-nothing-without-a-report-folder`, the owner's decision, and the reason the expectation of the two tests changes
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** without `BKIT_TEST_REPORT_DIR`, the template gate calls `vitest related` with no `--reporter` and no `--outputFile` argument, calls no `vitest list`, and `named` runs every file it finds; with it, the JUnit reporters, the JSON report and the check that every project passed the file stay as TASK 6 made them; the template holds no code that reads the Vitest config; the comments and the header say what the code does
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate leaves out only what a passing related run reported` fails on the template gate leaving a file out, or naming a reporter, without a report folder; its other cases run with a report folder
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates leave a file out only when every project passed it` fails on the template gate calling the list, or leaving a file out, without a report folder; the cases of its template half run with a report folder

<!-- bkit:task 7 end -->
<!-- bkit:group 2 end -->
