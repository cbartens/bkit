# Brief: group 1 — Ledger boundaries and accepted lock behavior (tests)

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
  - TASK 4: Make the pending refusal test discriminate at the validation boundary. — done
  - TASK 5: Document the accepted lock race and synchronize the delivered artifacts. — done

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

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Missing pattern-looking explicit paths preserve HEAD and the index | Unit with real disposable Git repository | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 1 |
| A real filename containing Git pathspec characters commits alone | Unit with real disposable Git repository | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 1 |
| The checker refuses an all-months value without the explicit CI allowance | Unit with Git boundary assertions | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 2 |
| Gate refuses an all-months value before CI lookup or Git access | Unit with mocked external boundaries | `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts` | 2 |
| Revalidate refuses an all-months value before CI lookup or Git access | Unit with mocked external boundaries | `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts` | 2 |
| Invalid supplied identifiers short-circuit filesystem and Git lookup, with a valid engine-call control | Unit with mocked invalid-input boundary and disposable valid fixture | `.bkit/core/engine/commands/lib-boundaries.test.ts` | 3 |
| Invalid supplied identifiers short-circuit the explicit status-file branch | Unit with mocked filesystem and Git boundaries | `.bkit/core/engine/commands/lib-boundaries.test.ts` | 3 |
