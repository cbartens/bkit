Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL: the cause is pinned by timestamps in the agent and orchestrator transcripts and the log's mtime, and the fix is one unchanged command re-run.

## CI Run

NOT CHECKED: the failure is a local `bkit steps finish` refusal in Step 7 sub-step 8; no CI run is involved (HEAD is still `145b1fb8f`, nothing pushed for the code step).

## Prior Attempts Reviewed

- Attempt 1 (finish at 2026-12-25T00:35:50Z, `finish-tasks-1.out`): `@bkit-build-plan-tasks` (agentId `a5190b5f84f3f5679`) had stopped at its 100-turn limit without setting `HANDOVER`; the header was correctly `PENDING`; exit 5 was the right refusal.
- Attempt 2 (re-ask by `SendMessage` at 00:38:08Z, finish retried at 01:18:01Z, `finish-tasks-2.out`): failed because the retry ran while the resumed agent was still working. The orchestrator "waited" by polling the log's first line and `grep` for `DONE` lines (`agent-abuild-1197-b3028af04ee70e9a.jsonl` lines 585-616), then at 01:17:51Z ran `ps -o pid,comm,etime | grep -E 'node|bats|vitest'`, which printed no process, and retried. The agent's `bkit tests changed` started 01:04:10Z was still alive (status.jsonl `test-span` startedAt `01:04:13.241Z`, endedAt `01:24:14.286Z`, `outcome":"gave-up"`). The agent set `Verdict: PASS` at 02:03:31Z, 45 minutes after the retry.
- `directed-fix` rows: the only one (status.jsonl line 72, episode 1) is for `build-worktree-setup` (pnpm no-TTY purge), a different failure; no earlier unstick touched this step.
- This diagnosis does not re-apply either attempt: attempt 2's "re-ask then retry" was the right route executed too early; the fix below is the same retry with the precondition (agent finished, header filled) now proven.

## Prior Knowledge

- 467-reask-on-pending-or-invalid-header-everywhere (decisions): exit 5 re-asks the agent rather than failing — applied as confirmation that the re-ask route was correct and only its timing broke.
- docs/knowledge.jsonl: queried all 158 ACTIVE rows (coverage `clean`, nextCursor null); no row matches "finish retried before a resumed subagent finished" → None.
- Web research not run: the failure is local orchestration timing with no third-party or version signal (process step 10 condition not met).

## Related Issues

None (searched `cbartens/bkit` issues for "resumed agent finish before completion" and `"still PENDING"`; no prior incident of this shape).

## Failures

One failure, seen twice: `[bkit-steps] .../build-plan-tasks-1-log.md: Verdict still PENDING`, exit 5, from `readHeader` at `.bkit/core/engine/commands/workflow/steps.ts:394-401`.

