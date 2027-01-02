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
- #1305 changes how rules are re-read after compaction on Cursor and Antigravity. This plan relies on the compaction re-read that is on `dev` today.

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
| A gate is red only on tests already recorded as flaky (`docs/failures.jsonl`, `category: testing`) | it is re-run once, and an engine-gap failure does not count toward "two failed runs, then park". |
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
| Antigravity also scans `.agents/skills/` and finds the Codex copy of the manager | the Codex copy keeps its existing Antigravity redirect line, so Antigravity lists one manager entry. |
| `.agents/rules.md` has no `### Manager Rules` section (an install older than `abf000cb2`) | the manager stops in its first step and names `bkit upgrade` as the next action. |
| The manager's rendered header reaches 20,000 characters on any host and tracker | the registration test fails, so the header is trimmed before it ships. |
| The workflow text calls a verb or flag the CLI does not have (for example `bkit manage state` or `bkit tips --workflow=manage`) | the shape test fails, so the workflow never requires a proposed command. |
| #924's local mode is not on `dev` when the rest of this work is done | the local-delivery live case is recorded as untested on #1073, and #1347 keeps it open. |
| A host cannot do something the run needs (no worker sessions, no Remote Control, no Allow prompt) | the manager names the missing capability and the next action, records the limit, and the host stays eligible. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Render only the current host’s instructions from the shared source. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| A host block naming several hosts renders on each named host and on no other. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| An unclosed block, an unknown host name or a stray end marker stops the render with a `[bkit-render] host block` error. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| A workflow source with no host block renders unchanged on every host. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| A host block inside a list item keeps the list layout on the kept host and leaves no gap on the others. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| No rendered copy of any shipped workflow keeps a `bkit:host` marker. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| Verify the router, workflow entry, registry and header size after compaction. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The manager workflow calls only verbs and flags the CLI has. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The manager workflow restates no `.agents/rules.md` § Manager Rules bullet. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The manager workflow's **Rules file:** line points to § Manager Rules and § Managed-run ask-point authority. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The manager lands only through `/bkit-ship`, checks local mode at kickoff, puts `publish=false` in every local worker brief, pushes in batches and never falls back to remote. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Prep stops before any build or push. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Each host copy of `bkit-manage` keeps the shared sections and omits the other hosts' tool lines. | Unit | `.bkit/core/engine/render/hosts.test.ts` | 2 |
| Install and upgrade all five hosts without missing or duplicate entries. | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| Run prep and a reviewed delivery on a real parent. Check a pause, independent work, resume, stop and close. Record any unsupported action for each host. | @live (golden) | Linked host run evidence in this issue | 5 |
| Once #924 is on `dev`, run a local delivery with several landings and one batch push. Check that a commit from outside the run stops the push, that a failed push stops once and keeps the unpushed list across a restart, and that a CI failure reopens only the affected issue. | @live (golden) | Linked host run evidence in this issue | 5 |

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
- The `ALL` list in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` gains `manage`.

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
- **Assumption:** `bkit tips --workflow=manage` (#1279) is not used. `bkit tips --help` prints the general usage on `dev`, so the verb does not exist, and the #260 prompt calls it only "when available". → If #1279 lands first, the workflow could call it, but this plan does not wait for it.
- **Assumption:** #1287 lands before this build starts and changes only how OpenCode agent frontmatter writes `tools:` in `.bkit/core/engine/render/hosts.ts`. → If #1287 also changes `applyOpencodeCommand`, Task 1 rebases its wiring onto the new function.
- **Q1 — How a local run lands work before #924 exists:** The #260 prompt lands local work with a hand-run squash and keeps that workaround "until it ships". The newer #1073 text says the manager adds no landing routine of its own. The plan has to drop one of the two. → Settled by the issue text. The owner may overturn it.
  - A) Land only through `/bkit-ship`. A local run with no #924 local mode reports the gap at kickoff and does not land locally — this matches Success Criteria 3 and 4, but local runs cannot deliver until #924 ships.
  - B) Keep the prompt's hand-run squash as a workaround until #924 ships — local delivery works now, but it is a landing routine of the manager's own, which Success Criterion 4 rules out.
  - Recommended: A) — `Decision order` step 3: #1073 Success Criteria 3 and 4 answer it ("lands code through review and `/bkit-ship`", "adds no landing routine of its own"). They are newer than #260 rule 5's "Until it ships, they stay", so they win.
  - Default if unanswered: the plan assumes A.
- **Q2 — When and how the five live host runs happen [check this first]:** The issue's DONE WHEN needs evidence from a real run on each host. Only the owner can start a top-level chat on each host, so part of the build waits for him. → The owner decides.
  - A) Make the live runs the last runbook task. The build pauses there, and the owner starts each host's run from the build's worktree mirrors, with the build recording evidence on #1073 and in `.bkit/providers.md` § Smooth managed runs — this keeps the issue's DONE WHEN intact, but the build stays open until all five runs finish.
  - B) Land the code first, then run the five hosts from the main checkout on `dev`, and keep #1073 open until the evidence is in — the code lands sooner, but Task 3's issue DONE WHEN ("evidence for each host records what ran") is no longer met when the code lands, which is a scope change.
  - C) Move the live runs into a child issue of #1347 — the build closes fast, but it moves an issue Success Criterion (5) out of this plan.
  - Recommended: A) — `Decision order` step 1: B and C weaken an issue DONE WHEN and change scope, which only the owner may do (`Scope discipline`, `Completeness over shortcuts`).
  - Default if unanswered: the plan assumes A.
- **Q3 — Raising the word ceiling:** The new workflow adds about 9,000 to 10,000 counted words, which is roughly 15 to 17% of the 58,512-word `workflows` ceiling. The real-repo ceiling test then fails until the ceiling rises, and only the owner can raise it. → The owner runs one command when Task 2's text is final.
  - A) The owner raises the ceiling once, with `pnpm bkit:text:ceiling update --reason "bkit-manage workflow (#1073)"`, with no cuts elsewhere — one owner action, and the text stays complete.
  - B) Cut the shared text until the total fits under today's ceiling — no owner action, but it removes settled #260 guidance that the issue says to keep.
  - Recommended: A) — `Decision order` step 2: the owner's standing practice is that a new feature may raise the ceiling with no cuts elsewhere, and B removes in-scope text (`Completeness over shortcuts`).
  - Default if unanswered: the plan assumes A, and the build pauses at Task 2 for the owner's command.
- **Q4 — How a local run checks for #924's local mode with no new command:** Success Criterion 4 says the manager checks at kickoff that local mode is available. No bkit command reports it today, and this plan adds none. → Settled by recommendation. The owner may overturn it.
  - A) The manager reads the installed `.bkit/workflows.md` § `/bkit-ship`. It treats local mode as available only when that section describes landing on local `dev` without a push. Today it does not, so a local run reports "local mode missing" — no owner question and no new command, but it depends on #924's wording.
  - B) The run's settings line carries `Publish: local` only when the owner knows #924 is on `dev` — simple, but it is one more thing the owner must know and type.
  - C) Wait for #1352 to decide on a `bkit manage` check — engine-checked, but it blocks Success Criterion 4 on another issue.
  - Recommended: A) — `Decision order` step 5: A beats B on usability (no owner action) and beats C on speed. It needs no new moving part, and when #924 lands it rewrites the § `/bkit-ship` text that A reads.
  - Default if unanswered: the plan assumes A.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach (taken):** One workflow source with host blocks, rendered by the existing per-host functions, using existing commands only. The owner set this scope: the 2026-12-14 decision ([comment 7688079080](https://github.com/cbartens/bkit/issues/1073#issuecomment-7688079080)) settles the host-only blocks, and the Q96 A end state ([comment 8029419514](https://github.com/cbartens/bkit/issues/1073#issuecomment-8029419514)) settles one entry per host, no new CLI and three tasks.
   - It leaves out unattended operation, a `bkit manage` command family, new guards and local landing, which go to #1347, #1352 and #924.
   - It gives up engine checks for run state: the manager keeps its run journal by hand, as the #260 prompt does today.
   - The plan takes it. The runbook splits the issue's three tasks into five, each smaller and within the caps.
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
| Building local landing itself belongs to [#924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924). It does not block installation. If it is not on `dev` when this task is otherwise done, record the local run as untested. #1347 keeps that acceptance case open. | `Exempt`: the manager only checks for local mode at kickoff (Task 2) and records the local live case as untested when it is missing (Task 5). Building local landing is #924's chain. | #924 (#849, #936, #937, #938, #939); deferral `1073-oos-local-landing-build` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Manager on hosts other than Claude | `docs/deferrals.jsonl` `260-manage-on-other-hosts` (OPEN) | The whole plan | This plan delivers it. Close the row when Task 5's evidence lands. |
| Manager wave-report wiring | `docs/deferrals.jsonl` `909-bkit-manage-wave-report-wiring` | Task 2 reporting section | Keep deferred. It needs a reporting command (#1352). |
| Manager due item and verdict on guard retries | `docs/deferrals.jsonl` `1143-manager-due-item-and-verdict-on-guard-retries` (TRIAGED to #1073) | Task 2 recovery section | Re-point to #1347. It needs a guard change, which `Out of Scope` excludes. |
| Guard-tier permission verb and stale `active` diagnostics | `docs/deferrals.jsonl` `1153-managed-run-guard-tier-permission-verb-and-stale-active-diagnostics` (TRIAGED to #1073) | `active` marker use | Re-point to #1352. It is a new CLI verb. |
| Wire managed-run ask flows into the phase workflows | `docs/deferrals.jsonl` `1153-wire-managed-run-ask-flows-into-phase-workflows` (TRIAGED to #1073) | Worker pauses | Re-point to #1300 and #1347. It rewrites phase workflows, which `Out of Scope` excludes. |
| Manager answer command and attribution readers | `docs/deferrals.jsonl` `1153-manager-answer-command-and-attribution-readers` (TRIAGED to #1073) | Owner-answer recording | Re-point to #1300, which owns it. |
| Hard-deny the owner answer in managed runs on every host | `docs/deferrals.jsonl` `1188-guardrails-hard-deny-owner-answer-in-managed-run` (TRIAGED to #1073) | Guards | Re-point to #1347. It is a guard change. |
| Manager row six | `docs/deferrals.jsonl` `885-oos-manager-row-six` (TRIAGED to #1073) | `.bkit/prompts.md` § Orchestrators | Needs a decision: Task 3 edits the Manager row, so check whether the row's remediation is met there. Otherwise re-point to #1347. |
| Manager briefs drop the load rule | `docs/deferrals.jsonl` `1225-manager-briefs-drop-load-rule` | Task 2 worker briefs | Fold in only if the owner says so. The #260 prompt of 24 December already carries its own load wording. |
| Manager grants challenge rounds | `docs/deferrals.jsonl` `883-oos-manager-grants-challenge-rounds` | Task 2 review section | Keep deferred (#1347). |
| Antigravity skill rewrite LOW findings in `hosts.ts` | `docs/deferrals.jsonl` `1119-fix-antigravity-skill-challenge-low-…` (`hosts.ts:618`, `:723`) | Task 1 edits `applyAntigravitySkill` | Keep deferred. These are LOW, and fixing them is unrelated to host blocks. |
| `renderedWorkflowHeader` mis-slices | `docs/deferrals.jsonl` `947-compaction-agents-skip-challenge-low-…` (`trackers.ts:213`) | Task 2 header ceiling test | Keep deferred, unless the build finds that the manager header is mis-measured. Then it becomes in-scope for Task 2. |
| Managed-run marker liveness | `docs/deferrals.jsonl` `1300-oos-managed-run-marker-liveness` | `active` marker | Keep with #1300. |
| Commit-format hook rewraps hook source after mirror render | `docs/failures.jsonl` `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` (TRIAGED) | Task 4 mirror render | Keep separate. Watch for it when Task 4 commits the mirrors. |
| A "Try again" rerun grants the manager no fix round | `docs/failures.jsonl` `manager-try-again-rerun-grants-no-fix-round` | Task 2 recovery section | Keep separate. It is a workflow-gate behaviour, not part of the manager text. |
| Host-settings check at manage start | #1279 | Task 2 kickoff | Keep separate. The verb does not exist yet. |
| Retire the copy-and-paste prompt on #260 | #260 index comment 8025545253, row `v7` | After Task 5 | Fold in as a tracker follow-up for the orchestrator: post a new #260 comment that points to `/bkit-manage` once Task 5 lands. |
| Register host-block selection in `docs/capabilities.md` | `scripts/graphify/bkit-graph-drift-rules.json` (the `bkit:tracker` row precedent) | Task 1 | Needs a decision. It keeps the reuse register complete, but it needs `pnpm bkit:graph:refresh` on staged files. |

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
  - Host CLIs for Task 5: claude 2.1.358, codex-cli 0.179.0, opencode v2.6.5, agy 1.6.4, and grok 2.0.25 as the Cursor CLI.
- [x] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [x] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`. Task 5 needs the owner on each host (Q2).
- [x] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read.
  - Decisions: `260-manage-runs-on-every-host`, `260-worker-line-file-is-the-report`, `260-host-failures-write-friction`, `1136-orchestrators-top-model-per-host`, `1153-managed-run-ask-point-authority`, `1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked`, `1234-cursor-keeps-managed-run-owner-answer-refusal`, `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run`, `1280-claude-desktop-managed-runs-use-bypass-permissions`, `1287-preserve-permissions-and-deny-replies` and `715-build-publish-setting`.
  - Knowledge: `catalog-contract-tests-share-immutable-render-matrix`, `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit`, `kn-33-installfile-based-agent-command-writes-are-not-recorded-in`, `rendered-mirror-diff-nonempty-by-construction-tracker-resolution` and `tracker-true-block-between-group-and-false-block-breaks-none-render`.
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Each source is recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** #1287 must land on `dev` first, because both change `.bkit/core/engine/render/hosts.ts`. The #1073 issue body has no machine-read `bkit:blocked-by` block naming #1287 yet. The plan orchestrator adds `###### bkit:blocked-by start` / `- #1287` / `###### bkit:blocked-by end` to the issue, because this plan makes no tracker writes. The build also starts from local `dev` at or after `abf000cb2` (first assumption).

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
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — a new workflow source and a render change | `docs/architecture.md` § File placement | covered | None. |
| technology | `docs/technology.md` | yes — five execution hosts | `docs/technology.md` § Execution Hosts, § Conventions | covered | None. |
| security | `docs/security.md` | yes — the new workflow header and the word ceiling | `docs/security.md` § Untrusted Content & Prompt Injection, § Word ceiling update | covered | None. |
| testing | `docs/testing.md` | yes — unit, integration and live tiers | `docs/testing.md` § Tiers this project has | partial | The doc marks @live (golden) not applicable and describes manual host checks. Task 5's owner-started host runs are those manual checks, so the matrix tags them `@live (golden)` because they reach a real external host. |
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
| areas | `docs/areas.md` | yes — the Core row lists the workflows | `docs/areas.md` Core row | covered | Task 3 adds the manager to the row. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

