Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

No design artifact exists (the plan has no parent design), so step 7 design-coverage does not apply. No database, schema, access policy, endpoint, event or queue is touched. The package exports only `dist/cli.js`, so every changed name is engine-internal.

- **Task 1 (one list, shared prune and find):**
  - Files: `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/install/write.test.ts`, `docs/migrations.md`.
  - Symbols: `RetiredSettingsEntry` and `RetiredSettingsFinding` (gain `key`); `RETIRED_SETTINGS_ENTRIES` (+58 OpenCode rows); `REGISTERED_RETIRED_ENTRIES` (object-identity `Set`, `write.ts:640-642`); `assertRetirableEntry` (`write.ts:649-655`); `findRetiredSettingsEntries` (`write.ts:684-720`); `pruneRetiredSettingsEntries` (`write.ts:807-832`, gains `template`); `writeTier2JsonContained` (`write.ts:848-915`). Deleted: `RETIRED_OPENCODE_BASH_ENTRIES` (`write.ts:485-540`), `RETIRED_OPENCODE_PERMISSION_ENTRIES` (`write.ts:547-552`), `pruneRetiredPermissionMap` and `pruneRetiredOpencodeBashEntries` (`opencode.ts:473-509`).
  - Consumers: `writeTier2JsonContained` is shared by `claude.ts:182-190`, `cursor.ts:106`, `codex.ts:192`, `antigravity.ts:175` and `:200`, and `upgrade.ts:368-376`. `reconcileOpencodeJson` (`opencode.ts:375`) is called at `opencode.ts:574`, `upgrade.ts:366` and `upgrade.ts:827`. The deleted symbols are referenced only in `opencode.ts`, `write.ts`, `dist/` and prose ledgers (`docs/decisions.jsonl`, `docs/knowledge.jsonl`, `docs/migrations.md`). No test file imports them.
  - Data read: the rendered OpenCode template, which today generates several retired keys with another value (`shell-permissions.ts:323-333`).
- **Task 2 (OpenCode reporting):**
  - Files: `write.ts`, `opencode.ts`, `upgrade.ts`, `opencode.integration.test.ts`, `upgrade.integration.test.ts`.
  - Symbols: `reportRetiredSettingsEntries` (`write.ts:729-761`, exported, dedupes by `value` at `:736`); `keepRemovedGrantAdvice` (`write.ts:770-804`); `reconcileOpencodeJson` (gains `options`, and its 20+ four-argument test calls stay valid); `runOpencodeModule` (`opencode.ts:546-579`).
  - Downstream reader: the advisory pipeline. `bkit check` is install in dry-run mode, and `install.ts:559` sends `ctx.advisories` through `runPostInstallCheck`, which runs `dedupeById` (`checks/after/index.ts:533`, `checks/before/index.ts:68-75`) before `formatChecklist` and `writeAdvisoriesArtifact` (`.bkit/advisories.md`).
- **Task 3 (moved-hook reporting and five-host proof):**
  - Files: `write.ts`, `write.test.ts`, `upgrade.integration.test.ts`.
  - Symbols: `pruneMovedBkitHooks` (`write.ts:309-390`, prior `Object.hasOwn` fix at `:385`); `mergeManagedJson` (`write.ts:397`, no collector); `writeTier2JsonContained`; `reportRetiredSettingsEntries`.
  - Hooks files reached: `.claude/settings.json` hooks, `.cursor/hooks.json`, `.codex/hooks.json` and `.agents/plugins/bkit/hooks.json`, all `format: "json"` (`manifest.ts:168`, `:373`, `:466`, `:517`). A legacy `.codex/hooks.json` holding moved `bkit-rules.cjs` hooks is seeded at `upgrade.integration.test.ts:3384-3441`.
- **Task 4 (docs, mirrors, rebuild):**
  - Files: `.bkit/core/.bkit/install.md:233` (mirror `.bkit/install.md`), `docs/migrations.md` rows `:22` and `:53`, `docs/testing.md`, and `dist/install/write.js`, `dist/install/modules/opencode.js`, `dist/commands/install/upgrade.js`.
  - It changes no code surface of its own.

## CRITICAL

- **`bkit check` keeps only the first `retired-settings-entry` advisory, so one advisory per file never reaches the output.** `runPostInstallCheck` dedupes `ctx.advisories` by `id` before the checklist and `.bkit/advisories.md` are written. With Claude, OpenCode and Antigravity each pushing an advisory with the same id, only the first survives, and the Claude module runs first. So Task 3's TEST FIRST `check over five installed hosts names each file holding a retired entry and exits 1` stays red after Tasks 1-3 land, and the Process Sketch's "one `retired-settings-entry` advisory per file" cannot happen. No task touches the dedupe. Fix: have the reporter add each file to one shared `retired-settings-entry` finding already in `advisories` (one advisory naming every file), or give a task the change that keeps per-file findings; then align the Process Sketch, Concrete Example step 1 and Task 2 `DONE WHEN`. (plan edit)
  **Location:** `.bkit/core/engine/checks/after/index.ts:533`
  **Confidence:** likely
  **Evidence:** `checks/after/index.ts:531-533` (`const dedupedPreflight = dedupeById(preflightAdvisories);`); `checks/before/index.ts:67-75` (first occurrence wins); `commands/install/install.ts:553-582` (Phase 3 runs for check too and feeds `formatChecklist` / `writeAdvisoriesArtifact`); `install/modules/index.ts:289-293` (module map, `claude` first); plan Task 3 `TEST FIRST` item 3 and Process Sketch line 76.

