# Brief: group 1 — Lone fix-task without --by (tests)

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

- Group 1: Lone fix-task without --by — this group
  - TASK 1: `decisions apply` takes a lone `--fix-task` without `--by` — open
  - TASK 2: The build's Fix now step uses the lone form without `--by` — done

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `decisions apply` takes a lone `--fix-task` without `--by`
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--by` is no longer a required flag; a missing `--by` is accepted only for a lone `--fix-task`; `--by=owner` with a lone `--fix-task` is a usage error naming the lone form; `--answer` without `--by=owner` is a usage error saying `--answer needs --by=owner`; the `by`, `fix-task` and summary help match
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the `decisions apply` row shows `--by` as not required (regenerated with `pnpm cli:sync`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the three matrix tests are added; the two lone `--fix-task` tests and the two `--by=owner --fix-task alone` rows of the exit-6 tables call the lone form with no `--by`
  - **UPDATE:** `docs/testing.md`: the `commands/workflow/decisions.test.ts` row lists the lone `--fix-task` form with no `--by`
  - **READ:** `docs/security.md`: § Trust boundaries and § Input validation, to confirm the new refusal loosens no check
  - **DONE WHEN:** the three matrix tests pass; the four updated existing tests pass; `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` matching the specs (`tools/cli-doc.test.ts` passes); `pnpm build` has refreshed `dist/commands/workflow/decisions.js`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a lone --fix-task needs no --by and keeps the recorded answer's by` fails on the call exiting 2 with "missing required flag --by" instead of appending the row with `by: headless` and `fixTask: 31`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a lone --fix-task with --by is refused, naming the lone form` fails on the call exiting 0 and appending a row, with no error containing "--fix-task alone takes no --by"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--answer with --fix-task still requires --by=owner` fails on the error "missing required flag --by" lacking "--answer needs --by=owner", while the `--by=owner` call must still write one `Fix now` row with its task
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--fix-task alone on a headless Fix now keeps the headless answer and adds its task` fails on the lone call (no `--by`) exiting 2 with "missing required flag --by" — an existing test, updated to drop `--by=owner`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task` fails on the lone call (no `--by`) exiting 2 with "missing required flag --by" — an existing test, updated to drop `--by=owner`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --fix-task alone on a file decisions check refuses writes no row and exits 6` fails on exit 2 with "missing required flag --by" instead of exit 6 — the `it.each` row now named for the lone form with no `--by`, updated from `--by=owner --fix-task alone`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6` fails on exit 2 with "missing required flag --by" instead of exit 6 — the `it.each` row now named for the lone form with no `--by`, updated from `--by=owner --fix-task alone`

<!-- bkit:task 1 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| a lone --fix-task needs no --by and keeps the recorded answer's by | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| a lone --fix-task with --by is refused, naming the lone form | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| --answer with --fix-task still requires --by=owner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |

### Planned tests that already exist

- TASK 1 `.bkit/core/engine/commands/workflow/decisions.test.ts` `--fix-task alone on a headless Fix now keeps the headless answer and adds its task` — exists at `.bkit/core/engine/commands/workflow/decisions.test.ts:2581`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/commands/workflow/decisions.test.ts` `--fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task` — exists at `.bkit/core/engine/commands/workflow/decisions.test.ts:2607`; update that test in place: add expectations, never remove or loosen one
