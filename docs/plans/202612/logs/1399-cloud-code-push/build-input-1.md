## Session Prompt — this run's, newer than everything below

/bkit-build #1399

The setup check is accepted. Here is the real task: build TASK GROUP 1 of issue #1399 — Get a code push through the full checks from every cloud host, https://github.com/cbartens/bkit/issues/1399. You are the fourth cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer. The owner asked for this cloud build in the manager's chat on 29 December 2026: "How about we start another cloud worker for 1399?"

You sit on the kind of machine where these tests fail, so you can see each failure before the fix and its absence after it.

I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1399-cloud-code-push:refs/remotes/origin/feat/1399-cloud-code-push dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1399-cloud-code-push` must print 723f2aa7f89c2e231a7ae64d7bf9ba2a30188cda. If it does not, stop and say so.
2. `git switch -c feat/1399-cloud-code-push --track origin/feat/1399-cloud-code-push`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1399` and work through it. The feature id is `1399-cloud-code-push`. Work in this clone and adopt this branch; do not make another one. The branch is ahead of `origin/dev` by design: never rebase it or reset it to `origin/dev`.

Scope of this build:

- Only TASK GROUP 1: TASKS 1, 2, 6, 7 and 8. TASK GROUP 2 (TASKS 3, 4 and 5) needs this work on GitHub's `dev` first, and the manager starts it later. The plan names it as out of scope for this build, with that reason, and the success criteria marked "After TASK GROUP 2" move there with it. The issue stays open after this build.
- The pattern that blocks force pushes stays as it is: it is an open question for the owner.
- No test is skipped, no assertion is removed or loosened, and no time limit is raised.
- TASK 8 stays inside this repository's own files. `bkit-test-awake.mjs` ships to every project, so it must not carry the `setpriv` start.

Before you change anything, run each of the failing tests on this machine without the `setpriv` prefix, by naming their files, and keep the failure output: the 15 permission tests in 8 files, the 2 in `husky-pre-push.integration.test.ts` and the 2 in `machine-lock.integration.test.ts`. That is the "before" evidence for TASKS 6, 7 and 8.

Protected edits: the owner has approved the start of this build, but not its protected edits yet. The plan must list every one under `Sensitive-file changes`, each with the exact file and the exact change:

