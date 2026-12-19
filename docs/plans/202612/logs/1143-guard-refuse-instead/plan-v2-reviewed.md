<!-- bkit:anchor
baseSha: 5a94edb1ce54a24e69a4a7e0660f779a5863a2c5
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->
Verdict: PASS
<!-- verdict:end -->

# Close the Cursor and OpenCode user-settings alignment gap Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

**Workstreams:** None. No parent design exists; this plan covers the re-opened gap of #1143 only, with no workstream dependencies.

**Scope source.** The newest #1143 comment, "Scope revision (owner, 2026-12-19)", sets the scope. #1143 landed on `dev` as `09736d04d` on 2026-12-05 and was re-opened under #1283 on 2026-12-18 for one five-host parity gap. The landed plan `docs/plans/202612/1143-guard-refuse-instead-plan.md` is context only. Per the owner's #1283 guidance ([comment 7856515522](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856515522)), a re-opened issue closes only its identified host gaps; it is not re-planned.

**Problem.** `bkit check` reports user-level host settings that make a host stop and ask a person, which halts an unattended run. `detectUserHostSettings` in `.bkit/core/engine/checks/after/host-permissions.ts` reads the user-level file of all five hosts (`USER_FILES`), but:

- `alignmentFindings` checks a permission or approval mode for Codex (`approval_policy`, `approvals_reviewer`, sandbox keys), Claude (`permissions.defaultMode`) and Antigravity (`permissionPreset`) only. Cursor's user-level `~/.cursor/cli-config.json` holds a top-level `approvalMode` key; the owner's live inspection on 2026-12-19 found `"approvalMode": "allowlist"`, which prompts for every command outside `permissions.allow`.
- `jsonAsks` reads OpenCode's V1 `permission` map (`permission.<tool>: "ask"` or `permission.<tool>.<pattern>: "ask"`) only. OpenCode 2.1.4 also accepts a top-level V2 `permissions` array of rules `{ action, resource, effect }`, where `effect` is `allow`, `deny` or `ask` (the `Permission.Rule` schema in the installed `opencode` binary). An `ask` rule there halts a run the same way and is not reported today.

**Already on `dev`.** Commit `1c93c9723` added the OpenCode boundary ("no separate global permission-mode preset outside its permission rules") to `.bkit/core/.bkit/providers.md` § Verified host limitations and § Guardrails (live-check table). This plan adds no second copy there; it adds the matching code comment in `host-permissions.ts`, as the scope revision asks.

**Goal.** `bkit check` reports Cursor's `approvalMode: "allowlist"` with the fix, and lists OpenCode V2 `ask` rules beside V1 ones, in both the user-level file and the repo-root `opencode.json`. Every finding stays an advisory, and no file is written.

**Related Issues:**

- #1143 — Guard: refuse once instead of asking; manager reviews retries (open) — https://github.com/cbartens/bkit/issues/1143
- #1283 — Feature: Close host parity gaps and gate them pre-release (open) — https://github.com/cbartens/bkit/issues/1283
- #1234 — Let the owner answer from any chat through the host's Allow prompt (open) — https://github.com/cbartens/bkit/issues/1234
- #1279 — Check ideal host settings at manage start via bkit tips (open) — https://github.com/cbartens/bkit/issues/1279. Its Task 1 updates `host-permissions.ts` to "refine Claude/Codex/Antigravity/Cursor/OpenCode smooth-run checks", the same Cursor and OpenCode gap Tasks 1-2 close, and to exempt #1234's `--by=owner` ask rows. Same functions and test file as Tasks 1-2; landing order is Q6.
- #1282 — Ship aligned smooth-run host settings across all five hosts (open, on hold) — https://github.com/cbartens/bkit/issues/1282. Its Task 2 changes the Codex branch of `alignmentFindings`, passes `cwd` to `detectUserHostSettings` and replaces the `approval_policy = "untrusted"` test in `host-permissions.test.ts`; its Task 4 edits `.bkit/core/.bkit/providers.md` § Smooth managed runs, which Task 3 also edits. Landing order is Q6.
- #1171 — Use each host's own hard deny, with bkit's guard filling the gaps (closed) — https://github.com/cbartens/bkit/issues/1171
- #1280 — Document what makes bkit-manage runs smooth across every host (closed) — https://github.com/cbartens/bkit/issues/1280
- #985 — Install: settings merge cannot take back a permission bkit shipped (open) — https://github.com/cbartens/bkit/issues/985
- #1041 — Host-neutral install and checks sit in the Claude and Cursor parts (open) — https://github.com/cbartens/bkit/issues/1041
- #1069 — Live desktop-app checks (open) — https://github.com/cbartens/bkit/issues/1069
- #249 — Claude/Cursor/OpenCode YOLO mode (open) — https://github.com/cbartens/bkit/issues/249

