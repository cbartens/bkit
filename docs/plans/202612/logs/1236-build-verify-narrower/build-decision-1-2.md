Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1236-build-verify-narrower-plan.md
Group: 1
Verify attempt: 2

**Q2 — Task 3:** The planned integration test checking that only an applicable completed full report clears a pending full-review expansion expects the workflow to leave verification immediately without recording a passing group gate, even though the build workflow waits for the group gate before advancing. The owner already answered Q89 A approving a takeover task to keep both checks and supply a passing group gate in that test's disposable fixture. Should a takeover task update that test fixture while keeping all existing assertions?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 2: the owner already approved Q89 A to keep both checks and update `only applicable completed full report clears pending expansion` in `.bkit/core/engine/commands/workflow/review.integration.test.ts` through a takeover task
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 4:** The locked unit test checking that the production full-review contract remains in every rendered verifier asserts the older model pin `claude-opus-5-5`, while `dev` upgraded the verifier prompt to `claude-opus-5-6` before this branch merged `dev`. Should a takeover task update that test's model expectation to `claude-opus-5-6` and use the Anthropic column lookup helper?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 3: `dev` commit `b8f2a14d1` upgraded `.bkit/core/prompts/bkit-build-plan-verify.md` to `model: claude-opus-5-6`, so updating `production full contract remains in every rendered verifier` in `.bkit/core/engine/render/hosts.test.ts` via a takeover task aligns the test with current `dev` without downgrading the prompt
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 4 — `scripts/gate/bkit-text-ceiling.json` — Sensitive files:** Adding the disabled candidate verification contract adds 112 words to `.bkit/core/prompts/bkit-build-plan-verify.md` (raising `prompts` from `86571` to `86683`) and 91 words to `.bkit/core/workflows/bkit-build.md` (raising `workflows` from `58512` to `58603`), while `rules` stays at `5844`. Raising word ceilings in `scripts/gate/bkit-text-ceiling.json` via `pnpm bkit:text:ceiling update --reason 'Disabled candidate verify contract in prompt and workflow for #1236' --approved prompts=86683 --approved workflows=58603` requires explicit owner approval. Do you approve raising the `prompts` and `workflows` word ceilings to `86683` and `58603`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — approves raising `prompts` to `86683` and `workflows` to `58603` in `scripts/gate/bkit-text-ceiling.json` and runs one more fix round before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q5 — Task 5:** The full local static, unit, and integration gate suite (`pnpm bkit:gate:static-unit-integration`) has not yet passed with recorded output because the two locked tests and the text-ceiling check in Tasks 3 and 4 are still failing. Should the build run one more fix round to verify the full gate after Tasks 3 and 4 are resolved?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: Task 5 requires passing local gate evidence before Group 1 can complete
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Owner (2026-12-27):
> Q188 B — Fix now: approves raising prompts to 86683 and workflows to 58603 (https://github.com/cbartens/bkit/issues/1236#issuecomment-8109539055)
