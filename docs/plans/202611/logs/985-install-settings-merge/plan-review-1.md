Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **`bkit check` keeps only one `retired-settings-entry` advisory, so the per-file reporting the plan promises cannot appear.** `runPostInstallCheck` drops every module advisory whose `id` it has already seen, so when `.claude/settings.json`, `.opencode/opencode.json` and `.agents/plugins/bkit/hooks.json` each push a `retired-settings-entry` advisory, the checklist and `.bkit/advisories.md` show only the first one. No task changes this, so Task 3's five-host `check` test cannot pass, and Process Sketch line 1, Concrete Example step 1 and the first Breaking Changes bullet describe output the build will not produce. Fix in the plan, choosing one of two routes: have `reportRetiredSettingsEntries` add the file's entries to an advisory with that id already in the `advisories` list (one advisory naming every file), and reword the three plan passages to match; or add a task step that changes the dedupe in `.bkit/core/engine/checks/after/index.ts`, and list that file under Sensitive-file changes. The first route touches no shared check path (`Decision order` step 5), but its wording change sits in the Acceptance Scenario, which is the owner's to confirm. (plan edit)
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md:76`, `:93`, `:153`, `:522` (Task 3 `TEST FIRST`)
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/after/index.ts:533` (`dedupeById(preflightAdvisories)`, fed `ctx.advisories` at `.bkit/core/engine/commands/install/install.ts:559`); `.bkit/core/engine/checks/before/index.ts:68-75` (`dedupeById` keeps the first finding per `id`); every host module pushes into the same `ctx.advisories` (`.bkit/core/engine/install/modules/claude.ts:187`, `antigravity.ts:175`, `antigravity.ts:200`, and `runOpencodeModule` once Task 2 lands).