---

## 👤 ⚠️ Acceptance Scenario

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

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has. The checks read real temporary files and spawn no process, so they sit in the Unit tier next to the existing `host-permissions` tests.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A user-level Cursor file with `approvalMode: "allowlist"` yields one advisory, of `severity: "advisory"`, naming the file, the value and the `"unrestricted"` fix | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 1 |
| Only `"allowlist"` is flagged: `"unrestricted"`, `"auto-review"`, an absent key, a non-string value, an unparsable Cursor file holding the text `"approvalMode": "allowlist"` and `BKIT_CURSOR_USER_CONFIG=""` yield no `approvalMode` advisory | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 1 |
| A Cursor file with a `permissions.ask` row and `approvalMode: "allowlist"` yields two advisories and stays byte-identical | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 1 |
| A user-level OpenCode file with a V2 `permissions` rule of `effect: "ask"` yields an ask advisory, of `severity: "advisory"`, listing `{action}.{resource}: ask`, and the file stays byte-identical | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 2 |
| A repo-root `opencode.json` with a V2 `ask` rule yields a `host-local-ask` advisory | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 2 |
| V1 and V2 asks in one file are counted together, a V2 `ask` rule without a string `resource` is listed as `{action}: ask`, a V2 `ask` rule that a later `allow` overrides is still listed, and `allow` / `deny` rules and malformed V2 entries are skipped | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 2 |
| A V2 `ask` rule in `opencode.jsonc` with comments and a trailing comma is listed | Unit | `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` | 2 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking change: no signature, export, file name or CLI flag changes, and every new finding is an advisory that never blocks `bkit check`. New names:

- Finding id `host-user-approval-mode-{file slug}` (prefix `host-user-approval-mode`), following `host-user-approval-policy` (Codex) and `host-user-permission-mode` (Claude).
- V2 ask entries appear in the existing `host-user-ask-*` and `host-local-ask-*` advisories as `{action}.{resource}: ask`.
- Consumer-visible effect: a consumer whose user-level Cursor file sets `"approvalMode": "allowlist"`, or whose OpenCode file holds a V2 `ask` rule, sees one new advisory on the next `bkit check`.

**Sensitive-file changes:**

- `.bkit/core/engine/checks/after/host-permissions.ts` (`bkit check` code), Tasks 1 and 2: adds the Cursor `approvalMode` advisory to `alignmentFindings`, reads the OpenCode V2 `permissions` array in `jsonAsks`, and adds the OpenCode boundary comment. Owner approval of this exact change is needed before the build edits the file.
- `dist/checks/after/host-permissions.js` (compiled `bkit check` code), Task 3: regenerated by `pnpm build` from the source above, with no hand edit.
- `.bkit/version` (canonical hashes that `bkit check` drift detection compares), Task 3: the `.bkit/providers.md` hash is re-pinned by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with no hand edit.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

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

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach (the plan takes it):** the owner's 2026-12-19 scope revision on #1143 settles it, with no source design. Extend the two existing functions in `host-permissions.ts` (a Cursor branch in `alignmentFindings`, a V2 array read in `jsonAsks`), add the OpenCode boundary comment, and add one Cursor phrase to `.bkit/core/.bkit/providers.md` § Smooth managed runs. It leaves out the newer Cursor CLI's `~/.grok/config.toml` mode (Q1) and per-agent OpenCode rules (Q5), and gives up an advisory for those settings. Decision order step 1: anything larger widens the owner's scope.
- **Rejected — a separate V2 reader function** for OpenCode: a second parse path for the same files, and a second place to keep in step with `jsonAsks`. Decision order step 5 (maintainability: fewest moving parts).
- **Rejected — a docs-only close for Cursor** ("record that Cursor has no equivalent"): the owner's live inspection found a real prompting setting, so the "no equivalent" claim would be false. Decision order step 3 (scope revision).
- **Rejected — a second copy of the OpenCode boundary in `providers.md`:** `1c93c9723` already records it in § Verified host limitations and the live-check table. Decision order step 5, goal `One home per fact`.
- **Recommended for the owner (Q1):** read `[ui] permission_mode` in `~/.grok/config.toml` as well, because the installed Cursor CLI documents that file as its user-level mode. Decision order step 3 (installed CLI text) and step 5 (usability), goal `Runs finish unattended`; it stays open because it widens scope (step 1).
- **Future phase:** an automated live check that a Cursor CLI started with `approvalMode` `"unrestricted"` still runs bkit's guard hook; the Cursor live check needs a login (`docs/decisions.jsonl` key `1143-cursor-live-check-no-login`), so for this plan the owner settles the second `[check this first]` assumption by hand before Gate 1 (Manual Verification Step 2).

## Out of Scope

