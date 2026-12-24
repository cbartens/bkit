Verdict: FAIL
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL: the temporary-root error and hold-limit exit are localized. Correcting isolation is concrete; the remaining host limitations require manager routing, not an instrument-fix loop in the OpenCode advisory.

## CI Run

NOT CHECKED: this assignment permits local evidence only. This was the local Step 10 gate, not a remote CI run. HEAD is `ea819db3c050cd0165f5fa7f1db9323878c181c1`; local `dev` is `6ddcc7ac15e1b8fc4afb20d8623dd67e5f5b72dc`. The recorded tested snapshot is `12d41827ad654013028faf4fab122fa21d3a7097`.

## Prior Attempts Reviewed

None for this incident. The entire 1,169-row status file contains no directed-fix row. A second text search found the known gate rows but no directed-fix entry. None of the 194 current named Vitest failures matches the `failedTests` entries in the ten earlier rows carrying that field. Older rows with no case inventory cannot establish absence of recurrence.

The December 5 passing snapshot is historical scope-selection evidence, not a retry of this incident. The separately recorded shell-cancellation incident is prior knowledge below; its fix is not proposed again.

## Prior Knowledge

`node-test-concurrency-needs-suite-option-and-off-thread-spawnsync`: concurrent Node test files can multiply fixture load, and cleanup ordering matters — applied as a limit on attributing cancellation failures to this feature. It does not prove contention caused this run.

`611-unit-tier-allows-real-subprocesses-in-tmpdir`: subprocess unit tests must keep state inside their throwaway folder — the parent-checkout cleanup violates that isolation contract.

`1057-track-shell-cancellation-gate-failure-separately`: the earlier cancellation failure belongs to a separate investigation — applied to preserve the current feature's scope, not to dismiss the new failures.

`1143-opencode-advisory-scope` and `1143-cursor-cli-ignores-user-cli-config-json`: retain the approved V2 advisory and measured provider scope; no permission, host-setting or Cursor advisory change is justified here.

Knowledge and decision queries reached `nextCursor: null`, with clean coverage: 155 and 1,033 winners respectively, zero malformed lines. Relevant rows were opened in full. History is not shallow. Two history searches found no reverted attempt touching the candidate cleanup, awake-wrapper or advisory files; the known cleanup introduction `a6dd8d3bf` was found as a positive control.

NOT CHECKED: external research, live host capabilities and dependency versions. External access and host probes are excluded; no version-mismatch hypothesis arose. Serena remained on its existing project; this separate worktree was read with scoped text searches.

## Related Issues

- #1103 — shell-cancellation test investigation (current state NOT CHECKED) — https://github.com/cbartens/bkit/issues/1103

This prior-incident link comes from the local decision and knowledge rows, not a fresh tracker read. No remote issue search was performed.

## Failures

The raw evidence is `tmp/1143-preserve.xYkFhP/gate-final.log`. Its shortened workflow copy is `build-holistic-gate-2-1.md`; `build-error.md`, `build-stderr.md` and the status rows agree on the gate outcome. `build-diff-1-1.md` supplies the task changes. Long logs were searched and relevant ranges read; passing-case bodies and unrelated historical input text were not reviewed in full.

<!-- prettier-ignore -->
| Evidence | Recorded outcome | Classification |
| --- | --- | --- |
| Raw log:11080–11083 | 32 Vitest files failed, 172 passed; 194 cases failed, 10,326 passed, 3 skipped; 630.76 seconds | Completed unit-stage failures, not a completed gate verdict |
| Raw log:7340–7359; `tmp-prune.test.ts:88` | Expected 2 files / 1 folder; reported 8,059 files / 2,258 folders removed with `--days=1` | Confirmed fixture isolation failure with destructive effects |
| Raw log:7361–7379; `tmp-prune.test.ts:211` | Expected 1 file / 0 folders; reported 1 file / 2 folders removed with `--days=3` | Same parent-root selection error; distinct second cleanup result |
| Raw log:7321–7337; `ci-scripts.test.ts:173` | Shipped awake-wrapper test did not finish within 180,000 ms; `spawnSync ... ETIMEDOUT` | Confirmed child deadline; underlying cause unresolved |
| Raw log:16, 11131–11173 | Process-table lookup unavailable; named awake-wrapper cancellation, descendant and worker-pool cases fail | Host limitation evidenced; not every individual failure explained |
| Status:1166–1167; raw log:11174–11175 | 640,124 ms queue wait, then 3,600,199 ms execution; hold-limit exit 124; verdict and failures null | Gate ran and timed out; not a queue-only NOT RUN and not formal FAIL |