The feature reads and writes no database. The manager uses the existing file-based run state: the `active` marker under `<git-common>/bkit-outbox/manage/*/`, the ledgers and each run's `status.jsonl`, all through existing commands.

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
| Catalogue entries | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/providers.md` | Reads of § When to Run, § Per-Phase Workflows, § File Layout, § Orchestrators, § Command files and § Smooth managed runs on `dev` | All three already describe the manager as a pasted prompt | EXTEND | Name the installed `/bkit-manage` in place of the paste, and add the marker contract and per-host invocation. |
| Registration and text checks | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Read of `ALL`, `unknownCalls`, the header-ceiling test and the `Step 1` lookup test on `dev` | The `ALL`-driven tests already check CLI calls, the header ceiling and the binary lookup for six workflows | EXTEND | Add `manage` to `ALL`, and add the manager-specific cases. |
| Per-host copy checks | `.bkit/core/engine/render/hosts.test.ts` | Read of the per-workflow loops at lines 799 and 1038 | The existing host render tests cover six workflows | EXTEND | Add host-block cases, and raise the workflow count to seven. |
| Install and upgrade checks | `.bkit/core/engine/install/modules/index.integration.test.ts` | Read of its `describe` blocks; `dispatchModules` and `renderManagedOutputs` in `.bkit/core/engine/install/modules/index.ts` | Module-dispatch tests run real installs into temporary repos | EXTEND | Add one install-and-upgrade case for the manager on all five hosts. |
| Live-run status per host | `.bkit/core/.bkit/providers.md` | Read of § Smooth managed runs | It has a per-host `Status` column ("Live-verified", "Managed orchestration unverified") | EXTEND | Task 5 sets each host's status from its evidence. |

## Architecture & Component Changes

**Ledger rows:** `1073-host-blocks-select-per-host-at-render`, `1073-bkit-manage-non-step-workflow-on-existing-commands`, `1073-oos-manage-engine-hooks-guards`, `1073-oos-local-landing-build`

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
- Apply `selectHostBlocks(…, "codex")` to the tracker-substituted body before `applyCodexToolRewrites`. Keep the Antigravity redirect line.

#### Build output `dist/`

- Generated by `pnpm build` and added to the same commit with `git add dist/` (`.agents/rules.md` § Engine builds). This worktree has no `dist/` yet, so the build writes it.

### Workflow source

#### [NEW] `.bkit/core/workflows/bkit-manage.md`

- **Reuse Check:** `Reuse Inventory` row "Manager workflow", reason (b).
- Adapted from the five per-host #260 prompts of 24 December 2026 (comment 8025545253 and the per-host comments it lists). The shared text is written once.
- Host-only lines sit in host blocks: each host's `## Host tools` section, the settings line (Spare workers or Owner's grant), the Role sentence, Claude's "Owner-answer command text" workaround line, and the worker-brief `--by=owner` line. A multi-host list covers text that four hosts share.
- The header carries the standard clauses that `.bkit/instructions.md` assigns to all workflows, including **External input** and **External skills**.
  - Its **Rules file:** line points to `.agents/rules.md` § Manager Rules and `.bkit/workflows.md` § Managed-run ask-point authority, and restates neither.
  - The rendered header stays under 20,000 characters on every host and tracker.
