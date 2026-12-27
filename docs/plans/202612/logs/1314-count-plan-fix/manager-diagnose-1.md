Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning
The parser errors and the three earlier fixture failures are localised to exact lines; each has a concrete correction. No iterative runtime investigation is required.

## CI Run
NOT CHECKED: this assignment diagnoses the local plan-check at HEAD 0442d08bc038c2f629129feefe7bf4636825ff8b on feat/1314-count-plan-fix. No remote run was requested or fetched. The configured external context has no runtime or E2E lane for this CLI.

## Prior Attempts Reviewed
The first verification recorded three failures, followed by build-plan-gaps-remediate-1-1-log.md reporting Fixed: 0 and requiring planned-test takeovers. That attempt stopped because editing these recorded tests belongs in the tests step. The subsequent decision created takeover tasks 3–5, but its plan-check failed before those tasks ran. Correcting separators is a different operation from the still-required fixture repairs.

The 94 status rows contain no directed-fix, directed-signoff or directed-change row. This was checked by text search with known decision-answer hits and independently by parsing all 94 JSON rows. The separate 05:45:10 owner-answer row carries by:manager; it is not an owner decision or a directed-fix row.

## Prior Knowledge
steps-finish-refuses-a-code-step-whose-planned-test-file-changed: planned-test edits are gated — applied as a pointer to the tests-step ownership boundary. Its older suggestion that BLOCKED can suffice is superseded by decision 914 below.

978-planned-test-takeover: matching test file and name transfer ownership to a later task — applied to reuse tasks 3–5 and retain the original evidence.

914-blocked-line-lets-a-planned-test-change-through: BLOCKED does not permit a code-step test edit — applied to require the normal takeover tests step.

Knowledge query: 155 canonical rows, clean coverage, 174 source lines, no malformed lines, nextCursor null. Decisions query: all 1013 canonical rows paged to nextCursor null, clean coverage, 1104 source lines, no malformed lines. Candidate rows above were opened in full.

Revert scan: repository is not shallow. Two searches of revert subjects touching plan-blocks.ts and decisions.ts found no match; ordinary path history and a known repository revert confirmed history search worked. This checks revert-labelled commits, not arbitrary unlabelled reversals.

External research and dependency-version checks were not applicable: the observed failure is local grammar rejection, with no version-shaped or upstream hypothesis.

## Related Issues
NOT CHECKED: no remote issue search in this diagnosis-only assignment. Supplied #1314 context and local decision records #978 and #914 informed the scope; their current tracker states were not queried.

## Failures
The immediate plan-check exited 1 with Problems: 3 and Existence: 0. All problems are format errors at plan lines 172, 182 and 192. All three takeover mappings were detected; five tasks and seven TEST FIRST entries remain within the reported group caps.

Separately, build-tests-green-1-1.md records two counter matrix failures at counters.test.ts:96 and one finish matrix failure at steps.test.ts:148. Counter results: 2 failed / 114 passed. Finish results: 1 failed / 316 passed. The task containment matrix passed. These assertion failures remain open after a syntax repair; they are not machine-admission failures. Earlier test-span rows with outcome gave-up and testMs 0 are NOT RUN.

## Root Cause
1. The new UPDATE entries put prose directly after the closing backtick of the file path. plan-blocks.ts:356 permits trailing prose only after a colon. parseRef returns null and task parsing emits the three recorded format errors at plan-blocks.ts:438. The needed immediate change is exactly one colon after each path at plan lines 172, 182 and 192. The validator is enforcing its documented grammar.

2. The two counter matrices write verification rows without committing them, then expect sourceChangedSinceVerify to return false. open-decision.ts:774–825 requires a commit holding the row and returns null when absent. The fixture fails before the remaining public-command and matrix checks. Repair the Git fixture, preserving the false assertion and the production unknown-history behavior.

3. The finish matrix includes --decision in its successful absolute-path call. The command rejects that unsupported flag before finishing. Keep that rejection; prove successful finish with supported plan/green inputs and exercise decision containment through task preparation. No new flag is needed.