- **Task 1 never tells `findRetiredSettingsEntries` to skip a retired key that the rendered template ships, so seven shipped OpenCode rules would be reported as edited on every upgrade.** The plan's edge case, Process Sketch line 5 and decision row `985-retired-entry-shipped-by-template-is-kept` all say such a key is neither pruned nor reported. Task 1's `findRetiredSettingsEntries` line says only "a key held with another value is `edited`", and the one planned test for the shipped case fails only when the prune removes the key. The rendered OpenCode config ships `sudo *`, `doas *`, `git * --no-verify`, `git * --no-verify *`, `git commit -n*`, `git commit * -n` and `git commit * -n *` as `"deny"`, and the retired list holds the same keys as `"ask"`. A build that follows the task line literally reports all seven as edited, and `bkit upgrade` then warns about bkit's own deny rules on every run in every OpenCode project. Fix in the plan: Task 1's `findRetiredSettingsEntries` line names the template skip for both `retired` and `edited`, and `keeps a retired member or key the rendered template still ships` (or a new test) asserts that a held `"sudo *": "deny"`, which the template also ships, gives no `retired` and no `edited` finding. (plan edit)
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md:466` (Task 1 `findRetiredSettingsEntries` line), `:479` (`TEST FIRST`), `:80`, `:104`
  **Confidence:** likely
  **Evidence:** `.opencode/opencode.json:63-69` (rendered output: `"git * --no-verify": "deny"` through `"doas *": "deny"`); `.bkit/core/engine/install/write.ts:488-489` and `:526-530` (the same keys retired as `"ask"`); `.bkit/core/engine/install/modules/opencode.ts:481` (today's prune skips a shipped key and reports nothing); decision row `1006-settings-rows-generated-from-hook-tables` (every install generates these deny keys).

- **The plan says any future retirement on any host takes one list row, but a list row cannot name a hook entry.** A list row matches a string in an array or a key in a map. A hooks file (`.cursor/hooks.json`, `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, and the hooks in `.claude/settings.json`) holds hook groups, which are objects. The moved-hook rule strips a `bkit-*` hook only while the template still runs that file under another event. So a `bkit-*` hook that a release removes outright stays in every project, and no task, row shape or open question covers it. The owner's 2026-12-19 change asks that "retiring any future shipped entry on any host is a one-row addition". The ACTIVE owner-accepted decision `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` says a hook group for a deleted hook file needs its own migration. The plan should ask the owner which one holds, with two options: a hook-command row shape that strips a matching hook from its group, reusing the group filter in `pruneMovedBkitHooks`; or keep decision 787 and record the limit. Until the owner answers, the plan should correct the claims in Context line 34, in the first Out of Scope row and in the remediation of deferral row `985-install-settings-merge-speculative-host-pruning-dropped`. The same gap leaves Q1 option B with no runbook path: Task 1's prune matches strings only, so a `{ file, path: "hooks.PreToolUse", value: <command> }` row would match nothing. (plan edit)
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md:34`, `:192-196` (Q1), `:228` (Out of Scope row 1)
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/write.ts:466-473` (`value: string`, "The exact string the release shipped"), `:823` (`child.includes(entry.value)`), `:330` and `:343` (`pruneMovedBkitHooks` acts only on files in `allTemplateHookFiles`), `:264-270` (`mergeManagedList` keeps a group with no template command as the person's); `.bkit/core/engine/install/write.test.ts:2058-2066` (Cursor `hooks.sessionStart` is an array of groups); `related-decisions.md` row `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` (status ACTIVE, "accepted by owner"); `plan-input-1.md` § Issue comment 2026-12-18T23:37:19 § Changed items.

## OPTIONAL

- **The report merges findings that share a value, so a run that removes many OpenCode keys names only one of them.** `reportRetiredSettingsEntries` drops duplicates by `value` alone. Every retired OpenCode bash key holds `"ask"` or `"deny"`, so 46 removed `"ask"` keys would print one line. Task 2's `reportRetiredSettingsEntries` line should give the duplicate check `path` plus `key` (or `value` for an array member), and `a real run names each key it removed` should seed two keys with the same value and check that both are named. Today's test seeds only `curl *`, so the merge stays hidden.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md:490`, `:500`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/write.ts:736` (`new Map(found.retired.map((e) => [e.value, e]))`); `.bkit/core/engine/install/write.ts:488-552` (OpenCode values are `"ask"` / `"deny"`).

- **A moved hook in `.claude/settings.json` would get the advice for removed grants.** Task 2 runs `keepRemovedGrantAdvice` for every finding in `.claude/settings.json`, and Task 3 sends moved-hook findings through the same report. Upgrade output would then tell the person to keep a moved bkit hook in `.claude/settings.local.json` or the `mcp-servers` block. Task 2 or Task 3 should limit the advice to `permissions.allow` findings, and Task 3's `a real run names the moved bkit hook...` should check that no keep-advice line is printed.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md:490`, `:513-514`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/write.ts:754` (advice for every `retired` finding), `:764-769` (advice text about grants and `mcp-servers`).

- **Looking up a `docs/migrations.md` row by key alone can land on the wrong row.** The existing test takes the first line containing the entry's value. Keys such as `*` and `git push*` also appear in earlier rows (the moved-hooks row, the Claude asks rows). The test would then check a row that does not name `.opencode/opencode.json`, and Task 1's DONE WHEN fails for a reason that has nothing to do with the change. Task 1's `write.test.ts` line should say the lookup matches the key and `.opencode/opencode.json` on the same line, or matches inside the OpenCode row only.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md:474`, `:476`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/write.test.ts:2022` (`retired settings list — docs/migrations.md`, first line with `l.includes(entry.value)`); `docs/migrations.md` rows 21-22 and 54-55.

- **A knowledge row goes stale, but the plan says knowledge needs no change.** The ACTIVE row `changed-generated-shell-permission-rows-linger-as-consumer-rows` names `RETIRED_OPENCODE_BASH_ENTRIES`, which Task 1 deletes. The plan should record the change so that the row's fix points at `RETIRED_SETTINGS_ENTRIES` (doc sync, or a plan-time ledger update listed on the `**Ledger rows:**` line), instead of `None.`
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md:306`, `:431`
  **Confidence:** likely
  **Evidence:** `docs/knowledge.jsonl` (1 row names `RETIRED_OPENCODE_BASH_ENTRIES`); `related-knowledge.md` row `changed-generated-shell-permission-rows-linger-as-consumer-rows`.

- **Task 4 leaves the `docs/testing.md` row for the upgrade tests unchanged, though Tasks 2 and 3 add cases there.** The `upgrade.test.ts` / `upgrade.integration.test.ts` row already describes the #985 upgrade behaviour (removed grants, dry-run `would remove` lines, the check exit code). Task 4 updates only the `write.test.ts`, `claude.integration.test.ts` and OpenCode-coverage rows. Add the upgrade row, covering the two-provider case and the five-host check and upgrade cases.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md:533`
  **Confidence:** likely
  **Evidence:** `docs/testing.md:929`; Task 2 and Task 3 `UPDATE` lines for `.bkit/core/engine/commands/install/upgrade.integration.test.ts` (`plan-v1-draft.md:495`, `:516`).

- **The plan says it is the one mechanism, but it never mentions the fourth removal path in `claude.ts`.** `enrichClaudeSettingsAllows` removes derived Claude grants by provenance (`.bkit/version` `claudeAllowDerived`) and reports `derived-grants-pruned`. That path is right to stay separate, because derived grants are not shipped entries. Context line 34 should name it beside the `.mcp.json` exclusion, so a builder does not fold it in or report it twice.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md:34`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/modules/claude.ts:305-349` (`enrichClaudeSettingsAllows`, advisory push at `:336-337`).

- **An agent decision row records answers that are still open questions for the owner.** `985-one-retired-entry-list-for-every-host-settings-file` (decided by agent, step 5) states that the moved-hook rule reports through the same channel (Q1 option A) and that any future retirement is one list row. Q1 is still open in the plan, and the one-row claim is the subject of the third CRITICAL finding. Narrow the row to the list consolidation, and record Q1's answer once the owner gives it.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/related-decisions.md:24179`
  **Confidence:** likely
  **Evidence:** `related-decisions.md:24178-24184`; `plan-v1-draft.md:192-196` (Q1 open with `Default if unanswered`).

- **The related-issue cross-check could not run, so step 10 is inconclusive, not clean.** `plan-related-issues.md` holds only "Search unavailable.", and the GitHub MCP returned HTTP 401 (credential expired) in this session. An open blocker or prerequisite issue for #985 may exist unseen. Re-run the related-issue search before Gate 1.
  **Location:** `docs/plans/202611/logs/985-install-settings-merge/plan-related-issues.md`
  **Confidence:** proven
  **Evidence:** `plan-related-issues.md` content; GitHub MCP connection error `AUTH_HEADER_REJECTED` in this session.

## OUT OF SCOPE

None

## SUGGESTED SCOPE EXPANSION

- `381-opencode-bash-grants-never-revoked` (`docs/deferrals.jsonl`, TRIAGED, MEDIUM, own-cycle): bkit never revokes OpenCode `curl *<d>*` / `wget *<d>*` allow keys. It touches the same `permission.bash` map and the same prune path that Task 1 rewrites, but the keys are generated per domain, not a fixed list. Keep it separate unless the owner folds it in. The plan's Suggested Scope Expansion does not list it.
- `claude-opencode-deny-misses-force-flag-after-two-short-flags` (`docs/failures.jsonl`, OPEN, LOW): the generated deny rows in `.claude/settings.json` and `.opencode/opencode.json` miss `git push -uvf`. Same files, different mechanism (row generation, not retirement). Keep it separate.
- The plan's own six candidates (deferrals `1019-...-write-ts-528`, `985-...-write-ts-366`, `...-895`, `1117-...-write-ts-860`, the capability-rule follow-up, #1185) are listed correctly as candidates. No change.
