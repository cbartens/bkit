# Ledger commit leftovers Implementation Plan

## Context & Goals

Make a ledger commit's explicit path literal, restrict the all-months bookkeeping allowance to its CI caller, and validate run identifiers before journal lookup. Strengthen the refusal test and document the accepted tracked-lock race. The build covers rows 1–5 of [Ledger commit leftovers](https://github.com/cbartens/bkit/issues/1057).

The current owner instruction limits tests to disposable fixtures and mocked boundaries. Use benign malformed identifiers, such as an uppercase slug or a five-digit month. Record existing evidence and safe observations for rows 6–8 in the build report. The manager owns integration and this build ends held with `publish=false`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § Package boundaries, § Knowledge / Decisions JSONL Ledgers, § File placement | Covered | Extend the command owners and colocated tests. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | Covered | Use TypeScript, Vitest, Git argv and regenerated `dist/`. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Authorization, § Input validation | Covered | Validate before run lookup and make the special caller allowance explicit. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Tiers this project has, § Test data, § Running locally, § Test first, § Spawning bkit from tests, § Filesystem consumer-repo boundary pattern | Covered | Extend existing fixtures, use mocks to assert absence of IO, and retain real Git controls. |
| Observability | `docs/observability.md` | Yes | `docs/observability.md` § Signals, § Correlation, § Bookkeeping effects and receipts | Covered | Keep valid engine-call journaling and the existing diagnostic contract. |
| Deployments | `docs/deployments.md` | Yes | `docs/deployments.md` § Ship gate + bookkeeping, § dist/ commit policy | Covered | Preserve CI bookkeeping recognition and rebuild compiled output. |
| Data schema | `docs/data-schema.md` | No database change | `docs/data-schema.md` § Overview, § Checkout records, § Private outbox records | Covered | Record formats remain the existing JSONL contracts. |
| Design | `docs/design.md` | No UI change | `.agents/docs.md` § Project Documents | Not applicable | This change has no user interface. |
| Noise | `docs/noise.md` | No signal-level change | `.agents/docs.md` § Project Documents | Not applicable | Existing errors and reporting retain their contracts. |
| Setup | `docs/setup.md` | No setup change | `.agents/docs.md` § Project Documents | Not applicable | Use the installed toolchain and current feature worktree. |

## Documentation Warnings

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Literal single-path commits | `.bkit/core/engine/commands/workflow/ledgers.ts` | `rg -l --hidden 'commitOnePath' .bkit/core/engine/commands --glob '*.ts'`, bounded reads of `commitOnePath`, `git --literal-pathspecs --version` | `commitOnePath`, Git's literal pathspec facility, existing `ledgers.test.ts` temporary repositories | EXTEND | Apply the Git built-in consistently to every pathspec-sensitive operation on the explicit path. |
| Caller-scoped all-months allowance | `.bkit/core/engine/commands/workflow/ledgers.ts` | `rg -l --hidden 'checkOnlyBookkeeping' .bkit/core/engine/commands --glob '*.ts'`, bounded reads of all returned production call sites | `checkMonthFid`, `checkOnlyBookkeeping`, `onlyBookkeeping`, `bookkeepingPush` | EXTEND | Add an explicit opt-in and preserve validation at the existing command entry points. |
| Early journal identifier validation | `.bkit/core/engine/commands/lib.ts` | `rg -n 'resolveActiveRun' .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/lib.test.ts`, bounded reads of resolver and existing tests | `resolveActiveRun`, existing slug and month shape checks, `lib.test.ts` | EXTEND | Reject malformed supplied identifiers before the file branch, status lookup and scan. |
| Isolated ledger boundary tests | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | Located and read the existing `ledgers.test.ts` named-path, refusal and bookkeeping fixtures | `ledgers.test.ts` supplies patterns and controls | NEW | Reason (b). The workflow's one-file baseline runner executes every test in its target, so extending `ledgers.test.ts` would execute pre-existing cases outside this build's authorized safe baseline. |
| Isolated run-month boundary tests | `.bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts` | Located and read `runs.test.ts` carry-forward coverage and `runs.ts` gate / revalidate entry points | `runs.test.ts` supplies caller fixtures and controls | NEW | Reason (b). A separate file lets the workflow's one-file baseline runner execute precisely the two authorized command-refusal tests. |
| Isolated journal boundary tests | `.bkit/core/engine/commands/lib-boundaries.test.ts` | Located and read `lib.test.ts` resolver and invocation journal fixtures | `lib.test.ts` supplies resolver and dispatcher patterns | NEW | Reason (b). A separate file lets the workflow's one-file baseline runner execute precisely the two authorized no-IO tests and their valid controls. |
| Refusal-test discrimination | `.bkit/core/engine/commands/workflow/decisions.test.ts` | `rg -n 'pending\|monthAndFid' .bkit/core/engine/commands/workflow/decisions.ts`, bounded reads of current refusal and valid fixture tests | Existing `pending` test and `assumed` / `checkout` fixtures | EXTEND | Use a benign invalid slug, a verified fixture, a valid control and an isolated guard-omission check. |
| Lock-race contract | `.bkit/core/.bkit/workflows.md` | `rg -n 'bkit ledgers commit\|bkit-lock' .bkit/core/.bkit/workflows.md`, read the existing bookkeeping bullets and owner decision | Existing tracked-lock bookkeeping paragraph | EXTEND | Add the accepted race and its next-commit deletion behavior in the topic's current home. |

