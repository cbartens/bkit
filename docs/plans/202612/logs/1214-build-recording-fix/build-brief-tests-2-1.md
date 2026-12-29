# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Build recording fix: a lone --fix-task takes no --by Implementation Plan

## Why and what

### Context

At a build Decision Pause, a `Fix now` answer that `decisions answers` already lists (a headless or manager answer) is recorded with `decisions apply --by=owner --file=… --fix-task=Q{n}={N}`. The engine does not stamp the owner there: the lone `--fix-task` branch in `.bkit/core/engine/commands/workflow/decisions.ts` copies the recorded answer row and keeps its `by`. The command still reads as an agent signing the owner's name, so a host's auto-mode safety check refuses it and the owner has to clear a step that records nothing of his (hit #885 and #1001, 11-12 Dec 2026). The lone form should take no `--by`, so the command says what it does.

**Related Issues:**

- #1214 — Build recording fix (this issue)
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage — https://github.com/cbartens/bkit/issues/260#issuecomment-7617984866 and https://github.com/cbartens/bkit/issues/260#issuecomment-7606224680
- #1094 — Manage: v6.4 milestone
- #885, #1001 — the runs where the refusal was seen
- `docs/failures.jsonl` key `bkit-build-lone-fix-task-flag-reads-as-owner-stamp`

---

### Narrative

A build worker records the fix task for a `Fix now` that a headless or manager answer already settled, by running `decisions apply --file=… --fix-task=Q{n}={N}` with no `--by`. The task is recorded, the answer keeps its original `by`, and no host safety check reads the command as an owner stamp.

### Success Criteria

- `decisions apply --file={F} --fix-task=Q{n}={N}` with no `--by` records the task on a recorded `Fix now` and keeps that answer's `by`.
- A lone `--fix-task` passed together with `--by` is a usage error that names the lone form.
- `--answer=Q{n}={letter} --fix-task=…` still needs `--by=owner`, as today.
- No workflow passes `--by` with a lone `--fix-task`.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| `counters grant` at Decision Pause step 6, which an unattended run also saw refused | `Exempt`: a separate command shape; the issue excludes it | a follow-up issue |

## Where it fits

- Group 1: Lone fix-task without --by — done
  - TASK 1: `decisions apply` takes a lone `--fix-task` without `--by` — done
  - TASK 2: The build's Fix now step uses the lone form without `--by` — done
- Group 2: Challenge round 1 findings — this group
  - TASK 3: A worker at a Decision Pause whose Q2 `decisions apply --by=headless` already recorded `Fix now` reads step 5's bare `Otherwise:` as not covering it, runs the answering form `--by=owner --answer=Q2=B --fix-task=Q2=31`, and stamps the owner on a headless answer (in a managed run the guard hard-denies `--by=owner` and the run stalls for the owner) — open

## The work

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** A worker at a Decision Pause whose Q2 `decisions apply --by=headless` already recorded `Fix now` reads step 5's bare `Otherwise:` as not covering it, runs the answering form `--by=owner --answer=Q2=B --fix-task=Q2=31`, and stamps the owner on a headless answer (in a managed run the guard hard-denies `--by=owner` and the run stalls for the owner)
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:296` · **Round:** 1
  - **DONE WHEN:** Step 5's Fix now bullet names the check that picks the form: **If** `decisions answers` already lists the item answered `Fix now` → the lone form with only `--file` and `--fix-task`; **Else** (the owner's step-4 answer, not yet recorded) → the answering form with `--by=owner --answer --fix-task`. This matches Task 2's UPDATE ("when `decisions answers` already lists `Fix now`") and `.bkit/core/.bkit/workflows.md:1023` ("passed alone when the answer is already recorded"). The installed copies and `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` are re-rendered.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Decision Pause step 5 takes the lone --fix-task form when decisions answers already lists the item answered Fix now` fails on the text before the lone `decisions apply --file=… --fix-task=Q{n}={N}` block being only `Otherwise:`, with no `decisions answers` condition (the only `decisions answers` mention in step 5 is the separate `fixTask` reuse bullet)
<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Decision Pause step 5 takes the lone --fix-task form when decisions answers already lists the item answered Fix now | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
