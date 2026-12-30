Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

BLOCKED — TASK 6: Keep the record of processes from changing a run, and signal every process the wrapper waits for — code, copies and docs are built and the planned tests pass; two DONE WHEN points are open: (a) docs/deferrals.jsonl has no row for the hung-ps LOW finding (measured 1.04 s with an exec'd sleep, 8.04 s with a shell-script ps), because bkit ledgers append refused it: 'subagent bkit-build-plan-tasks does not write deferral rows'; (b) after a terminal Ctrl-C the wrapper still waits for an & job started by a nested script (23.56 s; kill -TERM 0.13 s), recorded in docs/failures.jsonl
Measurements on a pseudo-terminal, final wrapper (Ctrl-C / kill -TERM / two Ctrl-C): locked folder with setpriv prefix exit 0, 'start' and 'end'; detached helper 130 0.13 s / 143 0.12 s / 130 0.13 s, helper gone; 'sleep 25 & sleep 60' 130 0.13 s / 143 0.07 s / 130 0.13 s (723f2aa7f: 0.02 s and sleep 25 left running; this change before the & job TERM: 23.55 s); 'setsid sleep 25 & sleep 60' 130 0.13 s (before the TERM covered jobs outside the group: 23.53 s); normal end leaves the background process alive.
Checks on the final source: pnpm bkit:test:awake exit 0 (47 tests, 46 pass, 1 macOS-only skip); bkit-test-powers.test.mjs 3/3 (run before the last lookup edit, and again inside bkit:test:awake after it); vitest ledger-integrity, dogfood-templates, core.integration, machine-lock.integration 424/424; prettier exit 0; oxlint exit 0; bkit tests changed --fallback=bkit:gate:static PASS (first run failed on 3 slop findings defensive.error-obscuring, fixed by removing the added catch blocks). bkit:generate not run: it runs vitest on a folder and may rewrite files outside the allowed list; no engine or mirrored source changed.