The issue has no `Out of Scope` section; its `Constraints and non-goals` describe the landed 2026-12-05 build. The plan leaves out:

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Reading `[ui] permission_mode` in `~/.grok/config.toml`, the user-level mode of the newer unified Cursor CLI | `Exempt`: the scope revision names `approvalMode` only, and adding a sixth user-level file widens scope (Q1, default A) | `docs/deferrals.jsonl` key `1143-cursor-grok-config-permission-mode-check` (`needs-decision`); this plan once the owner picks Q1 B |
| Per-agent OpenCode rules (`agent.<name>.permission`, `agent.<name>.permissions`) | `Exempt`: the scope revision names the top-level V1 map and V2 array only (Q5, default A) | `docs/deferrals.jsonl` key `1143-opencode-per-agent-permission-asks` (`needs-decision`) |
| The Cursor cell of the `providers.md` § Permissions / auto-approve Modes row still reads "Implicit per-mode (Composer / Agent / Background)", while the CLI's `approvalMode` is a real mode setting | `Exempt`: a docs gap from before this change, outside the scope revision; Task 3 edits § Smooth managed runs only, which `.bkit/core/.bkit/workflows.md` makes the home for host-level execution modes | `docs/deferrals.jsonl` key `1143-providers-md-cursor-modes-cell-names-cli-approval-mode` (`scope-declared`); a later `providers.md` docs pass |
| Cursor `sandbox.mode` / `--sandbox` in `~/.cursor/cli-config.json`, listed beside `approvalMode` in #1282's field-test table | `Exempt`: nobody has checked whether it stalls unattended runs, and the scope revision does not name it | `docs/deferrals.jsonl` key `1143-cursor-cli-sandbox-mode-unattended-check` (`scope-declared`); #1282 or #1279 |
| Claude `permissions.defaultMode = "manual"`, the prompting mode name in Claude 2.1.353 per #1282's field test, which the Claude branch of `alignmentFindings` does not flag (it flags `"default"` and `"plan"`) | `Exempt`: a separate host gap in the same function, outside the scope revision | `docs/deferrals.jsonl` key `1143-claude-default-mode-manual-not-flagged` (`scope-declared`); #1282 or #1279 |
| The re-opened feature reuses its log folder, which still holds the landed build's artifacts (`build-tests-red-1-1.md`, `build-plan-verify-1-1.md`, `build-group-gate-1-1.md`) and build rows in `status.jsonl` whose names and group numbers the new Group 1 reuses; confirming that `/bkit-build` scopes resume and red records to the new invocation | `Exempt`: workflow-engine work outside this plan's touched surfaces | `docs/deferrals.jsonl` key `1143-reopened-feature-log-folder-build-resume-scoping` (`scope-declared`); a workflow-engine change |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Exempt bkit's own `--by=owner` rows from the `host-local-ask` advisory: the Codex `prompt` row in `.codex/rules/bkit.rules` and the conditional Cursor `permissions.ask` row in `.cursor/cli.json` | #1234 — Let the owner answer from any chat through the host's Allow prompt (`plan-related-issues.md:1692`) | `readLocalAsks` / `codexPromptCalls` in `host-permissions.ts`, and `jsonAsks` (Task 2) for the Cursor row | Keep with #1234, which creates the rows (Q3, default A). |
| Cursor and OpenCode readable-settings checks for `bkit tips --workflow=manage`, plus the `--by=owner` exemption | #1279 — Check ideal host settings at manage start via bkit tips (Task 1) | `alignmentFindings` and `jsonAsks` in `host-permissions.ts` and `host-permissions.test.ts`: Tasks 1-2 | Keep in #1279; #1279 reuses the findings from Tasks 1-2 instead of planning them again (Q6, default A). |
| Codex home advisories, `detectUserHostSettings(cwd)`, the user-level byte-identical integration test and the § Smooth managed runs edits | #1282 — Ship aligned smooth-run host settings across all five hosts (Tasks 2 and 4; on hold) | `alignmentFindings` / `detectUserHostSettings` and `host-permissions.test.ts`: Tasks 1-2; `.bkit/core/.bkit/providers.md` § Smooth managed runs: Task 3 | Keep in #1282; record the landing order in both plans (Q6, default A). |
| Flag Claude `permissions.defaultMode = "manual"` beside `default` and `plan` | #1282 field results (`plan-related-issues.md:1428`); `Out of Scope` row above | `alignmentFindings` Claude branch: the function Task 1 extends | Keep with #1282 / #1279; fold in here only on an owner decision. |
| The commit-time formatter rewraps a source after `bkit upgrade` rendered its mirror, which leaves drift | `docs/failures.jsonl` key `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` | Task 3 renders `.bkit/providers.md` and is then committed | No action: the edited Cursor row sits in a `prettier-ignore` table, and Task 3's `DONE WHEN` runs `prettier --check` on both copies. |
| `codexValue` reads only double-quoted TOML strings, so `sandbox_mode = 'workspace-write'` is missed | `docs/deferrals.jsonl` key `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9` (`LOW`, `OPEN`) | `codexValue` in `alignmentFindings`' Codex branch, the function Task 1 extends | Keep deferred; fold in only on an owner decision (a bounded edit with one test in `host-permissions.test.ts`). |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The change reads two more keys from host files `bkit check` already reads, writes no file (the existing "never writes a user-level file" test keeps covering it), and prints only a mode value and permission patterns, which the current ask advisories already print. No credential or `.env` content is read (`docs/security.md` § Trust boundaries).

