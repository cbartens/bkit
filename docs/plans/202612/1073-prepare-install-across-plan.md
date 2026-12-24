<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Install /bkit-manage across all five hosts Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

**Workstreams:** WS-16 and the manager's part of WS-17 from the [#260 design](https://github.com/cbartens/bkit/issues/260) `Suggested Workstreams`. The parent design is context only, not backlog.

**Workstream dependencies:** None of the design's other workstreams (WS-1 to WS-15) is needed. The owner's scope revision of 2026-12-23 and the Q96 A end state of 2026-12-24 ([comment 8029419514](https://github.com/cbartens/bkit/issues/1073#issuecomment-8029419514)) replace the design's planned `bkit manage` verbs with existing commands, so this plan depends on no unbuilt workstream. The build waits for #1287 (see `Pre-Flight / Dependencies`).

Today the manager runs as a copy-and-paste prompt. The owner pastes one of five per-host versions from #260 ([index comment 8025545253](https://github.com/cbartens/bkit/issues/260#issuecomment-8025545253), 24 December 2026) into a top-level chat. That has three costs:

- Nothing installs the manager, so no host can find it through the router or the catalogues.
- The five pastes repeat about 50,000 characters of shared text, so each fix is made five times.
- No test checks that the prompt calls only commands the CLI has.

The owner decided on 2026-12-14 ([comment 7688079080](https://github.com/cbartens/bkit/issues/1073#issuecomment-7688079080)) that the manager ships as one workflow source. It renders into one copy per host, and each copy holds only that host's lines. The renderer has no way to keep text for one host only today. The tracker dialect in `.bkit/core/engine/render/trackers.ts` selects text by tracker, not by host.

This plan adds that host selection. It turns the settled #260 prompt into `.bkit/core/workflows/bkit-manage.md` and registers the workflow in the router and catalogues. It proves install and upgrade on all five hosts, and closes with owner-started live runs on each host.

The build must start from local `dev` at or after `abf000cb2`, because that commit holds `.agents/rules.md` § Manager Rules. See the first assumption in `Open Questions & Assumptions`.

**Overlaps (not planned here):**

- #1300 edits `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `managedRunFor` in `.bkit/core/engine/commands/lib.ts`. This plan only points to that section and changes no engine code there.
- #1300 also builds the reader of the run's `host` file. The owner approved #1300's Q5: at run start the manager writes its host name as one line (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) into `<git-common>/bkit-outbox/manage/{N}/host`, beside the run's `active` marker, and bkit reads it to print the owner-command form for that host (decision `1300-manager-host-file-picks-owner-command-form`; file format from `docs/plans/202612/1300-manager-s-answer-plan.md` Assumption 8). This plan depends on that contract: each per-host `bkit-manage` copy writes the file at run start (Task 2). It does not plan #1300's reader. Neither build waits for the other: with no reader the file is unused, and with no writer the reader prints both forms.
- #1305 changes how rules are re-read after compaction on Cursor and Antigravity. This plan relies on the compaction re-read that is on `dev` today.
- #1289 (Cursor loads no bkit hook) and #1305 decide whether a manager on Cursor and Antigravity keeps § Manager Rules and the owner-answer guard. Task 6's Cursor and Antigravity runs do not wait for them. Each gap they leave is recorded as a host limit, because Success Criterion 5 keeps every host eligible when a capability is unavailable.

**Related Issues:**

- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073
- #260 — Create and refine the bkit-manage prompt (open) — https://github.com/cbartens/bkit/issues/260
- #1287 — OpenCode subagents override rules and opencode api self-approves (open) — https://github.com/cbartens/bkit/issues/1287
- #1300 — A manager's answer can only be recorded as headless or owner (open) — https://github.com/cbartens/bkit/issues/1300
- #1305 — Re-read the rules after compaction on Cursor and Antigravity (open) — https://github.com/cbartens/bkit/issues/1305
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/1347
- #924 — Feature: Let every workflow land on local dev without pushing (open) — https://github.com/cbartens/bkit/issues/924
- #1352 — Assess whether bkit needs a manage CLI command family (open) — https://github.com/cbartens/bkit/issues/1352
- #1279 — Check ideal host settings at manage start via bkit tips (open) — https://github.com/cbartens/bkit/issues/1279
- #1094 — Manage: v6.4 milestone (open) — https://github.com/cbartens/bkit/issues/1094
- #1301 — Warn and hand over when the manager chat is compacted too often (open) — https://github.com/cbartens/bkit/issues/1301
- #1348 — Compare native agent teams with separate worker chats (open) — https://github.com/cbartens/bkit/issues/1348
- #1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop (open) — https://github.com/cbartens/bkit/issues/1289
- #1282 — Ship aligned smooth-run host settings across all five hosts (open) — https://github.com/cbartens/bkit/issues/1282
- #849 — Keep local dev synchronized after workflow close (open) — https://github.com/cbartens/bkit/issues/849
- #936 — Publish mode and local start base (open) — https://github.com/cbartens/bkit/issues/936
- #937 — Local landing target with design / plan local close (open) — https://github.com/cbartens/bkit/issues/937
- #938 — Ship and debug in local mode (open) — https://github.com/cbartens/bkit/issues/938
- #939 — Batch push support (open) — https://github.com/cbartens/bkit/issues/939
- #1009 — Plan runs without its design when local dev is behind origin/dev (open) — https://github.com/cbartens/bkit/issues/1009
- #1304 — Keep manager rules through compaction and trim its prompt (closed) — https://github.com/cbartens/bkit/issues/1304
- #1341 — Feature: Reduce interruptions in managed runs across hosts (closed) — https://github.com/cbartens/bkit/issues/1341
- #1074 — Local landing and batch push for managed runs (closed) — https://github.com/cbartens/bkit/issues/1074
- #1344 — Verify manager and worker permissions before dispatch (closed) — https://github.com/cbartens/bkit/issues/1344
- #1342 — Batch owner decisions throughout managed runs (closed) — https://github.com/cbartens/bkit/issues/1342
- #1343 — Suppress repeat owner alerts for unchanged blockers (closed) — https://github.com/cbartens/bkit/issues/1343
- #1345 — Assess whether managed runs need a separate stall monitor (closed) — https://github.com/cbartens/bkit/issues/1345
- #1346 — Assess worker-to-worker messaging through the managed run outbox (closed) — https://github.com/cbartens/bkit/issues/1346
- #1351 — Trial Claude CLI Agent Teams with bkit-manage after quota refresh (closed) — https://github.com/cbartens/bkit/issues/1351
- #1069 — Live desktop-app checks (closed) — https://github.com/cbartens/bkit/issues/1069
- #1234 — Let the owner answer from any chat through the host's Allow prompt (closed) — https://github.com/cbartens/bkit/issues/1234
- #1153 — Who may answer each ask-the-human rule in a managed run (closed) — https://github.com/cbartens/bkit/issues/1153
- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947
- #1235 — Let the manager replace a worker chat after repeated compaction (closed) — https://github.com/cbartens/bkit/issues/1235
- #1307 — Let the manager approve check exceptions itself in managed runs (closed) — https://github.com/cbartens/bkit/issues/1307

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Make the refined prompt from [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) available as `/bkit-manage <issue>` on Claude, Codex, Cursor, OpenCode and Antigravity. The top-level chat leads the run with native host tools and existing bkit commands. [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347) owns unattended operation and [the wider acceptance cases](https://github.com/cbartens/bkit/issues/1347#issuecomment-8012542954).

### Success Criteria

1. Install and upgrade expose one working entry point on each host. Each rendered copy contains only that host’s instructions. The workflow is discoverable through the router, catalogues and operator docs.
2. The manager uses the existing model registry, active marker, worker rules, approvals and complete phase workflows. It can coordinate a parent and its children without a new CLI. A missing capability produces a clear next action.
3. Prep stops before build or push. Delivery lands code through review and `/bkit-ship`, by pull request or on local `dev`, as the run's `Publish` setting says. The workflow preserves explicit stops, owner-only decisions and existing resume, retry and escalation behaviour.
4. For a local run, the manager checks at kickoff that the local mode from [#924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924) is available, puts `publish=false` in every worker's brief and pushes `dev` in batches. If local mode is missing, it says so and never switches to remote by itself. The manager adds no landing routine of its own.
5. Exercise the installed workflow on all five hosts. Record verified progress and any host limits. Keep every host eligible even when a capability is unavailable.

### Process Sketch

- **WHEN** the owner runs `bkit install` or `bkit upgrade` with all five hosts **→ THEN** each host gets exactly one `bkit-manage` entry, and that copy holds the shared text plus only that host's tool lines.
- **WHEN** the owner types `/bkit-manage #N` (or `$bkit-manage #N` on Codex) in a top-level chat **→ THEN** the manager reads the rules file, creates the `active` marker, asks one batched round of owner-only questions and starts the issues that need nothing from the owner.
- **WHEN** the run's `Until` setting is prep **→ THEN** the manager stops once every issue is planned, before any build starts or any push.
- **WHEN** a delivery issue passes review **→ THEN** it lands through `/bkit-ship`: by pull request on a remote run, or on local `dev` with batch pushes on a local run.
- **IF** a local run starts and the local mode from #924 is missing **→ THEN** the manager says so at kickoff, does not land anything locally by hand and never switches to remote by itself.
- **IF** the host lacks a capability the run needs **→ THEN** the manager names the next action for the owner, and the host stays eligible.
- **IF** a workflow source holds a malformed host block **→ THEN** install and upgrade stop with a `[bkit-render]` error and write no copy.

### Concrete Example

**Setup:** The owner of a repo with bkit installed for Claude, Codex, Cursor, OpenCode and Antigravity upgrades to the version that ships this plan. Parent issue #P has two children: #A needs nothing from the owner, and #B needs one owner decision. The run is remote (`Publish: true`).

**Steps:**

1. Owner runs `bkit upgrade` → System writes `.claude/commands/bkit-manage.md`, `.agents/skills/bkit-manage/SKILL.md`, `.cursor/commands/bkit-manage.md`, `.opencode/commands/bkit-manage.md` and `.agents/plugins/bkit/skills/bkit-manage/SKILL.md`. The Codex copy holds only Codex's `Host tools` lines, and the Claude copy holds only Claude's.
2. Owner opens Codex at the manager's pinned model and types `$bkit-manage #P until=prep` → System re-reads `.agents/rules.md` § Manager Rules, creates the `active` marker, asks the one question #B needs, and starts `/bkit-plan` for #A in a worker chat at once.
3. Owner answers the question → System starts `/bkit-plan` for #B, and stops once both plans exist, with no build and no push.
4. Owner starts a delivery run with `/bkit-manage #P` → System builds each issue in a worker, reviews it and runs `/bkit-ship` for each. Each issue lands by pull request.
5. Owner types "stop" midway, then restarts the run → System stops at the next safe point, and the restart carries on from the run journal without starting #A or #B twice.

**Outcome:** #A and #B are merged through `/bkit-ship`, #P is closed, and every manager answer is written down on the issues. The run used no command outside `bkit --help`.

### Edge Cases

The first twelve rows are the #260 design's Key Edge Cases, word for word. Where the newer #1073 scope replaces a mechanism that a row names, the note after "Newer #1073 text" says what this plan uses instead.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A worker's question needs the owner while they are away | it is parked with its options and the step each option leads to, and other issues keep moving. |
| A worker receives the manager's answer to a Group 2 pause (`.bkit/workflows.md` § Managed-run ask-point authority) | the answer is already recorded as a live `#1193` `decision-answer` row (`by: manager`, `assumed: true`, `#1180` `step`, `goal`) through planned WS-5 `bkit decisions apply --by=manager` (or an `owner-answer` row with `by: manager` for non-decision-file waits) before the worker resumes, so the worker can never write it down as the owner's acceptance; in a managed run no agent session can record an answer as the owner's. Newer #1073 text: the workflow uses the approvals on `dev` and points to § Managed-run ask-point authority; #1300 owns how a manager answer is recorded. |
| The manager session dies, is cleared or is replaced | the latest report's "last alive" and "next report by" times show it to the owner, and a new manager session takes the run over with `bkit manage kickoff --resume` without starting any issue twice. Newer #1073 text: no new CLI, so the new session takes over from the `active` marker and the run journal, as the #260 prompt does today. |
| Another session commits or edits in the main checkout during a landing or push | the landing or push stops, lists the foreign paths and commits, and leaves them untouched; a push never publishes a commit the run did not land without the owner's yes. |
| A landing changes files that running builds depend on | the landing's diff is compared with each running build's changed files and step before its next go message. |
| A gate is red only on tests already recorded as flaky (`docs/failures.jsonl`, `category: testing`) | it is re-run once, and an engine-gap failure does not count toward "two failed runs, then park". Newer #1073 text: no engine and no #1052 test identity field exist, so the design's own fallback applies: no red counts as flaky, every red stops the push and reaches the owner, and the manager re-runs nothing as flaky. |
| Clearing or archiving a worker fails, or no clean workers are left | the manager carries on in the same worker, records why, asks the owner for the number of workers the due list prints at the fixed points, and names each session it could not archive by its title. |
| A large issue is next in the queue and the owner has not said yes to its three-sentence end state | it waits, and other issues go first. |
| A worker is refused a command by its permission mode or a hook | it reports the exact command, the refusal reaches the owner in the next report with the worker's session title, and the manager neither tries another route nor changes a permission. |
| A running build is stuck on a defect that another issue fixes | the build is held, the fix is proven on a copy of the held build's plan and rows, landed, and the build is woken. |
| The repo lands locally or through PRs | one landing model is chosen at kickoff and used for the whole run; PR landing is used until the whole local-landing chain (#849, #936, #937, #938) and #924 P4's `bkit fids parse --range` are on `dev`. Newer #1073 text: a local run checks for #924's local mode at kickoff, and when it is missing the manager says so and never switches to remote by itself. |
| The manager's turn would end with work in flight and no live watcher | the turn is refused until a watcher runs. Newer #1073 text: no new guard, so the workflow instructs the manager to keep a watcher, as the #260 prompt does today. |
| A workflow source holds a host block that is never closed | the render throws a `[bkit-render] host block` error naming the file and the opening line, and install and upgrade write no copy. |
| A host block names a host outside `claude`, `codex`, `cursor`, `opencode` and `antigravity` (for example a typo such as `cluade`) | the render throws a `[bkit-render] host block` error naming the unknown host. |
| A host end marker appears with no matching start | the render throws a `[bkit-render] host block` error. |
| A host block names several hosts (`codex,cursor,opencode,antigravity`) | the text renders on each named host and on no other host. |
| A host block sits inside a list item | the kept text keeps the list prefix and indentation, and a dropped block leaves no blank line inside the list. |
| A workflow source holds no host block | every host copy is byte-identical to the copy rendered before this change. |
| A prettier-formatted host block sits at the top level (a `## Host tools` section, the settings line) | the kept block and the dropped block each leave no doubled blank line and split no blockquote (kn-43). |
| Claude, OpenCode and Antigravity also read `.agents/skills/` and can list the Codex copy of the manager (`.bkit/providers.md` § Skills; the accepted `antigravity-codex-skill-overlap` advisory) | the Codex copy keeps its existing Antigravity redirect line and carries, in a `codex` host block, a line that sends a Claude, Cursor, OpenCode or Antigravity session to its own host's `bkit-manage` copy. Each host's own entry is its own path; a host may still list the Codex copy. |
| `.agents/rules.md` has no `### Manager Rules` section (an install older than `abf000cb2`) | the manager stops in its first step and names `bkit upgrade` as the next action. |
| The manager starts a run on any host | it writes its own host name as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`, so #1300's owner-answer block prints that host's command form. |
| The manager's rendered header reaches 20,000 characters on any host and tracker | the registration test fails, so the header is trimmed before it ships. |
| The workflow text calls a verb or flag the CLI does not have (for example `bkit manage state` or `bkit tips --workflow=manage`) | the shape test fails, so the workflow never requires a proposed command. |
| The manager posts a run report | it posts plain markdown through the tracker's comment tool and never calls `bkit issues comment`, which refuses a call with no workflow-run proof (decision `1073-bkit-manage-reports-through-tracker-mcp`). |
| #924's local mode is not on `dev` when the rest of this work is done | the local-delivery live case is recorded as untested on #1073, and #1347 keeps it open. |
| A host cannot do something the run needs (no worker sessions, no Remote Control, no Allow prompt) | the manager names the missing capability and the next action, records the limit in its run report on the parent issue, and the host stays eligible. It writes no `.bkit/friction.jsonl` row itself: decision `260-host-failures-write-friction` gives that row to engine detectors, which stay with #1347 (decision `1073-host-limits-in-run-report-no-agent-friction-rows`). |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Render only the current host’s instructions from the shared source. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| A host block naming several hosts renders on each named host and on no other. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| An unclosed block, an unknown host name or a stray end marker stops the render with a `[bkit-render] host block` error. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| Text outside host blocks renders unchanged through every host's render path, and a shipped workflow with no host block keeps its committed mirror byte for byte. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| A host block inside a list item keeps the list layout on the kept host and leaves no gap on the others. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| A prettier-formatted top-level host block, kept or dropped, leaves no doubled blank line and splits no blockquote (kn-43). | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| No host's workflow render path (Claude, Codex, Cursor, OpenCode, Antigravity) leaves a `bkit:host` marker in its copy. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| The Codex skill render selects `codex` blocks and keeps its Antigravity redirect line. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| Verify the router, workflow entry, registry and header size after compaction. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| The manager workflow calls only verbs and flags the CLI has. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The manager workflow calls no unknown command noun, no `tips --workflow=` value outside `TIPS_CONTEXTS` and no fixed-value flag value the CLI lacks (for example `--workflow-heading=manage`). | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The manager posts its run reports through the tracker's comment tool in every wired tracker variant, and calls no `bkit issues comment`. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The manager workflow restates no `.agents/rules.md` § Manager Rules bullet. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The manager workflow's header keeps the standard **Rules file:** clause and points to both § Manager Rules and § Managed-run ask-point authority. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| With no `### Manager Rules` in `.agents/rules.md`, the manager stops in Step 1 and names `bkit upgrade`. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The manager lands only through `/bkit-ship`, checks local mode at kickoff, puts `publish=false` in every local worker brief, pushes in batches, re-runs no red push gate as flaky and never falls back to remote. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Prep stops before any build or push. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Each host copy of `bkit-manage` keeps the shared sections, writes its own host name into the run's `host` file at run start and omits the other hosts' tool lines. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 2 |
| The Codex copy of `bkit-manage` sends a Claude, Cursor, OpenCode or Antigravity session to its own host's copy. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 2 |
| Every host row of the router names an existing `bkit-manage` command file. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| Install and upgrade all five hosts without missing or duplicate entries. | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 5 |
| Run prep and a reviewed delivery on a real parent. Check a pause, independent work, resume, stop and close. Record any unsupported action for each host. | @live (golden) | Linked host run evidence in this issue | 6 |
| Once #924 is on `dev`, run a local delivery with several landings and one batch push. Check that a commit from outside the run stops the push, that a failed push stops once and keeps the unpushed list across a restart, and that a CI failure reopens only the affected issue. | @live (golden) | Linked host run evidence in this issue | 6 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking change for a consumer. A workflow source with no host block renders byte for byte as before, and install adds one entry per host without removing any.

**Proposed names:**

<!-- prettier-ignore -->
| Name | Kind | Notes |
| --- | --- | --- |
| `/bkit-manage <issue>` (`$bkit-manage` on Codex) | Slash command / skill | Already the name in `.bkit/prompts.md` § Orchestrators and in #260. It keeps the `bkit-` prefix (`.agents/rules.md` § Branding). |
| `.bkit/core/workflows/bkit-manage.md` | Workflow source | Placed beside the other workflow sources, as `docs/architecture.md` § File placement says. |
| `<!-- bkit:host {host}[,{host}...] start -->` … `<!-- bkit:host {host}[,{host}...] end -->` | Render marker | Host names: `claude`, `codex`, `cursor`, `opencode`, `antigravity`. It mirrors the existing `<!-- bkit:tracker … start/end -->` shape in `.bkit/core/engine/render/trackers.ts`. |
| `selectHostBlocks(content, host)` | Exported function in `.bkit/core/engine/render/hosts.ts` | Keeps the blocks that name `host`, drops the rest, and throws on a malformed block. |
| `applyClaudeCommand(content)` | Exported function in `.bkit/core/engine/render/hosts.ts` | Claude's per-host workflow render, the counterpart of `applyOpencodeCommand`. |
| `trimKeptContent`, `attachPrefix` | New exports of existing functions in `.bkit/core/engine/render/trackers.ts` | Additive. Their behaviour does not change. |

**Changed expectations in existing tests:**

- The workflow count in `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` (`6 * 4 * 5`) and in `.bkit/core/engine/render/hosts.test.ts` (`toHaveLength(6)`) rises to seven.
- The `ALL` list in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` gains `manage`, and its `ROUTED` list gains `manage` (Task 5).
- The Claude entry of the render matrices in `catalog-parity.test.ts`, `hosts.test.ts` and `.bkit/core/engine/tools/instructions.test.ts` becomes `applyClaudeCommand(...)`, the copy Claude receives (Task 1).
- `catalog-parity.test.ts`'s wired reporting assertions apply by name to the phase workflows and `bkit-auto`. `workflow-shape.test.ts` checks the manager's reporting route instead (decision `1073-bkit-manage-reports-through-tracker-mcp`). No assertion on the existing six workflows weakens.

**Sensitive-file changes:**

- `scripts/gate/bkit-text-ceiling.json`: the `workflows` word ceiling rises by the words the new workflow adds. Only the owner makes this change, by running `pnpm bkit:text:ceiling update --reason "..."` in a terminal (`docs/security.md` § Word ceiling update). No agent edits the file. See Q3.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption [check this first]:** The build starts from local `dev`, which holds `abf000cb2` (#1304, `.agents/rules.md` § Manager Rules) and the #1234 commits. The plan worktree was cut from `origin/dev` (`36fd28bc7`), which is 69 commits behind local `dev` and has no § Manager Rules. → If the build starts from `origin/dev`, the manager's **Rules file:** pointer names a section that does not exist. The "restates no Manager Rules bullet" test also has nothing to compare against, and Task 2 cannot finish.
- **Assumption:** The Narrative and Success Criteria come from #1073's own fields, not from the #260 design's Acceptance Scenario. The design's version requires `bkit manage` verbs, and the issue text of 2026-12-23 and 2026-12-24 is newer and drops them ("no new CLI"). → If the owner wants the design's criteria, the plan needs new CLI work, which `Out of Scope` excludes.
- **Assumption:** `bkit tips --workflow=manage` (#1279) is not used. `bkit tips --help` prints the general usage on `dev`, so the verb does not exist, and the #260 prompt calls it only "when available". → If the workflow called it, every kickoff would call a command that exits 1 (`--workflow=manage` is outside `TIPS_CONTEXTS` in `.bkit/core/engine/cli.ts`), and Task 2's command test would fail. This plan does not wait for #1279.
- **Assumption:** #1287 lands before this build starts and changes only how OpenCode agent frontmatter writes `tools:` in `.bkit/core/engine/render/hosts.ts`. → If #1287 also changes `applyOpencodeCommand`, Task 1 rebases its wiring onto the new function.
- **Assumption:** The manager writes no `.bkit/friction.jsonl` row itself. The owner's decision `260-host-failures-write-friction` gives that row to engine detectors, and rejects telling the agent to write it. The owner's 2026-12-23 scope revision moved those detectors (WS-9) out of #1073, so they stay with #1347 under the first `Out of Scope` row. A host limit goes into the run's report on the parent issue and, through Task 6, into `.bkit/providers.md` § Smooth managed runs (decision `1073-host-limits-in-run-report-no-agent-friction-rows`). → If the owner wants friction rows from managed runs now, the detectors become in-scope engine work, which the first `Out of Scope` row excludes.
- **Assumption (Q1 A — How a local run lands work before #924 exists):** Work lands only through `/bkit-ship`. A local run with no #924 local mode reports the gap at kickoff and does not land locally. The newer #1073 text says work lands through review and `/bkit-ship` and the manager adds no landing routine of its own, which supersedes the older #260 hand-run squash workaround. Step: 3. Evidence: `docs/plans/202612/logs/1073-prepare-install-across/plan-input-1.md:31`. An owner answer overrides it. → If it is wrong, local runs cannot deliver until #924 ships, and Task 2's landing text and its `bkit-manage lands only through bkit-ship and keeps a local run local` test need a hand-run squash path instead.
- **Q2 — When and where the five live host runs happen [check this first]:** The issue needs evidence from a real managed run on each host before it closes, and only the owner can start a top-level chat on each host. Three facts constrain where those runs happen. `.bkit/providers.md` § Smooth managed runs says "Run from the main checkout on `dev`", and keeps feature worktrees under `.worktrees/{FID}`. The new manager reaches the main checkout only when this build lands. Two earlier owner decisions moved owner-run live checks out of the build and kept the issue open until they finished: `719-live-checks-deferred-to-owner-use` ("the owner's own use after ship is the live check") and `1079-task13-manual-post-release-check` ("the feature issue stays open until that check completes"). → The owner decides.
  - A) Keep the live runs inside the build as Task 6. The build pauses there, and the owner starts each host's manager from the build's worktree (`.worktrees/1073-prepare-install-across`) — the evidence lands with the code, but the manager runs outside the main checkout that § Smooth managed runs requires, the plan cannot say where the workers' `.worktrees/{FID}` folders and their landings end up, and the build stays open until all five runs finish.
  - B) Land Group 1 first. Task 6 stays in the plan as the owner's post-land task: the owner runs the five hosts from the main checkout on `dev`, and #1073 stays open until Task 6's DONE WHEN holds — this follows both earlier owner decisions and the documented run rule, but the build closes before the evidence exists, so closing the build does not close the issue.
  - C) Move the live runs into a child issue of #1347 — the build closes fastest, but it moves Success Criterion 5 out of this issue, a scope change only the owner may make.
  - Recommended: B) — it is the only option that runs the manager where the documented rule says to, and it repeats how the owner handled owner-run live checks twice before. Earlier owner decisions decide it (`Decision order` step 2: `719-live-checks-deferred-to-owner-use`, `1079-task13-manual-post-release-check`), and `.bkit/providers.md` § Smooth managed runs confirms it (step 3). A breaks that documented rule (step 1). C is a scope change (`Scope discipline`).
  - Default if unanswered: the plan stops at Gate 1 until you answer. A breaks the run rule, and B changes when Task 6 runs relative to the build's close, so neither is safe to assume.
- **Q3 — Raising the word ceiling:** The new workflow adds about 9,000 to 10,000 counted words, which is roughly 15 to 17% of the 58,512-word `workflows` ceiling. The real-repo ceiling test then fails until the ceiling rises, and only the owner can raise it. → The owner runs one command when Task 2's text is final.
  - A) The owner raises the ceiling once, with `pnpm bkit:text:ceiling update --reason "bkit-manage workflow (#1073)"`, with no cuts elsewhere — one owner action, and the text stays complete.
  - B) Cut the shared text until the total fits under today's ceiling — no owner action, but it removes settled #260 guidance that the issue says to keep.
  - Recommended: A) — a new feature may raise the ceiling with no cuts elsewhere, as the owner has allowed before, and B removes in-scope text that the issue says to keep (`Decision order` step 2; `Completeness over shortcuts`).
  - Default if unanswered: the plan assumes A, and the build pauses at Task 3 for the owner's command. The command runs after the last edit to workflow text in Group 1, including any challenge remediation. A later edit to `.bkit/core/workflows/*.md` changes the count again, so it needs the command again.
- **Assumption (Q4 A — How a local run checks for #924's local mode with no new command):** The manager reads the installed `.bkit/workflows.md` § `/bkit-ship` and treats local mode as available only when that section describes landing on local `dev` without a push. It asks the owner nothing and adds no new part, beating the `Publish: local` settings-line option on usability and waiting for a #1352 `bkit manage` check on speed, and #924 rewrites the section this check reads when it lands. Step: 5. Evidence: `.bkit/core/.bkit/workflows.md:1195`. An owner answer overrides it. → If it is wrong, or #924 lands without describing local landing in that section, a local run keeps reporting "local mode missing" after #924 ships, and Task 2's kickoff check needs another signal.
- **Q5 — Which parent issues the live runs use:** The live runs need, on each host, a prep run and a reviewed delivery on a real parent. The Concrete Example needs a parent with one child that waits on an owner answer and one that does not. The plan names no such parent today. → The owner decides.
  - A) Before Task 6, file one small parent per host, each with two small real children: one that needs an owner decision and one that needs none, filed under #1080 — every run has the shape the Concrete Example tests, and a host defect cannot disturb milestone work, but it costs ten small issues and their deliveries.
  - B) Use the next eligible children of the active milestone parent (#1094) on each host in turn — no extra issues, but the five runs share one real queue, the needed shape (one child waiting on the owner) is not guaranteed, and a defect on an unproven host can stall real deliveries.
  - C) The owner names a parent when each host's run starts — flexible, but each run stops for that answer.
  - Recommended: A) — only A guarantees the shape that the matrix row and the Concrete Example check, so the evidence proves what Success Criterion 5 asks (`Decision order` step 3: the plan's own `Derived Test Matrix` and `Concrete Example`). It also keeps unproven hosts away from milestone work.
  - Default if unanswered: the plan assumes A. The orchestrator files the five parents and ten children before Task 6 starts.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach (taken):** One workflow source with host blocks, rendered by the existing per-host functions, using existing commands only. The owner set this scope: the 2026-12-14 decision ([comment 7688079080](https://github.com/cbartens/bkit/issues/1073#issuecomment-7688079080)) settles the host-only blocks, and the Q96 A end state ([comment 8029419514](https://github.com/cbartens/bkit/issues/1073#issuecomment-8029419514)) settles one entry per host, no new CLI and three tasks.
   - It leaves out unattended operation, a `bkit manage` command family, new guards and local landing, which go to #1347, #1352 and #924.
   - It gives up engine checks for run state: the manager keeps its run journal by hand, as the #260 prompt does today.
   - The plan takes it. The runbook splits the issue's three tasks into six, each smaller and within the caps, in two groups so the full group gate runs before the live runs.
2. **Five separate workflow sources, one per host (rejected):** No render change is needed, but the shared 50,000 characters live five times. `Decision order` step 1: it departs from the owner's one-source decision, and it breaks `One home per fact`.
3. **One copy with every host's text, the agent picking its own lines (rejected):** No render change is needed, but each host reads four other hosts' tool lines on every request. `Decision order` step 1: the owner's decision rules it out, and it would also lose at step 6 on `Fewer tokens`.
4. **Host selection inside `substituteWorkflow` in `.bkit/core/engine/render/trackers.ts` (rejected):** One pass over the text, but it mixes two marker dialects and changes the signature that every tracker caller uses. `Decision order` step 5: the chosen design changes no existing signature (maintainability). The issue also names `hosts.ts` as the place.
5. **A numbered step pipeline for the manager, with a lock and status rows (rejected for now):** It is engine-checkable, but it needs `bkit workflows start --workflow=manage`, which is new CLI work. `Decision order` step 1: it is out of the issue's scope. #1352 assesses it.
6. **Future phase:** When #1352 or #1347 adds engine support (run state, a local-mode check, owner-answer attribution), move those steps out of the workflow text into commands. This follows the `Engine over agents` goal (`Decision order` step 6).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| New management commands, session hooks, monitoring infrastructure, guard changes, scheduling engines, new landing checks and rewrites of the phase workflows. [#1352 — Assess whether bkit needs a manage CLI command family](https://github.com/cbartens/bkit/issues/1352) evaluates possible commands independently and does not block this task. | `Exempt`: the installed workflow meets every Success Criterion with existing commands and host tools. Each of these adds engine support on top. | #1352 for commands, #1347 for unattended operation; deferral `1073-oos-manage-engine-hooks-guards` |
| Building local landing itself belongs to [#924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924). It does not block installation. If it is not on `dev` when this task is otherwise done, record the local run as untested. #1347 keeps that acceptance case open. | `Exempt`: the manager only checks for local mode at kickoff (Task 2) and records the local live case as untested when it is missing (Task 6). Building local landing is #924's chain. | #924 (#849, #936, #937, #938, #939); deferral `1073-oos-local-landing-build` |
| One shared per-host workflow render function, used by the install modules and by every test matrix (`catalog-parity.test.ts`, `hosts.test.ts`, `workflow-shape.test.ts` each build the five-host list by hand), so that a new render step such as host selection reaches every path at once. | `Exempt`: Task 1 adds host selection to each existing per-host function and updates the matrices' Claude entry, which meets Success Criterion 1. One shared function is a refactor of every install module and test matrix. | A follow-up render refactor; deferral `1073-oos-shared-per-host-workflow-render` |
| A `manage` heading for `bkit issues comment --workflow-heading` (`.bkit/core/engine/commands/workflow/issues.ts:473`), so manager reports get a standard heading; this is an engine change outside "no new CLI" and belongs with #1352. | `Exempt`: the manager posts its reports through the tracker MCP and calls no `bkit issues comment` (decision `1073-bkit-manage-reports-through-tracker-mcp`), so no heading is needed. | #1352; deferral `1073-oos-manage-comment-heading` |
| Render-side fix for kn-43 on the existing tracker markers. Collapsing the doubled blank lines that prettier-forced marker spacing leaves in every current mirror is its own render change, beyond the host-block case this plan needs. | `Exempt`: Task 1 makes only the host-block render leave no doubled blank line. The tracker render serves every current mirror and changes them all. | A kn-43 render fix; deferral `1073-oos-kn43-render-fix-tracker-markers` |
| Per-host isolation of `.agents/skills/` for the existing six workflows. The overlap is an accepted advisory (`antigravity-codex-skill-overlap`) today; giving every host only its own workflow skills would be a separate issue across all workflows. | `Exempt`: the manager's Codex copy sends other hosts' sessions to their own copy through a `codex` host block (Task 2). Isolation for every workflow changes the install layout on every host. | Its own issue; deferral `1073-oos-per-host-agents-skills-isolation` |
| Unknown-noun detection for every workflow. Extending `unknownCalls` so it flags unknown nouns and unquoted `bkit` calls in all workflows, not only the manager, would harden the existing six as well. | `Exempt`: Task 2's manager-specific command test covers the new workflow. Extending it to the six existing workflows hardens text this plan does not change. | A follow-up test hardening; deferral `1073-oos-unknown-noun-detection-all-workflows` |
| Register host-block selection as a capability in `scripts/graphify/bkit-graph-drift-rules.json` (marker `bkit:host`, owner `.bkit/core/engine/render/hosts.ts`), following the `bkit:tracker` row at `docs/capabilities.md:84`. Propose it as a follow-up if the plan does not decide it. | `Exempt`: the render works and is tested without the register row, and the row needs `pnpm bkit:graph:refresh` on staged files. | A follow-up register update; deferral `1073-oos-register-host-blocks-capability` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Manager on hosts other than Claude | `docs/deferrals.jsonl` `260-manage-on-other-hosts` (OPEN) | The whole plan | This plan delivers it. Close the row when Task 6's evidence lands. |
| Manager wave-report wiring | `docs/deferrals.jsonl` `909-bkit-manage-wave-report-wiring` | Task 2 reporting section | Keep deferred. It needs a reporting command (#1352). |
| Manager due item and verdict on guard retries | `docs/deferrals.jsonl` `1143-manager-due-item-and-verdict-on-guard-retries` (TRIAGED to #1073) | Task 2 recovery section | Re-point to #1347. It needs a guard change, which `Out of Scope` excludes. |
| Guard-tier permission verb and stale `active` diagnostics | `docs/deferrals.jsonl` `1153-managed-run-guard-tier-permission-verb-and-stale-active-diagnostics` (TRIAGED to #1073) | `active` marker use | Re-point to #1352. It is a new CLI verb. |
| Wire managed-run ask flows into the phase workflows | `docs/deferrals.jsonl` `1153-wire-managed-run-ask-flows-into-phase-workflows` (TRIAGED to #1073) | Worker pauses | Re-point to #1300 and #1347. It rewrites phase workflows, which `Out of Scope` excludes. |
| Manager answer command and attribution readers | `docs/deferrals.jsonl` `1153-manager-answer-command-and-attribution-readers` (TRIAGED to #1073) | Owner-answer recording | Re-point to #1300, which owns it. |
| Hard-deny the owner answer in managed runs on every host | `docs/deferrals.jsonl` `1188-guardrails-hard-deny-owner-answer-in-managed-run` (TRIAGED to #1073) | Guards | Re-point to #1347. It is a guard change. |
| Manager briefs drop the load rule | `docs/deferrals.jsonl` `1225-manager-briefs-drop-load-rule` | Task 2 worker briefs | Fold in only if the owner says so. The #260 prompt of 24 December already carries its own load wording. |
| Manager grants challenge rounds | `docs/deferrals.jsonl` `883-oos-manager-grants-challenge-rounds` | Task 2 review section | Keep deferred (#1347). |
| Antigravity skill rewrite LOW findings in `hosts.ts` | `docs/deferrals.jsonl` `1119-fix-antigravity-skill-challenge-low-…` (`hosts.ts:618`, `:723`) | Task 1 edits `applyAntigravitySkill` | Keep deferred. These are LOW, and fixing them is unrelated to host blocks. |
| `renderedWorkflowHeader` mis-slices | `docs/deferrals.jsonl` `947-compaction-agents-skip-challenge-low-…` (`trackers.ts:213`) | Task 2 header ceiling test | Keep deferred, unless the build finds that the manager header is mis-measured. Then it becomes in-scope for Task 2. |
| Managed-run marker liveness | `docs/deferrals.jsonl` `1300-oos-managed-run-marker-liveness` | `active` marker | Keep with #1300. |
| Commit-format hook rewraps hook source after mirror render | `docs/failures.jsonl` `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` (TRIAGED) | Task 5 mirror render | Keep separate. Watch for it when Task 5 commits the mirrors. |
| A "Try again" rerun grants the manager no fix round | `docs/failures.jsonl` `manager-try-again-rerun-grants-no-fix-round` | Task 2 recovery section | Keep separate. It is a workflow-gate behaviour, not part of the manager text. |
| Host-settings check at manage start | #1279 | Task 2 kickoff | Keep separate. The verb does not exist yet. |
| Retire the copy-and-paste prompt on #260 | #260 index comment 8025545253, row `v7` | After Task 6 | Fold in as a tracker follow-up for the orchestrator: post a new #260 comment that points to `/bkit-manage` once Task 6 lands. |
| Cursor modes cell names the CLI approval mode | `docs/deferrals.jsonl` `1143-providers-md-cursor-modes-cell-names-cli-approval-mode` (OPEN, LOW) | The `.bkit/providers.md` edits in Tasks 1, 4 and 6, including Cursor's row | Keep deferred, unless the owner folds it into Task 6's Cursor status edit. |
| Upgrade leaves a stale challenge LOW in the install modules | `docs/deferrals.jsonl` `1053-upgrade-leaves-stale-challenge-low-bkit-core-engine-install-modules-index-ts-202` (OPEN, LOW) | Task 5's install and upgrade of the new mirror paths (`listRenderedMirrors`) | Keep deferred. |
| Compaction re-read in the session rules advisory | `docs/deferrals.jsonl` `947-compaction-agents-skip-challenge-low-bkit-core-hooks-session-rules-advisory-js-79` (OPEN, LOW) | The compaction re-read the manager relies on | Keep with #1305. |
| Run workers on other hosts by a configured order | #1294 (open) | The `Host tools` sections of `bkit-manage.md` | Keep separate. |

**TRIAGED rows at close:** the 2026-12-21 ledger-check comment on #1073 asks that the rows TRIAGED to #1073 be closed in the change that lands it. The recommendations above re-point `1143-manager-due-item-and-verdict-on-guard-retries`, `1153-managed-run-guard-tier-permission-verb-and-stale-active-diagnostics`, `1153-wire-managed-run-ask-flows-into-phase-workflows`, `1153-manager-answer-command-and-attribution-readers` and `1188-guardrails-hard-deny-owner-answer-in-managed-run`, and close `885-oos-manager-row-six` once Task 2 lands. Row six joined the plan by an owner decision: on 2026-12-21 the owner approved writing it into #1073's description (the "smaller fix" bullet under Manager prompt requirements), so Task 2 delivers it (`Decision order` step 2). It is "Row 6" of #885's simplicity check, not the `.bkit/prompts.md` Manager row. These are same-`key` ledger updates for the orchestrator to write once the owner accepts them. The 2026-12-21 plan-revision comment leaves `1188-…` TRIAGED until the owner decides it, so that row needs his answer first.

`related-failures.md` was truncated for this plan (2 of 5 lines kept, both CLOSED). The dropped lines were not read, so failure-ledger candidates beyond the two rows above are unknown, not absent.

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new routes, DB writes, secrets, or user input.

- The manager reads worker chats, tracker comments, CI logs and diffs, which are untrusted content. `.bkit/core/workflows/bkit-manage.md` carries the standing header contract from `docs/security.md` § Untrusted Content & Prompt Injection: the **External input** and **External skills** rules. Task 2 checks this through the existing `instructions.ts` clause sync.
- The workflow changes no permission, guard or hook. It points to `.agents/rules.md` § Manager Rules and `.bkit/workflows.md` § Managed-run ask-point authority, so owner-only decisions stay with the owner (#1153, #1234).
- The render error message names a file and a marker line only. It holds no secret.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. No dependency is added.
- [x] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked.
  - `pnpm bkit:deps:outdated` exited 0. It lists @vitest/coverage-v8 5.1.0 → 5.1.2, vitest 5.1.0 → 5.1.2, tsx 4.23.15 → 4.23.16, oxlint 1.92.0 → 1.98.0, oxlint-tsgolint 7.0.2006 → 7.0.2009, prettier 3.9.10 → 3.10.3, lint-staged 17.6.0 → 17.7.0, @types/node 24.19.2 → 26.6.12, vite 6.4.6 → 8.4.4 and cross-spawn 7.1.2 → 8.0.0 (runtime, major). None of these blocks this plan.
  - Toolchain: node v24.22.0, pnpm 10.34.9 and gh 2.102.0.
  - Host CLIs for Task 6: claude 2.1.358, codex-cli 0.179.0, opencode v2.6.5, agy 1.6.4, and grok 2.0.25 as the Cursor CLI.
- [x] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [x] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`. Task 6 needs the owner on each host (Q2) and a parent issue per host (Q5).
- [x] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read.
  - Decisions: `260-manage-runs-on-every-host`, `260-worker-line-file-is-the-report`, `260-host-failures-write-friction`, `1136-orchestrators-top-model-per-host`, `1153-managed-run-ask-point-authority`, `1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked`, `1234-cursor-keeps-managed-run-owner-answer-refusal`, `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run`, `1280-claude-desktop-managed-runs-use-bypass-permissions`, `1287-preserve-permissions-and-deny-replies`, `715-build-publish-setting`, `719-live-checks-deferred-to-owner-use`, `1079-task13-manual-post-release-check` and `1300-manager-host-file-picks-owner-command-form`.
  - `260-host-failures-write-friction` stands: the plan builds none of its detectors and adds no agent-written friction row in their place (the friction assumption in `Open Questions & Assumptions`).
  - Knowledge: `catalog-contract-tests-share-immutable-render-matrix`, `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit`, `kn-33-installfile-based-agent-command-writes-are-not-recorded-in`, `kn-43-prettier-blank-lines-around-bkit-tracker-markers-and-e`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `rendered-mirror-diff-nonempty-by-construction-tracker-resolution` and `tracker-true-block-between-group-and-false-block-breaks-none-render`.
  - kn-43 (ACTIVE) records that prettier forces blank lines around top-level `bkit:*` markers, and that the tracker marker render then leaves doubled blank lines and splits a `> [!CAUTION]` blockquote. Task 1 reuses that render's layout helpers for top-level host blocks, so it adds a test for that layout.
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Each source is recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** #1287 must land on `dev` first, because both change `.bkit/core/engine/render/hosts.ts`. The #1073 issue body has no machine-read `bkit:blocked-by` block naming #1287 yet. The plan orchestrator adds `###### bkit:blocked-by start` / `- #1287` / `###### bkit:blocked-by end` to the issue, because this plan makes no tracker writes. The build also starts from local `dev` at or after `abf000cb2` (first assumption). #1300 is a contract dependency, not a blocker: Task 2 writes the run's `host` file in the format #1300's plan fixes (decision `1300-manager-host-file-picks-owner-command-form`), and #1300 builds the reader.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered. No credential is added.
- [ ] **Schema State:** not triggered. No database is read or written.
- [x] **Architecture & UI:** the topology is checked against `docs/architecture.md` § File placement. The workflow source goes in `.bkit/core/workflows/`, and the render change goes in `.bkit/core/engine/render/`. No UI is involved.
- [x] **Observability:** the new render error reuses the render module's `[bkit-render]` prefix (`docs/observability.md` § Log Format; `renderParts` in `.bkit/core/engine/render/parts.ts` is the precedent). No new log, audit table or trace is added.
- [ ] **Deployments & Setup:** not triggered. No release, CI or branch behaviour changes. The manager uses `/bkit-ship` as it is.
- [ ] **Notifications:** not triggered. The manager's owner alerts reuse the existing host notification route from #260. No new alert tier is added.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [x] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [x] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [x] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Build base:** `git grep -n '^### Manager Rules' -- .bkit/core/.agents/rules.md` hits in the build worktree, so the build was cut from local `dev` at or after `abf000cb2`, not from a base that has only `### Managed-Run Rules`.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — a new workflow source and a render change | `docs/architecture.md` § File placement | covered | None. |
| technology | `docs/technology.md` | yes — five execution hosts | `docs/technology.md` § Execution Hosts, § Conventions | covered | None. |
| security | `docs/security.md` | yes — the new workflow header and the word ceiling | `docs/security.md` § Untrusted Content & Prompt Injection, § Word ceiling update | covered | None. |
| testing | `docs/testing.md` | yes — unit, integration and live tiers | `docs/testing.md` § Tiers this project has | partial | The doc marks @live (golden) not applicable and describes manual host checks. Task 6's owner-started host runs are those manual checks, so the matrix tags them `@live (golden)` because they reach a real external host. |
| observability | `docs/observability.md` | yes — the render error message | `docs/observability.md` § Log Format | covered | None. |
| deployments | `docs/deployments.md` | no — no release, CI or branch change | none | none | None. |
| data schema | `docs/data-schema.md` | no — no database | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| setup / noise | `docs/setup.md`, `docs/noise.md` | no — no local setup change and no new noise | none | none | None. |
| workflow catalog | `.bkit/workflows.md` (source `.bkit/core/.bkit/workflows.md`) | yes — the new workflow is registered | `dev:.bkit/core/.bkit/workflows.md` § File Layout, § When to Run, § Per-Phase Workflows (`/bkit-auto`), § Managed-run ask-point authority, § Publish resolution | covered | Read from `dev`, because the worktree is behind (first assumption). |
| router | `.bkit/router.md` (source `.bkit/core/.bkit/router.md`) | yes — the new command | `dev:.bkit/core/.bkit/router.md` Steps 1, 3 and 4 | covered | None. |
| subagent catalog | `.bkit/prompts.md` (source `.bkit/core/.bkit/prompts.md`) | yes — the Manager row | `dev:.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands) | covered | None. |
| host differences | `.bkit/providers.md` (source `.bkit/core/.bkit/providers.md`) | yes — the marker contract, per-host invocation and live status | `dev:.bkit/core/.bkit/providers.md` § Supported hosts, § Subagent invocation, § Command files, § Smooth managed runs, § Context compaction | covered | None. |
| shared instructions | `.bkit/instructions.md` | yes — the new workflow carries shared clauses | `.bkit/instructions.md` § Clauses | covered | None. |
| authoring | `.bkit/authoring.md` | yes — agent-read files are edited | `.bkit/authoring.md` § All Agent-Read Files, § Docs | covered | None. |
| areas | `docs/areas.md` | yes — the Core row lists the workflows | `docs/areas.md` Core row | covered | Task 4 adds the manager to the row. |
| product guide | `DETAILS.md` | yes — the #260 design's WS-16 names a `DETAILS.md` recovery section | `DETAILS.md` line 141 (the manager's Codex model line), `.agents/docs.md` row "Full product guide … Humans only" | partial | The newer #1073 text (issue Task 2 `UPDATE` line) places recovery guidance in `.bkit/core/.bkit/providers.md`. Task 4 writes it there and adds a pointer to it in `DETAILS.md`, so the fact has one home. Task 6 records each host's dated live facts in § Smooth managed runs. |
| agent entry gate | `.bkit/core/AGENTS.md` (rendered to `AGENTS.md`) | yes — its `**Workflows:**` gate is the only route into `.bkit/router.md` | `.bkit/core/AGENTS.md` line 8 on local `dev` | covered | Task 3 adds `bkit-manage` to the gate. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

The feature reads and writes no database. The manager uses the existing file-based run state: the `active` marker and the run's `host` file (#1300's contract) under `<git-common>/bkit-outbox/manage/*/`, the ledgers and each run's `status.jsonl`, all through existing commands.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Keep host-only text for the host being rendered | `.bkit/core/engine/render/hosts.ts` | `git grep -n 'bkit:host'` and `git grep -n 'host-only'` (no hits; the known-hit `git grep -n 'bkit:tracker'` returned hits, so the search worked); the `docs/capabilities.md` row "Tracker block substitution"; `get_symbols_overview` of `hosts.ts` and `trackers.ts` | `substituteWorkflow` in `.bkit/core/engine/render/trackers.ts` selects blocks by tracker, not by host. The per-host functions in `hosts.ts` (`applyT2`, `applyOpencodeCommand`, `applyAntigravitySkill`, `applyCodexToolRewrites`) rewrite tool names but select no blocks | EXTEND | Add `selectHostBlocks` and `applyClaudeCommand` to `hosts.ts`, and call the selection in each per-host workflow render. |
| Block layout (list prefix, blank-line trim) | `.bkit/core/engine/render/trackers.ts` | `get_symbols_overview` of `trackers.ts`; reads of `trimKeptContent` and `attachPrefix` | `trimKeptContent` and `attachPrefix` do exactly this for tracker blocks, but they are not exported | EXTEND | Export both, unchanged, so host blocks lay out the same way tracker blocks do. |
| Loud render error | `.bkit/core/engine/render/hosts.ts` | `git grep -n '\[bkit-render\]'`; read of `renderParts` in `.bkit/core/engine/render/parts.ts` | `renderParts` throws `[bkit-render] hook part not found` | EXTEND | `selectHostBlocks` throws `[bkit-render] host block …` in the same style. |
| Claude command render | `.bkit/core/engine/install/modules/claude.ts` | Read of the `.claude/commands` transform in `renderClaudeAgentsCommands` | The transform writes `substituteWorkflow(...).output` with no host step | EXTEND | Call `applyClaudeCommand` on the `.claude/commands` body. |
| Codex skill render | `.bkit/core/engine/install/modules/codex.ts` | Read of `applyCodexSkill` | `applyCodexSkill` substitutes and rewrites tools, with no host step | EXTEND | Call `selectHostBlocks(…, "codex")` after tracker substitution. |
| Manager workflow | `.bkit/core/workflows/bkit-manage.md` | `ls .bkit/core/workflows/`; `git grep -l 'bkit-manage' -- .bkit/core`; `.bkit/workflows.md` § When to Run; `.bkit/core/.bkit/cloud.md` (the `/bkit-auto` contract); the #260 per-host prompts | `bkit-auto.md` routes one issue to one phase per call, and `.github/workflows/bkit-cloud.yml` and the Cursor automations call it (`.bkit/core/.bkit/cloud.md`). The #260 prompts are tracker comments, not installed files | NEW | Reason (b): extending `bkit-auto.md` breaks its contract and its callers. `bkit-cloud.yml` and the Cursor automations dispatch exactly one phase per call, and a long-running manager loop in the same file would change what every cloud dispatch reads. |
| Manager command routing | `.bkit/core/.bkit/router.md` | Read of Steps 1, 3 and 4 on `dev` | The router lists `design`, `plan`, `build`, `debug`, `ship` and `auto`, plus the host command-file table | EXTEND | Add `manage` to the command list and to the Step 3 message. The Step 4 table already covers any `bkit-{command}`. |
| Send a `bkit-manage` prompt to the router | `.bkit/core/AGENTS.md` | Read of `.bkit/core/AGENTS.md` on `dev`; `git grep -n 'ROUTED' -- .bkit/core/engine/audits/workflows/workflow-shape.test.ts` | The `**Workflows:**` gate (line 8) sends a prompt to `.bkit/router.md` only when it names one of six listed commands; `ROUTED` in `workflow-shape.test.ts` checks that gate and the per-host command files | EXTEND | Add `bkit-manage` to the gate's list (Task 3), and `manage` to `ROUTED` once the mirrors exist (Task 5). |
| Manager run reports | `.bkit/core/workflows/bkit-manage.md` | `git grep -n 'workflow steps only' -- .bkit/core/engine`; read of `commentRunProof` in `.bkit/core/engine/commands/workflow/tracker.ts` | `bkit issues comment` refuses a call with no session folder, run status file or audit body, and its message directs other comments to the tracker MCP as plain markdown | EXTEND | Reuse the tracker MCP comment route that the engine names; add no engine route (decision `1073-bkit-manage-reports-through-tracker-mcp`). |
| Record the manager's host for the owner-command form | `.bkit/core/workflows/bkit-manage.md` | Read of `docs/plans/202612/1300-manager-s-answer-plan.md` (Assumption 8, Task 9); decision `1300-manager-host-file-picks-owner-command-form` | #1300's reader of `<git-common>/bkit-outbox/manage/{N}/host` | EXTEND | Each host's block in Step 1 writes that host's name into the file #1300 reads. |
| Send a non-Codex session away from the Codex manager copy | `.bkit/core/workflows/bkit-manage.md` | Read of `applyCodexSkill` in `.bkit/core/engine/install/modules/codex.ts`; `.bkit/core/.bkit/providers.md` § Skills; the `antigravity-codex-skill-overlap` advisory in `.bkit/core/engine/install/modules/antigravity.ts` | The `> **Antigravity host:**` redirect banner that `applyCodexSkill` writes on every Codex skill | EXTEND | Keep the banner unchanged, and add a `codex` host block in `bkit-manage.md` that sends Claude, Cursor, OpenCode and Antigravity sessions to their own copy. Widening the banner for every workflow is `Out of Scope`. |
| Copy Claude receives in the render matrices | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/tools/instructions.test.ts` | Reads of `catalog-parity.test.ts:86-99`, `hosts.test.ts:770-783`, `instructions.test.ts:1684-1688` on `dev` | Each matrix uses the tracker-only output as Claude's copy | EXTEND | Use `applyClaudeCommand(...)` as the Claude entry (Task 1). |
| Recovery pointer in the product guide | `DETAILS.md` | `grep -n -i 'manag\|recover' DETAILS.md` | Line 141 names the manager's Codex model; no recovery text | EXTEND | Add a short pointer to the `/bkit-manage` recovery guidance in `.bkit/providers.md` (Task 4). |
| Catalogue entries | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/providers.md` | Reads of § When to Run, § Per-Phase Workflows, § File Layout, § Orchestrators, § Command files and § Smooth managed runs on `dev` | All three already describe the manager as a pasted prompt | EXTEND | Name the installed `/bkit-manage` in place of the paste, and add the marker contract and per-host invocation. |
| Registration and text checks | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Read of `ALL`, `ROUTED`, `unknownCalls`, the header-ceiling test and the `Step 1` lookup test on `dev`; `.bkit/core/engine/commands/registry.ts` (`COMMANDS`); `TIPS_CONTEXTS` in `.bkit/core/engine/cli.ts` | The `ALL`-driven tests already check CLI calls, the header ceiling and the binary lookup for six workflows. `unknownCalls` skips any noun outside `COMMANDS`, so it cannot catch `bkit manage state` | EXTEND | Add `manage` to `ALL` and later to `ROUTED`, measure the header on each host's render, and add the manager-specific cases, including a command check that reports unknown nouns and fixed-value flag values. |
| Per-host copy checks | `.bkit/core/engine/render/hosts.test.ts` | Read of the per-workflow loops at lines 799 and 1038 | The existing host render tests cover six workflows | EXTEND | Add host-block cases, and raise the workflow count to seven. |
| Install and upgrade checks | `.bkit/core/engine/install/modules/index.integration.test.ts` | Read of its `describe` blocks; `dispatchModules` and `renderManagedOutputs` in `.bkit/core/engine/install/modules/index.ts` | Module-dispatch tests run real installs into temporary repos | EXTEND | Add one install-and-upgrade case for the manager on all five hosts. |
| Live-run status per host | `.bkit/core/.bkit/providers.md` | Read of § Smooth managed runs | It has a per-host `Status` column ("Live-verified", "Managed orchestration unverified") | EXTEND | Task 6 sets each host's status from its evidence. |

## Architecture & Component Changes

**Ledger rows:** `1073-host-blocks-select-per-host-at-render`, `1073-bkit-manage-non-step-workflow-on-existing-commands`, `1073-oos-manage-engine-hooks-guards`, `1073-oos-local-landing-build`, `1073-bkit-manage-reports-through-tracker-mcp`, `1073-host-limits-in-run-report-no-agent-friction-rows`, `1073-oos-shared-per-host-workflow-render`, `1073-oos-manage-comment-heading`, `1073-oos-kn43-render-fix-tracker-markers`, `1073-oos-per-host-agents-skills-isolation`, `1073-oos-unknown-noun-detection-all-workflows`, `1073-oos-register-host-blocks-capability`

### Database Migrations

None.

### Render engine

The renderer gains host-only blocks. Every per-host workflow render keeps the blocks that name its host and drops the rest. This runs after tracker substitution and before tool-name rewrites.

#### [MODIFY] `.bkit/core/engine/render/hosts.ts`

- **Existence Check:** the file exists (747 lines in the worktree).
- Add `export type WorkflowHost = "claude" | "codex" | "cursor" | "opencode" | "antigravity"`.
- Add `export function selectHostBlocks(content: string, host: WorkflowHost): string`. It matches `<!-- bkit:host {list} start -->` … `<!-- bkit:host {list} end -->`, where `{list}` is a comma-separated set of host names. It keeps the inner text when `{list}` names `host` and drops it otherwise. It lays out the kept text with `trimKeptContent` and `attachPrefix`.
- It throws `Error("[bkit-render] host block …")` on an unclosed start, a stray end, an unknown host name or nested host blocks. The message names the marker line.
- Content with no host marker is returned unchanged.
- A top-level block, kept or dropped, leaves one blank line between the text around it: no doubled blank line and no split blockquote (kn-43). The tracker render's own layout does not change.
- Host blocks never sit inside a tracker block or between a tracker group and its false block, because tracker substitution runs first and a marker there breaks the tracker pairing (knowledge `tracker-true-block-between-group-and-false-block-breaks-none-render`). `.bkit/providers.md` § Command files states this, and `trackers.test.ts`'s pairing check covers `bkit-manage.md` (Task 2).
- Add `export function applyClaudeCommand(content: string): string`, which returns `selectHostBlocks(content, "claude")`.
- Call `selectHostBlocks(…, "cursor")` first in `applyT2`, `selectHostBlocks(…, "opencode")` first in `applyOpencodeCommand`, and `selectHostBlocks(…, "antigravity")` first in `applyAntigravitySkill`. Each of these functions has exactly one workflow caller: `cursor.ts:39`, `opencode.ts:112` and `antigravity.ts:74`.
- #1287 edits `opencodeToolsBlock` and `applyOpencodeAgent` in the same file. Rebase onto it first.

#### [MODIFY] `.bkit/core/engine/render/trackers.ts`

- **Existence Check:** the file exists.
- Export `trimKeptContent` and `attachPrefix` with no behaviour change.

#### [MODIFY] `.bkit/core/engine/install/modules/claude.ts`

- **Existence Check:** the file exists. The `.claude/commands` branch of the `renderClaudeAgentsCommands` transform (lines 95-135) writes `substituteWorkflow(c, issueTracker).output`.
- Wrap that body in `applyClaudeCommand`, for the `.claude/commands` destination only.

#### [MODIFY] `.bkit/core/engine/install/modules/codex.ts`

- **Existence Check:** `applyCodexSkill` exists at line 38, and its caller is at line 154.
- Apply `selectHostBlocks(…, "codex")` to the tracker-substituted body before `applyCodexToolRewrites`. Keep the Antigravity redirect line unchanged for every workflow.

#### Build output `dist/`

- Generated by `pnpm build` and added to the same commit with `git add dist/` (`.agents/rules.md` § Engine builds). This worktree has no `dist/` yet, so the build writes it.

### Workflow source

#### [NEW] `.bkit/core/workflows/bkit-manage.md`

- **Reuse Check:** `Reuse Inventory` row "Manager workflow", reason (b).
- Adapted from the five per-host #260 prompts of 24 December 2026 (comment 8025545253 and the per-host comments it lists). The shared text is written once.
- Host-only lines sit in host blocks: each host's `## Host tools` section, the settings line (Spare workers or Owner's grant), the Role sentence, Claude's "Owner-answer command text" workaround line, the worker-brief `--by=owner` line, and each host's `host` file line in Step 1. A multi-host list covers text that four hosts share.
- A `codex` host block near the top sends a Claude, Cursor, OpenCode or Antigravity session that loaded the Codex copy to its own copy: `.claude/commands/bkit-manage.md`, `.cursor/commands/bkit-manage.md`, `.opencode/commands/bkit-manage.md` or `.agents/plugins/bkit/skills/bkit-manage/SKILL.md`. Claude, Codex and OpenCode all read `.agents/skills/` (`.bkit/providers.md` § Skills).
- No host block sits inside a tracker block or between a tracker group and its false block.
- The header carries the standard clauses that `.bkit/instructions.md` assigns to all workflows, including **External input** and **External skills**, and the `- **Narrate:**` clause word for word, as `bkit-auto.md` does.
  - The standard `- **Rules file:** Read .agents/rules.md → follow all rules.` clause stays word for word. A header bullet after it points to `.agents/rules.md` § Manager Rules and `.bkit/workflows.md` § Managed-run ask-point authority, and restates neither.
  - The rendered header stays under 20,000 characters on every host and tracker, measured on each host's own render.
- `## 🤖 Step 1 — Start Workflow` resolves `{BKIT}` once through `bkit repo info`, as every workflow in `ALL` does.
  - It stops and names `bkit upgrade` when `.agents/rules.md` has no `### Manager Rules`.
  - It reads the session settings (`Until`, `Publish`, `Parallel builds`, `Unsticks per issue`, `Weekly build cutoff`, and `Spare workers` or the owner's grant) and creates the `active` marker as the prompt does today.
  - Inside each host's block, it writes that host's name (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active` (#1300's contract, decision `1300-manager-host-file-picks-owner-command-form`).
- The later sections follow the prompt: Opening round, Decisions and worker pauses, Route and start workers, Quota, Watch and recover context, Findings convergence and unsticking, Proportionality and simplicity check, Review and land, Push, Recovery cases, Workarounds, and Reports and finish.
- The Proportionality and simplicity check carries #1073's "smaller fix" requirement (deferral `885-oos-manager-row-six`). In the opening round and in the review before a landing, the manager reads the issue's `Smallest fix` line, or finds a smaller fix in the code. It puts that fix in the owner's question batch and flags it at the landing review. It suggests the fix and never decides it.
- Owner questions use the owner-question shape of the #260 prompt. They use no `**Q{n} — Label:**` or `**Action needed — …:**` pause marker and no "end turn → wait for the answer(s)" phrase, because those markers belong to the phase workflows' owner-pause rows (`owner-wait-rows.test.ts`, `ask-point-authority.test.ts`). If the build finds that the manager needs a row in § Managed-run ask-point authority, it adds the row after #1300 lands, because #1300 edits that section.
- Run reports are plain markdown posted through the tracker's comment tool, in tracker blocks. The workflow calls no `bkit issues comment` (decision `1073-bkit-manage-reports-through-tracker-mcp`).
- A host limit goes into the run report on the parent issue, with the missing capability and the next action. The workflow writes no `.bkit/friction.jsonl` row (decision `1073-host-limits-in-run-report-no-agent-friction-rows`).
- Landing and push follow #260 rule 5, with Q1 A applied:
  - Work lands only through `/bkit-ship`.
  - The kickoff checks the Publish route, and on a local run it checks for local mode (Q4 A).
  - Every local worker brief carries `publish=false`.
  - The run keeps an unpushed list and checks it right before each batch push.
  - A failed push stops once.
  - A defect found by the push or by CI reopens only the affected issue.
  - Every red push gate stops the push and reaches the owner. No red counts as flaky, because no test identity field exists yet (#1052).
  - There is no hand-run squash, and the run never falls back to remote.
- Workarounds stay unless their replacement is on `dev`. `bkit tips --workflow=manage` is not called (see the `bkit tips` assumption in `Open Questions & Assumptions`).
- The workflow takes no lock and writes no `status.jsonl` of its own, as `bkit-auto.md` does not. Decision `1073-bkit-manage-non-step-workflow-on-existing-commands`.

### Catalogues and docs

#### [MODIFY] `.bkit/core/.bkit/router.md`

- Add `manage` to "Commands:" and to the Step 3 list of valid commands.

#### [MODIFY] `.bkit/core/AGENTS.md`

- **Existence Check:** the file exists. Line 8 is the `- **Workflows:**` gate that lists `bkit-design` to `bkit-auto`.
- Add `bkit-manage` to the gate's list, so a `bkit-manage #N` prompt reaches `.bkit/router.md`. `bkit upgrade` renders it into the root `AGENTS.md`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- Add a `bkit-manage.md` line in § File Layout, a `/bkit-manage` row in § When to Run, and a `### `/bkit-manage` — manager for a parent and its children` section beside `/bkit-auto`.
- In § Recovery precedes failure routing, change "All six workflows" to seven.
- In § Header bullets, change each "Carried by: all 6" count that now covers `bkit-manage.md` to 7, as the `instructions.ts` report shows.
- In the authoring notes for `.bkit/core/workflows/bkit-*.md`, add one line on host blocks that points to `.bkit/providers.md` § Command files.

#### [MODIFY] `.bkit/core/.bkit/prompts.md`

- In § Orchestrators, the Manager row and each host's session-setup Manager line name `/bkit-manage <issue>` as the entry, in place of the pasted prompt (Task 3, with the registration test).

#### [MODIFY] `.bkit/core/.bkit/providers.md`

- In § Command files › Body, document the `bkit:host` marker contract: host names, the multi-host list, the error on a malformed block, the run order after tracker substitution and before tool rewrites, and that a host block never sits inside or between tracker blocks (Task 1).
- Add the per-host invocation and recovery guidance for `/bkit-manage`: `/bkit-manage` on Claude, Cursor and OpenCode, `$bkit-manage` on Codex, and the skill on Antigravity. Recovery covers taking a run over from the `active` marker and the run journal, orphaned workers, and comments that fail to post (Task 4).
- In § Smooth managed runs, set each host's `Status` from Task 6's evidence, with the date of each fact.

#### [MODIFY] `README.md`, `.bkit/core/.bkit/README.md`, `docs/areas.md`, `DETAILS.md`

- `README.md`: add a `/bkit-manage` row to the command table.
- `.bkit/core/.bkit/README.md`: in § Triggering workflows, add a `/bkit-manage` line for Claude and Cursor.
- `docs/areas.md`: in the Core row, name the manager next to "the five workflows and Auto routing".
- `DETAILS.md`: beside the manager's model line (line 141), add a short pointer to the `/bkit-manage` recovery guidance and the per-host live status in `.bkit/providers.md`. The guidance itself lives only in `.bkit/providers.md`.

#### [MODIFY] `.bkit/instructions.md`

- Add `bkit-manage.md` to the carriers of each clause it takes, or to the `except` list of a phase-run-only clause (Task 2). Update the copy of the `.bkit/core/AGENTS.md` `**Workflows:**` gate line that `.bkit/instructions.md` holds (line 16344 on local `dev`) to the new list (Task 3). Each follows the report from `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync`.
- Change the "all 6" carrier counts that now cover `bkit-manage.md` to 7.

### Tests

#### [MODIFY] `.bkit/core/engine/render/hosts.test.ts`

- Add the host-block cases (Task 1) and the manager's per-host copy cases (Task 2). Change `expect(files).toHaveLength(6)` to 7.
- In `workflow progress narration` (lines 768-806), use `applyClaudeCommand(tracked)` as the Claude copy (Task 1). `bkit-manage` meets the `- **Narrate:**` contract (`progressLine`, "word for word", "plain text outside code blocks", "Headless") on every host. It joins the `bkit-auto` exclusion of the `--progress-number=1` first-step gate, because it has no numbered step pipeline (Task 2).

#### [MODIFY] `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

- Add `manage` to `ALL`, plus the manager cases (Task 2). An `ALL` test whose assertion holds only for a run with a status file (for example gate logs) is narrowed by name to `["auto", ...PHASES]`. No assertion on the existing six workflows weakens.
- The `ALL`-driven header-ceiling test (near line 3707) measures each host's render (`applyClaudeCommand`, `applyCodexSkill`, `applyT2`, `applyOpencodeCommand`, `applyAntigravitySkill`) for each tracker, not the multi-host source (Task 2).
- Add `manage` to `ROUTED` (line 2911) after `bkit upgrade` writes the five mirrors, so `router.md names an existing command file for every host and command` covers it (Task 5). The AGENTS.md gate is checked by the registration test in Task 3.

#### [MODIFY] `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`

- Use `applyClaudeCommand(resolved.output)` as the Claude body in the render matrix (lines 86-99) (Task 1). Keep the one shared frozen render cache, which grows from 120 to 140 variants, and add no second matrix (knowledge `catalog-contract-tests-share-immutable-render-matrix`).
- Change `6 * 4 * 5` to `7 * 4 * 5` at the three sites (Task 2).
- Keep `bkit-manage` out of `isPhase`, like `bkit-auto`, so the `workflows start` assertion applies to phase workflows only.
- Scope these wired reporting assertions by name to the phase workflows and `bkit-auto`, because they need a run proof the manager cannot have (decision `1073-bkit-manage-reports-through-tracker-mcp`): the reporting command with `--session-dir=` or `--file=` (line 214), the `- **Comments:**` clause naming `commentFile` (line 233), the comment gates (line 257) and the `issues comment` run-proof call (line 273). The unwired assertion (no tracker MCP comment tool in a `none` variant) keeps applying to `bkit-manage`. `workflow-shape.test.ts` checks the manager's reporting route in their place (Task 2).

#### [MODIFY] `.bkit/core/engine/tools/instructions.test.ts`

- Use `applyClaudeCommand` as the `claude` render in the per-host matrix (lines 1684-1688) (Task 1).

#### [MODIFY] `.bkit/core/engine/render/trackers.test.ts`

- Add `bkit-manage` to the hard-coded workflow list (lines 262-270), so its tracker blocks get the orphan and pairing checks, including a host block that would break a tracker pair (Task 2).

#### [MODIFY] Workflow audits that name the workflows

- `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts` (line 101), `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` (line 23) and `.bkit/core/engine/audits/workflows/generated-marker.test.ts` (line 33) list the six workflows by name. Add `bkit-manage` where the check applies to a non-step workflow (Task 2).

#### [MODIFY] `.bkit/core/engine/install/modules/index.integration.test.ts`

- Add `install and upgrade the manager once per host` (Task 5).

### Generated mirrors

Written by `pnpm tsx .bkit/core/engine/cli.ts upgrade` from the NEW source, never by hand:

- `.claude/commands/bkit-manage.md`
- `.agents/skills/bkit-manage/SKILL.md`
- `.cursor/commands/bkit-manage.md`
- `.opencode/commands/bkit-manage.md`
- `.agents/plugins/bkit/skills/bkit-manage/SKILL.md`
- the re-rendered `.bkit/*.md` docs and the root `AGENTS.md`

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| The five per-host copy-and-paste manager prompts on #260 (comments 8025518744, 8025518251, 8025518927, 8025519608, 8025520503) | `.bkit/core/workflows/bkit-manage.md` and its five rendered copies | RETAIN-WITH-REASON | (b) staged rollout. The pasted prompts stay usable until Task 6 proves each host, then #260 gets a new comment that points to `/bkit-manage`. Kill date: when #1073 closes. Follow-up issue: #260 itself (open), where the orchestrator's new comment pointing to `/bkit-manage` retires the five prompts and updates the index comment's `v7` row. Tracker comments are not repo files, so no `[DELETE]` task exists. |
| Text in `.bkit/core/.bkit/prompts.md` and `.bkit/core/.bkit/providers.md` that tells the owner to paste the manager prompt | The `/bkit-manage` entry text (Tasks 3 and 4) | DELETE | The installed command replaces the paste. Task 3 rewrites the `prompts.md` lines in place, and Task 4 rewrites the `providers.md` lines. |

No test file becomes obsolete. The tests whose workflow counts, lists or Claude render change are updated in place (Tasks 1, 2 and 5).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | Any gotcha the build meets with host blocks or the mirror render, through `bkit ledgers append`. |
| `docs/decisions.jsonl` | Written by this plan: `1073-host-blocks-select-per-host-at-render`, `1073-bkit-manage-non-step-workflow-on-existing-commands`, `1073-bkit-manage-reports-through-tracker-mcp` and `1073-host-limits-in-run-report-no-agent-friction-rows`. |
| `docs/architecture.md` | None. § File placement already places workflow sources and render code. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None. |
| `docs/design.md` | None. |
| `docs/testing.md` | None. The new tests use existing tiers and patterns. |
| `docs/observability.md` | None. The error reuses the `[bkit-render]` prefix. |
| `docs/areas.md` | The Core row names the manager (Task 4). |
| `.bkit/core/AGENTS.md` | `bkit-manage` in the `**Workflows:**` gate (Task 3). |
| `.bkit/core/.bkit/router.md` | `manage` command (Task 3). |
| `.bkit/core/.bkit/workflows.md` | File Layout, When to Run, the `/bkit-manage` section, the workflow counts, and the host-block authoring note (Task 3). |
| `.bkit/core/.bkit/prompts.md` | § Orchestrators Manager entry (Task 3). |
| `.bkit/core/.bkit/providers.md` | The marker contract (Task 1); per-host invocation and recovery (Task 4); § Smooth managed runs status (Task 6). |
| `.bkit/core/.bkit/README.md` | § Triggering workflows (Task 4). |
| `README.md` | Command table row (Task 4). |
| `DETAILS.md` | A pointer to the `/bkit-manage` recovery guidance and live status in `.bkit/providers.md` (Task 4). |
| `.bkit/instructions.md` | Carrier lists and counts for `bkit-manage.md` (Task 2); the AGENTS.md gate line (Task 3). |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None. | No database. |
| **Code** | Revert the landing commit. | `git revert {COMMIT}`, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`, so the mirrors and `dist/` drop the manager. |
| **Risk window** | None. | No migration. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

The runbook is two groups, within the caps of 5 tasks and 25 tests per group. Group 1 (Tasks 1-5, 21 `TEST FIRST` tests) builds, registers and installs the manager, and its group gate runs the full suite before any live run. Group 2 (Task 6) holds the owner-started live runs; where and when they run follows Q2's answer.

Integration shape (advice only): one PR for Group 1 is fine. If review is easier in parts, commit Task 1 on its own first, because it is the only engine change.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Host-only blocks, the manager workflow and its install

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Render host-specific workflow instructions.
  - **READ:** `docs/architecture.md`: § File placement for render code.
  - **READ:** `docs/observability.md`: § Log Format, for the `[bkit-render]` prefix.
  - **READ:** `renderParts` in `.bkit/core/engine/render/parts.ts`: the render-error precedent.
  - **READ:** `substituteWorkflow` in `.bkit/core/engine/render/trackers.ts`: the block-matching precedent.
  - **READ:** `docs/knowledge.jsonl`: row `kn-43-prettier-blank-lines-around-bkit-tracker-markers-and-e`, the blank-line defect of top-level markers.
  - **UPDATE:** `trimKeptContent` in `.bkit/core/engine/render/trackers.ts`: exported, unchanged.
  - **UPDATE:** `attachPrefix` in `.bkit/core/engine/render/trackers.ts`: exported, unchanged.
  - **UPDATE:** `.bkit/core/engine/render/hosts.ts`: to select only the active host’s content from one source. Add `WorkflowHost`, `selectHostBlocks` and `applyClaudeCommand`, and call the selection first in `applyT2`, `applyOpencodeCommand` and `applyAntigravitySkill`. A kept or dropped top-level block leaves no doubled blank line and splits no blockquote.
  - **UPDATE:** `renderClaudeAgentsCommands` in `.bkit/core/engine/install/modules/claude.ts`: the `.claude/commands` body goes through `applyClaudeCommand`.
  - **UPDATE:** `applyCodexSkill` in `.bkit/core/engine/install/modules/codex.ts`: select `codex` blocks after tracker substitution, and keep the Antigravity redirect line unchanged.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: the host-block cases below, and `applyClaudeCommand(tracked)` as the Claude copy in `workflow progress narration` (lines 768-806).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: `applyClaudeCommand(resolved.output)` as the Claude body in the render matrix (lines 86-99), in the one shared frozen render cache.
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: `applyClaudeCommand` as the `claude` render (lines 1684-1688).
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Command files › Body documents the `bkit:host` marker contract, including that a host block never sits inside a tracker block or between a tracker group and its false block.
  - **DONE WHEN:** All five copies retain shared instructions and omit the other hosts’ tools. Checked by the eight tests below passing against the Claude, Codex, Cursor, OpenCode and Antigravity render functions.
    - `catalog-parity.test.ts`, `hosts.test.ts` and `instructions.test.ts` pass with `applyClaudeCommand` as the Claude entry.
    - Every shipped workflow renders byte-identical on every host. No shipped workflow holds a host block before Task 2, so this regression guard covers only sources without host markers: after `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` changes no committed `bkit-*` workflow mirror (`git status --porcelain` lists none of them), and `bkit check` reports no drift.
    - `pnpm build && git add dist/` has run, so the rebuilt `dist/` is in the same change (`.agents/rules.md` § Engine builds).
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `render only the current host’s instructions` fails on mixed or missing content: a host copy that keeps another host's line, or loses the shared line.
    - `.bkit/core/engine/render/hosts.test.ts` `a host block naming several hosts renders on each named host only` fails on a `codex,cursor,opencode,antigravity` block reaching the Claude copy, or missing from one named host.
    - `.bkit/core/engine/render/hosts.test.ts` `a malformed host block stops the render` fails on an unclosed block, an unknown host or a stray end marker rendering silently instead of throwing "[bkit-render] host block".
    - `.bkit/core/engine/render/hosts.test.ts` `text outside host blocks renders unchanged on every host` fails on any byte outside the host blocks of a synthetic source changing, or its markers staying, in the copy that `applyClaudeCommand`, `applyCodexSkill`, `applyT2`, `applyOpencodeCommand` or `applyAntigravitySkill` renders.
    - `.bkit/core/engine/render/hosts.test.ts` `a host block inside a list item keeps the list layout` fails on a kept list item losing its prefix or indentation, or a dropped one leaving a blank line in the list.
    - `.bkit/core/engine/render/hosts.test.ts` `a top-level host block keeps the blank-line layout` fails on a prettier-formatted top-level block, kept or dropped, leaving a doubled blank line or splitting a `> [!CAUTION]` blockquote.
    - `.bkit/core/engine/render/hosts.test.ts` `no host's workflow render path keeps a host marker` fails on a `bkit:host` marker left in the copy that any of the five per-host render functions makes from a synthetic source holding host blocks.
    - `.bkit/core/engine/render/hosts.test.ts` `the Codex skill render selects codex blocks and keeps the Antigravity redirect` fails on the Codex copy of a synthetic source keeping a `claude`-only block's text, or losing its `> **Antigravity host:**` redirect line.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Adapt the settled manager prompt into the workflow source.
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (standing header contract) and § Word ceiling update.
  - **READ:** `docs/architecture.md`: § File placement for workflow sources.
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs.
  - **READ:** `.bkit/core/.agents/rules.md`: § Manager Rules on local `dev` (`abf000cb2`), as the pointer target and the source of the bullets the new test checks.
  - **READ:** `.bkit/core/workflows/bkit-auto.md`: the non-step workflow precedent (Step 1 lookup, no lock, the `- **Narrate:**` clause).
  - **READ:** `commentRunProof` in `.bkit/core/engine/commands/workflow/tracker.ts`: why the manager cannot call `bkit issues comment`.
  - **READ:** `COMMANDS` in `.bkit/core/engine/commands/registry.ts`: the nouns the command test checks against.
  - **READ:** `TIPS_CONTEXTS` in `.bkit/core/engine/cli.ts`: the `tips --workflow=` values, beside the top-level commands, that the command test checks against.
  - **CREATE:** `.bkit/core/workflows/bkit-manage.md`: with the opening round, worker handoffs, owner questions, review, landing through `/bkit-ship`, batch push, reporting and close using available tools. Take the landing and push behaviour from rule 5 in #260. Remove a workaround only when its replacement works. Host-only lines sit in `bkit:host` blocks, never inside or between tracker blocks. The standard **Rules file:** clause stays word for word, and a header bullet after it points to § Manager Rules and § Managed-run ask-point authority, with no restated bullet. Step 1 stops and names `bkit upgrade` when § Manager Rules is missing, and writes the host's name into the run's `host` file inside each host's block, as one line in the format of #1300's plan (Assumption 8, on local `dev`). A `codex` block sends other hosts' sessions to their own copy. Reports go through the tracker's comment tool, with no `bkit issues comment`. The Proportionality and simplicity check carries the "smaller fix" question and landing-review flag. No red push gate is re-run as flaky. Owner questions use no phase-workflow pause marker. Q1 A and Q4 A apply. `Architecture & Component Changes` › Workflow source lists each of these.
  - **UPDATE:** `.bkit/instructions.md`: carrier and `except` lists for `bkit-manage.md`, and the "all 6" carrier counts that now cover it, after the `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` report shows the expected change, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: `manage` in `ALL`, with phase-only `ALL` tests narrowed by name to `["auto", ...PHASES]`; the `ALL`-driven header-ceiling test measures each host's render for each tracker; plus the manager cases below.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: `toHaveLength(6)` to 7; `bkit-manage` joins the `bkit-auto` exclusion of the `--progress-number=1` first-step gate; plus the manager per-host cases below.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: `6 * 4 * 5` to `7 * 4 * 5` at the three sites, with `bkit-manage` kept out of `isPhase`, and the wired reporting assertions at lines 214, 233, 257 and 273 scoped by name to the phase workflows and `bkit-auto`.
  - **UPDATE:** `.bkit/core/engine/render/trackers.test.ts`: `bkit-manage` in the workflow list (lines 262-270).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts`: `bkit-manage` in the workflow list (line 101), because the check applies to a non-step workflow's bash blocks.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts`: `bkit-manage` in the workflow list (line 23), where the check applies to a non-step workflow.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/generated-marker.test.ts`: `bkit-manage` in the workflow list (line 33), where the check applies to a non-step workflow.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The workflow never requires a proposed command, and each host copy holds only its own host's lines.
    - The ten tests below pass.
    - `catalog-parity.test.ts`, `trackers.test.ts`, `.bkit/core/engine/tools/instructions.test.ts` and every `ALL`-driven test in `workflow-shape.test.ts` pass with `manage` included.
    - The directory-driven workflow tests pass with `bkit-manage.md` in the corpus: `hosts.test.ts` `workflow progress narration`, `owner-wait-rows.test.ts`, `ask-point-authority.test.ts`, and the workflow-fence-syntax, runtime-prose, generated-marker, verdict-vocabulary, untrusted-fence, slash-arg-expansion, question-option-format, block-locality, auto-fid-guard and shipped-docs-refs audits under `.bkit/core/engine/audits/workflows/`.
    - `git grep -n -i 'smaller fix' -- .bkit/core/workflows/bkit-manage.md` hits the Proportionality and simplicity check.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `manage calls only verbs and flags the CLI has` fails on the manager workflow being absent (the `it.each(ALL)` instance that adding `manage` to `ALL` creates).
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage calls only commands and flag values the CLI has` fails on a negative fixture holding `bkit manage state`, `bkit tips --workflow=manage` and `--workflow-heading=manage` not being reported, or on the workflow holding a `bkit` or `"{BKIT}"` call whose first word is neither a `COMMANDS` noun nor a top-level command in `cli.ts`, a `tips --workflow=` value outside `TIPS_CONTEXTS`, or a fixed-value flag value the CLI does not accept.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage posts run reports through the tracker's comment tool` fails on any tracker variant holding a `bkit issues comment` call, or a wired variant naming no tracker comment tool for its reports.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage restates no Manager Rules bullet` fails on a bullet label from `.agents/rules.md` § Manager Rules (for example "Owner-only questions") appearing in the workflow.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage points to the Manager Rules and the ask-point authority` fails on a header without the standard **Rules file:** clause word for word, or without a pointer naming both § Manager Rules and § Managed-run ask-point authority (a pointer naming only one fails).
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage stops in Step 1 without the Manager Rules` fails on Step 1 holding no check for `### Manager Rules` in `.agents/rules.md`, or a check that does not stop and name `bkit upgrade`.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage lands only through bkit-ship and keeps a local run local` fails on a hand-run squash or merge command, no kickoff local-mode check, a local worker brief without `publish=false`, no batch push, an instruction to re-run a red push gate as flaky, or a fallback to remote landing.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage prep stops before build or push` fails on the prep path starting `/bkit-build` or pushing.
    - `.bkit/core/engine/render/hosts.test.ts` `every bkit-manage host copy keeps the shared text and omits other hosts’ tools` fails on a host copy that misses a shared section heading, holds another host's `Host tools` lines, or does not write its own host name, and only that name, into `<git-common>/bkit-outbox/manage/{N}/host` at run start.
    - `.bkit/core/engine/render/hosts.test.ts` `the Codex bkit-manage copy sends other hosts to their own copy` fails on the Codex copy lacking a line that sends a Claude, Cursor, OpenCode or Antigravity session to that host's own `bkit-manage` path, or on that line appearing in any other host's copy.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Register the manager workflow in the entry gate, router and catalogues.
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs.
  - **READ:** `.bkit/core/AGENTS.md`: the `**Workflows:**` gate (line 8 on local `dev`).
  - **READ:** `.bkit/core/.bkit/prompts.md`: § Orchestrators on local `dev`.
  - **READ:** `.bkit/core/engine/audits/workflows/model-presets-parity.test.ts`: one model per orchestrator row per subscription column.
  - **UPDATE:** `.bkit/core/AGENTS.md`: `bkit-manage` in the `**Workflows:**` gate's list.
  - **UPDATE:** `.bkit/core/.bkit/router.md`: `manage` in "Commands:" and in the Step 3 list.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § File Layout line, § When to Run row, a `### `/bkit-manage`` section, the workflow count in § Recovery precedes failure routing, the "Carried by: all 6" counts in § Header bullets that now cover `bkit-manage.md`, and the host-block authoring note.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: in § Orchestrators, the Manager row and each host's Manager session line name `/bkit-manage <issue>` (`$bkit-manage` on Codex) in place of the pasted prompt. Paste-the-prompt text is removed (`Supersession Inventory`).
  - **UPDATE:** `.bkit/instructions.md`: its copy of the AGENTS.md `**Workflows:**` gate line, after the `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` report shows the expected change, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the registration case below.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Routing and the registry agree, and the header stays under 20,000 characters.
    - The test below passes.
    - `AGENTS.md sends only a bkit-{command} prompt to router.md` in `workflow-shape.test.ts`, `model-presets-parity.test.ts` and `.bkit/core/engine/tools/instructions.test.ts` pass.
    - `git grep -n -F '/bkit-manage <issue>' -- .bkit/core/.bkit/prompts.md` hits § Orchestrators. A bare `bkit-manage` search proves nothing there, because the file already says "bkit-manage run".
    - `bkit-text-ceiling on the real repo` in `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes after the owner's ceiling raise (Q3). The owner runs the command after the last edit to `.bkit/core/workflows/*.md` in Group 1, including any challenge remediation; a later edit needs it again.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `register the manager workflow and enforce its header limit` fails on missing registration or excess length: no `bkit-manage` in the `.bkit/core/AGENTS.md` `**Workflows:**` gate, no `manage` in the router's command list or Step 3 message, no `### `/bkit-manage`` section or When to Run row, a § Orchestrators Manager row in `.bkit/core/.bkit/prompts.md` that does not name `/bkit-manage`, or any host's own rendered header, for any tracker, at or over 20,000 characters.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Point the catalogues and operator docs at the installed manager.
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs.
  - **READ:** `docs/technology.md`: § Execution Hosts, for each host's invocation form.
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: per-host invocation and recovery guidance for `/bkit-manage`: taking a run over from the `active` marker and the run journal, orphaned workers, and comments that fail to post. Paste-the-prompt text is removed (`Supersession Inventory`).
  - **UPDATE:** `README.md`: a `/bkit-manage` row in the command table.
  - **UPDATE:** `.bkit/core/.bkit/README.md`: a `/bkit-manage` line in § Triggering workflows.
  - **UPDATE:** `docs/areas.md`: the Core row names the manager.
  - **UPDATE:** `DETAILS.md`: beside the manager's model line (line 141), a short pointer to the `/bkit-manage` recovery guidance and the per-host live status in `.bkit/providers.md`. The guidance itself is not copied.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `git grep -n 'bkit-manage'` hits each of the five files above. `git grep -n -i 'paste' -- .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md` shows no line telling the owner to paste the manager prompt. `pnpm format:check` and `pnpm bkit:lint:prose` pass.
  - **TEST FIRST:** n/a — docs only. The routing and registry agreement is tested in Task 3.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Verify installation and upgrade on all five hosts.
  - **READ:** `docs/testing.md`: § Tiers this project has (Integration).
  - **READ:** `dispatchModules` in `.bkit/core/engine/install/modules/index.ts`: the install path.
  - **READ:** `renderManagedOutputs` in `.bkit/core/engine/install/modules/index.ts`: the upgrade path.
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: to check the generated copies. Use the existing installer and regenerate the mirrors with `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - **UPDATE:** `ROUTED` in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: gains `manage`, after the upgrade has written the five mirrors.
  - **DEPENDS ON:** 4
  - **DONE WHEN:**
    - The two tests below pass.
    - `pnpm tsx .bkit/core/engine/cli.ts upgrade` has written the five `bkit-manage` mirrors listed in `Architecture & Component Changes` and the root `AGENTS.md`, and `bkit check` reports no drift.
    - A dogfood run of the packed tarball (`pnpm build`, `pnpm pack`, then `bkit install` with all five host flags in a fresh scratch consumer, then `bkit upgrade`) leaves exactly one `bkit-manage` entry per host on disk, with no `bkit:host` marker in any copy. A host's entry is the file at its own path; a host that also lists the Codex copy under `.agents/skills/` does not count as a second entry.
    - `pnpm bkit:gate:static-unit-integration` passes, so the full suite has run on the final code before any live run.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install and upgrade the manager once per host` fails on missing or duplicate entries: a fresh five-host install or the following upgrade leaving any of the five manager paths missing, a second `bkit-manage` file in one host's own command or skill folder, another host's `Host tools` lines in a copy, or a leftover `bkit:host` marker.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `router.md names an existing command file for every host and command` fails on a router host row whose `bkit-manage` command file does not exist. It is an existing test, updated: it turns red when `manage` joins `ROUTED` and green once the upgrade writes the five mirrors.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Live manager runs on each host

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Run the installed manager live on each host and record the evidence.
  - **READ:** `docs/testing.md`: § Tiers this project has (manual host checks).
  - **READ:** `.bkit/core/.bkit/providers.md`: § Smooth managed runs, including "Run from the main checkout on `dev`".
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in § Smooth managed runs, each host's `Status` cell states what its live run verified and each limit it showed, with the date of each fact.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** Evidence for each host records what ran, what landed and any limitations.
    - The runs happen where and when Q2's answer says, on the parent issues Q5's answer names.
    - #1073 has one evidence comment per host (five in all). Each links the run and says what ran: prep, then a reviewed delivery on a real parent, covering a pause, independent work, resume, stop and close.
    - Each comment also says what landed, and lists every unsupported action and its next action.
    - The Cursor and Antigravity runs do not wait for #1289 or #1305. Each gap those issues leave is listed as a host limit.
    - A defect a live run finds in `bkit-manage.md` is filed as a follow-up issue linked from that host's evidence comment, so it has a route beyond the limitation list. A fix that changes workflow text needs the owner's ceiling command again (Q3).
    - The local-delivery case either ran, if #924 is on `dev`, or is recorded "untested — #924 not on `dev`" on #1073 and #1347.
    - `.bkit/core/.bkit/providers.md` § Smooth managed runs matches the comments, and a final `pnpm tsx .bkit/core/engine/cli.ts upgrade` leaves `bkit check` clean.
  - **TEST FIRST:** n/a — @live (golden) tier only. These are owner-started live host runs, with evidence on the issue.

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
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
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** the workflow counts in `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` and `.bkit/core/engine/render/hosts.test.ts`, the `ALL` and `ROUTED` lists in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, and the workflow lists in `trackers.test.ts`, `workflow-fence-syntax.test.ts`, `runtime-prose-audit.test.ts` and `generated-marker.test.ts` include `bkit-manage`. The Claude entry of every render matrix is `applyClaudeCommand`. No E2E suite exists in this repo.
- [ ] **Build Configuration:** test files stay out of `dist/` through the existing build config, with no change.
- [ ] **Unit (`.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`):** the eight host-block cases, the eleven manager cases and the router command-file case pass, and they need no fixtures outside the test files.
- [ ] **Integration (`.bkit/core/engine/install/modules/index.integration.test.ts`):** `install and upgrade the manager once per host` passes in a temporary repo that the test removes.
- [ ] **Apply local migrations:** not applicable, because there is no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a fresh scratch consumer, install the packed tarball with all five host flags. Open each host's `bkit-manage` copy and check that it names only that host's tools.
- [ ] **Step 2:** On each host, start `/bkit-manage #N until=prep` on that host's parent from Q5 and check that it stops before any build or push.
- [ ] **Step 3:** On one host, run a reviewed delivery and type "stop" midway. Restart the run and check that no issue starts twice.
- [ ] **Step 4:** Start a local run (`Publish: false`) before #924 is on `dev`, and check that the kickoff says local mode is missing and does not switch to remote.
