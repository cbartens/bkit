# Design: Managed-Run Ask-Point Authority

## Related Issues

Tracker search for related issues was unavailable (`related-issues.md` reported `Search unavailable.`). Directly referenced issues from the design input (states not freshly queried):

- #260 — Feature: Coordinate milestone workstreams with `/bkit-manage` (referenced) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (referenced) — https://github.com/cbartens/bkit/issues/1073
- #1074 — Local landing and batch push for managed runs (referenced) — https://github.com/cbartens/bkit/issues/1074
- #1143 — Guard: refuse once instead of asking; manager reviews retries (referenced blocker) — https://github.com/cbartens/bkit/issues/1143
- #1151 — Rules: say what to do in a workflow when a rule asks a person (referenced blocker) — https://github.com/cbartens/bkit/issues/1151
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (downstream consumer of this table) — https://github.com/cbartens/bkit/issues/1164
- #1180 — Rules: one decision order for all agents, Project Goals break ties (referenced blocker) — https://github.com/cbartens/bkit/issues/1180
- #1193 — Status rows: one set of types for owner and manager directions (settled attribution schema) — https://github.com/cbartens/bkit/issues/1193

## Acceptance Scenario

> Initial draft built from the input's `Draft Acceptance Scenario`, refined with risk-premortem constraints (each refinement is recorded in `Decisions`). No Test Matrix; that is added later.

### Narrative

As the repository owner running `/bkit-manage` across multiple issues, I want every ask-the-human rule and pause across `.agents/rules.md`, the workflows, and the prompts to state clearly whether the manager may answer it (as its own assumption or under a run-start standing permission) or whether it always requires me. Workers and the manager can then keep multi-issue runs moving without contradicting the written rules or crossing owner-only boundaries, while ad hoc sessions and standalone `/bkit-*` runs keep their exact current behaviour.

### Success Criteria

- Every ask-the-human point across `.agents/rules.md` (including rules added by `#1143`, `#1151`, and `#1180`), `.bkit/core/workflows/*.md`, and `.bkit/core/prompts/*.md` is inventoried in one canonical table inside `.bkit/core/.bkit/workflows.md`, sorted into the four authority groups (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only), and signed off by the owner before any rule wording changes land.
- The canonical table uses stable row keys and consumer-clean prose so `#1164` can append its one-time-pass column directly to the same table without duplicating the inventory or leaking internal identifiers.
- Only Group 2 and Group 3 rules gain inline managed-run exception wording inside `.bkit/core/.agents/rules.md` (via `.bkit/instructions.md`), explicitly tied to an active managed run (`<git-common>/bkit-outbox/manage/*/active`), while Group 1 and Group 4 rules remain unweakened and standalone `/bkit-*` runs and ad hoc chats behave identically to today.
- The `#260` design document, `/bkit-manage` expectations, `#1193` directed status row shapes (`by: manager`, `via: manager`, `manage-permission`), and the rules name the exact same manager-answerable points and attribution rules with no contradiction on paper, backed by an automated parity check.
- A `docs/decisions.jsonl` row records the four groups, who answers in each, the active-run boundary, and the repo-only Group 4 classification of `bkit migrations`.

### Key Edge Cases

