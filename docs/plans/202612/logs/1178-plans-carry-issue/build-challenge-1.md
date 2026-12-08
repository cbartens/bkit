Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The plan writer derives its own `Derived Test Matrix` row that touches an owner's issue `Out of Scope` item, and the `except what ... needs` carve-out drops that whole item from the plan with no open question and no record, so the runbook does work the owner wrote this change must not do and the build challenge reviewers never see that non-goal
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/instructions.md:4140`
  - **DONE WHEN:** No agent can settle this, because it decides whether an agent may override the owner's own exclusion. The issue form defines the section as "Nearby work this change must not do" (`.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml:114`). Meanwhile `**Suggested Scope Expansion:**` (`.bkit/core/prompts/bkit-plan-generate.md:51`) lets far weaker adjacent work join ONLY through design scope or a human decision. Today the `Derived Test Matrix` rows the same writer derives in the same pass can pull an excluded item in with neither. An item that is only partly needed (for example "parser changes beyond the new rule") is dropped whole, so its unneeded remainder disappears too. The owner picks one: A) an issue `Out of Scope` item that plan work needs becomes an open question with `Default if unanswered` = the plan stops at Gate 1 until you answer; B) it stays runbook work, but the plan still copies the item word for word into `Out of Scope` in a row marked as pulled in, naming the row that needs it, so the challenge reviewers see the boundary; C) only a design item (owner-gated input that is newer than the issue) may pull it in, never a `Derived Test Matrix` row the plan writer derives, and any other conflict (including the issue's own `Success Criteria` contradicting its own `Out of Scope`) follows A. The deferral row `1178-plans-carry-issue-challenge-security-nongoal-exempt` (`docs/deferrals.jsonl:621`) asks a related owner question about the opposite direction, so it can be decided alongside this one. After the decision, `plan-out-of-scope` says the chosen route, `pnpm instructions:sync` puts it in the four plan prompts, and `pnpm bkit:text:ceiling check` prints ok.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-out-of-scope never drops a needed issue Out of Scope item without a record` fails on the clause, whose only wording for an issue item that plan work needs is "except what a `Success Criteria`, `Derived Test Matrix` row or design item needs". It has no `open question` (options A and C) and no instruction to keep the item's words in the plan (option B). The test asserts that the copy sentence names the record the owner chose, and that under C a `Derived Test Matrix` row alone does not appear in the carve-out.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The owner answers deferral `1178-plans-carry-issue-challenge-security-nongoal-exempt` with B, opens `build-challenge-2.md` TASK 1 for "the two instructions.test.ts tests" its remediation points at, and finds a different finding there, because challenge round 2 rewrites both round-1 log paths in place and the two hand-written deferral rows keep their test names only in those files
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `docs/deferrals.jsonl:622`
  - **DONE WHEN:** The two hand-written rows `1178-plans-carry-issue-challenge-security-nongoal-exempt` (`docs/deferrals.jsonl:621`) and `1178-plans-carry-issue-challenge-low-bkit-instructions-md-4140` (`:622`) each get a same-`key` update row through `bkit ledgers append`. Each update row writes its test file and test names inline in `remediation` or `description`. Each also replaces the bare `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-{1,2}.md` reference with one pinned to the round-1 commit `c37cf6128` (`c37cf6128:docs/plans/...`), so the fix stays actionable after later rounds rewrite those paths. Today `:622` says "with the instructions.test.ts test named in the finding" and `:621` says "the two instructions.test.ts tests named in build-challenge-2.md TASK 1". This round has already overwritten `build-challenge-1.md`, so that text now lives only in git history.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/ledger-integrity.test.ts` `no open deferral leaves its fix in a challenge log that a later round rewrites` fails on `docs/deferrals.jsonl` lines 621 and 622. The test reads each deferral entity's latest row whose `status` is `OPEN`, matches `remediation` and `description` against `/named in (build-challenge-\d+\.md|the finding)/`, and requires a commit-pinned `references` entry (`/^[0-9a-f]{7,40}:/`). Today exactly these two rows match, and neither carries a pinned reference.

<!-- bkit:task 2 end -->
