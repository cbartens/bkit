Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 7 deferral(s) from this run remain open

## Decisions Taken Without You

- `1041-mcp-checks-read-every-host-config`. Decided by step 2.
- `1041-drift-checks-cover-every-host-file`. Decided by step 3.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/related-deferrals.md`, `docs/plans/202612/logs/1041-host-neutral-install/related-failures.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-related-issues.md` |
| plan-review | CONCERNS | 5 | 1 | `docs/plans/202612/logs/1041-host-neutral-install/plan-review-1.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-review-2.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/plan-v2-reviewed.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1041-host-neutral-install/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/plan-v1-draft.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1041-host-neutral-install/related-deferrals.md`, `docs/plans/202612/logs/1041-host-neutral-install/related-failures.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/plan-review-1.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-review-2.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1041-host-neutral-install/plan-v2-reviewed.md`, `docs/plans/202612/logs/1041-host-neutral-install/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Success Criteria

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Process Sketch

- **WHEN** a consumer installed with only `--opencode`, `--codex` or `--antigravity` has a `github` MCP server in that host's config and `BKIT_GH_TOKEN` unset **→ THEN** `bkit doctor` reports `gh-mcp-token-unset-shell`.
- **WHEN** a board URL is set and any host's `github` server lists `X-MCP-Toolsets` without `projects` **→ THEN** `github-project-board-sync-unconfigured` fires and names each file that lacks it.
- **WHEN** bkit content is missing from `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json`, `.agents/plugins/bkit/plugin.json` or the `GEMINI.md` managed block **→ THEN** `bkit check` exits 1 and its advisory names the file and the missing keys or line count.
- **WHEN** the install is clean, or the consumer only added their own keys or groups **→ THEN** none of these drift advisories fire.
- **WHEN** the only `github` entry is disabled, or sits only in the user-global `~/.gemini/config/mcp_config.json` **→ THEN** it does not count as a configured server.
- **WHEN** no host config sets a toolset header and Claude is not installed **→ THEN** the toolset part of the board-sync check stays silent, as it does today.

### Concrete Example

**Setup:** A developer installed bkit with `bkit install --opencode=openrouter --tracker=github` and set `bkit.tracker.github.project` to a board URL in `package.json`. `BKIT_GH_TOKEN` is not set in the shell. They hand-edited the `github` server in `.opencode/opencode.json` to `"X-MCP-Toolsets": "context,issues,pull_requests"`.

**Steps:**

1. The developer runs `bkit doctor` → the output lists `gh-mcp-token-unset-shell`. Today it is silent, because only `.mcp.json` and `.cursor/mcp.json` are read.
2. The same output lists `github-project-board-sync-unconfigured`, saying the `projects` toolset is missing from `X-MCP-Toolsets` in `.opencode/opencode.json`. Today it is silent.
3. The developer adds `projects` back, sets `BKIT_GH_TOKEN` in `.bkit/.env`, runs `direnv allow` and reruns `bkit doctor` → neither finding appears.

