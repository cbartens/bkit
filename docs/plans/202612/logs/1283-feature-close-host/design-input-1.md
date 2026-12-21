## Session Prompt — this run's, newer than everything below

$bkit-design #1283 publish=false

## Issue description — oldest

### Problem

`.agents/rules.md` (§ Provider parity and § Build on the host) requires every agent-facing or host-facing change to bring all five supported hosts (**Claude Code**, **Codex**, **Cursor**, **OpenCode**, and **Antigravity**) to parity — or as close to parity as each host allows, with any verified host limitation recorded in `.bkit/providers.md` or `.bkit/cloud.md`.

An audit of all 428 issues across `v6.0`–`v6.5` against `dev` (2026-12-18), refined after the owner re-check on 2026-12-19 to cut mechanical over-reach and close real remaining gaps, covers two classes of host-parity work plus a pre-release safeguard:

#### A. Closed issues in `v6.0`–`v6.4` with real host-parity gaps

1. **[#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041)** (`v6.4`, reopened): items 3–6 land now (`hasGithubMcpServer`, `detectProjectsToolset`, JSON containment drift for Codex and Antigravity, `GEMINI.md` in `MARKERED_TEXT_DRIFT_PATHS`). Item 8 (tracker MCP on install) waits on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) for Codex `.codex/config.toml` (and applies to Antigravity only if plugin HTTP-header `${BKIT_GH_TOKEN}` expansion is verified). *Item 7 (`bkit-preflight.sh` on Codex/OpenCode/Antigravity) is dropped as a verified cloud/hook boundary.*
2. **[#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952)** (`v6.4`, closed): follow-up [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) moved to `v6.4`. Measures idle on Claude Code, Codex, OpenCode, and Antigravity (Antigravity depends on `#688` Task 1 fixing packed step indices); **Cursor stays `null`** as a verified host limitation because local Cursor files carry chat start/end only, never per-call timestamps.
3. **[#1257 — Feature: Unblock bkit worktrees in Codex CLI and Desktop](https://github.com/cbartens/bkit/issues/1257)** (`v6.4`, closed): cross-host native desktop/CLI worktree follow-up [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258) moves to `v6.5` (unlike Codex, where the sandbox blocked `git worktree add`, bkit's `.worktrees/<fid>` already works on the other four hosts).
4. **[#1123 — Align MCP tool templates and host configs across all five hosts](https://github.com/cbartens/bkit/issues/1123)** (`v6.4`, **closed**): Cursor Serena lookup gap fixed in `13a0e6589`.
5. **[#1121 — Enable tracker advisories and diagnostics for Antigravity](https://github.com/cbartens/bkit/issues/1121)** (`v6.4`, built locally, `next:ship`): `bkit status`, `bkit doctor`, and `.bkit/core/.bkit/prompts.md` § Orchestrators aligned across all five hosts.
6. **[#985 — Install: settings merge cannot take back a permission bkit shipped](https://github.com/cbartens/bkit/issues/985)** (`v6.4`, reopened): narrowed to unifying the existing Claude, OpenCode, and Antigravity retired-entry pruners plus uniform `bkit check` reporting (no speculative pruning for `.cursor/hooks.json`, `.codex/hooks.json`, or `.codex/config.toml` while they have zero retired entries).
7. **[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)** (`v6.4`, reopened): `detectUserHostSettings` already checks stray `ask` rules on all five hosts; `alignmentFindings` adds Cursor's verified `~/.cursor/cli-config.json` `approvalMode` check (`"allowlist"` prompts outside the allowlist), documents that OpenCode has no separate global permission-mode preset outside its permission rules, and covers OpenCode V2 `permissions[]` (`effect: "ask"`) alongside V1 `permission.*`.
   - Cursor's user-level ask setting: `alignmentFindings` also reads `[ui] permission_mode` (and the older `ui.approval_mode`) in `~/.grok/config.toml`, the file the Cursor CLI (Grok Build) reads, and reports `"ask"` as a `host-user-permission-mode` advisory, with unit tests in `host-permissions.test.ts` (deferral `1143-cursor-grok-config-permission-mode-check`). The [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) field tests found the Cursor CLI ignores `~/.cursor/cli-config.json`, and the [#1143 plan revision of 2026-12-20](https://github.com/cbartens/bkit/issues/1143#issuecomment-7880243707) dropped its `approvalMode` check, so this is the Cursor check.
8. **[#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688)** (`v6.4`, reopened, `bkit:plan`): fixes Antigravity packed step indices (Q1=A), bounds `byAgent` names across all hosts (Q2=A), adds Codex and Antigravity/OpenCode subagent peaks **plus Claude Code `byAgent.orchestrator` peak (Q3=B)** so all four token-recording hosts share one shape, and counts `codex-guardian` (Q4=A). Cursor stays omitted (verified limitation: no per-call token counts).
9. **[#543 — Show unconfigured setup and adoption tips at workflow close](https://github.com/cbartens/bkit/issues/543)** (`v6.4`, reopened): fixes `tracker`, `gh-mcp`, and `bkit-output-json` wording in `.bkit/core/engine/checks/tips/catalogue.ts` **and** updates `OUTPUT_READER_DIRS` in `.bkit/core/engine/checks/tips/detect.ts:766` so `bkit-output-json` scans all five hosts' hook directories (not `.claude/hooks` alone).
10. **[#787 — Feature: Show authoring rules before every edit, including shell edits](https://github.com/cbartens/bkit/issues/787)** (`v6.4`, reopened, `bkit:build`): closes OpenCode's dropped `v.tier === "edit"` shell-edit GateGuard gap.
- *Dropped — [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) (closed as not planned): GUI launchers are for IDE hosts only; `bkit claude` and `bkit codex` are not wanted.*

#### B. Open issues in `v6.4` / `v6.5` aligned across all five hosts

11. **[#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)** (`v6.4`, open): aligned Task 1 (`PROMPTING_HOSTS`) and Task 2 across all five hosts (with verified no-prompt hook limit on Codex, OpenCode, and Antigravity).
12. **[#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)** (`v6.4`, open): aligned Antigravity effort step-up (`gemini-4-neon medium` → `high`) and documented Ollama's verified no-variant provider limit.
13. **[#1167 — Split authoring.md so a doc edit loads only the doc rules](https://github.com/cbartens/bkit/issues/1167)** (`v6.5`, open): added Antigravity (`.agents/plugins/bkit/hooks/bkit-gateguard.cjs`) to Task 3 and `gateguard-dogfood.integration.test.ts`.
14. **[#1130 — Broaden min-push defaults and add fullPushPaths override](https://github.com/cbartens/bkit/issues/1130)** (`v6.5`, open): fixed OpenCode (`.opencode/plugin/*`) and Antigravity (`.agents/plugins/bkit/hooks/*`) hook paths.
15. **[#1200 — Feature: Record workflow quota, token usage and cost across hosts](https://github.com/cbartens/bkit/issues/1200)** and **[#1201 — Record live subscription quota and usage on every workflow run](https://github.com/cbartens/bkit/issues/1201)** (`v6.5`, open): documented Cursor's verified no-token/no-quota limitation and added Codex Desktop `mcp__codex_app__get_usage_limits` to Task 4.
16. **[#983 — Cloud: manual dispatch misreads the issue, early failures are silent](https://github.com/cbartens/bkit/issues/983)** and **[#1010 — Cloud route: run it once per agent, or record that it ships unproven](https://github.com/cbartens/bkit/issues/1010)** (`v6.5`, open): five-host cloud matrix aligned (Antigravity Remote Agents only; no `bkit-cloud.yml` runner job).

#### C. Pre-release safeguard (owned directly by this issue)

17. **Pre-release check prompt (`.claude/agents/utility-pre-release-check.md`, `.opencode/agents/utility-pre-release-check.md`, `.codex/agents/utility-pre-release-check.toml`):** add a **Five-host parity** audit step checking every host-facing change in `{BASE}..HEAD` and release milestone issues across Claude Code, Codex, Cursor, OpenCode, and Antigravity, reporting any undocumented partial-host feature or check as a `HIGH` finding (not `CRITICAL` / `HOLD`). Cursor and Antigravity keep no copy because this is an internal bkit release-audit prompt they do not carry today.

### Outcome

Every real host-parity gap above is closed across all five supported hosts (without mechanical over-reach where a host concept does not apply), every verified host limitation is documented in `.bkit/core/.bkit/providers.md` / `.bkit/core/.bkit/cloud.md` / `.bkit/core/.bkit/jsonl.md`, and the three existing copies of `utility-pre-release-check` enforce a five-host parity audit (`HIGH` finding) before every release.

### Success criteria

- Every active item in Group A (`#1041` items 3–6 and narrowed item 8, `#1046`, `#985`, `#1143`, `#688` including Q3=B, `#543` including `OUTPUT_READER_DIRS`, `#787`, `#1121`, `#1123`) is closed across all five hosts or carries its verified host limitation in `.bkit/core/.bkit/providers.md` / `.bkit/core/.bkit/cloud.md` / `.bkit/core/.bkit/jsonl.md`.
- Every open issue in Group B (`#1234`, `#1192`, `#1167`, `#1130`, `#1200`/`#1201`, `#983`/`#1010`) has its scope, host list, hook paths, and pin tables aligned across all five hosts before build starts.
- `.claude/agents/utility-pre-release-check.md`, `.opencode/agents/utility-pre-release-check.md`, and `.codex/agents/utility-pre-release-check.toml` include an explicit **Five-host parity** audit step flagging any unrecorded partial-host feature or check as `HIGH`.
- Cross-host parity tests and `bkit check` pass across all five hosts after mirror refresh and `dist/` rebuild.

### Constraints and non-goals

- Follow `.agents/rules.md` § Provider parity and § Build on the host: close real parity gaps where a host supports the capability; record verified technical or architectural boundaries in `.bkit/providers.md` / `.bkit/cloud.md` / `.bkit/jsonl.md` instead of building speculative or mismatched features (such as IDE GUI launchers for CLI hosts or session-start cloud preflight hooks for hosts with no cloud issue-injection hook).
- Do not duplicate work already scoped to an open issue.
- Respect `bkit migrations` (propose a migration only when engine code would fail or write wrong data on an old shape, and obtain owner confirmation).

### Decisions already made

- Owner (2026-12-18): every feature or fix bkit works on must bring all five hosts to parity where it applies, with verified limitations documented.
- Owner (2026-12-18): pre-release parity findings are `HIGH` (not `CRITICAL`); update the three existing `utility-pre-release-check` copies (Claude, OpenCode, Codex); Antigravity has no `bkit-cloud.yml` runner job (known limitation); `#1046` stays in `v6.4`; `#1120` closed as not planned (GUI launchers are IDE-only).
- Owner (2026-12-19): stop over-reach across `#1041` (drop item 7; narrow item 8), `#985` (unify existing pruners only), `#1143` (Cursor `approvalMode` + OpenCode V2/no-preset note), and `#1258` (move back to `v6.5`); close avoidable gaps in `#688` (Q3=B: add Claude Code `byAgent.orchestrator`) and `#543` (`OUTPUT_READER_DIRS` in `detect.ts`); document verified host limitations (Cursor no per-call tokens or per-call timestamps, Antigravity cloud and transcript-only limits, no-prompt hook hosts, Ollama no-variant).

### Open questions

None — all open questions settled by owner on 2026-12-18 and 2026-12-19.

### Smallest fix

Add the **Five-host parity** (`HIGH` finding) audit step to `.claude/agents/utility-pre-release-check.md`, `.opencode/agents/utility-pre-release-check.md`, and `.codex/agents/utility-pre-release-check.toml`, and track the remaining `v6.4` parity issues (`#1041`, `#1046`, `#985`, `#1143`, `#688`, `#543`, `#787`, `#1121`, `#1234`, `#1192`) to completion.

### How it was found

Full audit of all 428 open and closed issues across `v6.0`–`v6.5` against live `dev` (2026-12-18), followed by a spec-by-spec verification against live engine code and host configs (2026-12-19).

### References

- Parent area: [#752 — Area: Agent hosts and model providers](https://github.com/cbartens/bkit/issues/752)
- Milestone thread: [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094)
- Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080)
- Pre-release prompts: `.claude/agents/utility-pre-release-check.md`, `.opencode/agents/utility-pre-release-check.md`, `.codex/agents/utility-pre-release-check.toml`
- Rules: `.agents/rules.md` § Provider parity and § Build on the host
- Active `v6.4` parity issues: [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041), [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046), [#1121 — Enable tracker advisories and diagnostics for Antigravity](https://github.com/cbartens/bkit/issues/1121), [#985 — Install: settings merge cannot take back a permission bkit shipped](https://github.com/cbartens/bkit/issues/985), [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143), [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688), [#543 — Show unconfigured setup and adoption tips at workflow close](https://github.com/cbartens/bkit/issues/543), [#787 — Feature: Show authoring rules before every edit, including shell edits](https://github.com/cbartens/bkit/issues/787), [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234), [#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)
- Closed / dropped: [#1123 — Align MCP tool templates and host configs across all five hosts](https://github.com/cbartens/bkit/issues/1123) (closed), [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) (dropped / closed as not planned)
- `v6.5` aligned issues: [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258), [#1167 — Split authoring.md so a doc edit loads only the doc rules](https://github.com/cbartens/bkit/issues/1167), [#1130 — Broaden min-push defaults and add fullPushPaths override](https://github.com/cbartens/bkit/issues/1130), [#1200 — Feature: Record workflow quota, token usage and cost across hosts](https://github.com/cbartens/bkit/issues/1200), [#1201 — Record live subscription quota and usage on every workflow run](https://github.com/cbartens/bkit/issues/1201), [#983 — Cloud: manual dispatch misreads the issue, early failures are silent](https://github.com/cbartens/bkit/issues/983), [#1010 — Cloud route: run it once per agent, or record that it ships unproven](https://github.com/cbartens/bkit/issues/1010)
- Related smooth-run settings (on hold for field tests): [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)

## Issue comment — posted 2026-12-18T06:44:04.000Z

### Tracker sync (2026-12-18)

Reopened `v6.3` issues with remaining five-host parity gaps and moved them to `v6.4` (`Ready`, `next:plan`):
- [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) (items 3–8 never landed on `dev`)
- [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123) (Cursor omitted from template parity sweep)
- [#1121 — Enable tracker advisories and diagnostics for Antigravity](https://github.com/cbartens/bkit/issues/1121) (`bkit status`, `bkit doctor`, and `prompts.md` § Orchestrators parity across all 5 hosts)
- [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) (`bkit claude` / `bkit codex` GUI launcher parity)
- [#985 — Install: settings merge cannot take back a permission bkit shipped](https://github.com/cbartens/bkit/issues/985) (retired-entry pruning across all merged host configs)
- [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143) (Cursor & OpenCode user-settings alignment parity in `host-permissions.ts`)

Updated open issues (and on-disk plan) in place to close parity gaps while keeping each in its existing milestone:
- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) (`v6.4`): aligned Task 1 (`PROMPTING_HOSTS`) and Task 2 (permission files + `verifyShellPermissionParity`) across all 5 hosts.
- [#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192) (`v6.4`): updated `docs/plans/202612/1192-feature-fix-loops-plan.md` (commit `322fcacc1`) and issue body to step up effort by one tier whenever a provider's raised `(model, effort)` matches normal (`gemini-4-neon medium` → `high` on Antigravity).
- [#1167 — Split authoring.md so a doc edit loads only the doc rules](https://github.com/cbartens/bkit/issues/1167) (`v6.5`): expanded Task 3 and `gateguard-dogfood.integration.test.ts` to add the GateGuard dogfood region to Antigravity (`.agents/plugins/bkit/hooks/bkit-gateguard.cjs`).
- [#1130 — Broaden min-push defaults and add fullPushPaths override](https://github.com/cbartens/bkit/issues/1130) (`v6.5`): fixed OpenCode (`.opencode/plugin/*`) and Antigravity (`.agents/plugins/bkit/hooks/*`) hook paths.
- [#1200 — Feature: Record workflow quota, token usage and cost across hosts](https://github.com/cbartens/bkit/issues/1200) (`v6.5`): documented Cursor's verified limitation alongside the other 4 hosts.
- [#1201 — Record live subscription quota and usage on every workflow run](https://github.com/cbartens/bkit/issues/1201) (`v6.5`): expanded Task 4 to cover Codex Desktop `mcp__codex_app__get_usage_limits` alongside Claude Desktop `mcp__ccd_session_mgmt__get_usage`.
- [#1010 — Cloud route: run it once per agent, or record that it ships unproven](https://github.com/cbartens/bkit/issues/1010) (`v6.5`) & [#983 — Cloud: manual dispatch misreads the issue, early failures are silent](https://github.com/cbartens/bkit/issues/983) (`v6.5`): clarified 5-host cloud status in `cloud.md` and cross-linked.

Cross-linked existing parity follow-ups (kept in their existing milestones; closed originals `#952` and `#1257` cross-linked without duplicating open issues):
- [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) (`v6.5`, follow-up to [#952 — Stats: split build time into work, tests, lock waits and owner waits](https://github.com/cbartens/bkit/issues/952))
- [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258) (`Future Releases`, follow-up to [#1257 — Feature: Unblock bkit worktrees in Codex CLI and Desktop](https://github.com/cbartens/bkit/issues/1257))

Remaining work owned directly by this issue (`v6.4`):
- Add a five-host parity audit step to `.claude/agents/utility-pre-release-check.md` so every release candidate checks `{BASE}..HEAD` and milestone issues for partial-host gaps.

## Issue comment — posted 2026-12-18T06:49:17.000Z

### Extended audit: `v6.0`, `v6.1`, and `v6.2` (2026-12-18)

Audited all 195 closed issues across `v6.0` (32), `v6.1` (87), and `v6.2` (76) against live `dev`. Most earlier single-host gaps were already closed in `v6.3`/`v6.4` (`#668` → `#1198`/`#1239`/`#1240`, `#700` → `#947`/`#1114`/`#1208`, `#803`/`#967`/`#999` → `#1006`/`#1143`/`#1171`, `#986`/`#988` → `#1041`).

Three closed issues still had live five-host parity gaps on `dev` — reopened and moved to `v6.4` (`Ready`, `next:plan`):
- [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) (was `v6`): `agentContextBlock` in `run-facts.ts` omits Codex completely and skips Antigravity/OpenCode subagent peaks despite `shared/chats.ts` reading them.
- [#543 — Show unconfigured setup and adoption tips at workflow close](https://github.com/cbartens/bkit/issues/543) (was `v6.1`): `tracker`, `gh-mcp`, and `bkit-output-json` tips in `catalogue.ts` still hardcode `.mcp.json` / `.cursor/mcp.json` / `.claude/hooks/`.
- [#787 — Feature: Show authoring rules before every edit, including shell edits](https://github.com/cbartens/bkit/issues/787) (was `v6.2`): OpenCode's `bkit-guardrails.js` drops `v.tier === "edit"`, leaving OpenCode without shell-edit advisories or per-file GateGuard checklists.

*(Also noted from `v6.2`: [#719 — Feature: Cloud variants: add --auto=codex and allow any tracker](https://github.com/cbartens/bkit/issues/719) added Codex alongside Claude, Cursor, and OpenCode, leaving Antigravity out of `--auto=` / `bkit-cloud.yml` — kept closed until the open question on Antigravity GitHub Actions cloud support in this issue is decided.)*

## Issue comment — posted 2026-12-18T12:35:32.000Z

## Owner answers, 2026-12-18

The owner answered the four open questions on [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) in the [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) manager chat on 2026-12-18. The #1094 manager relayed them here. The owner's exact words were "all as recommended", "6.4" for the milestone question, and "known limitation" for the Antigravity cloud question.

- **1a. How serious a pre-release finding is: `HIGH`.** When the pre-release check finds a feature or fix that works on only some of the five hosts and has no recorded host limitation, it reports a `HIGH` finding. It is not `CRITICAL`, so it does not hold the release on its own.
- **1b. Which copies of the pre-release check get the new step: yes, as recommended.** The five-host parity step goes into the three copies of the pre-release check that exist today: `.claude/agents/utility-pre-release-check.md`, `.opencode/agents/utility-pre-release-check.md` and `.codex/agents/utility-pre-release-check.toml`. Cursor and Antigravity get no copy, because they have none today.
- **1c. Milestone for the two follow-ups: `v6.4` ("6.4").** [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046) moves from `v6.5`, and [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258) moves from `Future Releases`. Both milestones are now set.
- **1d. Antigravity has no `bkit-cloud.yml` runner job: "known limitation".** bkit does not build an `agy` runner job. This issue's own work records it as a known host limitation in `.bkit/core/.bkit/cloud.md`: Antigravity runs in the cloud only through its own Remote Agents, not through GitHub Actions. That file has not been changed yet.

## Issue comment — posted 2026-12-18T23:28:34.000Z

Short version: **not all of the gaps under [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) make sense as written**, and **you caught a real avoidable gap in [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688)** — leaving out Claude Code's orchestrator peak is **not** a host limitation; it was only excluded to avoid expanding scope without asking you.

---

### 1. Re-check of all issues under [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283)

#### A. Specs/gaps that do NOT make sense (over-reaching or stale)

<!-- prettier-ignore -->
| Issue | What's wrong with the gap/spec | Recommendation |
| --- | --- | --- |
| [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) | **Already closed as not planned** after you stopped it (`bkit claude` / `bkit codex` launchers make no sense because Claude Code and Codex aren't IDEs). Still listed in `#1283`'s body as open work. | Cross it off `#1283` as dropped. |
| [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) (**items 7 & 8 only**) | **Items 3–6 are real bugs** and worth doing now. **Item 7** (shipping `bkit-preflight.sh` — the session-start cloud tracker guard — to Codex, OpenCode, and Antigravity) does **not** make sense: all three already have their own rules-read hooks (`bkit-rules.*`), Codex and OpenCode have **no** `SessionStart` hook event ([manifest.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/install/manifest.ts#L448-L496)), Antigravity has no `bkit-cloud.yml` runner, and `bkit-preflight.sh` only checks `GITHUB_ISSUE_ID` / `LINEAR_ISSUE_ID` in cloud background sessions. **Item 8** (writing tracker MCP on install) makes sense for Codex (`.codex/config.toml`), but for Antigravity it needs verification first (`agy mcp add` global config vs plugin `mcp_config.json` and `${BKIT_GH_TOKEN}` expansion). | Ship items 3–6; drop item 7 as a known cloud/hook boundary; scope item 8 to Codex (plus Antigravity only if plugin HTTP-header env expansion works). |
| [#985 — Install: settings merge cannot take back a permission bkit shipped](https://github.com/cbartens/bkit/issues/985) | Claude already has `RETIRED_SETTINGS_ENTRIES` ([write.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/install/write.ts#L599-L638)), OpenCode has `RETIRED_OPENCODE_BASH_ENTRIES`, and Antigravity has its hook prune. Adding retired-entry pruning right now for `.cursor/hooks.json`, `.codex/hooks.json`, and the not-yet-built `.codex/config.toml` (waiting on [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)) is speculative — none of those files have retired entries yet. | Keep it small: unify the existing Claude/OpenCode/Antigravity pruners into one table + `bkit check` coverage, instead of inventing unused pruning for files with zero retired entries. |
| [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143) | `detectUserHostSettings` ([host-permissions.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/checks/after/host-permissions.ts#L20-L45)) **already checks stray `ask` rules on all five hosts**. Only `alignmentFindings` (which checks global "permission mode" presets like Claude's `defaultMode` or Codex's `approval_policy`) omits Cursor and OpenCode — and OpenCode has no separate mode preset outside `permission.*: ask`. | Treat as a quick verification check, not a build assumption: confirm whether Cursor's `~/.cursor/cli-config.json` has a mode key; if neither Cursor nor OpenCode does, document it in [providers.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/.bkit/providers.md) and close. |
| [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258) | Real parity work, **but huge for `v6.4`**. [#1257 — Feature: Unblock bkit worktrees in Codex CLI and Desktop](https://github.com/cbartens/bkit/issues/1257) was urgent because Codex's sandbox literally broke `git worktree add` (`.git` was read-only). On Claude, Cursor, OpenCode, and Antigravity, bkit's own `.worktrees/<fid>` already works fine unless you opt into each host's native desktop worktree mode. | Consider moving `#1258` back to `v6.5` so it doesn't stall `v6.4`. |

#### B. Specs/gaps that DO make sense (real, high-value parity)

- [#787 — Feature: Show authoring rules before every edit, including shell edits](https://github.com/cbartens/bkit/issues/787) *(in build)*: Real bug — OpenCode's [bkit-guardrails.js](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/.opencode/plugin/bkit-guardrails.js#L132) drops `v.tier === "edit"`, leaving OpenCode with no shell-edit checklists.
- [#543 — Show unconfigured setup and adoption tips at workflow close](https://github.com/cbartens/bkit/issues/543): Real bug — [catalogue.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/checks/tips/catalogue.ts#L370-L388) hardcodes `.mcp.json` / `.cursor/mcp.json` / `.claude/hooks/`. **Extra catch not in the reopen comment:** `OUTPUT_READER_DIRS` in [detect.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/checks/tips/detect.ts#L766) also only scans `.claude/hooks` (missing `.cursor/hooks`, `.codex/hooks`, `.opencode/plugin`, `.agents/plugins/bkit/hooks`). Fix that too or the `bkit-output-json` tip stays Claude-only.
- [#1121 — Enable tracker advisories and diagnostics for Antigravity](https://github.com/cbartens/bkit/issues/1121) *(built locally, `next:ship`)*: Clean, sensible parity across `bkit status`, `bkit doctor`, and `prompts.md` § Orchestrators for all five hosts.
- [#1123 — Align MCP tool templates and host configs across all five hosts](https://github.com/cbartens/bkit/issues/1123) *(closed)*: Fixed a real Serena lookup bug in `.cursor/mcp.json`.
- [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046): Real parity gap — with two important dependencies (see section 2 below: Cursor has no per-call timestamps, and Antigravity needs `#688` Task 1 first).
- **Group B spec cleanups** — all sensible and targeted:
  - [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) (aligned Cursor in Task 2).
  - [#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192) (fixed Antigravity's no-op raise and Ollama's no-variant exception).
  - [#1167 — Split authoring.md so a doc edit loads only the doc rules](https://github.com/cbartens/bkit/issues/1167) (added Antigravity to GateGuard dogfood).
  - [#1130 — Broaden min-push defaults and add fullPushPaths override](https://github.com/cbartens/bkit/issues/1130) (fixed wrong OpenCode/Antigravity hook paths).
  - [#1200 — Feature: Record workflow quota, token usage and cost across hosts](https://github.com/cbartens/bkit/issues/1200) & [#1201 — Record live subscription quota and usage on every workflow run](https://github.com/cbartens/bkit/issues/1201) (added Codex Desktop's `mcp__codex_app__get_usage_limits` to Task 4; documented Cursor's limit).
  - [#983 — Cloud: manual dispatch misreads the issue, early failures are silent](https://github.com/cbartens/bkit/issues/983) & [#1010 — Cloud route: run it once per agent, or record that it ships unproven](https://github.com/cbartens/bkit/issues/1010) (consistent with Antigravity cloud being a known limit — and note [cloud.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/.bkit/cloud.md#L31) already documents Antigravity Remote Agents).

---

### 2. Do we really get parity where it matters? (Avoidable gaps vs. real host limits)

#### Avoidable gaps STILL being left behind (no technical limit)

1. **Claude Code missing `byAgent.orchestrator` peak in [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) (Q3):**
   - **Not a host limitation.** In [run-facts.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/commands/workflow/run-facts.ts#L1053-L1070), the Claude Code branch already calls `readChatSync(entry)`, which already returns `chat.main` (every orchestrator model call with timestamp and tokens, [chats.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/shared/chats.ts#L1892-L1898)). It simply loops over `chat.subs` and ignores `chat.main`.
   - Leaving it out creates a fresh 3-vs-1 mismatch: Codex, Antigravity, and OpenCode will record `orchestrator` + subagents, while Claude Code records subagents only. Adding it is ~8 lines in the same function TASK 2 already edits.
2. **`OUTPUT_READER_DIRS` in [#543 — Show unconfigured setup and adoption tips at workflow close](https://github.com/cbartens/bkit/issues/543):**
   - As noted above, [detect.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/checks/tips/detect.ts#L766) still only scans `.claude/hooks`, not the other four hosts' hook directories.
3. **`utility-pre-release-check` only on Claude, Codex, and OpenCode ([#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283), answer 1b):**
   - Not a host limit — just an internal bkit release-audit prompt (not shipped to consumers). Fine to keep as-is unless you want to run pre-release checks from Cursor or Antigravity.
4. **Unattended smooth-run settings ([#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)):**
   - Currently on hold for cross-host field tests. That's the right call, just remember day-to-day unattended parity across hosts won't be complete until `#1282` lands.

#### Genuine known host limits (verified technical boundaries)

<!-- prettier-ignore -->
| Remaining exclusion | Why it's a real host limit (not an oversight) |
| --- | --- |
| **Cursor: no context peaks (`#688`), no token/quota stats (`#1200`/`#1201`), no per-turn idle time (`#1046`)** | Verified in [chats.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/shared/chats.ts#L1270-L1275): Cursor's local databases and transcripts store **no per-call token counts** and **no per-call timestamps** (only chat start/end). *(Note: `#1046` should explicitly state Cursor cannot measure mid-chat 5-minute idle gaps.)* |
| **Antigravity: no `bkit-cloud.yml` runner job (`#1283`, `#983`/`#1010`)** | Antigravity runs in the cloud only via Google's Remote Agents, not a GitHub Actions runner ([cloud.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/.bkit/cloud.md#L31)). |
| **Antigravity: transcript-only chats don't roll up subagents (`#688`)** | Conversations without a `.db` entry have no parent-link field in `transcript.jsonl`, so bkit cannot match child to parent. |
| **Codex, OpenCode, Antigravity: no interactive `ask` prompt from hooks (`#1234`, `#1143`)** | Their hook contracts cannot pause for a human Allow dialog ([providers.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/.bkit/providers.md#L60-L102)), so bkit uses hard-deny / refuse-once instead. |
| **Ollama: no effort step-up (`#1192`)** | OpenCode's Ollama provider rejects any `variant:` field as a hard error. |

---

### 3. Recommendation on accepting the [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) plan

**Accept the plan with one change — switch Q3 to Option B:**

- **Q1 → A (Fix the Antigravity reader in this plan): Yes.** Without it, Antigravity's packed protobuf step list leaves all ~92k live calls untimed, breaking both `#688` and `#1046` (idle time) on Antigravity.
- **Q2 → A (Apply `MODEL_ENTRY_AGENT` name validation on all hosts): Yes.** One clean rule for the `byAgent` keys written to `.bkit/stats.jsonl`.
- **Q3 → B (Add `byAgent.orchestrator` for Claude Code too): Override the recommendation.** There is no host limit — `readChatSync` already loads `chat.main`. Taking A leaves Claude Code as the only token-recording host without an orchestrator peak. Taking B gives all four token-recording hosts the exact same `outcome.context` shape (just expect Claude Code's `orchestrator` peak to appear in `bkit stats` alongside Codex, Antigravity, and OpenCode).
- **Q4 → A (Count Codex's `codex-guardian` built-in approval reviewer): Yes, with eyes open.** It matches how Claude Code counts built-in subagents (`Explore`, `general-purpose`) and avoids a brittle allow-list. Just expect `codex-guardian` to show high peaks (up to ~247k, over the 160k cap) in `bkit stats` because Codex copies parent context into its reviewer.

If you'd like, I can also update the issue body/comments on [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) (and [#543 — Show unconfigured setup and adoption tips at workflow close](https://github.com/cbartens/bkit/issues/543) / [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046)) once you confirm which adjustments you want.

## Issue comment — posted 2026-12-18T23:38:20.000Z

## Scope & spec re-check applied (owner, 2026-12-19)

Updated this issue body in place and applied every owner-approved revision across linked issues (see [comment 7856284579](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856284579)):

### Changed items
- [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041): kept items 3–6; narrowed item 8 (after [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)) to Codex `.codex/config.toml` (and Antigravity only if plugin HTTP-header `${BKIT_GH_TOKEN}` expansion is verified).
- [#985 — Install: settings merge cannot take back a permission bkit shipped](https://github.com/cbartens/bkit/issues/985): narrowed to unifying existing Claude, OpenCode, and Antigravity retired-entry pruners + uniform `bkit check` reporting.
- [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143): live config check verified Cursor `~/.cursor/cli-config.json` has top-level `"approvalMode"` (add to `alignmentFindings`); OpenCode has no separate global permission-mode preset outside its permission rules (document, and check V2 `permissions[]` `effect: "ask"` alongside V1 `permission.*`).
- [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258): moved milestone from `v6.4` → `v6.5`.
- [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688): recorded owner decisions **Q1=A, Q2=A, Q3=B (add Claude Code `byAgent.orchestrator`), Q4=A**; flagged for plan revision before `/bkit-build`.
- [#543 — Show unconfigured setup and adoption tips at workflow close](https://github.com/cbartens/bkit/issues/543): expanded reopen scope to also update `OUTPUT_READER_DIRS` in `.bkit/core/engine/checks/tips/detect.ts:766` across all five hosts' hook directories.
- [#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046): updated plan in place to exclude Cursor (`time.split.idle: null` — verified no per-call timestamps, preventing >5 min active Cursor runs from being falsely scored as 100% idle) and added `#688` to `bkit:blocked-by` for Antigravity packed step indices.

### Dropped
- [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120): already closed as not planned (`bkit claude` / `bkit codex` launchers are unnecessary for non-IDE hosts); removed from active `#1283` scope.
- `#1041` item 7 (`bkit-preflight.sh` on Codex, OpenCode, Antigravity): dropped as a verified cloud/hook boundary (all three already ship `bkit-rules.*`; `bkit-preflight.sh` is only for cloud background sessions that inject `LINEAR_ISSUE_ID` / `GITHUB_ISSUE_ID` at session start).
- `#985` speculative pruning for `.cursor/hooks.json`, `.codex/hooks.json`, and `.codex/config.toml`: dropped (YAGNI; zero retired entries exist for those files).

Verified host limitations are being documented in `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/cloud.md`, and `.bkit/core/.bkit/jsonl.md`. Please review these revisions.

## Issue comment — posted 2026-12-18T23:41:42.000Z

Done — all specs, issues, milestones, and host-limitation docs are updated.

---

### 1. In-flight issues — what to tell the [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) manager

Only **one** issue whose spec changed is currently in flight:

<!-- prettier-ignore -->
| Issue | Current state | Action for the `#1094` manager |
| --- | --- | --- |
| **[#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688)** | **IN FLIGHT (`bkit:plan`)** — worktree `.worktrees/688-stats-run-tokens` is open with an active plan lock, waiting on your plan acceptance. | **Tell the manager: DO NOT accept the plan as-is or start `/bkit-build #688` yet.** Answer the 4 questions as **Q1=A, Q2=A, Q3=B, Q4=A**, and have the planner revise `plan-v2-reviewed.md` (TASK 2 + Derived Test Matrix + `.bkit/jsonl.md`) to add Claude Code's `byAgent.orchestrator` peak before building. (Recorded in [comment 7856454689](https://github.com/cbartens/bkit/issues/688#issuecomment-7856454689).) |
| [#787 — Feature: Show authoring rules before every edit, including shell edits](https://github.com/cbartens/bkit/issues/787) | **IN FLIGHT (`bkit:build`, active in `#1094`)** — building Group 11 in `.worktrees/787-show-authoring-rules`. | **No change needed** — let it finish. |
| [#1121 — Enable tracker advisories and diagnostics for Antigravity](https://github.com/cbartens/bkit/issues/1121) | **IN FLIGHT (`next:ship`, active in `#1094`)** — built locally in `.worktrees/1121-enable-tracker-advisories`. | **No change needed** — ready to ship. |
| [#1041](https://github.com/cbartens/bkit/issues/1041), [#985](https://github.com/cbartens/bkit/issues/985), [#1143](https://github.com/cbartens/bkit/issues/1143), [#543](https://github.com/cbartens/bkit/issues/543), [#1046](https://github.com/cbartens/bkit/issues/1046), [#1258](https://github.com/cbartens/bkit/issues/1258), [#1283](https://github.com/cbartens/bkit/issues/1283) | **Not in flight** (no active worktree or lock). | Safe — tell the manager that `#1258` moved out of `v6.4` to `v6.5`, and that `#1046` now depends on `#688` landing first (for Antigravity timestamps). |

---

### 2. Tracker & plan updates applied

- **[#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283)** — edited body in place and posted [summary comment](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856455248) removing dropped items (`#1120`, `#1041` item 7, `#985` speculative pruning), moving `#1258` to `v6.5`, and adding `#688` Q3=B, `#543` `OUTPUT_READER_DIRS`, and `#1046` Cursor limit.
- **[#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041)** — posted [scope revision](https://github.com/cbartens/bkit/issues/1041#issuecomment-7856436731): kept items 3–6, dropped item 7 (`bkit-preflight.sh` on Codex/OpenCode/Antigravity) as a verified cloud/hook boundary, and narrowed item 8 (after [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282)) to Codex `.codex/config.toml` (plus Antigravity only if plugin `${BKIT_GH_TOKEN}` header expansion is verified).
- **[#985 — Install: settings merge cannot take back a permission bkit shipped](https://github.com/cbartens/bkit/issues/985)** — posted [scope revision](https://github.com/cbartens/bkit/issues/985#issuecomment-7856437173): narrowed to unifying the existing Claude/OpenCode/Antigravity pruners + uniform `bkit check` reporting; dropped speculative pruning for `.cursor/hooks.json`, `.codex/hooks.json`, and `.codex/config.toml`.
- **[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)** — posted [scope revision](https://github.com/cbartens/bkit/issues/1143#issuecomment-7856437571) after live config inspection:
  - **Live catch on Cursor:** `~/.cursor/cli-config.json` **does** have a real top-level `"approvalMode"` key (`"allowlist"` prompts outside `permissions.allow`), so Cursor gets an `alignmentFindings` check.
  - **OpenCode:** verified no separate global mode preset outside permission rules (documented), plus check OpenCode V2's `permissions[]` (`effect: "ask"`) in `jsonAsks` alongside legacy V1 `permission.*`.
- **[#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258)** — moved milestone from `v6.4` → `v6.5` and posted [comment](https://github.com/cbartens/bkit/issues/1258#issuecomment-7856452798).
- **[#543 — Show unconfigured setup and adoption tips at workflow close](https://github.com/cbartens/bkit/issues/543)** — posted [scope revision](https://github.com/cbartens/bkit/issues/543#issuecomment-7856453429) adding `OUTPUT_READER_DIRS` in [detect.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/checks/tips/detect.ts#L766) across all five hosts' hook directories.
- **[#1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1046)** — edited plan body in place and posted [revision comment](https://github.com/cbartens/bkit/issues/1046#issuecomment-7856454340):
  - **Live bug prevented:** `cursorRecords` in [chats.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/shared/chats.ts#L1270-L1275) emits only two `kind: "time"` records per chat (`start` and `end`). Passing those to `activeSpans` would have falsely marked every >5 min active Cursor run as **100% idle**. Task 1 now explicitly filters out `"cursor"` (with a unit test) so Cursor stays `idle: null`.
  - Added `#688` to `bkit:blocked-by` so Antigravity packed step indices are fixed before `#1046` measures Antigravity.
- **[#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688)** — posted [owner decisions & revision request](https://github.com/cbartens/bkit/issues/688#issuecomment-7856454689) (**Q1=A, Q2=A, Q3=B, Q4=A**).

---

### 3. Verified host limitations documented on `dev`

Committed locally as `1c93c9723` (`docs(1283): document verified five-host limitations bkit [skip ci]`, not pushed; untouched parallel agent file `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md` left alone):

- [providers.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/.bkit/providers.md) (re-mirrored to [.bkit/providers.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/providers.md)): added a **Verified host limitations** summary table (linking each boundary to its canonical section), noted why Claude and Codex have no GUI launcher verb under § macOS GUI-isolation, and noted OpenCode has no separate global permission-mode preset.
- [cloud.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/.bkit/cloud.md) (re-mirrored to [.bkit/cloud.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/cloud.md)): documented why Codex, OpenCode, and Antigravity carry no `bkit-preflight.sh` tracker guard under § Session guard per tracker.
- [jsonl.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/.bkit/jsonl.md) (re-mirrored to [.bkit/jsonl.md](file:///Users/christian/Documents/GitHub/bkit/.bkit/jsonl.md)): noted Cursor's verified limits directly on `time.split.idle` (no per-call timestamps) and `outcome.context` (no per-call token counts).

**Checks run:**
- `pnpm tsx .bkit/core/engine/cli.ts upgrade` — clean (3 core docs re-rendered, 0 conflicts, dry-run 0 writes).
- Unit test [shipped-docs-refs.test.ts](file:///Users/christian/Documents/GitHub/bkit/.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts) — 309 passed (zero internal issue numbers or ledger keys in shipped docs).
- `prettier --check` on all 6 modified Markdown files — passed (`lint-staged` also passed on commit).
- `pnpm tsx .bkit/core/engine/cli.ts check` — exited 0 (0 blockers).

## Issue comment — posted 2026-12-19T23:04:54.000Z

**Pre-release gate on hold (owner, 2026-12-20).** The step that turns host-parity checks into a gate before a release waits until the field tests for #1282 — Ship aligned smooth-run host settings across all five hosts (https://github.com/cbartens/bkit/issues/1282) are done, because some of its checks come from their results. The re-opened gaps this issue lists are still closed one by one.

The owner's words, relayed by the #1094 manager, in reply to "Hold #1279 and the #1283 pre-release gate until #1282's field tests are done, and let #1234 carry on?": "Yes, as recommended".

## Issue comment — posted 2026-12-19T23:05:52.000Z

**Linked to [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) (owner, 2026-12-20).** When #1282's field tests finish, their results MUST be checked against the work already done on this issue, and a fix filed for each mismatch. The checklist is on #1282. The owner's words, relayed by the #1094 manager: "make a note in 1282 as well as all of these issues linking to 1282 and once 1282 is done you MUST check the results agains work already done".

## Issue comment — posted 2026-12-20T04:00:21.000Z

## Unblocked: #1282 field tests are done

The [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) field tests are done, so the pre-release gate work here can continue. Two checks for the gate come from the results ([check comment](https://github.com/cbartens/bkit/issues/1282#issuecomment-7880132857)):

- **Cursor hook event names:** every key in the shipped `.cursor/hooks.json` must be an event Cursor knows. One unknown key makes Cursor reject the whole file. The template fix is [#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop](https://github.com/cbartens/bkit/issues/1289), and the pre-release gate should catch the next one.
- **Grok Build compatibility.** The Cursor CLI now runs on Grok Build `2.0.25` ([comment 7879524096](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096)), and three things differ there:
  - The two `preToolUse` hooks (`Read|TabRead`, `Write|Delete`) never match Grok's `Shell` tool.
  - Grok runs Cursor hook entries only when the user-level `cursor_hook_entries` setting is on.
  - `.cursor/agents` did not load.

## Issue comment — posted 2026-12-21T05:08:01.000Z

Ledger check, 2026-12-21: a sweep of every open deferral and failure found 3 rows that this issue covers. They now point at this issue with status `TRIAGED` (local `dev` commit 3e752d2a8, not pushed yet). Close them in the change that lands this issue.

**Already described in this issue**

- `688-oos-1283-context-parity-gate` (`docs/deferrals.jsonl`, MEDIUM): A pre-release check that fails when a Platform has no outcome.context branch and no .bkit/providers.md limitation row
- `1041-codex-antigravity-tracker-mcp-install` (`docs/deferrals.jsonl`, MEDIUM): bkit install writes no tracker MCP server for Codex (.codex/config.toml) and Antigravity (.agents/plugins/bkit/mcp_config.json), so a Codex-only or Antigravity-only consumer has no tracker MCP fallback

**Proposed additions to this issue's scope** (not yet in the issue text)

- `1143-cursor-grok-config-permission-mode-check` (`docs/deferrals.jsonl`, MEDIUM): Read `[ui] permission_mode` (and the older `approval_mode`) in `~/.grok/config.toml` in the same `alignmentFindings` check [#1283 — Feature: Close host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) adds for Cursor.

## Issue comment — posted 2026-12-21T05:46:33.000Z

## Plan revision: ledger rows written into the issue (2026-12-21)

The owner approved writing the additions proposed in the [ledger check comment](https://github.com/cbartens/bkit/issues/1283#issuecomment-7902232776) into this issue's description. One item was added. Nothing else in the description changed, and no task was renumbered.

### Changed items

- **Group A, item 7**, new sub-bullet: `alignmentFindings` reads `[ui] permission_mode` (and the older `ui.approval_mode`) in `~/.grok/config.toml`, the file the Cursor CLI reads, and reports `"ask"` as a `host-user-permission-mode` advisory, with unit tests in `host-permissions.test.ts`. Deferral `1143-cursor-grok-config-permission-mode-check`.

### Two things to check

- Item 7 still says `alignmentFindings` adds a `~/.cursor/cli-config.json` `approvalMode` check. The [#1143 plan revision of 2026-12-20](https://github.com/cbartens/bkit/issues/1143#issuecomment-7880243707) dropped that check after the [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282) field tests found the Cursor CLI and IDE ignore that file. Item 7's own text was not changed; the new sub-bullet says the `~/.grok` read is now the Cursor check.
- The new check changes `.bkit/core/engine/checks/after/host-permissions.ts`, a sensitive file, so it needs your sensitive-file approval when it is built.

## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

None.

### Assumed, not confirmed

- Q1 Draft acceptance scenario: A) Yes, the draft becomes the design's starting point (manager assumption) — step 3: The latest issue revision and field evidence identify Grok's configuration and distinguish it from the ignored Cursor file.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** not reviewed by a human; built from the issue and the defaults. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

As a release reviewer, I can see which changes work on all five hosts, which have verified limitations, and which leave users without expected behavior. As a Cursor CLI user, I get a warning when Grok’s configuration asks for approval.

#### Success Criteria

- All three existing release reviewers cover changes since the release base and issues in the release milestone across Claude Code, Codex, Cursor, OpenCode and Antigravity.
- An undocumented gap receives a `HIGH` finding. That finding alone does not put the release on hold.
- Each host has context reporting or a documented, verified limitation.
- The review catches unknown Cursor hook events and identifies Grok’s hook and agent compatibility limits.
- `bkit check` warns on Grok’s `[ui] permission_mode = "ask"` or its older `approval_mode` equivalent. Cursor’s obsolete `approvalMode` setting does not trigger this warning.

#### Key Edge Cases

The [field tests](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096) establish which file Grok reads. The [issue revision](https://github.com/cbartens/bkit/issues/1283#issuecomment-7902932745) specifies the warning. Exact approval to edit `host-permissions.ts` remains open.

The [existing install plan](../../1041-host-neutral-install-plan.md#L215) retains tracker installation work after [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). That issue keeps tracker configuration consumer-owned. The design will track this dependency without duplicating the work or claiming it has shipped.

#### Process Sketch

- WHEN a change supports only some hosts → THEN the reviewer names each gap and its evidence.
- WHEN a verified host limit explains the difference → THEN the reviewer cites it.
- WHEN Cursor rejects an unknown event or Grok cannot run a hook → THEN the reviewer distinguishes the two causes.
- WHEN Grok’s user configuration requests approval → THEN the user sees an advisory and their settings stay unchanged.