- **The existing report dedupes findings by `value`, so every retired OpenCode key with the same value collapses into one name.** `reportRetiredSettingsEntries` builds `new Map(found.retired.map((e) => [e.value, e]))`. For map-key findings, `value` holds the retired value (plan: `"<key>": "<value>"`, `RetiredSettingsFinding` only gains an optional `key`), so the 46 `"ask"` keys report as one and the 9 `"deny"` keys as one. Every key is still removed, but the `bkit check` advisory and the `removed` lines name only the last key of each value, which breaks Success Criterion "one output line names each removed entry". Task 2's UPDATE line does not mention the dedupe key. No planned test seeds two retired keys with the same value: Task 2 TEST FIRST names `curl *` only, and the five-host cases seed one OpenCode key. Fix: Task 2 dedupes on file, path, key and value (keeping `a retired value held twice is named once`, `write.test.ts:1981-1994`), and `a real run names each key it removed` plus the advisory case seed `curl *` and `wget *` (both `"ask"`) and assert one line and one advisory name each. (plan edit)
  **Location:** `.bkit/core/engine/install/write.ts:736`
  **Confidence:** likely
  **Evidence:** `write.ts:736`, `:742`, `:747-753`; `write.ts:488-534` (46 keys mapped to `"ask"`), `:537-539` (9 to `"deny"`); plan line 355 and Task 2 UPDATE line 490; Task 2 TEST FIRST items 1-2.

- **Template-shipped OpenCode keys that hold another value would be warned about as "edited" on every `bkit upgrade`.** The rendered OpenCode template generates `git * --no-verify`, `git * --no-verify *`, `git commit -n*`, `git commit * -n`, `git commit * -n *`, `sudo *`, `doas *` and `gh repo delete*` as `"deny"` (`appendOpencodeDenyEntries`). The same keys are retired rows with the value `"ask"`. Task 1 tells `findRetiredSettingsEntries` that "a key held with another value is `edited`", with no template exception. Today's array rule skips template-shipped items only after the exact-match branch and only for arrays (`write.ts:707-712`). So every current OpenCode install would get about 8 kept-key warnings per upgrade about rows bkit itself wrote, and a v6.2.0 `"sudo *": "ask"` would be reported `removed` although the prune skips it and the merge overwrites it. The Process Sketch says such a key is "neither removed nor reported". TEST FIRST item 2's failure signal checks only the prune. Fix: the find UPDATE line skips a key the rendered template holds at that path, on both the retired and the edited branch, and TEST FIRST item 2 seeds `"sudo *": "deny"` against the real `renderOpencodeJson` output and asserts empty `retired` and `edited`. (plan edit)
  **Location:** `.bkit/core/engine/install/write.ts:707-716`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/shell-permissions.ts:322-333`; dogfood `.opencode/opencode.json:63-73` holds `"git * --no-verify": "deny"`, `"git commit -n*": "deny"`, `"sudo *": "deny"`, `"doas *": "deny"`, `"gh repo delete*": "deny"`; `write.ts:488-534` lists them as `"ask"`; plan Task 1 UPDATE line 466, Process Sketch line 80, Task 1 TEST FIRST item 2.

- **A moved `bkit-*` hook in `.claude/settings.json` would print the Claude grant-keeping advice, and no matrix row covers that file.** Task 2 runs `keepRemovedGrantAdvice` for any `.claude/settings.json` report. Task 3 then adds moved-hook findings to the same retired list. `keepRemovedGrantAdvice` sends any finding without an MCP server to "to keep a removed grant for yourself, add it to your personal .claude/settings.local.json", so a moved hook in Claude settings is described as a permission grant. Breaking Changes says the hooks in `.claude/settings.json` now get the advisory, yet every moved-hook matrix row (12-16) uses a generic file or Antigravity. Fix: Task 3 passes only list (grant) findings to `keepRemovedGrantAdvice`, and adds a Unit matrix row plus a `write.test.ts` case for a moved hook in `.claude/settings.json` that asserts the removed line and no `settings.local.json` advice. (plan edit)
  **Location:** `.bkit/core/engine/install/write.ts:754`
  **Confidence:** likely
  **Evidence:** `write.ts:754` and `:778-793`; `.bkit/shared/.claude/settings.json:24-75` (bkit hooks under `SessionStart`, `PreToolUse`, `PreCompact`); plan Breaking Changes line 153, Task 2 UPDATE line 490, Task 3 UPDATE line 514, Derived Test Matrix rows 12-16.

## OPTIONAL

- **High-risk shared utility: `writeTier2JsonContained` serves five host modules and upgrade.** Task 1 changes its prune input and Task 3 its reporting for Claude, Cursor, Codex, Antigravity and upgrade at once. Naming the full `write.test.ts`, `claude.integration.test.ts` and `#1117` suites in Task 1 and Task 3 `DONE WHEN` would make a regression on any host a named failure.
  **Location:** `.bkit/core/engine/install/write.ts:848-915`
  **Confidence:** likely
  **Evidence:** callers `claude.ts:182-190`, `cursor.ts:106`, `codex.ts:192`, `antigravity.ts:175`, `:200`, `upgrade.ts:368-376`.
