Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202611/985-install-settings-merge-plan.md
Holistic attempt: 4

**Q2 — Task 5:** The test catalogue does not yet list the four tests the challenge fixes added, so a reader looking for what covers the one-line naming of a planted hook command or event key, the failed OpenCode write, or the replaced webfetch map finds nothing. Should the two catalogue rows in `docs/testing.md` (`:927` for `write.test.ts`, `:1082` for the OpenCode retired keys) name those four tests?
A) Accept — the gap is recorded as accepted and the build moves on with the catalogue missing the four tests
B) Fix now — one more fix round adds the four tests to the two rows before the build moves on
Recommended: B) Fix now — step 1: a test catalogue that omits tests the build added is an incomplete doc change, and the fix is two row edits
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 5:** Two docs now state behaviour the code no longer has. `.bkit/core/.bkit/install.md:233` (and its rendered copy `.bkit/install.md`) and `docs/migrations.md:55` say a retired key holding another value is always kept with a warning, but the same run now replaces a `permission.webfetch` map with the shipped value and gives no warning; neither doc says a hook command or event key from the person's file is named on one line. Should both docs be corrected and the mirror re-rendered?
A) Accept — the gap is recorded as accepted and the build moves on with both docs describing the old behaviour
B) Fix now — one more fix round corrects both docs and re-renders `.bkit/install.md` before the build moves on
Recommended: B) Fix now — step 1: a doc that contradicts the code is incorrect, and agents act on these docs
Default if unanswered: the run waits for you; taken as B when nobody can be asked
