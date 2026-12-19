Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **Success Criterion 5 in the Q1 draft contradicts Criterion 1 and current behaviour.** The draft says "A clean install for any host raises none of these findings". A clean GitHub-tracker install still raises `github-project-board-sync-unconfigured` whenever no board URL is set, because install never seeds one. Criterion 1 also requires `gh-mcp-token-unset-shell` on a clean OpenCode install with the token unset. Q1 recommends accepting the draft "as written", so the build would verify against a criterion it cannot meet. Reword Criterion 5 to the drift findings the matrix tests, for example "A clean install for any host raises no `tier2-json-drift` or `tier2-text-drift` finding, and `bkit check` exits 0". That matches Process Sketch line 4 and the clean-install matrix row. (plan edit)
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:186`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/after/github.ts:181-213` (`configState === "absent"` returns the advisory; the docstring says "none of which install seeds"); `.bkit/core/engine/checks/after/auth.ts:57-69`; plan lines 57, 127 and 182.
- **The Antigravity half of Task 1 rests on a host fact that the repo docs contradict, and no open question covers it.** Task 1 makes a `github` entry in an enabled `.agents/plugins/<name>/mcp_config.json` gate the `BKIT_GH_TOKEN` shell advisory. That advisory's action tells the user to set the variable in `.bkit/.env` and run `direnv allow`. `.bkit/core/.bkit/providers.md:637` says Antigravity plugin `mcp_config.json` does not expand OS environment variables: `${BKIT_GH_TOKEN}` is sent literally unless it is declared in `variables`. The plan's own `Out of Scope` row 1 defers exactly that verification to item 8. Following the owner's 2026-12-18 wording ("misses OpenCode, Codex, and Antigravity") is legitimate, but this departure from documented host behaviour needs an open question with two options. A) Count Antigravity plugin servers for the token gate as written; the advisory's fix then cannot work on Antigravity. B) Count them only for the `projects` toolset check (Tasks 2 and 3 read a static header that needs no expansion), and leave them out of the token gate until item 8 verifies expansion. Recommend B (`Decision order` step 3, `providers.md:637`). If B is chosen, adjust draft Criterion 1, the Antigravity Edge Cases row, the Task 1 Antigravity `TEST FIRST` line and the plain `hasMcpServer(cwd, "github")` delegation. (plan edit)
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:448` (Task 1 `TEST FIRST`), `:182` (draft Criterion 1), `:79` (Edge Cases)
  **Confidence:** likely
  **Evidence:** `.bkit/core/.bkit/providers.md:633-637`; plan `Out of Scope` row 1 (line 225); `.bkit/core/engine/checks/after/auth.ts:65-67` (advisory detect and action text); the `1041-codex-antigravity-tracker-mcp-install` description in `related-deferrals.md`.

## OPTIONAL

- **`DEPENDS ON` omits Task 1 for Tasks 3 and 4.** Both tasks add cases inside `describe("#1041 — host-neutral MCP and drift checks")`, which Task 1 creates in `check.integration.test.ts`. Runbook order keeps the plan buildable, because one tests agent and then one code agent run the group. Still, the runbook intro "Tasks 1, 2 and 4 are independent" is wrong. Add `1` to the `DEPENDS ON` of Tasks 3 and 4, and fix the sentence.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:426`, `:488-490`, `:515`
  **Confidence:** likely
  **Evidence:** Task 1 `UPDATE` (line 442) creates the `describe`; Task 3 (line 488) and Task 4 (line 515) add to it.
- **The plan says `checks/after/` already imports `checks/tips/detect.ts`, but it does not.** No file in `.bkit/core/engine/checks/after/` imports `checks/tips/detect`, while `checks/tips/catalogue.ts:40-42` imports `checks/after/auth.js` and `github.js`. Tasks 1 and 3 add the first `checks/after` → `checks/tips` edge, so the two folders come to depend on each other. There is no module cycle, because `detect.ts` imports nothing from `checks/after`. Correct the `docs/architecture.md` row and the `Architecture & UI` pre-flight line so the owner sees the new edge.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:404`, `:265`
  **Confidence:** proven
  **Evidence:** `detect\.js"` searched across `.bkit/core/engine` matches only `audits/templates/mcp-toolsets.test.ts:19`, `checks/tips/catalogue.ts:63` and `install/template-copies.ts:12`; the imports at `checks/after/github.ts:5-15` contain no `tips` import.
