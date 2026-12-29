Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

The prompt regression is localised and has a bounded restoration; unresolved runner failures need complete evidence and a suitable execution environment, not an instrument-and-fix loop.

## CI Run

NOT CHECKED: this assignment permits existing local evidence only. The primary run is `tmp/1127-q57-changed.log`, not remote CI. Branch `feat/1127-build-agents-read`, HEAD `49b293f2cc20f43d980edf6c340b1a2ae01c3d76`, verified before investigation.

## Prior Attempts Reviewed

No prior manager diagnosis or `directed-fix` row appears in the supplied 196-row status log. Earlier build attempts remain relevant:

- `build-plan-tasks-1-log.md`: Group 1 changed check failed after targeted tests passed; full output was truncated. It records tracker, ceiling and ship-key failures, not a complete diagnosis. Targeted passes did not establish a passing changed gate.
- `build-plan-gaps-remediate-1-1-log.md`: fixed empty summary groups and indented historical skill references. It correctly left the ship test rewrite and original failure closure unresolved. Generation admission expired with exit 75; `tmp/1127-fix1-changed.log:24-52` separately records `close commit tree excludes foreign files` exhausting its test deadline before `git hash-object` (23 ms remaining). No source remedy for that timeout was proven.
- `build-plan-tasks-2-log.md`: DONE lines for Tasks 6–10 report targeted passes; header remains HANDOVER. The subsequent required changed check was stopped at 3600 seconds, so those lines do not establish whole-gate success.
- Current source inspection, rather than another run, identifies the lost prompt contract. No earlier fix is reapplied here. The same shared-checkout case recurs, but this capture lacks its final assertion details; recurrence alone does not establish the same cause.

## Prior Knowledge

Knowledge and decisions were queried read-only through the verified worktree-local `node_modules/.bin/bkit`. Both were paged to `nextCursor: null`, final coverage `clean` (155 knowledge winners; 1007 decision winners). Relevant full rows:

- `instructions-store-clause-text-and-local-entries-need-hand-edits`: prompt edits must keep their instruction-store entry aligned — applied to the restoration's dependent surface.
- `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`: staged and disk counts differ — applied as a verification prerequisite, not permission to trim unrelated text or raise a ceiling.
- `local-pnpm-test-full-parallelism-integration-timeouts-flake`: subprocess suites can time out under contention — a candidate only. Current `docs/testing.md:68` requires cause to remain unknown without proof; no rerun was performed.
- `close-reads-every-host-chat-under-home-isolate-home-in-tests`: inherited HOME can prolong close fixtures — candidate only; tracker integration setup inherits `process.env` at lines 330–336. The saved run does not prove that chat scanning consumed its time.
- Decision `965-holistic-gate-own-step`: preserve gate evidence and each gate failure as remediation work.
- Decision `1127-build-skills-read-by-path-via-brief`: preserve the skill-read feature while restoring the existing gate contract.
- Decision `912-local-gate-count-stays-junit-only`: no invented gate failure count or verdict from partial text.

History is not shallow. Two scoped history searches found no revert/undo/back-out subjects for the candidate prompt, audit, helper command or awake runner; a known-hit history query returned `b4b62453c`. Subject searches cannot rule out unlabelled reversions. No version-shaped or third-party regression hypothesis arose, so dependency and external web checks were not applicable.

## Related Issues

- #1328 — Diagnose the unsettled test and tooling failures, keeping their output (current tracker state NOT CHECKED) — https://github.com/cbartens/bkit/issues/1328. Local `tmp/1127-timeout.json` links the previously recorded child-deadline failure to this issue; it is a pointer, not proof of this run's cause.

## Failures

