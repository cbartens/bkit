Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 8 deferral(s) from this run remain open

## Decisions Taken Without You

- plan.questions Q1 — How a local run lands work before #924 exists: settled as A) Land only through `/bkit-ship`; a local run with no #924 local mode reports the gap at kickoff and does not land locally. — The newer issue text says work lands through review and /bkit-ship and the manager adds no landing routine of its own, which supersedes the older #260 hand-run squash workaround.; evidence docs/plans/202612/logs/1073-prepare-install-across/plan-input-1.md:31 (settled, LOCAL). Decided by step 3. Answer after close to override. (`docs/plans/202612/logs/1073-prepare-install-across/plan-settled-1.md`)
- plan.questions Q4 — How a local run checks for #924's local mode with no new command: settled as A) The manager reads the installed .bkit/workflows.md § /bkit-ship and treats local mode as available only when that section describes landing on local dev without a push. — It asks the owner nothing and adds no new part, beating B on usability and C on speed, and #924 rewrites the section A reads when it lands.; evidence .bkit/core/.bkit/workflows.md:1195 (settled, LOCAL). Decided by step 5. Answer after close to override. (`docs/plans/202612/logs/1073-prepare-install-across/plan-settled-1.md`)
- `1073-host-blocks-select-per-host-at-render`. Decided by step 2.
- `1073-bkit-manage-non-step-workflow-on-existing-commands`. Decided by step 3.
- `1073-bkit-manage-reports-through-tracker-mcp`. Decided by step 3.
- `1073-host-limits-in-run-report-no-agent-friction-rows`. Decided by step 2.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1073-prepare-install-across/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1073-prepare-install-across/related-deferrals.md`, `docs/plans/202612/logs/1073-prepare-install-across/related-failures.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-related-issues.md` |
| plan-review | CONCERNS | 15 | 1 | `docs/plans/202612/logs/1073-prepare-install-across/plan-review-1.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-review-2.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1073-prepare-install-across/plan-v2-reviewed.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1073-prepare-install-across/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1073-prepare-install-across/related-deferrals.md`, `docs/plans/202612/logs/1073-prepare-install-across/related-failures.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1073-prepare-install-across/plan-review-1.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-review-2.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1073-prepare-install-across/plan-v2-reviewed.md`, `docs/plans/202612/logs/1073-prepare-install-across/plan-update-check.md` |

## Acceptance Scenario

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

## Open Questions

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

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1073
```

Or, to address the reasons first: `/bkit-plan #1073`
