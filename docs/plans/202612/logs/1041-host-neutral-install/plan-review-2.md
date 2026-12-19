Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

No design artifact exists for #1041 (a bug; no `docs/plans/**/1041*design*.md`), so the design-coverage step does not apply. No database, schema, access policy, public endpoint, event or queue topic is touched by any task.

- **Task 1 (item 3):**
  - **Edits:** `hasGithubMcpServer` in `.bkit/core/engine/checks/after/auth.ts:37-49` becomes `hasMcpServer(cwd, "github")`. This adds the first direct import of `checks/tips/detect.ts` from `auth.ts`. `detect.ts:7-14` imports nothing from `checks/after/*`, so there is no new cycle.
  - **Text edits:** the `gh-mcp` tip `ask` and `steps` text (`checks/tips/catalogue.ts:382,384`), and the `.bkit/core/.bkit/install.md` advisory row.
  - **Consumers:**
    - `detectGhMcpToken` (`auth.ts:58`), which `runPostInstallCheck` calls (`checks/after/index.ts:372`).
    - The `gh-mcp` tip `fires` (`catalogue.ts:386-390`).
    - Existing tests in `auth.test.ts:91-125`, `catalogue.test.ts:206-227`, `checks/after/index.test.ts:844-887` and `commands/install/install.integration.test.ts:163-271`. All of these write `.mcp.json` `github` with no `disabled` key, so they stay valid.
  - **Behaviour change:** OpenCode, Codex and enabled Antigravity plugin servers now count; disabled entries stop counting.
- **Task 2:**
  - **Edits in `checks/tips/detect.ts`:**
    - `CodexMcpTable` (58-63).
    - `applyMcpAssignment` (395-433), which today drops path length 4 at line 415.
    - `parseCodexMcpTables` (436-472).
    - A new `listMcpServerHeaders` export.
    - The `listMcpServers` source list (544-561), refactored into a list that both readers share.
  - **Shared consumers of the parser and source list:**
    - `codexMcpServers` (475-477).
    - `listMcpServers` and `hasMcpServer` (564-565).
    - `missingMcpHosts` (592-597) and `codexUnapprovedMcpServers` (604-615).
    - The catalogue tips and `install/template-copies.ts`.
    - `audits/templates/mcp-toolsets.test.ts:208-214`, an exact `toEqual` check on `listMcpServers`.
    - The `detect.test.ts` `listMcpServers` cases.
  - `McpServerEntry` (52-56) stays unchanged.
- **Task 3 (item 4):**
  - **Edits in `checks/after/github.ts`:**
    - `detectProjectsToolset` (166-178) reads `listMcpServerHeaders`. This adds the first import of `checks/tips/detect.ts` from `github.ts`; no cycle, as above.
    - In `buildGithubProjectAdvisory` (194-239), the missing phrase (213), action step 2 (232) and JSDoc (188-192) change.
    - The `install.md` board-sync row changes.
  - **Consumers:**
    - `runPostInstallCheck` (`checks/after/index.ts:408`).
    - `github.test.ts`: `detectProjectsToolset` (149-183), `buildGithubProjectAdvisory` (228-337), and installed-host gating (752-850). These keep the substring "`projects` toolset is missing" at lines 261, 269, 279, 771 and 844, and write only root `.mcp.json`, so they stay valid with the new reader.
  - The `toolsetOk` rule (`github.ts:204`) is kept.
- **Task 4 (items 5 and 6):**
  - **Edits:**
    - A new `JSON_DRIFT_PATHS` export and a `"GEMINI.md"` entry in `MARKERED_TEXT_DRIFT_PATHS`, both in `checks/before/files.ts:268-272`.
    - The `runPreflight` JSON loop at `checks/before/index.ts:123-126`. The plan says 121-125.
  - **Consumers:**
    - `runPreflight` runs in install, `bkit check` (`commands/install/install.ts:532-538`) and `bkit doctor`.
    - `dedupeById` keeps the first finding per id.
  - **Detectors:** `detectTier2JsonDrift` (`files.ts:177-207`) and `detectTier2TextDrift` (`files.ts:217-261`).
  - **Shipped templates:** all resolve under `.bkit/shared/` (`.codex/hooks.json`, `.agents/plugins/bkit/{hooks.json,plugin.json}`, `GEMINI.md`). None sits under `.bkit/templates/`, so the existing guard at `files.test.ts:67-74` holds.
  - **Existing tests that see the wider loop:**
    - `check.integration.test.ts:269-304` (Antigravity, still exits 1 and names the files) and `:842-880` (`--claude --antigravity` clean check exits 0).
    - `doctor.test.ts:451-506`, which writes `{"hooks":{}}` to `.codex/hooks.json` and asserts only host-diagnostic lines.
    - `doctor.integration.test.ts` and `files.integration.test.ts`.
  - **Exit code:** advisories never change it (`reportCheckDrift`). Drift in these files already exits 1 through the repair write (`install/write.ts:1207-1214`, `install/managed-block.ts:261-263`).
