Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1237-shared-findings-engine-plan.md
Group: 2
Verify attempt: 2

**Q2 — Task 5:** One recorded planned test fails the test TypeScript typecheck because two test fixtures omit three required event fields, and a code-remediation step may not edit a recorded planned test directly. Specifically, in `.bkit/core/engine/commands/workflow/run-facts.test.ts`, the test `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` fails `tsc -p tsconfig.test.json` with TS2322 at lines 2442 and 2466 (`uncheckedHigh` and `unsettledCrit` are typed as `StatusEvent` with `type: "step-done"` without required `Step` fields `status`, `parentSha`, `artifacts`). How should we resolve this gap?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — a takeover task rewrites the recorded planned test to add the missing required fixture fields (`status: "DONE"`, `parentSha: ""`, `artifacts: []`) before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — this gap is logged `Fixable: false` because it requires rewriting a recorded planned test
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-15):
> #1237 Q2: Fix now (B) — add takeover task for run-facts.test.ts:2442,2466 missing Step fields
