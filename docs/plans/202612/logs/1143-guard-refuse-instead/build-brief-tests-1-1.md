# Brief: group 1 — OpenCode user-settings alignment in `bkit check` (tests)

Plan: Close the OpenCode user-settings alignment gap Implementation Plan

## Why and what

### Context

**Workstreams:** None. No parent design exists; this plan covers the re-opened gap of #1143 only, with no workstream dependencies.

**Scope source.** The newest #1143 comment, "Scope revision (owner, 2026-12-19)", sets the scope. #1143 landed on `dev` as `09736d04d` on 2026-12-05 and was re-opened under #1283 on 2026-12-18 for one five-host parity gap. The landed plan `docs/plans/202612/1143-guard-refuse-instead-plan.md` is context only. Per the owner's #1283 guidance ([comment 7856515522](https://github.com/cbartens/bkit/issues/1283#issuecomment-7856515522)), a re-opened issue closes only its identified host gaps; it is not re-planned.

**Problem.** `bkit check` reports user-level host settings that make a host stop and ask a person, which halts an unattended run. `detectUserHostSettings` in `.bkit/core/engine/checks/after/host-permissions.ts` reads the user-level file of all five hosts (`USER_FILES`), but:

- `alignmentFindings` checks a permission or approval mode for Codex (`approval_policy`, `approvals_reviewer`, sandbox keys), Claude (`permissions.defaultMode`) and Antigravity (`permissionPreset`) only. Cursor needs no branch: the #1282 field tests ([Cursor CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096), [Cursor IDE](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183)) found that Cursor CLI grok 2.0.25 reads `~/.grok/config.toml` and ignores `~/.cursor/cli-config.json` (`"approvalMode": "allowlist"` there had no effect in any mode), and Cursor IDE 3.35.11 keeps its Run Mode in app state. No Cursor file `bkit check` reads holds a prompting mode.
- `jsonAsks` reads OpenCode's V1 `permission` map (`permission.<tool>: "ask"` or `permission.<tool>.<pattern>: "ask"`) only. OpenCode 2.1.4 also accepts a top-level V2 `permissions` array of rules `{ action, resource, effect }`, where `effect` is `allow`, `deny` or `ask` (the `Permission.Rule` schema in the installed `opencode` binary). An `ask` rule there halts a run the same way and is not reported today.

**Already on `dev`.** Commit `1c93c9723` added the OpenCode boundary ("no separate global permission-mode preset outside its permission rules") to `.bkit/core/.bkit/providers.md` § Verified host limitations and § Guardrails (live-check table). This plan adds no second copy there; it adds the matching code comment in `host-permissions.ts`, as the scope revision asks.

**Goal.** `bkit check` lists OpenCode V2 `ask` rules beside V1 ones, in both the user-level file and the repo-root `opencode.json`, and the `providers.md` § Guardrails live-check table records the measured Cursor result. Every finding stays an advisory, and no file is written.

**Related Issues:**

- #1143 — Guard: refuse once instead of asking; manager reviews retries (open) — https://github.com/cbartens/bkit/issues/1143
- #1283 — Feature: Close host parity gaps and gate them pre-release (open) — https://github.com/cbartens/bkit/issues/1283
- #1234 — Let the owner answer from any chat through the host's Allow prompt (open) — https://github.com/cbartens/bkit/issues/1234
- #1279 — Check ideal host settings at manage start via bkit tips (open) — https://github.com/cbartens/bkit/issues/1279. Its Task 1 updates `host-permissions.ts` to "refine Claude/Codex/Antigravity/Cursor/OpenCode smooth-run checks", whose OpenCode part Task 1 closes, and to exempt #1234's `--by=owner` ask rows. Same functions and test file as Task 1; landing order is Q6 (owner answer A: this plan lands first, and #1279 reuses the findings from Task 1).
- #1282 — Ship aligned smooth-run host settings across all five hosts (open, revision awaiting owner review) — https://github.com/cbartens/bkit/issues/1282. Its Task 2 changes the Codex branch of `alignmentFindings`, passes `cwd` to `detectUserHostSettings` and replaces the `approval_policy = "untrusted"` test in `host-permissions.test.ts`; its Task 3 changes the Claude and Antigravity branches; its Task 5 edits other sections of `.bkit/core/.bkit/providers.md`, not the § Guardrails live-check table that Task 2 edits. Landing order is Q6 (owner answer A: #1282 merges onto this plan's change).
- #1171 — Use each host's own hard deny, with bkit's guard filling the gaps (closed) — https://github.com/cbartens/bkit/issues/1171
- #1280 — Document what makes bkit-manage runs smooth across every host (closed) — https://github.com/cbartens/bkit/issues/1280
- #985 — Install: settings merge cannot take back a permission bkit shipped (open) — https://github.com/cbartens/bkit/issues/985
- #1041 — Host-neutral install and checks sit in the Claude and Cursor parts (open) — https://github.com/cbartens/bkit/issues/1041
- #1069 — Live desktop-app checks (open) — https://github.com/cbartens/bkit/issues/1069
- #249 — Claude/Cursor/OpenCode YOLO mode (open) — https://github.com/cbartens/bkit/issues/249