- [ ] **New API Route** — not applicable.
- [ ] **New DB Table/Column** — not applicable.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — not applicable: the host files are parsed through the existing `parseObject` (plain JSON, then comment-stripped JSON); an unparsable file yields no finding.
- [ ] **PII** — not applicable: no log is written; the advisory names the user's own file path, as the existing advisories do.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` stay in sync.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-12-19) lists patch and minor drift only on dev tools (`vitest` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `prettier` 3.9.10 → 3.10.2, `@types/node` 24 → 26, `vite` 6 → 8) and `cross-spawn` 7.1.2 → 8.0.0; none blocks this build. Node `v24.22.0`, pnpm `10.34.9`. Host CLIs read for evidence: `opencode v2.1.4`, `cursor-agent` printing `grok 2.0.21 … [unified]`.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** every file the runbook names is in this worktree and readable; missing owner input is Q1-Q5.
- [ ] **Project Context:** `docs/decisions.jsonl` rows `1143-guard-denies-once-instead-of-asking-manager-reviews`, `1143-guard-stops-accidents-not-deliberate-bypass`, `1143-cursor-live-check-no-login` and `1143-prompting-hosts-and-opencode-webfetch-refused-once` read; `docs/knowledge.jsonl` holds no row on Cursor or OpenCode permission files (`kn-34-opencode-spec-churn-pin-the-probed-version-not-a-naive-ne` is the nearest, on version pins); `docs/deferrals.jsonl` row `1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9` touches the same file (see `Suggested Scope Expansion`).
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed through `.agents/docs.md`; see `Documentation Consultation`. The test strategy follows `docs/testing.md` § Which tier does a behaviour need? (Unit, real temporary files, no mocks).
- [ ] **Prerequisite Plans:** None. #1234 is independent of this plan (Q3). #1279 and #1282 (on hold) plan edits to the same functions (`alignmentFindings`, `detectUserHostSettings`, `jsonAsks`) and the same test file, `host-permissions.test.ts`, and #1282 edits the same `providers.md` § Smooth managed runs table; neither is a prerequisite, and whichever lands second merges (Q6). #1279 reuses the Cursor and OpenCode findings from Tasks 1-2 instead of planning them again.

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no credential, and no new environment variable (`BKIT_CURSOR_USER_CONFIG` and `BKIT_OPENCODE_USER_CONFIG` exist already).
- [ ] **Schema State:** not applicable — no database.
- [ ] **Architecture & UI:** the change stays in post-install checks (`docs/architecture.md` § Install Lifecycle (Three Phases), phase 3, `.bkit/core/engine/checks/after/`); no UI.
- [ ] **Observability:** not applicable — the findings are `bkit check` advisories, the existing output channel for this file; no log, audit table or trace is added.
- [ ] **Deployments & Setup:** not applicable — no release, CI or local-setup change.
- [ ] **Notifications:** not applicable — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — the change is in post-install checks | `docs/architecture.md` § Install Lifecycle (Three Phases), § File placement | covered | None. No new file; `checks/` already holds the module. |
| technology | `docs/technology.md` | yes — TypeScript engine code and Vitest tests | `docs/technology.md` § stack table (TypeScript, Vitest), § conventions (test placement) | covered | None. |
| security | `docs/security.md` | yes — `bkit check` reads user-level host files | `docs/security.md` § Trust boundaries (CLI and project hooks row) | covered | None. Reads only; no file is written and no secret is read (see `Security & Privacy`). |
| testing | `docs/testing.md` | yes — new unit tests | `docs/testing.md` § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Test first | covered | None. Tests go in the two existing colocated `host-permissions` test files. |
| data schema | `docs/data-schema.md` | no — no database or ledger shape changes | none | none | None. |
| observability | `docs/observability.md` | no — no log, trace or audit row is added; findings are `bkit check` advisories | none | none | None. |
| deployments | `docs/deployments.md` | no — no release, CI or branch change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no signal is downgraded | none | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `grep -n -i "host-permissions\|host permission\|bkit check" docs/capabilities.md` | none | No row covers host permission checks; the capability is extended in place (`Reuse Inventory`), so no row is added. |
| host differences | `.bkit/providers.md` (source `.bkit/core/.bkit/providers.md`) | yes — canonical home for per-host permission settings | `.bkit/core/.bkit/providers.md` § Guardrails (live-check table), § Permissions / auto-approve (Modes row), § Smooth managed runs (Cursor row), § Verified host limitations (OpenCode row) | partial | The OpenCode boundary is already documented (`1c93c9723`). The Cursor row of § Smooth managed runs does not name `approvalMode`; Task 3 adds it. |
| decisions and knowledge | `docs/decisions.jsonl`, `docs/knowledge.jsonl` | yes | folded rows listed in `Pre-Flight` § Project Context | covered | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