<!-- prettier-ignore -->
| Evidence | Classification |
| --- | --- |
| `local-gate-audit.test.ts`, `holistic remediate runs the Holistic gate command until it exits 0`, failed in 9 ms | Confirmed source contract regression at prompt line 90. The gate-running clause passes static inspection; the supplied-log clause does not match the retained assertion at audit line 667. |
| Seven helper-progress failures in `tests.test.ts`, repeated in both related and named stages | Environment prerequisite failure before the tested clock behavior. Captured error: `helper snapshot is busy or its writer cannot be verified`. Exact underlying identity-read failure is not captured. |
| Bats report case in `test-file-script.integration.test.ts` | Confirmed denied runner operation: `tee: /dev/fd/63: Operation not permitted`; not evidence of a broken skill feature. |
| Two awake-runner child invocations in that integration file | Confirmed `spawnSync pnpm ETIMEDOUT` at roughly 720 seconds each; nested output missing, cause unresolved. |
| `tracker.test.ts` (13), `tracker.integration.test.ts` (8), `shared-checkout.integration.test.ts` (6), `tests-base.integration.test.ts` (1), `ci-scripts.test.ts` (1) | Failure names and durations captured, final assertion details absent because the named stage never completed. Do not mark fixed, accepted, or load-only. |
| Outer changed check | Supervisor stopped it at `LOCAL_STACK_LOCK_HOLD_S` = 3600; child `exitCode: 124`, `verdict: null`, wrapper exit 4 recorded in `build-error.md`. This is not exit 81 admission waiting. |

The related stage finished with 10 failed and 4749 passed tests; the named stage remained incomplete. The status span records 3,600,316 ms test time, 108 ms lock wait and `outcome: held-too-long`. CPU/load measurements and complete named-stage JUnit results were not supplied. No tests, retries, process probes, generation or checks were run for this diagnosis.

## Root Cause

1. **Confirmed prompt defect.** Commit `b4b62453c` compressed `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:90`. It removed the explicit instruction to read the supplied holistic gate log and the sentence making each failure in that log one gap. Generic “logs” and “supplied holistic gate failure” do not preserve the audited contract. `local-gate-audit.test.ts:661-667` reads this numbered prompt step directly. The workflow still supplies the artifact at `.bkit/core/workflows/bkit-build.md:1064`. Design fragility: shortening a multi-input instruction dropped a required input while preserving a superficially similar summary. Decision order step 3 decides the bounded restoration; step 1 rules out weakening the test.
2. **Runner identity boundary.** `tests.ts:2960-2969` acquires a publication lock before observing helper clocks. `locks.ts:138-145,175-182` requires `ps` start identity; unavailable identity returns null. Tests mock clock/queue observations but retain that real lock boundary. The run independently warns that `ps with lstart is not available`. These failures do not reach the clock assertions. Unavailable process metadata is strongly supported; the saved error conflates it with busy locks and other lock failures, so the exact OS cause remains unproven.
3. **Runner denial and timeout.** `/dev/fd/63` was explicitly denied. Awake child deadlines and the outer hold limit are proven termination mechanisms, not proof of excessive load. The runner's warning also means descendant cleanup cannot be assumed from the freed lock. Outstanding processes were not checked under this read-only-evidence mandate.
4. **Other failures remain unresolved.** Publication locking plausibly explains tracker failures, and inherited HOME plausibly contributes to close duration, but the missing assertion reports prevent attribution. The inspected helper, tracker, lock, awake and gate-audit files are unchanged from the recorded run start `2e781011c`; this is useful scope evidence, not proof they are correct. `git diff dev` contains unrelated base divergence and was narrowed to implicated paths; its 387-file inventory is not a reviewed feature diff or a last-passing-CI comparison.

## Rot Signals

docs-drift, tests, observability

- `docs-drift`: prompt line 90 no longer states the gate-log contract still supplied by the workflow and guarded at `local-gate-audit.test.ts:667`.
- `tests`: helper clock tests depend on a real process-identity lock before reaching their intended assertions; the recorded environment cannot satisfy that boundary.
- `observability`: supervisor termination leaves named-stage failures without assertion details, and its own warning prevents assuming descendant cleanup.

## Recommended Remediation

