<!-- bkit:anchor
baseSha: 028a97089c9bfe87fbcfb2003ff0e20e8aab2b8e
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->
Verdict: CONCERNS
<!-- verdict:end -->

# Stop copying agent-unread docs into projects Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

`bkit install` and `bkit upgrade` copy every doc in `BKIT_CANONICAL_DOCS` (`.bkit/core/engine/install/modules/core.ts:273`, 15 docs) into each project's `.bkit/`. Two of them, `comparison.md` and `pipeline.md`, are written for people evaluating bkit, and nothing a project's agents, hooks or engine read names them. Each copy costs the project disk space, upgrade diff noise and search hits an agent can land on.

**Evidence re-measured on this worktree (HEAD `10a4974f4`):** for each canonical doc, `git grep -l -F ".bkit/{doc}.md"` across `.bkit/core` (outside `.bkit/core/.bkit/`), `.bkit/shared` and `.bkit/templates`, leaving out `*.test.ts`, `*.test.mjs`, fixtures, snapshots, `manifest.ts` and `core.ts`, finds 0 files for `comparison.md`, `pipeline.md` and `LICENSE.md`, and at least 2 for every other doc (`authoring` 65, `cloud` 8, `cli` 5, `install` 3, `jsonl` 41, `providers` 23, `prompts` 13, `router` 2, `templates` 41, `trackers` 22, `workflows` 17, `README` 5). `LICENSE.md` stays because the MIT notice must travel with the copied text.

**What the change does:**

1. Drops `comparison.md` and `pipeline.md` from `BKIT_CANONICAL_DOCS` and from `CORE_MANIFEST` (`.bkit/core/engine/install/manifest.ts:147`, `:153`), so a fresh install writes neither.
2. Adds an upgrade migration in `runBkitDocs`: a copy is removed only while it still matches the hash `.bkit/version` recorded when bkit last wrote it.
3. Lists the two retired paths in uninstall's `CORE_TEMPLATE_DOCTRINE` (`.bkit/core/engine/commands/install/uninstall.ts:385`), so a project uninstalled before it ever upgrades is not left with a stranded copy.
4. Adds a test that fails when a canonical doc has no project-side reader, with `LICENSE.md` the one named exception.
5. Points the `.bkit/core/.bkit/README.md` rows for the two docs (lines 436 and 437, and the doc set on line 306) at a copy a reader can open.

**This is a bkit migration** (`.agents/rules.md` § Repo Authoring, **bkit migrations**): it removes files from every installed project. It is built ONLY after the owner confirms it at the plan's decision pause (Q1). **Measured from disk in this repo:** the migration would remove 2 files and rewrite 0. The 2 files are `.bkit/comparison.md` (21,911 bytes, sha256 `b4592c68…`) and `.bkit/pipeline.md` (29,921 bytes, sha256 `cc04369a…`); each equals the hash `.bkit/version` records for it (lines 208 and 232), in this worktree and in the main checkout. `.bkit/version` then drops those two `canonicalHashes` entries through the normal hash merge (`mergeCanonicalHashes` prunes paths gone from disk), which is not a migration rewrite.

**bkit-repo follow-through.** The bkit repo itself links to its own installed copies, and the migration removes them on the next `upgrade` here. These links are repointed to the tracked sources under `.bkit/core/.bkit/`: `README.md` (2 links), `DETAILS.md` (25 links on 19 lines), `scripts/readme/readme-art.mjs` (the file it reads), the `.agents/docs.md` `Project Documents` rows (lines 77 and 78) and the three hand-authored `utility-pre-release-check` copies (`.claude/agents/*.md`, `.codex/agents/*.toml`, `.opencode/agents/*.md`). Without them, the package page links and the README art script break.

**Related Issues:**

- #1168 — Stop copying docs no project agent reads into every project (OPEN) — https://github.com/cbartens/bkit/issues/1168
- #1163 — Agents load whole reference docs to read one section (OPEN) — https://github.com/cbartens/bkit/issues/1163
- #1167 — Split authoring.md so a doc edit loads only the doc rules (OPEN) — https://github.com/cbartens/bkit/issues/1167. Merge order: it also edits `BKIT_CANONICAL_DOCS`, `byteEqualDocs` in `manifest.test.ts`, `DOCS` in `core.integration.test.ts`, `.bkit/core/.bkit/README.md:306` and `shipped-docs-refs.test.ts`; whichever lands second rebases onto the other.
- #1145 — Rename the outbox's shared folders to short, grouped names (OPEN) — https://github.com/cbartens/bkit/issues/1145. Merge order: it adds a migration to `runBkitDocs` next to `migrateRetiredDevLock`, cases in `core.integration.test.ts` and a `docs/migrations.md` row, the same surfaces Task 2 edits; neither blocks the other, and whichever lands second resolves the textual conflict.
- #993 — Pre-push hook: six review findings from the 922 and 923 builds (OPEN) — https://github.com/cbartens/bkit/issues/993. Merge order: it adds a migration to `runBkitDocs` and cases to `core.integration.test.ts` and `upgrade.integration.test.ts`; the conflict is textual only.
- #1012 — Project goals audit (OPEN) — https://github.com/cbartens/bkit/issues/1012
- #1100 — Area: Agent prompts, context and skills (OPEN) — https://github.com/cbartens/bkit/issues/1100
- #1185 — Migrations review (OPEN) — https://github.com/cbartens/bkit/issues/1185

---

