Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Design Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 1 | - |
| design-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-grill-1.md`, `docs/plans/202612/logs/1153-may-answer-each/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1153-may-answer-each/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1153-may-answer-each/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-review-1.md`, `docs/plans/202612/logs/1153-may-answer-each/design-review-2.md` |
| design-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-v2-reviewed.md` |
| design-organise | PASS | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-v3-organised.md` |

## Resolved Findings

- design-review CONCERNS, resolved by design-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1153-may-answer-each/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-grill-1.md`, `docs/plans/202612/logs/1153-may-answer-each/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1153-may-answer-each/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1153-may-answer-each/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-review-1.md`, `docs/plans/202612/logs/1153-may-answer-each/design-review-2.md` |
| design-apply-review | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-v2-reviewed.md` |
| design-organise | PASS | 1 | `docs/plans/202612/logs/1153-may-answer-each/design-v3-organised.md` |

## Suggested Plans

### P-1: Managed-Run Ask-Point Authority Inventory, Rules, Parity Audit & `#260` Alignment

Covers: WS-1 (Canonical Ask-Point Inventory & Owner Sign-Off Baseline), WS-2 (Group 2 & Group 3 Rule/Prompt Wording Updates & Host Mirror Sync), WS-3 (Automated Ask-Point Authority Parity Audit & Test Registration), WS-4 (`#260` Design Contract Reconciliation & Owner-Confirmed ADR)
Requires: []


## Open Questions

### Risks, Dependencies & Assumptions

