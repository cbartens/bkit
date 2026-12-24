Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is issue #1354's body (`gh issue view 1354`), named as the plan in the caller's Read list. No plan file and no `ship-input-*.md` exist for FID `1354-bkit-check-copies` (`git ls-files 'docs/plans/**/1354*'` lists only run-log files under `docs/plans/202612/logs/1354-bkit-check-copies/`). The issue has no `Acceptance Scenario` section or `DONE WHEN` line, so its outcome as worded (§ What should happen, § Smallest fix, § Steps to reproduce) is the bar. Each item below was recorded `Planned`, then checked.

1. **Every ask entry `askFinding` prints passes through `oneLine` with a length cap.** `Delivered`.
   - Source: `.bkit/core/engine/checks/after/host-permissions.ts:12` imports `oneLine` from `../../shared/text.js`; `:15` defines `ASK_ENTRY_MAX = 200`; `:250-253` maps each of the first five entries through `oneLine(entry, ASK_ENTRY_MAX)`. `oneLine` (`.bkit/core/engine/shared/text.ts:37-45`) folds C0, DEL, C1, U+2028 and U+2029 to one space and cuts with `…`.
   - Build output: `dist/checks/after/host-permissions.js:10`, `:12` and `:231-235` carry the same three edits, in the same commit `1e37f360d` as the source. `pnpm bkit:check:dist` was not run, because it compiles into `tmp/check-dist-*` inside the checkout and this sweep writes only its report there.
2. **Each `host-local-ask-*` and `host-user-ask-*` finding holds no line break, C0/C1 control character or U+2028/U+2029.** `Delivered`.
   - Tests: `.bkit/core/engine/checks/after/host-permissions.test.ts:101` (V2 repo-local, `detect` and `action` `not.toMatch(CONTROL)`) and `:128` (V1 user-level, same assertions) pass in this sweep's run (`pnpm exec vitest run .bkit/core/engine/checks/after/host-permissions.test.ts --reporter=verbose`, exit 0, `Tests  27 passed (27)`).
   - Source: `host-permissions.ts:249` also folds the file label (`const file = oneLine(where)`), used in both `detect` and `action` (`:261-262`), which closes the Codex rules file-name vector the diagnosis found (`debug-failure-diagnose-2.md` Hypothesis 3).
   - Behaviour observed against the shipped `dist/` build (probe `/private/tmp/claude-501/s/146131903725/scratchpad/probe-1354/probe.mjs`, exit 0): for a V2 repo-root `opencode.json`, a `.codex/rules/a<LF>## Forged.rules` file holding ESC and U+0085, Claude `.claude/settings.local.json` and Cursor `.cursor/cli.json` asks with LF and U+2028/U+2029, a V1 repo-root table with seven entries, and a user-level Codex prompt rule holding ESC, every finding printed `detectControl:false` and `actionControl:false`.
   - Observation, not an issue deliverable: no committed test pins the `oneLine(where)` fold. The diagnosis' § Suggested Tests named `keeps a Codex rules file name with a line break on one line of the ask advisory`, and its § Recommended Remediation step 6 said to add it; commit `1e37f360d` changes no test file, and `debug-failure-remediate-2-log.md` records Step 1 only.
3. **`renderAdvisoriesMarkdown` over one such finding yields exactly one `## ` heading and one `**Action:**` line.** `Delivered`.
   - Tests: `host-permissions.test.ts:101` asserts the `## ` lines equal `["## 1/1 [advisory] host-local-ask-opencode-json"]` and one `**Action:**` line; `:128` asserts one of each. Both pass.
   - Probe: each case printed exactly one `## ` heading and one `**Action:**` line per finding (case C: two findings, two headings, two action lines).
4. **The console checklist no longer gets the raw control characters** (§ What happened). `Delivered`. The console printer (`.bkit/core/engine/checks/after/index.ts:143`, `Detect: ${f.detect}`) prints the producer's `detect`, which item 2 shows is folded.
5. **Test `keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory` in `host-permissions.test.ts`.** `Delivered`: `host-permissions.test.ts:101`, added in `456b1c06d`, passes.
6. **Test `caps a long V2 permissions resource in the ask advisory` in `host-permissions.test.ts`.** `Delivered`: `host-permissions.test.ts:151`, added in `456b1c06d`, passes; it asserts `detect` does not contain the 4,009-character resource and matches `/shell\.git push x+…/`.
7. **§ Steps to reproduce no longer shows a second advisory heading.** `Delivered` at function level: probe case A writes the issue's exact rule (`{ "action": "shell\n## Forged\n**Action:** do X", "effect": "ask" }`) to a repo-root `opencode.json`, runs the `dist/` `detectHostPermissionAsks`, and renders one heading, `## 1/1 [advisory] host-local-ask-opencode-json`. A full `node dist/cli.js check` in an installed scratch consumer was not run, because it needs a `bkit install` and this sweep's mandate excludes installing.
8. **Every existing test in both `host-permissions` test files still passes** (the done-when of the deferral row the issue cites as § Evidence). `Delivered`: `pnpm -s bkit:test:file .bkit/core/engine/checks/after/host-permissions.test.ts .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` printed `Test Files  2 passed (2)` and `Tests  32 passed (32)`. The run's own gate attempt 3 (`pnpm bkit:gate:static-unit-integration`) is recorded PASS in `debug-summary.md`.