No database. The change reads host configuration files only and writes nothing.

### Data Schema Usage

None. Inputs are host files, not a schema: `~/.cursor/cli-config.json` (top-level `approvalMode`, `permissions.ask`), `~/.config/opencode/opencode.json[c]` and the repo-root `opencode.json` (V1 `permission`, V2 `permissions`).

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Report a user-level Cursor mode setting that makes the host prompt | `.bkit/core/engine/checks/after/host-permissions.ts` | `rg -l --hidden "approvals_reviewer\|permissionPreset\|host-user-\|alignmentFindings\|detectUserHostSettings"` (engine, docs, dist); `rg -l --hidden "approvalMode"` (hits: `checks/tips/detect.ts`, which reads Codex MCP `default_tools_approval_mode`, not Cursor); `docs/capabilities.md` grep; Cursor CLI docs `https://cursor.com/docs/cli/reference/permissions.md` and the installed `cursor-agent` binary text | `alignmentFindings` in `host-permissions.ts` — covers Codex, Claude and Antigravity mode settings, missing Cursor | EXTEND | Add a `host === "cursor"` branch beside the Claude and Antigravity branches, using the same `push` helper, finding id prefix and advisory shape. |
| List OpenCode V2 `permissions` ask rules | `.bkit/core/engine/checks/after/host-permissions.ts` | `rg -n "jsonAsks\|permission\[" .bkit/core/engine/checks/after/host-permissions.ts`; read `jsonAsks`, `localJsonAsks`, `detectUserHostSettings`; OpenCode 2.1.4 binary schema (`Permission.Rule`, top-level `permissions` "Ordered tool permission rules applied to agent tool use") | `jsonAsks` — covers Claude / Cursor `permissions.ask` and OpenCode V1 `permission`, missing the V2 array | EXTEND | Read a top-level `permissions` array beside the existing object read; both callers (`localJsonAsks`, `detectUserHostSettings`) pick it up with no change. |
| State the OpenCode "no global mode preset" boundary in code | `.bkit/core/engine/checks/after/host-permissions.ts` | `rg -n "no separate global permission-mode preset" .bkit/core/.bkit/providers.md` (2 hits, from `1c93c9723`); `rg -n "opencode" host-permissions.ts` (no boundary comment) | `.bkit/core/.bkit/providers.md` § Verified host limitations — covers the docs, missing the code comment | EXTEND | A comment beside `alignmentFindings`; the docs stay the one home for the fact. |
| Tell Cursor users which setting keeps runs unattended | `.bkit/core/.bkit/providers.md` | `rg -n "approvalMode" .bkit/core/.bkit/providers.md` (live-check table only); read § Smooth managed runs Cursor row and § Permissions / auto-approve Modes row | § Smooth managed runs, Cursor row — covers project files, missing the user-level `approvalMode` | EXTEND | Add the `approvalMode` advice to that row; `.bkit/providers.md` is re-rendered by `bkit upgrade`. |

## Architecture & Component Changes

All changes extend existing files. No file is created or deleted.
**Ledger rows:** `1143-cursor-approval-mode-allowlist-user-advisory`, `1143-opencode-v2-permissions-array-read-beside-v1-permission`, `1143-opencode-no-user-level-mode-alignment-check`, `1143-cursor-grok-config-permission-mode-check`, `1143-opencode-per-agent-permission-asks`, `1143-providers-md-cursor-modes-cell-names-cli-approval-mode`, `1143-cursor-cli-sandbox-mode-unattended-check`, `1143-claude-default-mode-manual-not-flagged`, `1143-reopened-feature-log-folder-build-resume-scoping`

### Database Migrations

None.

### Backend — `bkit check` post-install checks

`detectUserHostSettings` and `detectHostPermissionAsks` keep their signatures and callers (`.bkit/core/engine/checks/after/index.ts:420-421`). Each new finding is a `PreflightFinding` with `severity: "advisory"`.

#### [MODIFY] `.bkit/core/engine/checks/after/host-permissions.ts`

