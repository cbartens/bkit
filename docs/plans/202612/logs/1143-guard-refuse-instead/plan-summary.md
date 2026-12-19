Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 6 deferral(s) from this run remain open

## Decisions Taken Without You

- `1143-cursor-approval-mode-allowlist-user-advisory`. Decided by step 3.
- `1143-opencode-v2-permissions-array-read-beside-v1-permission`. Decided by step 3.
- `1143-opencode-no-user-level-mode-alignment-check`. Decided by step 3.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-input-2.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/related-deferrals.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/related-failures.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-related-issues.md` |
| plan-review | CONCERNS | 2 | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-review-1.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-review-2.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-input-2.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/related-deferrals.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/related-failures.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-review-1.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-review-2.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md`, `docs/plans/202612/logs/1143-guard-refuse-instead/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

(#1143 is an idea-shape issue, and its 2026-12-19 scope revision states findings, not a Narrative. Q4 offers a draft for the owner to adopt or rewrite. Once the owner answers Q4, the answer is copied here word for word; no agent fills or confirms this field on the owner's behalf.)

### Success Criteria

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

(The issue's idea-shape `Success criteria` list describes the landed 2026-12-05 build, not this gap. Q4 offers draft criteria. Once the owner answers Q4, the answer is copied here word for word; no agent fills or confirms this field on the owner's behalf.)

### Process Sketch

- **WHEN** the owner runs `bkit check` and the user-level `~/.cursor/cli-config.json` sets `"approvalMode": "allowlist"` **→ THEN** one advisory names the file, the value and the fix (`"unrestricted"`), and the file is unchanged.
- **IF** `approvalMode` is `"unrestricted"`, `"auto-review"`, absent or not a string **→ THEN** no `approvalMode` advisory appears.
- **WHEN** the user-level OpenCode file or the repo-root `opencode.json` holds a V2 `permissions` rule whose `effect` is `"ask"` **→ THEN** the ask advisory lists it as `{action}.{resource}: ask`, counted together with any V1 `permission` asks in the same file.
- **IF** a V2 rule's `effect` is `"allow"` or `"deny"`, or the rule is not an object with a string `action` **→ THEN** it is not listed.
- **IF** the host file cannot be parsed **→ THEN** no finding is reported for it.

### Concrete Example

**Setup:** The owner works on a machine with Cursor and OpenCode installed. `~/.cursor/cli-config.json` holds `"approvalMode": "allowlist"` and `"permissions": { "allow": [...], "deny": [...] }` with no ask row. `~/.config/opencode/opencode.jsonc` holds `"permissions": [{ "action": "shell", "resource": "git push *", "effect": "ask" }]`.

**Steps:**

1. The owner runs `bkit check` → the advisories include `host-user-approval-mode-…` for `~/.cursor/cli-config.json`: `approvalMode = "allowlist"` makes Cursor's CLI prompt for every command outside `permissions.allow`; the action says to set `approvalMode` to `"unrestricted"` and that bkit does not write the file.
2. The same run → `host-user-ask-…` for `~/.config/opencode/opencode.jsonc`: the file holds 1 ask rule, `shell.git push *: ask`, with the existing advice that an ask rule halts an unattended run.
3. The owner sets `approvalMode` to `"unrestricted"`, removes the OpenCode rule and runs `bkit check` again → neither advisory appears.

**Outcome:** `bkit check` names both settings that would halt an unattended run on Cursor and OpenCode, and after the owner's fix it reports neither. Neither file was written by bkit.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `approvalMode` is `"unrestricted"` | No `approvalMode` advisory. |
| `approvalMode` is `"auto-review"` | No `approvalMode` advisory (Q2 default A). |
| `approvalMode` is absent, `null` or a number | No `approvalMode` advisory. |
| The Cursor file holds a `permissions.ask` row and `"approvalMode": "allowlist"` | Two advisories: the existing ask advisory and the new `approvalMode` advisory. |
| `~/.cursor/cli-config.json` is not valid JSON | No finding for that file, as for every other host. |
| `BKIT_CURSOR_USER_CONFIG` is set to an empty string | The Cursor lookup is skipped; no finding. |
| An OpenCode file holds a V1 `permission.bash` ask and a V2 `permissions` ask | One ask advisory that says the file holds 2 ask rules and lists both. |
| A V2 rule has `effect` `"allow"` or `"deny"` | Not listed. |
| A V2 entry is a string, `null`, or an object without a string `action` | Skipped; no crash. |
| A V2 rule with `effect` `"ask"` has no string `resource` | Listed as `{action}: ask`. |
| A V2 `ask` rule is followed by an `allow` rule for the same `action` and `resource`, which wins in OpenCode's ordered rules | The `ask` rule is still listed, as an advisory; `jsonAsks` does not evaluate rule order, as for V1 today. |
| A Claude or Cursor file whose `permissions` is an object | Read as today (`permissions.ask`); the V2 array path does not apply. |
| The OpenCode file is `.jsonc` with comments and trailing commas | Parsed through the existing comment stripping; V2 asks are listed. |
| Every finding | `severity: "advisory"`, never `blocker`; no host file is written. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption [check this first]:** the Cursor CLI the owner runs reads `approvalMode` from `~/.cursor/cli-config.json`. The owner's live inspection found the key there. But the `cursor-agent` binary installed on this machine prints `grok 2.0.21 (87734434fd21, public 1.0.112) [unified]`, holds no `cli-config` path in its text, and documents its user-level mode as `[ui] permission_mode` in `~/.grok/config.toml` (legacy `ui.approval_mode` and `yolo`). Its text names `approvalMode` values (`"allowlist"`, `"unrestricted"`, `"auto-review"`) only for a project `cli.json`, where "Cursor's CLI refuses to start on a project `cli.json` that has an `approvalMode` key". → If the installed CLI ignores the user-level `approvalMode`, the new advisory names a key that changes nothing, and the setting that does make the CLI prompt goes unreported (Q1).
- **Assumption [check this first]:** setting `approvalMode` to `"unrestricted"` keeps bkit's guard in force. The Cursor CLI permissions page (`https://cursor.com/docs/cli/reference/permissions.md`, fetched 2026-12-19) says auto-approve keeps "`deny` rules and PreToolUse hooks". No live run has confirmed it (decision `1143-cursor-live-check-no-login`: the agent cannot run the Cursor live check), so the owner checks it before confirming Gate 1, by running Manual Verification Step 2 ahead of the build. The advisory text cites Cursor's documentation for this and makes no bkit guarantee. → If wrong, the advisory's fix would turn off the guard hook on Cursor, and Task 1's action text must name `"auto-review"` instead.
- **Assumption:** V2 ask rules are shown as `{action}.{resource}: ask` (for example `shell.git push *: ask`), the same shape as the V1 `{tool}.{pattern}: ask` lines. → If the owner wants V2 rows marked apart, only the advisory text and three test strings change.
- **Assumption:** only the top-level V2 `permissions` array is read, as the scope revision says; per-agent rules (`agent.<name>.permission`, `agent.<name>.permissions`) stay unread, as V1 per-agent rules are today (Q5). → If wrong, a per-agent ask still halts a run with no advisory.
- **Q1 — Cursor's newer settings file:** The Cursor command-line tool on this machine is a newer build that keeps its "ask before running" choice in a different file, `~/.grok/config.toml`, not in `~/.cursor/cli-config.json`. Should `bkit check` read that file too? → The owner decides; this changes the scope revision.
  - A) Check only the older file's setting, `approvalMode` in `~/.cursor/cli-config.json`, as the scope revision says — smallest change; it may report a key the newest CLI ignores.
  - B) Check the older file and also the newer file's "ask" setting, `[ui] permission_mode = "ask"` (and the legacy `approval_mode`) in `~/.grok/config.toml` — reports the setting the installed CLI reads; adds a sixth user-level path with a TOML read and its tests.
  - C) Check only the newer file, `~/.grok/config.toml`, and drop `approvalMode` — fits the newest CLI only, and departs from the scope revision.
  - Recommended: B) — it is the only option that catches the "ask" setting on both the older and the newer Cursor CLI. Decision order step 3: the installed CLI's own text names `[ui] permission_mode` in `~/.grok/config.toml` as its user-level mode; step 5 (usability); goal `Runs finish unattended`. Step 1 sends it to the owner because it widens scope.
  - Default if unanswered: the plan assumes A.
