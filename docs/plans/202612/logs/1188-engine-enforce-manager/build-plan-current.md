Verdict: CONCERNS
Affected: 2

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

### TASK 5: Wire Failure Path exit 8 and exit 17 hand-off routes into all five workflow sources, update `.bkit/instructions.md`, render snapshots, and audit tests

- **Class:** `Reword`
- **Landed change:** `.bkit/authoring.md:652-656` (`Human questions`), `.bkit/core/.bkit/workflows.md:1053` (`Question layout`), and `.bkit/instructions.md:7450` (`workflow-single-question-surface`) in `feat(1175-host-question-tool): ask owner via host question tool with plain-text fallback` (`9a6afd168`). Every workflow owner-question point across `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md` now instructs using the available host question tool when permitted with intact plain text as fallback instead of plain-text-only prompts. All five Failure Path sections (including `.bkit/core/workflows/bkit-ship.md:103`), `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:19` (`REASONS`), `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:826` (`Failure Path`), and `.bkit/instructions.md:5919` (`workflow-failure-held`) remain intact (note that `.bkit/instructions.md:11165` `#### bkit-ship` shifted from line `11443` noted in Architecture after `chore(1176-instructions-shipped-only): drop bkit-only Project Rules and repo-agent release agents from instructions.md`, `5b5586154`).
- **Resolution needed:** Update Task 5's `handoff: owner` prompt wording across the five workflow `UPDATE:` items and `.bkit/instructions.md` clause plan to align with `.bkit/authoring.md:652-656` (`Human questions`) and `.bkit/instructions.md:7450` (`workflow-single-question-surface`) — using the available host question tool when permitted or intact plain text as fallback — and account for that wording under the word-neutral Failure Path ceiling budget.

### TASK 1: Add strict `bkit.workflows.<workflow>.escalate` settings reader and install seeding

- **Class:** `Reword`
- **Landed change:** `.bkit/core/engine/install/modules/core.integration.test.ts:1231-1244` (`SEEDED_BKIT_DEFAULTS` in `seedBkitDefaults (via seedCorePackageJsonScripts)`) and `.bkit/core/engine/install/modules/core.ts:644` (`SEEDED_BKIT_DEFAULTS`) in `feat(1225-test-commands-enforce): enforce machine 1-minute load limit in bkit test commands and pre-push` (`8ba43ce44`). Inserting 15 lines at lines `1231-1244` shifted all four exact `.toEqual` assertions that Task 1 identifies solely by line numbers (`1296-1302`, `1309, 1317-1318`, `1339-1341`, and `1643`) down by 15 lines to `1311-1317` (`seeds publish without dropping the ask blocks`), `1324` and `1332-1333` (`seeds ask false on the seven non-grill points and keeps design.grill ask true`), `1354-1356` (`upgrade keeps an existing consumer ask true on non-grill points`), and `1658` (`is idempotent, and runs on every install through the core module`); lines `1296-1302` now point to an unrelated test (`seeds build.publish on install`) and line `1643` points to `});`. The new test at lines `1231-1244` uses `.toMatchObject`, so the task's approach remains intact.
- **Resolution needed:** Update Task 1's `.bkit/core/engine/install/modules/core.integration.test.ts` `UPDATE:` bullet (and the matching Architecture bullet) to name the four tests explicitly and reference their current lines (`1311-1317`, `1324, 1332-1333`, `1354-1356`, and `1658`).
