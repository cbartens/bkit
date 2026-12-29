Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning
The cause is localized to conflicting run selection; the existing terminal Failure Path supplies a concrete operational recovery, without iterative instrumentation.

## CI Run
NOT CHECKED: this is a local Step 2 startup blocker. No test or gate ran and no gate log was supplied.

## Prior Attempts Reviewed
None. No Repeat tests were supplied and the supplied status events contain no directed-fix attempt. The December 15 plan-currency report is earlier evidence, not a failed attempt to fix this startup mismatch. Its four affected tasks prompted a later completed plan run. The present restart still selects the older, unterminated build run.

## Prior Knowledge
kn-21-workflow-status-json-on-dev-for-all-five-workflows-single-t: status is append-only — preserve earlier inputs and let engine commands write terminal/new-run events.

Decision 58-status-fold-sourced-once-from-shared-script: the engine owns run folding — no manual rows, counter assignments, or lock edits.

Decision 431-build-plan-current-advisory-never-blocks: a plan-currency FAIL is advisory — corroborated by current bkit-build.md:662, so do not equate it with a terminated build.

Knowledge and decisions queries reported clean coverage. The large brief lists were output-truncated; only visible candidate matches were opened. The history search found release squash 0ca1216ad containing revert text; its long body was truncated, so reverted-attempt coverage is partial and no matching reverted recovery is established. Repository is not shallow. Serena could not inspect this worktree: `Explicitly requested symbols in '.worktrees/1000-build-one-engine/.bkit/core/engine/commands/workflow/workflows.ts' while the path is ignored`; scoped text reads supplied the source evidence.

External research and dependency-version checks were not triggered: the observed mismatch is explained by local run selectors, with no version-shaped or vendor hypothesis.

## Related Issues
NOT CHECKED: tracker calls were excluded from this diagnosis. Historical issue references in the supplied plan are not verified current incident matches.

## Failures
Startup reported `resumed: true`, `run: 1`, `lastDoneStep: build-plan-current`; resume reported `active: false`, `number: 1`, `step: build-start-workflow` (build-error.md:3). Writing the new input under run 1 would replace historical build-input-1.md. The worker stopped before that write.

December 15's build-plan-current.md has `Verdict: FAIL`, `Affected: 4`. That is a step report, not a terminal build failure. Plan run 2 completed afterward at 2026-12-15T19:57:47Z. No functional, CI, test, auth or connection failure is established.

## Root Cause
Proximate cause: `.bkit/core/engine/commands/workflow/workflows.ts:3204` selects the latest run of the requested workflow via lastRun; `.bkit/core/engine/commands/workflow/step-table.ts:419` selects the latest run of any workflow. The latest build remains IN_PROGRESS because no build workflow-done/workflow-failed event closed it; the later plan is the global latest run. The two predicates therefore disagree exactly as the supplied error reports.

Design fragility: startup and resume use different definitions of an active run when workflows interleave in one journal. Contributing factor: a plan-currency FAIL was described as a failed build even though Step 5 explicitly treats that verdict as advisory. A newer completed plan does not itself terminate the older build.

Confidence is high for this source-level explanation; recovery was not executed. `git diff dev...HEAD` was empty and the independent quiet check exited 0. HEAD is 9cd95c12bddb51f907d79c9c2065df15f15bcfe2; dev had advanced to fec1fc31ef9a51ab90a4caea55c60b21495a5273 during inspection. The empty three-dot diff establishes no branch delta, not equality with current dev. Large supplied plan/input reads were output-truncated; this report does not claim a complete plan review.

## Rot Signals
reliability

reliability — workflow-specific startup and global-latest resume disagree after an intervening completed plan, risking reuse of an existing input filename (workflows.ts:3204; step-table.ts:419-420).

## Recommended Remediation
Decision order step 1 rules out overwriting evidence or bypassing managed escalation. Step 3 selects the documented Failure Path and canonical fold; decisions 58 and 431 remain intact.

1. `docs/plans/202612/logs/1000-build-one-engine/build-error.md:1`: have the caller clarify that the old plan-currency report failed but the build remained unterminated; retain the startup/resume mismatch and newer-plan chronology. This is an operational blocker, not a code/test failure or exhausted loop counter.
2. `docs/plans/202612/logs/1000-build-one-engine/status.jsonl`: manager routes the existing Failure Path. If the manager declines further unstick work, the worker may re-run its previously issued workflows fail command with `--escalate-declined`, retaining the live token and original Step 2 identity. Omit `--next-step`, `--max-exceeded`, and absent stderr. Never manufacture rows. Without that actual manager decision, stop at the printed handoff.
3. Follow the resulting exit route. On terminal success, complete required handover with publish=false and no `--push`; verify lock release, then STOP as Failure Path requires. This diagnosis has not performed or authorized tracker writes, commits, failure closure or lock release.
4. After the terminal stop, a separately authorized new invocation must use normal startup, create the next build run and preserve earlier evidence via engine archival. Verify fresh run identity before writing a new input. Preserve build-input-1.md and the prior plan/current report; never overwrite them manually. Read the latest plan in that new run and route required scope review before implementation. No changes to the plan or earlier reports are part of this recovery.

