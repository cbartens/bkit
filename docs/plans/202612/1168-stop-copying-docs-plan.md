<!-- bkit:anchor
baseSha: 028a97089c9bfe87fbcfb2003ff0e20e8aab2b8e
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Stop copying agent-unread docs into projects Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

`bkit install` and `bkit upgrade` copy every doc in `BKIT_CANONICAL_DOCS` (`.bkit/core/engine/install/modules/core.ts:273`, 15 docs) into each project's `.bkit/`. Two of them, `comparison.md` and `pipeline.md`, are written for people evaluating bkit, and nothing a project's agents, hooks or engine read names them. Each copy costs the project disk space, upgrade diff noise and search hits an agent can land on.

**Evidence re-measured on this worktree (HEAD `10a4974f4`):** for each canonical doc, `git grep -l -F ".bkit/{doc}.md"` across `.bkit/core` (outside `.bkit/core/.bkit/`), `.bkit/shared` and `.bkit/templates`, leaving out `*.test.ts`, `*.test.mjs`, fixtures, snapshots, `manifest.ts` and `core.ts`, finds 0 files for `comparison.md`, `pipeline.md` and `LICENSE.md`, and at least 2 for every other doc (`authoring` 65, `cloud` 8, `cli` 5, `install` 3, `jsonl` 41, `providers` 23, `prompts` 13, `router` 2, `templates` 41, `trackers` 22, `workflows` 17, `README` 5). `LICENSE.md` stays because the MIT notice must travel with the copied text.

**What the change does:**

1. Drops `comparison.md` and `pipeline.md` from `BKIT_CANONICAL_DOCS` and from `CORE_MANIFEST` (`.bkit/core/engine/install/manifest.ts:147`, `:153`), so a fresh install writes neither, and `bkit upgrade` and `bkit check` neither write, refresh nor report them.
2. Adds a test that fails when a canonical doc has no project-side reader, with `LICENSE.md` the one named exception.
3. Points the `.bkit/core/.bkit/README.md` rows for the two docs (lines 436 and 437, and the doc set on line 306) at a copy a reader can open.

**No migration** (Q1, decision `1168-no-migration-retired-doc-copies-stay`, following `migrations-only-for-exact-shape-engine-readers`): nothing removes the copies an earlier release wrote, and uninstall does not list them. An existing project keeps its old copies untouched; they no longer refresh, and nothing reads them. The two docs stay in the npm package under `.bkit/core/.bkit/` and on GitHub, as `DETAILS.md` already does.

**bkit-repo follow-through.** The bkit repo itself links to its own installed copies, which stop refreshing once install no longer writes them. These links are repointed to the tracked sources under `.bkit/core/.bkit/`: `README.md` (2 links), `DETAILS.md` (25 links on 19 lines), `scripts/readme/readme-art.mjs` (the file it reads), the `.agents/docs.md` `Project Documents` rows (lines 77 and 78) and the three hand-authored `utility-pre-release-check` copies (`.claude/agents/*.md`, `.codex/agents/*.toml`, `.opencode/agents/*.md`). The repo's own tracked copies, `.bkit/comparison.md` and `.bkit/pipeline.md`, are then deleted by hand in Task 4, because nothing in the repo reads them and they would go stale.

**Related Issues:**

- #1168 — Stop copying docs no project agent reads into every project (OPEN) — https://github.com/cbartens/bkit/issues/1168
- #1163 — Agents load whole reference docs to read one section (OPEN) — https://github.com/cbartens/bkit/issues/1163
- #1167 — Split authoring.md so a doc edit loads only the doc rules (OPEN) — https://github.com/cbartens/bkit/issues/1167. Merge order: it also edits `BKIT_CANONICAL_DOCS`, `byteEqualDocs` in `manifest.test.ts`, `DOCS` in `core.integration.test.ts`, `.bkit/core/.bkit/README.md:306` and `shipped-docs-refs.test.ts`; whichever lands second rebases onto the other.
- #1145 — Rename the outbox's shared folders to short, grouped names (OPEN) — https://github.com/cbartens/bkit/issues/1145. Merge order: it adds cases to `core.integration.test.ts`, which Task 1 edits; neither blocks the other, and whichever lands second resolves the textual conflict.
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

bkit writes into a project's `.bkit/` only the bkit docs that its own agents, hooks or engine read, and a project installed by an earlier release keeps its old copies of the dropped docs, which `bkit upgrade` no longer writes or refreshes.

### Success Criteria

1. A fresh `bkit install` writes no `.bkit/comparison.md` and no `.bkit/pipeline.md`.
2. `bkit upgrade` on a project installed by the previous release neither writes nor refreshes `.bkit/comparison.md` or `.bkit/pipeline.md`, and leaves each old copy byte for byte as it was.
3. `bkit check` on that project neither reports either copy nor counts it as a pending write, and the project keeps its old copies untouched.
4. A test fails when a doc in `BKIT_CANONICAL_DOCS` is named by no project-side file, with `LICENSE.md` the one named exception.
5. The `.bkit/core/.bkit/README.md` rows for the dropped docs (lines 436 and 437) link to a copy a reader can open.

### Process Sketch