- **Existence Check:** the file exists (335 lines); `jsonAsks` at line 102, `alignmentFindings` at line 244.
- `alignmentFindings`: a `host === "cursor"` branch reads `doc["approvalMode"]`; when it is the string `"allowlist"`, `push("approval-mode", …)` adds `host-user-approval-mode-{file slug}` with detect `approvalMode = "allowlist" makes Cursor's CLI prompt for every command outside permissions.allow, including commands the guard refuses once.` and action `Set approvalMode to "unrestricted" in {file}; Cursor's CLI permissions documentation says deny rules and PreToolUse hooks still apply in that mode. bkit does not write this file.` (decision `1143-cursor-approval-mode-allowlist-user-advisory`). The action cites Cursor's documentation and makes no bkit guarantee, because no live run has confirmed it (second `[check this first]` assumption); if the owner's pre-Gate-1 check finds the guard hook off under `"unrestricted"`, the action names `"auto-review"` instead.
- `jsonAsks`: when `doc["permissions"]` is an array, each entry that is an object with a string `action` and `effect === "ask"` adds `{action}.{resource}: ask`, or `{action}: ask` when `resource` is not a string. Rule order is not evaluated, so an `ask` that a later `allow` overrides is still listed, as for V1. The existing `asObject(doc["permissions"])?.["ask"]` read is unchanged, because `asObject` returns `null` for an array. The doc comment names V1 `permission` and V2 `permissions` and the OpenCode version the V2 shape was probed on (2.1.4) (decision `1143-opencode-v2-permissions-array-read-beside-v1-permission`).
- Comment beside `alignmentFindings`: OpenCode has no separate global permission-mode preset outside its permission rules, so its user-level check is the ask rules `jsonAsks` reads (decision `1143-opencode-no-user-level-mode-alignment-check`). The file header comment stays as it is, so no second host list needs keeping in step.

#### [MODIFY] `.bkit/core/engine/checks/after/host-permissions.test.ts`

- **Existence Check:** the file exists (373 lines).
- Adds the Cursor and OpenCode V2 cases of the `Derived Test Matrix`, using the existing `writeUser` and `detectHostPermissionAsks` patterns.

#### [MODIFY] `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts`

- **Existence Check:** the file exists (79 lines).
- Adds the V2 `opencode.jsonc` case.

#### [MODIFY] `dist/checks/after/host-permissions.js`

- **Existence Check:** the compiled file exists.
- Regenerated by `pnpm build` (`.agents/rules.md` § Engine builds).

### Docs

#### [MODIFY] `.bkit/core/.bkit/providers.md`

- **Existence Check:** the file exists; § Smooth managed runs Cursor row at line 681.
- The Cursor row names the user-level `approvalMode` in `~/.cursor/cli-config.json`: keep it off `"allowlist"`, which prompts outside `permissions.allow`, and `bkit check` reports it. `.bkit/providers.md` is re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.

#### [MODIFY] `.bkit/version`