## Out-of-Scope Recommendations
- `.bkit/core/engine/commands/workflow/workflows.ts:3204` and `.bkit/core/engine/commands/workflow/step-table.ts:419`: separately investigate unifying active-run selection; these source files are not assigned work targets, and this diagnosis does not prescribe changing their behavior without caller/reference and compatibility review.
- `docs/failures.jsonl`: caller should record the confirmed startup/resume disagreement using the existing-key search and supported ledgers append path. This report-only delegation did not write the ledger; recording remains outstanding, not silently completed.

## Blast Radius
Operational recovery affects build lifecycle state, archival, its lock/session, handover record and the next build number. Compatible provided existing engine paths own all writes and old input/report evidence remains available. Terminal folding targets the matching workflow, so the completed plan is preserved (ledgers/status.ts:525-528). No public API, shared utility, sensitive source file or runtime behavior change is recommended in scope. Actual closure/archive/lock results remain to be verified by the caller.

## Suggested Tests
For a separately scoped engine fix: reproduce build IN_PROGRESS → advisory plan-current FAIL → later plan DONE; assert startup/resume agree and historical input bytes survive. Cover terminal failure targeting the old build, next-run numbering/archival, and managed handoff leaving state unchanged until the proper decision. No tests were run in this diagnosis.

## Verification Commands
Caller should retain the exact previously issued workflows fail command and add only the documented manager-decline flag if actually authorized. Do not reconstruct its live token from this report.

After terminal recovery, run the normal workflow startup through the workflow, then the documented read:

```bash
node_modules/.bin/bkit status resume --workflow=build --file=docs/plans/202612/logs/1000-build-one-engine/status.jsonl
```

Require the engine's new run identity rather than run 1, matching active resume, preserved historical input, and confirmed release/reacquisition of the correct workflow lock. A rerun of tests is not evidence for this startup-state recovery.

## Hypotheses

### Hypothesis 1: Startup and resume select different runs after the intervening plan.

#### Reason
The supplied startup error reports resumed build run 1 but an inactive resume point after plan run 2 completed.

#### Act
Read supplied status events and inspect workflows.ts:3204, step-table.ts:419-420 and ledgers/status.ts:1058-1061. No command that starts or changes a workflow was run.

#### Observe
```typescript
const resumed = lastRun(fold(readStatusEvents(file)), workflow)?.status === "IN_PROGRESS";
const latest = runs.at(-1);
const active = latest?.workflow === workflow && latest.status === "IN_PROGRESS";
```
Supplied error text: "`workflows start` returned `resumed: true`, `run: 1` and `lastDoneStep: build-plan-current`. `status resume` returned `active: false`, `number: 1` and `step: build-start-workflow`."

#### Result
CONFIRMED — workflow-specific selection retains the unterminated build while global-latest selection sees the completed plan. No earlier patch is being reapplied.

### Hypothesis 2: The old plan-currency FAIL already terminated build run 1.

#### Reason
The error artifact calls the December 15 build failed; that could imply a terminal workflow record already exists.

#### Act
Inspect the supplied event types, the canonical terminal-event fold and current Step 5 wording; consult decision 431-build-plan-current-advisory-never-blocks.

#### Observe
```typescript
} else if (e.type === "workflow-done" || e.type === "workflow-failed") {
  const i = lastIndexOfWorkflow(runs, e.workflow);
  if (i >= 0) runs[i].status = e.type === "workflow-done" ? "DONE" : "FAILED";
}
```
Current Step 5: "5. **If** `verdict` = CONCERNS **or** FAIL → emit the plan-currency advisory `[bkit-build] plan currency {verdict} — {fields.Affected} affected task(s); build continues, findings carried into Step 7`."

#### Result
REFUTED — a step verdict is advisory, not a terminal workflow event. The supplied chronology includes build-plan-current FAIL and later plan completion, but no terminal build event. This does not overturn the advisory decision.

### Hypothesis 3: Supported terminal failure followed by a fresh invocation preserves the old input.

#### Reason
A terminal build record makes startup create a new run instead of resuming run 1; normal archival handles prior artifacts.

#### Act
Inspect failState at workflows.ts:465-491, the terminal fold at ledgers/status.ts:525-528, startup at workflows.ts:3204-3214, and Failure Path steps 1, 5 and 6.

#### Observe
```typescript
      type: "workflow-failed",
      workflow,
```
```typescript
        if (!resumed) {
          if (workflow === "build") {
            const earlier = fold(readStatusEvents(file)).filter(
              (r) => r.workflow === "build",
            ).length;
            if (earlier > 0) archiveBuildRun(path.dirname(file), earlier, ctx.log);
```
Failure Path: "- **If** the manager declines → re-run with `--escalate-declined`."
Failure Path: "6. **STOP**, no further downstream steps."

#### Result
CONFIRMED — the documented terminal path supports the recovery at source level. Operational success remains unverified because this diagnosis cannot write workflow state. The manager must explicitly decline further unstick work before the worker uses --escalate-declined; this report itself does not supply that decision. A new invocation follows the terminal stop, never as a continuation past it.
