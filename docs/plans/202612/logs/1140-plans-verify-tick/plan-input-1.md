## Session Prompt — this run's, newer than everything below

/bkit-plan #1140

## Issue description — oldest

### Narrative

Every generated plan carries `Pre-Flight / Dependencies` (13 boxes) and `🔒 Gate 1–4` checklists (29 boxes), plus the `Mandatory Tasks (Testing & Documentation)` checklist, copied from `docs/templates/bkit-plan.md`. Today no agent, workflow step, or `bkit` command ever verifies or ticks them — in Wave 9 of [#1113 — Rules: fix the wording and re-cut which prompts carry each rule](https://github.com/cbartens/bkit/issues/1113), `Gate 1 — Verified` was unticked in 39 of 40 plans and `Gate 2 — Verified` was ticked in 0.

On 2026-12-01 (Question 16c of #1113), the owner decided to keep these plan checkboxes and make agents or the engine verify and tick them automatically at the right workflow stages (rather than deleting the boxes).

### Success Criteria

- Pre-Flight items (Core + applicable Conditional) and `🔒 Gate 1: Prerequisites Check` are verified and ticked automatically when their checks pass during `/bkit-plan` / before build start (leaving human-owned `👤 ⚠️` boxes strictly human-ticked).
- `🔒 Gate 2: Code Implementation Check` boxes are verified and ticked automatically by the engine / build verify step once all runbook groups pass verification and challenge.
- `Mandatory Tasks (Testing & Documentation)` and `🔒 Gate 3: Testing & Documentation Check` boxes are verified and ticked automatically once holistic verify and doc updates pass.
- `Verification Plan → Automated Tests` and `🔒 Gate 4: Automated Verification Check` boxes are verified and ticked automatically once `/bkit-build` Step 12 automated verification passes.
- Each ticking command fails closed (does not tick a box without evidence that its condition holds) and is covered by unit and integration tests.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A human sign-off box (`👤 ⚠️`) is still unticked | Engine never ticks human-owned boxes; `Gate 1 — Verified` stays unticked until human confirmation is present. |
| A Conditional Pre-Flight item does not apply | Marked or skipped cleanly per trigger without blocking `Gate 1 — Verified`. |
| A plan re-enters build verify after a challenge round | Gate 2 / Gate 3 / Gate 4 boxes stay unticked (or reset) until the new round passes verification. |
| Re-running the ticking command on an already-ticked plan | Idempotent: leaves already-ticked boxes unchanged and exits 0. |

### Out of Scope

- Workflow prompt gate checklists (`### 🔒 Gate N — …` inside `.bkit/core/workflows/bkit-*.md`), which are read-only orchestrator instructions.
- Manual Verification boxes at the end of `bkit-plan.md`, which stay owner-run and advisory only.

### References

- [#1113 — Rules: fix the wording and re-cut which prompts carry each rule](https://github.com/cbartens/bkit/issues/1113) (Wave 9 finding and Question 16c owner decision, `1113-keep-plan-gate-boxes-drop-check-gates-first-from-plan-tasks` in `docs/decisions.jsonl`)
- [#1082 — Area: Workflow reviews, gates and checks](https://github.com/cbartens/bkit/issues/1082)
- `.bkit/core/docs/templates/bkit-plan.md`
