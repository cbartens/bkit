Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A worker at a `Fix now` that `decisions apply --by=headless` already recorded reads `bkit-build.md:300`'s "no `--by`" as dropping `--by` from the answering form above it, runs `decisions apply --file=… --answer=Q2=B --fix-task=Q2=31`, is told only `--answer needs --by=owner`, puts `--by=owner` back as told, and the engine writes an owner `Fix now` row over the headless answer (ship then reads the item as the owner's answer; in a managed run the guard hard-denies the call and the run stalls for the owner)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1117` · **Goal:** in
  - **DONE WHEN:** A call with no `--by` that passes `--answer` still exits 2 with `--answer needs --by=owner` and writes no row. When every `--answer`ed question already holds a recorded `Fix now` (the fold's `by` is set and its decision starts `Fix now`), the same error also names the lone form: pass `--fix-task=Q{n}={N}` alone, with no `--by` and no `--answer`, so the recorded answer keeps who gave it.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--answer with no --by on a question already recorded Fix now names the lone --fix-task form` fails on the error after a `--by=headless --point=build.verify` apply being only `--answer needs --by=owner`, with no `--fix-task` and no `no --by` in it, so nothing steers the worker away from adding `--by=owner`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A worker that passes `--by=owner --fix-task=Q2=31` together with `--q`, `--confirm`, `--reject` or `--reason-file` is told `--fix-task` goes "alone for a Fix now already recorded", drops the extra flag but keeps `--by=owner` because the message never says the lone form takes no `--by`, and is refused a second time by the new lone-form check before it learns to drop `--by`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1207` · **Goal:** in
  - **DONE WHEN:** The usage error for `--fix-task` mixed with `--q`, `--confirm`, `--reject` or `--reason-file` says the lone form takes no `--by` (for example "or alone, with no --by, for a Fix now already recorded"), matching the `fix-task` flag help and the `--fix-task alone takes no --by` refusal; the call still exits 2 and writes no row.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--fix-task with --q under --by=owner names the lone form with no --by` fails on the error `--fix-task goes with an --answer of Fix now, or alone for a Fix now already recorded` holding no `no --by`

<!-- bkit:task 2 end -->
