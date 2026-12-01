Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- (plan edit) `Acceptance Scenario` § `Narrative` is not word for word from any source. No design doc exists, and the issue has no `Narrative` field (it has Problem, Decision, Success criteria), so the plan composed its own sentence. The contract allows no invention: with no source, both `Narrative` and `Success Criteria` read the `⚠️ MISSING` line. `Success Criteria` are word for word from the issue and stay. Fix: replace the `Narrative` text with `⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds`, or have the owner supply a `Narrative` on the issue and copy it verbatim.

## OPTIONAL

- `Out of Scope` row `1127-debug-workflow-skill-path-handoff` (and its deferral row) says the owner "settled" it out of scope on 2026-11-30. The input only says the owner's comment "settles open questions 2, 3 and 5" and does not say debug is excluded. The row is still `Exempt` (no `Success Criteria`, scenario row or matrix row needs it, and the deferral row exists), but the attribution is not backed by the input. Reword it to cite the issue's Size and Touches list (build and ship workflows, Step 6 prompt, three build prompts), which leave debug out.
- `.bkit/instructions.md` is under `UPDATE` in both TASK 3 (hand edit of the shared clause) and TASK 5 (generated sync). Keep the hand edit in TASK 3 and word TASK 5's line as the regenerate-only check, so a reader cannot take it for a second edit.
- Two `Edge Cases` have no matrix test that checks them: (a) a re-run skips `Read` and duplicate logging for a path already logged `SKILL — read:` (prompt behaviour; add it to the `workflow-shape.test.ts` row or the `buildSummary` dedup assertion); (b) `[skills=false]` makes `buildSummary` omit `## Skills` (not named in the TASK 1 summary test).
- `Reuse Inventory` `Search performed` cells list only in-repo `git grep` / file reads. The contract also expects framework built-ins and current practice. Add a short note, for example that `npx skills` offers no cross-build install history, before the `NEW`-free `EXTEND` decisions are relied on.
- The `Reuse Inventory` prompts row and workflows row each name several files in one `File` cell. Split them, or keep them and name each file in `Justification`, so every `[MODIFY]` file traces to its row.
- Success criterion "on each supported host" is verified only through `hosts.test.ts` mirror parity (TASK 5). State in the `Manual Verification` or `Verification Plan` that the host mirrors are checked to carry the new prompt text.

## OUT OF SCOPE

- Measuring whether a read skill improves the code an agent writes (issue open question 1). The plan already lists it as a future recommendation, and the `## Skills` given-vs-read record is its first data.
- Reading linked reference files beyond `SKILL.md` for every skill. `Q1` handles it as an owner decision. Any broader per-skill read policy belongs in a follow-up.

## Checks run

- Plan-check input (`plan-generate-check.md`): `Problems: 0`, `Existence: 0`, so no plan-check finding to carry.
- Mandated template sections: all present and filled. `Ledger rows` line lists four keys, and all four exist in `docs/decisions.jsonl` and `docs/deferrals.jsonl`. No runbook task writes or checks those rows. TASK 5's `docs/failures.jsonl` closure is a `Success Criteria` item, not one of them.
- Runbook: one group, 5 tasks, 11 `TEST FIRST` tests (caps 5 and 25), at most 5 tests and 2 files per task (caps 10 and 3). Each task has a scope, a `DONE WHEN` and a `TEST FIRST` or an `n/a` reason. `DEPENDS ON` points only to earlier tasks.
- Every scope item has a build task and a verification: handoff (TASK 1), recommend and prune (TASK 2), prompts (TASK 3), ship workflow (TASK 4), catalogs, mirrors and ledger closure (TASK 5).
- `Supersession Inventory` is `None`, which fits: nothing existing is replaced. No `[NEW]` files, so no `NEW` row is needed. Edits sit in `.bkit/core/*` sources, not in a consumer-owned `bkit:start` / `bkit:end` copy, and `.agents/skills.md` is untouched.
- `Open Questions & Assumptions`: `Q1` has lettered options, a `Recommended` and a `Default if unanswered`. Each assumption names what breaks.