The two answer sets are the intended append-only link operation. Rows 87–89 at 05:45:12 record headless Fix now answers at build.verify, why ask:false. Rows 90–92 at 05:45:21 retain every field except the timestamp and add fixTask 3, 4 and 5. decisions.ts:1550–1583 implements precisely that operation for lone --fix-task, copying the prior answer with a fresh timestamp. The read-only answers command reports DECIDED with exactly three effective answers, all by headless, linked to tasks 3–5. There is no evidence of a second substantive answer or a required replay. Exact shell arguments for those historical invocations are not recorded, so origin is established by the row transition and implementation, not a recovered shell transcript.

Current scope evidence: git diff dev includes changes landed separately on dev and is not the feature-only delta. The merge-base file list confines the feature's engine changes to counters/tasks/steps and their tests and compiled copies, plus docs and run artifacts. The unstaged plan delta only adds three matrix rows and takeover tasks 3–5; original tasks and criteria remain. No current unstaged source/test correction was observed.

## Rot Signals
tests

tests — counters.test.ts:96 assumes a verification row has committed history when its fixture only wrote the file; steps.test.ts:145 places an unsupported flag in a success case. These prevent the intended matrices from completing. The plan punctuation error itself does not establish an engine reliability defect.

## Recommended Remediation
Decision order step 3 decides the immediate correction: the parser and existing workflow specify the required shape and re-entry. Step 1 rules out weakening assertions, inventing a flag, replaying settled answers or editing recorded tests outside their takeover step. Existing decisions 978 and 914 support this route under step 2.

1. In docs/plans/202612/1314-count-plan-fix-plan.md lines 172, 182 and 192, insert a colon immediately after the backticked UPDATE file path. Preserve all other wording, task identities, matrix rows and criteria.
2. Re-enter the existing Decision Pause step 5 at its failed tests plan-check. Reuse Q1→3, Q2→4 and Q3→5. Skip decisions apply and --fix-task: both answers and task links already exist. Preserve every status row and the separate manager attribution.
3. After plan-check succeeds, finish the existing decision route and use the normal pending-takeover/tests-step path. Within the existing Q51 A file limits, repair counters.test.ts verification-row history in tasks 3 and 4; repair the steps.test.ts supported success call in task 5 while preserving unsupported-flag rejection and decision containment through task preparation. These are subsequent substantive test corrections, not part of the three-character syntax correction.

No sensitive engine, workflow, configuration or permission edit is recommended. No corrections, test runs, state writes, retries, installs or commits were made by this diagnosis.

## Out-of-Scope Recommendations
None. Do not repair the parser or decision implementation: neither is shown faulty. Other dev changes and foreign edits are outside this diagnosis. No new bug was discovered beyond the supplied malformed plan and three recorded fixture failures; no ledger write was made under the Create-only mandate.

## Blast Radius
- Plan consumers (plan-check, task selection, takeover discovery): compatible. Three colons allow existing UPDATE references to parse without changing task IDs, paths or test ownership.
- Decision and status consumers: compatible. Preserve both answer generations; current folding already yields the correct three linked answers.
- Planned tests: subsequent fixture changes must retain all original success, refusal, no-source-change and no-effects assertions and the historical red/green proof. Verification remains required.
- Public CLI and production engine: unchanged by the recommended immediate correction. No new permission, flag, retry or accepted gap.

## Suggested Tests
No new test is needed for three malformed plan separators. Revalidate the plan, then run the existing takeover tests through the recorded workflow. The repaired counter matrices must reach both public commands and every control. Both finish modes must complete supported internal-absolute success cases and escape refusal cases. Preserve the unsupported --decision rejection and task-preparation decision containment coverage.

## Verification Commands
After a separately authorised correction, from this worktree:

```bash
node_modules/.bin/bkit tests plan-check --plan="docs/plans/202612/1314-count-plan-fix-plan.md" --existence=report --no-packing --log="docs/plans/202612/logs/1314-count-plan-fix/build-plan-check.md"
```

