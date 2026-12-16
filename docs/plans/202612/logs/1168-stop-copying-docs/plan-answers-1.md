## Owner answers

Answered by the owner on 2026-12-17, relayed by the v6.5 preparation session.

### Q1 — Build the migration?

**Question:** Removing a file from every installed project is a migration, and the repo rules let it be built only after you say yes. In this repo it removes 2 files and rewrites none: `.bkit/comparison.md` (21,911 bytes) and `.bkit/pipeline.md` (29,921 bytes), both unedited. A) Build the migration. B) Stop copying only, no migration. C) Stop copying and list the paths in uninstall only.

**Answer:** No migration. Stop copying `comparison.md` and `pipeline.md` into projects. They stay in the npm package and on GitHub, as `DETAILS.md` already does. Existing projects keep their old copies, which no longer refresh and which nothing reads. This follows decision `migrations-only-for-exact-shape-engine-readers`, which the owner applied to #993 the same day. Reword success criteria 2 and 3 to "not installed or refreshed". Remove the migration task and its tests, then renumber.

Decision: 1168-no-migration-retired-doc-copies-stay

### Q2 — How does upgrade tell an unedited copy from an edited one?

**Question:** A) Compare against the hash bkit recorded when it last wrote the copy. B) Compare against a hard-coded list of the hash of every released copy.

**Answer:** Dropped. The question only applied to the migration, which Q1 removes.

Decision: none

### Q3 — Where should the README rows for the dropped docs link?

**Question:** A) A web link to the doc on GitHub's main branch. B) A relative link into the package folder that install links into the project. C) Drop the two rows.

**Answer:** A, accepted. The README rows link to the GitHub `main` URLs.

Decision: 1168-readme-rows-link-github-source