---

### Narrative

The owner runs `bkit check` on a machine where OpenCode would stop an unattended run to ask a person. `bkit check` names the setting, the file and the fix, and changes no file.

### Success Criteria

(1) `bkit check` lists OpenCode V2 `permissions` rules with `effect: "ask"` in the user-level file and the repo-root `opencode.json`, beside V1 `permission` asks. (2) Every new finding is an advisory, and no host file is written. (3) `host-permissions.ts` states in a code comment that OpenCode has no separate global permission-mode preset, so its only user-level check is its ask rules.

### Out of Scope

The issue has no `Out of Scope` section; its `Constraints and non-goals` describe the landed 2026-12-05 build. The plan leaves out:

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Reading `[ui] permission_mode` in `~/.grok/config.toml`, the user-level mode of the newer unified Cursor CLI | `Exempt`: the #1282 field tests confirmed grok 2.0.25 reads this file and not `~/.cursor/cli-config.json`, but adding a sixth user-level file widens scope | `docs/deferrals.jsonl` key `1143-cursor-grok-config-permission-mode-check` (`needs-decision`); #1283 |
| Per-agent OpenCode rules (`agent.<name>.permission`, `agent.<name>.permissions`) | `Exempt`: the scope revision names the top-level V1 map and V2 array only (Q5, owner answer A) | `docs/deferrals.jsonl` key `1143-opencode-per-agent-permission-asks` (`needs-decision`) |
| The Cursor cell of the `providers.md` § Permissions / auto-approve Modes row reads "Implicit per-mode (Composer / Agent / Background)" | `Moot`: the deferral assumed the CLI's `approvalMode` is a real mode setting, and the #1282 field tests showed the CLI does not read it | Deferral `1143-providers-md-cursor-modes-cell-names-cli-approval-mode` closed with this revision; #1282 Task 5 rewrites the Modes row from the field results |
| Cursor `sandbox.mode` / `--sandbox` in `~/.cursor/cli-config.json` | `Moot`: the #1282 field tests showed neither Cursor CLI grok 2.0.25 nor Cursor IDE 3.35.11 reads that file | Deferral `1143-cursor-cli-sandbox-mode-unattended-check` closed with this revision; #1282 Task 5 documents the IDE Run Mode that does matter |
| Claude `permissions.defaultMode = "manual"`, the prompting mode name in Claude 2.1.353 per #1282's field test, which the Claude branch of `alignmentFindings` does not flag (it flags `"default"` and `"plan"`) | `Exempt`: a separate host gap in the same function, outside the scope revision | `docs/deferrals.jsonl` key `1143-claude-default-mode-manual-not-flagged` (`scope-declared`); #1282 Task 3, which closes the deferral when it lands |
| The re-opened feature reuses its log folder, which still holds the landed build's artifacts (`build-tests-red-1-1.md`, `build-plan-verify-1-1.md`, `build-group-gate-1-1.md`) and build rows in `status.jsonl` whose names and group numbers the new Group 1 reuses; confirming that `/bkit-build` scopes resume and red records to the new invocation | `Exempt`: workflow-engine work outside this plan's touched surfaces | `docs/deferrals.jsonl` key `1143-reopened-feature-log-folder-build-resume-scoping` (`scope-declared`); a workflow-engine change |

### Sensitive-file changes

