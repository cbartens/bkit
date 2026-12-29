Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL` — both causes are localised to one test helper each and reproduced on demand, and a concrete fix exists for each.

## CI Run

The failure is local (`"source":"local"`, `pnpm bkit:gate:static-unit-integration`), and this branch has no CI run that was checked. Comparison run on the merge-base `703c1a6c3`: [Run #52530729450](https://github.com/cbartens/bkit/actions/runs/52530729450), job `bkit-tests-integration`, success. All four tests pass there.

## Prior Attempts Reviewed

None

## Prior Knowledge

- codex-cloud-first-process-never-reaps-orphans: a killed process stays as a zombie on Codex Cloud, so `process.kill(pid, 0)` still succeeds — applied as the lead for the machine-lock failures. This machine differs: its PID 1 does clear zombies, but only after about 2 s.
- junit-timeout-test-reads-unreaped-zombie-as-running (`docs/failures.jsonl`, CLOSED): the same mistake in `junit.test.ts`, fixed in `6bd066ff2` — applied as the pattern for the second fix.
- permission-based-vitest-cases-fail-under-uid-0 (`docs/failures.jsonl`, OPEN): a different cause, which the prefix deals with. None of its 15 cases is among these four.
- `husky-pre-push.integration.test.ts + workflows.test.ts handover: spawnSync git ETIMEDOUT under load` (`docs/failures.jsonl`, TRIAGED): checked and ruled out (Hypothesis 5).
- `docs/plans/202611/logs/922-pre-push-load/build-failure-diagnose-1.md`: the last diagnosis of `pathWithoutDirenv`. It removed an empty catch, so it is not an earlier attempt at this failure.
- Active decisions: all 6 pages read (1,130 rows) and matched by keyword on their summaries. None decides how these tests should behave.
- Scar tissue: no reverted commit of the two test files, the hook, the lock scripts or `github.ts`. The one search hit, `0ca1216ad`, is a release commit.
- Web search: not needed, because both causes are visible on this machine.

## Related Issues

- #1399 — Get a code push through the full checks from every cloud host (open) — https://github.com/cbartens/bkit/issues/1399
- #1365 — Set up a bkit cloud environment for Claude, Codex and Cursor (closed) — https://github.com/cbartens/bkit/issues/1365
- #1328 — Diagnose the unsettled test and tooling failures, keeping their output (open) — https://github.com/cbartens/bkit/issues/1328

## Failures

Four integration tests in two files. The earlier stages of the same gate passed (unit: `Test Files 211 passed (211)`); integration ended `4 failed | 3004 passed | 11 skipped (3019)`.

<!-- prettier-ignore -->
| # | Test | Error | Comes from |
| --- | --- | --- | --- |
| 1 | `husky-pre-push` › `direnv not on PATH → gates run, no warning` | `expected 127 to be +0` (`:1615`) | The machine: Claude Code's `rm` stand-in, met by a fragile test helper |
| 2 | `husky-pre-push` › `no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it` | `expected 127 to be +0` (`:1737`) | Same as 1 |
| 3 | `machine-lock` › `grandchildren of the command are stopped with it, …` | `expected true to be false` (`:2741`) | The machine: PID 1 clears dead processes only after about 2 s, met by a fragile test helper |
| 4 | `machine-lock` › `a grandchild whose parent exited is stopped with the command at the hold limit` | `expected true to be false` (`:2765`) | Same as 3 |

None comes from this branch's change, from the prefix or from load. 1 and 2 share one cause, 3 and 4 share another, and the two causes are unrelated. All four failed again when each file ran alone on the idle machine.

**Not proven:**

- The two test files were not run without the prefix, or on a checkout of `origin/dev` on this machine. The evidence for both is the prefix-free probes, the diff and the green CI run on the base commit.
- The failing gate log does not show the hook's stderr. `rm: command not found` was seen only in the rebuilt steps, which gave the same exit code.
- The 2 s delay was measured on an idle machine. Why PID 1 waits that long is unknown.
- The proposed test changes were not run as tests.

## Root Cause

**Failures 1 and 2 (exit 127)**

- **Proximate cause:** `pathWithoutDirenv` (`.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts:1471-1484`) links the first match of every tool on `PATH` into one folder, and uses that folder and a stub folder as the whole `PATH`. In a Claude Code session the first `rm` on `PATH` is Claude Code's stand-in, which checks the paths and then starts the next `rm` on `PATH`. In the link folder there is no next one, so it prints `rm: command not found` and exits 127. The hook runs under `set -e`, so its closing `rm -f` ends it with 127, after the gate had already passed.
- **Design fragility:** the helper copies all of `PATH` to hide one tool, which breaks any wrapper that looks for the next tool of the same name.
- **Contributing factor:** the assertion passes only the hook's name as its message, so the log does not show stderr.

**Failures 3 and 4 (grandchild "alive")**

- **Proximate cause:** `pidAlive` (`.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:2540-2548`) uses `process.kill(pid, 0)`, which also succeeds for a process that has ended but has not been cleared (state `Z`, a zombie). The grandchild loses its parent, so PID 1 must clear it. Here that took 1,969 to 2,001 ms in 20 of 20 tries, and the test looks at once.
- **Design fragility:** the test relies on a fast PID 1. The product code (`bkit-test-awake.mjs:47`) already ignores zombies.
- The lock script works: the grandchild was in state `Z` when the script returned, in 3 of 3 runs.

## Rot Signals

tests

- tests: `machine-lock.integration.test.ts:2542` treats a zombie as running, and `husky-pre-push.integration.test.ts:1471-1484` rebuilds `PATH` in a way that breaks wrappers. Both make a correct product read as broken on this host.

## Recommended Remediation

No change to this branch's own files. `github.ts`, `github.test.ts` and `dist/checks/after/github.js` play no part in the failures.

The gate stays red on this machine until someone with the authority picks a route. Neither test file is in the plan, so changing one is a scope decision:

1. **Recommended: fix the two test helpers** (exact change in `Out-of-Scope Recommendations`), after the owner or the manager approves it, as its own commit. Deciding step: `Decision order` 6 (more reliable on every host, no new moving part). Goal served: `Runs finish unattended`. The `pidAlive` change alters what a check accepts, so name both files in the request for approval.
2. **Leave the tests and take the proof from CI or the owner's computer.** CI passed these tests on the base commit. This needs the owner's or manager's decision on how the branch is pushed, and every later run on this host meets the same four failures.

Do not take these routes:

- Do not remove Claude Code's `rm` stand-in from `PATH`. It is a safety check of the host, and only the owner can decide to switch it off.
- Do not add a wait or a retry, or skip the four tests. A wait of more than 2 s would only fit this host, and on Codex Cloud the zombie never goes.
- Do not run the gate again unchanged. The failures are not intermittent.

## Out-of-Scope Recommendations

- `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` (`pathWithoutDirenv`, `:1470-1484`): keep each `PATH` folder as it is, and replace only a folder that holds `direnv` with a folder of links to its other tools. Give each replaced folder its own name, and keep `bin-pnpm` first. The stand-in stays in use and finds the real `rm`. In a scratch copy, both hooks exited 0 and `direnv` stayed hidden.
  - Both callers delete only `nodirenv` between hooks, so put the replacement folders inside it.
  - Add `r.stderr` to the two `expect(r.status, …)` messages (`:1615`, `:1737`), so the next failure explains itself.
- `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` (`pidAlive`, `:2540-2548`): read the state with `ps -o stat= -p {pid}` and count an empty answer or `Z` as stopped, as `isRunning` in `.bkit/core/engine/commands/workflow/junit.test.ts:36-39` does. A process that still runs still fails the test.
- `docs/failures.jsonl`: two `OPEN` rows appended by this step, `husky-pre-push-no-direnv-tests-link-claude-rm-stand-in` and `machine-lock-pid-alive-reads-unreaped-zombie-as-running`, both pointing to #1399. The file is changed but not committed.
- #1399: its table says that Claude on the web was never tried. These two causes would stop a code push from there, so add them to it.

## Blast Radius

Nothing propagates from this branch. If the two helpers are changed:

- `pathWithoutDirenv`: its only caller is `runHook` with `noDirenv: true`, used at `:1614` and `:1734`. Compatible.
- `pidAlive`: called at `:2626`, `:2677`, `:2720`, `:2741`, `:2765`, `:2856`, `:2861` and `:2878`, always to expect `false`. Compatible. The tests that put a fake `ps` on `PATH` pass it to the child's environment only, so the helper still uses the real `ps`.
- No product code, hook, script, workflow or `dist/` file changes.

## Suggested Tests

- `pathWithoutDirenv`: run the two tests with a wrapper first on `PATH` that starts the next tool of the same name, so that CI covers this case without Claude Code.
- `pidAlive`: prove that it can still fail. Make the stop code signal only the direct child, check that tests 3 and 4 go red, then undo that.

## Verification Commands

Run from `/home/user/bkit`, on this machine, after an approved fix:

```bash
setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search pnpm exec vitest run .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search pnpm exec vitest run .bkit/core/engine/audits/templates/machine-lock.integration.test.ts
```

Expected: `156 passed` and `118 passed`. Today: `2 failed | 154 passed` and `2 failed | 116 passed`. Then repeat the full gate through the workflow's own route.

## Hypotheses

### Hypothesis 1: This branch's change broke the four tests

#### Reason

The gate ran on this branch, so its own diff is the first suspect.

#### Act

`git diff --name-status origin/dev...HEAD`; `git diff --stat origin/dev...HEAD -- .bkit/templates scripts .husky .bkit/core/engine/audits`; read the integration job log of CI run 52530729450, whose head is the merge-base `703c1a6c3`.

#### Observe

- Code files in the diff: `.bkit/core/engine/checks/after/github.ts`, `.bkit/core/engine/checks/after/github.test.ts` and `dist/checks/after/github.js`. The rest are ledgers and plan or log files. The second diff printed nothing.
- CI on the base commit (`Image: ubuntu-26.04`): `✓ direnv not on PATH → gates run, no warning 875ms`, `✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 926ms`, `✓ grandchildren of the command are stopped with it, and the wrapper's own caller is not signalled 1383ms`, `✓ a grandchild whose parent exited is stopped with the command at the hold limit 5380ms`, `Test Files 75 passed (75)`.

