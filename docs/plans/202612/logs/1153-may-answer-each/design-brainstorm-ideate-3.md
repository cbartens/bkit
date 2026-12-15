# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

## Approach A — Contract-Tested Canonical Table with Carry-Bounded Rule Clauses ⭐ Recommended

One machine-checked ask-point authority table in `.bkit/core/.bkit/workflows.md` (with stable row IDs ready for `#1164`'s pass-policy column) paired with minimal inline managed-run exceptions ONLY on Group 2 and Group 3 rules in `.bkit/core/.agents/rules.md` (avoiding high-fan-out `- carry:` prompt cascades) and a Vitest parity audit that prevents future rules, workflows, or hooks from drifting out of sync.

**Decision order:** Decided at **step 5** (dominates on maintainability and running cost/tokens without weakening safety or breaking `489-no-code-without-a-production-caller`) and reinforced by **step 6** (`Project Goals`: **Checks over instructions**, **One home per fact**, and **Fewer tokens**). Honors step 1 (all Group 4 owner-only boundaries preserved verbatim; consumer `Project Rules` fail closed to Group 4), step 2 (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, `1180-word-neutral-instruction-budget`, `1193-directed-status-rows`, `489-no-code-without-a-production-caller`, and `#260` D5/D23/D34), and step 3 (`.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` and `instructions-sources.test.ts` conventions).

### Premortems

- **10x scale:**
  - *What breaks:* As bkit adds more workflows (`/bkit-manage`, new audits), more ask points (`#1155` protected-diff approval, `#1188` escalate cap, `#1164` one-time passes), and more `- carry:` prompt rules, editing any heavily carried rule in `.bkit/core/.agents/rules.md` (`decision-order`: 20 prompts, `recommend-do-not-decide`: 11 prompts, `fix-code-not-gates`: 6 prompts) fans out through `pnpm instructions:sync` into `.bkit/core/prompts/*.md` and blows past the strict `bkit:text:ceiling` (`prompts: 84005`, `workflows: 56158`). Meanwhile, an ever-growing table in `.bkit/core/.bkit/workflows.md` swells context whenever an agent reads that doc.
  - *Observability:* `pnpm bkit:text:ceiling check` fails immediately on exact word deltas and names the 5 largest grown files; `instructions-sources.test.ts` flags any mismatch between `.bkit/core/.agents/rules.md` and `.bkit/instructions.md`.
  - *Recovery:* Keep Group 2/3 managed-run clauses concentrated on zero-carry orchestrator/rule entries (`decide-or-ask`, `tracker-issue-creation`, `plan-revisions`, `auto-apply`), keep `fix-code-not-gates` word-neutral across its 6 carried prompts (tightening `by a person or the manager` in place to bind it to an active managed run without adding net words), and keep the canonical table in `.bkit/core/.bkit/workflows.md` (outside `bkit:text:ceiling` folders) with concise one-line rationales so reading it stays cheap.

- **6 months later:**
  - *What breaks:* A contributor adds a new workflow pause (like `#1188` escalate or `#1155` protected-diff), adds a new `ASK_POINTS` key in `settings.ts`, or tweaks a rule in `.bkit/core/.agents/rules.md` without adding or reclassifying its row in `.bkit/core/.bkit/workflows.md` — repeating the exact `#1151` slip where one doc said owner-only while another allowed the manager. Separately, `.bkit/core/.bkit/workflows.md` ships to consumers, so an unguarded edit can leak internal `#NNNN` issue references or repo-only `Project Rules` (like `bkit migrations`) into consumer installs.
  - *Observability:* The new Vitest audit (`ask-point-authority.test.ts`) fails in CI and pre-push whenever `ASK_POINTS`, `owner-pause` reasons (`REASONS` in `owner-wait-rows.test.ts`), pre-status waits (`PRE_STATUS_WAIT`), or ask-bearing rules in `.bkit/core/.agents/rules.md` lack a matching table row, or whenever a Group 4 rule gains manager-exception wording. `shipped-docs-refs.test.ts` and `rules-sync.test.ts` catch leaked `#NNNN` IDs or repo-only rules in shipped templates.
  - *Recovery:* Update the canonical table row in `.bkit/core/.bkit/workflows.md`, align the rule text in `.bkit/core/.agents/rules.md` and `.bkit/instructions.md`, run `pnpm instructions:sync`, and re-run `ask-point-authority.test.ts` plus `shipped-docs-refs.test.ts`.

- **On-call at 3am:**
  - *What breaks:* During a live multi-issue `/bkit-manage` run, a worker either stops unexpectedly on a Group 2 point (claiming a rule forbids the manager from answering) or a manager attempts to answer a Group 4 point (such as a `Major changes` scope cut or Ship's Confirm Assumed Items) because the worker read a carried prompt rule without seeing `.bkit/workflows.md`, or because a stale `<git-common>/bkit-outbox/manage/*/active` marker from a crashed run left managed-run exceptions appearing active during an ad hoc session.
  - *Observability:* Every table row carries a stable ID (`rule:*`, `wf:*`, `prompt:*`), and every Group 2/3 rule names the `active` marker condition plus `#1193` attribution (`by: manager`, `Decision order` step/goal, or `manage-permission` row). Operators inspect `status.jsonl` (`decision-answer` / `owner-answer` `by` and `via` fields), `ls <git-common>/bkit-outbox/manage/*/active`, and the single table in `.bkit/workflows.md` to trace authority in one lookup.
  - *Recovery:* For a stale `active` marker, run `bkit manage end` (or remove the abandoned run's marker per `#260` D26/D39) to restore standalone behavior immediately. For a misclassified or ambiguous rule, check the row's ID in `.bkit/workflows.md` and patch the rule + table in lockstep under the parity test.

- **Author leaves:**
  - *What breaks:* A new maintainer cannot tell why some rules live in `.bkit/core/.agents/rules.md`, why `bkit migrations` sits below `<!-- bkit:end -->` in `.agents/rules.md`, why `#1164` expects a specific table layout, or why `#260`'s older `manage-answer` prose differs from `#1193`'s `owner-answer` / `decision-answer` rows.
  - *Observability:* Missing provenance surfaces as review confusion or duplicated ask-point tables in future PRs (e.g., `#1164` building a second inventory).
  - *Recovery:* Record the four-group taxonomy, Group 4 list, and repo-only rule handling in `docs/decisions.jsonl` (with `decided.by: owner`), put a concise column-schema rule in `.bkit/core/.bkit/workflows.md`'s section header (naming the stable `ID` key that downstream pass-policy columns extend), and update `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` § Ask points by workflow in the same change so no stale vocabulary remains.

### Risk-Mitigation Guidance

- **Split shipped vs repo-only `Project Rules` cleanly:** Add one shipped default row in `.bkit/core/.bkit/workflows.md` (`rule:project-rules-confirm` → Group 4: any project-owned rule below `bkit:end` requiring owner confirmation defaults to Group 4 unless explicitly classified), and classify bkit's own `bkit migrations` in `.agents/rules.md` `Project Rules` + the `#1153` `docs/decisions.jsonl` row so consumer installs stay free of bkit-internal rules while failing closed on every consumer's own `Project Rules`.
- **Add a negative assertion in the parity test:** Assert not only that every Group 2/3 rule mentions the managed-run condition, but also that NO Group 4 rule text contains `manager` or `standing permission` (red-proofed with a synthetic fixture, matching `owner-wait-rows.test.ts` style).
- **Explicitly audit non-`ASK_POINTS` workflow waits:** Include `bkit-plan.md` Step 8 post-summary open questions (`answered by owner:`), `bkit-ship.md` `Confirm Assumed Items`, `bkit-build.md` `foreign-path` and `UNPROVEN`/`CHANGED_TESTS` pauses, and pre-status waits (`PRE_STATUS_WAIT` in `bkit-debug.md` / `bkit-ship.md`) in the parity test's scan list so hidden ask points cannot slip through.
- **Tie managed-run wording to `#1193` canonical attribution:** State `by: manager` (`decision-answer` or `owner-answer`, never as owner) and `via: manager` (when relaying owner's words) consistently across the rules, `.bkit/core/.bkit/workflows.md`, and the updated `#260` § Ask points by workflow section.

---

## Approach B — Pure-Prose Inventory with Per-Site Inline Workflow/Prompt Rewrites (No Audit Gate)

Add a human-readable inventory table to `.bkit/core/.bkit/workflows.md` without stable IDs or a Vitest parity check, and restate the managed-run exception inline at every rule, workflow ask step, and carried prompt so each file is self-contained without cross-referencing `.bkit/workflows.md`.

### Premortems

- **10x scale:**
  - *What breaks:* Restating managed-run exceptions across all 6 workflow files and across carried prompts (20 prompts for `decision-order`, 11 for `recommend-do-not-decide`, 6 for `fix-code-not-gates`) immediately breaches `bkit:text:ceiling` (`workflows: 56158`, `prompts: 84005`), violates `1180-word-neutral-instruction-budget` and `Fewer tokens`, and inflates every workflow and subagent invocation's token footprint across all five hosts. It also collides directly with `#260` WS-14 (which owns workflow-step wiring for managed-run ask points once WS-5/WS-9 exist), creating large merge conflicts when `#1073` lands.
  - *Observability:* `pnpm bkit:text:ceiling check` fails with large positive deltas in both `workflows` and `prompts`; `.bkit/instructions.md` near-copy checks fail whenever per-site phrasing varies slightly across files.
  - *Recovery:* Either request an owner-only `bkit:text:ceiling update` (paying permanent per-run token cost on every standalone run) or collapse the inline copies back into `.bkit/instructions.md` shared clauses — effectively retreating to Approach A after rework.

- **6 months later:**
  - *What breaks:* With no parity audit test, the table in `.bkit/core/.bkit/workflows.md` silently drifts from `.agents/rules.md`, `settings.ts` `ASK_POINTS`, and newly added pauses (`#1155`, `#1188`). Because wording is duplicated across 6 workflows and dozens of prompts, a reclassification (moving one ask point from Group 2 to Group 4) gets applied to `rules.md` and the table while leaving stale exception prose in one workflow or prompt. `#1164` cannot reliably key its pass-policy column off prose descriptions.
  - *Observability:* Zero automated signal. Drift is discovered only when a live run violates an owner boundary or during a manual human audit.
  - *Recovery:* Run a manual repo-wide grep for `human|owner|manager|confirm|ask` across all rules, workflows, and prompts, reconcile every contradiction by hand, and introduce the missing parity test after the incident.

- **On-call at 3am:**
  - *What breaks:* When a worker and the manager disagree mid-run on whether the manager may answer a pause, the operator faces conflicting prose across `.agents/rules.md`, a workflow step, a carried prompt, and `.bkit/workflows.md`, with no stable ask-point ID linking the rule to the `status.jsonl` `point` field.
  - *Observability:* Poor — requires grepping ~40 markdown files and diffing subtle wording differences across host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`).
  - *Recovery:* Manually pause the managed run, answer as owner to unblock the worker, and audit all host mirrors via `bkit upgrade` after patching the conflicting prose.

- **Author leaves:**
  - *What breaks:* Without a schema or test tying the prose table to the rules and workflows, a successor cannot tell whether `.bkit/workflows.md` is authoritative or illustrative, which prose sentences are load-bearing exceptions vs background commentary, or why certain rules were omitted from workflow rewrites.
  - *Observability:* Surfacing only during PR reviews when a contributor proposes a parallel table for `#1164` or deletes "redundant" prose to stay under `bkit:text:ceiling`.
  - *Recovery:* Reconstruct intent from `docs/decisions.jsonl` and git history, then backfill schema rules and parity tests.

### Risk-Mitigation Guidance

- If Approach B were chosen, layer on a strict `.bkit/instructions.md` shared clause for any repeated workflow sentence (preventing per-file wording drift), explicitly defer workflow-step prose rewrites to `#260` WS-14 (keeping `#1153` scoped to `.agents/rules.md` + table), and add a minimal `ID` column to the table so `#1164` still has a join key.

---

## Approach C — Engine-Compiled Ask-Point Registry (`shared/ask-points.ts`) Synced to Docs

Create a typed TypeScript registry in `.bkit/core/engine/shared/ask-points.ts` enumerating every rule, workflow, and prompt ask point with its group (`1`–`4`), marker condition, and attribution metadata, and generate or assert-sync the `.bkit/core/.bkit/workflows.md` table directly from that TypeScript module (mirroring `instructions-sources.ts`), preparing typed imports for future WS-5, WS-7, and `#1164` runtime checks.

### Premortems

- **10x scale:**
  - *What breaks:* Adding a runtime TypeScript catalog into `.bkit/core/engine/shared/` before WS-5 (`decisions apply --by=manager`), WS-7 (managed-run guard tier), or `#1164` (one-time pass check) exists leaves the module with **zero production runtime callers** — directly violating decision `489-no-code-without-a-production-caller` and `No speculative scope` (YAGNI). It also bundles unused metadata into `dist/cli.js` and adds a multi-step build/sync chain (`edit TS → pnpm build → sync table → pnpm instructions:sync → bkit upgrade`) to every future doc/rule tweak.
  - *Observability:* Dead-code and unused-export audits (and build review challengers enforcing `489-no-code-without-a-production-caller`) flag `ask-points.ts` as having no production caller outside tests; `check-dist.integration.test.ts` fails whenever a contributor edits the table or TS file without rebuilding `dist/`.
  - *Recovery:* Strip the unused runtime registry out of `.bkit/core/engine/shared/` and move its validation logic into a test-only audit under `.bkit/core/engine/audits/` (converging back onto Approach A).

- **6 months later:**
  - *What breaks:* When WS-5, WS-7, and `#1164` actually land, their runtime requirements diverge from the speculative schema invented in `#1153`: WS-7's guardrails hooks live in plain spliced JS (`.bkit/core/hooks/*.js`), which cannot import compiled TypeScript modules from `.bkit/core/engine/shared/`; `#1164` needs pass-scope, TTL, and exact target-binding fields; WS-5 needs `decisions apply` item-level refusal rules (verify gap vs `HIGH`/`CRITICAL` challenge vs hard blocker). The premature TS registry either forces awkward adapters or gets bypassed by hooks and commands, creating two sources of truth.
  - *Observability:* Hook parity tests (`guardrails-parity.integration.test.ts`) and `instructions-sources.test.ts` pass while the TS registry and `.bkit/core/hooks/*.js` silently diverge in what they treat as Group 4.
  - *Recovery:* Refactor `shared/ask-points.ts` alongside WS-5 / `#1164` once real runtime consumers exist, or retire the TS master back to the markdown table + audit test.

- **On-call at 3am:**
  - *What breaks:* An urgent rule wording fix or ask-point reclassification breaks CI because the developer edited `.bkit/core/.bkit/workflows.md` or `.bkit/core/.agents/rules.md` directly without updating the TS source and regenerating `dist/` + the markdown table.
  - *Observability:* `check-dist.integration.test.ts` and the table-sync test fail loudly with a diff showing generated vs on-disk mismatch.
  - *Recovery:* Edit the TS registry, run `pnpm build`, re-run the table sync and `bkit upgrade`, and commit `dist/` alongside the docs.

- **Author leaves:**
  - *What breaks:* A new contributor sees `shared/ask-points.ts` alongside `shared/settings.ts` (`ASK_POINTS`) and assumes the CLI enforces all 4 groups at runtime already — leading them to weaken a rule's prose under the false belief that the engine blocks Group 4 actions (violating `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`).
  - *Observability:* No mechanical check catches a contributor misreading a doc-generator TS file as a runtime enforcement boundary until a code review or live violation occurs.
  - *Recovery:* Document clearly in `docs/architecture.md` and file headers that enforcement belongs to WS-5 / WS-7 / `#1164`, or avoid shipping an uncalled runtime TS file until a production caller exists.

### Risk-Mitigation Guidance

- If Approach C were chosen, place the registry strictly under `.bkit/core/engine/tools/` (authoring tooling, excluded from runtime CLI commands and `dist/cli.js` behavior, matching `tools/instructions-sources.ts`) rather than `shared/`, and document explicitly that hooks (`.bkit/core/hooks/*.js`) do not import it so nobody mistakes it for runtime enforcement.

---

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Use Approach A: one contract-tested canonical table in `.bkit/core/.bkit/workflows.md` with stable row IDs + Vitest parity audit (`ask-point-authority.test.ts`), and inline managed-run clauses ONLY on Group 2/3 rules in `.bkit/core/.agents/rules.md` (synced via `.bkit/instructions.md`). | Approach B (pure-prose table + per-site workflow/prompt rewrites, no audit gate); Approach C (engine-compiled `shared/ask-points.ts` runtime registry). | **Step 5 & Step 6 (`Checks over instructions`, `One home per fact`, `Fewer tokens`).** Approach B breaks `1180-word-neutral-instruction-budget`, collides with `#260` WS-14, and drifts silently. Approach C violates `489-no-code-without-a-production-caller` and `No speculative scope` because WS-5, WS-7, and `#1164` are out of scope and `.bkit/core/hooks/*.js` cannot import TS modules anyway. |
| Keep shipped `.bkit/core/.bkit/workflows.md` consumer-clean by adding a generic `rule:project-rules-confirm` (Group 4 default) row for consumer `Project Rules`, while classifying bkit's repo-only `bkit migrations` in `.agents/rules.md` `Project Rules` and the `#1153` `docs/decisions.jsonl` row. | Put `bkit migrations` directly inside shipped `.bkit/core/.bkit/workflows.md`; omit `bkit migrations` from enforcement. | **Step 1 & Step 3 (`rules-sync.test.ts`, `shipped-docs-refs.test.ts`).** `.bkit/core/.bkit/workflows.md` ships to every consumer, none of whom have bkit's repo-only `Project Rules`. A Group 4 default row covers every consumer's own `Project Rules` fail-closed while keeping bkit's own `bkit migrations` explicitly classified and verified. |
| Keep managed-run exception clauses off high-fan-out carried rules (`decision-order`: 20 prompts, `recommend-do-not-decide`: 11 prompts) and keep `fix-code-not-gates` (6 prompts) word-neutral by tightening its existing `by a person or the manager` phrase in place. | Add managed-run boilerplate to every carried rule in `.bkit/core/.agents/rules.md` or raise `bkit:text:ceiling`. | **Step 2 (`1180-word-neutral-instruction-budget`) & Step 6 (`Fewer tokens`).** `decision-order` and `recommend-do-not-decide` are Group 4 / Group 1 anyway; keeping Group 2/3 additions on 0-carry rules (`tracker-issue-creation`, `decide-or-ask`, `plan-revisions`, `auto-apply`) avoids a 6×–20× prompt-ceiling blast radius. |
| Align managed-run attribution wording in `#1153` and update `#260` § Ask points by workflow to `#1193`'s settled status-row vocabulary (`decision-answer` / `owner-answer` with `by: manager`, `via: manager`, and `manage-permission`), replacing `#260`'s stale `manage-answer` / decision-file prose references. | Copy `#260`'s older `manage-answer` / `Accept (assumed) — by the manager:` decision-file wording verbatim; leave `#260` untouched. | **Step 2 (`1193-directed-status-rows`, settled 2026-12-08) & `#1153` success criterion 4.** `#1193` is newer than `#260` and `#1180` moved answers out of decision-file prose into `status.jsonl`; leaving `#260` unaligned breaks the parity criterion between `#260`, `/bkit-manage`, and the rules. |

## Cross-Approach Risks

- **Pre-manage transition window (`active` marker and `manage-permission` not yet emitted by `#1073`):** Until `#1073` (`/bkit-manage`) lands, no live command creates `<git-common>/bkit-outbox/manage/*/active` or `manage-permission` rows (though `guardrails-context.js` already inspects `active` from `#1143`). Risk: agents reading the new Group 2/3 rule wording in standalone sessions might misread `active` as "currently running a workflow" unless the wording explicitly names the managed-run `active` marker path and states that standalone `/bkit-*` runs and ad hoc chats NEVER qualify.
- **Hidden ask points outside `settings.ts` `ASK_POINTS` and `owner-wait-rows.test.ts`:** Current audits track only the 8 `ASK_POINTS` entries and `owner-pause` waits in 4 workflows (`bkit-build`, `bkit-debug`, `bkit-design`, `bkit-ship`). They miss `bkit-plan.md` Step 8 post-summary open questions (which hardcodes `answered by owner:` in `docs/decisions.jsonl`), pre-status waits (`PRE_STATUS_WAIT` before `status.jsonl` exists, where `{SESSION_DIR}/owner-answer.md` carries no `by:` attribution), `bkit-build.md` `foreign-path` and `UNPROVEN`/`CHANGED_TESTS` pauses, and prompt-level owner-only rules (`bkit-build-plan-convert.md` / `bkit-plan-update.md` `TEST EXCEPTION` and human-confirmation checkboxes, `bkit-utility-update-decisions.md` owner-row immutability). The full inventory audit must enumerate all of these explicitly or risk leaving a gap that lets a manager write `answered by owner:`.
- **In-flight sibling features (`#1155` protected-diff approval, `#1188` escalate cap):** Active decisions in `docs/decisions.jsonl` (`1155-approve-planned-ci-change-up-front`, `1188-engine-escalate-setting-and-handoff`) introduce new ask points (up-front owner approval for CI and configured protected files, and owner-only `escalate` cap pauses) that have not yet landed in `.bkit/core/workflows/*.md` on this branch. Risk: `#1153`'s inventory lands cleanly against current `dev`, then `#1155` and `#1188` merge and immediately need rows (and Group 4 classification for protected-file approvals and escalate allowance grants). Mitigation: note both explicitly in the design's `Risks & Open Questions` and rely on Approach A's parity test so whichever lands later is mechanically prompted to add its table row.
- **`Fix code not gates` opt-out nuance (`#1151` vs `#1153`):** `.bkit/core/.agents/rules.md` line 125 already says `confirmed at a decision pause by a person or the manager` and is carried verbatim in 6 prompts. Risk: leaving `or the manager` untied to an active managed run could be misread in a standalone session, while expanding it by even 8 words adds +48 words to `.bkit/core/prompts/` and fails `bkit:text:ceiling check`. The design must decide exact word-neutral phrasing (or explicitly plan a word-neutral recovery within the same rule sentence).
- **Clone-wide `active` marker blast radius (`1143-guard-context-from-workflow-lock-and-manage-marker`):** Because `guardManaged()` treats ANY `<git-common>/bkit-outbox/manage/*/active` file (including an unreadable or stale one) as `mode: "managed"` across the whole clone, an abandoned managed run leaves Group 2/3 rule exceptions looking active to any unrelated session in that clone until `manage end` removes `active`. The rule wording and `#260` recovery docs must reinforce that a managed-run exception applies only to work bound to that active managed run, never to an unrelated ad hoc chat in the same checkout.
- **Host parity without hook backstop (`rules-are-the-base-guard-hooks-add-to-them-never-replace-them`):** On hosts where hooks do not run (e.g., an untrusted Codex `.codex/` layer or a hook parse failure that fails open), the rule text in `.agents/rules.md` and carried prompts is the ONLY barrier preventing an agent from answering a Group 4 point or forging `by: owner`. No Group 4 base rule may be shortened or deferred to WS-7 hooks, and every host mirror (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) must be re-rendered and verified via `bkit upgrade`.
- **Two-stage owner sign-off gate:** `#1153`'s first success criterion requires the owner to sign off on the completed inventory table *before any rule wording changes* land. Risk: a build phase jumps straight from inventory generation to `.bkit/core/.agents/rules.md` edits without an explicit owner approval gate on the table. Mitigation: structure the design and downstream plan so the complete audited inventory table is reviewed and approved by the owner (at design/plan approval) before build executes any wording edits.