`bkit tests run` returned 4 per the supplied handoff and the documented hold-limit mapping. The machine-lock log says it stopped the command and freed the lock. Descendant termination is not proven because the same log reports that process-tree lookup was unavailable.

The named Node stage began after Vitest and had no complete final result before the hold limit. Later lint, format, prose and type stages have no execution evidence in this log. Their absence is not a pass.

All 194 named Vitest failures were inventoried across 32 files. Beyond the directly demonstrated root-discovery cases, the remaining assertions in project-docs, GateGuard, text ceilings, tips, CI and workflow commands remain unresolved individually. No new test, retry, cleanup, process inspection or source change was performed.

## Root Cause

1. **Confirmed environment error and fixture fragility.** The gate inherited `TMPDIR=/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/g.GZzyfa`, inside the main checkout. `tmp-prune.test.ts:35` creates its fixture below `os.tmpdir()` without initializing Git except in the one explicit subfolder test. The shipped cleanup's `checkoutTop` (`.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs:80`) runs `git rev-parse --show-toplevel`; `main` at line 102 prunes that root's `tmp/`. Git therefore discovers the real parent checkout in the two failing cases. This is ordinary root discovery, independent of inherited `GIT_DIR` or `GIT_WORK_TREE`.
2. **Confirmed impact, incomplete inventory.** The first summary counts successful removals, because `remove` increments counters after `unlinkSync` / `rmdirSync` succeed. The 8,059 / 2,258 counts include the fixture; they are not a count of exclusively unrelated files. The second 1 / 2 result is consistent with deleting its old fixture file plus its enclosing `tmp` and fixture folders during a parent-root sweep. It does not establish another large loss. Neither invocation logs individual removed paths, so the precise unrelated losses and any later cascading failures cannot be reconstructed from these records. Do not infer tracked-source loss or run recovery cleanup.
3. **Confirmed independent host limitation.** The wrapper could not obtain a process table with start times. The supplied host refusal is `zsh:1: operation not permitted: ps`; the gate independently warns that descendant stopping is unavailable. `.bkit/templates/scripts/ci/bkit-test-awake.mjs:25–48,165–175` confirms that a failed lookup selects that fallback. This explains reduced supervision capability, but does not establish the exact cause of every cancellation assertion or the final stall. No process state was inspected here.
4. **Confirmed stop mechanism, unresolved duration cause.** The original gate acquired its tests slot and ran for its full 3,600-second hold budget after the queue wait. The lock timeout caused exit 124. The records do not distinguish remaining live descendants, a stuck Node harness, resource contention or another named test as the reason the named stage did not finish. A larger timeout or another identical run is not an evidenced repair.
5. **Scope selection, not a product regression.** Status:1006 records the December 5 PASS at `35af23e6c4fe8c5a4cd5985e3453c6897aa2ebc9`. `tests.ts:3251–3280` selects the newest passing snapshot before the feature-base fallback, as Step 10 explicitly requests. The resulting recorded scope was 870 files. The gate's `package.json` / Vitest-setup selection expands to the full unit stage (`scripts/gate/bkit-gate-changed.mjs:35–47`). This broader historical comparison explains why unrelated subsystems ran; it grants no authority to edit them or narrow the gate.

No direct regression is established in the current OpenCode change. Against local `dev`, the engine/script/config comparison changes only `host-permissions.ts` and its two tests; the built advisory has the corresponding generated delta. All 19 plus 5 host-permissions tests passed in this gate. That evidence supports this narrow surface, not overall readiness.

## Rot Signals

tests, reliability, observability

- `tests`: fixtures assume `os.tmpdir()` lies outside Git; the cleanup fixture reached the real checkout (`tmp-prune.test.ts:35,87,209`). Clearing inherited Git variables in `vitest.setup.ts:41–45` does not prevent ancestor discovery.
- `reliability`: the required process-control tests ran where the wrapper reported it could stop only the immediate command, and the gate exhausted its hold limit.
- `observability`: cleanup summaries omit affected paths, and the incomplete named stage leaves the final stall and descendant state unknown.

## Recommended Remediation

BLOCKED — the local verification environment violated fixture isolation, process supervision was unavailable, and the evidence does not diagnose every residual failure. Return this report to the manager before any further execution. Decision order step 1 preserves the report-only boundary; step 3 decides the environment diagnosis from the code and recorded output. The existing owner scope in step 2 remains unchanged.

