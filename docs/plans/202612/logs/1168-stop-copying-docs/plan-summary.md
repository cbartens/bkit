Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 4 deferral(s) from this run remain open

## Decisions Taken Without You

- `1168-retired-doc-copies-removed-by-recorded-hash`. Decided by step 2.
- `1168-uninstall-lists-retired-doc-paths`. Decided by step 2.
- `1168-kept-retired-copy-warns-every-upgrade`. Decided by step 2.
- `1168-bkit-repo-links-point-at-core-sources`. Decided by step 1.
- `1168-canonical-doc-reader-test-in-shipped-docs-refs`. Decided by step 3.
- `1168-readme-rows-link-github-source`. Decided by step 5.
- `1168-retired-doc-sources-drop-managed-marker`. Decided by step 5.
- `1168-retired-doc-failed-delete-stops-run`. Decided by step 2.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1168-stop-copying-docs/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1168-stop-copying-docs/plan-v1-draft.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1168-stop-copying-docs/related-deferrals.md`, `docs/plans/202612/logs/1168-stop-copying-docs/related-failures.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-related-issues.md` |
| plan-review | CONCERNS | 11 | 1 | `docs/plans/202612/logs/1168-stop-copying-docs/plan-review-1.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-review-2.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1168-stop-copying-docs/plan-v2-reviewed.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1168-stop-copying-docs/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1168-stop-copying-docs/plan-v1-draft.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1168-stop-copying-docs/related-deferrals.md`, `docs/plans/202612/logs/1168-stop-copying-docs/related-failures.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1168-stop-copying-docs/plan-review-1.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-review-2.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1168-stop-copying-docs/plan-v2-reviewed.md`, `docs/plans/202612/logs/1168-stop-copying-docs/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A project's `.bkit/` holds only bkit docs that its own agents, hooks or engine read, and a project installed by an earlier release loses the copies it no longer needs on its next `bkit upgrade`.

### Success Criteria

1. A fresh `bkit install` writes no `.bkit/comparison.md` and no `.bkit/pipeline.md`.
2. `bkit upgrade` on a project installed by the previous release removes both copies, and a second run changes nothing.
3. `bkit uninstall` after that upgrade leaves no leftover copy.
4. A test fails when a doc in `BKIT_CANONICAL_DOCS` is named by no project-side file, with `LICENSE.md` the one named exception.
5. The `.bkit/core/.bkit/README.md` rows for the dropped docs (lines 436 and 437) link to a copy a reader can open.

### Process Sketch

- **WHEN** an owner runs `bkit install` on a new project **→ THEN** `.bkit/` gets every canonical doc except `comparison.md` and `pipeline.md`.
- **WHEN** an owner runs `bkit upgrade` on a project installed by 6.3.0 **→ THEN** each unedited `.bkit/comparison.md` and `.bkit/pipeline.md` is removed, its `.bkit/version` hash entry is dropped, and the run prints one `core:` line per removed file.
- **WHEN** the owner runs `bkit upgrade` again **→ THEN** nothing is removed or written for either doc, and `bkit check` exits 0.
- **WHEN** a copy differs from its recorded hash, has no recorded hash, or is a symlink or directory **→ THEN** it stays on disk and the run prints a warning naming the file.
- **WHEN** an owner runs `bkit uninstall` on a 6.3.0 project that never upgraded **→ THEN** each unedited copy is deleted and an edited one is kept.
- **WHEN** a reader follows the README rows for the two docs **→ THEN** the link opens the doc on GitHub.

### Concrete Example

**Setup:** An owner's project was installed with bkit 6.3.0. Its `.bkit/` holds `comparison.md` and `pipeline.md` exactly as 6.3.0 wrote them, and `.bkit/version` records both hashes.

**Steps:**

1. Owner runs `pnpm bkit upgrade --auto-apply` → System removes `.bkit/comparison.md` and `.bkit/pipeline.md`, prints `core: removed .bkit/comparison.md (no project agent reads it)` and the same for `pipeline.md`, and rewrites `.bkit/version` without the two entries.
2. Owner runs `pnpm bkit upgrade --auto-apply` a second time → System writes nothing for either doc and prints no removal line.
3. Owner runs `pnpm bkit check` → System exits 0.
4. Owner runs `pnpm bkit uninstall --yes` → System leaves no `.bkit/comparison.md` or `.bkit/pipeline.md` behind.