**Outcome:** The OpenCode-only developer gets the same token and board-sync guidance a Claude user gets, pointing at their own host's file.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Codex-only install whose `.codex/config.toml` has a `[mcp_servers.github]` table | Counts as a configured `github` server. Its toolset header is read from `http_headers`, written either as an inline table or as a `[mcp_servers.github.http_headers]` sub-table. |
| Antigravity-only install with `github` in an enabled `.agents/plugins/<name>/mcp_config.json` | Counts. A plugin whose `plugin.json` has `disabled: true` or `enabled: false` does not count. |
| A `github` entry with `enabled: false` (JSON or TOML) or `disabled: true` | Not counted, so the token advisory stays silent and its header is not read. |
| `github` only in the user-global `~/.gemini/config/mcp_config.json` | Not counted: these checks stay repo-local (decision `1123-antigravity-mcp-detection-and-env-isolated-global-path`). |
| `.mcp.json` lists `projects`, `.cursor/mcp.json` does not | The toolset reads `missing`, and the advisory names `.cursor/mcp.json` only. |
| No host config sets the toolset header, and Claude is not installed | The toolset reads `unknown`, and the toolset part stays silent (the #1121 rule, unchanged). |
| Claude installed and `.mcp.json` absent | The toolset reads `unknown`, and the advisory still fires (unchanged). |
| A malformed `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` or `mcp_config.json` | Skipped with no throw. A malformed file is reported by other checks. |
| A Codex `http_headers` table that also carries an `Authorization` value | Only the `X-MCP-Toolsets` value is read. No other header value reaches a finding or the output. |
| A Codex `[mcp_servers.x.http_headers]` sub-table with no `[mcp_servers.x]` table | Creates no server entry: `listMcpServers` and `codexUnapprovedMcpServers` return what they return today. |
| Clean `bkit install --codex --antigravity` | No `tier2-json-drift` or `tier2-text-drift` for the newly checked files, and `bkit check` exits 0. |
| The consumer adds their own event group to `.codex/hooks.json` or a key to `plugin.json` | No drift: containment allows extra keys and groups. |
| A consumer-owned `.codex/hooks.json` in a repo where bkit never installed Codex | `tier2-json-drift` names it, as it already does for `.claude/settings.json` and `.cursor/hooks.json` (the loop has no installed-host gate). Advisory only: the exit code is unchanged. Gating the JSON drift paths on the installed host is `Out of Scope`. |
| `GEMINI.md` with no bkit markers | Consumer-owned: no `tier2-text-drift` advisory. The install dry-run still counts the block append as a write, so `bkit check` exits 1 before and after this change. |
| The `GEMINI.md` managed block lost its rules line | `tier2-text-drift` names `GEMINI.md` and the number of missing lines. |
| `.agents/plugins/bkit/plugin.json` lost its `name` key | `tier2-json-drift` names `.agents/plugins/bkit/plugin.json` with `missing: name`. |
| Two JSON files drift at once (for example `.codex/hooks.json` and `.cursor/hooks.json`) | `runPreflight` keeps the first `tier2-json-drift` finding by `id` (existing `dedupeById`), so `bkit check` names the first file in `JSON_DRIFT_PATHS` order and still exits 1. The next file is named once the first is repaired. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Narrative and Success Criteria:** #1041 is filed as a bug, so it has no Narrative or Success Criteria fields, and there is no design. The plan cannot write the testable contract itself, so you need to supply it. A draft built only from the issue's `What should happen` and your 2026-12-19 scope revision is below. → Resolved by the owner, by accepting the draft or writing their own.
  - A) Accept the draft as written — the contract matches the issue's own words and the four in-scope items, and every line maps to rows in the `Derived Test Matrix`.
  - B) Write your own Narrative and Success Criteria — fits a different emphasis, but needs a re-check of the matrix against it.
  - Recommended: A) — it restates your own 2026-12-18 and 2026-12-19 answers (`Decision order` step 2), and adds nothing beyond them.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
  - Draft **Narrative:** "A consumer who installed bkit for any host (Claude, Cursor, OpenCode, Codex or Antigravity) runs `bkit check` or `bkit doctor` and gets the same GitHub-token, board-sync and drift findings a Claude user gets, each naming the host file at fault."
  - Draft **Success Criteria:**
    1. With a `github` MCP server only in `.opencode/opencode.json`, `.codex/config.toml` or an enabled `.agents/plugins/<name>/mcp_config.json`, an unset `BKIT_GH_TOKEN` raises `gh-mcp-token-unset-shell`.
    2. With a board URL set, a `github` server whose `X-MCP-Toolsets` lacks `projects` in any host's MCP config raises `github-project-board-sync-unconfigured`, naming that file.
    3. Bkit content missing from `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json` or `.agents/plugins/bkit/plugin.json` raises `tier2-json-drift`, naming the file and the missing keys.
    4. A `GEMINI.md` managed block missing a template line raises `tier2-text-drift`, naming `GEMINI.md`.
    5. A clean install for any host raises no `tier2-json-drift` or `tier2-text-drift` finding, and `bkit check` exits 0.
  - Each draft criterion maps to `Derived Test Matrix` rows: 1 → Task 1 rows; 2 → Task 3 rows; 3 and 4 → Task 4 `runPreflight` and drift integration rows; 5 → the clean `--codex --antigravity` integration row. Criterion 5 excludes the token and board-sync findings, because a clean GitHub-tracker install still raises `github-project-board-sync-unconfigured` with no board URL (`checks/after/github.ts:181-213`), and criterion 1 requires `gh-mcp-token-unset-shell` when the token is unset.
  - Once you answer, plan-update copies the accepted text word for word into `### Narrative` and `### Success Criteria`, and re-checks each criterion against a `Derived Test Matrix` row. If you choose Q4 B, criterion 1 drops the Antigravity plugin config.