- **Prompt-body `by: owner` contradiction (`FM-4`):** Leaving `.bkit/core/prompts/bkit-build-plan-{tasks,tests,gaps-remediate}.md` (`### gate-opt-out-forbidden`) hardcoded to `Fix now by owner` or `bkit-build-plan-gaps-remediate.md:100` / `bkit-debug-failure-diagnose.md:79` hardcoded to `by` = `owner` creates an unrecoverable `BLOCKED` → Decision Pause loop on manager-approved gate opt-outs and silently ignores manager strategy directions. Mitigated by updating both word-neutrally (`owner|manager`, `0` net words) and scanning `.bkit/core/prompts/*.md` in `ask-point-authority.test.ts`.
- **Pre-manage transition window:** Until `#1073` (`/bkit-manage`) lands, no command creates `<git-common>/bkit-outbox/manage/*/active` or `manage-permission` rows (though `guardrails-context.js` already reads `active`). Group 2/3 rule wording must name the active managed-run boundary (`<git-common>/bkit-outbox/manage/*/active` and bound child-FID session) and explicitly exclude standalone `/bkit-*` runs and ad hoc chats so no agent misreads "active" as any running workflow.
- **Clone-wide `active` marker blast radius & pre-WS-7 operational snag:** Because `guardManaged()` (`1143-guard-context-from-workflow-lock-and-manage-marker`) treats any `active` file under `<git-common>/bkit-outbox/manage/*/` as clone-wide, a stale `active` marker left by a crashed managed run could linger during an unrelated chat until `bkit manage end` removes it. Worse, pre-WS-7 `guardrails-tiers.js:1346-1353` already hard-denies `bkit decisions apply --by=owner` clone-wide whenever any `active` file exists without printing `[bkit-guardrails]`, the offending path, or a recovery command. Binding Group 2/3 rules to a registered child-FID session mitigates accidental rule activation in unrelated chats; operators hitting an unexpected `--by=owner` refusal before WS-7 ships should inspect and clear any stale `<git-common>/bkit-outbox/manage/*/active` marker once no live manager is running (`#260` D26/D39 and WS-7 own cleanup and diagnostics).
- **Pre-status crash & downstream observability handoff (Open Q2 / `#260`):** Under Open Q2 option A, `{SESSION_DIR}/owner-answer.md` is written before `status.jsonl` exists; if a worker aborts before `workflows start` or WS-14 omits retrospective `by: manager` recording, an orphaned file could be mistaken for an owner reply. In addition, existing runtime readers (`ledgers/status.ts:616-624` missing `via` validation on `owner-answer`, `summary.ts:383-454` omitting `by`/`via` in `## Decisions Taken Without You`, and `bkit-harvest.mjs:1477-1495` + `commands/workflow/status.ts:1241` counting manager-answered pauses as owner waits and `human-confirm` friction) must be updated by `#260` WS-5 / WS-14 / `#1073` before live managed-run metrics are accurate. Both handoffs are recorded in `#260` reconciliation.
- **In-flight sibling features (`#1155` protected-diff approval, `#1188` escalate cap):** Decisions `1155-approve-planned-ci-change-up-front` and `1188-owner-confirmed-escalate-shape-defaults-budget` add ask points (up-front owner approval for configured protected files, and owner-only `<workflow>.escalate` cap grants) not yet on `dev`. Both are expected Group 4 (Owner only) points; when they merge, `ask-point-authority.test.ts` will flag them with structured CI guidance until their rows are added to `.bkit/core/.bkit/workflows.md`.
- **Ordering dependency with `#1073` and `#1164`:** Per the v6.4 scheduling decision in the issue, `#1153` lands first so `#1164` appends its seventh `One-time pass` column directly to the reviewed table and `#1073` / WS-5 / WS-14 build on settled Group 1–4 boundaries instead of guessing.
- **Two-stage sign-off enforcement & ADR `decided.by: owner` integrity:** Because `/bkit-build` runs task groups continuously without a mid-build owner sign-off pause, the plan for `#1153` must either settle and sign off the complete audited inventory table at the Design / Plan owner gate before `/bkit-build` starts, or split Stage 1 (inventory table) and Stage 2 (rule/clause edits) across separate runs. Likewise, because `bkit ledgers append --ledger=decisions` inside `/bkit-build` stamps `decided.by: agent` (`docs/architecture.md:105`), the `1153-managed-run-ask-point-authority` ADR must be confirmed as `decided.by: owner` (via the Design / Plan post-summary owner path or an owner-confirmed utility / Ship confirmation) so `prompt:owner-decision-immutability` protects the four-group taxonomy.
- **Host parity verification:** After `pnpm instructions:sync` and `bkit upgrade` re-render `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, and `.agents/`, all five host mirrors, `instructions.ts` / `rules-sync.test.ts`, `shipped-docs-refs.test.ts`, `question-option-format.test.ts`, `format:tables:check`, `bkit:lint:prose`, and `bkit:text:ceiling check` must pass before completion.

### Open Questions

- **Q1 — Unexpected or overlapping file edits during a managed run:** When a worker stops because a file it touched already carries another edit or an unexpected dirty file sits in the checkout, may the manager resolve it in a managed run, or must the owner always step in? (Covers `Commit only your files` in `.agents/rules.md` and `foreign-path` stops in `.bkit/core/workflows/bkit-debug.md`.)
  - A) Manager may triage (Group 2) — lets the manager coordinate parallel-worker overlaps without waking the owner, while still escalating to the owner whenever the unexpected edit belongs to a human session outside the managed run; requires adding a short managed-run clause to `Commit only your files`.
  - B) Owner only, always (Group 4) — guarantees no automated session decides around unexpected files, at the cost of pausing a multi-issue run whenever a dirty-file check triggers.
  - **Recommended:** `A` — `Decision order` step 6 (`Runs finish unattended`): the manager owns parallel-worker coordination inside the run and can distinguish its own workers' edits from foreign human work.
  - **Default if unanswered:** `A`.

- **Q2 — Startup questions before a run log exists:** When a worker hits a startup ambiguity before its run log is created — such as picking which issue or branch to work on — may the manager answer it in a managed run, or must the owner answer it? (Covers Step 1 `PRE_STATUS_WAIT` stops — `exit 3`, `exit 8`, `exit 9`, and debug branch selection writing `{SESSION_DIR}/owner-answer.md` — in `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`; Step 2 debug CI-run selection is post-status and handled separately under `workflow:debug.ci-run`.)
  - A) Manager may answer (Group 2), recording its choice once the run log starts — lets the manager resolve startup ambiguities for workers it launched without waking the owner; requires `#260` WS-14 to record retrospective `by: manager` attribution after startup and guard against orphaned `{SESSION_DIR}/owner-answer.md` files on early crash.
  - B) Owner only, always (Group 4) — avoids any pre-status attribution gap altogether, at the cost of waking the owner for routine startup ambiguities the manager already knows how to answer.
  - **Recommended:** `A` — `Decision order` step 6 (`Runs finish unattended`): the manager dispatched the worker and already holds the intended issue and branch context.
  - **Default if unanswered:** `A`.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-plan #1153
```