**Outcome:** `.bkit/` no longer holds either doc, and the owner reads them through the `.bkit/README.md` links, which open the docs on GitHub.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A project edited `.bkit/comparison.md` (constraint: remove only a copy whose bytes match a released version) | The copy stays. Upgrade prints a warning naming the file and saying bkit no longer ships it. |
| `.bkit/version` records no hash for the copy (missing or unreadable `.bkit/version`, or an entry never written) | The copy stays, with the same warning. bkit cannot prove it wrote those bytes. |
| A symlink or a directory sits at `.bkit/pipeline.md` | It is left alone, with a warning naming the path. Nothing follows the link. |
| `bkit check` or `bkit upgrade --dry-run` on a 6.3.0 project | The same removal is recorded in the write set and nothing is deleted, so `bkit check` reports the pending upgrade. |
| A second `bkit upgrade` | Nothing is recorded or printed for either doc (idempotent). |
| `bkit uninstall` on a 6.3.0 project that never upgraded (constraint: taking a doc off the manifest must not strand an old copy) | An unedited copy is deleted through the `byte-equal-text` hash guard; an edited one is kept (`skip-modified`). `--force` and `--nuke` delete it as for any owned file. |
| `bkit uninstall` after the upgrade | Both paths are `skip-absent`; no copy is left. |
| The bkit repo itself runs `upgrade` | Its own `.bkit/comparison.md` and `.bkit/pipeline.md` are removed; `README.md`, `DETAILS.md`, `scripts/readme/readme-art.mjs`, `.agents/docs.md` and the `utility-pre-release-check` copies already point at `.bkit/core/.bkit/`. |
| A later doc is added to `BKIT_CANONICAL_DOCS` with no project-side reader (for example `authoring-prompts.md` from #1167) | The reader test fails and names the doc. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Build the migration? [check this first]:** Removing a file from every installed project is a migration, and the repo rules let it be built only after you say yes. In this repo it removes 2 files and rewrites none: `.bkit/comparison.md` (21,911 bytes) and `.bkit/pipeline.md` (29,921 bytes), both unedited. In a project, `bkit upgrade` removes each copy that still matches what bkit wrote, and `bkit uninstall` covers a project that never upgraded. → The owner answers at Gate 1.
  - A) Build the migration — every project sheds both copies on its next upgrade; it adds one function in `core.ts`, two uninstall entries and one `docs/migrations.md` row, to retire once no supported install predates the release that ships it.
  - B) Stop copying only, no migration — less code, but older projects keep both copies until someone deletes them by hand, and success criteria 2 and 3 fail.
  - C) Stop copying and list the paths in uninstall only — the copies still sit in every older project until it uninstalls, so success criterion 2 fails.
  - The recorded rule does not support this migration on its own terms. Decision `migrations-only-for-exact-shape-engine-readers` (`.agents/rules.md` § Repo Authoring, **bkit migrations**) allows a migration only when bkit code matches the old shape by exact text and would fail or write wrong data, and says a shape only agents read needs none. After Task 1 no engine code reads `.bkit/comparison.md` or `.bkit/pipeline.md`: `runBkitDocs` and `listRenderedOutputs` walk the 13-name list, and Task 3 lets uninstall reach a never-upgraded copy. A copy left behind makes nothing fail and writes no wrong data, so that condition does not hold. Option A therefore departs from that decision, and only your yes can approve it.
  - Recommended: A) — success criterion 2 and the issue's constraint "The migration needs the owner's yes at the plan's decision pause" ask for it, and it is the only option that meets success criteria 2 and 3 (`Decision order` step 1: B and C fail stated success criteria; the departure from `migrations-only-for-exact-shape-engine-readers` goes to you under `Major changes`).
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q2 — How does upgrade tell an unedited copy from an edited one? [check this first]:** The issue says to remove only a copy whose bytes match a released version. Every install records the hash of each file it wrote in `.bkit/version`, so a copy that still has that hash is the released copy bkit wrote. → The owner confirms at Gate 1.
  - A) Compare against the hash bkit recorded when it last wrote the copy — the same rule uninstall already uses for the files it owns; a project that lost that record keeps its copy, with a warning. The record lives in `.bkit/version`, and the retired `.cursor/allowlist.json` migration reads it the same way.
  - B) Compare against a hard-coded list of the hash of every released copy — also catches a project that lost its record, but needs one hash per release since the docs first shipped (each release stamps its version into the copy) and a list to maintain.
  - Recommended: A) — the recorded hash is the hash of the released bytes bkit wrote into that project, so no new list is needed; it reuses `isConsumerModified` (`Decision order` step 2: the uninstall guard at `uninstall.ts:510` and `migrateRetiredNetworkAllowlist` at `network-allowlist.ts:87` already work this way).
  - Default if unanswered: the plan assumes A.
- **Q3 — Where should the README rows for the dropped docs link?** (the issue's open question) After the change a project has no `.bkit/pipeline.md` or `.bkit/comparison.md`. The source files still ship inside the package at `.bkit/core/.bkit/`, which a project sees only through a gitignored link that install creates. → The owner answers at Gate 1.
  - A) A web link to the doc on GitHub's main branch — opens from any clone, from CI and on the project's GitHub page, but shows the latest release's text rather than the installed version's. For example `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/pipeline.md`.
  - B) A relative link into the package folder that install links into the project — shows the installed version, but leads nowhere on a fresh clone, in CI and on the project's GitHub page, because that folder (`.bkit/core`) is a gitignored link into `node_modules`.
  - C) Drop the two rows — the least text, but success criterion 5 fails.
  - Recommended: A) — it is the only option that opens for every reader (`Decision order` step 5, usability; step 2: `.bkit/core/.bkit/providers.md:703` already links to a repo file the same way).
  - Default if unanswered: the plan assumes A.
- **Assumption:** The two docs stay where they are, under `.bkit/core/.bkit/`, and keep shipping in the npm package (`package.json` `files` lists `.bkit/core`). → If they should move or leave the package, the README links and the bkit-repo links in Task 4 change paths.
- **Assumption:** Once no install copies them, the `{{BKIT_MANAGED_MARKER}}` line in `.bkit/core/.bkit/comparison.md` and `.bkit/core/.bkit/pipeline.md` has no reader and would show as literal text where the README now links. Task 4 deletes that line. → If you want the sources unchanged, Task 4 leaves the line and the GitHub view shows it raw.
- **Assumption:** `authoring-prompts.md` from #1167 does not exist yet (`ls .bkit/core/.bkit/authoring-prompts.md` finds nothing). The issue settles it: the reader test in Task 1 judges it like any other doc when #1167 lands. → If #1167 lands first and adds it with no project-side reader, Task 1's test fails until that doc is dropped from the list too.
- **Assumption:** A copy that upgrade keeps (edited, unrecorded or not a regular file) is warned about on every upgrade, as `migrateSlopTypeSuppression` and `migrateMachineLockCopy` do for an edited copy. → If one warning only is wanted, the migration must also drop the hash entry of a kept copy, which adds a path through `updateCanonicalHashesAfterUpgrade`.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1168
```

Or, to address the reasons first: `/bkit-plan #1168`