- **Q2 — Where item 8 lives once items 3 to 6 land:** Item 8 (a tracker MCP server written on install for Codex, and a verified Antigravity entry) cannot start until #1282 lands. Something has to keep it visible after this change ships. → Resolved by the owner.
  - A) Keep #1041 open after this change ships, and run `/bkit-plan #1041` again for item 8 once #1282 lands — no new issue, but the ship step must leave #1041 open.
  - B) You file a new issue for item 8 under #1283, and #1041 closes when this change ships — one issue per change, but it needs an owner action.
  - Recommended: A) — your 2026-12-18 answer split this issue so that items 7 and 8 "are planned after #1282" inside it (`Decision order` step 2). The deferral row `1041-codex-antigravity-tracker-mcp-install` records it either way.
  - Default if unanswered: the plan assumes A.
- **Q3 — The two tidy-up items in the issue:** The issue lists two clean-ups that change no behaviour, as "not defects, worth tidying (lower priority)": moving the shared tracker setup helpers out of the Claude part of the installer, and making the cloud part of the installer reuse the shared `package.json` writer. Neither changes what a consumer sees. The helpers are `reconcileMcpJson` and `buildMcpJson` in `install/modules/claude.ts`, and the writer call is `setConsumerBkitField` in `install/modules/cloud.ts`. → Resolved by the owner.
  - A) Leave both out of this change. The deferral rows `1041-tracker-mcp-helpers-live-in-claude-module` and `1041-cloud-consumer-bkit-field-write-duplicated` record them — keeps this change to the four check fixes.
  - B) Add them as a second task group — closes the issue text in full, but adds install-module refactors with no failing test to a check-only change.
  - Recommended: A) — `Scope discipline`, and your 2026-12-18 answer defines this change as "items 3-6" (`Decision order` steps 1 and 2).
  - Default if unanswered: the plan assumes A.
- **Q4 — Should an Antigravity plugin's GitHub server trigger the token warning?** Your 2026-12-18 wording says the token check misses Antigravity, so the plan counts a GitHub server in a repo-local Antigravity plugin config. But the warning's fix is "set the token in `.bkit/.env` and run `direnv allow`", and Antigravity plugin config does not read shell variables: a `${BKIT_GH_TOKEN}` in its headers is sent as literal text unless declared in `variables` (`.bkit/core/.bkit/providers.md:637`). For an Antigravity-only user, the warning would give a fix that cannot work. The toolset check (Tasks 2 and 3) reads a fixed header with no variable in it, so it works on Antigravity either way. → Resolved by the owner.
  - A) Count Antigravity plugin servers for the token warning too, as your wording says — matches the issue text, but an Antigravity-only user is told to apply a fix that has no effect.
  - B) Count Antigravity plugin servers only for the toolset check, and leave them out of the token warning until item 8 checks how Antigravity handles the token — the warning never gives a fix that cannot work; an Antigravity-only user gets no token warning, as today.
  - Recommended: B) — `Decision order` step 3: `.bkit/core/.bkit/providers.md:637` states that Antigravity plugin config does not expand environment variables, and `Out of Scope` row 1 already leaves that verification to item 8. It departs from your 2026-12-18 wording, so the choice is yours.
  - Default if unanswered: the plan stops at Gate 1 until you answer. A ships a fix instruction that cannot work, and B departs from your wording.
  - The runbook follows A today. If you choose B, plan-update changes: draft criterion 1 and Process Sketch line 1 drop Antigravity; the Antigravity Edge Cases row says the plugin server counts for the toolset check only; the Task 1 `TEST FIRST` line `returns true for a github server only in an enabled Antigravity plugin` becomes `returns false for a github server only in an Antigravity plugin`; `hasGithubMcpServer` skips Antigravity plugin entries instead of calling plain `hasMcpServer(cwd, "github")`; the `Breaking Changes` behaviour row and the `gh-mcp` tip and `install.md` text drop Antigravity.