- **Q2 — Which Cursor mode values to report:** One value asks before every command outside the allow list (`"allowlist"`). Another lets a checker approve routine commands and may still ask before a dangerous one (`"auto-review"`). Which values should `bkit check` report?
  - A) Only the ask-before-everything value, `"allowlist"` — matches the scope revision; a mostly unattended `"auto-review"` session gets no advisory.
  - B) Every value except the fully unattended one, `"unrestricted"` — also reports `"auto-review"` and unknown values; nags a user whose mode mostly runs unattended.
  - Recommended: A) — it treats Cursor's checker mode the way bkit already treats Claude's: the existing Claude check reports `default` and `plan` but not the comparable checker mode `auto`, and the scope revision names `"allowlist"`. Decision order step 2.
  - Default if unanswered: the plan assumes A.
- **Q3 — Overlap with #1234:** #1234 makes install write an owner-answer ask row into bkit's own host files, and `bkit check` could then report bkit's own row as if the repo had added it. Which change exempts bkit's row, and in which order do the two land? → The owner decides. The repo check reads the local Claude settings file, every Codex rules file, the repo-root OpenCode file and the project Cursor file (`readLocalAsks` reads `.claude/settings.local.json`, every `.codex/rules/*.rules`, the repo-root `opencode.json` and `.cursor/cli.json`), not `.claude/settings.json` or `.opencode/opencode.json` as the orchestrator note says. So two of #1234's rows would be reported: the Codex `prompt` rule in `.codex/rules/bkit.rules`, as `host-local-ask-codex-rules-bkit-rules` with the text "they are this repo's own rules", and the Cursor `permissions.ask` row #1234 writes into `.cursor/cli.json` "if Cursor CLI supports a project-level ask rule", as `host-local-ask-cursor-cli-json`; today's object read in `jsonAsks` already reports that row, with or without this plan. #1234 writes the OpenCode row as V1 `permission.bash` into `.opencode/opencode.json`, which no check reads, and this plan's `jsonAsks` change reads only the V2 array. #1234's plan does not edit `host-permissions.ts`, so the two plans touch different code and either can land first. #1279 Task 1 also plans "exempting `#1234` `--by=owner` ask rows from stray-ask friction" in `host-permissions.ts`.
  - A) #1234 exempts its own rows, the Codex one in `.codex/rules/bkit.rules` and the conditional Cursor one in `.cursor/cli.json`, in `readLocalAsks`, with the test, in its own change — the exemption lands with the rows it exempts.
  - B) This plan exempts those rows now — adds a test for rows that do not exist yet and widens this scope.
  - C) Neither exempts them — `bkit check` shows a misleading advisory on every install once #1234 lands.
  - D) #1279 owns the exemption, as its Task 1 plans — the exemption sits with the smooth-run checks that read the rows, but the rows show as misleading advisories if #1234 lands before #1279.
  - Recommended: A) — one change owns both the rows and their exemption, so no window shows a misleading advisory. Decision order step 1 (`Scope discipline`) and step 5 (fewest moving parts).
  - Default if unanswered: the plan assumes A; no task here touches `codexPromptCalls` or `readLocalAsks`.
