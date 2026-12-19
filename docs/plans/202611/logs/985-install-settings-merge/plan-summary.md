Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 3 deferral(s) from this run remain open

## Decisions Taken Without You

- `985-one-retired-entry-list-for-every-host-settings-file`. Decided by step 5.
- `985-retired-entry-shipped-by-template-is-kept`. Decided by step 2.
- `985-retired-map-key-with-changed-value-is-edited`. Decided by step 2.
- `985-retired-entries-share-one-check-advisory`. Decided by step 5.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/related-deferrals.md`, `docs/plans/202611/logs/985-install-settings-merge/related-failures.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-related-issues.md` |
| plan-review | CONCERNS | 7 | 1 | `docs/plans/202611/logs/985-install-settings-merge/plan-review-1.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-review-2.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/plan-v2-reviewed.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202611/logs/985-install-settings-merge/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/plan-v1-draft.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202611/logs/985-install-settings-merge/related-deferrals.md`, `docs/plans/202611/logs/985-install-settings-merge/related-failures.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202611/logs/985-install-settings-merge/plan-review-1.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-review-2.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202611/logs/985-install-settings-merge/plan-v2-reviewed.md`, `docs/plans/202611/logs/985-install-settings-merge/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a release retires a shipped grant, `bkit upgrade` removes it from a project's settings, and leaves the person's own entries alone. A grant bkit cannot safely remove is named in the upgrade output with the line to delete.

### Success Criteria

- A test seeds a settings file holding a grant bkit shipped in an earlier release and that the current template drops; after upgrade it is gone, and a person-added entry beside it is untouched.
- The list of retired grants is registered in `docs/migrations.md` (§ Migrations), per its rules.
- `bkit check` reports a retired grant that is still present.
- **Unify existing retired-entry pruners + `bkit check` reporting:** consolidate the three retired-entry paths that already exist on `dev` — `RETIRED_SETTINGS_ENTRIES` (`.claude/settings.json`), `RETIRED_OPENCODE_BASH_ENTRIES` (`.opencode/opencode.json`), and Antigravity's `.agents/plugins/bkit/hooks.json` prune — into one clean, extensible mechanism with uniform `bkit check` reporting (`retired-settings-entry`), so retiring any future shipped entry on any host is a one-row addition.

### Process Sketch

- **WHEN** `bkit check` runs over a project whose Claude settings, OpenCode config or a host hooks file holds a retired entry **→ THEN** it exits 1 and lists one `retired-settings-entry` advisory that names each file and each retired entry in it.
- **WHEN** `bkit upgrade` runs over the same project **→ THEN** each retired entry is removed, one output line names each removed entry and its file, and the person's own entries stay byte for byte.
- **WHEN** `bkit check` runs again after the upgrade **→ THEN** no `retired-settings-entry` advisory appears and the files report no drift.
- **IF** a retired entry was edited by the person (a Claude look-alike, or an OpenCode key whose value changed) **→ THEN** it is kept, and only `bkit upgrade` warns about it, once per run.
- **IF** the rendered template still ships the retired member or key at that path **→ THEN** it is neither removed nor reported.
- **IF** `bkit upgrade --dry-run` reconciles `.opencode/opencode.json` for a second installed OpenCode provider **→ THEN** each retired key is still named once.

### Concrete Example

**Setup:** A developer upgrades a project that installed bkit `v6.2.0` with `--claude --opencode=openrouter --antigravity`. Before the upgrade:

- `.claude/settings.json` `permissions.ask` holds `Bash(sudo:*)` (shipped by `v6.2.0`, retired) and `Bash(my-deploy:*)` (their own).
- `.opencode/opencode.json` `permission.bash` holds `"curl *": "ask"` (shipped by `v6.2.0`, retired) and `"my-deploy *": "ask"` (their own).
- `.agents/plugins/bkit/hooks.json` `hooks.PreToolUse` holds the `bkit-rules.cjs` hook that the template now runs under `hooks.SessionStart`, plus their own `node scripts/consumer-audit.cjs` hook.

**Steps:**

1. Developer runs `bkit check` → it exits 1; the checklist holds one `retired-settings-entry` advisory that names `.claude/settings.json` (`"Bash(sudo:*)" (permissions.ask)`), `.opencode/opencode.json` (`"curl *": "ask" (permission.bash)`) and `.agents/plugins/bkit/hooks.json` (the `bkit-rules.cjs` command under `hooks.PreToolUse`).
2. Developer runs `bkit upgrade` → it prints one `removed` line per entry, naming the file, the path and the entry, then for `.claude/settings.json` once how to keep a removed grant.
3. Developer runs `bkit check` again → no `retired-settings-entry` advisory, and none of the three files is drift.