- **Two-stage owner sign-off gate:** The owner must sign off on the complete audited ask-point inventory table before any edits to `.bkit/core/.agents/rules.md` or `.bkit/instructions.md` are applied.
- **Rules already updated by `#1143`, `#1151`, and `#1180`:** `Pushes` asks only on `main` pushes (Group 4; workflow pushes are Group 1); `Fix code not gates` already names `a person or the manager` on per-file/per-rule opt-outs and must bind `the manager` to an active managed run without net word growth across its 6 carried prompts; `Decision order` step 1 (`Major changes`, `Scope discipline` / `Smallest change` cuts, and departures from `decided.by: owner`) remains strictly Group 4 even inside a managed run.
- **Managed-run vs standalone boundary and stale `active` markers:** Exception wording keys on an active managed run (`<git-common>/bkit-outbox/manage/*/active`) AND applies only to work bound to that run, so a standalone `/bkit-*` workflow, an unrelated ad hoc chat in the same checkout, or a leftover `active` marker from an abandoned run never activates Group 2 or Group 3 exceptions for unrelated work.
- **Non-`ASK_POINTS` workflow and prompt ask points:** The inventory and parity check cover not only the 8 `ASK_POINTS` entries in `settings.ts`, but also Ship's `Confirm Assumed Items` (`owner-pause` `reason=assumed`, Group 4), pre-status waits (`exit 3`, `exit 8`, `exit 9`, debug CI/branch selection), post-summary open-question passes in design and plan (which write `answered by owner:` into `docs/decisions.jsonl`, Group 4), build `UNPROVEN` / `CHANGED_TESTS` / `foreign-path` pauses, and prompt-level owner-only clauses (`TEST EXCEPTION`, human-confirmation checkboxes, and `decided.by: owner` immutability).
- **Shipped consumer cleanliness vs bkit-local `Project Rules`:** `.bkit/core/.bkit/workflows.md` ships to every consumer and must carry no internal `#NNNN` issue references, ledger keys, or bkit-repo-only rules (`shipped-docs-refs.test.ts`); consumer `Project Rules` below `<!-- bkit:end -->` fail closed to Group 4 via one generic shipped row (`rule:project-rules-confirm`), while bkit's own `bkit migrations` is recorded explicitly as Group 4 in `docs/decisions.jsonl`.
- **Word-neutral instruction budget (`1180-word-neutral-instruction-budget`):** `.bkit/core/prompts/` and `.bkit/core/workflows/` are guarded by `scripts/gate/bkit-text-ceiling.json`; edits stay word-neutral (`<= 0` net words) in touched passages with zero workflow file edits and no speculative ceiling raise.
- **Host parity without hook backstop (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`):** No base rule is shortened or weakened on the assumption that a host hook (`#1143` or WS-7) enforces it; all host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) are re-rendered via `bkit upgrade`.

### Process Sketch

- WHEN a managed run is active (`<git-common>/bkit-outbox/manage/*/active` present) and a bound worker hits a Group 1 (`Already covered`) rule → THEN the existing `/bkit-*` workflow exception applies with no new wording or permission.
- WHEN a managed run is active and a bound worker hits a Group 2 (`Manager may answer`) ask point → THEN the manager ranks options by `Decision order` and records its choice as its own assumption (`by: manager`, naming the deciding step and any deciding goal; `via: manager` when relaying the owner's words), never as the owner.
- WHEN a managed run is active and the manager hits a Group 3 (`Standing permission`) rule such as `Tracker issue creation` → THEN the manager checks the run-start `manage-permission` row holding the owner's own words and acts only within its recorded limits.
- WHEN a managed run is active and any agent hits a Group 4 (`Owner only, always`) rule or ask point (`CI edits`, `main` push/merge, `Tracker context cut`, `bkit migrations` / `Project Rules`, `Major changes`, scope cuts, Ship's `Confirm Assumed Items`, build `TEST EXCEPTION`, hard blockers, or departing from a `decided.by: owner` decision) → THEN the manager presents the decision and recommendation to the owner and waits; no manager answer or run-start grant can substitute.
- WHEN no managed run is active, or a session is an unrelated ad hoc chat or standalone `/bkit-*` run → THEN every Group 2 and Group 3 managed-run exception is inert and every base rule applies unchanged.
- WHEN a future change adds an ask point, workflow wait, or ask-bearing rule without classifying it in `.bkit/core/.bkit/workflows.md`, or adds manager-delegation wording to a Group 4 rule → THEN the Vitest parity audit fails CI until the table and rule text are aligned.

## Out of Scope

- **Building the manager's answer command (`#260` WS-5, `decisions apply --by=manager`):** This design decides who may answer each ask point and reconciles `#260`'s contract; WS-5 implements the runtime CLI verb and its refusal checks.
- **Building the managed-run guard tier (`#260` WS-7):** Hook-level runtime enforcement belongs to WS-7; per `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, rules remain the complete base layer across all five hosts regardless of hook coverage.
- **Wiring managed-run ask-point flows into phase workflows (`#260` WS-14 and `/bkit-manage` in `#1073`):** `.bkit/core/workflows/*.md` files are not edited here; workflows already read `.agents/rules.md` at run time (`.bkit/instructions.md:67`), and WS-14 owns workflow-step wiring once WS-5 and WS-9 commands exist (`Verify symbols first`).
- **One-time owner passes and their engine check (`#1164`):** `#1164` appends one `One-time pass` column (`pass | manual | hard-deny`) to this design's canonical table and builds the pass verification mechanism in its own cycle.
- **Runtime TypeScript ask-policy registry:** Creating an engine-compiled registry in `.bkit/core/engine/shared/` before WS-5, WS-7, or `#1164` has a production caller violates `489-no-code-without-a-production-caller` and `No speculative scope`.
- **In-flight sibling ask points (`#1155` configured protected files, `#1188` escalate cap):** Neither has landed in `.bkit/core/workflows/*.md` on this branch yet; this design notes their expected Group 4 classification and relies on the parity audit test to require their rows when those features land.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Canonical ask-point inventory table | `.bkit/core/.bkit/workflows.md` (`#### Ask points`, lines 1030–1067) | `EXTEND` | Grill Q3=C places the shared `#1153` + `#1164` inventory inside `.bkit/core/.bkit/workflows.md`, directly alongside the existing `ASK_POINTS` table and mirrored to `.bkit/workflows.md` via `bkit upgrade`. |
| Shared rule wording and sync across prompts | `.bkit/core/.agents/rules.md`, `.bkit/instructions.md` (`## Rules` + `retired`), `.bkit/core/engine/tools/instructions.ts` (`pnpm instructions:sync`) | `EXTEND` | Existing single source for rule bullets, retired-wording rewrites, `- carry:` prompt propagation, and `instructions-sources.test.ts` parity. |
| Active managed-run marker contract | `.bkit/core/hooks/guardrails-context.js` (`<git-common>/bkit-outbox/manage/*/active`, decision `1143-guard-context-from-workflow-lock-and-manage-marker`) | `EXTEND` | Reuses the exact on-disk marker already inspected by the guardrails hooks and `#260` D12/D26/D39 rather than inventing a second run-state signal. |
| Manager answer attribution schema | `.bkit/core/engine/ledgers/status.ts` and `.bkit/core/.bkit/jsonl.md` (decision `1193-directed-status-rows`) | `EXTEND` | Reuses the settled `owner-answer` (`by: owner\|manager`, `via: manager`) and `decision-answer` (`by: manager`, `step`, `goal`) vocabulary rather than `#260`'s superseded `manage-answer` prose. |
| Managed-run design contract | `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` (§ Ask points by workflow, D5, D23, D34, WS-14) | `EXTEND` | Reconciles the existing `#260` design in place so `#260`, `/bkit-manage`, `#1193`, and `.agents/rules.md` agree on the exact four groups and attribution shapes. |
| Four-group taxonomy ADR | `docs/decisions.jsonl` (`bkit ledgers append --ledger=decisions`) | `EXTEND` | Records the owner-approved four-group policy and repo-local `bkit migrations` Group 4 classification in the canonical decision ledger. |
| Markdown table parsing & ask-point constants in tests | `.bkit/core/engine/shared/text.ts` (`parseMarkdownTable`), `.bkit/core/engine/shared/settings.ts` (`ASK_POINTS`), `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | `EXTEND` | Reuses the existing table parser, `ASK_POINTS` list, and shipped-doc cleanliness checks; no new runtime library or parser is needed. |
| Automated ask-point authority parity audit | None — searched `.bkit/core/engine/audits/` (`owner-wait-rows.test.ts` checks `owner-pause`/`owner-answer` wiring and `ASK_POINTS` recording only; `compaction-parity.test.ts` checks host compaction table parity; `instructions.test.ts` checks rule-to-carrier sync only; `docs/capabilities.md` lists no authority-table owner) | `NEW` | Nothing today verifies that every `ASK_POINTS` entry, workflow wait, and ask-bearing rule has a classified row in `.bkit/core/.bkit/workflows.md`, or that Group 4 rules never gain manager-delegation wording. Adding one Vitest audit file prevents the `#1151` drift failure mode (`Checks over instructions`) with zero runtime `dist/` code. |

## Architecture

This design introduces **zero new runtime CLI code** (`dist/cli.js` stays unchanged) and keeps all policy authority in three synchronized, test-checked layers:

```mermaid
flowchart LR
    TABLE["Canonical Inventory Table<br/>.bkit/core/.bkit/workflows.md"]
    RULES["Universal & Orchestrator Rules<br/>.bkit/core/.agents/rules.md"]
    INST["Shared Instruction Store<br/>.bkit/instructions.md"]
    MIRRORS["Rendered Mirrors (bkit upgrade)<br/>.bkit/workflows.md, .agents/rules.md,<br/>.claude/, .cursor/, .codex/, .opencode/"]
    D260["#260 Design Doc<br/>docs/plans/202611/260-*.md"]
    ADR["Owner Decision Record<br/>docs/decisions.jsonl"]
    AUDIT["Parity Audit Test (NEW)<br/>.bkit/core/engine/audits/workflows/<br/>ask-point-authority.test.ts"]

    RULES -->|"pnpm instructions:sync"| INST
    INST -->|"6 carried prompts<br/>(fix-code-not-gates only)"| MIRRORS
    TABLE -->|"bkit upgrade"| MIRRORS
    RULES -->|"bkit upgrade"| MIRRORS
    AUDIT -->|"verifies core + mirror parity,<br/>ASK_POINTS, waits, rules, Group 4 guard"| TABLE
    AUDIT -->|"verifies Group 2/3 marker<br/>& Group 4 negative guard"| RULES
    AUDIT -->|"verifies rule IDs & carriers"| INST
    D260 -.->|"aligned vocabulary (#1193 / #1180)"| TABLE
    ADR -.->|"owner policy + bkit migrations"| TABLE
```

### Component Boundaries & File Placement

Per `docs/architecture.md` § File placement:

1. **Canonical Policy Table (`.bkit/core/.bkit/workflows.md`, mirrored to `.bkit/workflows.md`):**
   - Ships to every consumer repo. Must contain zero internal issue IDs (`#NNNN`), ledger keys, or bkit-repo-only rules (verified by `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`).
   - Placed directly alongside `#### Ask points` as a sibling section (`#### Managed-run ask-point authority`) so any agent or downstream feature (`#1164`, `#1073`, WS-5, WS-7) finds the settings and the authority classification in one lookup (`One home per fact`).
   - Represents consumer `Project Rules` below `<!-- bkit:end -->` with one generic fail-closed Group 4 row (`rule:project-rules-confirm`).
2. **Base Rules & Shared Instruction Sync (`.bkit/core/.agents/rules.md` + `.bkit/instructions.md`):**
   - `.bkit/core/.agents/rules.md` holds the base safety rules for all five hosts (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`).
   - Only Group 2 and Group 3 rules gain inline managed-run exceptions tied to `<git-common>/bkit-outbox/manage/*/active` and bound run work. Group 1 and Group 4 rules remain untouched.
   - `.bkit/instructions.md` archives previous rule wording in `retired` blocks and `pnpm instructions:sync` propagates `fix-code-not-gates` (word-neutrally) to its 6 carried prompts.
   - `.bkit/core/workflows/*.md` files are **not modified** in `#1153` because workflows load `.agents/rules.md` at run time (`.bkit/instructions.md:67`), keeping `workflows/` word delta at 0 (`scripts/gate/bkit-text-ceiling.json`) and avoiding premature references to unbuilt WS-5/WS-14 commands (`Verify symbols first`).
3. **Automated Parity Audit (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` — traced to `NEW` in `Reuse & Prior Art`):**
   - Test-only Vitest audit sitting beside `owner-wait-rows.test.ts` (zero production runtime callers needed; respects `489-no-code-without-a-production-caller`).
   - Enforces bi-directional parity between `.bkit/core/.bkit/workflows.md`, its installed mirror `.bkit/workflows.md`, `.bkit/core/engine/shared/settings.ts` (`ASK_POINTS`), `.bkit/core/workflows/*.md` (all `owner-pause` reasons and pre-status / post-summary / special waits), `.bkit/core/.agents/rules.md`, and `.bkit/instructions.md`.
4. **Repo-Only Design Reconciliation & ADR (`docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` + `docs/decisions.jsonl`):**
   - Updates `#260` § Ask points by workflow, D5, D23, D34, and WS-14 to match the four groups, Q1/Q2 Group 4 exclusions, `#1180` (`Decision order` step + deciding goal), and `#1193` attribution (`decision-answer` / `owner-answer` with `by: manager` / `via: manager`, `manage-permission`).
   - Records the owner-confirmed four-group taxonomy and bkit's own repo-local `bkit migrations` Group 4 classification in `docs/decisions.jsonl`.

### Security & Trust Boundaries

- **Base safety is host-independent:** Per `docs/security.md` and `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, hooks fail open on parse errors and vary across hosts (for example, untrusted Codex `.codex/` layers run no hooks). No Group 4 rule may be shortened or deferred to WS-7 hooks.
- **Strict active-run scoping:** Because `guardManaged()` (`1143-guard-context-from-workflow-lock-and-manage-marker`) detects `<git-common>/bkit-outbox/manage/*/active` clone-wide, rule exceptions require BOTH that the `active` marker exists AND that the agent is working inside a run bound to that managed run. An unrelated ad hoc chat or standalone `/bkit-*` session in the same clone never treats Group 2/3 exceptions as active.
- **No owner spoofing:** Manager answers are always recorded with `by: manager` (never `by: owner`) and as assumed until the owner confirms them; relaying the owner's actual words uses `by: owner` with `via: manager` (`1193-directed-status-rows`). While `active` exists, `bkit decisions apply --by=owner` stays hard-denied in agent sessions (`1143-decisions-apply-by-owner-hard-deny-only-in-managed-run`).

## Data Model

### 1. Canonical Inventory Table Schema (`.bkit/core/.bkit/workflows.md`)

One Markdown table (marked `<!-- prettier-ignore -->`, parsed by `parseMarkdownTable` in `.bkit/core/engine/shared/text.ts`) with seven stable columns — structured so `#1164` appends a single rightmost column (`One-time pass`: `pass | manual | hard-deny`) with zero rekeying:

<!-- prettier-ignore -->
| Column | Format / Allowed Values | Purpose |
| --- | --- | --- |
| `Point` | Namespaced kebab/dot ID: `rule:<instructions-rule-id>`, `ask:<ASK_POINTS-key>`, `workflow:<workflow>.<stop>`, `prompt:<constraint>` | Stable primary key shared by the parity audit test, `#1164`, WS-5, WS-7, and WS-14. Unique across the table. |
| `Location` | Shipped repo-relative path and rule/step heading (no line numbers, so routine edits do not churn the table) | Where the ask point lives (`.agents/rules.md § ...`, `.bkit/core/workflows/bkit-*.md § ...`, or prompt rule). |
| `Trigger / Base Rule` | Concise plain-English summary of what asks the human outside a managed run | Ground truth for standalone `/bkit-*` and ad hoc behaviour. |
| `Group` | `1` \| `2` \| `3` \| `4` | Authority group in an active managed run: `1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only, always. |
| `Managed-Run Attribution` | `—` (Group 1) \| `decision-answer` / `owner-answer` (`by: manager`, `step`, `goal?`; `via: manager` when relaying owner) \| `manage-permission` (Group 3) \| `owner` (Group 4) | Aligns with `#1193` (`1193-directed-status-rows`) and `#1180` (`Decision order` step + deciding goal). |
| `Why` | One-line rationale free of internal `#NNNN` issue refs or ledger keys | Explains why the point sits in its group for consumers and future maintainers. |

### 2. Four-Group Authority Classification (Audited Baseline for Owner Sign-Off)

The complete inventory audited against current `dev` (post-`#1143`, `#1151`, `#1180`, and `#1193`) sorts every ask-bearing rule, workflow pause, and prompt guard as follows. During Stage 1 of implementation, every row is rendered into `.bkit/core/.bkit/workflows.md` and signed off by the owner before any rule text changes:

#### Group 1 — Already Covered (No Rule Wording Change)

<!-- prettier-ignore -->
| Point | Location | Why Group 1 |
| --- | --- | --- |
| `rule:recommend-do-not-decide` | `.agents/rules.md § Basic Principles` | Already delegates settlement to orchestrators under `Decide or ask`. |
| `rule:check-gates-first` | `.agents/rules.md § Workflows & Process` | Mechanical checklist gate; raises no owner question of its own. |
| `rule:commits` | `.agents/rules.md § Git, CI & Merges` | Already states commits run without asking for confirmation. |
| `rule:pre-push` | `.agents/rules.md § Git, CI & Merges` | Mechanical hook/gate stop; routes through workflow Failure Path / Decision Pause. |
| `rule:no-downgrades` | `.agents/rules.md § Testing & Debugging` | Technical stop rule; routes through workflow Failure Path / Decision Pause (`Auto-apply`). |
| `rule:clis-over-dashboards` | `.agents/rules.md § Testing & Debugging` | Prohibits asking the user when a local CLI provides the answer. |
| `rule:workflow-pushes` | `.agents/rules.md § Git, CI & Merges` | Covers pushes mandated by a `/bkit-*` workflow, including `/bkit-manage` batch pushes (`#1074` D10). |
| `rule:integration-merge` | `.agents/rules.md § Git, CI & Merges` | Already pre-approved inside `/bkit-*` workflows for PR squash-merges into `dev`. |

#### Group 2 — Manager May Answer as Assumed (`by: manager`, `Decision order` Step + Goal)

<!-- prettier-ignore -->
| Point | Location | Attribution & Guardrails |
| --- | --- | --- |
| `rule:decide-or-ask` | `.agents/rules.md § Orchestrator Rules` | Orchestrator decision-point rule; gains active managed-run exception for Group 2 points (`by: manager`, never as owner) while preserving Group 4 owner reservations. |
| `rule:auto-apply` | `.agents/rules.md § Orchestrator Rules` | Between-step stop routing; gains active managed-run exception routing Group 2 stops to the manager while escalating Group 4 stops to the owner. |
| `rule:fix-code-not-gates` | `.agents/rules.md § Testing & Debugging` (6 carried prompts) | Per-file / per-rule gate opt-out at a decision pause; tightens existing `by a person or the manager` to bind `the manager` strictly to an active managed run (word-neutral). |
| `rule:commit-only-your-files` *(Open Q1)* | `.agents/rules.md § Git, CI & Merges` | Parallel-agent edit overlap (`STOP and ask`); recommended Group 2 so the manager triages parallel-worker collisions while escalating genuine foreign owner edits. |
| `ask:design.grill` | `bkit-design.md § Step 3 — Grill` (`owner-pause` `reason=grill`, `draft`) | Manager answers interview and draft-acceptance turns as assumed (`by: manager`), naming deciding step and goal; major/scope choices still escalate under Group 4. |
| `ask:build.verify` | `bkit-build.md § Decision Pause` (`owner-pause` `reason=decision`) | Manager may answer loop/routing and `Fix now` as `by: manager`; `Accept` on verify gaps and hard blockers remains refused (`#260` D5). |
| `ask:build.holistic` | `bkit-build.md § Decision Pause` (`owner-pause` `reason=decision`) | Same as `build.verify`: `Fix now` / loop routing allowed `by: manager`; `Accept` on holistic gaps / hard blockers refused. |
| `ask:build.challenge` | `bkit-build.md § Decision Pause` (`owner-pause` `reason=decision`) | Manager may answer `Fix now` and `Accept` on `MEDIUM`/`LOW` fixable findings as assumed (`by: manager`); `Accept` on `HIGH`/`CRITICAL`/`Fixable: false` remains refused (`#260` D5). |
| `ask:build.tests` | `bkit-build.md § Decision Pause` (`owner-pause` `reason=decision`) | Loop question (`Try again` / `Stop`) answered by manager as `by: manager`. |
| `ask:debug.fix` | `bkit-debug.md § Loop Question` (`owner-pause` `reason=loop`) | Loop question answered by manager as `by: manager`. |
| `ask:debug.soak` | `bkit-debug.md § Loop Question` (`owner-pause` `reason=loop`) | Soak loop question answered by manager as `by: manager`. |
| `ask:ship.merge` | `bkit-ship.md § Merge Gate` (`owner-pause` `reason=merge`) | Merge-retry allowance question answered by manager as `by: manager` (for integration branch `dev` only; `main` stays Group 4). |
| `workflow:debug.foreign-path` *(Open Q1)* | `bkit-debug.md § Foreign path` (`owner-pause` `reason=foreign-path`) | Recommended Group 2: manager triages unexpected dirty path in managed run, escalating foreign owner edits. |
| `workflow:debug.decision` | `bkit-debug.md § Decision stop` (`owner-pause` `reason=decision`) | Non-Group-4 debug routing stop answered by manager as `by: manager`. |
| `workflow:startup.pre-status` *(Open Q2)* | `bkit-{design,plan,build,debug,ship}.md § Step 1` (`exit 3`, `exit 8`, `exit 9`, debug CI/branch selection) | Recommended Group 2: manager supplies intended issue, branch, or failed CI run reference for a worker it launched; recorded with `by: manager` once the status log starts. |

#### Group 3 — Standing Permission (`manage-permission`, Owner's Own Words at Run Start)

<!-- prettier-ignore -->
| Point | Location | Grant Contract |
| --- | --- | --- |
| `rule:tracker-issue-creation` | `.agents/rules.md § Workflows & Process` | Manager may file sub-issues in an active managed run only within the owner's run-start `manage-permission` grant (`#260` D23), never adding `bkit:auto` unless explicitly granted. |

#### Group 4 — Owner Only, Always (No Rule Weakening, No Manager Delegation, No Standing Grant)

<!-- prettier-ignore -->
| Point | Location | Why Group 4 |
| --- | --- | --- |
| `rule:decision-order` (step 1) | `.agents/rules.md § Basic Principles` | Reserves major changes, scope changes, and departures from `decided.by: owner` rows to the owner (Grill Q1, Q2). |
| `rule:smallest-change` | `.agents/rules.md § Basic Principles` | What a smallest-change cut leaves out goes to the owner (Grill Q2). |
| `rule:scope-discipline` | `.agents/rules.md § Basic Principles` | Scope expansions or cuts belong to the owner (Grill Q2). |
| `rule:major-changes` | `.agents/rules.md § Basic Principles` | Architecture, technology choice, process, UI/UX, and repo-wide changes always need owner confirmation (Grill Q2). |
| `rule:ci-edits` | `.agents/rules.md § Code Changes` | Edits to `.github/workflows/*` require specific owner approval for the concrete change; standing grants cannot delegate (Owner 9 Dec 2026, Grill Q1). |
| `rule:plan-revisions` | `.agents/rules.md § Workflows & Process` | Human-directed changes to tasks, approach, success criteria, test matrix, or scope require the owner to review the revision (Grill Q2). |
| `rule:tracker-context-cut` | `.agents/rules.md § Workflows & Process` | Adding `###### bkit:ignore-earlier` drops earlier issue history and always requires owner confirmation (Grill Q1). |
| `rule:pushes` (`main`) | `.agents/rules.md § Git, CI & Merges` | Pushing to `main` (production default branch) always asks the owner (Grill Q1). |
| `rule:production-merge` | `.agents/rules.md § Git, CI & Merges` | Merging into `main` always requires a PR and explicit owner confirmation (Grill Q1). |
| `rule:check-secrets-first` | `.agents/rules.md § Testing & Debugging` | Supplying an absent secret, token, or env var requires the owner; no agent can invent or authorize credentials. |
| `rule:project-rules-confirm` | `.agents/rules.md § Project Rules` (below `<!-- bkit:end -->`) | Generic shipped fail-closed row: any consumer project rule requiring owner/human confirmation defaults to Group 4 (covers bkit's own `bkit migrations` in this repo; Grill Q1). |
| `workflow:ship.confirm-assumed` | `bkit-ship.md § Confirm Assumed Items` (`owner-pause` `reason=assumed`) | Confirming an assumed accept always belongs to the owner; in a managed run ship defers items to the owner's confirm list (Grill Q1, `#260` D34). |
| `workflow:build.test-exception` | `bkit-build.md § Decision Pause` (`UNPROVEN` / `exception-refused`) & prompt `TEST EXCEPTION` clauses | Writing a `**TEST EXCEPTION:**` field always requires explicit owner approval (Grill Q1). Note: `Accept (assumed)` at `UNPROVEN` writes no `TEST EXCEPTION` and defers confirmation to Ship. |
| `workflow:build.hard-blocker-accept` | `bkit-build.md § Decision Pause` (`Recommended: none`, `HIGH`/`CRITICAL`/`Fixable: false`, verify gaps) | Manager cannot `Accept` hard blockers, verify gaps, or high/critical findings (`#260` D5); only `Fix now` is allowed as Group 2. |
| `workflow:post-summary.open-questions` | `bkit-design.md § Step 12.7–8`, `bkit-plan.md § Step 8.7–8` | Post-summary answers write `docs/decisions.jsonl` with `answered by owner:` (`decided.by: owner`); only the owner may supply owner-attributed answers. |
| `prompt:plan-confirmation-boxes` | `bkit-plan-generate.md`, `bkit-plan-update.md` | Human-confirmation checkboxes on plans may only be ticked by the owner. |
| `prompt:owner-decision-immutability` | `bkit-utility-update-decisions.md` | Departing from or rewriting a `docs/decisions.jsonl` row marked `decided.by: owner` (or legacy accepted-by-owner) always requires the owner (Grill Q1). |
| `workflow:text-ceiling-raise` | `scripts/gate/bkit-text-ceiling.json` (`docs/security.md § Word ceiling update`) | `pnpm bkit:text:ceiling update` / `raise` is owner-only (`#260` D12). |

### 3. Ledger & Status Row Shapes (Referenced, Not Altered)

- **`docs/decisions.jsonl` (new ADR row):** Appended via `bkit ledgers append --ledger=decisions` (`schema: 3`, `decided.by: owner` once confirmed) with key `1153-managed-run-ask-point-authority`, recording the four groups, who answers in each, the active-run marker boundary (`<git-common>/bkit-outbox/manage/*/active`), and bkit's repo-local `bkit migrations` Group 4 classification.
- **`status.jsonl` rows (`#1193` contract, unchanged here):**
  - `decision-answer`: `by` (`owner | manager | headless | rerun`), `via` (`direct | manager` when `by: owner`), `step` (`1..6`), `goal?`, `assumed`, `words` / `reason`.
  - `owner-answer`: `by?` (`owner | manager`, default `owner`), `via?` (`manager` when relaying owner's words), `words`.
  - `manage-permission`: run-start standing grant storing the owner's exact words and limits for Group 3 actions (`#260` D23).

## Components / Flows

### 1. Canonical Inventory Section (`.bkit/core/.bkit/workflows.md`)

- Add `#### Managed-run ask-point authority` directly after `#### Ask points` in `.bkit/core/.bkit/workflows.md`.
- Open with a concise schema header defining the four groups (`1` Already covered, `2` Manager may answer, `3` Standing permission, `4` Owner only), the active-run boundary (`<git-common>/bkit-outbox/manage/*/active` AND work bound to that run), and a note that downstream pass-policy extensions append a column keyed by `Point`.
- Render the full audited table (`<!-- prettier-ignore -->`) covering all rules, `ASK_POINTS`, workflow stops, and prompt guards with consumer-clean prose (zero `#NNNN` issue IDs, zero ledger keys, zero bkit-repo-only rules).

### 2. Targeted Group 2 & Group 3 Rule Wording Edits (`.bkit/core/.agents/rules.md` + `.bkit/instructions.md`)

Only Group 2 and Group 3 rules change. Every prior wording moves into the rule's `retired` block in `.bkit/instructions.md`, followed by dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm instructions:sync`:

- **`Tracker issue creation` (Group 3, 0 carried prompts):**
  - Base rule kept intact; add managed-run clause: in an active managed run (`<git-common>/bkit-outbox/manage/*/active`), the manager may create sub-issues within the recorded limits of a run-start `manage-permission` grant holding the owner's own words.
- **`Decide or ask` (Group 2, 0 carried prompts):**
  - Keep base rule and owner reservations intact; add managed-run clause: in an active managed run (`<git-common>/bkit-outbox/manage/*/active`) for work bound to that run, the manager answers Group 2 points by `Decision order`, recording `by: manager` (naming the deciding step and any deciding goal) as an assumption — never as the owner — and `via: manager` when relaying the owner's words; Group 4 rules and owner-reserved choices stay owner-only.
- **`Auto-apply` (Group 2, 0 carried prompts):**
  - Keep base rule intact; add managed-run clause: in an active managed run (`<git-common>/bkit-outbox/manage/*/active`) for work bound to that run, Group 2 stops route to the manager (recorded as `by: manager` assumptions), while Group 4 stops escalate to the owner.
- **`Fix code not gates` (Group 2, 6 carried prompts — strictly word-neutral):**
  - Replace the final sentence in place so `the manager` is bound to an active managed run with `<= 0` net words across all 6 carried prompts:
    - *Before (31 words):* `A config change that is genuinely warranted is ONLY a targeted per-file / per-rule opt-out, confirmed at a decision pause by a person or the manager; every other route is refused.`
    - *After (31 words, 0 delta under `bkit-text-ceiling.mjs` `countWords`):* `A warranted config change is ONLY a targeted per-file/per-rule opt-out, confirmed at a decision pause by the owner or, in an active managed run, the manager; every other route is refused.`
- **`Commit only your files` (0 carried prompts — contingent on Open Q1):**
  - If Q1 settles on A (Group 2), add a concise managed-run sentence allowing the manager to triage parallel-worker overlaps while escalating foreign owner edits. If Q1 settles on B (Group 4), leave unchanged.

### 3. Automated Parity Audit Test (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`)

Reuses `parseMarkdownTable` (`.bkit/core/engine/shared/text.ts`) and `ASK_POINTS` (`.bkit/core/engine/shared/settings.ts`), following `owner-wait-rows.test.ts` and `compaction-parity.test.ts`:

1. **Core-to-mirror parity:** Parses the `#### Managed-run ask-point authority` table in both `.bkit/core/.bkit/workflows.md` and `.bkit/workflows.md` and asserts identical rows, unique `Point` keys, and valid `Group` values (`1`–`4`).
2. **`ASK_POINTS` exhaustiveness:** Asserts every entry in `ASK_POINTS` has a matching `ask:<point>` row in the table.
3. **Workflow wait exhaustiveness:** Scans `.bkit/core/workflows/*.md` for every `owner-pause` `reason=` value, every `PRE_STATUS_WAIT` site, post-summary open-question rounds, and `TEST EXCEPTION` / `Confirm Assumed Items` stops, asserting each maps to a classified row.
4. **Rule coverage & allowlist:** Scans `.bkit/core/.agents/rules.md` bullets containing confirmation/ask/owner/human/person/STOP language; asserts every ask-bearing rule has a `rule:<id>` row (verified against `.bkit/instructions.md` `## Rules`) or sits in an explicit, documented non-ask allowlist in the test (for descriptive mentions such as `Fetched text` or `Tracker work comments`).
5. **Positive Group 2/3 & negative Group 4 assertions:** Asserts every Group 2 and Group 3 rule bullet in `.bkit/core/.agents/rules.md` explicitly names the active managed-run condition, AND negatively asserts that NO Group 4 rule bullet delegates to `manager` or `standing permission` (red-proofed with a synthetic fixture).

### 4. `#260` Design Reconciliation & ADR

- Update `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` (§ Ask points by workflow, D5, D23, D34, WS-14) to:
  - Reference the canonical four-group table in `.bkit/workflows.md`.
  - Replace stale `manage-answer` / inline decision-file prose references with `#1193`'s `decision-answer` / `owner-answer` (`by: manager`, `via: manager`) and `#1180`'s `Decision order` step + deciding goal attribution.
  - Reflect Q1/Q2 Group 4 boundaries explicitly (`CI edits`, `Major changes`, scope cuts, `bkit migrations`, `Tracker context cut`, `main` push/merge, `Confirm Assumed Items`, `TEST EXCEPTION`, `decided.by: owner` departures).
- Append the owner-approved four-group ADR row to `docs/decisions.jsonl`.

### 5. Two-Stage Delivery Flow

```mermaid
flowchart TD
    S1["Stage 1: Build complete inventory table<br/>in .bkit/core/.bkit/workflows.md"]
    G1{"Owner signs off on<br/>inventory table & Open Q1–Q2"}
    S2["Stage 2: Edit Group 2/3 rules in<br/>.bkit/core/.agents/rules.md + .bkit/instructions.md"]
    SYNC["Dry-run instructions.ts → pnpm instructions:sync<br/>+ verify bkit:text:ceiling (0 growth)"]
    RECON["Reconcile #260 design + append docs/decisions.jsonl ADR<br/>+ add ask-point-authority.test.ts"]
    UPG["Run bkit upgrade (re-render all 5 host mirrors)<br/>+ verify audit, rules-sync, shipped-docs-refs & ceiling gates"]

    S1 --> G1
    G1 -->|"Approved"| S2
    S2 --> SYNC --> RECON --> UPG
```

### 6. Runtime Authority Resolution Flow

1. Agent hits an ask point or rule requiring confirmation.
2. Check managed-run context: is `<git-common>/bkit-outbox/manage/*/active` present **and** is this agent executing work bound to that active managed run?
   - **No (standalone `/bkit-*` or ad hoc chat):** All Group 2 and Group 3 exceptions are inert; apply the base rule unchanged.
   - **Yes (bound managed run):** Look up the point's group:
     - **Group 1:** Existing `/bkit-*` workflow exception applies.
     - **Group 2:** Manager ranks options by `Decision order` and records its answer as `by: manager` (`decision-answer` or `owner-answer`, naming `step` and any `goal`), never as `owner`.
     - **Group 3:** Manager verifies the run-start `manage-permission` row (owner's own words) and acts only within its recorded bounds.
     - **Group 4:** Manager presents the diff/proposal, reason, and recommendation to the owner and waits; when relaying the owner's reply, records `by: owner` with `via: manager`.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Keep the canonical ask-point inventory as a stably keyed Markdown table inside `.bkit/core/.bkit/workflows.md`, verified by a new Vitest parity audit test (`ask-point-authority.test.ts`). | Typed TypeScript policy registry generating the Markdown table (Approach B); hand-maintained prose table with no audit test (Approach C). | **Decision order Step 1, Step 2 (`489-no-code-without-a-production-caller`), Step 5, and Step 6 (`Checks over instructions`, `One home per fact`, `Fewer tokens`).** Honours settled Grill Q3=C. Approach B introduces dead runtime production code before WS-5, WS-7, or `#1164` exist (and `.bkit/core/hooks/*.js` cannot import TS modules). Approach C allows silent drift like the `#1151` slip. |
| Put managed-run exception wording inline ONLY on Group 2 and Group 3 rules in `.bkit/core/.agents/rules.md` (via `.bkit/instructions.md`), leaving `.bkit/core/workflows/*.md`, Group 1 rules, and Group 4 rules untouched. | Restate managed-run exceptions inline across all 6 workflow files and shared clauses (Approach C); centralize exceptions in one Orchestrator Rule with pointers; reword Group 1/4 rules for symmetry. | **Decision order Step 2 (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, `1180-word-neutral-instruction-budget`), Step 3 (`.bkit/instructions.md:67`), Step 5, and Step 6 (`Fewer tokens`).** Workflows already read `.agents/rules.md` at run time; leaving workflows untouched avoids 0+ word growth in `workflows/`, avoids citing unbuilt WS-5/WS-14 commands (`Verify symbols first`), avoids merge conflicts with WS-14, and keeps carried subagent rules self-contained. |
| Tighten `Fix code not gates` (6 carried prompts) strictly word-neutrally (`0` net word delta) to bind `the manager` to an active managed run, and keep Group 2/3 additions off high-fan-out carried rules (`decision-order`, `recommend-do-not-decide`, `scope-discipline`, `major-changes`). | Raise `scripts/gate/bkit-text-ceiling.json` for `prompts/`; leave `or the manager` untied to an active managed run. | **Decision order Step 2 (`1180-word-neutral-instruction-budget`) and Step 6 (`Fewer tokens`).** Leaving `or the manager` untied violates the standalone-boundary criterion; tightening 31 words → 31 words in place binds it cleanly with zero prompt-ceiling impact and no owner-only ceiling raise. |
| Keep `.bkit/core/.bkit/workflows.md` consumer-clean (no `#NNNN` issue refs, ledger keys, or bkit-repo-only rules) using one generic Group 4 default row (`rule:project-rules-confirm`) for consumer `Project Rules`, while classifying bkit's own `bkit migrations` explicitly as Group 4 in `docs/decisions.jsonl`. | List `bkit migrations` or `#1153`/`#1164`/`#260` directly inside shipped `.bkit/core/.bkit/workflows.md`; omit `Project Rules` from the table. | **Decision order Step 1 & Step 3 (`shipped-docs-refs.test.ts`, `.bkit/core/.bkit/workflows.md` Rules header).** Fails closed on every consumer's own `Project Rules` while keeping shipped consumer docs clean and explicitly classifying `bkit migrations` for bkit's repo. |
| Reconcile `#260` design doc (§ Ask points by workflow, D5, D23, D34, WS-14) to `#1193` attribution (`decision-answer` / `owner-answer` with `by: manager` / `via: manager`, `manage-permission`) and `#1180` (`Decision order` step + deciding goal) in the same change. | Leave `#260` with its older `manage-answer` and inline decision-file prose; copy `#260`'s older vocabulary into rules. | **Decision order Step 2 (`1193-directed-status-rows`, settled 2026-12-08) & Step 3 (`#1153` Success Criterion 4).** `#1193` supersedes `#260`'s earlier row naming; reconciling `#260` eliminates contradiction between the design, rules, and future `/bkit-manage` build. |
| Require both `<git-common>/bkit-outbox/manage/*/active` AND work bound to that active managed run in Group 2/3 exception wording. | Key exceptions solely on the presence of any `active` file in the clone. | **Decision order Step 1 & Step 2 (`1143-guard-context-from-workflow-lock-and-manage-marker`).** `guardManaged()` checks `active` clone-wide, so binding the rule exception to work in that managed run prevents an abandoned `active` file or concurrent ad hoc chat in the same checkout from activating managed-run exceptions. |
| Leave `Pushes` unchanged (Group 4 for `main` push; Group 1 for workflow-mandated pushes via `Workflow pushes`). | Name the manager explicitly inside the `Pushes` rule. | **Decision order Step 1 (Grill Q1) & Step 3 (`#1143` already narrowed `Pushes` to `main` pushes only).** `#1074` D10's batch push to `dev` is a `/bkit-manage` workflow step already covered by `Workflow pushes`, while `main` push remains strictly Group 4. |
| Refined `Draft Acceptance Scenario`: added explicit two-stage owner sign-off gate to Success Criterion 1, added non-`ASK_POINTS` hidden ask points, clone-wide `active` marker scoping, and consumer `Project Rules` fail-closed handling to `Key Edge Cases`, and added the parity-audit CI failure line to `Process Sketch`. | Keep the `Draft Acceptance Scenario` verbatim without risk-premortem refinements. | **Decision order Step 3 (`#1153` issue criterion 1 requires owner sign-off before wording edits) & Step 6 (`Checks over instructions`).** Closes gaps surfaced by the risk premortem (`ideate-3`) and codebase audit (`bkit-design.md`/`bkit-plan.md` post-summary open questions, `shipped-docs-refs.test.ts`). |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| **Approach A — Contract-Tested Canonical Markdown Inventory + Rule-Only Managed-Run Exceptions** (with risk-premortem mitigations: consumer-clean `rule:project-rules-confirm` fail-closed row, negative Group 4 parity assertion, non-`ASK_POINTS` wait scan, clone-wide `active` scoping, and two-stage owner sign-off gate) | `KEPT` (`MERGED` risk mitigations) | Best end-state balance (`Decision order` Step 5 & Step 6: `Checks over instructions`, `One home per fact`, `Fewer tokens`). Zero dead runtime code (`489-no-code-without-a-production-caller`), zero `workflows/` word growth, word-neutral `prompts/` edit, stable row keys ready for `#1164`, and CI-enforced drift prevention. |
| **Approach B — Typed Engine Policy Registry Generating the Canonical Markdown Table** (`.bkit/core/engine/shared/ask-policy.ts` + table generator in `instructions.ts`) | `REJECTED` | Violates `489-no-code-without-a-production-caller` and `No speculative scope` because WS-5, WS-7, `#1073`, and `#1164` are out of scope and provide zero production callers today. Risks locking in the wrong schema before `#1164` and WS-5 settle runtime shapes, cannot be imported by plain spliced JS hooks (`.bkit/core/hooks/*.js`), and adds a TS compile + `dist/` rebuild cycle to every doc/rule tweak. |
| **Approach C — Pure-Prose Inventory / Inline Per-Surface Workflow & Prompt Rewrites (No Parity Test)** | `REJECTED` | Inline rewrites across 6 workflows and carried prompts blow past `scripts/gate/bkit-text-ceiling.json` (`1180-word-neutral-instruction-budget`, `Fewer tokens`), cite unbuilt WS-5/WS-14 commands (`Verify symbols first`), and collide with `#260` WS-14. Omitting an automated parity test invites the exact silent drift already seen in `#1151` (`Checks over instructions`). |

## Trade-offs Accepted

- **What we gain (Approach A vs B and C):**
  - **Zero dead runtime footprint:** No speculative TypeScript registry or `dist/cli.js` churn before WS-5, WS-7, and `#1164` exist; once real runtime callers land, the stable `Point` keys graduate cleanly into runtime checks with zero renaming.
  - **Strict token & ceiling discipline:** `0` net word growth in `.bkit/core/workflows/` and `<= 0` net word growth in `.bkit/core/prompts/` (`Fix code not gates` tightened in place), avoiding permanent per-run token inflation across all five hosts.
  - **Machine-checked drift prevention:** CI fails immediately if a future PR adds an `ASK_POINTS` key, workflow wait, or ask-bearing rule without classifying it, or accidentally delegates a Group 4 rule to the manager.
  - **Clean consumer package:** Shipped `.bkit/core/.bkit/workflows.md` stays free of internal `#NNNN` references and bkit-repo-only rules while still failing closed on every consumer's own `Project Rules`.
- **What we sacrifice:**
  - **No runtime enforcement yet inside `#1153`:** The canonical table is enforced by CI parity tests and agent rules, not yet by live CLI/hook code; runtime enforcement stays with WS-5, WS-7, and `#1164` (intentional per `#1153`'s explicit non-goals).
  - **Markdown table parsing & non-ask allowlist upkeep in tests:** `ask-point-authority.test.ts` parses Markdown via `parseMarkdownTable` and maintains a small explicit allowlist of non-ask rule bullets that mention words like `human` or `ask` descriptively (such as `Fetched text`).
  - **Delayed workflow-step managed-run prose:** Individual workflow steps do not yet narrate managed-run `manage say` / `by: manager` instructions inline until `#260` WS-14 wires them against real `bkit manage` commands.

## Risks & Open Questions

### Risks, Dependencies & Assumptions

- **Pre-manage transition window:** Until `#1073` (`/bkit-manage`) lands, no command creates `<git-common>/bkit-outbox/manage/*/active` or `manage-permission` rows (though `guardrails-context.js` already reads `active`). Group 2/3 rule wording must name the exact `active` marker path and explicitly exclude standalone `/bkit-*` runs and ad hoc chats so no agent misreads "active" as any running workflow.
- **Clone-wide `active` marker blast radius:** Because `guardManaged()` (`1143-guard-context-from-workflow-lock-and-manage-marker`) treats any `active` file under `<git-common>/bkit-outbox/manage/*/` as clone-wide, a stale `active` marker left by a crashed managed run could linger during an unrelated chat until `bkit manage end` removes it. Binding the rule wording to work inside that managed run mitigates accidental use in unrelated chats, while `#260` D26/D39 owns marker cleanup.
- **In-flight sibling features (`#1155` protected-diff approval, `#1188` escalate cap):** Decisions `1155-approve-planned-ci-change-up-front` and `1188-owner-confirmed-escalate-shape-defaults-budget` add ask points (up-front owner approval for configured protected files, and owner-only `<workflow>.escalate` cap grants) not yet on `dev`. Both are expected Group 4 (Owner only) points; when they merge, `ask-point-authority.test.ts` will flag them until their rows are added to `.bkit/core/.bkit/workflows.md`.
- **Ordering dependency with `#1073` and `#1164`:** Per the v6.4 scheduling decision in the issue, `#1153` lands first so `#1164` appends its `One-time pass` column directly to the reviewed table and `#1073` / WS-5 / WS-14 build on settled Group 1–4 boundaries instead of guessing.
- **Two-stage sign-off enforcement in downstream planning/build:** The plan for `#1153` must enforce the owner's explicit sign-off on the complete audited inventory table before applying any edits to `.bkit/core/.agents/rules.md` or `.bkit/instructions.md`.
- **Host parity verification:** After `bkit upgrade` re-renders `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, and `.agents/`, all five host mirrors and `bkit:text:ceiling check` must pass before completion.

### Open Questions

- **Q1 — Unexpected or overlapping file edits during a managed run:** When a worker stops because a file it touched already carries another edit or an unexpected dirty file sits in the checkout, may the manager resolve it in a managed run, or must the owner always step in? (Covers `Commit only your files` in `.agents/rules.md` and `foreign-path` stops in `.bkit/core/workflows/bkit-debug.md`.)
  - A) Manager may triage (Group 2) — lets the manager coordinate parallel-worker overlaps without waking the owner, while still escalating to the owner whenever the unexpected edit belongs to a human session outside the managed run; requires adding a short managed-run clause to `Commit only your files`.
  - B) Owner only, always (Group 4) — guarantees no automated session decides around unexpected files, at the cost of pausing a multi-issue run whenever a dirty-file check triggers.
  - **Recommended:** `A` — `Decision order` step 6 (`Runs finish unattended`): the manager owns parallel-worker coordination inside the run and can distinguish its own workers' edits from foreign human work.
  - **Default if unanswered:** `A`.

- **Q2 — Startup questions before a run log exists:** When a worker hits a startup ambiguity before its run log is created — such as picking which issue, branch, or failed CI run to work on — may the manager answer it in a managed run, or must the owner answer it? (Covers `PRE_STATUS_WAIT` stops — `exit 3`, `exit 8`, `exit 9`, and debug CI/branch selection writing `{SESSION_DIR}/owner-answer.md` — in `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`.)
  - A) Manager may answer (Group 2), recording its choice once the run log starts — lets the manager resolve startup ambiguities for workers it launched without waking the owner; requires `#260` WS-14 to record `by: manager` attribution after startup so `{SESSION_DIR}/owner-answer.md` is never mistaken for an owner reply.
  - B) Owner only, always (Group 4) — avoids any pre-status attribution gap altogether, at the cost of waking the owner for routine startup ambiguities the manager already knows how to answer.
  - **Recommended:** `A` — `Decision order` step 6 (`Runs finish unattended`): the manager dispatched the worker and already holds the intended issue and branch context.
  - **Default if unanswered:** `A`.