1. Preserve the original log, null-verdict status row, both cleanup results and host refusal. Treat the main-checkout `tmp/` incident separately; the manager must assess any recovery from existing retained evidence. No cleanup or restoration is proposed here.
2. For any subsequently authorized test, use a fresh system temporary root outside every Git checkout, such as a short private directory under `/private/tmp`. Before launch, confirm that Git finds no checkout from that directory and that `GIT_DIR` / `GIT_WORK_TREE` are absent. Keep the ordinary runner, queue, load and time limits. A change of temporary root does not resolve the independent process-access limitation.
3. Have the manager route the host limitation and outstanding cancellation failures before authorizing another gate. No custom launcher, permission change, process-probe retry, timeout increase or gate substitution is recommended.
4. `.bkit/core/engine/checks/after/host-permissions.ts:101` and its named tests: retain the accepted V2 change. No corrective edit is justified by this failure. Preserve `dist/checks/after/host-permissions.js`, provider documentation/hash and the accepted decision rows.

## Out-of-Scope Recommendations

- `.bkit/core/engine/audits/templates/tmp-prune.test.ts:35,87,209`: separately fix fixture isolation so root discovery cannot select a real parent checkout before a cleanup call. Assert the selected root before mutation; test the intended subfolder behavior in its own initialized fixture. This file is a failing check, not an approved #1143 work target.
- `vitest.setup.ts:41` and the common temporary-fixture setup: assess a shared outside-checkout invariant so non-Git fixtures cannot inherit a real parent. This is sensitive test configuration; any exact change needs owner approval and separate scope.
- `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`, its adopted copy and `ci-scripts.test.ts:173`: route the remaining cancellation / timeout diagnosis separately, using the preserved original failures and ordinary runner. Do not reapply #1103's changes without new evidence or weaken their assertions.
- `docs/failures.jsonl`: the manager should record the confirmed destructive fixture-isolation incident and the unresolved process-control / gate-timeout incident, reusing existing matching keys if present. No ledger append was made because this assignment authorizes only this report.

## Blast Radius

<!-- prettier-ignore -->
| Surface | Compatibility verdict |
| --- | --- |
| Main checkout's `tmp/` and other work using it | Actual cross-fixture effects confirmed; affected-path inventory unavailable. Recovery remains unassessed. |
| Temporary-root correction | Compatible with the documented throwaway-folder contract; must preserve ordinary queue, wrappers and time limits. Not yet executed. |
| Process-tree supervision | Unverified on this host; freeing the tests lock does not prove all children exited. |
| OpenCode advisory and its callers | No behavior change recommended; current focused tests passed. |
| Full Step 10 gate | Incomplete. Neither focused success nor a later diagnostic run replaces its required result. |

## Suggested Tests

After separate authorization, first use ordinary single-file checks to confirm isolation and process-control prerequisites. Do not create an in-checkout destructive reproducer. A future fixture repair should assert root containment before invoking cleanup and cover both outside-Git fallback and initialized-repository subfolder discovery. Preserve both existing tmp-prune expectations and all timeout / cancellation assertions.

The current advisory's four planned cases and its existing tests already passed in the original gate; no additional advisory test is indicated by this incident. Remaining unrelated failures must be checked in a valid environment before being classified as feature defects or host noise.

## Verification Commands

Not executed. The manager must authorize execution after resolving the incident and host boundary. Use the approved external temporary root for every command below, with no inherited `GIT_DIR` / `GIT_WORK_TREE`; verify the root with `git -C "$verification_tmp" rev-parse --show-toplevel` and require the ordinary outside-repository failure before launching tests. This report creates no temporary directory.

Minimum ordinary diagnostic candidates, serially, through the existing `bkit:test:file` wrapper:

```bash
pnpm bkit:test:file .bkit/core/engine/audits/templates/tmp-prune.test.ts
pnpm bkit:test:file .bkit/core/engine/commands/lib.test.ts
pnpm bkit:test:file .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
```

The last command requires a manager-resolved host boundary first. These are diagnostic observations, not gate substitutes. If prerequisites are established, the required verification remains the installed Step 10 `bkit tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix` command, with the workflow's normal artifact, attempt and status arguments. Do not manually change snapshots, scope, counters or verdicts.

## Hypotheses

### Hypothesis 1: An in-checkout temporary root redirected cleanup and non-Git fixtures to the main checkout

#### Reason

Several assertions expected no repository, while cleanup reported far more entries than its fixture created.

#### Act

Read the two failing cleanup assertions, their fixture setup, `checkoutTop`, `main` and the repository-config assertion. No test ran.

#### Observe

Raw log:7309,7347–7348,7367–7368:

```text
"/Users/christian/Documents/GitHub/bkit/.git/config"
-   "[tmp-prune] removed 2 files and 1 folder older than 1 day from tmp/",
+   "[tmp-prune] removed 8059 files and 2258 folders older than 1 day from tmp/",
- removed 1 file and 0 folders older than 3 days
+ [tmp-prune] removed 1 file and 2 folders older than 3 days from tmp/
```

#### Result

CONFIRMED — ancestor discovery selects the real parent checkout. Moving future tests outside Git corrects that input; no earlier patch is reapplied. The counts do not identify every removed path or explain every failed assertion.

### Hypothesis 2: The current OpenCode V2 advisory caused the gate's widespread failures

#### Reason

The feature changes the advisory parser and two focused test files, while the gate reports failures across unrelated subsystems.

#### Act

Read the supplied diff and compare the engine, scripts, test setup and manifest against local `dev`; inspect the original gate's focused outcomes.

#### Observe

Raw log:6487,6786:

```text
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (19 tests) 58ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 14ms
```

#### Result

REFUTED — the cleanup/root-discovery paths are unchanged and the feature tests passed. This does not prove the entire feature regression-free. No advisory rollback or repeated fix is justified.

### Hypothesis 3: The 870-file gate was an accidental expansion of the approved work scope

#### Reason

A narrow two-task change selected a much larger gate than its feature diff alone.

#### Act

Read status:1006 and 1166, the Step 10 invocation, `tests.ts:3251–3280` and the changed-gate full-unit triggers.

#### Observe

Verbatim status fields:

```text
"tested":"35af23e6c4fe8c5a4cd5985e3453c6897aa2ebc9"
"scope":"pnpm bkit:gate:changed (870 changed files)"
```

Raw log:18:

```text
[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts
```

#### Result

REFUTED — the installed command deliberately compares the newest passing snapshot first. It expands verification, not edit authorization. No snapshot reset, custom selection or old-plan repair is proposed.

### Hypothesis 4: Process-access restrictions affected cancellation and hold-limit supervision

#### Reason

The original gate warns that it cannot enumerate descendants, and named process-control cases fail.

#### Act

Read the preserved gate warning and awake-wrapper fallback code. Retain the supplied refusal; perform no process inspection.

#### Observe

Supplied host refusal:

```text
zsh:1: operation not permitted: ps
```

Raw log:16:

```text
bkit-test-awake: ps with lstart is not available (procps on Linux), so the --hold-s limit can stop only the command itself, not the processes started under it
```

Raw log:11135–11136:

```text
    ✖ shell cancellation follows a worker orphaned by a nested shell (113.581333ms)
    ℹ wrapper pid=95604 exit=null signal=null; worker={"pid":95678,"owner":0}; cancelled=false; finished=false
```

#### Result

CONFIRMED — process-tree supervision was unavailable. The exact cause of every cancellation failure and any surviving descendant remain unknown. The earlier #1103 remedy is not reapplied; a host-permission change is not proposed.

### Hypothesis 5: The final exit was only a queue admission timeout

#### Reason

The log begins with a shared-machine queue wait, but later contains completed test results.

#### Act

Compare the final test-run/test-span rows with stderr and the completed unit-stage summary.

#### Observe

Verbatim status fields:

```text
"durationMs":3600199,"lockWaitMs":640124,"slots":2
"outcome":"held-too-long"
"verdict":null,"exitCode":124,"failures":null
```

Raw log:11175:

```text
 ELIFECYCLE  Command failed with exit code 124.
```

#### Result

REFUTED — admission succeeded; the running gate exhausted its hold limit. It is not eligible for a queue-only re-entry or a fabricated FAIL/PASS. No retry was made.

### Hypothesis 6: Resource contention or the known Node fixture-concurrency problem fully explains the remaining timeout

#### Reason

The historical knowledge row describes fixture fan-out and cleanup hazards, while the raw log contains a child timeout and an unfinished named stage.

#### Act

Read the knowledge row, `ci-scripts.test.ts` failure and named-stage tail. No load measurement, version probe or runtime experiment was performed.

#### Observe

Raw log:7322:

```text
Error: /Users/christian/.local/share/fnm/node-versions/v24.22.0/installation/bin/node /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs did not finish within 180000 ms (the running test's remaining time)
```

Raw log:11150–11151:

```text
    ✖ cancellation fixture reports captured wrapper diagnostics on failure (273.6455ms)
    ✖ cancellation diagnostics test cleans up inner detached processes when the nested run times out (4506.43375ms)
```

#### Result

INCONCLUSIVE — duration alone does not establish resource starvation, a Node regression or the final blocking process. Do not reapply a historical concurrency fix, enlarge deadlines or classify all remaining failures as environmental without new ordinary-run evidence.