- First exit 5 (00:35:50Z): genuine; the agent hit its turn cap before prompt step 12.
- Second exit 5 (01:18:01Z): a race; the agent was in prompt step 10 (`bkit tests changed`), which it re-ran after an exit 81 lock wait (01:25:41Z to 01:54:19Z, `verdict: FAIL` exit 1), then fixed lint/slop and set the header at 02:03:31Z.
- Current state: the log now reads `Verdict: PASS`; `bkit steps verdict --file=docs/plans/202612/logs/1197-task-groups-fail/build-plan-tasks-1-log.md --agent=bkit-build-plan-tasks` → `verdict: PASS`, `EXIT 0` (run during this diagnosis with the main checkout's `bkit`, the same binary sub-step 8 uses).

## Root Cause

1. Why the header stayed `PENDING` after three `DONE` lines:
   - Proximate cause: the second `steps finish` ran before the resumed `@bkit-build-plan-tasks` reached its last step. The prompt makes the agent set `Verdict` last, in step 12 (`.bkit/core/prompts/bkit-build-plan-tasks.md:129-133`), after step 7's per-task `DONE` appends (`:107`) and step 10's full `bkit tests changed` gate (`:126-129`). Three `DONE` lines with a `PENDING` header is therefore a normal mid-run state, not a finished one. The agent appended its `DONE` lines at 01:04:22Z while step 10 ran in the background ("Meanwhile append log lines for the work so far", agent transcript line 642), and wrote the header with `sed -i '' '1s/.*/Verdict: PASS/'` at 02:03:31Z (agent transcript line 886; file mtime `Dec 25 12:03:31 2026` AEST).
   - Nothing reset the header. The engine only reads it (`readHeader`, `steps.ts:377-401`, called from finish at `steps.ts:1723-1733`); it derives nothing from `DONE` lines. The agent created the stub once at 23:48:45Z (agent transcript line 28) and `bkit:generate` ran at 00:15Z, long before; no write to the file happened between 01:04:22Z and 02:03:31Z.
   - Design fragility: the build Finish clause says "invoke `reask.agent` again … → wait, retry once" (`.bkit/core/workflows/bkit-build.md:48`) but, unlike **Interrupted review** (`bkit-build.md:49`, "Require successful current-dispatch host completion before finishing"), names no completion evidence for a code-step re-ask. A `SendMessage` resume returns at once (`"Resuming agent a5190b5"`, orchestrator line 581), so the orchestrator inferred completion from file contents and a `ps` call that omits `-A`/`-x` and so cannot see the agent's detached test processes.
   - Contributing factor: the agent cannot see its own turn count, so the prompt's "When the turn cap is near … set this verdict [HANDOVER]" (`bkit-build-plan-tasks.md:132`) did not fire, which is why a re-ask was needed at all.
2. Smallest bounded fix: re-run Step 7 sub-step 8's `steps finish` command unchanged. Its precondition (agent finished, header filled with an allowed value) is now proven by the `steps verdict` exit 0 above; the check itself is not touched.

## Rot Signals

reliability, observability, tests

- reliability: the exit-5 re-ask route for non-review agents has no "wait for host completion" requirement (`bkit-build.md:48` vs `:49`), so a retry can race a still-running agent and burn the single retry.
- observability: the orchestrator had no engine signal for "re-asked agent still running"; its `ps -o pid,comm,etime | grep` probe printed nothing while `bkit tests changed` (pid alive 01:04:13Z to 01:24:14Z) was running.
- tests: the agent's `PASS` rests on per-check reruns, not a clean full gate: its own report says "Its first full pass reported `unit`, `lint` and `slop` failing. I fixed the `lint` and `slop` causes … I did not run the full gate again", and the planned test `lower --worktree updates ceilings from unstaged prompt edits without git add` still fails.

## Recommended Remediation

1. Directed fix (episode 2): from `/Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail`, with `TMPDIR=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/`, confirm the header, then re-run sub-step 8 exactly as the workflow writes it (`bkit-build.md:779`), with no flag added or removed:
   - `/Users/christian/Documents/GitHub/bkit/node_modules/.bin/bkit steps verdict --file=docs/plans/202612/logs/1197-task-groups-fail/build-plan-tasks-1-log.md --agent=bkit-build-plan-tasks` must print `verdict: PASS` (already true at diagnosis time).
   - `/Users/christian/Documents/GitHub/bkit/node_modules/.bin/bkit steps finish --workflow=build --step=build-plan-tasks --file=docs/plans/202612/logs/1197-task-groups-fail/status.jsonl --attempt-of=build-plan-tasks:next --group=1 --agent=bkit-build-plan-tasks --artifact=docs/plans/202612/logs/1197-task-groups-fail/build-plan-tasks-1-log.md --number=7 --post --title="Plan Execute — code" --message="chore(1197-task-groups-fail): plan-execute group 1 attempt <attempt>"`
   - Do not re-ask the agent and do not edit the header by hand: the header is the agent's, and it is already filled.
   - Not verified here: finish's other checks (planned-test lock exit 11, commit scope). Only the header check was run, because finish commits. If finish exits non-zero with a different code, route on that code's own rule; it is a new failure, not this one.
2. Then continue at Step 7 sub-step 9 (`tasks open`) and Step 8 Plan Verify as written. Plan Verify is where the still-red planned test in `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` and the unrerun full gate get judged; do not lower or skip them.

## Out-of-Scope Recommendations

- `.bkit/core/workflows/bkit-build.md:48` (**Finish**, and its home in `.bkit/instructions.md` § Clauses): require the re-asked agent's host completion (its completion notice, not file polling or `ps`) before the retry, as **Interrupted review** already does for reviewers. Prevents the race for every code-step re-ask. Treat as possibly sensitive (it controls a check route); needs owner approval.
- `.bkit/core/prompts/bkit-build-plan-tasks.md:129-133`: the `PASS`/`FAIL` rules do not say what a `BLOCKED — TASK {N}: test …` line followed by `DONE — TASK {N}` means, so a task with a red planned test can still be `PASS`. Propose an explicit rule.
- `.bkit/core/prompts/bkit-build-plan-tasks.md:132`: the turn-cap `HANDOVER` rule relies on the agent knowing its turn count, which it does not; consider an engine-side handover when the host reports a turn-limit stop.
- `docs/plans/202612/logs/1073-prepare-install-across/plan-related-issues.md`: another feature's file, rewritten by `bkit:generate`'s link migration and still modified in this worktree; the manager should decide whether it may ride in this branch's commit before finish commits.
- `docs/failures.jsonl`: record the bug "build exit-5 re-ask retried `steps finish` while the resumed agent was still running" with `bkit ledgers append`; this diagnosis was told to write only its report.

## Blast Radius

Localised: the remediation re-runs an existing command with unchanged flags and changes no file, schema or contract.

## Suggested Tests

- Out of scope for this fix; for the Finish-clause proposal above: a workflow-level test (or `steps finish` guard) that a code-step re-ask retry with no recorded completion for the current dispatch is refused, mirroring the review fan-in rule.
- For the prompt proposal: a `bkit tasks open` / verdict case where a task has `BLOCKED — TASK 1: test …` then `DONE — TASK 1`, asserting the intended verdict.

## Verification Commands

- `cd /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail && /Users/christian/Documents/GitHub/bkit/node_modules/.bin/bkit steps verdict --file=docs/plans/202612/logs/1197-task-groups-fail/build-plan-tasks-1-log.md --agent=bkit-build-plan-tasks` → `verdict: PASS`, exit 0.
- The sub-step 8 `steps finish` command in Recommended Remediation 1 → exit 0, a `step-done` row for `build-plan-tasks` group 1 in `docs/plans/202612/logs/1197-task-groups-fail/status.jsonl`, and a new commit `chore(1197-task-groups-fail): plan-execute group 1 attempt …` (`git log -1 --format='%h %s'`).

## Hypotheses

### Hypothesis 1: The engine derives or resets the `Verdict` header (stub, hook, `bkit:generate` or formatting rewrote it)

#### Reason

The brief asks whether something reset the header after the agent wrote it.

#### Act

Read `readHeader` and its finish call site; traced every write to the log in the agent transcript `agent-a5190b5f84f3f5679.jsonl`; checked the log's mtime.

#### Observe

`steps.ts:394-401`: `const pending = Object.entries(fields).filter(([, v]) => /\bPENDING\b/.test(v)); if (pending.length > 0) { return { ok: false, code: EXIT_PENDING, problem: `${file}: ${pending.map(([k]) => k).join(", ")} still PENDING` } }`. Agent transcript line 28 (23:48:45Z) writes the stub `printf 'Verdict: PENDING\n\n<!-- verdict:end -->...`; line 643 (01:04:22Z) `cat >> build-plan-tasks-1-log.md <<'EOF'` appends the DONE lines; line 886 (02:03:31Z) `sed -i '' '1s/.*/Verdict: PASS/' build-plan-tasks-1-log.md`. File mtime: `Dec 25 12:03:31 2026` (AEST = 02:03:31Z).

#### Result

REFUTED — the engine only reads the header; no other write touched the file between the DONE appends and the agent's own header edit.

### Hypothesis 2: The prompt never told the agent to fill the header

#### Reason

If the agent was not meant to edit it, `PENDING` would be permanent.

#### Act

Read `.bkit/core/prompts/bkit-build-plan-tasks.md` steps 1, 7, 10 and 12.

#### Observe

`:129` "12. Set `Verdict` in **Create** with `Edit`:"; `:131` "`PASS` = every pending task has a `DONE` log entry, and local lint and typecheck pass."; `:126` "10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass."

#### Result

REFUTED — the agent is told to set the header, last, after the full tests gate; three DONE lines precede that step by design.

### Hypothesis 3: The second `steps finish` ran while the resumed agent was still working

#### Reason

The agent's final report says PASS but the finish saw PENDING; a resume via `SendMessage` returns immediately.

#### Act

Compared orchestrator transcript `agent-abuild-1197-b3028af04ee70e9a.jsonl` timestamps with the agent transcript and status.jsonl `test-span` rows.

#### Observe

Orchestrator line 581 (00:38:08Z): `"message":"Resuming agent a5190b5"`. Line 607 (01:07:40Z): "Progress: all three tasks are logged DONE. Waiting for the verdict header." Line 619 (01:17:51Z): `ps -o pid,comm,etime | grep -E 'node|bats|vitest' | head` → result shows only the `ls` line and `Fri 25 Dec 2026 11:17:51 AEST`. Line 625 (01:18:01Z): `EXIT 5 ... Verdict still PENDING`. status.jsonl: `{"type":"test-span","workflow":"build","step":"tests-changed","at":"2026-12-25T01:24:14Z","startedAt":"2026-12-25T01:04:13.241Z","endedAt":"2026-12-25T01:24:14.286Z","testMs":0,"lockWaitMs":1199586,"outcome":"gave-up","slots":2}` and a second span `"startedAt":"2026-12-25T01:25:41.295Z","endedAt":"2026-12-25T01:54:19.247Z" ... "outcome":"acquired"`. Agent line 837 (01:55:35Z): `verdict: FAIL\nlockHolder: null\nexit=1`; line 889 (02:03:31Z): `Verdict: PASS\n\n<!-- verdict:end -->`.

#### Result

CONFIRMED — the retry ran 45 minutes before the agent reached step 12; the agent's `tests changed` was alive during the `ps` probe.

### Hypothesis 4: The re-ask made the agent reset the header via its step 1 `Rerun` branch, hiding an earlier PASS

#### Reason

Prompt step 1 says "**If** **Create** already exists → set its `Verdict` to `PENDING` with `Edit`".

#### Act

Searched the agent transcript for any header write before 02:03:31Z other than the stub.

#### Observe

Only two header writes exist: line 28 (stub, `Verdict: PENDING`) and line 886 (`Verdict: PASS`). The orchestrator read `Verdict: PENDING` at 00:35:13Z (line 548), before the re-ask.

#### Result

REFUTED — the header was never PASS before 02:03:31Z, so no reset hid it; the resume continued the same session rather than re-running step 1.

### Hypothesis 5: Re-running sub-step 8 unchanged now passes the header check without weakening it

#### Reason

The header now holds an allowed value; the refusal reason no longer holds.

#### Act

Ran the read-only header reader with the same binary sub-step 8 uses: `bkit steps verdict --file=docs/plans/202612/logs/1197-task-groups-fail/build-plan-tasks-1-log.md --agent=bkit-build-plan-tasks`.

#### Observe

`verdict: PASS` / `fields:` / `  Verdict: PASS` / `EXIT 0`

#### Result

CONFIRMED — for the header check only; finish's other checks (planned-test lock, commit) were not run because finish commits.