#### Result

REFUTED — the diff touches neither the failing tests nor the scripts they run, and both causes below reproduce from unchanged files.

### Hypothesis 2: The two pre-push failures come from Claude Code's `rm` stand-in, which the test links into a folder where it cannot find the real `rm`

#### Reason

Exit 127 means "command not found". The first `PATH` folder of this session holds only a stand-in for `rm`. `pathWithoutDirenv` (`husky-pre-push.integration.test.ts:1471-1484`) links the first match of every tool on `PATH` into one folder.

#### Act

Read the stand-in's `run_next_rm`. Rebuilt the test's steps in the scratchpad, without the `setpriv` prefix, to see the hook's stderr, which the test does not print.

#### Observe

- `rm link -> /root/.claude/rm-guard/58cc27a52cc0dbf648beae47f21aaa3b/refuse/rm`
- Template hook: `status 127`, stderr `[pre-push] log: tmp/pre-push.log (exit 0)` then `rm: command not found`. The inner run passed and `push-gate` was called. The outer `rm -f "$PRE_PUSH_RC_FILE"` then failed under `set -e`.
- Repo hook: `status 127`, stderr `rm: command not found` twice, `(exit 127)`.
- The stand-in ends with `printf '%s\n' 'rm: command not found' >&2` and `exit 127` when no other `PATH` folder holds an `rm`. Its own comment says: "A build may link or copy the tools it finds, this script among them, into the only folder on its PATH."
- Natural control: the other 154 tests of the file pass, and those that run the hook on the normal `PATH` have the same stand-in in front.

