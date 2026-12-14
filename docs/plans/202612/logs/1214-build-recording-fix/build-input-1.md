## Session Prompt — this run's, newer than everything below

/bkit-build #1214 publish=false

## Issue description — oldest

### Narrative

At a build Decision Pause, a `Fix now` answer needs the number of the task that carries the fix. When `decisions answers` already lists the item as answered `Fix now`, for example by a headless or manager answer, `.bkit/core/workflows/bkit-build.md:298` (on `dev` at `d5b721694`) records the task with:

```bash
"{BKIT}" decisions apply --by=owner --file="…/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
```

with `--answer` dropped. The engine does not stamp the owner here: the lone `--fix-task` branch in `.bkit/core/engine/commands/workflow/decisions.ts` (`apply`, around lines 1177-1207) copies the recorded answer row and keeps its `by`. But the command still carries `--by=owner`, so a host's auto-mode safety check reads it as an agent signing the owner's name and refuses it. The owner then has to clear a step that records nothing of his. It hit #885 and #1001 on 11-12 Dec 2026.

The fix: the lone form takes no `--by` at all, so the command says what it does.

### Success Criteria

- `decisions apply --file={F} --fix-task=Q{n}={N}` with no `--by` records the task on a recorded `Fix now` and keeps that answer's `by`.
- A lone `--fix-task` passed together with `--by` is a usage error that names the lone form.
- `--answer=Q{n}={letter} --fix-task=…` still needs `--by=owner`, as today.
- No workflow passes `--by` with a lone `--fix-task`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Lone `--fix-task` on a question with no recorded `Fix now` | Usage error, as today ("has no recorded Fix now answer") |
| Lone `--fix-task` on an owner's `Fix now` | Row keeps `by: owner`, written by the copy, not by a flag |
| `--fix-task` with `--confirm`, `--reject`, `--q` or `--reason-file` | Usage error, as today |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| a lone --fix-task needs no --by and keeps the recorded answer's by | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| a lone --fix-task with --by is refused, naming the lone form | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| --answer with --fix-task still requires --by=owner | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Lone fix-task without --by
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** `decisions apply` takes a lone `--fix-task` without `--by`
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--by` is not required when the only answer flags are `--fix-task`; a lone `--fix-task` with `--by` is a usage error; the `--by` and `--fix-task` flag help match
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the `decisions apply` row shows `--by` as not required for the lone `--fix-task` form
  - **DONE WHEN:** the three matrix tests pass, and `pnpm build && git add dist/` is done
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a lone --fix-task needs no --by and keeps the recorded answer's by` fails on the missing `--by` usage error
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a lone --fix-task with --by is refused, naming the lone form` fails because the call succeeds
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--answer with --fix-task still requires --by=owner` fails if the requirement is lost
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** The build's Fix now step uses the lone form without `--by`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md` § Decision Pause, Fix now: two commands, one with `--by=owner --answer=… --fix-task=…` for an answer given in this call, one with only `--file` and `--fix-task` when `decisions answers` already lists `Fix now`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `git grep -n -- '--fix-task' .bkit/core/workflows` shows no lone `--fix-task` with `--by`; installed copies re-rendered with `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **TEST FIRST:** n/a — workflow text; Task 1's tests cover the command
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Out of Scope

- `counters grant` at Decision Pause step 6, which the comment below also saw refused in an unattended run. It is a separate command shape.

### Smallest fix

Drop `--by` from the lone form only. Leaves the answering form as it is.

### How it was found

Seen on real runs: #885 — Necessity and simplicity across design and review and #1001 — Build: the engine routes the Decision Pause answer, 11-12 Dec 2026.

### References

- #260 — Feature: Coordinate milestone workstreams with /bkit-manage, comment https://github.com/cbartens/bkit/issues/260#issuecomment-7617984866 (Workflow defects found) and https://github.com/cbartens/bkit/issues/260#issuecomment-7606224680
- `docs/failures.jsonl` key `bkit-build-lone-fix-task-flag-reads-as-owner-stamp`
- #1094 — Manage: v6.4 milestone

## Plan — docs/plans/202612/1214-build-recording-fix-plan.md — last committed 2026-12-14T04:43:33.000Z

# Build recording fix: a lone --fix-task takes no --by Implementation Plan

## Context