**Outcome:** The three retired entries are gone; `Bash(my-deploy:*)`, `"my-deploy *": "ask"` and the `consumer-audit.cjs` hook are unchanged.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The rendered template still ships the retired member or key at the same path | Not pruned and not reported; the merge sets the shipped value. |
| An OpenCode retired key whose value the person changed (`"curl *": "deny"`) | Kept; `bkit upgrade` warns once that it differs from the retired value; `bkit check` and `bkit install` say nothing about it. |
| A Claude entry that only starts like a retired entry | Kept; `bkit upgrade` warns once (unchanged behaviour). |
| The file already holds the whole template (contained) | The retired entry is still removed, and key and entry order stay as they are. |
| Dry run (`bkit check`, `bkit upgrade --dry-run`) | The same write is recorded and the file is untouched; `bkit check` gets one `retired-settings-entry` advisory naming every file, `upgrade --dry-run` prints `would remove` lines. |
| Several retired OpenCode keys hold the same value (`"curl *": "ask"`, `"wget *": "ask"`) | Each key is removed and named in its own line and in the advisory; none is merged into another. |
| A moved `bkit-*` hook in `.claude/settings.json` | Removed and named with its old event; no advice about keeping a removed grant is printed. |
| A second run after the upgrade | Writes nothing and reports nothing. |
| `bkit upgrade --dry-run` with two OpenCode providers installed | Each retired key is named once, not once per provider pass. |
| A value bkit derives into the file (a Claude `mcp-servers` wildcard) | Kept and not reported (unchanged behaviour). |
| A caller-supplied list names a path other than `permissions.allow` with an unregistered entry | Throws and removes nothing (unchanged guard). |
| A consumer hook in the same group as a moved `bkit-*` hook | The consumer hook stays and is not reported; an emptied group is dropped. |
| A retired OpenCode key holding an object or another non-matching value | Kept; only an exact value match is removed. |
| The destination file is malformed JSON | The existing refusal applies; nothing is written or reported. |
| The destination file is absent (first install) | The template is written as is; nothing is reported. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Does the moved-hook cleanup become list rows?** The Antigravity cleanup works by rule, not by list: when the template runs a bkit hook under a different event, bkit strips the old copy from the event it left. It needs no row when a hook moves, and it already covers every host's hooks file. The question is whether the one mechanism keeps that rule (and only shares its reporting with the list), or replaces it with one list row per moved hook. This decides how to read the owner's scope item "one clean, extensible mechanism", so it is the owner's to answer.
  - A) Keep the rule inside the one mechanism, and report what it strips through the same `retired-settings-entry` advisory and output lines — no row to forget when a hook moves; the mechanism has two inputs (the list and the template), not one.
  - B) Replace the rule with list rows (`{ file, path: "hooks.PreToolUse", value: <command> }`) — one input only; every future hook move needs a row and a `docs/migrations.md` row, and a missed row leaves a stale hook that fires twice. It also needs Q3 option A first: today a list row matches a text entry or a map key, so a row naming a hook command matches nothing and B has no runbook path.
  - Recommended: A) — nothing has to be remembered when a hook moves, and it has fewer moving parts once built; the earlier owner-accepted decision already treats the moved-hook rule as a retirement mechanism of its own. `Decision order` step 2 (decision row `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted`, ACTIVE) and step 5. Left open for the owner, because it settles a scope reading.
  - Default if unanswered: the plan assumes A.
- **Q2 — What should the upgrade tell an OpenCode user who wants a removed rule back?** For Claude, the upgrade says once per file how to keep a removed grant (the personal `.claude/settings.local.json`, or the `mcp-servers` block for the whole team). OpenCode has no personal settings file that bkit is known to leave alone and that is known to beat the project's `"*": "allow"` row, so there is no verified route to name.
  - A) Print the `removed` lines only, with no keep route for OpenCode — every retired OpenCode key is a rule bkit retired because the guard plugin now covers it; a person who typed the exact text by hand still sees which line went, and can re-add it with any change, which bkit then keeps.
  - B) Name the person's own OpenCode settings file in their home folder (`~/.config/opencode/opencode.json`) as the personal route — matches Claude's wording; first needs a live check on OpenCode that a user-level `permission.bash` key survives the project's `"*": "allow"` (last match wins), or the advice is wrong.
  - Recommended: A) — it gives no advice that nobody has checked on OpenCode, and it has the fewest moving parts; B stays out until a live check backs it. `Decision order` step 1 (`Verify symbols first`) and step 5. Left open for the orchestrator.
  - Default if unanswered: the plan assumes A.
