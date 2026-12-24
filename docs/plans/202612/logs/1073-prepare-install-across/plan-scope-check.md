Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **The workflow gate in `.bkit/core/AGENTS.md` never learns `bkit-manage`, so the router entry Task 2 adds cannot be reached.** Success Criterion 1 requires the workflow to be discoverable through the router. The only route into `.bkit/router.md` is the `**Workflows:**` gate in `.bkit/core/AGENTS.md:8`, which lists exactly `bkit-design` … `bkit-auto`. No task updates that line, and no task adds `manage` to `ROUTED` in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:2911`, the list the `workflow routing` tests use to check the gate and the per-host command-file rows. Fix: add `.bkit/core/AGENTS.md` (`**Workflows:**` gate) and `ROUTED` to Task 2's `UPDATE` lines, add a `Reuse Inventory` `EXTEND` row for the gate, extend the Task 2 registration test so it fails on a gate without `bkit-manage`, and add the `.bkit/instructions.md` carrier follow-up the gate edit needs. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:394`, `:621`, `:633`
  **Confidence:** likely
  **Evidence:** `.bkit/core/AGENTS.md:8` lists six workflows. `.bkit/core/.bkit/router.md:18` and `:56` are the only router edits planned. `workflow-shape.test.ts:2911-2943` (`ROUTED`, `AGENTS.md sends only a bkit-{command} prompt to router.md`) is not named in any task.

- **Two testable Edge Cases the plan adds have no `Derived Test Matrix` row and no task that verifies them.** The row "`.agents/rules.md` has no `### Manager Rules` section → the manager stops in its first step and names `bkit upgrade`" describes workflow text that a shape test can check, and Task 2 builds it (`CREATE` Step 1 text), but no test checks it. The row "Antigravity also scans `.agents/skills/` and finds the Codex copy → the Codex copy keeps its Antigravity redirect line" protects behaviour Task 1 touches directly (`applyCodexSkill` gains a host-selection step, Architecture says "Keep the Antigravity redirect line"), yet no test asserts the redirect line survives. Fix: add one matrix row for each, landed by Task 2 (`workflow-shape.test.ts`: Step 1 stops and names `bkit upgrade` when § Manager Rules is missing) and Task 1 (`hosts.test.ts` or the Codex module test: the rendered Codex `bkit-*` skill still carries the Antigravity redirect line), with matching `TEST FIRST` lines inside the per-task caps. (plan edit)
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:138-139`, `:150-167`, `:437`
  **Confidence:** likely
  **Evidence:** `Derived Test Matrix` rows 152-167 hold no row for either case. Task 1 `TEST FIRST` (603-608) and Task 2 `TEST FIRST` (633-639) name no test for either.

## OPTIONAL

- **The Open Questions lead their recommendations with an identifier, not a plain-English reason.** Each `Recommended:` line (Q1-Q4) opens with "`Decision order` step N:" before it says why, and the third assumption (`bkit tips --workflow=manage`) ends with what could happen, not what breaks if the assumption is wrong. Fix: state the reason in plain words first, then name the deciding step. For the `bkit tips` assumption, say what breaks, for example "the workflow would call a verb that does not exist, and the shape test would fail".
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:217`, `:222`, `:228`, `:233`, `:239`
  **Confidence:** proven
  **Evidence:** Lines 222, 228, 233 and 239 each begin `Recommended: A) — \`Decision order\` step …`.

- **Two `Suggested Scope Expansion` rows say "Needs a decision" but have no open question.** The `885-oos-manager-row-six` row and the `docs/capabilities.md` registration row each need an owner or plan choice, and neither appears in `Open Questions & Assumptions`. Fix: decide each in the plan, or add a lettered question with `Recommended` and `Default if unanswered`.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:280`, `:290`
  **Confidence:** proven
  **Evidence:** Lines 280 and 290 read "Needs a decision".

- **The deferral rows TRIAGED to #1073 have no recorded outcome.** The 2026-12-21 issue comment says to close five TRIAGED rows "in the change that lands this issue". The plan only suggests re-pointing four of them (lines 275-279), and the `**Ledger rows:**` line lists no update for them. Once #1073 closes, they would point at a closed issue. Fix: record the re-point decision (for example, under the first `Out of Scope` row, which already covers guard and CLI work) so the orchestrator writes it.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:275-279`, `:403`
  **Confidence:** likely
  **Evidence:** `plan-input-1.md:258-269` (ledger check comment); plan line 403 lists only the four new keys.

- **The model-registry entry is updated in a task with no test.** Task 2's `DONE WHEN` says "Routing and the registry agree", but the `.bkit/core/.bkit/prompts.md` § Orchestrators Manager row, which is the model registry Success Criterion 2 relies on, moves to docs-only Task 3, which only greps for it. The issue put that update under Task 2's tested `DONE WHEN`. Fix: have the Task 2 registration test also fail when the § Orchestrators Manager row does not name `/bkit-manage`, and move that `UPDATE` into Task 2, or name the test on Task 3's `TEST FIRST`.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:628`, `:648`, `:655`
  **Confidence:** likely
  **Evidence:** `plan-input-1.md:61` (issue Task 2 `UPDATE` includes `prompts.md` and `providers.md`, "model selection"); plan Task 3 `TEST FIRST: n/a — docs only`.

- **Two Task 1 tests may not be able to fail before the code exists.** `a workflow with no host block renders unchanged on every host` and `no rendered workflow copy keeps a host marker` both run over the shipped workflows, and none of them holds a host block until Task 2, so both pass on today's code and on a pass-through stub. A planned test with no proven red then needs an owner `TEST EXCEPTION`, which stops an unattended build. Fix: give each a fixture source that contains host blocks, so a stub that leaves the markers in or drops them visibly fails, or mark them as regression guards outside `TEST FIRST`.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:606`, `:608`
  **Confidence:** possible
  **Evidence:** Gate 2 "Unproven tests" (plan line 700); no `.bkit/core/workflows/*.md` source holds a `bkit:host` marker before Task 2.

- **`Documentation Updates` places the `providers.md` marker contract in the wrong task.** The table says Task 3, but Task 1's `UPDATE` line writes it. Fix: change the table to say Task 1.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:561`, `:600`
  **Confidence:** proven
  **Evidence:** Line 561 "The marker contract, per-host invocation and recovery (Task 3)"; line 600 Task 1 `UPDATE` of § Command files › Body.

- **The `RETAIN-WITH-REASON` row names no follow-up issue.** Reason (b) needs a kill date and a follow-up issue. The row gives "when #1073 closes" and "the #260 `v7` row", which is an index-comment row, not an issue. Fix: name the follow-up as a tracker item, or state that #260 itself is the follow-up issue and say which comment retires the prompts.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:539`
  **Confidence:** likely
  **Evidence:** Supersession Inventory row 1.

- **The catalog-parity reporting assertion for `bkit-manage` is conditional and vague.** "Every reporting assertion still applies to `bkit-manage` when it posts tracker comments" does not say which assertions run and which are skipped. Fix: name the assertions that apply to the manager, so the build cannot narrow them silently.
  **Location:** `docs/plans/202612/logs/1073-prepare-install-across/plan-v1-draft.md:513`
  **Confidence:** possible
  **Evidence:** Architecture § Tests, `catalog-parity.test.ts` bullet.

## OUT OF SCOPE

- Register host-block selection as a capability in `scripts/graphify/bkit-graph-drift-rules.json` (marker `bkit:host`, owner `.bkit/core/engine/render/hosts.ts`), following the `bkit:tracker` row at `docs/capabilities.md:84`. Propose it as a follow-up if the plan does not decide it.