- TASK 2: `cancelShell` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`, its copy in `scripts/ci/`, and the one new hash in `SHIPPED_AWAKE_HASHES` in `.bkit/core/engine/install/modules/core.ts`.
- TASK 8: the new start script in `scripts/ci/`, and each command in `package.json`, `scripts/ci/bkit-test-file.mjs` and `scripts/gate/bkit-gate-changed.mjs` that starts through it.
- `dist/`, `.bkit/version` and the installed copies, rebuilt from the changed sources, and anything else that `.agents/rules.md` counts as sensitive.

The convert step tends to write `None` there even when its input says otherwise: correct that before you build the question. At the `PLAN_REVIEW` pause:

- Post an issue comment titled "Plan ready for the owner's review". It lists each protected edit with its exact file and change, the plan's path and commit, and anything that is open or uncertain. Then push the plan and end your turn.
- Do not record an answer there. The manager asks the owner and sends you the answer.

Allowed files: those in TASK GROUP 1, the test files next to them, the installed copies and `dist/` that the repo's own commands rebuild, `docs/testing.md` and other docs that describe how the tests start, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Anything else: stop and report the file, the exact change and the reason.

Until TASK 8 works, put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. After TASK 8 works, leave it out everywhere, because that is the proof.

Pushing:

- Push after the plan is written and after each passed task group: `git push origin feat/1399-cloud-code-push`, alone in its command. No timestamp or other command in the same call: the text ` +%FT%TZ` matches the pattern that blocks force pushes. Push only that branch. The bkit guard holds the first push once: repeat it unchanged.
- The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- Four lines in `.husky/pre-push` give this branch its short checks. The owner approved them for every cloud build branch of this run ("Q18 A", 29 December 2026). Leave them alone until the ending below. A reviewer who flags them: answer with https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870.
- If a check refuses a push, do not push again without a fix, and never skip the checks. If the cause is outside your allowed files, stop and report the failing check and the error text.
- If the remote branch holds a commit you do not have, stop and report it.

The ending differs from the other cloud builds, because a push with the full checks is what this issue is about:

1. Go on through the holistic gate and the Build Challenge rounds, and push with the short checks.
2. Run Step 12, the full test run, here, without the `setpriv` prefix. It takes about 18 minutes. Go on through its fix route if a test fails because of this build. If a test fails for another reason, stop and report it.
3. When it passes, run `git revert --no-edit 723f2aa7f89c2e231a7ae64d7bf9ba2a30188cda`, which takes the four hook lines out again, and check that `.husky/pre-push` equals the one on `origin/dev`. Then push the branch once more, in the background, with its output in a file under `tmp/`. This push runs the full checks. Do not retry it if it fails.
4. Report the exit code, the time, the test counts and any failed test in the last comment. If the push fails, report the unpushed SHA too and stop.

No pull request, no roadmap row, no write to `dev` on GitHub, no other branch. Do not close the issue.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- At any other question that needs a person, show it word for word and end your turn. The manager answers.
- Report any refusal word for word, and never try the refused thing another way.
- Whenever you stop, for any reason, first post an issue comment on #1399 that says why. I see your issue comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long each push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit a branch cut from local `dev`.

## Issue description — oldest

### Narrative

Before a push, Git's pre-push hook runs bkit's checks. A commit that only touches `docs/` gets a short set. A commit with code gets the full test suite.

No cloud session has pushed a code commit through the full suite yet. A cloud build worker has to do exactly that.

<!-- prettier-ignore -->
| Host | Docs commit | Code commit |
| --- | --- | --- |
| Codex Cloud | Works: pushed in 189 s on 29 December 2026, with no workaround | Stopped by the full suite four times, by different tests |
| Claude on the web | Never tried | Not with the full suite yet. A full run of the same checks on 29 December 2026 took 17 min 58 s, and 19 tests failed because of the machine. Pushes with the short checks (`bkit:gate:min`) work |
| Cursor Cloud Agents | Never tried | Never tried |
| Antigravity Remote Agents | Never tried | Never tried |

On Codex, five causes were found. Three are fixed on `dev`:

<!-- prettier-ignore -->
| Cause | State |
| --- | --- |
| `junit.test.ts` read a dead process as a running one | Fixed in `6bd066ff2` |
| `NO_COLOR` from Codex and `FORCE_COLOR` from `.husky/pre-push` made Node print a warning that two tests did not expect | Fixed in `2e173df44` |
| The Ctrl-C test in `bkit-test-awake.test.mjs` failed and left two helpers running, so the push waited 720 s | The wait is fixed in `602f8951d`. The rare failure is not |
| Codex's first process never clears dead processes. One test run left about 6,600, `ps` took 1.2 s, and `bkit-test-awake.test.mjs` timed out | Open. A small parent process that clears them kept the count near 80 in three trial pushes |
| One guard test in `guardrails-tiers.test.ts` runs against the real clock, and a slow machine reaches the guard's own time limit first | Open |

On Claude on the web, four causes were found on 29 December 2026. CI passed the same tests on the same commit, `703c1a6c3`:

<!-- prettier-ignore -->
| Cause | Effect | State |
| --- | --- | --- |
| The session runs as `root`, and `root` ignores file permissions | 15 tests in 8 files fail, because they lock a file and expect an error: the `lib`, `decisions`, `ledgers`, `run-facts`, `steps`, `tests-jump`, `workflows-close` and `worktrees` tests under `.bkit/core/engine/commands` | Open (TASK 8). All 15 pass when the tests run behind `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. That prefix must not stand in front of `git push`, because bkit's guard does not recognise a push behind it |
| Claude Code puts its own version of `rm` first on `PATH`, and the test helper `pathWithoutDirenv` links it into a folder where it cannot find the real `rm` | 2 tests in `husky-pre-push.integration.test.ts` fail with exit code 127: "direnv not on PATH → gates run, no warning" and "no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it" | Open (TASK 6) |
| The machine clears a finished process about 2 seconds late, and the test helper `pidAlive` counts it as still running until then | 2 tests in `machine-lock.integration.test.ts` fail: "grandchildren of the command are stopped with it, and the wrapper's own caller is not signalled" and "a grandchild whose parent exited is stopped with the command at the hold limit" | Open (TASK 7) |
| bkit's settings block force pushes with the pattern `git push * +*`, and it also matches a ` +` anywhere later in the same command, such as `date -u +%FT%TZ` | Claude Code refuses an ordinary push outright, and no retry helps. It can happen on any computer, not only in the cloud | Open, see Open Questions. Until then, run the push alone in its command |

### Success Criteria