- **Security guard: "a row's identity includes its `key`" invites a rewrite that would loosen `assertRetirableEntry`.** `REGISTERED_RETIRED_ENTRIES` is an object-identity `Set`, so adding `key` needs no change, and `throws on an injected map-key row the list does not register` already passes once the type allows `key`. A value-keyed rewrite would let an injected copy of a registered `deny` row pass. State that the set stays object-identity, and name `does not remove a deny rule named by an injected retired list` in Task 1 `DONE WHEN`.
  **Location:** `.bkit/core/engine/install/write.ts:640-655`
  **Confidence:** likely
  **Evidence:** `write.ts:640-642`, `:650`; `write.test.ts:1720-1729`; plan Task 1 UPDATE lines 463-464.
- **The edited warning wording is array-only.** `write.ts:756-759` prints "starts like the retired entry … bkit removes exact matches only", which does not describe a map key held with another value. Task 2 UPDATE could name the map-key wording, and its TEST FIRST item 3 could assert it.
  **Location:** `.bkit/core/engine/install/write.ts:756-759`
  **Confidence:** likely
  **Evidence:** `write.ts:756-759`; plan Task 2 UPDATE line 490.
- **The moved-hook finding names one target event, but a bkit hook file can run under several.** `bkit-readguard.cjs` runs under both `PreToolUse` and `PreCompact` in the Claude template. Task 3 could say whether the finding lists every target event.
  **Location:** `.bkit/core/engine/install/write.ts:313-345`
  **Confidence:** likely
  **Evidence:** `.bkit/shared/.claude/settings.json:39-75`; plan line 354.
- **Moved-hook reporting on `.codex/hooks.json` has no test, though legacy installs hold moved hooks there.** The `#1117` codex case seeds `bkit-rules.cjs` under `PreToolUse` and runs unchanged. An assertion that its upgrade output names the moved hook would cover that file. It also contradicts the Out of Scope claim that `.codex/hooks.json` "never had a retired bkit entry"; that is a factual note for the owner, not a scope change.
  **Location:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts:3384-3441`
  **Confidence:** likely
  **Evidence:** seeded legacy `.codex/hooks.json`; plan Out of Scope line 228, Breaking Changes line 153.
- **The `retired settings list — docs/migrations.md` lookup by key needs the file and key on one row.** `l.includes(key)` on short keys (`*`, `sudo *`) first hits the purpose box (`docs/migrations.md:4`) or a Claude row (`:53`). It fails red rather than passing falsely, but the Task 1 UPDATE line could name the match rule.
  **Location:** `.bkit/core/engine/install/write.test.ts:2029-2034`
  **Confidence:** likely
  **Evidence:** `write.test.ts:2030`; `docs/migrations.md:4`, `:53`, `:55`.
- **An active knowledge row names a constant this plan deletes.** Row `changed-generated-shell-permission-rows-linger-as-consumer-rows` names `RETIRED_OPENCODE_BASH_ENTRIES` in its root cause; the plan lists `docs/knowledge.jsonl` as "None". A superseding row naming `RETIRED_SETTINGS_ENTRIES` keeps it current.
  **Location:** `docs/knowledge.jsonl`
  **Confidence:** likely
  **Evidence:** `related-knowledge.md:3589`; plan Documentation Updates line 431.
- **`liveList` filters retired rows by `value`.** `write.ts:892` drops a row whose `value` is in `derivedKeep`. For map rows `value` is `"ask"` / `"deny"`, which no derived Claude allow equals today. Filtering by file first keeps it from matching by accident later.
  **Location:** `.bkit/core/engine/install/write.ts:892`
  **Confidence:** possible
  **Evidence:** `write.ts:892`.

- **Evidence gaps in this review.** No command was run in this review (no shell), so every finding comes from reading code, not from an observed test run. The module dispatch order behind "Claude first" was read from the module map (`install/modules/index.ts:289-293`), not from the dispatch loop. Whether `node dist/cli.js check` passes in this repo after Task 4's upgrade (Task 4 `DONE WHEN`) was not checked.

## OUT OF SCOPE

- Deferral `381-opencode-bash-grants-never-revoked` (TRIAGED): derived OpenCode `curl` / `wget` allow globs are never revoked when an allowed-domains entry is dropped. It touches the same `permission.bash` map, but derived rows are not on a fixed list, so the one list cannot cover them; it stays a separate follow-up.
- A test that pins no retired row against the rendered Claude and OpenCode templates (not just the raw `.bkit/shared/.claude/settings.json`) would show when a generator starts shipping a retired value again.