No guard was removed or weakened: the code diff (`git diff 9f643704d...HEAD -- . ':(exclude)docs/plans'`) touches only `host-permissions.ts` (+11/-3), its `dist/` output (+10/-3), `host-permissions.test.ts` (+69/-0) and ledger or stats files, and changes no finding id or severity. No shipped doc names `host-local-ask` or `host-user-ask` (`rg -l` over `*.md` outside `docs/plans/` returns nothing; the same search inside the run log dir finds three files), so no doc drifted.

## Blocking Deferrals

None

## Test Coverage Review

None. `bkit branches scan-diff --disabled-tests --base=9f643704d` (the earliest `parentSha` in the run's `status.jsonl`, the parent of the first run commit `7500d31ee`) printed `found: false`, `disabled: []`, exit 0.

- Known-hit check: the same verb on a scratch repo (`/private/tmp/claude-501/s/146131903725/scratchpad/scan-known-hit`) whose second commit adds `it.skip` and removes one `expect(` line reported both hits (`a.test.ts:5 — b`, `a.test.ts:4 — a`), exit 1, so the scanner works.
- Independent search: `git diff --no-renames --numstat 9f643704d...HEAD -- . ':(exclude)docs/plans'` shows one test file, `.bkit/core/engine/checks/after/host-permissions.test.ts`, at 69 added and 0 deleted lines, and a grep of the test-file diff for removed `expect(` / `assert` lines or added `.skip(` / `.todo(` / `xit(` / `.only(` / `skipIf` markers prints nothing.
- The range also holds other workers' commits on `dev` (`6da919dfc`, `a9c0af992`, `c9306f2cd`, `325675138`); none of them changes a test file.

## Exempt Deferrals

The plan file is absent (the plan is issue #1354's body, not a file), so `bkit ledgers triage` was not run. `bkit ledgers query --ledger=deferrals --limit=1000 --json` returned 901 winners, `nextCursor` null, `coverage.status` `clean` (905 lines, 0 malformed); none mentions `1354`, and a raw `grep -c '1354' docs/deferrals.jsonl` also gives 0 (known hit: `grep -c 'e99354ef'` gives 1). The issue declares no out-of-scope, future-work or non-goal item.

1. **Close of deferral row `1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-114-e99354ef`.** The plan-related row, still `OPEN` (winner `ts` 1798117521500, `by.workflow` `build`, `by.step` `build-challenge`, `reason` `out-of-goal`, `severity` `MEDIUM`). The issue names it under § Evidence, and the diagnosis' § Recommended Remediation step 5 routes its close through `@bkit-utility-update-deferrals`, because the deferral writers (`.bkit/core/engine/ledgers/telemetry.ts:390-398`, orchestrators `build` / `ship` / `utility` at `:461`) do not admit the debug workflow. The caller's Context says the manager closes it after the land. It is a post-land ledger step, so it is advisory and does not block. Its `out-of-goal` reason from `build-challenge` is outside the four Deferral Reason tests (`.bkit/jsonl.md` § Deferral Reason).
2. **Fold `detect` / `action` at the sink** (`.bkit/core/engine/checks/after/index.ts:143`, `:216-218`). Declared in `debug-failure-diagnose-2.md` § Out-of-Scope Recommendations (25 Dec 2026). The issue asks for the fold in `askFinding` only; folding every finding at the sink is a separate hardening of sensitive `bkit check` code for an owner proposal (`Scope discipline`). No ledger row.
3. **`alignmentFindings` quotes user-level setting values raw** (`host-permissions.ts`, `approval_policy`, `sandbox_mode`, `default_permissions`, Antigravity preset). Declared in the same diagnosis section. Its finding ids are `host-user-approval-policy-*`, `host-user-approvals-reviewer-*`, `host-user-sandbox-override-*`, `host-user-sandbox-mode-*`, `host-user-permission-mode-*` and `host-user-permission-preset-*` (`host-permissions.ts:321`), not `host-user-ask-*`, so it lies outside the issue's bar, and it reads only owner-controlled user files (`LOW` under `.agents/rules.md` § Threat model). Recorded as failure row `host-permissions-alignment-findings-quote-raw-values` (`docs/failures.jsonl`, commit `ab437d50d`, `status` `OPEN`), not as a deferral.
4. **Quote each ask entry as a code span.** Declared in the same diagnosis section: a wording or format change beyond the issue's outcome. No ledger row.

## Lazy Deferrals

None

## Handover Notes

None