1. **Smallest source restoration, after manager disposition:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:90`, already an explicit Task 11 work target. Restore the original supplied holistic gate-log read and per-failure gap contract while preserving skill guidance, task selection and all gate-running behavior. A concise compatible instruction is: “Read the holistic gate log when supplied. Each failure in the holistic gate log is one gap.” Keep these sentences in the numbered read-inputs step selected by `Context Mode = Holistic`; retain the verify-report gaps and relevant plan task blocks. Do not change `local-gate-audit.test.ts:667`.
2. Align `.bkit/instructions.md:12141` through its existing source/sync rules, the prompt catalog, and prescribed generated host copies. These are dependent outputs, not permission for unrelated regeneration. Confirm executable, build and canonical sources resolve inside this worktree before generation. Preserve staged Q57 Ship and ceiling changes exactly.
3. Keep Task 11's remaining scoped read/output contracts and closure work on its normal Group 3 path. This diagnosis is not permission to advance that group or mark Group 2 complete. Restore the gate contract first only if the manager authorizes that bounded unstick. Because this prompt controls build remediation checks, the caller must establish exact existing owner approval or obtain it before any sensitive-file change; no new approval is supplied here.

Preconditions: manager resolves the managed Failure Path and authorizes the next action; tests, caps and gate limits remain unchanged; the runner can access required process identity and file-descriptor paths through permitted host execution; unresolved failure evidence remains open. No clean verdict follows merely from fixing the prompt. Do not raise limits, mock away the lock boundary, disable assertions, or attribute these failures to load without evidence.

## Out-of-Scope Recommendations

- `scripts/ci/bkit-test-awake.mjs`, `.bkit/core/engine/commands/workflow/locks.ts`, and `.bkit/core/engine/commands/workflow/tests.ts`: preserve behavior; resolve the host execution prerequisite before proposing runner changes. These paths occur in failure evidence, not Task 11 work targets.
- Tracker, shared-checkout, tests-base and test-file-script suites: retain their named failures and recover complete existing artifacts if available. A new run requires manager authorization and normal slot admission. Do not bundle speculative fixture, timeout or publication changes into #1127.
- `docs/failures.jsonl`: caller should record the new prompt-contract defect and runner failures with existing keys where applicable, including `workflow-command-tests-child-spawn-etimedout-under-load` for the already recorded timeout family. This assignment authorizes only this report; no ledger append was made and no existing failure was closed.

## Blast Radius

- Group and holistic remediation agents on all five hosts: compatible restoration of an existing input contract; no CLI schema or status shape changes.
- `.bkit/instructions.md`, prompt catalog and generated copies: must agree with the canonical prompt after prescribed sync/render. Direct mirror edits would be incompatible with repository rules.
- `local-gate-audit.test.ts` and authoring/render checks: retain all assertions; the restoration addresses the existing test rather than rewriting its expectation.
- Word-ceiling record: measure final staged sources and run the prescribed check after authorized edits. Use prescribed lowering if applicable; any increase needs a new exact owner action. This diagnosis does not alter Q57 or authorize a raise.
- Runtime test environment: restoring prompt text does not fix metadata access, descriptor access or unknown tracker failures. They remain separate prerequisites to a successful gate.

## Suggested Tests

Keep the existing `local-gate-audit.test.ts` regression unchanged. Task 11 already calls for scoped skill-read/output examples in `hosts.test.ts` and split Gate 6 coverage in `workflow-shape.test.ts`; implement them only through the normal recorded tests step. No new test or test rewrite is needed to prove the missing gate-log restoration.

## Verification Commands

Not executed. After authorization and ordinary admission, use the existing project per-file runner with `BKIT_LOCK_WAIT_S=1200 LOCAL_STACK_LOCK_WAIT_S=1200`:

```bash
pnpm bkit:test:file .bkit/core/engine/audits/workflows/local-gate-audit.test.ts
pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts
pnpm bkit:test:file .bkit/core/engine/tools/instructions-coverage.test.ts
pnpm bkit:test:file .bkit/core/engine/tools/instructions-sources.test.ts
```

After authorized sync/render and staged word accounting, resume the interrupted task agent's required `node_modules/.bin/bkit tests changed --fallback=bkit:gate:static` through the managed workflow, preserving complete private output and the unchanged hold limit. This is a future verification recommendation, not a retry grant. The current route remains the manager handoff from Step 7 Plan Execute, sub-step 7, Group 2, task-agent step 10; no task finish, next group, commit or gate verdict was produced here.

## Hypotheses

### Hypothesis 1: Prompt compression removed the audited holistic gate-log contract

#### Reason

The named failure reads a canonical prompt, and the feature changed that prompt's read-inputs step.

#### Act

Inspected the retained assertion, current prompt, workflow caller and `git show b4b62453c`.

#### Observe

Saved run: `[bkit-tests]      × holistic remediate runs the Holistic gate command until it exits 0 9ms`

Retained assertion: `expect(read).toMatch(/holistic gate log[^\n]*Each failure in [^\n]* is one gap/);`

Current prompt: ``Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.``

Removed instruction: `Read the plan's task block of each task a gap names, and the holistic gate log when one is supplied. Each failure in the holistic gate log is one gap.`

