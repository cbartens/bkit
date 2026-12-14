# Brief: group 1 — Lone fix-task without --by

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
  - TASK 2: The build's Fix now step uses the lone form without `--by` — open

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

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The build's Fix now step uses the lone form without `--by`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in § Decision Pause, Fix now, two commands replace the one command, one with `--by=owner --answer=… --fix-task=…` for an answer given in this call, one with only `--file` and `--fix-task` when `decisions answers` already lists `Fix now`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `git grep -n -- '--fix-task' .bkit/core/workflows` shows no lone `--fix-task` with `--by`; the installed copies and the `bkit-build` render snapshot are re-rendered with `pnpm tsx .bkit/core/engine/cli.ts upgrade`; `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` shows the same two commands
  - **TEST FIRST:** n/a — workflow text; Task 1's tests cover the command, and the render snapshot is a regenerated baseline

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Record a fix task on a recorded `Fix now` without a `--by` | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n -- '--fix-task'` (source, tests, docs, workflows, mirrors); read `apply` (`run`, lone `fixTasks` branch) and its flag specs | `apply` in `decisions.ts` — the lone `--fix-task` branch already copies the recorded row and keeps its `by`; missing only the `--by` handling | EXTEND | Make `--by` optional in the flag spec, accept its absence only for the lone form, refuse `--by=owner` on the lone form, keep `--answer` needing `--by=owner`. |
| Generated CLI table row for `decisions apply` | `.bkit/core/.bkit/cli.md` | read `tools/cli-doc.ts` (`flagCell` bolds a required flag; `pnpm cli:sync` writes the region) | `cli.md` generated region — rendered from the flag specs | EXTEND | Regenerate with `pnpm cli:sync`; no hand edit. |
| Build workflow's Fix now step text | `.bkit/core/workflows/bkit-build.md` | `git grep -n 'by=owner' -- .bkit/core/workflows .bkit/core/prompts`; read lines 285-310 | `bkit-build.md` § Decision Pause, Fix now (line 298) — one command carrying `--by=owner --answer --fix-task` for both cases | EXTEND | Split the one command into the answering form and the lone form. |
| Test coverage row for `decisions apply` | `docs/testing.md` | read the `commands/workflow/decisions.test.ts` row (line 977) | `docs/testing.md` row — lists `--by=owner` with `--fix-task` alone | EXTEND | Reword the row to the lone form with no `--by`. |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** the file exists; `apply` holds the `by` flag spec (`required: true`) and the lone `fixTasks.length > 0` branch.
- `by` flag: no longer `required`; help says `headless | owner | rerun; leave it off only for a lone --fix-task`.
- `fix-task` flag help: `--by=owner` with `--answer`: Q{n}={task number} for a question answered Fix now in the same call; alone, with no `--by`, for a Fix now already recorded, keeping who answered it.
- `apply` summary: names the lone form as taking no `--by`.
- `run`: a missing `--by` is allowed only when `--fix-task` is given with no `--answer`, `--confirm`, `--reject`, `--q` or `--reason-file`; any other call without `--by` is a usage error. `--by=owner --fix-task=…` with no `--answer` is a usage error that names the lone form. `--answer` without `--by=owner` is a usage error that says `--answer needs --by=owner`. The `decisions check` problem (exit 6) still applies to the lone form.

#### [MODIFY] `.bkit/core/.bkit/cli.md`

- **Existence Check:** the file exists (generated region, `pnpm cli:sync`).
- The `decisions apply` row shows `--by` as not required.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists; § Decision Pause, Fix now holds one command at line 298.
- Two commands: the answering form with `--by=owner --answer --fix-task` for an answer given in this call, and the lone form with only `--file` and `--fix-task` for an item `decisions answers` already lists as `Fix now`.

#### [MODIFY] `docs/testing.md`

- **Existence Check:** the file exists; the `commands/workflow/decisions.test.ts` row is at line 977.
- The row lists the lone `--fix-task` form with no `--by`.
