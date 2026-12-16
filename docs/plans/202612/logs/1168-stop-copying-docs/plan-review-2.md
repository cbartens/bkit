Verdict: CONCERNS
Failures: 5
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

Design artifact: none. The plan says "There is no source design" (`plan-v1-draft.md:187`) and the input references none, so the design-coverage step does not apply.

**Red timing used throughout this review.** The build's tests step writes every planned test of a group, and `bkit tests red --group` runs them all, before any code step of the group (`.bkit/core/.bkit/workflows.md:1853-1854`). The plan has one group (Tasks 1–5), so every `TEST FIRST` test of Tasks 2–4 is red-run against HEAD, before Task 1's code lands.

- **Task 1: stop copying the two docs, plus the reader test**
  - `BKIT_CANONICAL_DOCS` (`.bkit/core/engine/install/modules/core.ts:273-289`, exported). Consumers: `runBkitDocs` (`core.ts:329`); `listRenderedOutputs` (`.bkit/core/engine/install/modules/index.ts:229-241`), which feeds `ctx.renderedOutputs` (`index.ts:321`) and upgrade's hash refresh (`.bkit/core/engine/commands/install/upgrade.ts:1045`). Neither assumes a count. Tests: `index.integration.test.ts:168-197` asserts only `.bkit/templates.md` and other non-retired paths.
  - `CORE_MANIFEST` doc entries (`.bkit/core/engine/install/manifest.ts:147`, `:153`), read through `getInstallManifest`. Consumers:
    - `bkitDocWriteMode` (`core.ts:308-311`).
    - Uninstall `buildDecisionTable` (`.bkit/core/engine/commands/install/uninstall.ts:412-415`).
    - The upgrade write strategy (`upgrade.ts:679-682`; `.bkit/` is skipped by `CORE_SKIP_TOP_DIRS` at `:667-673` and rendered through `renderManagedOutputs`).
    - `listStampedFiles` (`index.ts:250`), which feeds `detectManagedStale` / `detectManagedDuplicate` (`.bkit/core/engine/checks/after/managed.ts:121`, `:160`).
    - `shipped-docs-refs.test.ts` `manifestMarkdown()` (`:34-44`), which builds the `FILES` corpus (`:75-77`).
  - Pinned tests: `manifest.test.ts:195-213` (`byteEqualDocs`) and `:486-487`; `core.integration.test.ts:470-486` (`DOCS`), used by the rendered-equality test at `:494-508`. No other test names `comparison.md` or `pipeline.md`. A repo-wide text search outside `docs/plans/**` finds only these engine files, ledgers, `CHANGELOG.md` and the bkit-repo link files Task 4 edits.
  - New test: `shipped-docs-refs.test.ts` reader block.
- **Task 2: upgrade migration**
  - New `RETIRED_BKIT_DOCS` and `migrateRetiredDocs`, called in `runBkitDocs` after `migrateRetiredDevLock` (`core.ts:345-346`; shape from `core.ts:513-518`). It reuses `readBkitVersion` and `isConsumerModified` (`.bkit/core/engine/install/version-file.ts:133-145`; absent → false, no hash → true). It runs on every install, upgrade and check through `runCoreModule` and `renderManagedOutputs` (`index.ts:158-184`, `upgrade.ts:919`). In this repo it runs too: `getBkitDocsRoot()` = `.bkit/core/.bkit` (`.bkit/core/engine/shared/package-roots.ts:186-188`).
  - Stored state is `.bkit/version` `canonicalHashes`. Writers:
    - The install postDispatch: absent paths are skipped and then pruned by `mergeCanonicalHashes` (`version-file.ts:172-204`).
    - `updateCanonicalHashesAfterUpgrade` (`upgrade.ts:475-509`): `renderWs.writes` are hashed only when present (`:499`), absent entries are pruned, and the function returns early on a dry run.
  - Readers: uninstall's hash guard (`uninstall.ts:510-533`) and `version-hashes.test.ts`, which checks template paths only.
  - Write-set entry `{path, action: "write"}`; `WriteSet` has no delete action (`.bkit/core/engine/install/write.ts:1285`).
  - Tests: `core.integration.test.ts` (new describe beside `:1908-1944`) and `upgrade.integration.test.ts` (new describe shaped like `:2428-2473`). `docs/migrations.md` gets a row.
