Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Verified Group 1 at `b4b62453c389713c95a92d40654ef7095562c6c8` against both supplied briefs and `build-diff-1-1.md`. All five task blocks were judged. The 14 Derived Test Matrix rows map to their owning tasks' named DONE WHEN test files; the missing edge assertions are included in the Task 1 and Task 2 gaps. The supplied test-first audit is enforced, with one unresolved Task 4 not-green gap, no updated tests, no loosened tests, no taken-over tests and no unproven tests. Task 4's current Holistic remediation locator is sub-step 9, as `build-plan-current.md` records.

Task 3 is satisfied: the installer maps existing skill paths by group; the three code-writing prompts read and log those paths before coding, retain External skills and omit the broad Skills rule; all five host renderers retain the contract; prompt catalog and shared clauses are updated. The nine passing named test files also validate most Task 1, Task 2 and Task 5 deliverables, but their unresolved gaps prevent marking those tasks satisfied.

Ran the ten exact DONE WHEN test files once through `direnv exec . env BKIT_LOCK_WAIT_S=1200 LOCAL_STACK_LOCK_WAIT_S=1200 pnpm bkit:test:file`: `context.test.ts`, `summary.test.ts`, `skills.test.ts`, `cli-doc.test.ts`, `workflow-shape.test.ts`, `hosts.test.ts`, `agent-text-ceiling.test.ts`, `instructions-coverage.test.ts`, `instructions.test.ts`, and `ship-invariants.test.ts`, at their full paths named in the briefs. Result: `Test Files  1 failed | 9 passed (10)`; `Tests  1 failed | 1186 passed (1187)`; exit 1. The only failure was the planned ship Step 7 invariant at line 50. Its error was `AssertionError: expected [ 'ship-bookkeeping-push', …(8) ] to deeply equal [ 'ship-bookkeeping-push', …(11) ]`, missing `ship-close-workflow`, `ship-start-workflow`, and `ship-worktree-setup`. No retry was made. The runner also printed fixture diagnostics verbatim: `db unavailable: 3 GB free, needs 10 GB`; `[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB`; `[cloud-setup] provision 'cli' failed (non-blocking): exit 1`; `[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.` These did not cause additional test failures.

Direct checks: `node scripts/gate/bkit-text-ceiling.mjs check` exited 0 with `rules 5591, prompts 86042, workflows 58541`; `direnv exec . pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no drift output; `node dist/cli.js check` exited 0 and reported `0 write(s) would occur`, with 15 advisories and no blocker. The check generated its normal ignored advisories report. The supplied generation re-entry evidence supersedes its earlier lock failure; this verifier did not build or regenerate. Reviewed build and ship snapshots contain the planned mapping/Step 7 changes. `git diff -- docs/capabilities.md DETAILS.md` and the independent numstat check were empty; their committed group changes are generated symbol counts. The six test-inventory rows, catalogs, five-host mirrors, and plan-time decisions/deferrals exist. The remaining Documentation Updates gap is the failure-ledger closure.

The `scripts/gate/bkit-text-ceiling.json` diff raises workflows from 58512 to 58541 with a changed scoped reason (`#1127 maps skills to build groups and reports ship recommendations before pruning`); under the verification contract this is the owner's raise and is no gap. The supplied `build-decision-1-1.md` records acceptance of the plan despite its missing Narrative; it does not accept any implementation gap. No earlier verify/remediation report was supplied. No integration judgment beyond this group's task contracts is claimed.

New Task 1 and Task 2 bugs were reported to the orchestrator for failure-ledger recording because this assignment permits creating only this report; the orchestrator confirmed recording the Task 1 bug. Foreign changes in the failure and status ledgers were preserved. No source, plan, assertions, ceiling, or commits were changed by this verifier.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/commands/workflow/summary.ts` `buildSummary` creates an evidence group for every ordinary build-plan tests/tasks/remediation log before finding a skill read; with no build-install-skills.md and no SKILL read lines, it still emits `## Skills` and `| 1 | None. | None. |`. A direct call to the generated function reproduced this. The Derived Test Matrix requires omission when skills=false left no mapped or read skills; extend the existing summary test through an authorized takeover to include ordinary logs without skill evidence. — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` — not-green: the unchanged planned test extracts only steps finish keys and expects all 12 lifecycle keys, so ship-start-workflow, ship-close-workflow and ship-worktree-setup are absent. Supplied green audit and this verification's named-file run reproduce the failure. A takeover task must align the test with the canonical lifecycle contract; changing workflow completion commands to satisfy this extractor is not required. — Fixable: true
TASK 5: `docs/failures.jsonl` still reports `TRIAGED` for `build-installs-skills-that-no-code-writing-agent-is-told-to-open`, with no same-key CLOSED revision. The DONE WHEN and Documentation Updates row require CLOSED after implementation and mirrors are verified; retaining BLOCKED evidence does not satisfy that deliverable. — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/skills.ts` `priorBuildInstalls` scans skill paths before rejecting indentation, so an indented sub-bullet such as `  - Reference: .agents/skills/not-installed-here/` is treated as a prior installation and can trigger recommend permanent. A direct call with one top-level real-skill install and that indented reference returned both names. The task field and Derived Test Matrix require ignoring indented sub-bullets; add this case to the historical-shapes test through an authorized takeover. — Fixable: true