Serena symbol queries for this ignored worktree returned `ValueError` identifying the path as ignored. Bounded source reads supplied the symbol and caller evidence.

## Architecture & Component Changes

Modify the existing command owners, their colocated tests, and the workflow catalog source. Keep the dispatcher edit within run lookup. Rebuild `dist/` from the edited engine sources and render the catalog source through the existing upgrade command.

**Ledger rows:** `1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1180`, `1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2393`, `1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-lib-ts-575`, `1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-workflow-decisions-test-ts-1698`, `1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1309`.

The existing decision `1057-ledger-commit-accepts-the-lock-recreate-race` governs the lock paragraph. Each task appends its same-key `CLOSED` deferral row through `bkit ledgers append` after its evidence is established.

## Derived Test Matrix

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
| The pending refusal test detects guard omission and its valid fixture lists an actionable item | Unit with isolated fixture and mocked decision IO | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| subdirectory root checks HEAD ancestors relative to root | Unit | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 6 |
| non-directory and symlink-loop path ancestors fail with EXIT_STAGE | Unit | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 7 |
| subdirectory root refuses tracked or staged file ancestors at or above root | Unit | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 8 |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Ledger boundaries and accepted lock behavior

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Make an explicit commit path literal in every Git selection.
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

- [x] **TASK 2:** Limit the all-months exemption to the bookkeeping CI caller.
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

- [x] **TASK 3:** Validate supplied run identifiers before journal lookup.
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

- [x] **TASK 4:** Make the pending refusal test discriminate at the validation boundary.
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

- [x] **TASK 5:** Document the accepted lock race and synchronize the delivered artifacts.
  - **READ:** `docs/decisions.jsonl`: follow `1057-ledger-commit-accepts-the-lock-recreate-race`.
  - **READ:** `.bkit/core/.bkit/jsonl.md`: append the remaining closing row.
  - **READ:** `docs/technology.md`: regenerate distribution output and installed catalogs from sources.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: add one sentence in the ledger-commit lock paragraph naming the tracked-lock recreation race and the next commit's deletion after release, and describe literal single-path selection and the CI-only all-months allowance in the existing bookkeeping contract.
  - **UPDATE:** `docs/deferrals.jsonl`: append the same-key `CLOSED` row ending `ledgers-ts-1309` after the lock sentence is delivered.
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** The source catalog states that a tracked `*.bkit-lock` recreated between the deleted-file listing and commit is committed with its live body and that the next ledger commit after release commits the deletion. The source describes the changed path and caller contracts. The existing upgrade command renders the installed catalog once, `pnpm build` regenerates tracked `dist/`, and `pnpm bkit:text:ceiling check` passes the current ceiling. A fresh scratch consumer runs the built CLI's benign literal-file positive control and its footprint is inspected. The five deferrals fold to `CLOSED`.
  - **TEST FIRST:** n/a — this task changes documentation, ledger status and generated artifacts.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** `bkit ledgers commit --path` from a subdirectory resolves `HEAD:${parent}` against the repository root, letting a replaced tracked file ancestor be deleted alongside the named file and falsely refusing valid nested files when a same-named root blob exists
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1234` · **Round:** 1
  - **DONE WHEN:** `commitOnePath` inspects each `HEAD` ancestor relative to `root` with `--literal-pathspecs` (for example `gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])`, refusing when `status === 0 && stdout !== "" && !stdout.startsWith("040000 tree ")`), so invoking `bkit ledgers commit --path=...` from a subdirectory (or with a subdirectory `--root`) refuses committing a file under a staged-deleted tracked file ancestor without mutating `HEAD` or the index and commits a valid nested tracked file even when an unrelated top-level blob shares the parent name (`.bkit/core/.bkit/workflows.md` § Key Decisions — Bookkeeping selection, `docs/architecture.md` § Package boundaries). `dist/commands/workflow/ledgers.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `subdirectory root checks HEAD ancestors relative to root` fails on a subdirectory `root` committing both a staged-deleted tracked file ancestor and its new child file, and falsely refusing a valid nested file when an unrelated top-level file shares the parent name

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** `bkit ledgers commit --path` crashes with an unhandled `ENOTDIR` or `ELOOP` exception instead of `CommandError(EXIT_STAGE)` when a path traverses a regular file or symlink cycle
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1222` · **Round:** 1
  - **DONE WHEN:** `commitOnePath` catches non-`ENOENT` filesystem errors from `fs.lstatSync(abs, { throwIfNoEntry: false })` (`ENOTDIR`, `ELOOP`, `ENAMETOOLONG`, `EACCES`) and throws `CommandError(EXIT_STAGE, ...)` naming `--path` while leaving `HEAD` and the index unchanged, so `runCommand` exits 4 with a `[bkit-ledgers]` diagnostic rather than propagating an uncaught exception (`docs/observability.md` § Signals and § Log Format, `docs/security.md` § Input validation). `dist/commands/workflow/ledgers.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `non-directory and symlink-loop path ancestors fail with EXIT_STAGE` fails on `bkit ledgers commit --path=tracked.md/child.md` and `--path=loop-a/child.md` throwing uncaught `ENOTDIR` / `ELOOP` errors instead of exiting 4 with `HEAD` and the index unchanged

