Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 5, 6, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`, judged against `build-diff-2-1.md` (changes since group 2 started). The brief has no `Deviations` section. No earlier group-2 verify report, remediation log or group-2 decision record exists; `build-decision-1-1.md` is a group-1 pause marker and accepts nothing here.
- Tests run in this verification, all passing: `template-path-refs.test.ts`, `dogfood-templates.test.ts`, `project-docs.test.ts`, `checks/after/tools.test.ts`, `checks/tips/catalogue.test.ts`, `templates-content.test.ts`, `catalog-parity.test.ts`, `shipped-docs-refs.test.ts` (8 files, 791 tests); `upgrade.integration.test.ts`, `template-copies.integration.test.ts` (2 files, 113 tests); `commands/workflow/tests.test.ts`, `install/template-copies.test.ts` (2 files, 291 tests); `tools/instructions.test.ts` (115 tests). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no pending changes. All 24 `TEST FIRST` titles exist in their named files (`git grep -F`).
- Test-first audit (`build-tests-green-2-1.md`, `Enforced: true`): both Task 5 `delete-still-referenced` gaps are no gap. Both old paths are gone from disk. The 276 `components` hits are mostly the ordinary word. The `components.md` hits outside this feature's logs are the migration source in `project-docs.ts` and `dist/install/project-docs.js`, tests that build old-shape fixtures or assert the old path is absent, `docs/migrations.md` (the migration row), immutable `docs/decisions.jsonl`, a released `CHANGELOG.md` entry, and finished plans and run logs (`1123` has 16/16 tasks ticked) that mention the path in prose. The only Markdown-link-shaped hits are diff hunk headers inside `864-move-project-docs/build-diff-2-*.md`, which do not resolve to the old map. No repository URL to the old map remains.
- Taken over: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` (from Task 2). The rewrite only adds three expectations (`docs/areas.md` present, `docs/components.md` absent, `ADOPTED["docs/areas.md"]` adopted). That matches Task 5's `Derived Test Matrix` row and `DONE WHEN`, and the test passes.
- No `Unproven`, `Updated tests` or `Already landed` sections in the audit.
- Derived Test Matrix rows for Tasks 5-9 each map to a named, passing test in their task's `DONE WHEN`/`TEST FIRST`.
- Task 8's `UPDATE` of `.bkit/core/engine/commands/workflow/tests.test.ts` has no diff. The file has no map reference on `main` or `HEAD`, so there was nothing to align and the file passes.
- Task 7 is not satisfied because of the two logged edge cases. Its eight named tests pass, and wiring (`runCoreModule`, `runUpgradeCommand`), `template-copies.ts` and the `docs/migrations.md`, `docs/architecture.md` and `docs/setup.md` rows are present.
- Observation, not a gap: `runCoreModule` calls `syncAreaMap` only when not a dry run (`.bkit/core/engine/install/modules/core.ts`:2048), so `bkit install --dry-run` prints no area-map preview. Upgrade does preview it. This follows the existing `syncProjectDocs` install convention (`commands/install/install.ts`:519).
- Observation, out of scope: `AreaMapMigrationOptions` exposes test-only seams (`onAfterRead`, `failAtStep`) on the production API, and the `failAtStep` exits print no warning.
- Documentation Updates rows owned by this group are present in the diff. These are `templates.md`, `authoring.md`, the two `docs.md` rows, the `areas.md` starter, the four starter topic docs, `docs/areas.md`, `docs/architecture.md`, `docs/capabilities.md`, `workflows.md`, `prompts.md`, `.agents/rules.md`, `bkit-audit-documentation.md`, `.bkit/instructions.md`, `docs/migrations.md` and `docs/setup.md`. The `bkit-audit-issues.md`, `docs/testing.md`, `docs/deployments.md` and `CHANGELOG.md` rows belong to group 3.

## Identified Gaps Log

Gaps: 2
TASK 7: `rewriteMapHref` in `.bkit/core/engine/install/project-docs.ts`:918 rewrites a branch URL `https://{host}/{owner}/{repo}/(blob|tree)/{branch}/docs/components.md` for any host, owner and repo, so a link to another repository's `docs/components.md` becomes a broken `docs/areas.md` link; the plan (§ Architecture [DELETE] `docs/components.md`) limits the rewrite to repository URLs that target the current checkout. Restrict the remote rewrite to the checkout's own repository (e.g. match owner/repo against the origin remote) and add a foreign-repository case to `updates in-tree map links and registers one canonical index row` — Fixable: true
TASK 7: `listConsumerMarkdownFiles` (`.bkit/core/engine/install/project-docs.ts`:993) skips symlinked Markdown files and the link scan (`:1173-1175`) swallows unreadable Markdown files, both without a report, so a skipped file that links to `docs/components.md` keeps a broken link while `syncAreaMap` deletes the old map and reports `migrated`; the plan (§ Architecture [MODIFY] project-docs.ts) requires symlinks and out-of-tree links to stay outside the mutation set and be reported, and the DONE WHEN requires resolving links on completed migration. Report each skipped file (at least those that mention the old map path) in the migration report and console warning, and cover it in `rejects symlink escape unreadable and concurrently changed migration inputs` — Fixable: true