#### Result

CONFIRMED — same exit code, reproduced with the cause visible in stderr.

### Hypothesis 3: The two machine-lock failures come from PID 1 clearing dead processes only about every 2 s, and the test counts a dead, uncleared process as alive

#### Reason

Ledger rows `codex-cloud-first-process-never-reaps-orphans` and `junit-timeout-test-reads-unreaped-zombie-as-running` describe the same symptom on Codex Cloud. `pidAlive` (`machine-lock.integration.test.ts:2540-2548`) uses `process.kill(pid, 0)`, which succeeds for a zombie.

#### Act

Ran the real `bkit-machine-lock.sh` three times with the test's "tree gate" command and a scratch lock folder. Separately killed 20 orphans and timed how long `kill(pid, 0)` kept succeeding. Both without the prefix.

#### Observe

- `exit 124 pid 6695:  6695     1 Z    sleep | kill -0: succeeds`, then `2.5 s later: '' kill -0: ESRCH`. Same for the other two runs.
- 20 orphans: `at20: 'Z ppid=1', kill0SucceedsAt20ms: true`; `ms until kill(pid,0) reports gone: 1969 1992 ... 2000 2001`.
- PID 1 is `/process_api --firecracker-init`.
- The product code already skips zombies: `bkit-test-awake.mjs:47` `if (!match || match[3].startsWith("Z")) continue;`

