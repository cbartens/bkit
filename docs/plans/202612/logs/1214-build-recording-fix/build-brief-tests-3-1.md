# Brief: group 3 — Challenge round 2 findings (tests)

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
- Group 2: Challenge round 1 findings — done
  - TASK 3: A worker at a Decision Pause whose Q2 `decisions apply --by=headless` already recorded `Fix now` reads step 5's bare `Otherwise:` as not covering it, runs the answering form `--by=owner --answer=Q2=B --fix-task=Q2=31`, and stamps the owner on a headless answer (in a managed run the guard hard-denies `--by=owner` and the run stalls for the owner) — done
- Group 3: Challenge round 2 findings — this group
  - TASK 4: A worker at a `Fix now` that `decisions apply --by=headless` already recorded reads `bkit-build.md:300`'s "no `--by`" as dropping `--by` from the answering form above it, runs `decisions apply --file=… --answer=Q2=B --fix-task=Q2=31`, is told only `--answer needs --by=owner`, puts `--by=owner` back as told, and the engine writes an owner `Fix now` row over the headless answer (ship then reads the item as the owner's answer; in a managed run the guard hard-denies the call and the run stalls for the owner) — open

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A worker at a `Fix now` that `decisions apply --by=headless` already recorded reads `bkit-build.md:300`'s "no `--by`" as dropping `--by` from the answering form above it, runs `decisions apply --file=… --answer=Q2=B --fix-task=Q2=31`, is told only `--answer needs --by=owner`, puts `--by=owner` back as told, and the engine writes an owner `Fix now` row over the headless answer (ship then reads the item as the owner's answer; in a managed run the guard hard-denies the call and the run stalls for the owner)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1117` · **Round:** 2
  - **DONE WHEN:** A call with no `--by` that passes `--answer` still exits 2 with `--answer needs --by=owner` and writes no row. When every `--answer`ed question already holds a recorded `Fix now` (the fold's `by` is set and its decision starts `Fix now`), the same error also names the lone form: pass `--fix-task=Q{n}={N}` alone, with no `--by` and no `--answer`, so the recorded answer keeps who gave it.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--answer with no --by on a question already recorded Fix now names the lone --fix-task form` fails on the error after a `--by=headless --point=build.verify` apply being only `--answer needs --by=owner`, with no `--fix-task` and no `no --by` in it, so nothing steers the worker away from adding `--by=owner`

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| a lone --fix-task needs no --by and keeps the recorded answer's by | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| a lone --fix-task with --by is refused, naming the lone form | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| --answer with --fix-task still requires --by=owner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| --answer with no --by on a question already recorded Fix now names the lone --fix-task form | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