- After TASK GROUP 2: on Codex, Claude, Cursor and Antigravity, a new cloud session set up from the generated `bkit-cloud.md` pushes one commit with code to a `feat/*` branch. The full pre-push checks run and pass, with no `--no-verify`, no pull request and no Actions run.
- After TASK GROUP 2: on Claude and Cursor, bkit's guard holds the first `git push` once, and the identical retry runs.
- The two open test causes from Codex no longer depend on the machine's speed.
- The 19 tests that failed on Claude on the web pass there, with no test skipped and no assertion removed.
- After TASK GROUP 2: `.bkit/core/.bkit/cloud.md` says for each host whether a code push works, how long it takes, and anything the reader must do first.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The clean-up of dead processes is still needed on Codex after TASK 1 and TASK 2 | Build TASK 4. Otherwise skip it |
| The command line loses its connection to the Codex session after about five minutes | Continue the same session and read the result there. Exit code 1 does not mean that the push failed |
| The checks take longer than a host lets a session run | Record the time and the limit on this issue, and stop on that host |
| A host refuses the push for missing write access | Name the GitHub app or token permission that is missing. Changing it is the owner's decision |
| Antigravity stops with "Individual quota reached" | Record it, and run that check after the quota resets |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| The guard answers with a firm refusal for a 56 KB command that also writes a protected file, whatever the machine's speed | unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| After Ctrl-C the wrapper waits for a worker whose parent exits before `ps` answers | unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` |
| The hook tests without `direnv` pass when a stand-in for `rm` comes first on `PATH` | integration | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` |
| A finished process that is not cleared yet counts as stopped | integration | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` |
| As `root` on Linux bkit's own test commands start without the two file-permission powers, and for any other user or system the command is unchanged | unit | A test file next to the new start script in `scripts/ci/` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Remove the causes
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Take the machine's speed out of the guard test
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: the test "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" checks its answer under the controlled CPU clock that the deadline tests next to it use
  - **DONE WHEN:** the test passes with the real clock slowed down, and still fails when the guard answers anything but the firm refusal
  - **TEST FIRST:** n/a — the change is to the test itself
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Make the wrapper find every worker after Ctrl-C
  - **UPDATE:** `cancelShell` in `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: know the process tree before the signal arrives, as `holdLimit` does once a second
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: the same change, because the two files stay identical
  - **UPDATE:** `SHIPPED_AWAKE_HASHES` in `.bkit/core/engine/install/modules/core.ts`: add the hash of the template text that this task replaces, so that an unedited copy in a project is still updated
  - **DONE WHEN:** the Ctrl-C test passes with a `ps` that takes 350 ms longer
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `waits for a worker whose parent exits before ps answers` fails when the wrapper returns early
<!-- bkit:task 2 end -->
<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Let the hook tests without `direnv` keep the machine's own `PATH` folders
  - **UPDATE:** `pathWithoutDirenv` in `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`: keep each `PATH` folder as it is, and link only the tools of a folder that holds `direnv`
  - **DONE WHEN:** the two tests pass with a stand-in for `rm` first on `PATH`, and the hook still finds no `direnv`
  - **TEST FIRST:** n/a — the change is to the test helper itself
<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Count a finished process as stopped before the machine clears it
  - **UPDATE:** `pidAlive` in `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`: read the process state with `ps` and count `Z` as stopped, as `isRunning` in `.bkit/core/engine/commands/workflow/junit.test.ts` does
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and its copy in `scripts/ci/`: the same for the three checks that use `process.kill(pid, 0)`
  - **DONE WHEN:** the two tests pass on Claude on the web, and still fail when a child process really survives
  - **TEST FIRST:** n/a — the change is to the test helper itself
<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Run bkit's own tests without `root`'s file-permission powers
  - **CREATE:** one small start script in `scripts/ci/`, for bkit's own checkout only, as `scripts/ci/bkit-test-limits.mjs` is. On Linux, as `root` and with `setpriv` present, it starts the test command through the `setpriv` prefix from the table above. Everywhere else it starts the command unchanged
  - **UPDATE:** every command of this repository that starts Vitest: the scripts in `package.json`, `scripts/ci/bkit-test-file.mjs` and `scripts/gate/bkit-gate-changed.mjs`
  - Do not change `bkit-test-awake.mjs` for this. It ships to every project, and a project whose container runs as `root` with files of another user would lose write access to them
  - The push stays a plain `git push`, so bkit's guard still sees it
  - **DONE WHEN:** the 15 tests pass in a session that runs as `root`, no shipped file changes for this task, and nothing changes for any other user
  - **TEST FIRST:**
    - a test next to the new script, `starts the tests without the file-permission powers when it runs as root on Linux`, fails because the script does not exist yet
<!-- bkit:task 8 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->
### TASK GROUP 2: After group 1 is on GitHub, prove a push on each host
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Push one code commit from each host
  - **READ:** the `bkit-cloud.md` of each host, for the setup and the environment ID
  - For each host, in the order Codex, Claude, Cursor, Antigravity: start a new session from `dev`, commit a comment change in one code file, and push it once to `feat/{this issue}-cloud-check-{host}`
  - On Codex, run it without the parent process that clears dead processes, and note how many are left at the end
  - Ask the owner before the first push, and before deleting the test branches
  - **DEPENDS ON:** 1, 2, 6, 7, 8
  - **DONE WHEN:** a comment on this issue lists for each host the exit code, the time, the test counts and any failed test
  - **TEST FIRST:** n/a — live check against the hosts
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Clear dead processes on Codex during the checks
  - Skip this task when the Codex push in TASK 3 passes without it
  - **UPDATE:** `.bkit/core/engine/install/cloud-env.ts`: the Codex setup provides a small parent process that clears dead processes, and the checks run under it
  - **DEPENDS ON:** 3
  - **DONE WHEN:** a new Codex session passes the full checks, and fewer than 200 dead processes are left
  - **TEST FIRST:** n/a — it shows only on a machine whose first process never clears dead processes
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Record the results in the docs
  - **UPDATE:** `.bkit/core/.bkit/cloud.md`: the result for each host
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** the file matches the live results
  - **TEST FIRST:** n/a — docs
<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

### Open Questions & Assumptions

- **First step:** the three fixes from Codex are on GitHub since `703c1a6c3`. TASKS 1, 2, 6, 7 and 8 must be there too before TASK 3, because a cloud session clones from there. So this issue takes two rounds: the first build does TASK GROUP 1 and lands. TASK GROUP 2 follows after the next push of `dev`, and the issue stays open until then.
- **Sensitive files:** TASK 2 changes the wrapper that every check runs under, TASK 8 changes how bkit's own test commands start, and TASK 4 changes the Codex setup script. All three need the owner's approval of the exact change.
- **Open: the pattern that blocks force pushes.** `git push * +*` comes from `.bkit/core/engine/install/shell-permissions.ts:285` and `:293`, and it ships to every project. A narrower pattern must still stop `git push origin +dev`. Changing it touches a guard, so the owner decides.
- **Assumption:** TASK 8 also works inside a whole push. The `setpriv` prefix is proven for the test command itself: a full run with it had only the four other failures from the table.
- **Assumption:** `cancelShell` explains the rare Ctrl-C failure on Codex (2 of 80 repeats under load). It is proved on macOS with a slowed `ps`. On Codex the failure's own message was not kept.

### Out of Scope

- bkit's guards on Codex and Antigravity: [#1397 — Get bkit's guards running in Codex and Antigravity cloud sessions](https://github.com/cbartens/bkit/issues/1397)
- Starting, waking and stopping cloud workers: [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293)
- Making the full suite faster

### How it was found

Seen on real runs: six test pushes from Codex Cloud on 29 December 2026, for [#1365 — Set up a bkit cloud environment for Claude, Codex and Cursor](https://github.com/cbartens/bkit/issues/1365). The dependency audit stopped the first, the full suite stopped the next four, and the docs commit went through. Owner, 2026-12-29: "any push issues remaining create one more follow up issue that covers all hosts".

The causes on Claude on the web were found in the managed run of [#1147 — Manage: v7 milestone](https://github.com/cbartens/bkit/issues/1147), in the cloud builds of [#1318 — Protect the GitHub token in the Antigravity setup advice](https://github.com/cbartens/bkit/issues/1318) and [#1320 — Set a Node floor that excludes the worker crash](https://github.com/cbartens/bkit/issues/1320).

### References

- `docs/failures.jsonl` keys `awake-tests-time-out-when-zombies-slow-ps`, `awake-cancel-shell-misses-worker-orphaned-before-first-ps`, `advance-glob-linear-test-hits-guard-deadline-on-slow-machine`
- From #1318, in `docs/failures.jsonl` once it lands: keys `permission-based-vitest-cases-fail-under-uid-0`, `husky-pre-push-no-direnv-tests-link-claude-rm-stand-in`, `machine-lock-pid-alive-reads-unreaped-zombie-as-running`
- `docs/knowledge.jsonl` keys `codex-cloud-first-process-never-reaps-orphans`, `codex-exec-cloud-stream-drops-while-task-runs-on`
- `.husky/pre-push`

## Issue comment — posted 2026-12-29T14:50:59.000Z

**Findings from the first full test run in a Claude cloud session** (managed run of milestone v7, 29 December 2026)

The cloud build of [#1318 — Protect the GitHub token in the Antigravity setup advice](https://github.com/cbartens/bkit/issues/1318) ran `bkit:gate:static-unit-integration`, the full set of checks that a code push runs. It took 17 min 58 s. No test failed because of that build's change, but a code push with the full checks cannot pass from Claude on the web yet. There are three causes, none of them in the table above:

<!-- prettier-ignore -->
| Cause | Effect | State |
| --- | --- | --- |
| The session runs as `root`, and `root` ignores file permissions | 15 tests in 8 files fail, because they lock a file and expect an error | Works around: with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search` in front of the test command, all 15 pass. It cannot be used for a push, because bkit's guard does not recognise `git push` behind it |
| Claude Code puts its own safety version of `rm` first on `PATH`. The test helper `pathWithoutDirenv` in `husky-pre-push.integration.test.ts` links every tool into one folder, and that `rm` cannot find the real one from there | 2 tests fail with exit code 127 | Open. Proposed: replace only the `PATH` folder that holds `direnv`, and leave the others as they are |
| The machine clears a finished process about 2 seconds late. The test helper `pidAlive` in `machine-lock.integration.test.ts` counts it as still running until then | 2 tests about the hold limit fail | Open. Proposed: read the process state, as `6bd066ff2` already does in `junit.test.ts`. `bkit-test-awake.test.mjs` uses the same call at lines 2000, 2337 and 2357 |