- **Task 5:**
  - **Regenerated:** `dist/checks/**` through `pnpm build`.
  - **Re-rendered:** `.bkit/install.md` through `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - **Also rewritten by the upgrade:** `.bkit/version`, which pins `.bkit/install.md` at line 209. Task 5 does not name it.
  - **Checks that read the result:** `pnpm bkit:check:dist`, `node dist/cli.js check` in this repo, and the pre-push drift gate.
  - **Integration tests:** they spawn `requireTsx()` on source `cli.ts`, not `dist/`, so they do not depend on this rebuild.

**Gaps in this review:**

- I ran no tests or commands; every finding comes from reading code, the plan and the knowledge rows.
- I did not check whether the build runs `bkit check` or the static `dist/` gate between Tasks 1-4 and Task 5. Tasks 1 and 3 edit `.bkit/core/.bkit/install.md` and Tasks 1-4 edit engine sources, so both are stale until Task 5.

## CRITICAL

- **Task 5 words its doc-mirror check as a source-to-mirror match, a known-broken pattern, and omits `.bkit/version`.** No upgrade can make `.bkit/install.md` byte-match its source. Fix in the plan:
  - In Task 5 `DONE WHEN`, replace "leaves `.bkit/install.md` matching its source" with "`node dist/cli.js check` exits 0 with no `DRIFT DETECTED` after `pnpm tsx .bkit/core/engine/cli.ts upgrade`".
  - Reword Derived Test Matrix row "`dist/` and the installed doc mirrors match their sources" the same way.
  - Add `**UPDATE:** .bkit/version: hash re-pinned by the upgrade` to Task 5.
  - Cite the three knowledge rows under `Project Context`. (plan edit)
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:539` (Task 5 `DONE WHEN`), `:537` (Task 5 `UPDATE` list), `:130` (matrix row), `:257` (Project Context)
  **Confidence:** proven
  **Evidence:**
  - The source `.bkit/core/.bkit/install.md:3` is `{{BKIT_MANAGED_MARKER}}`, while the mirror `.bkit/install.md:3` is the rendered `<!-- bkit:managed v6.3.0 — do not edit; run \`bkit upgrade\` to refresh -->`. Grep of both files confirms this, so they can never match byte for byte.
  - `related-knowledge.md` row `rendered-mirror-diff-nonempty-by-construction-tracker-resolution` (ACTIVE) says to word mirror Done-whens as `bkit check` exiting 0, never as source-to-mirror byte identity.
  - Row `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit` (ACTIVE) says an edit to `.bkit/core/.bkit/*.md` makes `bkit check` report writes until the mirrors are re-rendered, and that `.bkit/version` re-pins the re-rendered hashes and must be committed too.
  - Row `managed-block-doc-edits-must-sync-template-or-bkit-check-drifts` (ACTIVE) says a `.bkit/version` pin write follows any core-template drift.
  - `.bkit/version:209` pins `.bkit/install.md`.
  - The plan cites none of these rows (lines 257 and 402).

## OPTIONAL

- **High-risk shared surfaces are touched and guarded only by existing tests.** These are the surfaces:
  - `listMcpServers` and `hasMcpServer` are shared utilities (catalogue tips, `missingMcpHosts`, `install/template-copies.ts`, the `mcp-toolsets` audit).
  - `applyMcpAssignment` and `parseCodexMcpTables` also feed `codexUnapprovedMcpServers`.
  - `runPreflight` is a sensitive check file that runs in install, check and doctor.

  The plan's `DONE WHEN` already keeps the `listMcpServers` `toEqual` tests and the `mcp-toolsets` audit unedited. Add a guard to Task 2 `DONE WHEN`: `codexUnapprovedMcpServers` and `missingMcpHosts` return the same result for a Codex config that gains an `http_headers` table.
  **Location:** `.bkit/core/engine/checks/tips/detect.ts:395-472`, `:544-615`; `.bkit/core/engine/checks/before/index.ts:123-126`
  **Confidence:** likely
  **Evidence:**
  - `audits/templates/mcp-toolsets.test.ts:208-214` makes exact assertions on `listMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers`.
  - `catalogue.test.ts:841-930` covers the Codex approval tip, but over tables that have no `http_headers`.
