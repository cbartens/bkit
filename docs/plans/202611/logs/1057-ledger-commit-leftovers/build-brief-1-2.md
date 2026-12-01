# Brief: group 1 — Ledger boundaries and accepted lock behavior

Plan: Ledger commit leftovers Implementation Plan

## Why and what

### Context & Goals

Make a ledger commit's explicit path literal, restrict the all-months bookkeeping allowance to its CI caller, and validate run identifiers before journal lookup. Strengthen the refusal test and document the accepted tracked-lock race. The build covers rows 1–5 of [Ledger commit leftovers](https://github.com/cbartens/bkit/issues/1057).

The current owner instruction limits tests to disposable fixtures and mocked boundaries. Use benign malformed identifiers, such as an uppercase slug or a five-digit month. Record existing evidence and safe observations for rows 6–8 in the build report. The manager owns integration and this build ends held with `publish=false`.

## Where it fits

- Group 1: Ledger boundaries and accepted lock behavior — this group
  - TASK 1: Make an explicit commit path literal in every Git selection. — open
  - TASK 2: Limit the all-months exemption to the bookkeeping CI caller. — open
  - TASK 3: Validate supplied run identifiers before journal lookup. — open
  - TASK 4: Make the pending refusal test discriminate at the validation boundary. — open
  - TASK 5: Document the accepted lock race and synchronize the delivered artifacts. — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Make an explicit commit path literal in every Git selection.
  - **READ:** `docs/architecture.md`: follow the command and generated-output boundaries.
  - **READ:** `docs/technology.md`: use Git argv and the existing TypeScript build.
  - **READ:** `docs/testing.md`: use the existing temporary Git repository helpers and assert content and index state.
  - **READ:** `.bkit/core/engine/commands/workflow/ledgers.test.ts`: reuse the named-path fixture patterns and retain existing positive controls.
  - **READ:** `.bkit/core/.bkit/jsonl.md`: append the closing deferral through the writer contract.
  - **UPDATE:** `commitOnePath` in `.bkit/core/engine/commands/workflow/ledgers.ts`: pass the explicit file path literally to add, cached-diff selection and commit, and refuse directories including removed tracked directories.
  - **CREATE:** `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts`: add the two planned tests using disposable repositories with unrelated tracked, staged and untracked changes, intercepting a nonliteral Git selector before any real operation.
  - **UPDATE:** `docs/deferrals.jsonl`: append the same-key `CLOSED` row ending `ledgers-ts-1180`.
  - **DONE WHEN:** The add and commit select exactly the named file, including a real filename containing `*`, `?`, `[` or a pathspec-magic spelling. Missing literal names `*`, `:(top)` and `docs/*.md` leave HEAD and the index byte-equivalent to their prior state. An explicit path names a single file and refuses directories, including a removed tracked directory whose literal pathspec would otherwise select descendants. The tests intercept any nonliteral Git selector before real operations. Existing named-path and empty-commit cases pass. The two matrix tests pass and the deferral is closed with evidence.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `missing pathspec spellings leave HEAD and the index unchanged` fails on a missing literal name selecting unrelated changed files.
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `commits only a literal filename containing pathspec characters` fails on the named file being committed with unrelated files.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Limit the all-months exemption to the bookkeeping CI caller.
  - **READ:** `docs/security.md`: apply the caller authorization and input-validation boundaries.
  - **READ:** `docs/deployments.md`: preserve the bookkeeping CI contract and compiled-output policy.
  - **READ:** `.bkit/core/engine/commands/ci/ci.test.ts`: retain the existing bookkeeping-push positive controls across month buckets.
  - **READ:** `.bkit/core/engine/commands/workflow/runs.test.ts`: reuse carry-forward fixture patterns and retain existing caller controls.
  - **UPDATE:** `checkOnlyBookkeeping` in `.bkit/core/engine/commands/workflow/ledgers.ts`: default to six-digit months and accept the all-months value through an explicit caller opt-in.
  - **UPDATE:** `checkMonthFid` in `.bkit/core/engine/commands/workflow/ledgers.ts`: name the sole opting-in caller accurately in the comment.
  - **UPDATE:** `bookkeepingPush` in `.bkit/core/engine/commands/ci/ci.ts`: supply the sole production opt-in.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.ts`: validate the supplied month and FID before gate or revalidate performs Git, CI or carry-forward work.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts`: test the default checker refusal and allowed-call control using fixture Git state.
  - **CREATE:** `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts`: test both command refusals with boundary spies or offline fixtures.
  - **UPDATE:** `docs/deferrals.jsonl`: append the same-key `CLOSED` row ending `ledgers-ts-2393`.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Only `bookkeepingPush` opts into `month` equal to `*`. `runs gate --validated`, `runs revalidate` and `ledgers only-bookkeeping` refuse that value with exit 2 naming `--month`, before command-specific Git or CI work. Six-digit-month carry-forward cases and the existing bookkeeping-push multi-month controls pass. All production callers are checked and the three matrix tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `all-months bookkeeping requires an explicit caller allowance` fails on the default checker accepting the all-months value.
    - `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts` `gate refuses an all-months value before Git or CI lookup` fails on a Git or CI lookup occurring before the usage error.
    - `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts` `revalidate refuses an all-months value before Git or CI lookup` fails on a Git or CI lookup occurring before the usage error.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Validate supplied run identifiers before journal lookup.
  - **READ:** `docs/security.md`: validate identities before constructing paths.
  - **READ:** `docs/observability.md`: preserve correlation and normal engine-call rows.
  - **READ:** `docs/data-schema.md`: preserve the existing status and private-outbox record shapes.
  - **READ:** `.bkit/core/engine/commands/lib.test.ts`: reuse resolver and dispatcher patterns and retain existing valid-run controls.
  - **UPDATE:** `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts`: return `undefined` immediately when a supplied FID fails the lowercase-slug shape or a supplied month fails the six-digit shape, before file lookup or the cwd scan.
  - **CREATE:** `.bkit/core/engine/commands/lib-boundaries.test.ts`: assert the no-IO boundary with benign invalid identifiers and a valid journaling control.
  - **UPDATE:** `docs/deferrals.jsonl`: append the same-key `CLOSED` row ending `lib-ts-575`.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Malformed supplied identifiers cause no filesystem or Git access in `resolveActiveRun`, including with an explicit status-file argument and with a single discoverable run. Tests mock those boundaries before invoking invalid cases. A valid lowercase slug and six-digit month still select the correct run and receive an `engine-call` row through normal dispatch. Existing resolver cases, including earlier-month fallback, pass. The two matrix tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib-boundaries.test.ts` `invalid run identifiers avoid IO while valid identifiers retain engine-call journaling` fails on filesystem or Git lookup for a benign malformed supplied identifier.
    - `.bkit/core/engine/commands/lib-boundaries.test.ts` `invalid run identifiers short-circuit explicit status-file lookup` fails on a status-file read before the supplied identifiers are checked.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Make the pending refusal test discriminate at the validation boundary.
  - **READ:** `monthAndFid` in `.bkit/core/engine/commands/workflow/ledgers.ts`: identify the existing validation boundary.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: identify pending's decision-file lookup and deferral effects.
  - **READ:** `docs/testing.md`: assert the behavior directly and retain a positive control.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: replace the ineffective refusal fixture with a benign invalid slug and instrument the decision IO boundary in a disposable fixture.
  - **UPDATE:** `docs/deferrals.jsonl`: append the same-key `CLOSED` row ending `decisions-test-ts-1698`.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** The refusal test asserts exit 2 naming `--fid`, no decision lookup, no items and no ledger or decision mutation. A valid slug control proves the planted decision file is actionable and lists the expected item. An isolated mocked guard-omission check, or an equivalent disposable source-copy mutation, makes the refusal assertion fail at attempted decision IO before any write can occur. The build log records the failing assertion, restoration and final passing file run. The matrix test passes.
  - **TEST FIRST:** n/a — this task strengthens a test and changes no production behavior. Establish discrimination with the isolated guard-omission check.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Document the accepted lock race and synchronize the delivered artifacts.
  - **READ:** `docs/decisions.jsonl`: follow `1057-ledger-commit-accepts-the-lock-recreate-race`.
  - **READ:** `.bkit/core/.bkit/jsonl.md`: append the remaining closing row.
  - **READ:** `docs/technology.md`: regenerate distribution output and installed catalogs from sources.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: add one sentence in the ledger-commit lock paragraph naming the tracked-lock recreation race and the next commit's deletion after release, and describe literal single-path selection and the CI-only all-months allowance in the existing bookkeeping contract.
  - **UPDATE:** `docs/deferrals.jsonl`: append the same-key `CLOSED` row ending `ledgers-ts-1309` after the lock sentence is delivered.
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** The source catalog states that a tracked `*.bkit-lock` recreated between the deleted-file listing and commit is committed with its live body and that the next ledger commit after release commits the deletion. The source describes the changed path and caller contracts. The existing upgrade command renders the installed catalog once, `pnpm build` regenerates tracked `dist/`, and `pnpm bkit:text:ceiling check` passes the current ceiling. A fresh scratch consumer runs the built CLI's benign literal-file positive control and its footprint is inspected. The five deferrals fold to `CLOSED`.
  - **TEST FIRST:** n/a — this task changes documentation, ledger status and generated artifacts.

<!-- bkit:task 5 end -->

Reuse Inventory rows left out: 8; Architecture entries left out: 0 — read them in docs/plans/202611/1057-ledger-commit-leftovers-plan.md § Reuse Inventory and § Architecture & Component Changes.
