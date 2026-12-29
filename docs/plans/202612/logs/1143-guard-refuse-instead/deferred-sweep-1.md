Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md` (anchor `baseSha` `5a94edb1c`). Landing: `d9257a726` on `dev`, parent `fc7b13d0f`. Code read at `dev` = `1e37f360d`, which also holds the later #1354 commits; #1354's own change is not counted here.

- `Delivered` — Success Criterion (1) and Process Sketch WHEN (plan:61, plan:65): V2 `permissions` rules with `effect: "ask"` are listed as `{action}.{resource}: ask` beside V1 asks, in the user-level file and the repo-root `opencode.json`. Evidence: `jsonAsks` V2 read at `.bkit/core/engine/checks/after/host-permissions.ts:107-120`; repo-root path `localJsonAsks` / `readLocalAsks` at `host-permissions.ts:209-213` and `:235`; user-level path `detectUserHostSettings` at `host-permissions.ts:390-403`; both wired into `bkit check` at `.bkit/core/engine/checks/after/index.ts:420-421`.
- `Delivered` — Success Criterion (2) and Edge Case "Every finding" (plan:61, plan:92): every finding is `severity: "advisory"` and no host file is written. Evidence: `askFinding` returns `severity: "advisory"` at `host-permissions.ts:258-260`; tests `detectUserHostSettings › user-level findings are advisories, never blockers` (`host-permissions.test.ts:357`) and `detectUserHostSettings › never writes a user-level file` (`host-permissions.test.ts:375`) pass; the V2 test at `host-permissions.test.ts:65` asserts the bytes and mtime stay the same.
- `Delivered` — Success Criterion (3) and Task 1 DONE WHEN `rg` line (plan:61, plan:382): the code comment says OpenCode has no separate global permission-mode preset. Evidence: `host-permissions.ts:316`; `rg -c "no separate global permission-mode preset" host-permissions.ts` printed `1`.
- `Delivered` — Process Sketch IF allow / deny / malformed (plan:66) and Edge Cases (plan:86-87): these are not listed. Evidence: `host-permissions.ts:115-116`; the test at `host-permissions.test.ts:166` passes with `null`, string, array, `{}`, missing or non-string `action`, missing `effect` and `effect: "prompt"` entries.
- `Delivered` — Process Sketch IF unparsable (plan:67): an unparsable file gives no finding. Evidence: `parseObject` at `host-permissions.ts:94-99` returns `null`, and both callers skip it (`:211-212`, `:400-401`); test `reports nothing for a file that is not valid JSON even without comments` (`host-permissions.jsonc.test.ts:95`) passes.
- `Delivered` — Concrete Example steps 1-2 (plan:71-78). Evidence: this sweep imported the shipped `dist/checks/after/host-permissions.js` with a scratch `HOME` holding `.config/opencode/opencode.jsonc` = `{"permissions":[{"action":"shell","resource":"git push *","effect":"ask"}]}`, and the other four `BKIT_*_USER_CONFIG` variables set to `""`. It got exactly one finding, `host-user-ask-…opencode-jsonc`, `severity: "advisory"`, detect text `… holds 1 ask rule: shell.git push *: ask. …`. The file's sha256 was `35014a1c…` before and after. After the rule was removed (`"permissions":[]`), it got `[]`.
- `Delivered` — the remaining Edge Cases (plan:85, :88-91): V1 and V2 asks are counted together; a rule without a string `resource` is listed as `{action}: ask`; an `ask` that a later `allow` overrides is still listed; the Claude / Cursor object `permissions.ask` path is unchanged; `.jsonc` files are parsed. Evidence: the test at `host-permissions.test.ts:166` asserts `holds 3 ask rules`, `webfetch: ask` and `shell.git push *: ask` beside a later `allow`; the object path is `host-permissions.ts:110-111`, with tests `detectUserHostSettings › reports user-level ask rules` (`host-permissions.test.ts:276`) and `detectHostPermissionAsks › reports local ask rules per host` (`host-permissions.test.ts:206`); the jsonc test is at `host-permissions.jsonc.test.ts:47`.
- `Delivered` — Derived Test Matrix rows 1-4 (plan:101-104) and Task 1 TEST FIRST (plan:384-387): all four named tests exist and pass. They are `host-permissions.test.ts:65` `detectUserHostSettings › reports OpenCode V2 permissions rules whose effect is "ask" as an advisory and leaves the file unchanged`; `host-permissions.test.ts:84` `detectHostPermissionAsks › reports V2 permissions ask rules in the repo-root opencode.json`; `host-permissions.test.ts:166` `detectUserHostSettings › counts V1 and V2 asks in one OpenCode file, …`; and `host-permissions.jsonc.test.ts:47` `reads a V2 permissions ask rule from opencode.jsonc with comments and a trailing comma`. Run by this sweep: `pnpm bkit:test:file` on both files printed `Test Files 2 passed (2)`, `Tests 32 passed (32)`.
- `Delivered` — Task 1 DONE WHEN (plan:382): the existing tests in both files still pass (32 of 32, above), and `pnpm typecheck` (`tsc --noEmit && pnpm bkit:typecheck:tests`) exited 0 in this sweep.
- `Delivered` — Task 2 DONE WHEN providers row (plan:396, plan:403): both `providers.md` copies carry the corrected Cursor rows of the § Guardrails live-check table. Evidence: `.bkit/core/.bkit/providers.md:341` and `.bkit/providers.md:341` hold `Grok Build 2.0.25 (Cursor CLI)` with `~/.grok/config.toml` and "`~/.cursor/cli-config.json` is ignored"; `:340` holds `Cursor IDE 3.35.11` with Run Mode in app state. The table is identical in both copies, and the whole files differ only in the managed marker on line 3. The rows landed in `65a96015e` (`docs(1282): …`), which comes after plan base `5a94edb1c` and before the landing `d9257a726`.
- `Delivered` — Task 2 DONE WHEN `.bkit/version` (plan:401, plan:403): `.bkit/version:211` pins `.bkit/providers.md` at `6252ed90…b1145`, which is the sha256 of the file on disk and at `dev`. So `bkit check` has no drift to report for that file. This sweep did not run `node dist/cli.js check` itself, because it writes `.bkit/advisories.md` and the brief allows writing one file only.
- `Delivered` — Task 2 DONE WHEN `prettier --check` (plan:403): `pnpm exec prettier --check .bkit/core/.bkit/providers.md .bkit/providers.md` printed `All matched files use Prettier code style!` and exited 0.
- `Delivered` — Task 2 `dist/` rebuild (plan:399): `dist/checks/after/host-permissions.js:102-111` carries the V2 read and `:292` carries the boundary comment. The concrete-example probe above ran this compiled file.
- `Delivered` — Task 2 decision rows (plan:397, plan:344): `bkit ledgers query --ledger=decisions --key=…` returns `1143-cursor-cli-ignores-user-cli-config-json` `ACTIVE`, `1143-cursor-approval-mode-allowlist-user-advisory` `SUPERSEDED`, and `1143-opencode-v2-permissions-array-read-beside-v1-permission`, `1143-opencode-no-user-level-mode-alignment-check` and `1143-1234-exempts-its-own-owner-answer-ask-rows` `ACTIVE`, each with coverage `clean`.
- `Delivered` — Task 2 deferral closes (plan:398, plan:345): `1143-providers-md-cursor-modes-cell-names-cli-approval-mode` and `1143-cursor-cli-sandbox-mode-unattended-check` are `CLOSED` in the `bkit ledgers query --ledger=deferrals` fold (901 winners, `nextCursor: null`, coverage `clean`).

## Blocking Deferrals

None

## Test Coverage Review

None. The scanner reported no hits, and this result was checked twice:

- **Scan:** `node dist/cli.js branches scan-diff --disabled-tests --base=fc7b13d0f100d9f2828afefef2278f4a544ce045 --json` printed `{"found":false,"paths":[],"disabled":[]}` and exited 0. The range is `fc7b13d0f...HEAD` with HEAD = `dev` `1e37f360d`, so it covers the landing `d9257a726` and the later `dev` commits.
- **Known hit:** the same scan with `--base=ab775ddee^` (a range holding a commit that removed assertions) returned 28 `disabled` hits and exited 1, so the scanner does report hits.
- **Independent search:** `git diff fc7b13d0f...HEAD` changes three test files: `host-permissions.test.ts`, `host-permissions.jsonc.test.ts` and `scripts/gate/bkit-gate-changed.test.mjs`. None of them loses an `expect(` / `assert` line or gains a `.skip(` / `.todo(` / `.fixme(` / `xfail` marker. The only test-file line `d9257a726` removes is `scripts/gate/bkit-gate-changed.test.mjs:51` `const mergedEnv = { ...process.env, ...env };`. Lines 51-52 replace it and drop the outer `BKIT_TEST_REPORT_DIR` from the env; this is env setup, not an assertion.

## Exempt Deferrals

**Triage run.** `bkit ledgers triage --fid=1143-guard-refuse-instead --plan=docs/plans/202612/1143-guard-refuse-instead-plan.md --json` was run with `--root` set to a scratch folder. That folder held a byte-identical copy of `docs/deferrals.jsonl` (sha256 `78e9a20d…`) and the plan, because the brief allows this sweep to write one file only. The verb reported `total: 25`, `written: 0`, and all 25 rows `Exempt`, so a run on the real checkout, against the same ledger bytes, would write no row. The real `docs/deferrals.jsonl` hash is unchanged after the run.

**Declared in the plan (step 5), each confirmed `Exempt` by triage:**

- `1143-cursor-grok-config-permission-mode-check`: `bkit check` does not read `[ui] permission_mode` in `~/.grok/config.toml`. Declared in plan Out of Scope (plan:177), Q1 (plan:143-144) and Alternatives (plan:168) on 2026-12-19/20. `needs-decision`, `TRIAGED`. Triage: bounded-remediation fails, no-external-blocker fails. Home: #1283.
- `1143-opencode-per-agent-permission-asks`: `bkit check` does not list `agent.<name>.permission` / `.permissions` asks. Declared in plan Out of Scope (plan:178), Assumption (plan:142) and Q5 (plan:151-152, owner answer A, 2026-12-20). `needs-decision`, `OPEN`. Triage: bounded-remediation fails, no-external-blocker fails.
- `1143-providers-md-cursor-modes-cell-names-cli-approval-mode`: moot, plan Out of Scope (plan:179). `scope-declared`, `CLOSED`; not tested, because it is settled.
- `1143-cursor-cli-sandbox-mode-unattended-check`: moot, plan Out of Scope (plan:180). `scope-declared`, `CLOSED`; not tested, because it is settled.
- `1143-claude-default-mode-manual-not-flagged`: the Claude branch of `alignmentFindings` does not flag `defaultMode = "manual"`. Declared in plan Out of Scope (plan:181) on 2026-12-19. `scope-declared`, `TRIAGED`. Triage: bounded-remediation fails, own-declaration fails. Home: #1282 Task 3.
- `1143-reopened-feature-log-folder-build-resume-scoping`: a re-opened feature's log folder reuses earlier build artifact names. Declared in plan Out of Scope (plan:182) on 2026-12-19. `scope-declared`, `OPEN`. Triage: bounded-remediation, in-scope-surface and own-declaration all fail. Home: a workflow-engine change.
- Suggested Scope Expansion (plan:189-194), kept in other issues by owner answers Q3 / Q6:
  - the `--by=owner` ask-row exemption (#1234);
  - the `bkit tips --workflow=manage` wiring (#1279);
  - the Codex / Claude / Antigravity branches and other `providers.md` edits (#1282 Tasks 2, 3 and 5);
  - the formatter rewrap risk (no action);
  - the `codexValue` single-quote gap (deferral `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9`, `LOW`).

**Advisory process items (step 6):** these are plan steps, not deliverables, so they never block:

- The unticked Pre-Flight, Gate 1-4, Mandatory Tasks and Verification Plan boxes (plan:213-240, plan:410-449).
- Manual Verification Step 1 (plan:453-456): an owner-run check, advisory by its own text.
- The Task 2 DONE WHEN run steps (plan:403): `pnpm build` exits 0; `node dist/cli.js check` in the worktree; and the scratch-consumer `install --opencode=openrouter` + `check` dogfood. This sweep re-ran none of them, because its mandate forbids build and install and `check` writes `.bkit/advisories.md`. `build-plan-verify-1-1.md:35` records the build's own dogfood (one `host-user-*` advisory listing `shell.git push *: ask`, user file bytes unchanged). The results these steps prove are checked above through the `dist/` probe, the `.bkit/version` hash and the `dist/` grep.

**Other FID rows triage matched (step 9), all `Exempt`:**

- `LOW` challenge rows (`low-severity`; not tested, because these are settled):
  - `1143-guard-refuse-instead-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-82-08a52abd`: trailing-comma strip inside strings. Build challenge, 2026-12-24.
  - `1143-guard-refuse-instead-challenge-low-bkit-core-engine-ledgers-journal-ts-276-160eb412`: union-merge `recurrenceCount` undercount; the owner decides it under `1143-friction-amount-moves-onto-updates`. Build challenge, 2026-12-24.
  - `1143-guard-refuse-instead-challenge-low-bkit-core-engine-commands-workflow-guard-ts-111`, `…-workflow-guard-ts-109`, `…-hooks-guardrails-retry-js-9` (2026-12-04) and `…-hooks-guardrails-retry-js-55` (2026-12-05), from the 2026-12-05 landing.
  - Rows other features declared that reference #1143's plan: `1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77`, `1006-make-shell-hooks-challenge-low-bkit-core-opencode-plugin-bkit-guardrails-js-45` and `1019-git-rules-shell-challenge-low-bkit-core-codex-hooks-bkit-guardrails-cjs-86`.
- Out-of-goal `MEDIUM` challenge rows (`out-of-goal`; the four tests never apply to these rows from build-challenge), all from the 2026-12-24 build challenge:
  - `1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-117-eb7c24d9`: the top-level `"permission": "ask"` string shorthand gets no advisory.
  - `1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-51-6ffc5aa6`: V2 asks in `.opencode/opencode.json(c)` and a repo-root `opencode.jsonc` go unread.
  - `1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-32-535fbe3d`: `XDG_CONFIG_HOME` / `OPENCODE_CONFIG_DIR` are not followed for the user file.
  - `1143-guard-refuse-instead-challenge-out-of-goal-bkit-core-engine-checks-after-host-permissions-ts-114-e99354ef`: V2 rule text is copied raw into `.bkit/advisories.md`. #1354 owns this follow-up and it is not counted as #1143's gap. #1354's commit `1e37f360d` is on `dev`, and its tests `keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory` and `caps a long V2 permissions resource in the ask advisory` passed in this sweep's run. The row itself is still `OPEN`.
- Earlier-cycle `scope-declared` rows:
  - `1143-friction-amount-moves-onto-updates` (`TRIAGED`, 2026-12-03; bounded-remediation and in-scope-surface fail; home #1144).
  - `1143-map-five-harms-to-guard-tier-rules` (`TRIAGED`, 2026-12-03; home #764).
  - `1143-manager-due-item-and-verdict-on-guard-retries` (`TRIAGED`, 2026-12-03; home #1073).
  - `967-review-computed-program-name` (`OPEN`, 2026-11-16; bounded-remediation, in-scope-surface and own-declaration fail).
  - `967-review-deny-parse-cut-fails-open` (`CLOSED`).
  - `1188-guardrails-hard-deny-owner-answer-in-managed-run` (`TRIAGED`, 2026-12-15; home #260).

## Lazy Deferrals

None

## Handover Notes

None