- **A header-only Codex sub-table may start creating a server entry.** Today a statement at path length 4 is dropped (`detect.ts:415`), and a section header creates a table only for `[mcp_servers.<name>]` (`parseCodexMcpHeader`, `detect.ts:306`). If Task 2 captures headers through `getOrCreateMcpTable`, a `[mcp_servers.x.http_headers]` with no `[mcp_servers.x]` adds `x` to `listMcpServers` and `codexUnapprovedMcpServers`. Store headers only on a table that already exists, or add a `DONE WHEN` guard test. The group is at the 25-test `TEST FIRST` cap, so the guard cannot be a `TEST FIRST` test.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:463-465` (Task 2 `applyMcpAssignment` / `parseCodexMcpTables` updates)
  **Confidence:** possible
  **Evidence:** `.bkit/core/engine/checks/tips/detect.ts:303-310` and `:415-416`.
- **The `.codex/hooks.json` drift check is not gated on a bkit Codex install.**
  - **The gap:** the JSON drift loop runs for every consumer whatever `modules` it installed (`checks/before/index.ts:123-126`). A consumer who keeps their own Codex hooks and never ran `--codex` gets `tier2-json-drift` on every install, check and doctor run.
  - **Why it misleads:** the action text tells them to "Run `pnpm bkit install`" (`checks/before/files.ts:204-205`). A bare install errors without a module flag, and `--codex` would add bkit's hooks they did not ask for. It is advisory only, so the exit code is unchanged.
  - **Precedent:** the same pattern already exists for `.claude/settings.json` and `.cursor/hooks.json`.
  - **Fix:** add a Derived Test Matrix row and Edge Case for "consumer-owned `.codex/hooks.json`, no bkit Codex install", and record the chosen behaviour.
  - **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:87-88` (Edge Cases), `:512-513` (Task 4)
  - **Confidence:** likely
  - **Evidence:** `.bkit/core/engine/checks/before/index.ts:123-126` (no module gate); `.bkit/core/engine/checks/before/files.ts:177-207`.
- **The `gh-mcp` tip text change has no assertion.** Matrix row "The `gh-mcp` tip stays quiet for an OpenCode-only `github` server with the token set" checks `fires` only. The existing catalogue tests check structure only: non-empty fields, template paths, and that `§` pointers resolve. So nothing catches the `ask` and `steps` text still naming only `.mcp.json` / `.cursor/mcp.json`. Fold a text assertion into that planned catalogue test so the group stays at the cap, for example "names `.opencode/opencode.json` and `.codex/config.toml`".
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:106`, `:439`, `:450`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/tips/catalogue.ts:382,384`; `.bkit/core/engine/checks/tips/catalogue.test.ts:76-171`, `:206-227`.
- **The Breaking Changes row misstates the `GEMINI.md` exit-code change.** The owner confirms this section, so the wording should be right.
  - Drift in the `GEMINI.md` managed block already makes `bkit check` exit 1 today, because the dry-run counts the block repair as a write. Only the `Detect:` explanation is new.
  - A `GEMINI.md` with no markers also gets an append write, so `bkit check` exits 1 there both before and after this change. The Edge Case at line 89 is right only about the advisory.
  - Reword line 153 to "drift in the `GEMINI.md` block already made `bkit check` exit 1; it is now explained".
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:153`, `:89`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/write.ts:1182-1203` (append write without markers) and `:1207-1214` (block update write); `.bkit/core/engine/install/managed-block.ts:261-263` (returns true whenever the content differs).
- **Two of the plan's code references are off.**
  - The JSON drift loop is at `checks/before/index.ts:123-126`, not 121-125.
  - `checks/after/` does not import `checks/tips/detect.ts` today. It imports `../tips/index.js` (`checks/after/index.ts:58`), and `catalogue.ts` imports `auth.ts` and `github.ts` (`catalogue.ts:40-41`). Tasks 1 and 3 add the first direct `detect.ts` imports to `auth.ts` and `github.ts`. The dependency direction already exists and `detect.ts` imports nothing from `checks/after/`, so there is no cycle, but the `docs/architecture.md` row should say so.
  **Location:** `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md:17`, `:369`, `:404`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/before/index.ts:121-126`; `.bkit/core/engine/checks/tips/detect.ts:7-14`; `.bkit/core/engine/checks/after/auth.ts:4-10`; `.bkit/core/engine/checks/after/github.ts:5-15`.

## OUT OF SCOPE

- **`tracker-setup-github` action text.** It still names only `.mcp.json` and `.cursor/mcp.json` (`checks/after/github.ts:103`). It is already in the plan's `Suggested Scope Expansion` as an owner decision.
- **Antigravity global path in `trackers.md`.** `.bkit/core/.bkit/trackers.md:260` names the user-global Antigravity config for the board-sync header, while the checks read only repo-local plugin config. The plan keeps this for item 8.
- **`CLAUDE.md` text-drift check is a no-op.** `CLAUDE.md` is in `MARKERED_TEXT_DRIFT_PATHS`, but `.bkit/shared/CLAUDE.md` has no `bkit:start` markers, so it is never checked. This is not touched by this plan; it belongs in a separate issue.
- **Host gating for every JSON drift path.** Gating `.claude/settings.json`, `.cursor/hooks.json` and the new Codex file on the installed host is wider than #1041.
