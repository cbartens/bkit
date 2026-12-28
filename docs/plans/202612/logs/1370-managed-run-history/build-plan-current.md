Verdict: CONCERNS
Affected: 1

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

- **Task:** TASK 3 — Update `bkit-build.md` § Decision Pause, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `ask-point-authority.test.ts`, schema/observability docs, and run build, mirror, ceiling, instructions, prose, and graph landing chores
  - **Class:** `Reword`
  - **Landed change:** `fix(1335-plan-review-ignores): honor build.plan ask setting and defer assumed items in ship` (`8c5051e09`):
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:43` (`EXPECTED_GROUP4_COUNT` lowered from `30` to `28`), `:1155` and `:2253` (Group `2` count moved from `18` to `19` and shifted from `:1157` / `:2182`), and `:1077` / `:1098` (`collectGroup4WorkflowSurfaces` matchers shifted from `:1079` / `:1100`).
    - `.bkit/core/.bkit/workflows.md:1143` (`ask:build.plan` moved from Group `4` to Group `2`, and `workflow:ship.confirm-assumed` removed from Group `4`), `:1022` / `:1025` / `:1083` / `:1964` (shifted from `:1963`; ship now reports and defers assumed items instead of asking to confirm).
    - `.bkit/core/workflows/bkit-build.md:316` (`- **Accept (assumed)**`) and `:1292` (Step 15 `UNPROVEN` route): changed from "ship asks the owner to confirm" to "ship reports and defers".
    - `scripts/gate/bkit-text-ceiling.json:11` (`workflows.ceiling` lowered from `57967` to `57676`).
  - **Must resolve:** Update Task 3's wording and assertions (matching the owner-approved Q222 A `Sensitive-file changes` targets) so `.bkit/core/.bkit/workflows.md` keeps Group `4` at `28` rows (not `30`) and targets `:1964`, `ask-point-authority.test.ts` updates Group `2` from `19` to `20` (not `18` to `19`) at `:1155` and `:2253` while keeping `EXPECTED_GROUP4_COUNT = 28` and narrowing `collectGroup4WorkflowSurfaces` at `:1077` and `:1098`, `bkit-build.md` and `scripts/gate/bkit-text-ceiling.json` reference the `57676` `workflows` ceiling (not `57967`), and the new `- **Accept (verified)**` bullet and `workflows.md` / `.bkit/instructions.md` prose align with ship's landed report-and-defer contract rather than "ship does not re-ask".