- **Q4 — Narrative and Success Criteria:** No design or change-shape issue supplies them, so both fields read `MISSING`. The owner adopts or rewrites this draft, which restates the scope revision:
  - Draft Narrative: "The owner runs `bkit check` on a machine where Cursor or OpenCode would stop an unattended run to ask a person. `bkit check` names the setting, the file and the fix, and changes no file."
  - Draft Success Criteria: (1) `bkit check` reports `"approvalMode": "allowlist"` in the user-level Cursor file as an advisory with the fix, and no other `approvalMode` value. (2) `bkit check` lists OpenCode V2 `permissions` rules with `effect: "ask"` in the user-level file and the repo-root `opencode.json`, beside V1 `permission` asks. (3) Every new finding is an advisory, and no host file is written. (4) `host-permissions.ts` states in a code comment that OpenCode has no separate global permission-mode preset, so its only user-level check is its ask rules.
  - A) Adopt the draft as written — each line restates the scope revision.
  - B) Adopt it with the owner's edits.
  - Recommended: A) — Decision order step 3: every line is taken from the 2026-12-19 scope revision.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q5 — Per-agent OpenCode rules:** OpenCode lets each named agent carry its own permission rules, and an ask there halts a run when that agent works. `bkit check` reads neither the V1 nor the V2 per-agent rules today. Should this change read them?
  - A) Leave them out — the scope revision names the top-level V1 map and V2 array only.
  - B) Also read each agent's own rules, `agent.<name>.permission` and `agent.<name>.permissions` — closes the per-agent gap; widens scope.
  - Recommended: A) — B widens the scope the owner set, and the gap is recorded as a deferral. Decision order step 1 (`Scope discipline`).
  - Default if unanswered: the plan assumes A.
- **Q6 — Landing order with #1279 and #1282:** Two other open issues plan changes to the same check code and test file. #1279 adds a manager start-up check of each host's settings and lists "Cursor and OpenCode" among the hosts to check; #1282 (on hold) changes the Codex part of the same check and edits the same `providers.md` row as Task 3. In which order do they land, and does this plan close #1279's Cursor and OpenCode item? → The owner decides; it sets the scope of #1279. Tasks 1-2 supply the detection that #1279's item asks for (`alignmentFindings` and `jsonAsks` in `host-permissions.ts`); #1279 still wires it into `bkit tips --workflow=manage`.
  - A) Land this plan first; #1279 reuses the Cursor and OpenCode findings from Tasks 1-2 instead of planning a second copy, and #1282 merges onto them when its hold lifts — one Cursor branch and one V2 read; whichever lands second merges in the same functions and test file.
  - B) Fold this gap into #1279 and land nothing here — one change, but #1143 stays open, and #1279 is wider (tips, manager prompt).
  - C) Land this plan first and leave #1279's Cursor and OpenCode item unchanged — risks #1279 planning a second Cursor branch in the same function.
  - Recommended: A) — it keeps one home for each check and closes the re-opened gap now. Decision order step 2: the owner's #1283 guidance says a re-opened issue closes only its identified host gaps; step 5 (fewest moving parts); goal `One home per fact`.
  - Default if unanswered: the plan assumes A. → If wrong, #1279 or #1282 may plan a second copy of the same check, or hit a merge conflict in `host-permissions.ts` and `host-permissions.test.ts`.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1143
```

Or, to address the reasons first: `/bkit-plan #1143`
