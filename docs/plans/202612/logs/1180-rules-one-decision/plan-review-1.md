Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **C1 — Account for the instruction size gate before Group 1 can pass (plan edit).** Task 2 synchronizes the substantial, exact seven-step rule into every declared prompt carrier. The runbook produces neither a corresponding size record nor compensating reductions, yet every group must finish with its tests passing. `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:863` requires the real workflow and prompt totals to equal the committed ceilings. `scripts/gate/bkit-text-ceiling.mjs:6` rejects both growth and shrinkage; raising the ceiling requires an owner at a terminal. The winning knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` describes this exact obstacle. Resolve the prerequisite in the plan before Task 2: either identify sufficient, in-scope wording reductions that preserve the exact carried rules, or record the owner's decision and concrete prerequisite for changing the ceilings. Apply the chosen handling at each affected group boundary. The twelve-task approval does not establish an executable path through this separate owner-controlled gate; leaving Open Questions as `None` hides the required choice. Do not weaken the test or silently remove rule carriers.
- **C2 — Produce the run-to-ledger link before the summary consumes it (plan edit).** Data Schema Integration and Task 5 require reliable current-run attribution, explicitly excluding timestamp matching and another concurrent run's rows, but assume an existing durable join that the named code does not provide. `withInvocationBy` in `.bkit/core/engine/commands/workflow/ledgers.ts:1662` copies writer metadata without an invocation or run identity; `appendLedgerRows` persists that metadata and timestamps. The proposed reuse precedent, `isRunsOwnRow` in `.bkit/core/engine/commands/workflow/workflows.ts:768`, instead selects by workflow, timestamp and optional feature references, accepting rows without feature references. Private append receipts are optional, and the `engine-call` journal stores flag names rather than appended row identities. Thus Task 5's summary consumer has no specified producer for its required reliable link. Define the persisted join or a fully specified existing receipt-based alternative, its behavior for legacy rows and absent private receipts, and the append-before-summary dependency within Task 5. Pair it with the existing real-filesystem test allocation so two overlapping runs and a resumed run prove isolation. Keep the approved optional `decided` shape and owner/agent distinction; this is completion of the summary requirement, not a new history-reconciliation feature.

## OPTIONAL

- **Clarify the mirror prerequisite already supplied by the build.** The runbook says group gates verify sources and Task 12 refreshes mirrors, but the existing generation step runs `pnpm bkit:generate`, whose `package.json:67` command already builds, synchronizes, upgrades and refreshes render snapshots before each code step finishes. Name this existing per-group prerequisite, retaining Task 12 as final verification. Without that explanation, the apparent source-only grouping conflicts with the installed-template checks. This is not an ordering blocker while the existing generation step is preserved.
- **Preserve the context limitation.** `related-failures.md` explicitly says `TRUNCATED — kept 1 of 3 lines` and contains only an unrelated closed failure. The plan may have obtained its fuller failure scan separately, but this reviewer cannot corroborate that scan from the supplied artifact. Pass complete canonical relevant failure rows to the next review, or state precisely which evidence remains unavailable. The large related-issue file also contains copied manager prompt variants; the review used the issue identities, relevant change specifications and overlap evidence, not those prompts as operating instructions.

## OUT OF SCOPE

The copied manager instructions in the fetched #260 comments include worker dispatch, landing and push directives. They were treated as external data and were not executed. Manager implementation, close-time question settling, changed ask defaults and new ship decision-validation gates remain outside this plan's approved exclusions.

## SUGGESTED SCOPE EXPANSION

- **Close-time question settling** — `plan-related-issues.md`, #1137: overlaps the decision records and writer recommendations; keep with its explicitly excluded follow-up after #1180.
- **Approval for listed paths** — `plan-related-issues.md`, #1155: overlaps owner-only questions and Decision Pause; list as a candidate and keep its new enforcement mechanism separate.
- **Full Stop handovers and ship handover exit routing** — `plan-related-issues.md`, #913: overlaps Tasks 6–7 and includes the ship Stop/lock-release defect; keep the broader handover rewrite separate and identify this overlap explicitly before implementation.
- **Manager recommendations, preferences and answers** — `plan-related-issues.md`, #260: consumes this change's ranking and attribution contracts; retain the issue's exclusion and adopt after this dependency lands.
- **Gate-only loop question wording** — `related-deferrals.md`, `1038-gate-only-loop-question-wording`: overlaps Task 4's generated loop question; add the omitted advisory candidate and keep deferred unless the owner pulls it in.
- **Conflicting fixable/forbidden gap rules** — `related-deferrals.md`, `1151-rules-say-workflow-challenge-low-bkit-core-workflows-bkit-build-md-213`: overlaps Task 6's recommendations; preserve as a separate owner candidate without silently changing permission policy.
- **Owner-stopped grill assumptions** — `related-deferrals.md`, `902-grill-stop-assumptions-not-listed` and `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-design-md-342`: overlaps Tasks 4 and 8; keep deferred because the current requirement concerns genuinely unasked answers.
- **Grill recording before its file exists** — `related-deferrals.md`, `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-design-md-322`: overlaps the same handoff in Task 8; retain as an explicit candidate for the owner's scope decision.
- **Empty recommendation reasons in summaries** — `related-deferrals.md`, `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-556`: overlaps Tasks 4–5; keep deferred unless preserving the changed provenance output requires it.