At a build Decision Pause, a `Fix now` answer that `decisions answers` already lists (a headless or manager answer) is recorded with `decisions apply --by=owner --file=… --fix-task=Q{n}={N}`. The engine does not stamp the owner there: the lone `--fix-task` branch in `.bkit/core/engine/commands/workflow/decisions.ts` copies the recorded answer row and keeps its `by`. The command still reads as an agent signing the owner's name, so a host's auto-mode safety check refuses it and the owner has to clear a step that records nothing of his (hit #885 and #1001, 11-12 Dec 2026). The lone form should take no `--by`, so the command says what it does.

**Related Issues:**

- #1214 — Build recording fix (this issue)
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage — https://github.com/cbartens/bkit/issues/260#issuecomment-7617984866 and https://github.com/cbartens/bkit/issues/260#issuecomment-7606224680
- #1094 — Manage: v6.4 milestone
- #885, #1001 — the runs where the refusal was seen
- `docs/failures.jsonl` key `bkit-build-lone-fix-task-flag-reads-as-owner-stamp`

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

### Narrative

A build worker records the fix task for a `Fix now` that a headless or manager answer already settled, by running `decisions apply --file=… --fix-task=Q{n}={N}` with no `--by`. The task is recorded, the answer keeps its original `by`, and no host safety check reads the command as an owner stamp.

### Success Criteria

- `decisions apply --file={F} --fix-task=Q{n}={N}` with no `--by` records the task on a recorded `Fix now` and keeps that answer's `by`.
- A lone `--fix-task` passed together with `--by` is a usage error that names the lone form.
- `--answer=Q{n}={letter} --fix-task=…` still needs `--by=owner`, as today.
- No workflow passes `--by` with a lone `--fix-task`.

### Process Sketch

- **WHEN** a worker runs `decisions apply --file={F} --fix-task=Q2=31` on a question recorded as `Fix now` **→ THEN** a copy of the recorded answer row is appended with `fixTask: 31`, and its `by` is unchanged.
- **WHEN** a worker runs `decisions apply --by=owner --file={F} --answer=Q2=B --fix-task=Q2=31` **→ THEN** it records an owner `Fix now` with its task, as today.
- **IF** a worker passes `--by` with a lone `--fix-task` **→ THEN** the call is a usage error that names the lone form, and no row is written.
- **IF** a worker passes `--answer` with `--fix-task` but no `--by=owner` **→ THEN** the call is a usage error that says `--answer needs --by=owner`, and no row is written.

### Concrete Example

**Setup:** a build verify pause whose Q2 a headless run answered `Fix now`, so `decisions answers` lists Q2 as `by: headless`.

**Steps:**

1. Worker adds a task block 31 to the plan → the plan holds the new task.
2. Worker runs `"{BKIT}" decisions apply --file="…/build-decision-{RUN}-{DECISION}.md" --fix-task=Q2=31` → the engine appends a copy of Q2's answer row with `fixTask: 31`.
3. Worker runs `decisions answers` → Q2 lists `by: headless`, `fixTask: 31`.

**Outcome:** Q2 carries task 31 and still reads as the headless answer. The command line never names the owner.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Lone `--fix-task` on a question with no recorded `Fix now` | Usage error, as today ("has no recorded Fix now answer") |
| Lone `--fix-task` on an owner's `Fix now` | Row keeps `by: owner`, written by the copy, not by a flag |
| `--fix-task` with `--confirm`, `--reject`, `--q` or `--reason-file` | Usage error, as today |
| `--by=owner --fix-task` with no `--answer` | Usage error naming the lone form; no row written |
| `--answer` with `--fix-task` and no `--by` | Usage error: `--answer needs --by=owner`; no row written |
| Lone `--fix-task` on a decision file `decisions check` refuses | Exit 6, no row written, as today |
| `decisions apply` with no `--by` and no `--fix-task` | Usage error naming the accepted `--by` values and the lone form |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| a lone --fix-task needs no --by and keeps the recorded answer's by | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| a lone --fix-task with --by is refused, naming the lone form | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| --answer with --fix-task still requires --by=owner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| Decision Pause step 5 takes the lone --fix-task form when decisions answers already lists the item answered Fix now | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| --answer with no --by on a question already recorded Fix now names the lone --fix-task form | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None. The flag names stay. `--by` stops being a required flag in the command's spec, and the engine itself refuses a missing `--by` everywhere except the lone `--fix-task` form. The one call shape that stops working is `--by=owner --fix-task=…` without `--answer`: it becomes a usage error that names the lone form. The only workflow that uses it (`.bkit/core/workflows/bkit-build.md` § Decision Pause) changes in Task 2.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Assumption:** The lone form writes no new owner claim, so dropping `--by` from it loosens no check. The branch copies the recorded row whole (its `by`, `answer` and `runtime`) and adds only `fixTask` (`decisions.test.ts` already asserts this) → if a lone call ever stamped the owner, this change would hide an owner stamp rather than remove one.
- **Assumption:** `--by=headless` and `--by=rerun` keep their current handling of a stray `--fix-task` (the flag is not read there); the issue names only the `--by=owner` lone form → if the owner wants a stray `--fix-task` refused there too, that is a separate change.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest fix (the plan takes it):** Drop `--by` from the lone form only. Leaves the answering form (`--answer … --fix-task …`) as it is, with `--by=owner`. It gives up nothing the issue asks for: the safeguard (a usage error when `--by` rides along with a lone `--fix-task`) and the tests are in the plan. Serves Decision order step: the smallest change that closes the refusal, and the command then says what it does.
2. **Keep `--by=owner` on the lone form and ask the host to allow it:** rejected. The refusal is the host reading the command correctly: the command names the owner while recording nothing of his.
3. **A new verb for recording the fix task (for example `decisions fix-task`):** rejected. It adds a command for one branch the existing verb already holds, and the workflow, `.bkit/cli.md` and the tests would all grow.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| `counters grant` at Decision Pause step 6, which an unattended run also saw refused | `Exempt`: a separate command shape; the issue excludes it | a follow-up issue |

## Suggested Scope Expansion

None.

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The change touches CLI argument validation only: the lone form still reads the recorded answer row and appends a copy that keeps its `by`, and `--answer` with `--fix-task` still needs `--by=owner`. A new usage error refuses `--by` on the lone form.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package changes.
- [ ] **Dependency Versions:** not applicable, no new dependency.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** no missing user information.
- [ ] **Project Context:** `docs/failures.jsonl` key `bkit-build-lone-fix-task-flag-reads-as-owner-stamp` and `decisions-fix-task-keeps-headless-answerer` read.
- [ ] **Project Documents:** assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Architecture & UI:** no UI; the change sits in the existing `decisions` command module.
- [ ] **Deployments & Setup:** no CI, release or setup change.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — the change sits in the install/workflow engine's `decisions` command | `docs/architecture.md` § Package boundaries, § File placement | covered | None. No component or boundary changes. |
| technology | `docs/technology.md` | yes — conventions for the engine source | `docs/technology.md` § Conventions | covered | None. |
| security | `docs/security.md` | yes — the command validates its own arguments | `docs/security.md` § Trust boundaries (CLI and project hooks row: the CLI validates its inputs), § Input validation | covered | None. The change adds one argument refusal and loosens no check. |
| testing | `docs/testing.md` | yes — the tests go in an existing Unit file | `docs/testing.md` § Where tests live, and the `commands/workflow/decisions.test.ts` row | covered | The row names `--by=owner` with `--fix-task` alone; Task 1 rewrites it. |
| capabilities | `docs/capabilities.md` | yes — checked for an owner of this capability | `docs/capabilities.md` § Register | covered | No row for the lone `--fix-task` form; none added. |
| data-schema, design, observability, deployments, noise, setup | the matching `docs/*.md` | no — no schema, UI, log, release, signal or setup change | none | none | None. |

## Data Schema Integration

None. The `decision-answer` row shape (`fixTask`, `by`) is unchanged.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Record a fix task on a recorded `Fix now` without a `--by` | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n -- '--fix-task'` (source, tests, docs, workflows, mirrors); read `apply` (`run`, lone `fixTasks` branch) and its flag specs | `apply` in `decisions.ts` — the lone `--fix-task` branch already copies the recorded row and keeps its `by`; missing only the `--by` handling | EXTEND | Make `--by` optional in the flag spec, accept its absence only for the lone form, refuse `--by=owner` on the lone form, keep `--answer` needing `--by=owner`. |
| Generated CLI table row for `decisions apply` | `.bkit/core/.bkit/cli.md` | read `tools/cli-doc.ts` (`flagCell` bolds a required flag; `pnpm cli:sync` writes the region) | `cli.md` generated region — rendered from the flag specs | EXTEND | Regenerate with `pnpm cli:sync`; no hand edit. |
| Build workflow's Fix now step text | `.bkit/core/workflows/bkit-build.md` | `git grep -n 'by=owner' -- .bkit/core/workflows .bkit/core/prompts`; read lines 285-310 | `bkit-build.md` § Decision Pause, Fix now (line 298) — one command carrying `--by=owner --answer --fix-task` for both cases | EXTEND | Split the one command into the answering form and the lone form. |
| Test coverage row for `decisions apply` | `docs/testing.md` | read the `commands/workflow/decisions.test.ts` row (line 977) | `docs/testing.md` row — lists `--by=owner` with `--fix-task` alone | EXTEND | Reword the row to the lone form with no `--by`. |

## Architecture & Component Changes

**Ledger rows:** None

### Backend (engine)

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** the file exists; `apply` holds the `by` flag spec (`required: true`) and the lone `fixTasks.length > 0` branch.
- `by` flag: no longer `required`; help says `headless | owner | rerun; leave it off only for a lone --fix-task`.
- `fix-task` flag help: `--by=owner` with `--answer`: Q{n}={task number} for a question answered Fix now in the same call; alone, with no `--by`, for a Fix now already recorded, keeping who answered it.
- `apply` summary: names the lone form as taking no `--by`.
- `run`: a missing `--by` is allowed only when `--fix-task` is given with no `--answer`, `--confirm`, `--reject`, `--q` or `--reason-file`; any other call without `--by` is a usage error. `--by=owner --fix-task=…` with no `--answer` is a usage error that names the lone form. `--answer` without `--by=owner` is a usage error that says `--answer needs --by=owner`. The `decisions check` problem (exit 6) still applies to the lone form.

#### [MODIFY] `.bkit/core/.bkit/cli.md`

- **Existence Check:** the file exists (generated region, `pnpm cli:sync`).
- The `decisions apply` row shows `--by` as not required.

### Workflows

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists; § Decision Pause, Fix now holds one command at line 298.
- Two commands: the answering form with `--by=owner --answer --fix-task` for an answer given in this call, and the lone form with only `--file` and `--fix-task` for an item `decisions answers` already lists as `Fix now`.

### Docs

#### [MODIFY] `docs/testing.md`

- **Existence Check:** the file exists; the `commands/workflow/decisions.test.ts` row is at line 977.
- The row lists the lone `--fix-task` form with no `--by`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/testing.md` | `commands/workflow/decisions.test.ts` row: the lone `--fix-task` form takes no `--by` |
| `.bkit/core/.bkit/cli.md` | regenerated by `pnpm cli:sync` |
| `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/architecture.md`, `docs/technology.md`, `docs/data-schema.md`, `docs/design.md`, `docs/observability.md` | no change |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Lone fix-task without --by

<!-- bkit:task 1 start -->

- [x] **TASK 1:** `decisions apply` takes a lone `--fix-task` without `--by`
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

- [x] **TASK 2:** The build's Fix now step uses the lone form without `--by`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in § Decision Pause, Fix now, two commands replace the one command, one with `--by=owner --answer=… --fix-task=…` for an answer given in this call, one with only `--file` and `--fix-task` when `decisions answers` already lists `Fix now`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `git grep -n -- '--fix-task' .bkit/core/workflows` shows no lone `--fix-task` with `--by`; the installed copies and the `bkit-build` render snapshot are re-rendered with `pnpm tsx .bkit/core/engine/cli.ts upgrade`; `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` shows the same two commands
  - **TEST FIRST:** n/a — workflow text; Task 1's tests cover the command, and the render snapshot is a regenerated baseline

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 3 start -->

- [x] **TASK 3:** A worker at a Decision Pause whose Q2 `decisions apply --by=headless` already recorded `Fix now` reads step 5's bare `Otherwise:` as not covering it, runs the answering form `--by=owner --answer=Q2=B --fix-task=Q2=31`, and stamps the owner on a headless answer (in a managed run the guard hard-denies `--by=owner` and the run stalls for the owner)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:296` · **Round:** 1
  - **DONE WHEN:** Step 5's Fix now bullet names the check that picks the form: **If** `decisions answers` already lists the item answered `Fix now` → the lone form with only `--file` and `--fix-task`; **Else** (the owner's step-4 answer, not yet recorded) → the answering form with `--by=owner --answer --fix-task`. This matches Task 2's UPDATE ("when `decisions answers` already lists `Fix now`") and `.bkit/core/.bkit/workflows.md:1023` ("passed alone when the answer is already recorded"). The installed copies and `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` are re-rendered.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Decision Pause step 5 takes the lone --fix-task form when decisions answers already lists the item answered Fix now` fails on the text before the lone `decisions apply --file=… --fix-task=Q{n}={N}` block being only `Otherwise:`, with no `decisions answers` condition (the only `decisions answers` mention in step 5 is the separate `fixTask` reuse bullet)