- **Existence Check:** the file exists; the `.bkit/providers.md` canonical hash is at line 211.
- Re-pinned by the same `upgrade` run, with no hand edit, so `bkit check` reports no drift for the re-rendered `.bkit/providers.md`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. No artifact is replaced: both functions are extended in place, and no existing test asserts the absence of a Cursor mode advisory or of V2 asks (`rg -n "cursor\|permissions\"" .bkit/core/engine/checks/after/host-permissions*.test.ts`; the jsonc tests' `toHaveLength(1)` cases hold V1 rows only and keep passing).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | § Smooth managed runs, Cursor row: name the user-level `approvalMode` in `~/.cursor/cli-config.json` (keep it off `"allowlist"`; `bkit check` reports it). Re-render `.bkit/providers.md` with `pnpm tsx .bkit/core/engine/cli.ts upgrade`. |
| `docs/decisions.jsonl` | Rows `1143-cursor-approval-mode-allowlist-user-advisory`, `1143-opencode-v2-permissions-array-read-beside-v1-permission`, `1143-opencode-no-user-level-mode-alignment-check` (written with this plan). |
| `docs/deferrals.jsonl` | Rows `1143-cursor-grok-config-permission-mode-check`, `1143-opencode-per-agent-permission-asks`, `1143-providers-md-cursor-modes-cell-names-cli-approval-mode`, `1143-cursor-cli-sandbox-mode-unattended-check`, `1143-claude-default-mode-manual-not-flagged`, `1143-reopened-feature-log-folder-build-resume-scoping` (written with this plan). |
| `docs/knowledge.jsonl` | None. |
| `docs/architecture.md` | None — no topology change. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None. |
| `docs/design.md` | None. |
| `docs/testing.md` | None — the tests join existing files and patterns. |
| `docs/observability.md` | None — no log or trace. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | Not applicable. |
| **Code** | Revert the landing commit. | `git revert {COMMIT}`; the advisories disappear and no file on any machine needs repair, because nothing was written. |
| **Risk window** | None — no migration, and the change ships with the next npm release. | Not applicable. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

One group of three tasks: the Cursor check, the OpenCode V2 read with the boundary comment, then the docs row, the `dist/` rebuild, the mirror re-render and the dogfood run. Advice only: one commit or one PR for all three is fine.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Cursor and OpenCode user-settings alignment in `bkit check`

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Report Cursor's user-level `approvalMode: "allowlist"` in `alignmentFindings`
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need? and § Test first (Unit tier, real temporary files)
  - **READ:** `docs/security.md`: § Trust boundaries (the check reads only and writes no file)
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails live-check table, Cursor row (user-level file `~/.cursor/cli-config.json`, keys `permissions.allow`, `permissions.deny`, `approvalMode`)
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: a `host === "cursor"` branch pushes `push("approval-mode", …)` when `doc["approvalMode"] === "allowlist"`, with detect `approvalMode = "allowlist" makes Cursor's CLI prompt for every command outside permissions.allow, including commands the guard refuses once.` and an action that says to set `approvalMode` to `"unrestricted"` in the file, that Cursor's CLI permissions documentation says deny rules and PreToolUse hooks still apply in that mode (cited, not a bkit guarantee), and that bkit does not write the file; if the owner's pre-Gate-1 check of the second `[check this first]` assumption finds the guard hook off under `"unrestricted"`, the action names `"auto-review"` instead; no other value yields a finding; the branch sits after the `parseObject` null return, so an unparsable file yields no finding
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: adds the three Cursor tests below, using `writeUser("BKIT_CURSOR_USER_CONFIG", …)`
  - **DONE WHEN:** the three tests below pass; every other test in `host-permissions.test.ts` and `host-permissions.jsonc.test.ts` still passes; `pnpm typecheck` exits 0; `detectUserHostSettings` keeps its signature and `.bkit/core/engine/checks/after/index.ts` is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › advises when the Cursor user file sets approvalMode "allowlist"` fails on no advisory of `severity: "advisory"` naming `approvalMode`, the file and the `"unrestricted"` fix being returned
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports Cursor approvalMode "allowlist" only, not "unrestricted", "auto-review", an absent key, a number, an unparsable file or an empty override` fails on the `"allowlist"` file yielding no `approvalMode` advisory
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports a Cursor ask rule and approvalMode "allowlist" as two advisories and leaves the file unchanged` fails on only the ask advisory being returned for the file

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** List OpenCode V2 `permissions` ask rules in `jsonAsks`, and state the OpenCode boundary in a code comment
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need? and § Test first
  - **READ:** `.bkit/core/.bkit/providers.md`: § Verified host limitations, OpenCode row ("No separate global permission-mode preset outside its permission rules (`permission` map / `permissions` array)"), the wording the code comment matches
  - **UPDATE:** `jsonAsks` in `.bkit/core/engine/checks/after/host-permissions.ts`: when `doc["permissions"]` is an array, each entry that is an object with a string `action` and `effect === "ask"` adds `{action}.{resource}: ask`, or `{action}: ask` when `resource` is not a string; other entries are skipped; rule order is not evaluated, so an `ask` that a later `allow` overrides is still listed; the existing `permissions.ask` object read and the V1 `permission` read are unchanged; the doc comment names V1 `permission`, V2 `permissions` and the OpenCode version the V2 shape was probed on (2.1.4)
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: a comment states that OpenCode has no separate global permission-mode preset outside its permission rules, so its user-level check is the ask rules `jsonAsks` reads, and it gets no branch here
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: adds the three OpenCode V2 tests below
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts`: adds the V2 `opencode.jsonc` test below
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the four tests below pass; Task 1's tests and every existing test in both `host-permissions` test files still pass; `pnpm typecheck` exits 0; `rg -n "no separate global permission-mode preset" .bkit/core/engine/checks/after/host-permissions.ts` prints one line
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports OpenCode V2 permissions rules whose effect is "ask" as an advisory and leaves the file unchanged` fails on the V2 rule `shell.git push *: ask` not being listed in the user-level ask advisory
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › reports V2 permissions ask rules in the repo-root opencode.json` fails on no `opencode.json` advisory being returned
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › counts V1 and V2 asks in one OpenCode file, lists a V2 rule without a resource by its action, keeps an ask a later allow overrides, and skips allow, deny and malformed V2 entries` fails on the detect text "holds 3 ask rules" reading "holds 1 ask rule"
    - `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `reads a V2 permissions ask rule from opencode.jsonc with comments and a trailing comma` fails on no finding being returned for the V2 rule

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Name Cursor's `approvalMode` in `providers.md`, rebuild `dist/`, re-render the mirrors and dogfood `bkit check`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs (`providers.md` is an agent-read doc)
  - **READ:** `docs/architecture.md`: § Install Lifecycle (Three Phases) (post-install checks run in `bkit check`)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Smooth managed runs, Cursor row, `Ideal smooth-run settings` cell: keep `approvalMode` in the user-level `~/.cursor/cli-config.json` off `"allowlist"`, which prompts for every command outside `permissions.allow`; `bkit check` reports it
  - **UPDATE:** `dist/checks/after/host-permissions.js`: regenerated by `pnpm build`, with no hand edit
  - **UPDATE:** `.bkit/providers.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with no hand edit
  - **UPDATE:** `.bkit/version`: the canonical hash of `.bkit/providers.md` re-pinned by the upgrade, with no hand edit
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md` and `.bkit/providers.md` both name `approvalMode` in the § Smooth managed runs Cursor row; `.bkit/version` carries the re-pinned `.bkit/providers.md` hash and `node dist/cli.js check` in this worktree reports no drift for `.bkit/providers.md`; `pnpm build` exits 0 and `dist/checks/after/host-permissions.js` contains `approval-mode` (the V2 read reaching `dist/` is proven by the dogfood OpenCode advisory below, because `permissions` and `effect` already occur in today's `dist/` file); `pnpm exec prettier --check .bkit/core/.bkit/providers.md .bkit/providers.md` passes; in a fresh scratch git repo with a `package.json`, with `node <worktree>/dist/cli.js install --cursor`, `BKIT_CURSOR_USER_CONFIG` pointing at a file holding `{"approvalMode":"allowlist"}`, `BKIT_OPENCODE_USER_CONFIG` at a file holding `{"permissions":[{"action":"shell","resource":"git push *","effect":"ask"}]}`, and `BKIT_CLAUDE_USER_CONFIG`, `BKIT_CODEX_USER_CONFIG` and `BKIT_ANTIGRAVITY_USER_CONFIG` set to `""`, `node <worktree>/dist/cli.js check` writes both advisories (`host-user-approval-mode-…` and the `host-user-ask-…` advisory listing `shell.git push *: ask`) to `.bkit/advisories.md`, writes no other `host-user-*` advisory, and both user files keep their bytes
  - **TEST FIRST:** n/a — a docs row, a generated `dist/` rebuild and a mirror re-render; the behaviour is tested in Tasks 1 and 2, and the dogfood run is a manual check

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row (this plan has none).
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** not applicable — no log or trace is added; findings are `bkit check` advisories.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate (no doc is added or removed).
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit` and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** no E2E tier exists (`docs/testing.md` § Tiers this project has); no existing test needs an update.
- [ ] **Build Configuration:** the new cases live in colocated `*.test.ts` files, which `tsconfig` and `pnpm build` already keep out of `dist/`.
- [ ] **Unit (`.bkit/core/engine/checks/after/host-permissions.test.ts`):** the three Cursor and three OpenCode V2 cases; each writes its host file into a `mkdtemp` folder and points the `BKIT_*_USER_CONFIG` override at it, so no real user file is read.
- [ ] **Unit (`.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts`):** the V2 `opencode.jsonc` case under a temporary `HOME`.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm bkit:test:file .bkit/core/engine/checks/after/host-permissions.test.ts` and `pnpm bkit:test:file .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` pass, and `pnpm test:coverage:unit` passes inside the static-unit gate.
- [ ] **Graph register:** `pnpm bkit:graph:check` passes (no new export is added).

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** On the owner's machine, with `~/.cursor/cli-config.json` still holding `"approvalMode": "allowlist"`, run `bkit check` in a consumer and confirm `.bkit/advisories.md` lists the `host-user-approval-mode-…` advisory with the `"unrestricted"` fix; then set the value to `"unrestricted"`, rerun, and confirm the advisory is gone.
- [ ] **Step 2 (run before Gate 1):** Start the installed Cursor CLI (`cursor-agent`) once with `approvalMode` set to `"unrestricted"` and confirm a refused-once command is still refused on its first call, which settles the second `[check this first]` assumption; if the guard hook does not fire, Task 1's action names `"auto-review"` instead; if the CLI ignores the key, answer Q1. Record the result, with the Cursor CLI version, in the Cursor row of the `.bkit/core/.bkit/providers.md` § Guardrails live-check table.
- [ ] **Step 3:** First confirm that `opencode` 2.1.4 loads a config holding the V2 rule `{"action":"shell","resource":"git push *","effect":"ask"}` without a config error and stops on a matching `git push` to ask. Then add that rule to `~/.config/opencode/opencode.jsonc`, run `bkit check`, confirm the ask advisory lists `shell.git push *: ask`, then remove the rule.
