Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

- **Task 1 — Cursor `approvalMode` in `alignmentFindings`.**
  - Files: `.bkit/core/engine/checks/after/host-permissions.ts` (`alignmentFindings` :244-314, header :1-3), `.bkit/core/engine/checks/after/host-permissions.test.ts`.
  - Symbols: `alignmentFindings` is module-private; its one caller is `detectUserHostSettings` (:331). `detectUserHostSettings` (export, :317) has one importer, `runPostInstallCheck` (`.bkit/core/engine/checks/after/index.ts:421`), which runs for `bkit install`, `bkit check` and the `bkit upgrade` advisory pass (`.bkit/core/engine/commands/install/install.ts:204-215`, `:559`, `:575` → `.bkit/advisories.md`, gitignored at `.gitignore:102`). Language server plus text search: no other importer outside `dist/` and the two test files.
  - Data shapes: reads `~/.cursor/cli-config.json` (`USER_FILES` :35-39, override `BKIT_CURSOR_USER_CONFIG`). New advisory id prefix `host-user-approval-mode-` through `idFor` (:224-226). Text search finds no consumer of `host-user-*` or `host-local-ask-*` ids outside `host-permissions.ts`; consumers can only name ids in `bkit.advisories.ignore`, so the change is additive.
  - Test isolation: `vitest.setup.ts:115-132` points all five `BKIT_*_USER_CONFIG` overrides at missing paths, and spawned CLI tests inherit that environment (`docs/testing.md` § Spawning `bkit` from tests), so the owner's real `"approvalMode": "allowlist"` file cannot leak into existing tests.
  - Schemas, endpoints, events: none.
- **Task 2 — OpenCode V2 `permissions` array in `jsonAsks`, plus boundary comment.**
  - Files: `host-permissions.ts` (`jsonAsks` :101-118, comment beside `alignmentFindings`), `host-permissions.test.ts`, `host-permissions.jsonc.test.ts` (temporary `HOME`, :28-36).
  - Symbols: `jsonAsks` is a shared reader with two callers. `localJsonAsks` (:179-183) feeds `readLocalAsks` (:190-203) for `.claude/settings.local.json`, the repo-root `opencode.json` and `.cursor/cli.json`; `detectUserHostSettings` (:327-328) feeds the Claude, OpenCode, Cursor and Antigravity user files. The V2 branch fires only on an array; `asObject` returns `null` for arrays (:95-98), so the Claude and Cursor `permissions.ask` object read (:104) and Antigravity's `permissions.preset` object read (:304) keep today's path. Exported `detectHostPermissionAsks` (:229) feeds `index.ts:420`. Count wording comes from `askFinding` (:219, "holds N ask rule(s)").
  - Shipped files: no `.bkit/**/*.json` carries a `permissions` array (text search: only `.bkit/shared/.claude/settings.json` holds `"permissions":`, an object), so no bkit-written row starts being reported. No existing test fixture holds a `permissions` array (text search in `.bkit/core/engine`).
  - Schemas, endpoints, events: none.
- **Task 3 — docs row, `dist/` rebuild, mirror render, dogfood.**
  - Files: `.bkit/core/.bkit/providers.md:681` (§ Smooth managed runs, Cursor row); `.bkit/providers.md`, rendered on `bkit upgrade` because `providers.md` is in `BKIT_CANONICAL_DOCS` (`.bkit/core/engine/install/modules/core.ts:280-289`); `dist/checks/after/host-permissions.js` from `pnpm build`.
  - Consumers: no `*.ts`, `*.mjs` or `*.js` test reads § Smooth managed runs (text search). `providers.md` is outside the word-ceiling folders (`scripts/gate/bkit-text-ceiling.mjs:39`) and not in `.prettierignore`, so the `prettier --check` step can pass.
- **High-risk surfaces flagged.** `jsonAsks` (a shared reader across four JSON hosts and both local and user paths) and the advisory id namespace (a consumer-visible `bkit.advisories.ignore` key). Existing object-form tests (`host-permissions.test.ts:81-98`, `:126-145`) and Task 1's third test keep the non-array path pinned. No backwards-compat break, migration or intermediate state.
- **Sibling plans on the same functions.** #1279 Task 1 plans edits to `host-permissions.ts` for Cursor and OpenCode smooth-run checks (`plan-related-issues.md:1795-1800`). #1282, on hold, plans to change the Codex branch of `alignmentFindings` and replace the `approval_policy = "untrusted"` test case (`plan-related-issues.md:364-380`, `:694`).
- **Design artifact.** None: no `docs/plans/202612/1143-*-design.md` exists, and the plan names no parent design, so step 7 does not apply.
- **Inputs.** `related-failures.md` arrived truncated (4 of 11 lines) and `related-deferrals.md` arrived truncated (26 of 29 lines). A text search of `docs/failures.jsonl` for `host-permissions`, `detectUserHostSettings`, `jsonAsks`, `cli-config` and `approvalMode` found no rows. `related-knowledge.md` holds no row on these surfaces; the nearest are `kn-34-opencode-spec-churn-pin-the-probed-version-not-a-naive-ne` (acknowledged in the plan's Pre-Flight) and `kn-4-phase-3-runs-only-in-install-not-check-dry-run-parity` (consistent with Task 3's dogfood). The fenced `plan-related-issues.md` content read here held no embedded directives.

