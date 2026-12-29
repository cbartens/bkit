Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1.

## Integration Gaps

0. The plan has one group. Task 1's V2 `permissions` read in `jsonAsks` reaches both existing callers (`localJsonAsks` for the repo-root `opencode.json`, `detectUserHostSettings` for the user-level file), and the compiled `dist/checks/after/host-permissions.js` carries the same change, which Task 2's dogfood check ran. Signatures, finding ids and `severity: "advisory"` are unchanged. No database, external API or shared-state boundary is added.

## Previously Attempted

`build-plan-verify-1-1.md` (Group 1, PASS) and `build-plan-verify-holistic-2-1.md` (holistic attempt 1, PASS, Tasks 1, 2). The holistic gate then failed. `build-plan-gaps-remediate-holistic-2-1-log.md` fixed it: `scripts/gate/bkit-gate-changed.test.mjs` no longer passes the outer `BKIT_TEST_REPORT_DIR` to its nested gate, and the `listen EINVAL` failure was traced to the long `TMPDIR` path, with no code change. The holistic gate exited 0 after that.

## Notes

Verified at HEAD `a18d605e67d9e50f473eb80bbcfb9990635ae7ef` against the full supplied feature diff `tmp/bkit-diff-1143-guard-refuse-instead.md`. The plan's caps are met: one group, two tasks, and four `TEST FIRST` tests across two files.

Task 1 is satisfied. The diff adds the V2 array read: it keeps object entries with a string `action` and `effect === "ask"`, writes `{action}.{resource}: ask` or `{action}: ask`, and skips malformed entries. The `permissions.ask` object read and the V1 `permission` read are unchanged. The doc comment names V1, V2 and 2.1.4. `rg -n "no separate global permission-mode preset" .bkit/core/engine/checks/after/host-permissions.ts` prints one line (308). In this assignment, `pnpm exec vitest run` on both `host-permissions` test files passed 2 files and 29 tests, including the four planned tests by name, and `pnpm typecheck` exited 0. Every `Derived Test Matrix` row maps to one of those four tests in Task 1's `DONE WHEN`. The tests use real temporary files and no mocks.

Test-first audit `build-tests-green-1-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. All four tests were recorded red, then passed. It has no taken-over, unproven, updated-test or already-landed entries. The test diff only adds cases.

Task 2 is satisfied. The § Guardrails live-check table in `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` has the row `Grok Build 2.0.25 (Cursor CLI)`, which names `~/.grok/config.toml` and says `~/.cursor/cli-config.json` is ignored. It also has the Cursor IDE 3.35.11 row, which says Run Mode lives in app state. The two copies differ only by the managed marker line. The SHA-256 of `.bkit/providers.md` (`6252ed907caa8627b746251438e291d0721d8cc94d862e10d38d05b7ec3b1145`) matches the pin at `.bkit/version:211`, so drift detection reports nothing for it. This is a different hash from the one attempt 1 recorded (`791fc125…`), because a later `dev` merge changed the file. The `dist/` change matches the source change line for line. `pnpm exec prettier --check` passed on both provider copies. In this assignment I did not run `pnpm build`, `node dist/cli.js check` or the scratch dogfood install. Those results come from the task log and from attempt 1's read-only check of the kept scratch repo: exactly one `host-user-*` advisory listing `shell.git push *: ask`, user-file bytes unchanged, and `0 write(s) would occur`.

Documentation Updates: every row is done. `1143-cursor-approval-mode-allowlist-user-advisory` is `SUPERSEDED`. `1143-cursor-cli-ignores-user-cli-config-json`, `1143-opencode-v2-permissions-array-read-beside-v1-permission` and `1143-opencode-no-user-level-mode-alignment-check` are `ACTIVE`. The two moot deferrals are `CLOSED`, and the other four 1143 deferrals exist. The supplied diff does not change any `bkit-text-ceiling.json`. No log or trace is added, so `docs/observability.md` does not apply.

Holistic remediation: in this assignment, `node --test scripts/gate/bkit-gate-changed.test.mjs` passed 18 of 18. That change edits only how the test harness sets environment variables and removes no expectation, so it is not a loosened test.

`build-decision-2-1.md` records the owner's answer `A` (accept the plan) to the plan-review question. No gap waiver was needed. The task log's earlier `Verdict: FAIL` and `BLOCKED — bkit:generate: Error: listen EINVAL …` line stay as written. Later entries in the same log record the recovery with a short `TMPDIR`, so they are not an open gap. The plan anchor's `baseSha` predates later `dev` merges, so I used the supplied run diff, not `git diff` from that sha, to scope the feature. Only this report was written.

## Identified Gaps Log

None.