- `## 🤖 Step 1 — Start Workflow` resolves `{BKIT}` once through `bkit repo info`, as every workflow in `ALL` does.
  - It stops and names `bkit upgrade` when `.agents/rules.md` has no `### Manager Rules`.
  - It reads the session settings (`Until`, `Publish`, `Parallel builds`, `Unsticks per issue`, `Weekly build cutoff`, and `Spare workers` or the owner's grant) and creates the `active` marker as the prompt does today.
- The later sections follow the prompt: Opening round, Decisions and worker pauses, Route and start workers, Quota, Watch and recover context, Findings convergence and unsticking, Proportionality and simplicity check, Review and land, Push, Recovery cases, Workarounds, and Reports and finish.
- Landing and push follow #260 rule 5, with Q1 A applied:
  - Work lands only through `/bkit-ship`.
  - The kickoff checks the Publish route, and on a local run it checks for local mode (Q4 A).
  - Every local worker brief carries `publish=false`.
  - The run keeps an unpushed list and checks it right before each batch push.
  - A failed push stops once.
  - A defect found by the push or by CI reopens only the affected issue.
  - There is no hand-run squash, and the run never falls back to remote.
- Workarounds stay unless their replacement is on `dev`. `bkit tips --workflow=manage` is not called (see the `bkit tips` assumption in `Open Questions & Assumptions`).
- The workflow takes no lock and writes no `status.jsonl` of its own, as `bkit-auto.md` does not. Decision `1073-bkit-manage-non-step-workflow-on-existing-commands`.

### Catalogues and docs

#### [MODIFY] `.bkit/core/.bkit/router.md`

- Add `manage` to "Commands:" and to the Step 3 list of valid commands.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- Add a `bkit-manage.md` line in § File Layout, a `/bkit-manage` row in § When to Run, and a `### `/bkit-manage` — manager for a parent and its children` section beside `/bkit-auto`.
- In § Recovery precedes failure routing, change "All six workflows" to seven.
- In the authoring notes for `.bkit/core/workflows/bkit-*.md`, add one line on host blocks that points to `.bkit/providers.md` § Command files.

#### [MODIFY] `.bkit/core/.bkit/prompts.md`

- In § Orchestrators, the Manager row and each host's session-setup Manager line name `/bkit-manage <issue>` as the entry, in place of the pasted prompt.

#### [MODIFY] `.bkit/core/.bkit/providers.md`

- In § Command files › Body, document the `bkit:host` marker contract: host names, the multi-host list, the error on a malformed block, and the run order after tracker substitution and before tool rewrites.
- Add the per-host invocation and recovery guidance for `/bkit-manage`: `/bkit-manage` on Claude, Cursor and OpenCode, `$bkit-manage` on Codex, and the skill on Antigravity.
- In § Smooth managed runs, set each host's `Status` from Task 5's evidence.

#### [MODIFY] `README.md`, `.bkit/core/.bkit/README.md`, `docs/areas.md`

- `README.md`: add a `/bkit-manage` row to the command table.
- `.bkit/core/.bkit/README.md`: in § Triggering workflows, add a `/bkit-manage` line for Claude and Cursor.
- `docs/areas.md`: in the Core row, name the manager next to "the five workflows and Auto routing".

#### [MODIFY] `.bkit/instructions.md`

- Add `bkit-manage.md` to the carriers of each clause it takes, or to the `except` list of a phase-run-only clause. This follows the report from `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync`.

### Tests

#### [MODIFY] `.bkit/core/engine/render/hosts.test.ts`

- Add the host-block cases (Task 1) and the manager's per-host copy case (Task 2). Change `expect(files).toHaveLength(6)` to 7. Keep the `bkit-auto` first-step exclusion at line 799, and add `bkit-manage` to it only where the asserted step is phase-only.

#### [MODIFY] `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

- Add `manage` to `ALL`, plus the manager cases. An `ALL` test whose assertion holds only for a run with a status file (for example gate logs) is narrowed by name to `["auto", ...PHASES]`. No assertion on the existing six workflows weakens.

#### [MODIFY] `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`

- Change `6 * 4 * 5` to `7 * 4 * 5` at the three sites.
- Keep `bkit-manage` out of `isPhase`, like `bkit-auto`, so the `workflows start` assertion applies to phase workflows only. Every reporting assertion still applies to `bkit-manage` when it posts tracker comments.

#### [MODIFY] `.bkit/core/engine/install/modules/index.integration.test.ts`

- Add `install and upgrade the manager once per host`.

### Generated mirrors

Written by `pnpm tsx .bkit/core/engine/cli.ts upgrade` from the NEW source, never by hand:

- `.claude/commands/bkit-manage.md`
- `.agents/skills/bkit-manage/SKILL.md`
- `.cursor/commands/bkit-manage.md`
- `.opencode/commands/bkit-manage.md`
- `.agents/plugins/bkit/skills/bkit-manage/SKILL.md`
- the re-rendered `.bkit/*.md` docs

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| The five per-host copy-and-paste manager prompts on #260 (comments 8025518744, 8025518251, 8025518927, 8025519608, 8025520503) | `.bkit/core/workflows/bkit-manage.md` and its five rendered copies | RETAIN-WITH-REASON | (b) staged rollout. The pasted prompts stay usable until Task 5 proves each host, then #260 gets a new comment that points to `/bkit-manage`. Kill date: when #1073 closes. Follow-up: the #260 `v7` row. Tracker comments are not repo files, so no `[DELETE]` task exists. |
| Text in `.bkit/core/.bkit/prompts.md` and `.bkit/core/.bkit/providers.md` that tells the owner to paste the manager prompt | The `/bkit-manage` entry text (Task 3) | DELETE | The installed command replaces the paste. Task 3 rewrites those lines in place. |

No test file becomes obsolete. The tests whose workflow counts or lists change are updated in place (Tasks 2 and 4).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | Any gotcha the build meets with host blocks or the mirror render, through `bkit ledgers append`. |
| `docs/decisions.jsonl` | Written by this plan: `1073-host-blocks-select-per-host-at-render` and `1073-bkit-manage-non-step-workflow-on-existing-commands`. |
| `docs/architecture.md` | None. § File placement already places workflow sources and render code. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None. |
| `docs/design.md` | None. |
| `docs/testing.md` | None. The new tests use existing tiers and patterns. |
| `docs/observability.md` | None. The error reuses the `[bkit-render]` prefix. |
| `docs/areas.md` | The Core row names the manager (Task 3). |
| `.bkit/core/.bkit/router.md` | `manage` command (Task 2). |
| `.bkit/core/.bkit/workflows.md` | File Layout, When to Run, the `/bkit-manage` section, the workflow count, and the host-block authoring note (Task 2). |
| `.bkit/core/.bkit/prompts.md` | § Orchestrators Manager entry (Task 3). |
| `.bkit/core/.bkit/providers.md` | The marker contract, per-host invocation and recovery (Task 3); § Smooth managed runs status (Task 5). |
| `.bkit/core/.bkit/README.md` | § Triggering workflows (Task 3). |
| `README.md` | Command table row (Task 3). |
| `.bkit/instructions.md` | Carrier lists for `bkit-manage.md` (Task 2). |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None. | No database. |
| **Code** | Revert the landing commit. | `git revert {COMMIT}`, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`, so the mirrors and `dist/` drop the manager. |
| **Risk window** | None. | No migration. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

The runbook is one group of five tasks, within the caps of 5 tasks and 25 tests per group. Task 5 pauses for the owner (Q2 A).

Integration shape (advice only): one PR for all five tasks is fine. If review is easier in parts, commit Task 1 on its own first, because it is the only engine change.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Host-only blocks and the installed manager workflow

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Render host-specific workflow instructions.
  - **READ:** `docs/architecture.md`: § File placement for render code.
  - **READ:** `docs/observability.md`: § Log Format, for the `[bkit-render]` prefix.
  - **READ:** `renderParts` in `.bkit/core/engine/render/parts.ts`: the render-error precedent.
  - **READ:** `substituteWorkflow` in `.bkit/core/engine/render/trackers.ts`: the block-matching precedent.
  - **UPDATE:** `trimKeptContent` in `.bkit/core/engine/render/trackers.ts`: exported, unchanged.
  - **UPDATE:** `attachPrefix` in `.bkit/core/engine/render/trackers.ts`: exported, unchanged.
  - **UPDATE:** `.bkit/core/engine/render/hosts.ts`: to select only the active host’s content from one source. Add `WorkflowHost`, `selectHostBlocks` and `applyClaudeCommand`, and call the selection first in `applyT2`, `applyOpencodeCommand` and `applyAntigravitySkill`.
  - **UPDATE:** `renderClaudeAgentsCommands` in `.bkit/core/engine/install/modules/claude.ts`: the `.claude/commands` body goes through `applyClaudeCommand`.
  - **UPDATE:** `applyCodexSkill` in `.bkit/core/engine/install/modules/codex.ts`: select `codex` blocks after tracker substitution.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: the host-block cases below.
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Command files › Body documents the `bkit:host` marker contract.
  - **DONE WHEN:** All five copies retain shared instructions and omit the other hosts’ tools. Checked by the six tests below passing against the Claude, Codex, Cursor, OpenCode and Antigravity render functions; every shipped workflow renders byte-identical on every host; and `pnpm build && git add dist/` has run, so the rebuilt `dist/` is in the same change (`.agents/rules.md` § Engine builds).
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `render only the current host’s instructions` fails on mixed or missing content: a host copy that keeps another host's line, or loses the shared line.
    - `.bkit/core/engine/render/hosts.test.ts` `a host block naming several hosts renders on each named host only` fails on a `codex,cursor,opencode,antigravity` block reaching the Claude copy, or missing from one named host.
    - `.bkit/core/engine/render/hosts.test.ts` `a malformed host block stops the render` fails on an unclosed block, an unknown host or a stray end marker rendering silently instead of throwing "[bkit-render] host block".
    - `.bkit/core/engine/render/hosts.test.ts` `a workflow with no host block renders unchanged on every host` fails on any shipped workflow's host copy changing when `selectHostBlocks` runs on a source with no host block.
    - `.bkit/core/engine/render/hosts.test.ts` `a host block inside a list item keeps the list layout` fails on a kept list item losing its prefix or indentation, or a dropped one leaving a blank line in the list.
    - `.bkit/core/engine/render/hosts.test.ts` `no rendered workflow copy keeps a host marker` fails on a `bkit:host` marker left in any host's rendered copy.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Adapt the settled manager prompt and register the workflow.
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (standing header contract) and § Word ceiling update.
  - **READ:** `docs/architecture.md`: § File placement for workflow sources.
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs.
  - **READ:** `.bkit/core/.agents/rules.md`: § Manager Rules on local `dev` (`abf000cb2`), as the pointer target and the source of the bullets the new test checks.
  - **READ:** `.bkit/core/workflows/bkit-auto.md`: the non-step workflow precedent (Step 1 lookup, no lock).
  - **CREATE:** `.bkit/core/workflows/bkit-manage.md`: with the opening round, worker handoffs, owner questions, review, landing through `/bkit-ship`, batch push, reporting and close using available tools. Take the landing and push behaviour from rule 5 in #260. Remove a workaround only when its replacement works. Host-only lines sit in `bkit:host` blocks. The **Rules file:** line points to § Manager Rules and § Managed-run ask-point authority, with no restated bullet. Q1 A and Q4 A apply.
  - **UPDATE:** `.bkit/core/.bkit/router.md`: `manage` in "Commands:" and in the Step 3 list.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § File Layout line, § When to Run row, a `### `/bkit-manage`` section, the workflow count in § Recovery precedes failure routing, and the host-block authoring note.
  - **UPDATE:** `.bkit/instructions.md`: carrier and `except` lists for `bkit-manage.md`, after the `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` report shows the expected change, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: `manage` in `ALL`, with phase-only `ALL` tests narrowed by name to `["auto", ...PHASES]`, plus the manager cases below.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: `toHaveLength(6)` to 7, plus the manager per-host case below.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: `6 * 4 * 5` to `7 * 4 * 5` at the three sites, with `bkit-manage` kept out of `isPhase`.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Routing and the registry agree, the header stays under 20,000 characters and the workflow never requires a proposed command.
    - The seven tests below pass.
    - `catalog-parity.test.ts`, `.bkit/core/engine/tools/instructions.test.ts` and every `ALL`-driven test in `workflow-shape.test.ts` pass with `manage` included.
    - `bkit-text-ceiling on the real repo` in `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes after the owner's ceiling raise (Q3).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `register the manager workflow and enforce its header limit` fails on missing registration or excess length: no `manage` in the router's command list or Step 3 message, no `### `/bkit-manage`` section or When to Run row, or a host and tracker header at or over 20,000 characters.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `manage calls only verbs and flags the CLI has` fails on the manager workflow being absent, or calling a verb or flag the `COMMANDS` registry lacks (for example `bkit manage state`).
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage restates no Manager Rules bullet` fails on a bullet label from `.agents/rules.md` § Manager Rules (for example "Owner-only questions") appearing in the workflow.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage points to the Manager Rules and the ask-point authority` fails on a **Rules file:** line that names neither § Manager Rules nor § Managed-run ask-point authority.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage lands only through bkit-ship and keeps a local run local` fails on a hand-run squash or merge command, no kickoff local-mode check, a local worker brief without `publish=false`, no batch push, or a fallback to remote landing.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-manage prep stops before build or push` fails on the prep path starting `/bkit-build` or pushing.
    - `.bkit/core/engine/render/hosts.test.ts` `every bkit-manage host copy keeps the shared text and omits other hosts’ tools` fails on a host copy that misses a shared section heading, or holds another host's `Host tools` lines.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Point the catalogues and operator docs at the installed manager.
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs.
  - **READ:** `docs/technology.md`: § Execution Hosts, for each host's invocation form.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: in § Orchestrators, the Manager row and each host's Manager session line name `/bkit-manage <issue>` (`$bkit-manage` on Codex) in place of the pasted prompt.
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: per-host invocation and recovery guidance for `/bkit-manage`. Paste-the-prompt text is removed (`Supersession Inventory`).
  - **UPDATE:** `README.md`: a `/bkit-manage` row in the command table.
  - **UPDATE:** `.bkit/core/.bkit/README.md`: a `/bkit-manage` line in § Triggering workflows.
  - **UPDATE:** `docs/areas.md`: the Core row names the manager.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `git grep -n 'bkit-manage'` hits each of the five files above. `git grep -n -i 'paste' -- .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md` shows no line telling the owner to paste the manager prompt. `pnpm format:check` and `pnpm bkit:lint:prose` pass.
  - **TEST FIRST:** n/a — docs only. The routing and registry agreement is tested in Task 2.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Verify installation and upgrade on all five hosts.
  - **READ:** `docs/testing.md`: § Tiers this project has (Integration).
  - **READ:** `dispatchModules` in `.bkit/core/engine/install/modules/index.ts`: the install path.
  - **READ:** `renderManagedOutputs` in `.bkit/core/engine/install/modules/index.ts`: the upgrade path.
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: to check the generated copies. Use the existing installer and regenerate the mirrors with `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - **DEPENDS ON:** 3
  - **DONE WHEN:**
    - The test below passes.
    - `pnpm tsx .bkit/core/engine/cli.ts upgrade` has written the five `bkit-manage` mirrors listed in `Architecture & Component Changes`, and `bkit check` reports no drift.
    - A dogfood run of the packed tarball (`pnpm build`, `pnpm pack`, then `bkit install` with all five host flags in a fresh scratch consumer, then `bkit upgrade`) leaves exactly one `bkit-manage` entry per host on disk, with no `bkit:host` marker in any copy.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install and upgrade the manager once per host` fails on missing or duplicate entries: a fresh five-host install or the following upgrade leaving any of the five manager paths missing, a second manager entry for one host, another host's `Host tools` lines in a copy, or a leftover `bkit:host` marker.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Run the installed manager live on each host and record the evidence.
  - **READ:** `docs/testing.md`: § Tiers this project has (manual host checks).
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in § Smooth managed runs, each host's `Status` cell states what its live run verified and each limit it showed.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** Evidence for each host records what ran, what landed and any limitations.
    - #1073 has one evidence comment per host (five in all). Each links the run and says what ran: prep, then a reviewed delivery on a real parent, covering a pause, independent work, resume, stop and close.
    - Each comment also says what landed, and lists every unsupported action and its next action.
    - The local-delivery case either ran, if #924 is on `dev`, or is recorded "untested — #924 not on `dev`" on #1073 and #1347.
    - `.bkit/core/.bkit/providers.md` § Smooth managed runs matches the comments, and a final `pnpm tsx .bkit/core/engine/cli.ts upgrade` leaves `bkit check` clean.
  - **TEST FIRST:** n/a — @live (golden) tier only. These are owner-started live host runs, with evidence on the issue.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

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
- [ ] **Test Synchronization:** the workflow counts in `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` and `.bkit/core/engine/render/hosts.test.ts`, and the `ALL` list in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, include `bkit-manage`. No E2E suite exists in this repo.
- [ ] **Build Configuration:** test files stay out of `dist/` through the existing build config, with no change.
- [ ] **Unit (`.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`):** the six host-block cases and the seven manager cases pass, and they need no fixtures outside the test files.
- [ ] **Integration (`.bkit/core/engine/install/modules/index.integration.test.ts`):** `install and upgrade the manager once per host` passes in a temporary repo that the test removes.
- [ ] **Apply local migrations:** not applicable, because there is no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a fresh scratch consumer, install the packed tarball with all five host flags. Open each host's `bkit-manage` copy and check that it names only that host's tools.
- [ ] **Step 2:** On each host, start `/bkit-manage #N until=prep` on a small real parent and check that it stops before any build or push.
- [ ] **Step 3:** On one host, run a reviewed delivery and type "stop" midway. Restart the run and check that no issue starts twice.
- [ ] **Step 4:** Start a local run (`Publish: false`) before #924 is on `dev`, and check that the kickoff says local mode is missing and does not switch to remote.