## 👤 ⚠️ Acceptance Scenario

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

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has: Static, Unit or Integration. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Every `BKIT_CANONICAL_DOCS` doc except `LICENSE.md` is named as `.bkit/{doc}.md` by a project-side file | Unit | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | 1 |
| The core manifest lists no `.bkit/comparison.md` and no `.bkit/pipeline.md` | Unit | `.bkit/core/engine/install/manifest.test.ts` | 1 |
| A fresh install writes no `.bkit/comparison.md` and no `.bkit/pipeline.md`, and still writes every other canonical doc | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| Upgrade removes an unedited copy whose hash `.bkit/version` records, records the removal in the write set and prints one `core: removed` line naming it | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| A dry run on a copy seeded with the exact rendered package source records the same removal, prints the `[dry-run] core: removed` line and leaves the file | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| An edited copy stays, with a warning naming the file; a second run keeps it, warns again and records no write | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| A copy with no recorded hash stays, with a warning naming the file | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| A copy stays, with the same warning, when `.bkit/version` is unreadable (malformed JSON) | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| A symlink or directory at the path stays, with a warning naming it | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| A second run removes and records nothing | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| Through the CLI, on a project seeded with fixed 6.3.0 bytes (a literal `v6.3.0` managed marker line and the pre-change cross-reference text) and their recorded hashes, `check` exits 1 naming both paths, `upgrade` removes both copies and their hash entries, a second `upgrade` changes nothing, `check` exits 0, and `uninstall` leaves no copy | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 2 |
| Uninstall on a never-upgraded project deletes an unedited retired copy, for every path in `RETIRED_BKIT_DOCS` | Unit | `.bkit/core/engine/commands/install/uninstall.test.ts` | 3 |
| Uninstall on a never-upgraded project keeps an edited retired copy (`skip-modified`), for every path in `RETIRED_BKIT_DOCS` | Unit | `.bkit/core/engine/commands/install/uninstall.test.ts` | 3 |
| Uninstall with `--force`, and with `--nuke`, deletes an edited retired copy | Unit | `.bkit/core/engine/commands/install/uninstall.test.ts` | 3 |
| Through the CLI, `uninstall --yes` on a never-upgraded project deletes an unedited retired copy and keeps an edited one | Integration | `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | 3 |
| No `.md` file in the package payload (`.bkit/core`, `.bkit/shared`, `.bkit/templates`) names `.bkit/{doc}.md`, not preceded by `/`, for `comparison.md`, `pipeline.md` or any other `.bkit/core/.bkit/` doc that install does not copy | Unit | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | 4 |
| The `.bkit/core/.bkit/README.md` rows for `pipeline.md` and `comparison.md` link `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/{doc}.md`, and each linked path exists in the repo | Unit | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | 4 |
| The edited docs, README art script and agent copies pass prose, format and table checks, and `scripts/readme/readme-art.mjs` reads `.bkit/core/.bkit/comparison.md` | Static | `.bkit/core/.bkit/README.md`, `README.md`, `DETAILS.md`, `scripts/readme/readme-art.mjs` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes (what an owner of a project sees):**

- `bkit install` stops writing `.bkit/comparison.md` and `.bkit/pipeline.md`, and `bkit upgrade` deletes the unedited copies an earlier release wrote. In this repo that is 2 files removed and 0 rewritten (Q1).
- On a project installed by an earlier release, `bkit check` exits 1 and lists the two pending removals until the project runs `bkit upgrade`, as it does for every other pending migration.
- The `.bkit/README.md` rows for the two docs link to GitHub instead of naming a local path (Q3).
- `BKIT_CANONICAL_DOCS` shrinks from 15 to 13 names. Its only readers are `runBkitDocs` (`core.ts:317`) and `listRenderedOutputs` (`modules/index.ts:229`); neither assumes a count.

**Naming review:**

<!-- prettier-ignore -->
| Name | Kind | Where |
| --- | --- | --- |
| `RETIRED_BKIT_DOCS` | exported `const` (`readonly ["comparison.md", "pipeline.md"]`) | `.bkit/core/engine/install/modules/core.ts`; read by uninstall |
| `migrateRetiredDocs` | function `(dryRun, ws, logPrefix) => void`, same shape as `migrateRetiredDevLock` | `.bkit/core/engine/install/modules/core.ts` |
| Unread reference docs removed | `docs/migrations.md` row title | `docs/migrations.md` § Migrations |

**Sensitive-file changes:**

- `.claude/agents/utility-pre-release-check.md:95`, `.codex/agents/utility-pre-release-check.toml:82` and `.opencode/agents/utility-pre-release-check.md:93` — the release-check agent's instruction to compare the subagent catalog against `.bkit/pipeline.md` names `.bkit/core/.bkit/pipeline.md` instead. One path per file; no other change. Listed here because the agent runs a release check.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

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

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach — drop the two names from `BKIT_CANONICAL_DOCS` and `CORE_MANIFEST` only.** There is no source design; the issue's success criteria are the owner's stated choice and they settle the size. This approach meets criterion 1 only. It leaves both copies in every older project (criterion 2 fails), strands them on uninstall because the manifest no longer lists them (criterion 3 fails), adds no reader test (criterion 4 fails) and leaves the README rows pointing at files a project no longer has (criterion 5 fails). The plan does not take it (`Decision order` step 1: it fails stated success criteria). Q1 B and C are its variants.
2. **Hard-coded released-hash list instead of the recorded hash (Q2 B).** Rejected as the default (`Decision order` step 2: the uninstall guard and `migrateRetiredNetworkAllowlist` decide by `canonicalHashes`). It would also need one hash per release since the docs first shipped, because each release stamps its version into the copy's managed marker line.
3. **A generic retired-owned-files mechanism** (a table of retired paths that upgrade and uninstall both walk). Rejected (`Decision order` step 5, maintainability): two paths do not justify a new mechanism, and the superseded `RETIRED_OWNED_FILES` module was deleted once (`kn-36-tier-3-seed-or-print-upgrade-reach-gap-deleting-bkit-mode`). The plan keeps one exported list, `RETIRED_BKIT_DOCS`, read by the migration and by uninstall.
4. **Show the warning for a kept copy once** by dropping its hash entry. Rejected for now (`Decision order` step 2: `migrateSlopTypeSuppression` and `migrateMachineLockCopy` warn on every run); recorded as an assumption so the owner can ask for it.
5. **Exclude the bkit repo from the migration** so its own `.bkit/comparison.md` and `.bkit/pipeline.md` stay. Rejected (`Decision order` step 5, maintainability): the repo would keep a second, unread copy of each doc that the dogfood upgrade treats differently from every project. The plan repoints the repo's links instead.
6. **Move the two docs out of `.bkit/core/.bkit/` (for example to `docs/`) or out of the package.** Not taken (`Scope discipline`): the issue asks only to stop copying them; they still ship in the package and the README links to them there.
7. **Future phase:** shrinking the docs agents do read is the parent issue's work (#1163), recorded in `Out of Scope`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Not in scope: shrinking docs that project agents do read, such as `workflows.md` (427,520 bytes). | `Exempt`: the issue's Constraints and non-goals declare it out of scope; stopping the two unread copies meets the Outcome without it. Deferral row `1168-shrink-agent-read-reference-docs` (`scope-declared`). | #1163 — Agents load whole reference docs to read one section |
| Correcting `kn-13-canonicalhashes-vs-tier3hashes-distinct-purposes-shar` to match `uninstall.ts:510`, which uses `canonicalHashes` for the uninstall hash guard. | `Exempt`: a knowledge-ledger correction, not runbook work (`Suggested Scope Expansion` of the draft plan; all three plan reviews list it out of scope). The plan follows the code. Deferral row `1168-correct-kn-13-canonical-hashes-uninstall` (`scope-declared`). | `@bkit-utility-update-knowledge`, `docs/knowledge.jsonl` |
| Moving `comparison.md` and `pipeline.md` out of `.bkit/core/.bkit/` or out of the npm package. | `Exempt`: the issue asks only to stop copying them (`Alternative Approaches & Recommendations` item 6). Deferral row `1168-move-retired-reference-docs-out-of-package` (`scope-declared`). | A separate issue, if the owner wants the docs moved |
| A link-resolution check for the human-facing docs (`README.md`, `DETAILS.md`), covering relative links and their anchors. | `Exempt`: a new repo-wide check with its own design (which files, anchor slug rules, which gate runs it); this plan checks only the links it rewrites, in Task 4's `DONE WHEN`. Deferral row `1168-human-doc-link-resolution-check` (`own-cycle`). | Its own issue |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Judge every migration and list retirement candidates | #1185 — Migrations review | `docs/migrations.md`; the new row joins the set that review judges | Keep separate; the new row names its release range (`up to 6.3.x`) so that review can retire it. |
| Split `authoring.md` and decide whether `authoring-prompts.md` is copied | #1167 — Split authoring.md so a doc edit loads only the doc rules | `BKIT_CANONICAL_DOCS`, the Task 1 reader test | Keep separate; the reader test decides that doc when #1167 lands. |
| Section-level loading of the docs agents do read | #1163 — Agents load whole reference docs to read one section | `.bkit/*.md` reference docs | Keep deferred (`1168-shrink-agent-read-reference-docs`). |
| Rename the outbox's shared folders to short, grouped names | #1145 — Rename the outbox's shared folders to short, grouped names | `runBkitDocs` (a migration next to `migrateRetiredDevLock`), `core.integration.test.ts`, `docs/migrations.md` | Keep separate; whichever lands second resolves the textual conflict (`Related Issues`). |
| Pre-push hook review findings | #993 — Pre-push hook: six review findings from the 922 and 923 builds | `runBkitDocs` (a `migratePrePushCopy` migration), `core.integration.test.ts`, `upgrade.integration.test.ts` | Keep separate; the conflict is textual only. |
| Upgrade leaves stale symlinked mirror entries | Deferral `1053-upgrade-leaves-stale-challenge-low-bkit-core-engine-install-modules-index-ts-202` (OPEN) | `listRenderedOutputs`, which Task 1's list change feeds | Keep separate: it concerns symlinked mirror entries, not canonical docs. |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The one new behaviour that deletes files is bounded: it acts on two fixed paths under `.bkit/`, deletes only a regular file (`lstat`, never following a symlink) whose sha256 equals the hash bkit recorded for that path, and leaves everything else with a warning. `--force` and `--nuke` on uninstall behave as they already do for every owned file. `lstat` checks only the last path segment, so a symlinked `.bkit` directory is followed, as for every other `.bkit/` write; that case needs a deliberately planted link, so it takes the lowest severity under the threat model and stays with the open deferral `748-brand-every-consumer-challenge-low-bkit-core-engine-install-modules-core-ts-941` (the same linked-parent gap in other upgrade migrations).

- [ ] **New API Route** — not applicable.
- [ ] **New DB Table/Column** — not applicable.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — not applicable; the only input is the project's own `.bkit/version`, read through the existing `readBkitVersion`.
- [ ] **PII** — not applicable; log lines name only the two fixed paths.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` are untouched.
- [ ] **Dependency Versions:** Node `v24.22.0` (engines `>=24`) and pnpm `10.34.9` match `packageManager`. `pnpm bkit:deps:outdated` lists dev-only updates (`vitest` 5.1.0 → 5.1.2, `@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint`, `prettier` 3.9.10 → 3.10.2, `lint-staged` 17.6.0 → 17.7.0, `@types/node` 24 → 26, `vite` 6 → 8) and `cross-spawn` 7.1.2 → 8.0.0. None blocks this change: it uses only `node:fs`, `node:path` and existing engine helpers.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** every file the runbook names was opened in this worktree. No user detail is missing.
- [ ] **Project Context:** `docs/knowledge.jsonl` rows read: `kn-36-tier-3-seed-or-print-upgrade-reach-gap-deleting-bkit-mode` (SUPERSEDED; its rule — delete a dropped owned file while it matches its `canonicalHashes` entry, else keep it with an advisory — is the rule this plan reuses), `kn-10-bkit-install-never-populated-canonicalhashes-until-after-fir` (a path with no recorded hash reads as consumer-modified), `kn-38-orphan-cleanup-must-be-gated-on-replacement-presence` (does not apply: these docs have no replacement file in the project) and `kn-13-canonicalhashes-vs-tier3hashes-distinct-purposes-shar` (its advice not to use `canonicalHashes` for uninstall is contradicted by current code at `uninstall.ts:510`; the code wins). `docs/decisions.jsonl` holds no row about the canonical doc set, `comparison.md` or `pipeline.md`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed in `Documentation Consultation`; the test tiers follow `docs/testing.md`.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no credential or env var.
- [ ] **Schema State:** not triggered — no database.
- [ ] **Architecture & UI:** the install module layout matches `docs/architecture.md` § Package boundaries and § Install Lifecycle; no UI.
- [ ] **Observability:** the new removal and warning lines use the install-side `logPrefix` and the `core:` tag every other `runBkitDocs` migration prints (`docs/observability.md` § Log Format).
- [ ] **Deployments & Setup:** not triggered — no CI, release or local-setup change; `CHANGELOG.md` is written at release time (`docs/deployments.md` § Release path).
- [ ] **Notifications:** not triggered.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

The `.agents/docs.md` index was read in full. Its `Project Documents` block lists `.bkit/pipeline.md` and `.bkit/comparison.md` as humans-only rows (lines 77 and 78); Task 4 repoints them.

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — install payload and consumer layout | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § Install Lifecycle (Three Phases), § File placement | covered | None. The two docs stay in `.bkit/core/.bkit/`, which § File placement already owns. |
| technology | `docs/technology.md` | yes — TypeScript engine, Vitest | `docs/technology.md` § Stack, § Conventions (headings) | covered | None. |
| security | `docs/security.md` | yes, assessed — file deletion in a project | `docs/security.md` § Trust boundaries | covered | None. The migration deletes only a regular file whose bytes match the hash bkit recorded, never follows a symlink, and handles no secret or input. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Consumer-runtime parity rule | covered | None. Static, Unit and Integration are the tiers; @live, E2E, fresh-DB replay and Smoke are not applicable here. |
| migrations register | `docs/migrations.md` | yes — a new migration | `docs/migrations.md` rules box and § Migrations | covered | Task 2 adds one row. |
| observability | `docs/observability.md` | yes — new log lines | `docs/observability.md` § Log Format | covered | None. The lines follow the existing `core:` migration lines. |
| capabilities | `docs/capabilities.md` | yes — Improve over duplicate | `docs/capabilities.md` rules box; generated register | partial | It holds no row for doc copying or migrations. The graphify register may need `pnpm bkit:graph:refresh` after the engine edits (Verification Plan). |
| data-schema | `docs/data-schema.md` | no — no database | none | none | None. |
| design | `docs/design.md` | no — no UI; `scripts/readme/readme-art.mjs` only changes which file it reads | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI or release change | `docs/deployments.md` § Release path (headings) | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| noise | `docs/noise.md` | no — no signal downgrade | none | none | None. |
| authoring | `.bkit/authoring.md` | yes — edits to agent-read docs | `.bkit/authoring.md` § All Agent-Read Files and § Docs (named by the GateGuard advisory for this file) | covered | Tasks 2 and 4 carry a `READ` line for it. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

No database. The only stored state the change touches is the project's `.bkit/version` JSON file.

### Data Schema Usage

- **Input (Read):** `.bkit/version` `canonicalHashes[".bkit/comparison.md"]` and `canonicalHashes[".bkit/pipeline.md"]`, through `readBkitVersion` and `isConsumerModified` (`.bkit/core/engine/install/version-file.ts:133`).
- **Output (Write):** `.bkit/version` `canonicalHashes` loses both entries once the files are gone, through the existing `mergeCanonicalHashes` prune (`version-file.ts:172`). No new field.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Stop copying the two docs on install and upgrade | `.bkit/core/engine/install/modules/core.ts` | `git grep -n BKIT_CANONICAL_DOCS -- '*.ts'`; `git grep -l -E "(comparison\|pipeline)\.md"` | `BKIT_CANONICAL_DOCS` (`core.ts:273`), read by `runBkitDocs` and `listRenderedOutputs` (`modules/index.ts:231`) | EXTEND | Drop both names and restate the list's rule in its comment. |
| Keep the manifest in step with the copied set | `.bkit/core/engine/install/manifest.ts` | `git grep -n "comparison.md\|pipeline.md" -- .bkit/core/engine/install/manifest.ts` | `CORE_MANIFEST` entries at `manifest.ts:147` and `:153` | EXTEND | Delete both entries; fix the comment that says the docs are read package-side at runtime. |
| Remove unedited old copies on upgrade | `.bkit/core/engine/install/modules/core.ts` | `git grep -n "RETIRED_\|migrateRetired" -- .bkit/core/engine`; `git grep -n RETIRED_OWNED_FILES`; `isConsumerModified` references; `docs/migrations.md` rows; `docs/capabilities.md` | `migrateRetiredDevLock` (`core.ts:513`, deletes with no hash check), `migrateRetiredNetworkAllowlist` (`network-allowlist.ts:87`, deletes on a recorded path), `isConsumerModified` and `readBkitVersion` (`version-file.ts`); `RETIRED_OWNED_FILES` no longer exists | EXTEND | Add `RETIRED_BKIT_DOCS` and `migrateRetiredDocs` beside `migrateRetiredDevLock`, called from `runBkitDocs`, reusing `isConsumerModified` and `readBkitVersion`. |
| Remove old copies on uninstall without an upgrade first | `.bkit/core/engine/commands/install/uninstall.ts` | `git grep -n "CORE_TEMPLATE_DOCTRINE\|lite.md" -- .bkit/core/engine/commands/install` | `CORE_TEMPLATE_DOCTRINE` (`uninstall.ts:385`) already carries retired `.bkit/lite.md` and `.agents/shortcuts.md`; the `byte-equal-text` branch (`:484`) already applies the hash guard | EXTEND | Append one `byte-equal-text` entry per `RETIRED_BKIT_DOCS` name. |
| Reader test for every canonical doc | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | `ls .bkit/core/engine/audits/repo/`; `git grep -l BKIT_CANONICAL_DOCS -- '*.test.ts'` (none) | `shipped-docs-refs.test.ts` already scans shipped docs and has `REPO_ROOT` and `walkMarkdown` | EXTEND | Add a describe block that imports `BKIT_CANONICAL_DOCS`. |
| Test that no payload doc names an uncopied package doc | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | as above; `grep -o -h -E "\.bkit/[A-Za-z0-9_-]+\.md"` over the payload docs | same file | EXTEND | Second describe block in the same file. |
| Upgrade-path proof through the CLI | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | `git grep -n "retires a 5.2.4" -- '*.test.ts'` | `#715 — upgrade retires a 5.2.4 .bkit/lite.md` (`upgrade.integration.test.ts:2428`) spawns the CLI on a temp project | EXTEND | Add a describe block in the same shape. |
| Never-upgraded uninstall proof through the CLI | `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | `git grep -n "spawnSync(requireTsx()" -- .bkit/core/engine/commands/install/uninstall.integration.test.ts` | The file already spawns the CLI on temp projects (`:711`, `:888`) | EXTEND | Add one case in the same shape. |
| README rows a reader can open | `.bkit/core/.bkit/README.md` | `grep -n "pipeline.md\|comparison.md" .bkit/core/.bkit/README.md`; `grep -n "github.com/cbartens/bkit/blob" .bkit/core/.bkit/*.md` | Lines 306, 436 and 437; GitHub-link precedent at `providers.md:703` | EXTEND | Rewrite the three rows. |
| Migration register entry | `docs/migrations.md` | read the rules box and § Migrations | One row per migration | EXTEND | Add one row. |

## Architecture & Component Changes

Every row of `Reuse Inventory` is `EXTEND`; the plan creates no file.

**Ledger rows:** `1168-retired-doc-copies-removed-by-recorded-hash`, `1168-uninstall-lists-retired-doc-paths`, `1168-kept-retired-copy-warns-every-upgrade`, `1168-bkit-repo-links-point-at-core-sources`, `1168-canonical-doc-reader-test-in-shipped-docs-refs`, `1168-readme-rows-link-github-source`, `1168-retired-doc-sources-drop-managed-marker`, `1168-shrink-agent-read-reference-docs`, `1168-retired-doc-failed-delete-stops-run`, `1168-correct-kn-13-canonical-hashes-uninstall`, `1168-move-retired-reference-docs-out-of-package`, `1168-human-doc-link-resolution-check`

### Database Migrations

None.

### Install engine

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** the file exists (2,209 lines); `BKIT_CANONICAL_DOCS` at line 273, `runBkitDocs` at 317, `migrateRetiredDevLock` at 513.
- `BKIT_CANONICAL_DOCS` loses `comparison.md` and `pipeline.md` (13 entries left). Its comment states the rule: a doc is listed only when a project-side file names it, and `LICENSE.md` is listed because the MIT notice travels with the copied text. The claim that the docs are read package-side at runtime is removed (only `prompts.md` and `trackers.md` are).
- New exported `RETIRED_BKIT_DOCS = ["comparison.md", "pipeline.md"] as const`.
- New `migrateRetiredDocs(dryRun: boolean, ws: WriteSet, logPrefix: string): void`, called from `runBkitDocs` right after `migrateRetiredDevLock`. For each name, with `rel = path.join(".bkit", name)`:
  - `fs.lstatSync(rel, { throwIfNoEntry: false })` is absent → nothing.
  - Not a regular file (a symlink or a directory) → warning, nothing removed.
  - `readBkitVersion(".bkit/version")?.canonicalHashes[rel]` is undefined → warning, nothing removed.
  - `isConsumerModified(rel, rel, hashes)` is true → warning, nothing removed.
  - Otherwise: `fs.rmSync(rel)` unless `dryRun`; `ws.writes.push({ path: rel, action: "write" })` in both modes (dry-run parity, the shape `migrateRetiredDevLock` uses); `console.log(`${logPrefix} ${tag}core: removed ${rel} (no project agent reads it)`)`.
  - Warning text: `${logPrefix} ${tag}core: ${rel} left in place (<reason>); bkit no longer installs it — delete it, or keep it as your own file`, with `<reason>` one of `it differs from the copy bkit installed`, `.bkit/version records no hash for it`, `the path is not a regular file`. An unreadable `.bkit/version` (for example malformed JSON) reads as no recorded hash.
  - A failed `fs.rmSync` (for example `EACCES`) is not caught: it stops the run with the error naming the path, as `migrateRetiredDevLock` and every other `runBkitDocs` write do (`Decision order` step 2). This adds no code path, so no test of its own.
- The `runBkitDocs` header comment loses "Skipped in dogfood": the bkit repo's own installed copies are written and migrated like a project's.
- The `runCoreModule` comment above the `runBkitDocs` call (`core.ts:2037-2039`) stops listing `comparison` and `pipeline` among the copied docs.

#### [MODIFY] `.bkit/core/engine/install/manifest.ts`

- **Existence Check:** the file exists; the entries are at lines 147 and 153.
- `CORE_MANIFEST` loses the `.bkit/comparison.md` and `.bkit/pipeline.md` entries. The comment above the doc entries stops saying the docs are read from `.bkit/core/.bkit/` at runtime.

#### [MODIFY] `.bkit/core/engine/commands/install/uninstall.ts`

- **Existence Check:** the file exists; `CORE_TEMPLATE_DOCTRINE` at line 385; it already imports from `../../install/modules/core.js` (line 72).
- `CORE_TEMPLATE_DOCTRINE` gains `...RETIRED_BKIT_DOCS.map((name) => ({ path: `.bkit/${name}`, format: "byte-equal-text" as const, module: "core" as const }))`, with a comment naming them retired reference docs kept for an install never upgraded since. The block comment no longer says every entry is markered-text.

#### [MODIFY] `dist/`

- Rebuilt with `pnpm build` after the engine edits (`.agents/rules.md` § Repo Authoring, **Engine builds**).

### Docs and bkit-repo links

#### [MODIFY] `.bkit/core/.bkit/README.md`

- Line 306: the doc set reads `.bkit/{authoring,cli,cloud,install,jsonl,LICENSE,providers,prompts,router,templates,trackers,workflows,README}.md`.
- Lines 436 and 437: the File cell links the source on GitHub, for example ``[`pipeline.md`](https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/pipeline.md)``; the Purpose cell says the doc ships in the package and is not copied into `.bkit/`.

#### [MODIFY] `.bkit/core/.bkit/comparison.md` and `.bkit/core/.bkit/pipeline.md`

- Delete the `{{BKIT_MANAGED_MARKER}}` line and its blank line.
- `comparison.md` lines 6, 16 and 28 and `pipeline.md` line 6 name each other as `.bkit/core/.bkit/{doc}.md`; the relative link `(pipeline.md)` on line 28 stays.

#### [MODIFY] `docs/migrations.md`

- New row: **Unread reference docs removed** | `.bkit/core/engine/install/modules/core.ts` (`migrateRetiredDocs`, `RETIRED_BKIT_DOCS`, called by `runBkitDocs`); `.bkit/core/engine/commands/install/uninstall.ts` (`CORE_TEMPLATE_DOCTRINE`) | `.bkit/comparison.md` and `.bkit/pipeline.md` whose sha256 equals their `.bkit/version` `canonicalHashes` entry → deleted, recorded in the write set (dry run records the same and deletes nothing); the stale hash prunes on the same run. The write-set entry is `action: "write"`, as `WriteSet` has no delete action; the `core: removed` line names the deletion. An edited copy, a copy with no recorded hash and a symlink or directory stay with a warning naming the path on every run; with the paths off the manifest, `detectManagedStale` no longer reports a kept copy's stale marker, and that warning replaces it. Uninstall on an install never upgraded since deletes an unedited copy through the `byte-equal-text` hash guard. | up to 6.3.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts`; `.bkit/core/engine/commands/install/uninstall.test.ts`; `.bkit/core/engine/commands/install/uninstall.integration.test.ts`

#### [MODIFY] bkit-repo-only files

- `.agents/docs.md` (below `bkit:end`), lines 77 and 78: Doc cell `.bkit/core/.bkit/pipeline.md` and `.bkit/core/.bkit/comparison.md`.
- `README.md` (lines 17 and 123) and `DETAILS.md` (25 links on lines 17, 35, 39, 62, 66, 84, 85, 86, 88, 89, 102, 187, 208, 304, 581, 596, 611, 613 and 660): `.bkit/comparison.md` → `.bkit/core/.bkit/comparison.md`, `.bkit/pipeline.md` → `.bkit/core/.bkit/pipeline.md`, anchors kept. `DETAILS.md:499` names a different file (`…-compression-proxy-comparison.md`) and stays.
- `scripts/readme/readme-art.mjs` lines 190 and 202: read `.bkit/core/.bkit/comparison.md`.
- `.claude/agents/utility-pre-release-check.md:95`, `.codex/agents/utility-pre-release-check.toml:82`, `.opencode/agents/utility-pre-release-check.md:93`: `.bkit/pipeline.md` → `.bkit/core/.bkit/pipeline.md`. These three are hand-authored copies (`.bkit/core/.bkit/prompts.md:137`), not generated mirrors.

#### [DELETE] `.bkit/comparison.md` and `.bkit/pipeline.md` (the bkit repo's installed copies)

- Removed by running the migration through `pnpm tsx .bkit/core/engine/cli.ts upgrade` in Task 5, never by hand. The same run re-renders `.bkit/README.md` and drops both entries from `.bkit/version`.

### Tests

- [MODIFY] `.bkit/core/engine/install/manifest.test.ts`: `byteEqualDocs` and the `toContain(".bkit/comparison.md")` / `toContain(".bkit/pipeline.md")` lines (`:199`, `:202`, `:486`, `:487`).
- [MODIFY] `.bkit/core/engine/install/modules/core.integration.test.ts`: `DOCS` (`:470`) and new cases.
- [MODIFY] `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: new cases; the `shipped docs carry no internal identifiers` corpus (`FILES`) also takes every `.bkit/core/.bkit/*.md`, so `comparison.md` and `pipeline.md` stay scanned after they leave the manifest (they still ship in the package and the README links to them).
- [MODIFY] `.bkit/core/engine/commands/install/uninstall.test.ts`, `.bkit/core/engine/commands/install/uninstall.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: new cases. The uninstall cases take their paths from `RETIRED_BKIT_DOCS`, so they fail until Task 2 exports it, and after Task 1 they fail unless Task 3 lists the paths.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `.bkit/comparison.md` (the bkit repo's installed copy) | `.bkit/core/.bkit/comparison.md`, the tracked source the repo's links now name | DELETE | Removed by the migration when Task 5 runs `upgrade`; nothing reads it once the links are repointed. |
| `.bkit/pipeline.md` (the bkit repo's installed copy) | `.bkit/core/.bkit/pipeline.md` | DELETE | Same as above. |
| `CORE_MANIFEST` entries for `.bkit/comparison.md` and `.bkit/pipeline.md` (`manifest.ts:147`, `:153`) | `RETIRED_BKIT_DOCS` entries in uninstall's `CORE_TEMPLATE_DOCTRINE` | DELETE | Install no longer writes them; uninstall keeps reaching old copies through the retired list. |
| UPDATE: `.bkit/core/engine/install/manifest.test.ts` — `byteEqualDocs` names and the `toContain(".bkit/comparison.md")` / `toContain(".bkit/pipeline.md")` assertions | the Task 1 case asserting the manifest lists neither | DELETE | The old assertions pin the copy this change removes. |
| UPDATE: `.bkit/core/engine/install/modules/core.integration.test.ts` — `comparison.md` and `pipeline.md` in `DOCS` | the Task 1 case asserting a fresh install writes neither | DELETE | Same. |

No test file becomes obsolete as a whole.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/migrations.md` | One row, **Unread reference docs removed** (Tasks 2 and 3). |
| `.bkit/core/.bkit/README.md` | The doc-set row (line 306) and the Key files rows (lines 436 and 437), Task 4; re-rendered into `.bkit/README.md` by Task 5. |
| `.bkit/core/.bkit/comparison.md`, `.bkit/core/.bkit/pipeline.md` | No `{{BKIT_MANAGED_MARKER}}` line; cross-references use `.bkit/core/.bkit/` paths (Task 4). |
| `.agents/docs.md` | `Project Documents` rows for the two docs point at `.bkit/core/.bkit/` (Task 4). |
| `README.md`, `DETAILS.md` | Links to the two docs point at `.bkit/core/.bkit/` (Task 4). |
| `docs/decisions.jsonl` | Written at plan time: the eight `1168-*` decision rows on the `Ledger rows` line. |
| `docs/deferrals.jsonl` | Written at plan time: the four `1168-*` deferral rows on the `Ledger rows` line, one per `Out of Scope` row. |
| `docs/knowledge.jsonl` | None in this change; the `kn-13-…` correction is an `Out of Scope` row. |
| `docs/architecture.md` | None — `.bkit/core/.bkit/` stays the home of the two docs (§ File placement). |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None — no database. |
| `docs/design.md` | None. |
| `docs/testing.md` | None — new cases land in existing files at existing tiers. |
| `docs/observability.md` | None — the new lines reuse the install-side prefix and `core:` tag. |
| `docs/capabilities.md` | Regenerated by `pnpm bkit:graph:refresh` only if `pnpm bkit:graph:check` reports drift after the engine edits. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | — |
| **Code** | `git revert {COMMIT}` | A revert puts both names back on `BKIT_CANONICAL_DOCS` and the manifest, so the next `bkit install` or `bkit upgrade` in any project rewrites both copies (Tier 1). A project's removed copies come back without hand work; an edited copy the migration kept was never touched. |
| **Risk window** | Between a project's upgrade to the release and a revert | The project has no local copy; the README links still open the docs on GitHub. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Build order: stop the copy (Task 1), then the upgrade migration (Task 2), then uninstall (Task 3), then docs and links (Task 4), then the re-render, build and dogfood run (Task 5). The migration tasks run ONLY after the owner answers Q1 with A at Gate 1.

All five tasks share one group, so the build records every planned test red against the code as it stands before Task 1. Each `TEST FIRST` test is therefore worded to fail on that code: the uninstall tests take their paths from `RETIRED_BKIT_DOCS`, which Task 2 exports; the dry-run case seeds the exact rendered package source, so today's copy pass records no write; and the payload-reference test names `comparison.md` and `pipeline.md` itself instead of deriving them from `BKIT_CANONICAL_DOCS`. Each task's `DONE WHEN` runs only the tests that task can make pass; a whole test file runs in the last task that adds tests to it.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Stop copying unread reference docs and retire old copies

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Stop copying `comparison.md` and `pipeline.md`, and add the reader test
  - **READ:** `docs/testing.md`: § Where tests live and § Which tier does a behaviour need?
  - **READ:** `listRenderedOutputs` in `.bkit/core/engine/install/modules/index.ts`: the second reader of `BKIT_CANONICAL_DOCS`; it needs no change.
  - **UPDATE:** `BKIT_CANONICAL_DOCS` in `.bkit/core/engine/install/modules/core.ts`: drop `comparison.md` and `pipeline.md`; the comment states that a doc is listed only when a project-side file names it, with `LICENSE.md` listed for the MIT notice, and drops the claim that the docs are read package-side at runtime.
  - **UPDATE:** `runCoreModule` in `.bkit/core/engine/install/modules/core.ts`: the comment above the `runBkitDocs` call (`:2037-2039`) stops listing `comparison` and `pipeline`.
  - **UPDATE:** `CORE_MANIFEST` in `.bkit/core/engine/install/manifest.ts`: delete the `.bkit/comparison.md` and `.bkit/pipeline.md` entries and the runtime-read claim in the comment above the doc entries.
  - **UPDATE:** `.bkit/core/engine/install/manifest.test.ts`: `byteEqualDocs` loses both names; the `toContain(".bkit/comparison.md")` and `toContain(".bkit/pipeline.md")` lines (`:486`, `:487`) give way to a case asserting the core manifest lists neither.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: `DOCS` (`:470`) loses both names; a new case in `bkit canonical docs pass (runBkitDocs, #218)` asserts a fresh install writes neither file.
  - **UPDATE:** `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: a new describe block imports `BKIT_CANONICAL_DOCS` and, for each name except `LICENSE.md`, requires at least one file under `.bkit/core` (outside `.bkit/core/.bkit/`), `.bkit/shared` or `.bkit/templates` that names `.bkit/{doc}` — leaving out `*.test.ts`, `*.test.mjs`, `fixtures/`, `__snapshots__/`, `.bkit/core/engine/install/manifest.ts` and `.bkit/core/engine/install/modules/core.ts`; it asserts the list of unread names equals `[]`.
  - **UPDATE:** `FILES` in `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: the `shipped docs carry no internal identifiers` corpus also takes every `.bkit/core/.bkit/*.md` (through `walkMarkdown`), so `comparison.md` and `pipeline.md` stay scanned once they leave the manifest.
  - **DONE WHEN:** `BKIT_CANONICAL_DOCS` holds 13 names; `pnpm vitest run .bkit/core/engine/install/manifest.test.ts` passes; `pnpm vitest run .bkit/core/engine/install/modules/core.integration.test.ts -t "bkit canonical docs pass"` passes (the `DOCS` cases and the new fresh-install case); `pnpm vitest run .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts -t "every canonical doc except LICENSE.md has a project-side reader"` passes; `pnpm vitest run .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts -t "shipped docs carry no internal identifiers"` passes and its corpus lists `.bkit/core/.bkit/comparison.md` and `.bkit/core/.bkit/pipeline.md`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` `every canonical doc except LICENSE.md has a project-side reader` fails on the unread list holding "comparison.md" and "pipeline.md"
    - `.bkit/core/engine/install/manifest.test.ts` `the core manifest lists no .bkit/comparison.md and no .bkit/pipeline.md` fails on the manifest still listing ".bkit/comparison.md"
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `a fresh install writes no .bkit/comparison.md and no .bkit/pipeline.md` fails on install still writing both copies

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Remove unedited old copies on upgrade (the migration, after the owner's yes to Q1)
  - **READ:** `.agents/rules.md`: § Repo Authoring, **bkit migrations**.
  - **READ:** `docs/migrations.md`: the rules box and the § Migrations row shape.
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs, for the `docs/migrations.md` row.
  - **READ:** `migrateRetiredDevLock` in `.bkit/core/engine/install/modules/core.ts`: the delete-and-record shape to follow.
  - **READ:** `isConsumerModified` in `.bkit/core/engine/install/version-file.ts`: the hash check to reuse.
  - **READ:** `readBkitVersion` in `.bkit/core/engine/install/version-file.ts`: reads the recorded hashes.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: adds the exported `RETIRED_BKIT_DOCS` (`["comparison.md", "pipeline.md"] as const`) and `migrateRetiredDocs(dryRun, ws, logPrefix)` as `Architecture & Component Changes` specifies, with the warning reasons `it differs from the copy bkit installed`, `.bkit/version records no hash for it` and `the path is not a regular file`.
  - **UPDATE:** `runBkitDocs` in `.bkit/core/engine/install/modules/core.ts`: calls `migrateRetiredDocs` right after `migrateRetiredDevLock`; the header comment drops "Skipped in dogfood".
  - **UPDATE:** `docs/migrations.md`: adds the **Unread reference docs removed** row (upgrade part), releases `up to 6.3.x`.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: a `migrateRetiredDocs (via runBkitDocs)` describe block seeding `.bkit/{comparison,pipeline}.md` and a `.bkit/version` whose `canonicalHashes` holds their sha256, in the shape of `migrateRetiredDevLock (via runBkitDocs)`. The removal, dry-run and second-run cases seed the exact rendered package source (`applyTokens(source, bkitDocTokens(ctx.tokens))`, as `rendered()` does), so the current copy pass writes nothing and only the migration can record the path. The removal and dry-run cases also assert the `core: removed .bkit/comparison.md` line (`[dry-run] core: removed …` under dry run). The edited-copy case runs a second time and asserts the copy is kept, warned about again and recorded in no write. The unreadable-version case writes malformed JSON to `.bkit/version`.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: a describe block in the shape of `#715 — upgrade retires a 5.2.4 .bkit/lite.md` that installs through the CLI, then writes both docs as fixed 6.3.0 bytes and records their hashes in `.bkit/version`. The bytes are literal text in the test, never rendered from the current source: a first managed line `<!-- bkit:managed v6.3.0 — do not edit; run \`bkit upgrade\` to refresh -->` and the pre-change cross-reference text (`comparison.md` naming `.bkit/pipeline.md`, `pipeline.md` naming `.bkit/comparison.md`), as the `#715` test writes a literal 5.2.4 marker. Before the upgrade, `check` exits 1 and names both paths.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts` passes; `docs/migrations.md` has a row naming `migrateRetiredDocs`.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `removes an unedited copy whose hash .bkit/version records and records the removal` fails on the copy still being on disk
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `under dry-run records the same removal and leaves the file` fails on no write being recorded for the path and no removal line being printed
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `keeps an edited copy and warns naming the file` fails on no warning saying "differs from the copy bkit installed"
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `keeps a copy with no recorded hash and warns naming the file` fails on no warning saying "records no hash for it"
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `keeps a copy when .bkit/version is unreadable and warns naming the file` fails on no warning saying "records no hash for it"
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `leaves a symlink or directory at the path alone and warns naming it` fails on no warning saying "not a regular file"
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `a second run removes and records nothing` fails on the copy still being on disk after the first run
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade from a 6.3.0 install: check reports both pending removals, upgrade removes both copies, a second upgrade changes nothing, check exits 0, and uninstall leaves no copy` fails on both copies surviving the upgrade

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Let uninstall reach old copies on a project that never upgraded
  - **READ:** `buildDecisionTable` in `.bkit/core/engine/commands/install/uninstall.ts`: the `byte-equal-text` branch (`:484`) that applies the hash guard.
  - **UPDATE:** `CORE_TEMPLATE_DOCTRINE` in `.bkit/core/engine/commands/install/uninstall.ts`: appends `{ path: ".bkit/<name>", format: "byte-equal-text", module: "core" }` for each `RETIRED_BKIT_DOCS` name, imported from `../../install/modules/core.js`; the block comment stops saying every entry is markered-text.
  - **UPDATE:** `docs/migrations.md`: the **Unread reference docs removed** row names `uninstall.ts` (`CORE_TEMPLATE_DOCTRINE`) and `uninstall.test.ts`.
  - **UPDATE:** `.bkit/core/engine/commands/install/uninstall.test.ts`: three cases beside `strips a managed lite.md block and keeps the consumer section`, each seeding a copy and a `.bkit/version` hash for every path in `RETIRED_BKIT_DOCS`, imported from `../../install/modules/core.js` and read inside each case's body (not at describe level), so the rest of the file still loads before Task 2 exports it.
  - **UPDATE:** `.bkit/core/engine/commands/install/uninstall.integration.test.ts`: one case that spawns the CLI on a temp project in the same shape as the existing cases (`:711`), seeds an unedited copy with its recorded hash and an edited copy for the `RETIRED_BKIT_DOCS` paths, runs no upgrade, and runs `uninstall --yes`.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/install/uninstall.test.ts .bkit/core/engine/commands/install/uninstall.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `deletes a retired reference doc copy that still matches its recorded hash` fails on uninstall having no delete decision for the retired paths (until Task 2 the `RETIRED_BKIT_DOCS` list the case reads is not exported)
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `keeps an edited retired reference doc copy` fails on uninstall having no skip-modified decision for the retired paths (until Task 2 the `RETIRED_BKIT_DOCS` list the case reads is not exported)
    - `.bkit/core/engine/commands/install/uninstall.test.ts` `--force and --nuke delete an edited retired reference doc copy` fails on uninstall having no delete decision for the retired paths (until Task 2 the `RETIRED_BKIT_DOCS` list the case reads is not exported)
    - `.bkit/core/engine/commands/install/uninstall.integration.test.ts` `uninstall --yes on a never-upgraded project deletes an unedited retired reference doc copy and keeps an edited one` fails on the unedited copy being left on disk (until Task 2 the `RETIRED_BKIT_DOCS` list the case reads is not exported)

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Point the README rows and the bkit repo's own links at a copy a reader can open
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs.
  - **READ:** `.bkit/core/.bkit/prompts.md`: line 137, the hand-authored `utility-*` agent copies.
  - **UPDATE:** `.bkit/core/.bkit/README.md`: line 306 doc set without `comparison` and `pipeline`; lines 436 and 437 link `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/pipeline.md` and `…/comparison.md`, and say the doc ships in the package and is not copied into `.bkit/`.
  - **UPDATE:** `.bkit/core/.bkit/comparison.md`: delete the `{{BKIT_MANAGED_MARKER}}` line and its blank line; lines 6, 16 and 28 name `.bkit/core/.bkit/pipeline.md` (the link target `(pipeline.md)` stays).
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: delete the `{{BKIT_MANAGED_MARKER}}` line and its blank line; line 6 names `.bkit/core/.bkit/comparison.md`.
  - **UPDATE:** `.agents/docs.md`: below `bkit:end`, the `Project Documents` rows at lines 77 and 78 name `.bkit/core/.bkit/pipeline.md` and `.bkit/core/.bkit/comparison.md`.
  - **UPDATE:** `README.md`: lines 17 and 123 link `.bkit/core/.bkit/comparison.md#frameworks`.
  - **UPDATE:** `DETAILS.md`: the 25 links to `.bkit/comparison.md` and `.bkit/pipeline.md` (lines listed in `Architecture & Component Changes`) point at `.bkit/core/.bkit/`, anchors kept.
  - **UPDATE:** `scripts/readme/readme-art.mjs`: `comparison()` (line 202) reads `.bkit/core/.bkit/comparison.md`, and the comment at line 190 names that path.
  - **UPDATE:** `.claude/agents/utility-pre-release-check.md`: line 95 names `.bkit/core/.bkit/pipeline.md`.
  - **UPDATE:** `.codex/agents/utility-pre-release-check.toml`: line 82, the same path.
  - **UPDATE:** `.opencode/agents/utility-pre-release-check.md`: line 93, the same path.
  - **UPDATE:** `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: a describe block whose name set is `comparison.md` and `pipeline.md`, named in the test, joined with the `.bkit/core/.bkit/*.md` names not in `BKIT_CANONICAL_DOCS`; it requires that no `.md` under `.bkit/core`, `.bkit/shared` or `.bkit/templates` matches `(?<![\w/])\.bkit/{name}` for any of them. The two literal names keep the test from passing on an empty set while `BKIT_CANONICAL_DOCS` still lists them.
  - **UPDATE:** `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: a case asserting that `.bkit/core/.bkit/README.md` holds a link to `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/pipeline.md` and one to `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/comparison.md`, and that the repo path after `blob/main/` exists for each.
  - **DEPENDS ON:** 1
  - **DONE WHEN:**
    - `pnpm vitest run .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` passes.
    - `grep -c -E "(^|[^/])\.bkit/(comparison|pipeline)\.md"` prints 0 for `README.md`, `DETAILS.md`, `.agents/docs.md`, `scripts/readme/readme-art.mjs` and the three `utility-pre-release-check` copies.
    - `tr -d ' \n' < scripts/readme/readme-art.mjs | grep -c '".bkit","core",".bkit","comparison.md"'` prints 1, and `tr -d ' \n' < scripts/readme/readme-art.mjs | grep -c '"..",".bkit","comparison.md"'` prints 0: `comparison()` builds its path from separate segments, which the grep above cannot see, and Prettier may wrap the longer `join(...)` call across lines.
    - `grep -c "BKIT_MANAGED_MARKER"` prints 0 for `.bkit/core/.bkit/comparison.md` and for `.bkit/core/.bkit/pipeline.md`.
    - In `README.md` and `DETAILS.md`, every rewritten link target exists under `.bkit/core/.bkit/`, and `git diff` on those two files changes only the `core/.bkit/` path segment of each link, so every `#anchor` is kept.
    - `pnpm bkit:gate:static` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` `no payload doc names a package doc that install does not copy` fails on `.bkit/core/.bkit/README.md` still naming ".bkit/pipeline.md"
    - `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` `the README rows for pipeline.md and comparison.md link their source on GitHub` fails on the README row not linking "https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/pipeline.md"

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Rebuild, re-render this repo's installed copies and dogfood the footprint
  - **READ:** `.agents/rules.md`: § Repo Authoring, **Engine builds**, **Install to mirror** and **Verify before complete**.
  - **UPDATE:** `dist/install/modules/core.js`: rebuilt with `pnpm build`, with the rest of `dist/`.
  - **UPDATE:** `dist/install/manifest.js`: rebuilt by the same `pnpm build`.
  - **UPDATE:** `dist/commands/install/uninstall.js`: rebuilt by the same `pnpm build`.
  - **UPDATE:** `.bkit/README.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - **UPDATE:** `.bkit/version`: both hash entries pruned by the same `upgrade` run.
  - **DELETE:** `.bkit/comparison.md`: removed by the migration during that `upgrade` run, never by hand.
  - **DELETE:** `.bkit/pipeline.md`: removed the same way.
  - **DEPENDS ON:** 2, 3, 4
  - **DONE WHEN:** `.bkit/comparison.md` and `.bkit/pipeline.md` are absent and `.bkit/version` has no entry for either; the `upgrade` output shows exactly two `core: removed` lines; `node dist/cli.js check` exits 0; `node scripts/readme/readme-art.mjs "$(mktemp -d)"` exits 0 after the copies are gone (the temp output folder keeps it from writing into `.github/assets/`); in a scratch project outside the repo, made with `git init` and `npm init -y` (install refuses a folder with no `.git`), `node <repo>/dist/cli.js install --claude` writes neither file, a seeded previous-release pair with recorded hashes is removed by `node <repo>/dist/cli.js upgrade --auto-apply`, a second `upgrade` prints no removal line, and `node <repo>/dist/cli.js uninstall --yes` leaves neither file.
  - **TEST FIRST:** n/a — a rebuild, a re-render of generated copies and a dogfood run, with no behaviour change of its own.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** the removal and warning lines use the install-side prefix and the `core:` tag (`docs/observability.md` § Log Format).
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:install-static-unit-build` (the deepest declared `bkit:gate:*` script) and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** no E2E tests exist for this surface; the in-file assertions in `manifest.test.ts` and `core.integration.test.ts` that pinned the two copies are replaced (`Supersession Inventory`).
- [ ] **Build Configuration:** none — new cases land in existing `*.test.ts` and `*.integration.test.ts` files that the build already excludes.
- [ ] **Unit (`.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`, `.bkit/core/engine/install/manifest.test.ts`, `.bkit/core/engine/commands/install/uninstall.test.ts`):** the reader rule, the payload-reference rule, the manifest and the uninstall decisions; pure file-system fixtures in temp directories.
- [ ] **Integration (`.bkit/core/engine/install/modules/core.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/commands/install/uninstall.integration.test.ts`):** the migration on a seeded previous-release footprint, the full CLI install → check → upgrade → upgrade → check → uninstall path, and a CLI uninstall on a never-upgraded project; each case uses its own temp project and removes it afterwards.
- [ ] **Apply local migrations:** none — no database.
- [ ] **Run all tests:** `pnpm bkit:gate:static-unit-integration` passes.
- [ ] **Graph register:** `pnpm bkit:graph:check` passes, after `pnpm bkit:graph:refresh` if the engine edits moved it.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch directory outside the repo, run `git init` and `npm init -y`, then `node <repo>/dist/cli.js install --claude`; `ls .bkit/` shows no `comparison.md` and no `pipeline.md`.
- [ ] **Step 2:** In a project installed by the current release (6.3.x), run `node <repo>/dist/cli.js upgrade --auto-apply`; the output has one `core: removed .bkit/comparison.md` and one `core: removed .bkit/pipeline.md` line, and a second run prints neither.
- [ ] **Step 3:** In another 6.3.x project, append a line to `.bkit/pipeline.md`, then upgrade; the file stays and the output warns that it differs from the copy bkit installed.
- [ ] **Step 4:** Open `.bkit/README.md` in the upgraded project; the `pipeline.md` and `comparison.md` rows open the docs on GitHub.