#### Result

CONFIRMED — the existing input/obligation was compressed away in b4b62453c. Restore the contract without changing the test. This restores pre-feature behavior with current failure evidence; it does not replay a reverted fix or an earlier unsuccessful diagnosis.

### Hypothesis 2: Helper clock failures occur before the clock behavior under test

#### Reason

All seven cases return exit 4 during helper-progress setup.

#### Act

Traced the error through tests.ts to acquirePublicationLock and its real processStart prerequisite; inspected the queue and clock fixture inputs.

#### Observe

`AssertionError: [bkit-tests] helper snapshot is busy or its writer cannot be verified`

`[bkit-tests] bkit-test-awake: ps with lstart is not available (procps on Linux), so the --hold-s limit can stop only the command itself, not the processes started under it`

Source: `if (!common || !startTime || !options.target || !options.invocation) return null;`

#### Result

CONFIRMED — the failure boundary precedes clock observation. Unavailable process identity is a strong environmental explanation, but the broad lock error does not uniquely prove its cause. No clock fix is justified.

### Hypothesis 3: The Bats case fails at a denied runner operation

#### Reason

The report case prints an OS access denial before its exit-status assertion.

#### Act

Read the saved failure and the test-file runner fixture calling the actual pnpm script.

#### Observe

`[bkit-tests] tee: /dev/fd/63: Operation not permitted`

``[bkit-tests] ERROR: command `bats-format-junit --base-path tests/shell/bkit-gh-stub.bats` failed with status 1``

#### Result

CONFIRMED — descriptor access was denied. The evidence does not implicate #1127 skill behavior or authorize changing the runner.

### Hypothesis 4: All remaining failures are caused by machine load

#### Reason

Several subprocess tests take minutes; a prior shared-checkout failure exhausted its deadline. Historical knowledge names contention as a candidate.

#### Act

Compared the earlier changed log with the current capture, status span and fixture setup. No new process/load query or rerun was made.

#### Observe

Earlier run: `[bkit-tests] Error: git hash-object -- .bkit/issues.jsonl did not finish within 23 ms (the running test's remaining time)`

Current run: `[bkit-tests] Error: pnpm -s bkit:test:file scripts/ci/bkit-test-awake.test.mjs did not finish within 719999 ms (the running test's remaining time)`

Current footer:

```text
exitCode: 124
verdict: null
lockHolder: null
```

#### Result

INCONCLUSIVE — deadlines are proven; load is not measured. Missing named-stage details prevent assigning tracker/shared-checkout failures to load, lock identity, inherited HOME or source behavior. No increase, fixture rewrite or retry is justified by this hypothesis alone.

### Hypothesis 5: The stopped gate can be treated as completed or as admission waiting

#### Reason

The wrapper returned 4 after the child was stopped; earlier attempts also had admission waits.

#### Act

Compared current status timing, saved footer and the documented tests changed exit contract.

#### Observe

Status: `"testMs":3600316,"lockWaitMs":108,"outcome":"held-too-long","slots":2`

Saved error: `bkit:gate:changed reached the 3600s tests lock hold limit and exited 124 with null verdict.`

#### Result

REFUTED — this run acquired a slot and exhausted its hold limit. It is neither a passing gate nor exit 81 waiting. Keep the manager handoff and incomplete evidence intact.
