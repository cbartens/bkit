Verdict: PASS
Failures: 0
Lazy: 1

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Source of every item: `docs/plans/202612/1318-protect-github-token-plan.md` (§ Success Criteria, § Edge Cases, § Derived Test Matrix, `DONE WHEN` of TASK 1). The plan has no `Acceptance Scenario` section.

- **Delivered** — The Antigravity clause gives the token-safety steps inline, in the planned order. `.bkit/core/engine/checks/after/github.ts:104` names the Marketplace plugin account sign-in where offered; else `agy mcp add` with both `--header` values, `github` and the URL, the `Authorization` header in double quotes holding `${BKIT_GH_TOKEN:?}`; then `chmod 600 ~/.gemini/config/mcp_config.json`; then "that file holds the token in plain text". The command matches `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker.
- **Delivered** — The advice for the other hosts is unchanged. The action text of `dev` and of this branch, compared as evaluated strings from `dist/checks/after/github.js`, is identical up to and including "or, for Antigravity, ".
- **Delivered** — The other three advisories are unchanged. The diff against `dev` changes one line in `.bkit/core/engine/checks/after/github.ts` and one in `dist/checks/after/github.js`, both the `tracker-setup-github` action.
- **Delivered** — `BKIT_GH_TOKEN` unset stops the shell instead of writing an empty token. The command was taken from the advice that the built `dist/checks/after/github.js` returned for a scratch project, and run with a stub in place of `agy`. With the variable unset or empty, `bash` and `zsh` both stopped with exit 1 before the stub ran; with a dummy value, the header read `Authorization: Bearer dummy`.
- **Delivered** — The built copy carries the same text: `dist/checks/after/github.js:94`, equal checksum of the action text in both files.
- **Delivered** — The planned test exists at `.bkit/core/engine/checks/after/github.test.ts:862` and passes, as does `tracker-setup-github action names every host's MCP config` (`:843`). Run for this sweep: `pnpm exec vitest run .bkit/core/engine/checks/after/github.test.ts -t "buildTrackerSetupAdvisory"`, 15 passed, 64 skipped by the name filter. Red before the change and green after it: `build-tests-green-final.md`.
- **Gate** — Not re-run here. `run-tests-2.md` records PASS with exit code 0 for `pnpm bkit:gate:static-unit-integration` at `bdf789f7d`; the commits after it change only this run's log folder. The kept log is truncated, so its unit-test part was not read; the PASS comes from the `test-run` row in `status.jsonl`.

## Blocking Deferrals

None

## Test Coverage Review

None

`bkit branches scan-diff --disabled-tests --base=dev` returned `found: false`, `disabled: []`, exit 0. Two checks support the empty result: the same scan against the older bases `dev~40` and `dev~150` was run as a known hit and listed disabled tests or removed assertions, and a text search of the branch's test diff found no removed line and no added skip marker among 28 added lines.

## Exempt Deferrals

- **`1318-protect-github-token-challenge-low-bkit-core-engine-checks-after-github-ts-104-049e5e6c`** — `low-severity`, `LOW`, `OPEN`. The advice does not say that the stored token serves every Antigravity workspace, untrusted repositories included (`.bkit/core/engine/checks/after/github.ts:104`). Declared by `build-challenge` in `build-challenge-2.md` TASK 2. Triage: `Exempt`. The wording goes beyond the text the owner approved for this protected file.
- **`1318-protect-github-token-challenge-out-of-goal-bkit-core-engine-checks-tips-catalogue-ts-398-ef813f6b`** — `out-of-goal`, `MEDIUM`, `OPEN`. The `gh-mcp` setup tip still offers a bare `agy mcp add` with no guard, no `chmod 600` and no plain-text note (`.bkit/core/engine/checks/tips/catalogue.ts:398` and `:400`, confirmed in the current source). Declared before the work started in the plan's § Alternative Approaches & Recommendations ("Separate proposal, not in this plan") and again by `build-challenge` in `build-challenge-2.md` TASK 1. Triage: `Exempt`. The file is outside the one protected edit the owner approved.
- **`argv` exposure and token rotation notes** — No ledger row. The plan's § Alternative Approaches & Recommendations leaves them out of the advice on purpose. Both stay documented in `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker.
- **Host-conditional action** — No ledger row. The plan's § Open Questions & Assumptions reads "Advisory text unchanged" as "the wording about the other hosts stays byte-for-byte", because every host's user reads one string. A user of another host therefore still sees the longer Antigravity clause. The owner's corrected approval quoted in the plan matches that reading: "the advice for the other hosts stays the same".

The plan's § Out of Scope says `None`.

## Lazy Deferrals

- **`1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be`** — The finding this issue was filed to fix. Its "Done when" is met by the first `Delivered` item above, and its latest row in `docs/deferrals.jsonl` is `CLOSED`.
  - **Tests:** `bkit ledgers triage` reported that all four hold (`bounded-remediation`, `in-scope-surface`, `no-external-blocker`, `own-declaration`) and appended the `unjustified` / `TRIAGED` row.
  - **Remediation:** None left. Commit `fe9d1a9fa` carries the fix.
  - **Ledger:** The closing row was appended under operation `1318-deferred-sweep-1-close-1041`. It keeps `reason` `unjustified`, because `.bkit/jsonl.md` § Updating a Row carries that verdict forward and `.bkit/core/engine/audits/repo/ledger-integrity.test.ts` fails when a later row drops it. That test passes on the ledger with both rows (31 passed).
  - **Doubtful verdict:** `.bkit/jsonl.md` § Deferral Reason says the tests never apply to an `out-of-goal` row from `build-challenge`, and `build-challenge` wrote this row in the build of 1041-host-neutral-install (commit `2e3f0734a`). The command exempts such a row only when its key starts with the feature or issue being triaged (`.bkit/core/engine/commands/workflow/ledgers.ts`, the `-challenge-out-of-goal-` check), so a finding carried over from another feature is tested. The wrong mark counts one deferral too many in the unjustified rate.

## Handover Notes

None