- **WHEN** an owner runs `bkit install` on a new project **→ THEN** `.bkit/` gets every canonical doc except `comparison.md` and `pipeline.md`.
- **WHEN** an owner runs `bkit upgrade` on a project installed by an earlier release that holds both copies **→ THEN** neither copy is written or refreshed, both stay byte for byte, and no output line names either path.
- **WHEN** the owner runs `bkit check` or `bkit upgrade --dry-run` on that project **→ THEN** no write is recorded for either path, and `bkit check` names neither path and exits 0.
- **WHEN** the owner runs `bkit uninstall` on that project **→ THEN** both old copies stay, because uninstall no longer lists the paths.
- **WHEN** a reader follows the README rows for the two docs **→ THEN** the link opens the doc on GitHub.
- **WHEN** a later doc joins `BKIT_CANONICAL_DOCS` with no project-side reader **→ THEN** the reader test fails and names the doc.

### Concrete Example

**Setup:** An owner's project was installed with bkit 6.3.0. Its `.bkit/` holds `comparison.md` and `pipeline.md` exactly as 6.3.0 wrote them, and `.bkit/version` records both hashes.

**Steps:**

1. Owner runs `pnpm bkit upgrade --auto-apply` → System writes neither doc, prints no line naming either path, and leaves `.bkit/comparison.md` and `.bkit/pipeline.md` byte for byte as 6.3.0 wrote them.
2. Owner runs `pnpm bkit check` → System exits 0 and names neither path.
3. Owner opens `.bkit/README.md` and follows the `pipeline.md` row → The link opens `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/pipeline.md`.