**Sensitive-file changes:**
- `.bkit/core/engine/checks/after/host-permissions.ts` (`bkit check` code), Task 1: reads the OpenCode V2 `permissions` array in `jsonAsks`, and adds the OpenCode boundary comment. The revision of 2026-12-20 removes the Cursor `approvalMode` advisory from the approved change and adds nothing to it. Approved by the owner ("Yes" to "Accept the #1143 plan, including the host-permissions.ts and .bkit/version edits and the Cursor check before the build?", relayed by the #1094 manager on 2026-12-20).
- `dist/checks/after/host-permissions.js` (compiled `bkit check` code), Task 2: regenerated by `pnpm build` from the source above, with no hand edit.
- `.bkit/version` (canonical hashes that `bkit check` drift detection compares), Task 2: the `.bkit/providers.md` hash is re-pinned by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with no hand edit. The revision of 2026-12-20 changes which `providers.md` row the re-pin follows (the § Guardrails live-check table Cursor row, not the § Smooth managed runs Cursor row), and the owner re-confirmed this item ("yes accept 1143 and approve .bkit/version", 2026-12-20). Approved by the owner ("Yes" to "Accept the #1143 plan, including the host-permissions.ts and .bkit/version edits and the Cursor check before the build?", relayed by the #1094 manager on 2026-12-20).

## Where it fits

- Group 1: OpenCode user-settings alignment in `bkit check` — this group
  - TASK 1: List OpenCode V2 `permissions` ask rules in `jsonAsks`, and state the OpenCode boundary in a code comment — open
  - TASK 2: Record the measured Cursor result in `providers.md`, rebuild `dist/`, re-render the mirrors and dogfood `bkit check` — no tests to write (code step still open)

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** List OpenCode V2 `permissions` ask rules in `jsonAsks`, and state the OpenCode boundary in a code comment
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need? and § Test first
  - **READ:** `.bkit/core/.bkit/providers.md`: § Verified host limitations, OpenCode row ("No separate global permission-mode preset outside its permission rules (`permission` map / `permissions` array)"), the wording the code comment matches
  - **UPDATE:** `jsonAsks` in `.bkit/core/engine/checks/after/host-permissions.ts`: when `doc["permissions"]` is an array, each entry that is an object with a string `action` and `effect === "ask"` adds `{action}.{resource}: ask`, or `{action}: ask` when `resource` is not a string; other entries are skipped; rule order is not evaluated, so an `ask` that a later `allow` overrides is still listed; the existing `permissions.ask` object read and the V1 `permission` read are unchanged; the doc comment names V1 `permission`, V2 `permissions` and the OpenCode version the V2 shape was probed on (2.1.4)
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: a comment states that OpenCode has no separate global permission-mode preset outside its permission rules, so its user-level check is the ask rules `jsonAsks` reads, and it gets no branch here
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: adds the three OpenCode V2 tests below
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts`: adds the V2 `opencode.jsonc` test below
  - **DONE WHEN:** the four tests below pass; every existing test in both `host-permissions` test files still passes; `pnpm typecheck` exits 0; `rg -n "no separate global permission-mode preset" .bkit/core/engine/checks/after/host-permissions.ts` prints one line
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports OpenCode V2 permissions rules whose effect is "ask" as an advisory and leaves the file unchanged` fails on the V2 rule `shell.git push *: ask` not being listed in the user-level ask advisory
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › reports V2 permissions ask rules in the repo-root opencode.json` fails on no `opencode.json` advisory being returned
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › counts V1 and V2 asks in one OpenCode file, lists a V2 rule without a resource by its action, keeps an ask a later allow overrides, and skips allow, deny and malformed V2 entries` fails on the detect text "holds 3 ask rules" reading "holds 1 ask rule"
    - `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `reads a V2 permissions ask rule from opencode.jsonc with comments and a trailing comma` fails on no finding being returned for the V2 rule

<!-- bkit:task 1 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A user-level OpenCode file with a V2 `permissions` rule of `effect: "ask"` yields an ask advisory, of `severity: "advisory"`, listing `{action}.{resource}: ask`, and the file stays byte-identical | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 1 |
| A repo-root `opencode.json` with a V2 `ask` rule yields a `host-local-ask` advisory | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 1 |
| V1 and V2 asks in one file are counted together, a V2 `ask` rule without a string `resource` is listed as `{action}: ask`, a V2 `ask` rule that a later `allow` overrides is still listed, and `allow` / `deny` rules and malformed V2 entries are skipped | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 1 |
| A V2 `ask` rule in `opencode.jsonc` with comments and a trailing comma is listed | Unit | `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` | 1 |
