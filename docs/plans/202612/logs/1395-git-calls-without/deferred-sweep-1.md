Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202612/1395-git-calls-without-plan.md`. It has no `Acceptance Scenario` section, so its `Success Criteria`, `Edge Cases` and `DONE WHEN` lines are the bar. The code was read at `4ae64c974`.

**Success criteria**

- `Delivered`: each of the six calls sets a limit well above 1 MiB. The issue counts `testsNaming` once, but it is in two files, so there are seven call sites, all at 64 MiB.
  - Engine calls use `OUTPUT_LIMIT` (`.bkit/core/engine/commands/lib.ts:1043`): `launch.ts:52`, `comply.ts:78` and `workflow/test-identity.ts:107`.
  - Gate calls use `64 * 1024 * 1024`: `scripts/gate/bkit-gate-changed.mjs:79`, `:190` and `:694`, and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:476`.
- `Delivered`: a failed Git call inside a Git repo leaves `.bkit/.env` unloaded, and the warning gives a cause (`launch.ts:56-59` and `:80-90`). Observed on the built `dist/commands/launch.js` with an unreadable index and with a repo that Git refuses: no key was loaded, and the warning ended in `Cause: git ls-files exit status 128`.
- `Delivered`: the gate ends with an error when a Git list could not be read in full. `trackedFiles` and `hasDeletedCeilingPath` throw (`bkit-gate-changed.mjs:192-195` and `:81-84`). `testsNaming` returns null (`:697-701`), which fails the `named` stage (`:740-741`) and exits 1 (`:836-838`).

**Edge cases**

- `Delivered`: `.bkit/.env` loads outside a Git repo (`launch.ts:57`) and when Git is not installed (`launch.ts:55`). One case is not covered: a Mac without Apple's developer tools, where `/usr/bin/git` exists but fails. It is recorded as a `LOW` row under `Exempt Deferrals`.
- `Delivered`: Git exiting 0 while Node reports an error counts as a failure in every call. `diffPaths` uses `execFileSync`, which throws on that error.
- `Delivered`: `git grep` exit 1 still names no tests (`bkit-gate-changed.mjs:697`, template `:479`). This comes from reading the code; no test was found that names this case.

**Tasks**

- `Delivered`, TASK 1: the four tests are at `launch.integration.test.ts:92`, `:119`, `:127` and `:136`. `launch.test.ts` does not differ from `dev`. The new behaviour is in `docs/security.md:157`, `.bkit/core/.bkit/providers.md:133` and `.bkit/providers.md:133`, whose hash equals its pin at `.bkit/version:211`.
- `Delivered`, TASK 2: the test is at `comply.integration.test.ts:180`. `comply.test.ts` does not differ from `dev`.
- `Delivered`, TASK 3: the two tests are at `workflow/test-identity.test.ts:230` and `:246`. `dist/commands/launch.js`, `comply.js` and `workflow/test-identity.js` hold the same changes as their sources.
- `Delivered`, TASK 4: the three tests are at `scripts/gate/bkit-gate-changed.test.mjs:790`, `:798` and `:806`. `docs/testing.md:735` says that a Git list that cannot be read in full fails the gate.
- `Delivered`, TASK 5: the test is at `scripts/gate/bkit-gate-changed.test.mjs:815`, and the change is at `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:476-482`.

**Test evidence, and its limits**

- No test was run for this sweep.
- `run-tests-2.md` passed with 0 failures at `5f579505d`, before the last merge of `dev`. Its per-test report lists all seven engine tests as passed.
- That run does not include `bkit-gate-changed.test.mjs`. The four gate tests passed in `build-holistic-gate-1-1.md:5494-5497`, and again in `build-tests-green-final.md`, which lists all 11 planned tests as passed.
- The files of the six calls, their tests and their built copies are the same at `5f579505d` and at `4ae64c974`. The merge did bring in other engine changes, and no test run covers the merged result yet.

## Blocking Deferrals

None

## Test Coverage Review

None

- `bkit branches scan-diff --disabled-tests --base=dev` returned `found: false` with an empty `disabled` list, and exited 0.
- The scanner was checked on a range known to hold hits (`--base=v6.3.0`), where it returned `found: true`.
- A separate text search of the branch's diff found 0 added skip markers and 0 removed assertion lines. The only line removed from a test file is an import that was extended.

## Exempt Deferrals

**Declared in the plan before the build started**

- `Exempt`: `review-findings.ts` and the guard hook's Git helper in `guardrails-context.js` (plan § Out of Scope). They already take the safe side on an error.
- `Exempt`: a shared Git helper, and any Git call other than the six (plan § Out of Scope). The run's scope is the smallest fix.
- `Exempt`: `worktrees.ts`, `workflows.ts` and every workflow or prompt file (plan § Out of Scope). Other builds hold them, and the branch does not change them.
- `Exempt`: `diffPaths` still logs a Git error and returns an empty list (`comply.ts:84-87`), so a changed-file list over 64 MiB is graded as if nothing changed. The plan states this under § Open Questions & Assumptions, and the owner accepted it in `build-decision-1-1.md`.
- `Exempt`, advisory: the plan's **Breaking Changes confirmed** box is still unticked. The owner's approval is recorded in `build-decision-1-1.md` and at `status.jsonl:28`.