**Outcome:** The old copies stay as they were and no longer refresh; the owner may delete them by hand, and reads the current text through the `.bkit/README.md` links, which open the docs on GitHub.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A project edited `.bkit/comparison.md` | Upgrade and check leave it as it is and print nothing about it; bkit no longer owns the path. |
| `bkit check` or `bkit upgrade --dry-run` on a project installed by an earlier release | No write is recorded for either path, so `bkit check` reports no pending upgrade for them. |
| A second `bkit upgrade` | Nothing is recorded or printed for either doc. |
| `bkit uninstall` on a project that holds an old copy | The copy stays: uninstall no longer lists the path (decision `1168-no-migration-retired-doc-copies-stay`). |
| `.bkit/version` of a project that keeps an old copy | Its `canonicalHashes` entry stays while the file exists; `mergeCanonicalHashes` prunes it once the file is gone. |
| The bkit repo itself runs `upgrade` | Its own tracked copies are deleted by hand in Task 4 first, and `upgrade` prunes their hash entries; `README.md`, `DETAILS.md`, `scripts/readme/readme-art.mjs`, `.agents/docs.md` and the `utility-pre-release-check` copies already point at `.bkit/core/.bkit/`. |
| A later doc is added to `BKIT_CANONICAL_DOCS` with no project-side reader (for example `authoring-prompts.md` from #1167) | The reader test fails and names the doc. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has: Static, Unit or Integration. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Every `BKIT_CANONICAL_DOCS` doc except `LICENSE.md` is named as `.bkit/{doc}.md` by a project-side file | Unit | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | 2 |
| The core manifest lists no `.bkit/comparison.md` and no `.bkit/pipeline.md` | Unit | `.bkit/core/engine/install/manifest.test.ts` | 1 |
| A fresh install writes no `.bkit/comparison.md` and no `.bkit/pipeline.md`, and still writes every other canonical doc | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| Upgrade on a project holding copies of both docs whose bytes differ from the rendered package source (a literal `v6.2.0` managed marker line) leaves both copies byte for byte and records no write for either path | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| A dry run on the same seeded copies records no write for either path and prints no line naming them | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| Through the CLI, on a project seeded with fixed earlier-release bytes (a literal `v6.2.0` managed marker line and fixed body text) and their recorded hashes, `check` exits 0 naming neither path, `upgrade` leaves both copies byte for byte, `check` still exits 0, and `uninstall --yes` leaves both copies in place | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 1 |
| No `.md` file in the package payload (`.bkit/core`, `.bkit/shared`, `.bkit/templates`) names `.bkit/{doc}.md`, not preceded by `/`, for `comparison.md`, `pipeline.md` or any other `.bkit/core/.bkit/` doc that install does not copy | Unit | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | 3 |
| The `.bkit/core/.bkit/README.md` rows for `pipeline.md` and `comparison.md` link `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/{doc}.md`, and each linked path exists in the repo | Unit | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | 3 |
| The edited docs, README art script and agent copies pass prose, format and table checks, and `scripts/readme/readme-art.mjs` reads `.bkit/core/.bkit/comparison.md` | Static | `.bkit/core/.bkit/README.md`, `README.md`, `DETAILS.md`, `scripts/readme/readme-art.mjs` | 3 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes (what an owner of a project sees):**

- `bkit install` stops writing `.bkit/comparison.md` and `.bkit/pipeline.md`, and `bkit upgrade` stops refreshing them. Nothing removes the copies an earlier release wrote: an existing project keeps them untouched, and they go stale (Q1, decision `1168-no-migration-retired-doc-copies-stay`).
- `bkit check` no longer reports either copy, edited or stale, and counts no pending write for it.
- `bkit uninstall` no longer lists the two paths, so it leaves an old copy in place.
- The `.bkit/README.md` rows for the two docs link to GitHub instead of naming a local path (Q3).
- `BKIT_CANONICAL_DOCS` shrinks from 15 to 13 names. Its only readers are `runBkitDocs` (`core.ts:317`) and `listRenderedOutputs` (`modules/index.ts:229`); neither assumes a count.

**Naming review:** None — the change adds no exported name, function, file or register row.

**Sensitive-file changes:**

- `.claude/agents/utility-pre-release-check.md:95`, `.codex/agents/utility-pre-release-check.toml:82` and `.opencode/agents/utility-pre-release-check.md:93` — the release-check agent's instruction to compare the subagent catalog against `.bkit/pipeline.md` names `.bkit/core/.bkit/pipeline.md` instead. One path per file; no other change. Listed here because the agent runs a release check.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Build the migration? [check this first] — answered:** No migration. Install and upgrade stop copying the two docs; existing projects keep their old copies, which no longer refresh and which nothing reads; uninstall does not list them. Decision `1168-no-migration-retired-doc-copies-stay`.
- **Q2 — How does upgrade tell an unedited copy from an edited one? [check this first] — answered:** Dropped; the question applied only to the migration that Q1 removes.
- **Q3 — Where should the README rows for the dropped docs link? — answered:** A, a web link to the doc on GitHub's `main` branch, for example `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/pipeline.md`. Decision `1168-readme-rows-link-github-source`.
- **Assumption:** The two docs stay where they are, under `.bkit/core/.bkit/`, and keep shipping in the npm package (`package.json` `files` lists `.bkit/core`). → If they should move or leave the package, the README links and the bkit-repo links in Task 3 change paths.
- **Assumption:** Once no install copies them, the `{{BKIT_MANAGED_MARKER}}` line in `.bkit/core/.bkit/comparison.md` and `.bkit/core/.bkit/pipeline.md` has no reader and would show as literal text where the README now links. Task 3 deletes that line. → If you want the sources unchanged, Task 3 leaves the line and the GitHub view shows it raw.
- **Assumption:** `authoring-prompts.md` from #1167 does not exist yet (`ls .bkit/core/.bkit/authoring-prompts.md` finds nothing). The issue settles it: the reader test in Task 2 judges it like any other doc when #1167 lands. → If #1167 lands first and adds it with no project-side reader, Task 2's test fails until that doc is dropped from the list too.
- **Assumption:** The bkit repo's own tracked copies, `.bkit/comparison.md` and `.bkit/pipeline.md`, are deleted by hand in Task 4. This is a change to this repository's files, not engine behaviour: no project loses a copy. Nothing in the repo reads them once Task 3 repoints its links, and they would go stale on the next release. → If you want this repo to keep its copies as every other project does, Task 4 drops its two `DELETE` lines, and the repo's copies stay and go stale.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **An upgrade migration that removes unedited old copies, with the paths listed in uninstall (Q1 A).** Not taken (`Decision order` step 1: the owner answered no migration, decision `1168-no-migration-retired-doc-copies-stay`, following `migrations-only-for-exact-shape-engine-readers`). A left-behind copy makes no bkit code fail and writes no wrong data.
2. **List the two paths in uninstall only (Q1 C).** Not taken, by the same owner decision.
3. **Keep the bkit repo's own tracked copies**, as every other project keeps its copies. Not taken (`Decision order` step 5, maintainability): nothing in the repo reads them once its links are repointed, and they would go stale on the next release. Task 4 deletes them by hand; recorded as an assumption so the owner can ask to keep them.
4. **Move the two docs out of `.bkit/core/.bkit/` (for example to `docs/`) or out of the package.** Not taken (`Scope discipline`): the issue asks only to stop copying them; they still ship in the package and the README links to them there.
5. **Future phase:** shrinking the docs agents do read is the parent issue's work (#1163), recorded in `Out of Scope`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Not in scope: shrinking docs that project agents do read, such as `workflows.md` (427,520 bytes). | `Exempt`: the issue's Constraints and non-goals declare it out of scope; stopping the two unread copies meets the Outcome without it. Deferral row `1168-shrink-agent-read-reference-docs` (`scope-declared`). | #1163 — Agents load whole reference docs to read one section |
| Correcting `kn-13-canonicalhashes-vs-tier3hashes-distinct-purposes-shar` to match `uninstall.ts:510`, which uses `canonicalHashes` for the uninstall hash guard. | `Exempt`: a knowledge-ledger correction, not runbook work (`Suggested Scope Expansion` of the draft plan; all three plan reviews list it out of scope). The plan follows the code. Deferral row `1168-correct-kn-13-canonical-hashes-uninstall` (`scope-declared`). | `@bkit-utility-update-knowledge`, `docs/knowledge.jsonl` |
| Moving `comparison.md` and `pipeline.md` out of `.bkit/core/.bkit/` or out of the npm package. | `Exempt`: the issue asks only to stop copying them (`Alternative Approaches & Recommendations` item 4). Deferral row `1168-move-retired-reference-docs-out-of-package` (`scope-declared`). | A separate issue, if the owner wants the docs moved |
| A link-resolution check for the human-facing docs (`README.md`, `DETAILS.md`), covering relative links and their anchors. | `Exempt`: a new repo-wide check with its own design (which files, anchor slug rules, which gate runs it); this plan checks only the links it rewrites, in Task 3's `DONE WHEN`. Deferral row `1168-human-doc-link-resolution-check` (`own-cycle`). | Its own issue |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Judge every migration and list retirement candidates | #1185 — Migrations review | The owner's no-migration answer for these two docs (decision `1168-no-migration-retired-doc-copies-stay`); this plan adds no `docs/migrations.md` row | Keep separate. |
| Split `authoring.md` and decide whether `authoring-prompts.md` is copied | #1167 — Split authoring.md so a doc edit loads only the doc rules | `BKIT_CANONICAL_DOCS`, the Task 2 reader test | Keep separate; the reader test decides that doc when #1167 lands. |
| Section-level loading of the docs agents do read | #1163 — Agents load whole reference docs to read one section | `.bkit/*.md` reference docs | Keep deferred (`1168-shrink-agent-read-reference-docs`). |
| Rename the outbox's shared folders to short, grouped names | #1145 — Rename the outbox's shared folders to short, grouped names | `core.integration.test.ts`, which Task 1 edits | Keep separate; whichever lands second resolves the textual conflict (`Related Issues`). |
| Pre-push hook review findings | #993 — Pre-push hook: six review findings from the 922 and 923 builds | `core.integration.test.ts` and `upgrade.integration.test.ts`, which Task 1 edits | Keep separate; the conflict is textual only. |
| Upgrade leaves stale symlinked mirror entries | Deferral `1053-upgrade-leaves-stale-challenge-low-bkit-core-engine-install-modules-index-ts-202` (OPEN) | `listRenderedOutputs`, which Task 1's list change feeds | Keep separate: it concerns symlinked mirror entries, not canonical docs. |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The change removes two writes from install and upgrade and adds no deletion: no engine code deletes a file in a project.

- [ ] **New API Route** — not applicable.
- [ ] **New DB Table/Column** — not applicable.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — not applicable; the change reads no new input.
- [ ] **PII** — not applicable; the change adds no log line.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` are untouched.
- [ ] **Dependency Versions:** Node `v24.22.0` (engines `>=24`) and pnpm `10.34.9` match `packageManager`. `pnpm bkit:deps:outdated` lists dev-only updates (`vitest` 5.1.0 → 5.1.2, `@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint`, `prettier` 3.9.10 → 3.10.2, `lint-staged` 17.6.0 → 17.7.0, `@types/node` 24 → 26, `vite` 6 → 8) and `cross-spawn` 7.1.2 → 8.0.0. None blocks this change: it uses only `node:fs`, `node:path` and existing engine helpers.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** every file the runbook names was opened in this worktree. No user detail is missing.
- [ ] **Project Context:** `docs/knowledge.jsonl` rows read: `kn-36-tier-3-seed-or-print-upgrade-reach-gap-deleting-bkit-mode` (SUPERSEDED; it deletes a dropped owned file by its recorded hash, which the owner's Q1 answer rules out here), `kn-10-bkit-install-never-populated-canonicalhashes-until-after-fir` (does not apply: no new code reads `canonicalHashes`), `kn-38-orphan-cleanup-must-be-gated-on-replacement-presence` (does not apply: no cleanup) and `kn-13-canonicalhashes-vs-tier3hashes-distinct-purposes-shar` (its advice not to use `canonicalHashes` for uninstall is contradicted by current code at `uninstall.ts:510`; the code wins). `docs/decisions.jsonl` rows that govern the change: `migrations-only-for-exact-shape-engine-readers` and `1168-no-migration-retired-doc-copies-stay`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed in `Documentation Consultation`; the test tiers follow `docs/testing.md`.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no credential or env var.
- [ ] **Schema State:** not triggered — no database.
- [ ] **Architecture & UI:** the install module layout matches `docs/architecture.md` § Package boundaries and § Install Lifecycle; no UI.
- [ ] **Observability:** not triggered — the change adds no log line.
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

The `.agents/docs.md` index was read in full. Its `Project Documents` block lists `.bkit/pipeline.md` and `.bkit/comparison.md` as humans-only rows (lines 77 and 78); Task 3 repoints them.

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — install payload and consumer layout | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § Install Lifecycle (Three Phases), § File placement | covered | None. The two docs stay in `.bkit/core/.bkit/`, which § File placement already owns. |
| technology | `docs/technology.md` | yes — TypeScript engine, Vitest | `docs/technology.md` § Stack, § Conventions (headings) | covered | None. |
| security | `docs/security.md` | yes, assessed — what bkit writes into a project | `docs/security.md` § Trust boundaries | covered | None. The change removes two writes, deletes nothing in a project, and handles no secret or input. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Consumer-runtime parity rule | covered | None. Static, Unit and Integration are the tiers; @live, E2E, fresh-DB replay and Smoke are not applicable here. |
| migrations register | `docs/migrations.md` | no — no migration (Q1, decision `1168-no-migration-retired-doc-copies-stay`) | `docs/migrations.md` rules box and § Migrations | covered | None. |
| observability | `docs/observability.md` | no — no new log line | `docs/observability.md` § Log Format | covered | None. |
| capabilities | `docs/capabilities.md` | yes — Improve over duplicate | `docs/capabilities.md` rules box; generated register | partial | It holds no row for doc copying or migrations. The graphify register may need `pnpm bkit:graph:refresh` after the engine edits (Verification Plan). |
| data-schema | `docs/data-schema.md` | no — no database | none | none | None. |
| design | `docs/design.md` | no — no UI; `scripts/readme/readme-art.mjs` only changes which file it reads | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI or release change | `docs/deployments.md` § Release path (headings) | none | None. |
| setup | `docs/setup.md` | no — no local-setup change | none | none | None. |
| noise | `docs/noise.md` | no — no signal downgrade | none | none | None. |
| authoring | `.bkit/authoring.md` | yes — edits to agent-read docs | `.bkit/authoring.md` § All Agent-Read Files and § Docs (named by the GateGuard advisory for this file) | covered | Task 3 carries a `READ` line for it. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

No database. The only stored state the change touches is the project's `.bkit/version` JSON file.

### Data Schema Usage

- **Input (Read):** none — no new code reads `.bkit/version`.
- **Output (Write):** in a project that keeps an old copy, `.bkit/version` `canonicalHashes` keeps its entry while the file exists; the existing `mergeCanonicalHashes` prune (`version-file.ts:172`) drops an entry once its file is gone, as in the bkit repo after Task 4. No new field.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Stop copying the two docs on install and upgrade | `.bkit/core/engine/install/modules/core.ts` | `git grep -n BKIT_CANONICAL_DOCS -- '*.ts'`; `git grep -l -E "(comparison\|pipeline)\.md"` | `BKIT_CANONICAL_DOCS` (`core.ts:273`), read by `runBkitDocs` and `listRenderedOutputs` (`modules/index.ts:231`) | EXTEND | Drop both names and restate the list's rule in its comment. |
| Keep the manifest in step with the copied set | `.bkit/core/engine/install/manifest.ts` | `git grep -n "comparison.md\|pipeline.md" -- .bkit/core/engine/install/manifest.ts` | `CORE_MANIFEST` entries at `manifest.ts:147` and `:153` | EXTEND | Delete both entries; fix the comment that says the docs are read package-side at runtime. |
| Reader test for every canonical doc | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | `ls .bkit/core/engine/audits/repo/`; `git grep -l BKIT_CANONICAL_DOCS -- '*.test.ts'` (none) | `shipped-docs-refs.test.ts` already scans shipped docs and has `REPO_ROOT` and `walkMarkdown` | EXTEND | Add a describe block that imports `BKIT_CANONICAL_DOCS`. |
| Test that no payload doc names an uncopied package doc | `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` | as above; `grep -o -h -E "\.bkit/[A-Za-z0-9_-]+\.md"` over the payload docs | same file | EXTEND | Second describe block in the same file. |
| Upgrade-path proof through the CLI | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | `git grep -n "retires a 5.2.4" -- '*.test.ts'` | `#715 — upgrade retires a 5.2.4 .bkit/lite.md` (`upgrade.integration.test.ts:2428`) spawns the CLI on a temp project | EXTEND | Add a describe block in the same shape that proves `check`, `upgrade` and `uninstall` leave an earlier-release copy alone. |
| README rows a reader can open | `.bkit/core/.bkit/README.md` | `grep -n "pipeline.md\|comparison.md" .bkit/core/.bkit/README.md`; `grep -n "github.com/cbartens/bkit/blob" .bkit/core/.bkit/*.md` | Lines 306, 436 and 437; GitHub-link precedent at `providers.md:703` | EXTEND | Rewrite the three rows. |

## Architecture & Component Changes

Every row of `Reuse Inventory` is `EXTEND`; the plan creates no file.

**Ledger rows:** `1168-no-migration-retired-doc-copies-stay`, `1168-bkit-repo-links-point-at-core-sources`, `1168-canonical-doc-reader-test-in-shipped-docs-refs`, `1168-readme-rows-link-github-source`, `1168-retired-doc-sources-drop-managed-marker`, `1168-shrink-agent-read-reference-docs`, `1168-correct-kn-13-canonical-hashes-uninstall`, `1168-move-retired-reference-docs-out-of-package`, `1168-human-doc-link-resolution-check`

### Database Migrations

None.

### Install engine

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** the file exists (2,209 lines); `BKIT_CANONICAL_DOCS` at line 273, `runBkitDocs` at 317.
- `BKIT_CANONICAL_DOCS` loses `comparison.md` and `pipeline.md` (13 entries left). Its comment states the rule: a doc is listed only when a project-side file names it, and `LICENSE.md` is listed because the MIT notice travels with the copied text. The claim that the docs are read package-side at runtime is removed (only `prompts.md` and `trackers.md` are).
- `runBkitDocs` itself is unchanged: it walks the shorter list, so it neither writes nor refreshes an existing copy of either doc.
- The `runCoreModule` comment above the `runBkitDocs` call (`core.ts:2037-2039`) stops listing `comparison` and `pipeline` among the copied docs.

#### [MODIFY] `.bkit/core/engine/install/manifest.ts`

- **Existence Check:** the file exists; the entries are at lines 147 and 153.
- `CORE_MANIFEST` loses the `.bkit/comparison.md` and `.bkit/pipeline.md` entries. The comment above the doc entries stops saying the docs are read from `.bkit/core/.bkit/` at runtime.

#### [MODIFY] `dist/`

- Rebuilt with `pnpm build` after the engine edits (`.agents/rules.md` § Repo Authoring, **Engine builds**).

### Docs and bkit-repo links

#### [MODIFY] `.bkit/core/.bkit/README.md`

- Line 306: the doc set reads `.bkit/{authoring,cli,cloud,install,jsonl,LICENSE,providers,prompts,router,templates,trackers,workflows,README}.md`.
- Lines 436 and 437: the File cell links the source on GitHub, for example ``[`pipeline.md`](https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/pipeline.md)``; the Purpose cell says the doc ships in the package and is not copied into `.bkit/`.

#### [MODIFY] `.bkit/core/.bkit/comparison.md` and `.bkit/core/.bkit/pipeline.md`

- Delete the `{{BKIT_MANAGED_MARKER}}` line and its blank line.
- `comparison.md` lines 6, 16 and 28 and `pipeline.md` line 6 name each other as `.bkit/core/.bkit/{doc}.md`; the relative link `(pipeline.md)` on line 28 stays.

#### [MODIFY] bkit-repo-only files

- `.agents/docs.md` (below `bkit:end`), lines 77 and 78: Doc cell `.bkit/core/.bkit/pipeline.md` and `.bkit/core/.bkit/comparison.md`.
- `README.md` (lines 17 and 123) and `DETAILS.md` (25 links on lines 17, 35, 39, 62, 66, 84, 85, 86, 88, 89, 102, 187, 208, 304, 581, 596, 611, 613 and 660): `.bkit/comparison.md` → `.bkit/core/.bkit/comparison.md`, `.bkit/pipeline.md` → `.bkit/core/.bkit/pipeline.md`, anchors kept. `DETAILS.md:499` names a different file (`…-compression-proxy-comparison.md`) and stays.
- `scripts/readme/readme-art.mjs` lines 190 and 202: read `.bkit/core/.bkit/comparison.md`.
- `.claude/agents/utility-pre-release-check.md:95`, `.codex/agents/utility-pre-release-check.toml:82`, `.opencode/agents/utility-pre-release-check.md:93`: `.bkit/pipeline.md` → `.bkit/core/.bkit/pipeline.md`. These three are hand-authored copies (`.bkit/core/.bkit/prompts.md:137`), not generated mirrors.

#### [DELETE] `.bkit/comparison.md` and `.bkit/pipeline.md` (the bkit repo's installed copies)

- Deleted by hand in Task 4, before `pnpm tsx .bkit/core/engine/cli.ts upgrade` runs: they are this repo's tracked files, and no engine code deletes them. The same `upgrade` run re-renders `.bkit/README.md` and prunes both entries from `.bkit/version`, because the files are gone.

### Tests

- [MODIFY] `.bkit/core/engine/install/manifest.test.ts`: `byteEqualDocs` and the `toContain(".bkit/comparison.md")` / `toContain(".bkit/pipeline.md")` lines (`:199`, `:202`, `:486`, `:487`).
- [MODIFY] `.bkit/core/engine/install/modules/core.integration.test.ts`: `DOCS` (`:470`) and new cases.
- [MODIFY] `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: one new CLI case.
- [MODIFY] `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: new cases; the `shipped docs carry no internal identifiers` corpus (`FILES`) also takes every `.bkit/core/.bkit/*.md`, so `comparison.md` and `pipeline.md` stay scanned after they leave the manifest (they still ship in the package and the README links to them).

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `.bkit/comparison.md` (the bkit repo's installed copy) | `.bkit/core/.bkit/comparison.md`, the tracked source the repo's links now name | DELETE | Deleted by hand in Task 4; nothing reads it once the links are repointed, and install no longer refreshes it. |
| `.bkit/pipeline.md` (the bkit repo's installed copy) | `.bkit/core/.bkit/pipeline.md` | DELETE | Same as above. |
| `CORE_MANIFEST` entries for `.bkit/comparison.md` and `.bkit/pipeline.md` (`manifest.ts:147`, `:153`) | The package sources under `.bkit/core/.bkit/`, linked from the `.bkit/README.md` rows on GitHub | DELETE | Install no longer writes them; uninstall no longer lists them, so it leaves an old copy in place (decision `1168-no-migration-retired-doc-copies-stay`). |
| UPDATE: `.bkit/core/engine/install/manifest.test.ts` — `byteEqualDocs` names and the `toContain(".bkit/comparison.md")` / `toContain(".bkit/pipeline.md")` assertions | the Task 1 case asserting the manifest lists neither | DELETE | The old assertions pin the copy this change removes. |
| UPDATE: `.bkit/core/engine/install/modules/core.integration.test.ts` — `comparison.md` and `pipeline.md` in `DOCS` | the Task 1 case asserting a fresh install writes neither | DELETE | Same. |

No test file becomes obsolete as a whole.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/migrations.md` | None — no migration (Q1). |
| `.bkit/core/.bkit/README.md` | The doc-set row (line 306) and the Key files rows (lines 436 and 437), Task 3; re-rendered into `.bkit/README.md` by Task 4. |
| `.bkit/core/.bkit/comparison.md`, `.bkit/core/.bkit/pipeline.md` | No `{{BKIT_MANAGED_MARKER}}` line; cross-references use `.bkit/core/.bkit/` paths (Task 3). |
| `.agents/docs.md` | `Project Documents` rows for the two docs point at `.bkit/core/.bkit/` (Task 3). |
| `README.md`, `DETAILS.md` | Links to the two docs point at `.bkit/core/.bkit/` (Task 3). |
| `docs/decisions.jsonl` | Written at plan time and at Gate 1: the five `1168-*` decision rows on the `Ledger rows` line. |
| `docs/deferrals.jsonl` | Written at plan time: the four `1168-*` deferral rows on the `Ledger rows` line, one per `Out of Scope` row. |
| `docs/knowledge.jsonl` | None in this change; the `kn-13-…` correction is an `Out of Scope` row. |
| `docs/architecture.md` | None — `.bkit/core/.bkit/` stays the home of the two docs (§ File placement). |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None — no database. |
| `docs/design.md` | None. |
| `docs/testing.md` | None — new cases land in existing files at existing tiers. |
| `docs/observability.md` | None — no new log line. |
| `docs/capabilities.md` | Regenerated by `pnpm bkit:graph:refresh` only if `pnpm bkit:graph:check` reports drift after the engine edits. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | — |
| **Code** | `git revert {COMMIT}` | A revert puts both names back on `BKIT_CANONICAL_DOCS` and the manifest, so the next `bkit install` or `bkit upgrade` in any project writes both copies again (Tier 1), refreshing any old copy a project kept. The revert also restores the bkit repo's own two tracked copies. |
| **Risk window** | Between a project's upgrade to the release and a revert | A new project has no local copy, and an older project's copy is stale; the README links still open the docs on GitHub. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Build order: stop the copy (Task 1), then the reader test (Task 2), then docs and links (Task 3), then the re-render, build and dogfood run (Task 4). No task builds a migration (Q1, decision `1168-no-migration-retired-doc-copies-stay`).

All four tasks share one group, so the build records every planned test red against the code as it stands before Task 1. Each `TEST FIRST` test is therefore worded to fail on that code: the upgrade, dry-run and CLI cases seed copies whose bytes differ from the rendered package source (a literal `v6.2.0` managed marker line), so today's copy pass rewrites them, records a write and makes `check` report them; and the payload-reference test names `comparison.md` and `pipeline.md` itself instead of deriving them from `BKIT_CANONICAL_DOCS`. Each task's `DONE WHEN` runs only the tests that task can make pass; a whole test file runs in the last task that adds tests to it.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Stop copying unread reference docs

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Stop installing and refreshing `comparison.md` and `pipeline.md`
  - **READ:** `docs/testing.md`: § Where tests live and § Which tier does a behaviour need?
  - **READ:** `#715 — upgrade retires a 5.2.4 .bkit/lite.md` in `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the CLI test shape to follow, with literal earlier-release bytes.
  - **READ:** `listRenderedOutputs` in `.bkit/core/engine/install/modules/index.ts`: the second reader of `BKIT_CANONICAL_DOCS`; it needs no change.
  - **UPDATE:** `BKIT_CANONICAL_DOCS` in `.bkit/core/engine/install/modules/core.ts`: drop `comparison.md` and `pipeline.md`; the comment states that a doc is listed only when a project-side file names it, with `LICENSE.md` listed for the MIT notice, and drops the claim that the docs are read package-side at runtime.
  - **UPDATE:** `runCoreModule` in `.bkit/core/engine/install/modules/core.ts`: the comment above the `runBkitDocs` call (`:2037-2039`) stops listing `comparison` and `pipeline`.
  - **UPDATE:** `CORE_MANIFEST` in `.bkit/core/engine/install/manifest.ts`: delete the `.bkit/comparison.md` and `.bkit/pipeline.md` entries and the runtime-read claim in the comment above the doc entries.
  - **UPDATE:** `.bkit/core/engine/install/manifest.test.ts`: `byteEqualDocs` loses both names; the `toContain(".bkit/comparison.md")` and `toContain(".bkit/pipeline.md")` lines (`:486`, `:487`) give way to a case asserting the core manifest lists neither.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: `DOCS` (`:470`) loses both names. Three new cases in `bkit canonical docs pass (runBkitDocs, #218)`: a fresh install writes neither file; an upgrade run on a project holding both docs as fixed earlier-release bytes (a literal first line `<!-- bkit:managed v6.2.0 — do not edit; run \`bkit upgrade\` to refresh -->` and fixed body text, never rendered from the current source) leaves both files byte for byte and records no write for either path; and the same seed under dry run records no write for either path and prints no line naming them.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: a describe block in the shape of `#715 — upgrade retires a 5.2.4 .bkit/lite.md` that installs through the CLI, then writes both docs as the same fixed earlier-release bytes and records their hashes in `.bkit/version`. It asserts that `check` exits 0 and names neither path, `upgrade` leaves both copies byte for byte, `check` still exits 0, and `uninstall --yes` leaves both copies in place.
  - **DONE WHEN:** `BKIT_CANONICAL_DOCS` holds 13 names; `pnpm vitest run .bkit/core/engine/install/manifest.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/manifest.test.ts` `the core manifest lists no .bkit/comparison.md and no .bkit/pipeline.md` fails on the manifest still listing ".bkit/comparison.md"
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `a fresh install writes no .bkit/comparison.md and no .bkit/pipeline.md` fails on install still writing both copies
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `upgrade leaves an earlier-release .bkit/comparison.md and .bkit/pipeline.md byte for byte and records no write for them` fails on the copy pass overwriting both copies with the current rendered source
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `under dry-run records no write for an earlier-release .bkit/comparison.md or .bkit/pipeline.md` fails on the dry run recording a write for both paths
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `upgrade from an earlier-release install: check names neither retired doc, upgrade leaves both copies byte for byte, check exits 0, and uninstall leaves both copies` fails on `check` exiting 1 and naming both copies as stale, and `upgrade` rewriting them

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add the test that fails when a canonical doc has no project-side reader
  - **READ:** `walkMarkdown` in `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: the file walker to reuse.
  - **READ:** `REPO_ROOT` in `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: the repo root the walk starts from.
  - **UPDATE:** `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: a new describe block imports `BKIT_CANONICAL_DOCS` and, for each name except `LICENSE.md`, requires at least one file under `.bkit/core` (outside `.bkit/core/.bkit/`), `.bkit/shared` or `.bkit/templates` that names `.bkit/{doc}` — leaving out `*.test.ts`, `*.test.mjs`, `fixtures/`, `__snapshots__/`, `.bkit/core/engine/install/manifest.ts` and `.bkit/core/engine/install/modules/core.ts`; it asserts the list of unread names equals `[]`.
  - **UPDATE:** `FILES` in `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`: the `shipped docs carry no internal identifiers` corpus also takes every `.bkit/core/.bkit/*.md` (through `walkMarkdown`), so `comparison.md` and `pipeline.md` stay scanned once they leave the manifest.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts -t "every canonical doc except LICENSE.md has a project-side reader"` passes; `pnpm vitest run .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts -t "shipped docs carry no internal identifiers"` passes and its corpus lists `.bkit/core/.bkit/comparison.md` and `.bkit/core/.bkit/pipeline.md`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` `every canonical doc except LICENSE.md has a project-side reader` fails on the unread list holding "comparison.md" and "pipeline.md"

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Point the README rows and the bkit repo's own links at a copy a reader can open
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
  - **DEPENDS ON:** 1, 2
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

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Rebuild, delete this repo's own copies, re-render and dogfood the footprint
  - **READ:** `.agents/rules.md`: § Repo Authoring, **Engine builds**, **Install to mirror** and **Verify before complete**.
  - **UPDATE:** `dist/install/modules/core.js`: rebuilt with `pnpm build`, with the rest of `dist/`.
  - **UPDATE:** `dist/install/manifest.js`: rebuilt by the same `pnpm build`.
  - **DELETE:** `.bkit/comparison.md`: the bkit repo's own tracked copy, deleted by hand before the `upgrade` run; no engine code deletes it.
  - **DELETE:** `.bkit/pipeline.md`: deleted the same way.
  - **UPDATE:** `.bkit/README.md`: re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - **UPDATE:** `.bkit/version`: both hash entries pruned by the same `upgrade` run, because the files are gone.
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `.bkit/comparison.md` and `.bkit/pipeline.md` are absent and `.bkit/version` has no entry for either; the `upgrade` output names neither path; `node dist/cli.js check` exits 0; `node scripts/readme/readme-art.mjs "$(mktemp -d)"` exits 0 after the copies are gone (the temp output folder keeps it from writing into `.github/assets/`); in a scratch project outside the repo, made with `git init` and `npm init -y` (install refuses a folder with no `.git`), `node <repo>/dist/cli.js install --claude` writes neither file, a seeded earlier-release pair with recorded hashes keeps the same `shasum` after `node <repo>/dist/cli.js upgrade --auto-apply`, `node <repo>/dist/cli.js check` exits 0 and names neither path, and `node <repo>/dist/cli.js uninstall --yes` leaves both seeded files in place.
  - **TEST FIRST:** n/a — a rebuild, a re-render of generated copies, a deletion of this repo's tracked copies and a dogfood run, with no behaviour change of its own.

<!-- bkit:task 4 end -->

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
- [ ] **Verify observability:** not applicable — the change adds no log line.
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
- [ ] **Unit (`.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`, `.bkit/core/engine/install/manifest.test.ts`):** the reader rule, the payload-reference rule, the README links and the manifest; pure file-system reads of the repo.
- [ ] **Integration (`.bkit/core/engine/install/modules/core.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`):** a fresh install, an upgrade and a dry run on a seeded earlier-release footprint, and the full CLI install → check → upgrade → check → uninstall path that leaves the old copies in place; each case uses its own temp project and removes it afterwards.
- [ ] **Apply local migrations:** none — no database.
- [ ] **Run all tests:** `pnpm bkit:gate:static-unit-integration` passes.
- [ ] **Graph register:** `pnpm bkit:graph:check` passes, after `pnpm bkit:graph:refresh` if the engine edits moved it.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch directory outside the repo, run `git init` and `npm init -y`, then `node <repo>/dist/cli.js install --claude`; `ls .bkit/` shows no `comparison.md` and no `pipeline.md`.
- [ ] **Step 2:** In a project installed by the current release (6.3.x), note `shasum .bkit/comparison.md .bkit/pipeline.md`, then run `node <repo>/dist/cli.js upgrade --auto-apply`; the output names neither path, and `shasum` prints the same two hashes.
- [ ] **Step 3:** In the same project, run `node <repo>/dist/cli.js check`; it exits 0 and names neither path.
- [ ] **Step 4:** Open `.bkit/README.md` in the upgraded project; the `pipeline.md` and `comparison.md` rows open the docs on GitHub.