#### Result

CONFIRMED — the lock script did stop the grandchild. The test reads a dead process as a living one.

### Hypothesis 4: The `setpriv` prefix causes the failures

#### Reason

The failing run used the prefix, and it changes the capabilities of every child process.

#### Act

Ran the probes of Hypotheses 2 and 3 without the prefix.

#### Observe

Probe shell: `CapEff: 000001fffeffffff` (both `dac` capabilities present). Status 127 and the 2 s zombies appear all the same.

#### Result

REFUTED — both mechanisms work without the prefix. The two Vitest files themselves were run only with it, as instructed.

### Hypothesis 5: Machine load causes the failures

#### Reason

Ledger row `husky-pre-push.integration.test.ts + workflows.test.ts handover: spawnSync git ETIMEDOUT under load` names one of the files.

#### Act

Ran each failing file once, alone, with the prefix, on the idle 4-core machine.

#### Observe

- `husky-pre-push`: load average before the run 0.18, `2 failed | 154 passed (156)`, the same two tests, in 68 ms and 57 ms.
- `machine-lock`: load average before the run 0.66, `2 failed | 116 passed (118)`, the same two tests, in 1346 ms and 5323 ms.
- No `ETIMEDOUT` in these failures.

#### Result

REFUTED — the same four tests fail on an idle machine, with no timeout involved.

### Hypothesis 6: A small change to the two test helpers would make the tests pass here without weakening them

#### Reason

Both causes are in how the tests read or copy the machine, not in what they check. `6bd066ff2` fixed the same zombie mistake in `junit.test.ts`. This does not repeat an earlier failed fix: `922-pre-push-load/build-failure-diagnose-1.md` changed `pathWithoutDirenv` only to remove an empty catch.

#### Act

Scratch copy of the hook steps that keeps every `PATH` folder as it is and links only a folder that holds `direnv`, with a planted folder holding `direnv` and `planted-tool`. For the second helper: compared with the `isRunning` helper in `junit.test.ts:36-39`.

#### Observe

Both hooks: `status 0`, `no direnv`, `planted-tool` still found, `push-gate called: true`, and `command -v rm` still names the stand-in. For the zombies, `ps -o stat=` printed `Z` where `kill -0` succeeded.

#### Result

INCONCLUSIVE — the approach works in the scratch copy, but the changed tests themselves have not been run, because this step changes no test file.
