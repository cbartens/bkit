Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3

## Integration Gaps

0

## Previously Attempted

`build-plan-verify-holistic-1-1.md`: `PASS` for group 1, the only group at that time. Groups 2 and 3 were added after the challenge and passed in `build-plan-verify-2-1.md` and `build-plan-verify-3-1.md`.

## Notes

All four tasks are satisfied, and the three groups work together.

Checks this verifier ran on Linux:

- **Refusal (tasks 1 and 4):** `pnpm bkit:gate:format` exits 1 with `ERR_PNPM_UNSUPPORTED_ENGINE` and `Expected version: >=24.22.0`, before the gate starts, on Node 24.16.0 and on Node 22.24.0. pnpm starts this repo's `bkit` script on 24.22.0 and 24.24.0.
- **Tests:** six files pass on Node 24.22.2 and again on 24.24.0, 532 of 532 each time: `package-json`, `cloud-env`, `templates-content`, `runtime`, `dogfood-templates` and `release-workflow`. On 24.24.0, the version CI now installs, `ledger-integrity`, `env`, `repo` and `guardrails-tiers` also pass, 172 of 172. The full suite was not run on 24.24.0 here.
- **Floor test (task 4):** the comparison it uses accepts 24.22.0 and 24.24.0 and rejects 24.21.0, `24` and `lts/*`. This was checked with a script outside the repo; the test itself ran only with the real `.nvmrc`.
- **Cursor `install` (task 3):** both `environment.json` files are identical and start with the approved `export PATH` prefix. The Dockerfile unpacks Node 24.22.2 into `/usr/local`, so the prefix selects a Node that the floor accepts. No real Cursor build was run.
- **Version settings together:** `engines.node` is `>=24.22.0`, `.nvmrc` is 24.24.0, the cloud pins are 24.22.2 and `engineStrict` is on. CI and cloud workflows read `.nvmrc`.
- **Docs (task 2):** a text search found no current doc that states 24 as bkit's floor or 24.22.0 as the `.nvmrc` version. Remaining "Node 24" mentions name the major that an image installs, or are history. `bkit check` reports 0 writes.
- **Ledgers:** the latest rows of the crash failure and of both deferrals named in task 4 are `CLOSED`.

Taken from records, not re-run:

- **Frozen install:** `build-plan-tasks-1-log.md` reports that `pnpm install --frozen-lockfile` passes on Node 24.22.0. This agent must not install. All 131 `engines.node` ranges in `pnpm-lock.yaml` admit 24.22.0, 24.22.2 and 24.24.0.
- **Crash reproduction on macOS:** the crash row records 6 of 6 passes on 24.22.0 and on 24.24.0. That is the evidence for the fix, because the affected 24.16.0 also passes on Linux.

Test-first audits: `Enforced: true`, 0 gaps and 0 unproven in all three groups. Taken over: task 1's floor test, by task 4. Its exact match on 24.22.0 became "at or above the minimum", as `Q14 A` requires. The rewritten check was never seen failing.

Decision records:

- `build-decision-1-1.md` (owner, `Q8 A`) approves the first six protected-file edits.
- `build-decision-1-2.md` (owner, `Q13 A` and `Q14 A`) approves the two `environment.json` edits and the new `.nvmrc` value.
- The plan records the manager's approval of the one changed test in `runtime.test.ts`. Its existing assertions are kept.
- The diff matches these approvals. This build changed nothing in `.husky`, `.github` or `bkit-text-ceiling.json`.

Not gaps:

- The four added lines in `.husky/pre-push` came before this build and are covered by https://github.com/cbartens/bkit/issues/1293#issuecomment-8187179527. The manager still has to remove them before landing.
- `release.yml` still asks for Node `24`, as the plan intends. If a runner resolved that to a release below 24.22.0, pnpm would refuse its install.
- Three LOW challenge findings stay `OPEN` in `docs/deferrals.jsonl`: `bkit tests run` reporting the refusal as a failed gate, `pnpm exec vitest` not being refused, and the guard not reading behind `setpriv`. No task covers them.

## Identified Gaps Log

None