- **Task 3: uninstall reach**
  - `CORE_TEMPLATE_DOCTRINE` (`uninstall.ts:385-394`), appended to the table only on a core uninstall (`:414`). Its retired entries take the `byte-equal-text` branch (`:484-535`). It imports `RETIRED_BKIT_DOCS` from `core.js`.
  - Tests: `uninstall.test.ts` (hash-guard cases at `:412-478`). `uninstall.integration.test.ts` and its fixture `tests/fixtures/heavy-customised-consumer/` hold no `.bkit/*.md` (only `AGENTS.md`, `README.md`), so they are unaffected.
- **Task 4: docs and links**
  - Package payload: `.bkit/core/.bkit/README.md:306`, `:436-437`; `.bkit/core/.bkit/comparison.md:3` (`{{BKIT_MANAGED_MARKER}}`), `:6`, `:16`, `:28`; `.bkit/core/.bkit/pipeline.md:3`, `:6`.
  - bkit-repo-only files: `.agents/docs.md:77-78`, `README.md`, `DETAILS.md`, `scripts/readme/readme-art.mjs:190` (comment) and `:200-204` (`comparison()` reads `join(…, "..", "..", ".bkit", "comparison.md")`; no test or script reads it, it is a manual art tool), and the three hand-authored `utility-pre-release-check` copies.
  - New test: `shipped-docs-refs.test.ts` payload-reference block. No test asserts that every `.bkit/core/.bkit/*.md` source carries the marker token: the token tests are `template-shape.test.ts:154`, `templates.test.ts`, `core.integration.test.ts:517` (templates.md) and `install.integration.test.ts:1676`.
