Verdict: FAIL

<!-- verdict:end -->

# Ship Conflict

## Resolution Log

- STEP 5: branch head 9faae34b7; MERGE_HEAD 856b71ea6 (dev at merge time; local dev has since moved to 861e3dfa2 with docs-only commits). Merge in progress.
- Source files resolved by hand: .bkit/core/.agents/rules.md (dev's worker/manager wording + this branch's 'a test exception' and 'never an acceptance'), .bkit/core/.bkit/workflows.md (this branch's hunk with --by=headless and by headless renamed to worker), docs/observability.md (dev's summary text + CONCERNS sentence), docs/testing.md (worker rename + branch's ask-point-authority row), docs/data-schema.md (dev's decision-answer row; build.plan row says manager may answer where Group 2, since decisions.ts reads the authority table).
- Rendered copies .agents/rules.md and .bkit/workflows.md: same hunk resolution as the sources. .bkit/instructions.md decide-or-ask: text = merged rule, retired = dev's previous text (1218 chars) then dev's retired lines; this branch's own earlier text dropped, no four draft wordings regained.
- Derived files .bkit/version, DETAILS.md, docs/capabilities.md: took dev's copy via git show MERGE_HEAD, then pnpm tsx .bkit/core/engine/cli.ts upgrade, pnpm bkit:generate, pnpm bkit:graph:refresh; all staged. instructions.ts dry run printed nothing and exit 0 (no sync needed). No unmerged paths remain.
- Verify: pnpm exec tsc --noEmit -p . exit 0. text ceiling check ok (rules 5838, prompts 86571, workflows 58207); no limit changed. summary.test.ts 144/144 pass. instructions.test.ts 150/150 pass. ask-point-authority.test.ts 27 pass, 1 FAIL: "who-may-answer points > the engine's who-may-answer points match the authority table groups" (`ask:build.plan must be a Group 4 row: expected '2' to be '4'`).
- Not routine: dev's #1300 engine (cleanly merged, .bkit/core/engine/shared/settings.ts OWNER_ONLY_QUESTIONS) lists PLAN_REVIEW as owner-only, so `bkit decisions apply --by=manager` refuses it (exit 7, via whoMayAnswer in open-decision.ts). This branch moves `ask:build.plan` to Group 2 (manager answers). Fixing it means moving PLAN_REVIEW into MANAGER_ANSWER_POINTS (`plan: "build.plan"`) and adjusting dev's tests in decisions.test.ts / open-decision.test.ts: an engine behaviour change, left to the caller.
- Merge left in progress, resolved files staged, nothing committed, no abort (caller forbade it). Verdict FAIL for that one open point only.