## CRITICAL

None

## OPTIONAL

- **Name a `package.json` in Task 3's dogfood repo.** A bare `git init` scratch repo has no `package.json`, so preflight raises the `no-package-json` blocker and both `install --cursor` and `check` exit 1 before Phase 3; `.bkit/advisories.md` never gets the two advisories. Change "a fresh scratch git repo" to "a fresh scratch git repo with a `package.json`".
  **Location:** `plan-v1-draft.md:425` (Task 3 `DONE WHEN`)
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/before/repo.ts:33-37` (`detectNoPackageJson`, `severity: "blocker"`); `.bkit/core/engine/commands/install/install.ts:282-295` (blockers abort a non-upgrade run with `process.exit(1)` before `runPostInstallCheck` at `:559`).
- **Use a V2-only token in Task 3's `dist/` check.** Today's `dist/checks/after/host-permissions.js` already holds `permissions` 9 times, so that half of the check passes before Task 2 is built. Check for `effect` (or the dogfood result alone) to show the V2 read reached the build.
  **Location:** `plan-v1-draft.md:425`
  **Confidence:** proven
  **Evidence:** text search of `dist/checks/after/host-permissions.js` for `permissions|approval-mode` returns 9 hits, all `permissions`.
- **Pin the unparsable Cursor file in a Task 1 test.** The Process Sketch and Edge Cases say an invalid `~/.cursor/cli-config.json` yields no finding, but no matrix row checks it. A Codex-style text match placed before `parseObject` would still report `"approvalMode": "allowlist"` from a broken file. Add the invalid-JSON case to Task 1's second test, so the branch must sit after the `doc === null` return.
  **Location:** `plan-v1-draft.md:56`, `:79`, `:97`; `.bkit/core/engine/checks/after/host-permissions.ts:288-289`
  **Confidence:** likely
  **Evidence:** the Codex branch reads raw text (`host-permissions.ts:253-287`); only the JSON branches go through `parseObject`.
- **List #1279 and #1282 as overlapping plans.** Both plan edits to `alignmentFindings`, `detectUserHostSettings` and `host-permissions.test.ts`. #1279's "Cursor and OpenCode" item restates Tasks 1-2 and should reuse this Cursor branch, not add a second one. Add both to `Related Issues`, with the landing-order note Q3 gives #1234.
  **Location:** `plan-v1-draft.md:21-26`
  **Confidence:** likely
  **Evidence:** `plan-related-issues.md:1762` and `:1795-1800` (#1279 Task 1); `:364-380` and `:694` (#1282 changes the Codex branch and replaces the `approval_policy = "untrusted"` case at `host-permissions.test.ts:147-160`).
- **Prove the host facts behind the fixtures against the installed hosts.** The OpenCode V2 field names (`action`, `resource`, `effect`) and the claim that Cursor keeps the guard hook under `"unrestricted"` come from the binary text and vendor docs. The unit fixtures cannot prove them, and both manual steps block nothing. Per `kn-34-opencode-spec-churn-pin-the-probed-version-not-a-naive-ne`, Manual Step 3 should first confirm that `opencode` 2.1.4 loads the fixture rule without a config error and stops on it. The `jsonAsks` doc comment should name the probed version, and Step 2's result should be recorded in `.bkit/core/.bkit/providers.md` § Live checks.
  **Location:** `plan-v1-draft.md:139`, `:402`, `:479-480`
  **Confidence:** possible
  **Evidence:** the plan's own `[check this first]` assumptions (`:138-139`); decision `1143-cursor-live-check-no-login`. No shell was available here to probe the `opencode` binary.
- **Q3's premise may miss a Cursor row.** #1234's issue text writes the `--by=owner` row into `.cursor/cli.json` "if Cursor CLI supports a project-level ask rule", and `readLocalAsks` reads that file's `permissions.ask`. If #1234's plan keeps that row, `bkit check` reports it as `host-local-ask-cursor-cli-json` too. Name it in Q3 option A's exemption.
  **Location:** `plan-v1-draft.md:154`
  **Confidence:** possible
  **Evidence:** `plan-related-issues.md:1692`; `.bkit/core/engine/checks/after/host-permissions.ts:201`. The #1234 plan file sits outside this worktree and was not read.

## OUT OF SCOPE

- The re-opened feature reuses its log folder. That folder still holds the landed build's artifacts, including `build-tests-red-1-1.md`, `build-plan-verify-1-1.md` and `build-group-gate-1-1.md`, and 864 `"workflow":"build"` rows in `status.jsonl`, whose names and group numbers the new Group 1 reuses. The open failure `build-gate-fix-commits-add-junit-report-folders-to-plan-logs` (`docs/failures.jsonl:326`) was also raised on this feature. Confirming that `/bkit-build` scopes resume and red records to the new invocation is workflow-engine work, outside this plan's touched surfaces (confidence: possible).