- **Task 5: rebuild, re-render, dogfood**
  - `dist/` rebuild; `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which removes `.bkit/comparison.md` and `.bkit/pipeline.md` (each at `:3` carries `<!-- bkit:managed v6.3.0 … -->`, and their hashes are recorded in `.bkit/version`), re-renders `.bkit/README.md` and prunes both hash entries.
  - `node dist/cli.js check`, then a scratch-project dogfood run.
  - No other repo file reads the root copies. `tests/experiments/compression/bkit-compression-probe.py:14` names a different file.

## CRITICAL

- **Tests that cannot fail: Task 3's two `TEST FIRST` tests already pass on HEAD (plan edit).** The tests are `uninstall.test.ts` `deletes a retired reference doc copy that still matches its recorded hash` and `keeps an edited retired reference doc copy`. At red time Task 1 has not landed:
  - `CORE_MANIFEST` still lists `.bkit/comparison.md` and `.bkit/pipeline.md` as `byte-equal-text` (`.bkit/core/engine/install/manifest.ts:147`, `:153`).
  - `buildDecisionTable` reads that manifest (`.bkit/core/engine/commands/install/uninstall.ts:412-415`) and applies the hash guard: a matching hash → `delete` (`:518-524`), a differing one → `skip-modified` (`:525-532`).

  So the copy is deleted (or kept with `skip-modified`) without any Task 3 code, and neither stated failure ("left on disk with no decision row", "no skip-modified decision") can occur. The tests protect a behaviour that Task 1 breaks and Task 3 restores, so they can only go red once Task 1's code is in. Fix: move Task 1 into its own group ahead of Tasks 2–5, so Group 2's red runs against the code Task 1 lands. The split also clears the next two findings. The plan should state why it splits, because `bkit tests plan-check` flags adjacent groups that fit the caps as `packing` (`.bkit/core/.bkit/workflows.md:1871`; whether that refuses the plan or only reports it was not verified here).
- **Tests that cannot fail: Task 4's `TEST FIRST` test passes vacuously on HEAD (plan edit).** The test is `shipped-docs-refs.test.ts` `no payload doc names a package doc that install does not copy`. It derives its target set as "the `.bkit/core/.bkit/*.md` names not in `BKIT_CANONICAL_DOCS`". At red time `BKIT_CANONICAL_DOCS` (`.bkit/core/engine/install/modules/core.ts:273-289`, including `comparison.md` at `:277` and `pipeline.md` at `:281`) lists all 15 files in `.bkit/core/.bkit/`. The set is therefore empty, no regex runs, and the stated failure (`.bkit/core/.bkit/README.md:436` naming `.bkit/pipeline.md`) cannot happen. Fix (either one):
  - Name `comparison.md` and `pipeline.md` literally, or assert the derived set is non-empty and equals the two names. The test then fails on HEAD, because `.bkit/core/.bkit/README.md:436-437` and `comparison.md:6`, `:16`, `:28` still name the bare paths.
  - Or land Task 1 in an earlier group, as in the first finding.
- **Tests that cannot fail: Task 2's dry-run `TEST FIRST` test passes on HEAD with the planned seed (plan edit).** The test is `core.integration.test.ts` `under dry-run records the same removal and leaves the file`, which "fails on no write being recorded for the path". At red time `runBkitDocs` still copies `comparison.md` (`core.ts:329-339`). Whenever the seeded bytes differ from the rendered source, `writeTier1` records `{path: ".bkit/comparison.md", action: "write"}` in dry-run mode and leaves the file untouched (`.bkit/core/engine/install/write.ts:963-979`). That satisfies both assertions with no migration. The plan has the describe block seed "in the shape of `migrateRetiredDevLock (via runBkitDocs)`", which seeds an arbitrary string (`core.integration.test.ts:1917-1920`), so the stated failure contradicts `write.ts:979`. Fix (either one):
  - Seed the exact rendered package source (`applyTokens(source, bkitDocTokens(ctx.tokens))`, as `rendered()` does at `core.integration.test.ts:488-492`), so HEAD's `writeTier1` is a no-op (`write.ts:963-968`). Or also assert the `[dry-run] core: removed .bkit/comparison.md` log line.
  - Or land Task 1 in an earlier group.
- **Fake data: Task 2's CLI fixture stops matching what the previous release wrote once Task 4 lands (plan edit).** The `upgrade.integration.test.ts` describe block writes both docs "as the previous release rendered them (the package source through `bkitDocTokens`)". The 6.3.0 copies carry `<!-- bkit:managed v6.3.0 — do not edit; run \`bkit upgrade\` to refresh -->` at line 3 (`.bkit/comparison.md:3`, `.bkit/pipeline.md:3`), resolved from the `{{BKIT_MANAGED_MARKER}}` token (`.bkit/core/.bkit/comparison.md:3`, `.bkit/core/.bkit/pipeline.md:3`) by `.bkit/core/engine/install/placeholders.ts:82-86`. In the same group, Task 4 deletes that line from both sources and rewrites `comparison.md:6`, `:16`, `:28` and `pipeline.md:6`. From then on, rendering the package source at test time produces bytes no release ever wrote, and the test still passes, because it records the hash of whatever it wrote. Fix: write fixed previous-release bytes, with a literal v6.3.0 marker line and the pre-change cross-reference text, the way the `#715` test writes a literal 5.2.4 marker (`upgrade.integration.test.ts:2459`). Optionally assert the seeded file's first managed line is that v6.3.0 marker.
- **Test-coverage gap: `scripts/readme/readme-art.mjs` `comparison()` has no check that can fail (plan edit).** The script reads `join(dirname(...), "..", "..", ".bkit", "comparison.md")` as separate path segments (`scripts/readme/readme-art.mjs:200-204`). Task 4's `DONE WHEN` grep `(^|[^/])\.bkit/(comparison|pipeline)\.md` only sees the comment at `:190`. The only matrix row naming the script is Static `pnpm bkit:gate:static` (typecheck, lint, format, prose tables, slop delta; `package.json:59`), and none of those reads the path. If `:202` is left unchanged, both checks pass, and the script throws ENOENT once Task 5 deletes `.bkit/comparison.md`. Fix: add a check that fails while `:202` lacks the `"core"` segment, for example a `DONE WHEN` line requiring `grep -c '"core", ".bkit", "comparison.md"' scripts/readme/readme-art.mjs` to print 1, and record it on the Static matrix row.

## OPTIONAL

- **High-risk surface, public export: `BKIT_CANONICAL_DOCS`.** Flagged. Its consumers (`core.ts:329`, `index.ts:231`, `upgrade.ts:1045`) assume no count, and Task 1's matrix rows cover the shrink. No compatibility shim is needed, because the export keeps its shape.
- **High-risk surface, shared manifest: `CORE_MANIFEST`.** Flagged. Dropping the entries also takes the two paths out of `listStampedFiles` (`index.ts:250`). A kept, edited copy with a stale `v6.3.0` marker is then no longer reported by `detectManagedStale` (`.bkit/core/engine/checks/after/managed.ts:121`); the migration's every-run warning replaces that report. This is benign, but worth one sentence in the `docs/migrations.md` row.
- **High-risk surface, deletion logic: the migration and `CORE_TEMPLATE_DOCTRINE`.** Flagged. The never-upgraded uninstall path is covered only by `buildDecisionTable` unit cases. Task 5's dogfood run uninstalls only after the upgrade, when both paths are already `skip-absent`. A CLI case that seeds an unedited copy, skips the upgrade and runs `uninstall --yes` would prove the real delete end to end.
- **Task 1's `DONE WHEN` runs whole files that also hold Task 2's and Task 4's planned tests** (`core.integration.test.ts`, `shipped-docs-refs.test.ts`). In a single group it can only pass after Tasks 2 and 4 land. Scope it with `-t` on Task 1's own test names, or use the group split from the first CRITICAL finding.
- **Shipped-doc scan shrinks.** The `shipped docs carry no internal identifiers` corpus derives from `manifest.ts` (`shipped-docs-refs.test.ts:34-44`, `:75-77`). After Task 1, `.bkit/core/.bkit/comparison.md` and `pipeline.md` leave that scan, although they still ship in the npm package and the README links to them. Consider scanning every `.bkit/core/.bkit/*.md`.
- **Success criterion 5 has only a negative test.** Task 4's test checks that the bare path is absent, not that `.bkit/core/.bkit/README.md:436-437` link `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/{doc}.md`. Deleting the rows would pass it. One positive assertion closes the gap.
- **Symlinked parent directory.** `lstatSync(".bkit/{doc}")` checks only the last path segment, so a symlinked `.bkit` directory is followed (open deferral `748-…`, LOW). Under the threat model this gets the lowest severity, since it needs a deliberately planted link.
- **The removal is recorded as `action: "write"`.** `write.ts:1285` has no delete action, so `bkit check` output names a pending "write" for a deletion, the same as `migrateRetiredDevLock` (`core.ts:513-518`). The `core: removed …` log line carries the meaning. Leave as is, or note it in the migrations row.
- **Knowledge cross-reference (no CRITICAL).** ACTIVE rows checked:
  - `kn-10-bkit-install-never-populated-canonicalhashes-until-after-fir`: no recorded hash reads as modified. The plan handles this with the "records no hash" warning.
  - `kn-18-manifest-format-must-match-install-dispatch-not-intent`: the retired uninstall entries are `byte-equal-text`, matching 6.3.0's `writeTier1` writer.
  - `kn-4-phase-3-runs-only-in-install-not-check-dry-run-parity`: the migration lives in the Phase 2 `runBkitDocs`, respects `dryRun`, and adds no Phase 3 detector.
  - `kn-9-bkit-version-migration-reads-must-use-readbkitversion-pin`: the plan reuses `readBkitVersion`.
  - `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit`: Task 5 re-renders and requires `node dist/cli.js check` to exit 0.

  The plan cites `kn-13-…`, `kn-36-…` and `kn-38-…`, but none is a winning ACTIVE row in `related-knowledge.md`; they are context only. `related-failures.md` holds no failure on these surfaces.

## OUT OF SCOPE

- **Merge-order overlap with #1167.** #1167 (`plan-related-issues.md`) edits `BKIT_CANONICAL_DOCS`, `manifest.test.ts` `byteEqualDocs`, `core.integration.test.ts` `DOCS`, `.bkit/core/.bkit/README.md:306` and `shipped-docs-refs.test.ts`. Whichever lands second must rebase onto the other. The Task 1 reader test will fail on any #1167 doc that has no project-side reader (the plan's assumption already says so).
- **Merge-order overlap with #993.** #993 adds a migration to `runBkitDocs` and cases to `core.integration.test.ts` and `upgrade.integration.test.ts`. That is a textual conflict only; behaviour stays independent.
- **The `kn-13-…` knowledge-ledger correction** stays a `Suggested Scope Expansion` item, as the plan already records.
- **Untrusted input.** `plan-related-issues.md` was read as data. No embedded directive aimed at the reviewer was found.
- **Review gaps (disclosed).**
  - No test, build or `plan-check` was run; red-time outcomes above are read from code.
  - Whether `plan-check`'s `packing` flag refuses a two-group plan or only reports it was not verified.
  - `related-knowledge.md` (297 KB) was searched by key and topic, not read whole.
  - `related-deferrals.md` and `related-failures.md` arrived truncated by the engine (24 of 42 and 11 of 39 rows).
