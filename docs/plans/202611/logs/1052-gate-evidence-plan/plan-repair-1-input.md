# Supplemental plan repair 1

> [!CAUTION]
> **Purpose:** Attribute the requested correction of the closed, held local plan.
> **Rules:** Preserve historical workflow and review records. Repair only the four supplied contract defects. Keep delivery open for independent checking.

## Receipt and execution boundary

- Repair identifier: `1052-plan-repair-1`.
- Starting branch: `feat/1052-gate-evidence-plan`.
- Verified starting HEAD: `b05a44589f9d3be37d0e47b4fdf82176bfe55b2f`; worktree clean.
- Original plan base: `224c20accf62f32de6f867963cce3fba5ce95aa7`; unchanged.
- Held build: `23e46b6944b3d46e4e563baeba87108b67c50ca9`; worktree clean, read-only.
- `node dist/cli.js status resume --workflow=plan --file=docs/plans/202611/logs/1052-gate-evidence-plan/status.jsonl` returned exit 0, `active: false`, `step: plan-start-workflow`, `number: 1`, `after: null`.
- The workflow's Resume contract applies to an active `IN_PROGRESS` run. Its post-close owner-answer route assumes the plan was landed in the main checkout. Neither describes this closed local held delivery. The dispatch explicitly permits a separately attributable supplemental repair. This repair therefore leaves the old status, close, summary and review files unchanged and creates new repair artifacts. It does not pretend to resume a completed engine run.
- No remote action, main-checkout edit, implementation change, new owner attestation, push or landing is authorized. The revised canonical plan remains local with `publish=false`; delivery stays open for the manager's fresh independent check.

## Requested corrections

1. The two proposed preservation tests at plan lines 398, 438, 483–484 do not exist by those names at the held code. The actual lock-wait test at tests-base.integration.test.ts:734 uses a synthetic legacy row with no capture, so it would exercise the unknown-evidence path instead of reaching the runner. Specify who adds or adapts each real fixture, retain null/lock assertions with a bound capture, and distinguish existing passing coverage from any newly failing behavior.
2. Pinned junit.ts:116–122 preserves recursive enumeration order while the held reader at junit.ts:138 sorts paths before flattening. That can already reorder plain tests base output for nested reports. Plan a comparison against the pre-feature contract with nested reports, real numeric and case-array assertions and a specific task to restore compatibility if necessary. Comparing the held output to itself cannot prove it.
3. A latest-row lookup by normalized log cannot distinguish two formal failures in the same journal that reuse a log path. The stored example uses separate journals and paths. The plan must demonstrate the same-journal, same-path case. Make the selection compatible with the existing CLI and ensure the result is bound unambiguously or returns unknown. Retain both formal outcomes. This repairs the existing attribution promise; raising new scope or loosening validation needs the owner.
4. At plan line 283 the producer copies shared output after the run, but the held workflow opens or clears the shared log and reports before the child acquires its test lock (tests.ts:2849 and junit.ts:50). A second ordinary invocation can alter the first run’s evidence even if the second later exits 75. Ensure the plan protects the first run’s outputs through capture and publication, covers two overlapping legitimate local runs, and keeps a queue-only attempt out of formal results. Work this into the same correction. Final review found three P1s and one P2; no findings are being accepted.

## Verified source evidence

The held integration file contains `diagnostic comparison preserves a verified lock wait without a test verdict`, and its `recordFailedGate` helper constructs the original row. Neither proposed preservation-test title occurs in that file. The pinned `reportFailures` flattens recursive enumeration order without sorting; held `readFailureReports` uses `xml.sort().flatMap`. Held `gateReceipt` scans rows in reverse and returns a matching normalized log in the workflow. Held `tests.ts` calls `freshReportDir` before `runGateUnderLock`; `runToLog` opens the log with mode `w` before spawning the command. The repair must address these exact paths, not merely add prose claiming compatibility.

## Required outputs

Create a new corrected version, independent repair review reports, structural-check report and a repair receipt with exact outcomes and artifact digests. Update the canonical plan only after the repair checks. Keep earlier versions and historical claims as historical records; this repair supersedes their approval for the corrected contract. No fresh workflow-close row is produced.