<!-- bkit:task 3 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** A worker at a `Fix now` that `decisions apply --by=headless` already recorded reads `bkit-build.md:300`'s "no `--by`" as dropping `--by` from the answering form above it, runs `decisions apply --file=… --answer=Q2=B --fix-task=Q2=31`, is told only `--answer needs --by=owner`, puts `--by=owner` back as told, and the engine writes an owner `Fix now` row over the headless answer (ship then reads the item as the owner's answer; in a managed run the guard hard-denies the call and the run stalls for the owner)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1117` · **Round:** 2
  - **DONE WHEN:** A call with no `--by` that passes `--answer` still exits 2 with `--answer needs --by=owner` and writes no row. When every `--answer`ed question already holds a recorded `Fix now` (the fold's `by` is set and its decision starts `Fix now`), the same error also names the lone form: pass `--fix-task=Q{n}={N}` alone, with no `--by` and no `--answer`, so the recorded answer keeps who gave it.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--answer with no --by on a question already recorded Fix now names the lone --fix-task form` fails on the error after a `--by=headless --point=build.verify` apply being only `--answer needs --by=owner`, with no `--fix-task` and no `no --by` in it, so nothing steers the worker away from adding `--by=owner`

<!-- bkit:task 4 end -->
<!-- bkit:group 3 end -->