CI passed all of these tests on the commit that the build started from, `703c1a6c3` ([run](https://github.com/cbartens/bkit/actions/runs/52530729450)).

**Proposed for this issue:** add the two helper fixes as tasks, and decide how a push from a session that runs as `root` drops that power. No code has been changed for this. The two cloud builds of this run do their full test run on the owner's computer instead.

## Issue comment — posted 2026-12-29T21:28:55.000Z

**Revision: the push problems on Claude on the web are now in the issue text, with tasks** (asked for by the owner, 30 December 2026)

Until now they stood only in [this comment](https://github.com/cbartens/bkit/issues/1399#issuecomment-8189400489). All 19 failed tests come from the cloud machine, not from the code.

**Added**

- **A table of four causes on Claude on the web.** Three of them explain the 19 tests: `root` ignores file permissions (15 tests), Claude Code's own `rm` comes first on `PATH` (2), and finished processes are cleared late (2). The fourth is new: the pattern that blocks force pushes also stops an ordinary push when a ` +` stands anywhere later in the same command.
- **TASK 6:** fix the test helper for the hook tests without `direnv`.
- **TASK 7:** fix the test helper that reads a finished process as running.
- **TASK 8:** run the checks without `root`'s file-permission powers.
- One success criterion and three rows in the test matrix.

**Changed**

- TASK 3, the live push from each host, now also waits for TASKS 6, 7 and 8. No task was renumbered.
- The three fixes from Codex are on GitHub since `703c1a6c3`, so this issue no longer waits for them.

**Open for the owner when this is built**

- TASK 8 changes the wrapper that every check runs under. It needs approval, like TASKS 2 and 4.
- Whether to narrow the pattern that blocks force pushes. It is a guard, so no task changes it yet.

### Dropped

None.

## Issue comment — posted 2026-12-29T21:39:08.000Z

**Revision: TASK 8 no longer changes a file that ships to projects, and the issue now has two rounds** (manager of the run on [#1147 — Manage: v7 milestone](https://github.com/cbartens/bkit/issues/1147), 29 December 2026)

The owner asked for a Claude cloud build of this issue. While preparing it, I found a flaw in the task I had added an hour earlier.

**Changed**

- **TASK 8** put the `root` fix into `bkit-test-awake.mjs`. That file ships to every project. A project whose container runs as `root`, with files that belong to another user, would lose write access to its own files. The 15 failing tests are bkit's own, so the fix now goes into a small start script for bkit's own checkout.
- **TASK 2** also adds the hash of the replaced template text to `SHIPPED_AWAKE_HASHES`. Without it, projects with an unedited copy would not get the update.
- **Two task groups instead of one.** Group 1 (TASKS 1, 2, 6, 7, 8) removes the causes and is built now. Group 2 (TASKS 3, 4, 5) pushes from each host, and it needs group 1 on GitHub first. The issue stays open until both are done. No task was renumbered.
- The success criteria and the test matrix match this.

**Next:** the cloud build writes the plan and stops. The owner then gets one question with every protected edit.

### Dropped

- The `setpriv` start inside `bkit-test-awake.mjs`, for the reason above.