- **Q5 — Should the general GitHub setup advice name every host's file?** Every GitHub-tracker user sees a setup advisory that ends "Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`". OpenCode, Codex and Antigravity users see it too (#1121), so it points them at files their host does not read. It is the `tracker-setup-github` action in `buildTrackerSetupAdvisory`, `.bkit/core/engine/checks/after/github.ts:103`, the file Task 3 edits. → Resolved by the owner.
  - A) Fix the sentence in this change, inside Task 3 — one line in a file Task 3 already edits, but it widens the change past items 3 to 6.
  - B) Leave it out, with the deferral row `1041-tracker-setup-github-action-names-claude-cursor-only`, and fix it with item 8, when Codex and Antigravity get a bkit-written server — keeps the agreed scope; those users keep seeing the wrong file names until then.
  - Recommended: B) — `Decision order` step 2: your 2026-12-18 answer defines this change as items 3 to 6, and no repo fact (step 3) or best practice (step 4) overturns it. A scope change is yours to make (step 1).
  - Default if unanswered: the plan assumes B. If that is wrong, nothing breaks in code; the advisory keeps naming only the Claude and Cursor files until item 8.
- **Assumption [check this first]:** A clean `--codex` or `--antigravity` install leaves `.codex/hooks.json`, `.agents/plugins/bkit/hooks.json` and `.agents/plugins/bkit/plugin.json` fully containing their raw `.bkit/shared` templates: `install/modules/codex.ts:185-195` and `install/modules/antigravity.ts:168-203` write them with `writeTier2JsonContained` from the raw template, the same writer `.cursor/hooks.json` uses. → If wrong, every Codex or Antigravity consumer gets a false `tier2-json-drift`. Task 4's clean-install guard test catches it before merge.
- **Assumption [check this first]:** Codex keeps request headers in `[mcp_servers.<name>] http_headers` (bkit's own `.codex/config.toml:48`; https://developers.openai.com/codex/mcp), and Antigravity plugin MCP config keeps them in `mcpServers.<name>.headers` (the shape commit `e321fe5c6` passed `agy plugin validate` with). → If wrong for a host, its toolset reads `unknown`, and the toolset part stays silent for that host. It never fires falsely.
- **Assumption:** The #1121 rule stays: an `unknown` toolset fires only when Claude is installed (`buildGithubProjectAdvisory`, `github.ts:203`, and its tests in `github.test.ts` § installed-host gating). → If wrong, a Cursor or OpenCode install whose MCP config lost its header stays silent on the toolset part. A lost `github` server is still reported by `detectMissingMcpServers` for `.cursor/mcp.json` and by drift for `.opencode/opencode.json`.
- **Assumption:** A disabled `github` entry (`enabled: false`, `disabled: true`, or inside a disabled Antigravity plugin) no longer counts as configured, following `listMcpServers`. → If wrong, a consumer who disabled the server on purpose loses the token advisory; today any `github` key counts.
- **Assumption:** `bkit check` prints each advisory's `Detect:` text through `formatChecklist` (`checks/after/index.ts:117-160`, called from `commands/install/install.ts:559-573`), and `runPreflight` keeps only the first finding per `id` (`dedupeById`, `checks/before/index.ts:68-75`). → The Task 4 integration tests drift one file per `id` at a time, so they never depend on a second same-`id` finding surviving. If the output shape changes, those tests fail and name the gap.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1041
```

Or, to address the reasons first: `/bkit-plan #1041`
