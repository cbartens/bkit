Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **(plan edit) Missing `Step` type update in `.bkit/core/engine/ledgers/status.ts`:** `Data Schema Changes` adds `trend`, `tier`, `model`, and `effort` to `step-done` (`Step`) rows, and both `.bkit/core/engine/commands/workflow/counters.ts` (Task 3, checking `tier === "raised"`) and `.bkit/core/engine/commands/workflow/steps.ts` (Task 4, writing `{ trend?, tier, model, effort }`) import `export type Step` directly from `.bkit/core/engine/ledgers/status.ts:277-299`. That file is omitted from `Reuse Inventory`, `Architecture & Component Changes`, and Task 3 / Task 4 `UPDATE:` — without declaring those optional fields on `Step`, `pnpm typecheck` will fail. Add `.bkit/core/engine/ledgers/status.ts` to the `step-done` `Reuse Inventory` row, `Architecture & Component Changes`, and Task 3 `UPDATE:` (before Task 4 depends on it).

## OPTIONAL

- **Open Questions plain-English-first wording (`Open Questions & Assumptions`):** In Q2 and Q3, file paths and identifiers (`bkit-plan-scope-check`, `bkit-debug-failure-soak`, `scripts/gate/bkit-text-ceiling.json`, `1012-v63-scope-requested-features-may-add-text`) appear inline inside the option and recommendation text rather than stating the plain-English action and reason first before naming identifiers.
- **Scope `build.challenge` `--tier=normal` strictly to challenge fix groups (Tasks 4 and 5):** Step 7 runs both initial plan groups and `build.challenge` fix groups. State explicitly in Tasks 4 and 5 that `build-plan-tests` / `build-plan-tasks` only record `tier: "normal"` (and `trend` on round 2+) when a `build-challenge` `step-done` row exists in the active run, so initial plan execution rows are not misclassified as `build.challenge` fix rounds in `bkit stats`.
- **Test round-1 `repeatTests` boundary explicitly (Task 3):** `Edge Cases` states that fix round 1 never raises even if `repeatTests` is non-empty; add an explicit assertion for round 1 with non-empty `repeatTests` in Task 3's `counters.test.ts` cases.
- **Fresh scratch-consumer dogfood check (Task 8 / Verification Plan):** `.agents/rules.md` § Repo Authoring (`Verify before complete`) requires a real dogfood run (`pnpm build` → `node dist/cli.js <verb> <flags>` on a fresh scratch consumer → inspect on-disk footprint). Task 8 currently runs `pnpm bkit upgrade --auto-apply` on the repo itself; adding a fresh scratch-consumer install check to Task 8 `DONE WHEN` or `Verification Plan` closes that gap.
- **Known deferral interaction (`related-deferrals.md`):** Open deferral `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb` notes that `counters progress` marks a plan-only `build.verify` / `build.holistic` fix that reduced failures as `stuck`. Under `#1192`, that case will also raise `bkit-build-plan-gaps-remediate` on the next round; worth noting in `Assumptions` or `Edge Cases` so it is not mistaken for a regression.

## OUT OF SCOPE

None.