<!-- bkit:task 7 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 8 start -->

- [x] **TASK 8:** `bkit ledgers commit --path` from a subdirectory skips ancestors at or above `root`, silently deleting a replaced tracked file from `HEAD` or dropping a staged new file from the index alongside committing the named file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1250` · **Round:** 2
  - **DONE WHEN:** `commitOnePath` resolves the repository toplevel and `root`'s repo-relative prefix (for example via `gitRaw(root, ["rev-parse", "--show-toplevel"])` and `gitRaw(root, ["rev-parse", "--show-prefix"])`, failing with `EXIT_STAGE` if either fails) and runs the ancestor loop across every ancestor from the target file's parent all the way up to the repository toplevel using `--literal-pathspecs` `ls-files` and `ls-tree` at the toplevel, so invoking `bkit ledgers commit --path=file.md` from a subdirectory `sub` (or `sub/deeper`, or with `--root=<repo>/sub`) refuses with `EXIT_STAGE` and leaves `HEAD` and `.git/index` byte-unchanged whenever `sub` or an ancestor above `root` replaced a tracked file in `HEAD` (staged-deleted or unlinked on disk), a tracked symlink in `HEAD`, or a staged new file in the index, while preserving Task 6's positive controls for valid nested files and literal pathspec directory names (`.bkit/core/.bkit/workflows.md` § Key Decisions — Bookkeeping selection, `docs/architecture.md` § Package boundaries, `docs/security.md` § Input validation). `dist/commands/workflow/ledgers.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `subdirectory root refuses tracked or staged file ancestors at or above root` fails on `commitBookkeeping` with `root` set to `sub` or `sub/deeper` returning `committed` and deleting a replaced tracked file `sub` from `HEAD` (both staged-deleted and unstaged-deleted) or dropping a staged new file `sub` from the index alongside committing `sub/file.md` or `sub/deeper/leaf.md`

<!-- bkit:task 8 end -->
<!-- bkit:group 3 end -->

## Verification Strategy

Use the workflow's test-first runner for the seven planned behavior tests. The refusal-test strengthening has its own isolated mutation evidence. Run the affected files through the declared `bkit:test:file` runner and retain existing positive controls for normal paths, six-digit months, caller permissions and valid journaling.

Before every test run, check that the one-minute load from `sysctl -n vm.loadavg` is below 10. Keep one active test run in this chat. Tests and dogfood runs use disposable fixture checkouts. No made-up path, FID or month is passed to a ledger commit against a real working branch.

Record the current text-ceiling totals, named tests and counts, existing-test changes, appended ledger keys, safe observations for rows 6–8, assumptions and permission refusals in the held build report. The change removes Git's pattern interpretation of the explicit path and the all-months exemption from every caller except bookkeeping CI.
