Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** On a branch diff over 10,000 lines, holistic verify's Step 7 never reads the omitted ceiling record from git and has no lowered-ceiling exemption, so it still logs the owner's raise (or a lowered ceiling) as `INTEGRATION: ... — Fixable: false` before reaching Step 9
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:87` · **Goal:** in
  - **DONE WHEN:** Step 7's ceiling bullet at `.bkit/core/prompts/bkit-build-plan-verify.md:87` either carries or explicitly points to Step 9's ceiling rule (partial-diff `git diff` lookup and lowered ceiling = `no gap`), keeping `bkit-text-ceiling.json`, `` `reason` `` and `no gap` (never `not a gap`, which `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:1524` forbids in the 1500-char slice from Step 7). The existing Step 7 test at `workflow-shape.test.ts:3717-3727` asserts `no gap` on Step 7's ceiling bullet line itself rather than the whole Step 7 slice (where line 86's decision-record bullet already satisfies `/no gap/`). All five host mirrors and `.bkit/instructions.md` are re-synced, and `pnpm bkit:text:ceiling check` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet` fails on `.bkit/core/prompts/bkit-build-plan-verify.md:87` because Step 7's `bkit-text-ceiling.json` bullet says only "A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`." — it has neither a reference to Step 9's ceiling rule nor any partial-diff (`partial diff coverage` / `not shown whole` / `git diff`) or `lowered` clause. Holistic diffs (`tmp/bkit-diff-{FID}.md`, `.bkit/workflows.md:271`) cover the whole branch and cross `DIFF_GUARD.fullLines` (10,000 lines, `.bkit/core/engine/commands/workflow/context.ts:864`) more often than group diffs, Protocol line 25 runs steps sequentially, and Step 4 (`:68`) sets `Verdict` = `FAIL` immediately upon any `Fixable: false` gap.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** On every real partial diff touching the ceiling file, Step 9's partial-diff lookup fails silently because `scripts/gate/bkit-text-ceiling.json` sits past character 13,000 of line 2 (`# not shown whole:`) where `Read` truncates at 2,000 characters, and "run `git diff` over the header's range first" omits `-- scripts/gate/bkit-text-ceiling.json` (dumping 10k–98k lines unscoped, or exiting 0 with 0 lines on bare `-- bkit-text-ceiling.json`)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:106` · **Goal:** in
  - **DONE WHEN:** Step 9's ceiling bullet at `.bkit/core/prompts/bkit-build-plan-verify.md:106` triggers its `git diff` lookup whenever the supplied diff carries the `partial diff coverage` header (line 1, ~250 chars, never truncated) rather than relying on spotting the file at the end of line 2 (`# not shown whole:`), and explicitly scopes `git diff` with `-- scripts/gate/bkit-text-ceiling.json` over the header's `<range>` (never naming `origin/dev`, per `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts:577`; compare `.bkit/core/prompts/bkit-build-challenge-2.md:66`). If `not shown whole` or standalone `` `git diff` `` is replaced, the tests step takes over the Task 4 test at `workflow-shape.test.ts:3740-3744`. All five host mirrors and `.bkit/instructions.md` are re-synced, and `pnpm bkit:text:ceiling check` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` fails on `.bkit/core/prompts/bkit-build-plan-verify.md:106` because Step 9's ceiling bullet names neither `partial diff coverage` nor `scripts/gate/bkit-text-ceiling.json` (nor `-- scripts/gate/bkit-text-ceiling.json`). In all 3 partial diffs on record that touch the ceiling record (`docs/plans/202611/logs/1019-git-rules-shell/build-diff-3-2.md` and `build-diff-3-3.md`: line 2 is 27,865 bytes, record at offset 27,455; `docs/plans/202611/logs/1103-shell-cancellation-test/build-diff-1-1.md`: line 2 is 13,150 bytes, record at offset 13,128), `writeDiffArtifact` (`.bkit/core/engine/commands/workflow/context.ts:1000,1005`) joins sorted paths onto one line, placing `scripts/gate/bkit-text-ceiling.json` past the 2,000-byte line cap (`context.ts:12,191` and Claude `Read`), while line 1 (`# partial diff coverage: <range> ...`) is 249 bytes. Running `git diff <range> -- bkit-text-ceiling.json` using the bare filename in line 106 exits 0 with 0 lines, whereas `-- scripts/gate/bkit-text-ceiling.json` returns the record's diff; unscoped `git diff <range>` dumps 10,000–98,000+ lines.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A `reason` change on one folder (`prompts`) in `scripts/gate/bkit-text-ceiling.json` satisfies the file-level exemption for the other folder (`workflows`) even when `workflows` is raised with its own `reason` unchanged
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:106` · **Goal:** in
  - **DONE WHEN:** `.bkit/core/prompts/bkit-build-plan-verify.md:87` and `:106` scope the `reason`-change exemption and the unchanged-ceiling check per folder (`prompts` / `workflows`, e.g. a folder's `reason` change and that folder's ceiling unchanged) instead of file-wide (`in bkit-text-ceiling.json` / `with the file unchanged`). All five host mirrors and `.bkit/instructions.md` are re-synced, and `pnpm bkit:text:ceiling check` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's ceiling rule checks reason and unchanged ceiling per folder, not file-wide` fails on `.bkit/core/prompts/bkit-build-plan-verify.md:106` (and `:87`), which says "A `reason` change in `bkit-text-ceiling.json`" and `with the file unchanged` without mentioning `folder` or `tier`, even though `scripts/gate/bkit-text-ceiling.json` has two independent entries (`prompts` and `workflows`) and `next()` in `scripts/gate/bkit-text-ceiling.mjs:365-376` updates `reason` only for folders whose ceiling changed. Rated `LOW` under `.agents/rules.md` Project Rules § Threat model because `updateCeilings` (`bkit-text-ceiling.mjs:452-459`) writes the new `reason` on every rising folder and `check` (`:347-355`) rejects an unraised over-ceiling folder, so triggering a mismatch requires hand-editing the JSON record.

<!-- bkit:task 3 end -->
