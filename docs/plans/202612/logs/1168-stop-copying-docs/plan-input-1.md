## Session Prompt — this run's, newer than everything below

/bkit-plan https://github.com/cbartens/bkit/issues/1168

## Issue description — oldest

From [#1163 — Agents load whole reference docs to read one section](https://github.com/cbartens/bkit/issues/1163) (its change 4). Split out on the owner's go, 2026-12-04.

### Problem

`bkit install` and `bkit upgrade` copy every doc in `BKIT_CANONICAL_DOCS` (`.bkit/core/engine/install/modules/core.ts`, 15 docs, 1,361,571 bytes on `dev` today) into each project's `.bkit/`. Some of them are written for people evaluating bkit, not for the project's agents. Each copy costs the project disk space, upgrade diff noise, and search hits an agent can land on and read.

#1163 assumed the copies are not needed because docs are read from the package at runtime through `getBkitDocsRoot`. That is not so. `getBkitDocsRoot()` (`.bkit/core/engine/shared/package-roots.ts:186`) is used to read only `prompts.md` (`install.ts:316`, `uninstall.ts:1292`, `upgrade.ts:865`, `opencode.ts:44`) and `trackers.md` (`template-copies.ts:178`), plus the copy step itself (`core.ts:324`). A project's agents read the copies in the project's `.bkit/`. So a doc can stop being copied only when no file that a project's agents, hooks or engine read names it.

#1163 also quoted the audit's count of five maintainer-only docs, 717 KB. The finding does not say which five, no report under `docs/audits/` lists them, and the evidence below does not reproduce it.

**Evidence.** For each doc, the files that name `.bkit/{doc}.md` in `.bkit/core` (outside `.bkit/core/.bkit/`), `.bkit/shared` and `.bkit/templates`, leaving out tests, fixtures, render snapshots, and the copy lists themselves (`manifest.ts`, `core.ts`):

<!-- prettier-ignore -->
| Doc | Bytes | Files that name it | Examples | Verdict |
| --- | --- | --- | --- | --- |
| `authoring.md` | 84,640 | 65 | `.bkit/core/.agents/{context,docs,rules,skills}.md`, 36 doc templates, 9 prompts, `gateguard-engine.js` | Project agents read it |
| `cloud.md` | 72,649 | 7 | `tips/catalogue.ts`, `install/cloud-env.ts`, `.bkit/shared/.claude/bkit-cloud.md`, `bkit-cloud-bootstrap.sh` | Project agents read it |
| `cli.md` | 49,945 | 5 | `.bkit/core/.agents/docs.md:32`, `tips/catalogue.ts:697`, `cli.ts` | Project agents read it |
| `comparison.md` | 21,822 | 0 | Named only by `README.md:437` and `pipeline.md`; its Purpose line says it is for human readers and not part of the agent workflow | **No project reader** |
| `install.md` | 51,369 | 3 | `bkit-audit-adoption.md:42`, `tips/catalogue.ts`, `templates/docs/setup.md:42` | Project agents read it |
| `jsonl.md` | 64,034 | 40 | 22 prompts, 6 workflows, `.agents/rules.md` | Project agents read it |
| `LICENSE.md` | 1,400 | 0 | none | Keep: the MIT licence notice must ship with the copied text |
| `pipeline.md` | 29,921 | 0 | Named only by `README.md:436` and `comparison.md`; its Purpose line says it is not one of the docs agents load during a workflow | **No project reader** |
| `providers.md` | 140,108 | 22 | `.bkit/core/.agents/context.md`, 12 hook files, `cloud-env.ts`, `.bkit/shared/.bkit/.env.example` | Project agents read it |
| `prompts.md` | 144,266 | 13 | `.agents/docs.md`, `templates/docs/security.md`, 9 engine files; it also holds the project's own `## Model Overrides` | Project agents read it |
| `router.md` | 3,047 | 2 | `.bkit/core/AGENTS.md:8` routes `bkit-{command}` prompts to it; `.agents/docs.md:33` | Project agents read it |
| `templates.md` | 121,564 | 36 | 6 prompts, 15 template and shared files, 10 engine files | Project agents read it |
| `trackers.md` | 101,948 | 23 | 8 prompts, 9 engine files | Project agents read it |
| `workflows.md` | 427,520 | 16 | `.agents/docs.md`, 4 doc templates, 5 engine files | Project agents read it |
| `README.md` | 47,338 | 5 | `bkit-preflight.sh` (Claude and Cursor hooks), `bkit-audit-adoption.md`, `bkit-audit-agents.md`, `core.ts:2186` post-install message | Project agents read it |

On this evidence two docs, `comparison.md` and `pipeline.md` (51,743 bytes), have no project reader.

### Outcome

A project's `.bkit/` holds only bkit docs that its own agents, hooks or engine read, and a project installed by an earlier release loses the copies it no longer needs on its next `bkit upgrade`.

### Success criteria

1. A fresh `bkit install` writes no `.bkit/comparison.md` and no `.bkit/pipeline.md`.
2. `bkit upgrade` on a project installed by the previous release removes both copies, and a second run changes nothing.
3. `bkit uninstall` after that upgrade leaves no leftover copy.
4. A test fails when a doc in `BKIT_CANONICAL_DOCS` is named by no project-side file, with `LICENSE.md` the one named exception.
5. The `.bkit/core/.bkit/README.md` rows for the dropped docs (lines 436 and 437) link to a copy a reader can open.

### Constraints and non-goals

- **The migration needs the owner's yes at the plan's decision pause.** Removing files from every installed project is a migration. It must be idempotent, run inside the install and upgrade path, be tested against a project in the old shape, and add one row to `docs/migrations.md`.
- Remove only a copy whose bytes match a released version of that doc. Both are Tier 1 (fully managed), but a project may have edited one anyway.
- Uninstall is driven by the install manifest (`getInstallManifest` in `.bkit/core/engine/install/manifest.ts`). Taking a doc off the manifest must not strand an old copy on uninstall.
- The pinned doc lists in `.bkit/core/engine/install/manifest.test.ts` (`byteEqualDocs`) and `.bkit/core/engine/install/modules/core.integration.test.ts` (`DOCS`) change with `BKIT_CANONICAL_DOCS`.
- Not in scope: shrinking docs that project agents do read, such as `workflows.md` (427,520 bytes).

### Open questions

- Where should the README rows for the dropped docs link: the `.bkit/core/.bkit/` path (a gitignored symlink view of the installed package, which does not exist on a fresh clone until install runs) or the copy on GitHub?
- Should `.bkit/authoring-prompts.md` join the list once [#1167 — Split authoring.md so a doc edit loads only the doc rules](https://github.com/cbartens/bkit/issues/1167) lands? Its rules cover `.bkit/core/prompts/` and `.bkit/core/workflows/`, which only exist in the bkit repo. The test in success criterion 4 settles it the same way as the other docs.

### References

- [#1163 — Agents load whole reference docs to read one section](https://github.com/cbartens/bkit/issues/1163)
- [#1167 — Split authoring.md so a doc edit loads only the doc rules](https://github.com/cbartens/bkit/issues/1167)
- [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012) (finding T8)
- [#1100 — Area: Agent prompts, context and skills](https://github.com/cbartens/bkit/issues/1100)
- `docs/migrations.md`
- `.bkit/core/engine/install/modules/core.ts` `BKIT_CANONICAL_DOCS`, `runBkitDocs`