- **The Breaking Changes row overstates the `GEMINI.md` exit-code change.** `GEMINI.md` is written by `writeTier2` with html-comment markers (`install/modules/antigravity.ts:188`), which pushes an `update` write when the managed block differs (`install/write.ts:1207-1214`). `reportCheckDrift` exits 1 on any write (`commands/install/check.ts:55-73`). A drifted block therefore most likely fails `bkit check` already, and Task 4 adds only the explanation, as it does for the three JSON files. Reword the row so the owner confirms the real change.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:153`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/write.ts:1207-1214`; `.bkit/core/engine/commands/install/check.ts:46-75`.
- **Task 4's READ line points `findTemplateSource` at the wrong file.** The function is defined in `.bkit/core/engine/shared/package-roots.ts:150`. `checks/before/files.ts:10` only imports it.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:509`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/shared/package-roots.ts:150`; `.bkit/core/engine/checks/before/files.ts:10`.
- **Task 5 does not list `.bkit/version`.** `pnpm tsx .bkit/core/engine/cli.ts upgrade` records a new canonical hash for the re-rendered `.bkit/install.md`, so `.bkit/version` changes in the same commit. Add it to Task 5's `UPDATE` lines.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:531-537`
  **Confidence:** likely
  **Evidence:** knowledge row `managed-block-doc-edits-must-sync-template-or-bkit-check-drifts` (`postDispatch` records canonical hashes from `ws.writes`); `.bkit/install.md` appears under `canonicalHashes` in the `bkit.version` field of `related-failures.md` row 1.
- **The board-sync docs will disagree with the new advisory text.** After Task 3, the advisory names `.codex/config.toml` `http_headers` and `.agents/plugins/<name>/mcp_config.json`. `.bkit/core/.bkit/trackers.md:260` names `~/.gemini/config/mcp_config.json` for Antigravity and leaves out Codex, and `.bkit/core/.bkit/providers.md:624-633` lists Antigravity's server as user-scoped only. The plan parks `trackers.md:260` for item 8. Consider one sentence in Task 3's doc edit that says which configs the check reads, so the docs and the advisory agree in this change.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:236`, `:298`, `:486`
  **Confidence:** likely
  **Evidence:** `.bkit/core/.bkit/trackers.md:260`; `.bkit/core/.bkit/providers.md:624-637`.
- **Some edge cases have no matrix row.** These Edge Cases rows have no `Derived Test Matrix` row: "A malformed ... is skipped with no throw" (line 85), "The consumer adds their own event group to `.codex/hooks.json` or a key to `plugin.json`" (line 88) and "`GEMINI.md` with no bkit markers" (line 89). The malformed-TOML and extra-group cases run new code: Task 2's header capture and Task 4's new drift paths.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:85-89`, `:99-130`
  **Confidence:** likely
  **Evidence:** plan `Edge Cases` and `Derived Test Matrix` tables.
- **`Suggested Scope Expansion` keeps an item that is already in scope.** Row 5 (`1123-has-github-mcp-server-codex-opencode-parity`) says Task 1 covers it. A candidate that joins the plan leaves the list, and the Context bullet at line 23 already records the overlap.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:239`
  **Confidence:** proven
  **Evidence:** plan lines 23 and 239.
- **No task reads `.bkit/authoring.md` before editing agent-read text.** Tasks 1 and 3 rewrite advisory and tip text that agents act on, as well as rows of `.bkit/core/.bkit/install.md`. `.agents/rules.md` § Repo Authoring `Authoring sections` asks for the matching `.bkit/authoring.md` sections first. Add a `READ` line to both tasks.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:435-443`, `:481-489`
  **Confidence:** likely
  **Evidence:** `.agents/rules.md:213`.

## OUT OF SCOPE

- Reading the user-global `~/.gemini/config/mcp_config.json` for the board-sync toolset check when Antigravity is installed, as `missingMcpHosts` already does under decision `1123-antigravity-mcp-detection-and-env-isolated-global-path`. The documented Antigravity setup (`agy mcp add`, `.bkit/core/.bkit/providers.md:633-645`) writes the header there, so the toolset half of item 4 stays silent for it. This belongs with the item 8 re-plan.

## SUGGESTED SCOPE EXPANSION

- `1123-has-github-mcp-server-codex-opencode-parity`: source `related-deferrals.md`; overlaps Task 1 (`hasGithubMcpServer` and the `gh-mcp` tip). Recommendation: already covered, so close the row when this change ships.
- `1041-codex-antigravity-tracker-mcp-install`: source `related-deferrals.md`; overlaps Out of Scope item 8 and the Antigravity token question under CRITICAL. Recommendation: keep it deferred, hard-blocked on #1282.
- Coverage note: `related-failures.md` is truncated by the engine ("kept 1 of 3 lines"), so 2 rows were not read. `plan-related-issues.md` reads "Search unavailable.", so no open issue was cross-checked beyond those the plan names.