**Rows in `docs/deferrals.jsonl`**

`bkit ledgers triage` matched 8 rows, put all 8 in `Exempt` and wrote none. The first four were written with `reason` `low-severity`, and the last four with `out-of-goal`.

- `1395-git-calls-without-challenge-low-bkit-core-engine-commands-launch-ts-55-9020ee19` (open): on a Mac without Apple's developer tools, the user's own `.bkit/.env` is ignored (`launch.ts:55`).
- `1395-git-calls-without-challenge-low-bkit-core-engine-commands-launch-ts-58-55932a24` (open): the warning gives only Git's exit status, not Git's own error (`launch.ts:51` and `:58`).
- `1395-git-calls-without-challenge-low-scripts-gate-bkit-gate-changed-mjs-697-d222eaba` (open): the `git grep` failure message can print `undefined`, or only a warning from Git. The stage still fails (`bkit-gate-changed.mjs:698`, template `:480`).
- `1395-git-calls-without-challenge-low-docs-security-md-157-fcc90f1f` (closed): both docs now say that the file still loads when Git is not installed.
- `1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-66-8daab8b1` (open): a cloned repo that ships `.bkit` as a Git submodule still gets its `.bkit/.env` loaded (`launch.ts:66`).
- `1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-66-b888f4b1` (open): the same fault as the row above, found by the second challenge.
- `1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-48-d18aa085` (open): on a Mac, a tracked `.bkit` spelled with a non-ASCII `k` still gets its file loaded (`launch.ts:48`).
- `1395-git-calls-without-challenge-out-of-goal-bkit-core-engine-commands-launch-ts-85-7c3d2499` (open): the warning's advice, `git rm --cached .bkit/.env`, makes the next launch load the cloned file (`launch.ts:84-85`).

The branch did not introduce any of the four `out-of-goal` faults: `dev` holds the same listing call, mode check and advice text.

## Lazy Deferrals

None

## Handover Notes

None

## Ledger Rows Settled

**`git-calls-without-output-limit-pass-cut-lists` in `docs/failures.jsonl`: `CLOSED`**

The row has no "done when" line. It says that six Git calls set no `maxBuffer` and can take output cut at 1 MiB as complete, and it points to the issue's table for the calls. Each call was checked:

- `isTrackedByGit`: limit at `launch.ts:52`. Any error except "Git not installed" inside a repo leaves the file unloaded (`:55-59`).
- `diffPaths`: limit at `comply.ts:78`, so a list over 1 MiB comes back in full. Past 64 MiB it still falls back to an empty list with a logged error. The owner accepted that, and the closing row says so.
- `trackedFiles`: limit at `scripts/gate/bkit-gate-changed.mjs:190`. It throws at `:192-195`.
- `hasDeletedCeilingPath`: limit at `scripts/gate/bkit-gate-changed.mjs:79`. It throws at `:81-84`.
- `testsNaming`: limits at `scripts/gate/bkit-gate-changed.mjs:694` and template `:476`. Both return null on `res.error` (`:697-701`, template `:479-482`), which fails the stage.
- `blobText`: limit at `workflow/test-identity.ts:107`. It returns null on `res.error` (`:110`).

A row with the same `key` and `status` `CLOSED` was appended through `bkit ledgers append`.

**`1169-cut-hardening-stops-challenge-low-bkit-core-engine-commands-launch-ts-37` in `docs/deferrals.jsonl`: stays `OPEN`**

One part of its "done when" is not met, so nothing was appended.

- **Not met:** "with the warning naming git's error". `launch.ts:51` discards Git's error output, and `:58` prints only the exit status. With `GIT_TEST_ASSUME_DIFFERENT_OWNER=1`, Git printed `fatal: detected dubious ownership in repository`, and the launcher printed only `Cause: git ls-files exit status 128`.
- **Met:** a repo that Git refuses, or an unreadable index, leaves the file ignored (`launch.ts:56-59`). Both were observed on the built launcher.
- **Met:** the user's own file still passes every key in a repo that does not track it, which was observed with two keys. It also loads outside a Git repo (`launch.integration.test.ts:119`).
- **Different from the wording, by the plan's choice:** the row accepts only exit 1 from `--error-unmatch` and "not a git repository" as untracked. The code no longer passes `--error-unmatch`, so an untracked file is an empty list with exit 0. Git not being installed also counts as untracked (`launch.ts:55`), and a `.git` entry on disk decides what is a repo (`:32-40`).

The part not met is the same work as the open row `1395-git-calls-without-challenge-low-bkit-core-engine-commands-launch-ts-58-55932a24`. Fixing that row would settle this one too.
