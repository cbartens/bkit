Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **The Acceptance Scenario has no Narrative and no Success Criteria.** The plan correctly writes the `⚠️ MISSING` marker, because #1041 is a bug-shape issue with no Narrative field, no design and no audit report, but the testable contract stays empty until the owner answers Q1; once the owner accepts the Q1 draft or writes their own, plan-update copies it word for word into `### Narrative` and `### Success Criteria` and re-checks every criterion against a `Derived Test Matrix` row. (plan edit)
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:44-50`
  **Confidence:** proven
  **Evidence:** `plan-v1-draft.md:46` and `:50` hold the `⚠️ MISSING` marker; `.bkit/trackers.md:167` lists the bug-shape fields (no Narrative or Success Criteria); `plan-input-1.md` holds no design or audit source; Q1 at `plan-v1-draft.md:175-186` defaults to "the plan stops at Gate 1 until you answer".
- **The malformed-config Edge Case has no Derived Test Matrix row and no test.** The Edge Cases table promises that a malformed `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` or `mcp_config.json` is skipped with no throw, and the new `listMcpServerHeaders` reader (Task 2) and the reworked `detectProjectsToolset` (Task 3) both carry that error handling, but no matrix row and no task names a test for it; add a Unit row (for example `listMcpServerHeaders skips a malformed JSON or TOML config without throwing`, target `.bkit/core/engine/checks/tips/detect.test.ts`, Task 2) and name it in Task 2's `DONE WHEN` or `TEST FIRST`, splitting the group if the 25-test cap is exceeded. (plan edit)
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:85`, `:99-130`
  **Confidence:** proven
  **Evidence:** Edge Cases row at `plan-v1-draft.md:85`; no matrix row at `:101-130` mentions malformed input; Task 2 `DONE WHEN` (`:467`) and `TEST FIRST` (`:468-474`) name no malformed-input case.

## OPTIONAL

- **Q3 names identifiers before it says the question in plain English.** The **Open questions** rule asks for the question, each option and the reason in plain English before any file, test or identifier is named; Q3's question text names `reconcileMcpJson`, `buildMcpJson`, `setConsumerBkitField` and the cloud module before the options. Restate it as "the issue lists two clean-ups that change no behaviour: moving shared tracker setup helpers out of the Claude part, and making the cloud part reuse the shared package.json writer", then name the identifiers after.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:192`
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:192`.
- **A "Needs your decision" item sits outside Open Questions.** The `Suggested Scope Expansion` row for the `tracker-setup-github` action text ("Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`") asks the owner to decide, but no Open Question carries it with lettered options, a `Recommended` and a `Default if unanswered`. That advisory already fires on OpenCode, Codex and Antigravity installs (#1121), so it names the wrong files for those users. Either add it as Q4 with a default, or fold the one-line text change into Task 3 and say so.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:235`
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:235`; Q1 to Q3 at `:175-196` do not cover it.
- **Reuse Inventory rows record only in-repo searches.** The **Reuse Inventory** contract asks for in-repo, framework built-in and current-practice searches. Row 2 extends the hand-written TOML reader (`applyMcpAssignment`, `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts:395-472`) to read `http_headers` sub-tables, but records no dependency or ecosystem search for a TOML parser. `package.json` has none, so EXTEND likely stands, but the row should say that the search was run.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:316-321`
  **Confidence:** likely
  **Evidence:** `Search performed` cells at `plan-v1-draft.md:317-321` list only `git grep` / `grep` / ledger searches; no `toml` match in `package.json`.
- **The doc edits have no content check.** Tasks 1 and 3 rewrite the `gh-mcp-token-*` and `github-project-board-sync-unconfigured` rows in `.bkit/core/.bkit/install.md`. Task 5's `DONE WHEN` checks only that the mirror matches its source, not that the rows now name every host's MCP config. Add a checkable clause to Task 5 (or Tasks 1 and 3), for example that the `github-project-board-sync-unconfigured` row in `.bkit/core/.bkit/install.md` names `.opencode/opencode.json` and `.codex/config.toml`.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:443`, `:489`, `:539`
  **Confidence:** likely
  **Evidence:** Task 5 `DONE WHEN` at `plan-v1-draft.md:539`.
- **The extra-keys Edge Case has no test for the three new JSON drift paths.** The Edge Case says consumer-added groups in `.codex/hooks.json` or keys in `plugin.json` raise no drift. Containment is existing behaviour, but nothing in the matrix confirms it for the newly listed paths. The clean-install integration row covers only the no-edit case. Consider a `files.test.ts` case that adds a consumer group to `.codex/hooks.json` and asserts no `tier2-json-drift`.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:88`, `:122-129`
  **Confidence:** possible
  **Evidence:** Edge Cases row at `plan-v1-draft.md:88`; matrix rows at `:122-129`.
- **The detect wording in Task 3 must keep the phrase existing tests assert.** Task 3 rewrites the missing phrase (today "the `projects` toolset is missing from `.mcp.json` `X-MCP-Toolsets`", `.bkit/core/engine/checks/after/github.ts:213`) to name each file. The existing cases at `.bkit/core/engine/checks/after/github.test.ts:771` and `:844` assert the substring "`projects` toolset is missing", and Task 3 says those cases pass unchanged. Name that substring in Task 3's `UPDATE` line so the rewrite keeps it.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:486`, `:491`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/after/github.ts:213`; `.bkit/core/engine/checks/after/github.test.ts:771`, `:844`.

## OUT OF SCOPE

None
