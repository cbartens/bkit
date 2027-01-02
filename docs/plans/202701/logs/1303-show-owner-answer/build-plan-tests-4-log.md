Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SOURCE — TASK 8: accepted-pause lookup, one entry per (month, fid), roots order from .bkit/core/engine/commands/workflow/plans.ts:513
SOURCE — TASK 9: plan-review header and owner Accept from .bkit/core/engine/commands/workflow/open-decision.ts:2176
SOURCE — TASK 9: questionHash of a plan review Q1 from .bkit/core/engine/commands/workflow/open-decision.ts:1743
SOURCE — TASK 9: an Accept approves the protected files of the accepting plan only while its question shows that whole list, from .bkit/core/engine/commands/workflow/open-decision.ts:2219
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed lists a newer pause that waits in a worktree when the other checkout accepted only an older one`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed leaves out an older pause when another checkout holds a newer one that the owner accepted`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/plans.test.ts` `an owner Accept in another checkout takes a waiting pause off the list by the same question, then by age`
NOTE — TASK 8: fails today on count, expected 1, got 0
NOTE — TASK 9: the two-checkout test fails today on count, expected 0, got 1
NOTE — TASK 9: table test: 96 rows, each walked from both checkouts, plus case A, case B, two other checkouts and newest of two accepted pauses; 57 mismatches today, no setup mismatch
NOTE — TASK 9: rows that fail today (age, same and other text alike): older: held open covered unreviewed, held open uncovered reviewed, held open unreadable reviewed, held none covered reviewed, held none covered unreviewed
NOTE — TASK 9: rows that fail today: newer: held open covered unreviewed, held open uncovered reviewed, held open unreadable reviewed, held none covered unreviewed, held none uncovered reviewed, held none unreadable reviewed
NOTE — TASK 9: rows that fail today: tied: held open uncovered reviewed, held open unreadable reviewed
NOTE — TASK 9: named rows that fail today: two other checkouts, newest of two accepted pauses; case A and case B pass today
NOTE — TASK 9: rows that pass today: every other row (70 of 96), including every `same` age row
NOTE — TASK 9: the table test took 2.8 s on this machine (per-test limit 30 s locally, 5 s under CI); the whole file 4.4 s, 44 passed, 3 failed
NOTE — TASK 9: not settled by the rule, left out of the table: same or tied age, accepting plan grown past its approved question, waiting plan lists an unticked file that the accepted question shows; "the Accept covers" reads as not covered through planReviewed (today: listed) or as covered by the question list (off)
NOTE — TASK 9: table test reshaped: every row is its own feature in one setup (107 features), walked once from each of the three checkouts, 209 comparisons
NOTE — TASK 9: settled by the caller: "the Accept covers" means what planReviewed does today; named row added (same age, other text, accepting plan grew past its question, waiting file unticked) with expected listed, and it passes today
NOTE — TASK 9: fails today with 59 mismatches, no setup mismatch; 26 of 96 table rows fail (the same rows as listed above) and 70 pass; 2 of the 6 counted-copy variants fail (older, held open, plan covered, accepter unreviewed, either text)
NOTE — TASK 9: named rows: two other checkouts and newest of two accepted pauses fail today; case A, case B and the grown-plan row pass today
NOTE — TASK 9: the table test now takes about 0.8 s on this machine (was 2.8 s), no timeout raised; the file 2.4 s, 44 passed, 3 failed