The exact command is the existing Decision Pause step 5 command in .bkit/core/workflows/bkit-build.md:335. It was not rerun here. Passing this command proves plan syntax only, not feature correctness. Continue the recorded tests-red, tests-green and verification route with normal machine admission.

Read-only evidence run in this diagnosis:

```bash
node_modules/.bin/bkit decisions answers --file=docs/plans/202612/logs/1314-count-plan-fix/build-decision-1-2.md
```

Exit 0; status DECIDED, three headless Fix now answers, fixTask 3/4/5. No runtime, build, install, unit, integration or remote CI run was performed. Confidence is high for the immediate syntax cause and answer-link explanation; complete feature correctness remains unverified.

## Hypotheses

### Hypothesis 1: Three missing UPDATE separators caused the plan-check refusal

#### Reason
The validation artifact names exactly the three newly added takeover UPDATE lines.

#### Act
Read the validation output, error/stderr, unstaged plan diff, and plan-blocks.ts parseRef grammar. No validation retry was run.

#### Observe
```text
Problems: 3
Existence: 0
- `docs/plans/202612/1314-count-plan-fix-plan.md:172` `format` — TASK 3: UPDATE is neither `symbol` in `file`: what nor `file`: what
- `docs/plans/202612/1314-count-plan-fix-plan.md:182` `format` — TASK 4: UPDATE is neither `symbol` in `file`: what nor `file`: what
- `docs/plans/202612/1314-count-plan-fix-plan.md:192` `format` — TASK 5: UPDATE is neither `symbol` in `file`: what nor `file`: what
[bkit-tests] plan check: 3 problem(s), 0 existence finding(s) — refused; report in docs/plans/202612/logs/1314-count-plan-fix/build-plan-check.md
```

#### Result
CONFIRMED — All three paths lack the separator required before their trailing prose. This correction does not reapply a reverted commit or earlier fixture repair; no prior separator correction was found.

### Hypothesis 2: The second answer set is an erroneous replay requiring state repair

#### Reason
The same Q1/Q2/Q3 answer text occurs nine seconds apart.

#### Act
Read every status row and its unstaged diff, inspect the lone --fix-task implementation, and run the read-only decisions answers command.

#### Observe
```text
status: DECIDED
| 1 | Task 1 | Fix now — recommended; applied without asking (LOCAL) | headless | false | false | false | 3 |
| 2 | Task 1 | Fix now — recommended; applied without asking (LOCAL) | headless | false | false | false | 4 |
| 3 | Task 2 | Fix now — recommended; applied without asking (LOCAL) | headless | false | false | false | 5 |
```
Implementation at decisions.ts:1579–1582:
```typescript
            // A fresh `at`; every other field of the recorded answer is kept.
            const { at: _at, ...copy } = last;
            appendRow(file, ctx.cwd, { ...copy, type: "decision-answer", fixTask: task });
```

#### Result
REFUTED — The second generation adds the task links exactly as implemented, preserving attribution. Keep all six answer rows; replay and status correction are unnecessary.

### Hypothesis 3: Fixing plan syntax also resolves the original verification failures

#### Reason
The recovery plan exists to repair three previously failing tests, which could be mistaken for the new validator refusal.

#### Act
Read build-tests-green-1-1.md, verification and remediation logs, current fixture lines and sourceChangedSinceVerify. Compared current source changes against dev; no test correction was made.

#### Observe
```text
Caused by: AssertionError: substantive: expected null to be false // Object.is equality
 ❯ planProgressMatrix .bkit/core/engine/commands/workflow/counters.test.ts:96:76
      Tests  2 failed | 114 passed (116)
Caused by: AssertionError: [bkit-steps] unknown flag --decision
: expected 2 to be +0 // Object.is equality
 ❯ finishContainmentMatrix .bkit/core/engine/commands/workflow/steps.test.ts:148:41
      Tests  1 failed | 316 passed (317)
```

#### Result
REFUTED — Syntax repair only admits the recovery plan. Three existing fixture failures still require the recorded takeover path. This continues the earlier diagnosis with a newly recorded task mapping and parser failure; it does not retry a failed code change or weaken an assertion.