- **Q3 — How does bkit take back a bkit hook that a release removes outright?** The owner's 2026-12-19 item asks that retiring any future shipped entry on any host be a one-row addition. A list row names a text entry in a list or a key in a map. A hook sits inside a hook group, which is an object, so no list row can name it. The moved-hook rule strips a bkit hook only while the template still runs that hook under another event, so a hook bkit stops shipping altogether stays in every project and keeps running, or fails once its script is gone. An earlier owner-accepted decision says a hook group for a deleted hook file needs its own migration. The two owner statements disagree, so this is the owner's call.
  - A) Add a third row shape for a hook command: the row names the file, the event and the exact command, and the prune strips that hook from its group with the moved-hook rule's group filter (an emptied group is dropped, a person's hooks stay) — meets "one row on any host" for hooks too and makes Q1 option B possible; adds one runbook task (row shape, prune, find and report for hook rows, with its tests) and supersedes decision row `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted`.
  - B) Keep the earlier decision: each hook removed outright gets its own migration, and the plan records the limit — the runbook as written; the "one-row addition on any host" promise then covers settings strings and map keys only, and Success Criterion 4 is not met for hooks.
  - Recommended: A) — a removed bkit hook left in place keeps firing on every matching tool call, which stops runs that should finish unattended, and A meets the owner's newest wording. `Decision order` step 1 sends a conflict between two owner statements to the owner; step 6 (goal `Runs finish unattended`) favours A.
  - Default if unanswered: the plan stops at Gate 1 until you answer — A adds a task and departs from decision row `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted`, while B leaves the owner's newest scope item unmet for hooks, so neither is safe to assume.
- **Assumption [check this first]:** `bkit check` reaches `reconcileOpencodeJson` only through `runOpencodeModule` in dry-run mode with `ctx.advisories` (`check.ts:22`, `opencode.ts:574`) → if wrong, the OpenCode advisory never reaches the `bkit check` checklist, and Task 2 also needs a wiring change in `.bkit/core/engine/commands/install/install.ts`.
- **Assumption [check this first]:** For a map entry, "the rendered template still ships it" means the template holds the same key with any value, exactly as `pruneRetiredPermissionMap` checks today (`opencode.ts:481`); for an array entry it means the same member → if wrong (value-level matching for keys), a retired `"ask"` key the template now generates with another value would be removed and re-added on every run, and `bkit check` would report drift forever.
- **Assumption:** Moving the 58 OpenCode keys into the one list changes no OpenCode pruning result: same keys, same values, same template-key skip → if wrong, the existing `reconcileOpencodeJson — retired permission.bash keys` tests in `.bkit/core/engine/install/modules/opencode.integration.test.ts` go red (Task 1 `DONE WHEN`).
- **Assumption:** The `Narrative` is the issue's `Outcome` word for word, because the issue body uses the idea headings and has no `Narrative` field; the `Success Criteria` are the issue's three criteria plus the owner's 2026-12-19 changed item, word for word → if the owner wants a different contract, the Acceptance Scenario confirmation corrects it before the build.
- **Assumption:** The two edited-entry rules stay per shape: an array member that only starts like a retired value (Claude, unchanged), and a map key held with another value (OpenCode, new) → if wrong, OpenCode look-alike keys (`"curl -s *"`) would also need a warning, which adds noise for glob keys.
- **Assumption:** `bkit check` shows one `retired-settings-entry` advisory per run that names every file, because `runPostInstallCheck` keeps the first advisory per id (`dedupeById`, `.bkit/core/engine/checks/before/index.ts:68-75`, called at `.bkit/core/engine/checks/after/index.ts:533`); `Decision order` step 5, decision row `985-retired-entries-share-one-check-advisory` → if the owner wants one advisory per file, `dedupeById` must change, which is a sensitive `bkit check` file change needing its own approved `Sensitive-file changes` entry and changes the first-wins rule for every other advisory id.
- **Assumption:** The injected map-key guard test `throws on an injected map-key row the list does not register` stays in Task 1 `DONE WHEN`, not `TEST FIRST`: `REGISTERED_RETIRED_ENTRIES` is a `Set` of row objects (`write.ts:640-642`), so an injected row already throws before any code change and the test cannot fail first; the scope check's request to move it into `TEST FIRST` was skipped (`Decision order` step 3) → if wrong (the set compares rows by value), the test belongs in `TEST FIRST`.
- **Assumption:** The legacy `.codex/hooks.json` commands that the `#1117` suite seeds are replaced by the hook-group merge, not stripped by the moved-hook rule: the Codex template still runs `bkit-rules.cjs` and `bkit-readguard.cjs` under `PreToolUse` (`.bkit/shared/.codex/hooks.json`), so the upgrade names no moved hook there; a review request to assert one was skipped (`Decision order` step 3) → if wrong, the `#1117` Codex case needs an assertion that the upgrade names the moved hook.
- **Assumption:** No open issue blocks #985 or must land first. The related-issue search could not run: `plan-related-issues.md` holds only "Search unavailable.", and the GitHub MCP returned HTTP 401 (credential expired) → if wrong, an unseen blocker or prerequisite changes the build order; the search is re-run before Gate 1 (`Pre-Flight` § Core, **Project Context**).

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #985
```

Or, to address the reasons first: `/bkit-plan #985`
