Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

**Scope:** by the manager's order, this report covers only the two edge cases that `deferred-sweep-1.md` listed as `Lazy`, and the merge commit `b6ddccee8`. `deferred-sweep-1.md` covers everything else. Checked at `679dd1844` with text search and Git reads only. No test suite was run.

<!-- prettier-ignore -->
| Item | Status | Evidence |
| --- | --- | --- |
| One question covers two edits, and only one passes the test (plan line 71) | Delivered | `.claude/commands/manage.md:210`: "have the worker split it, decide those, and ask the owner about the rest". The engine supports it: for a `Sensitive files` question, `whoMayAnswer` (`open-decision.ts:2000`) looks for owner-only paths in that question's own title and text, so each half gets its own answerer |
| The owner reverses a manager decision later (plan line 73) | Delivered | `.claude/commands/manage.md:231`: "The newest owner answer counts if the owner changed or withdrew a decision. **If** it reverses a decision of yours → undo that change." |
| All five `manage` copies carry the same change | Delivered | The added and removed lines of `679dd1844` have one checksum in all five files, and so does the whole of § Decisions and worker pauses |
| The merge keeps both sides | Delivered | See below |

**Limit of the first edge case, no gap:** a plan review cannot be split. The build writes it as one question, and the engine sends all of it to the owner when the plan lists an owner-only file. The plan asks for exactly that (test matrix, Task 2), and `manage.md` § Decisions and worker pauses, step 4 covers the refusal.

### Merge commit `b6ddccee8`

- **Files from `dev`:** `dev` changed 83 files since the common base `da7ed854e`. The 73 that the branch had not touched are identical to `dev`, in the merge and at `679dd1844`.
- **Files from the branch:** of the 271 files that only the branch changed, all are identical to the branch except the five `manage` copies. Those differ by the one deliberate line.
- **Files changed on both sides (10):** compared line by line with the base and both parents, for the eight below.

  <!-- prettier-ignore -->
  | File | Lines: base, branch, `dev`, merge | Lost | Extra |
  | --- | --- | --- | --- |
  | `docs/deferrals.jsonl` | 1141, 1160, 1146, 1165 | 0 | 0 |
  | `docs/failures.jsonl` | 605, 608, 614, 617 | 0 | 0 |
  | `docs/knowledge.jsonl` | 200, 202, 202, 204 | 0 | 0 |
  | `.bkit/issues.jsonl` | 285, 286, 286, 287 | 0 | 0 |
  | `.bkit/stats.jsonl` | 1192, 1196, 1196, 1200 | 0 | 0 |
  | `.bkit/friction.jsonl` | 67, 132, 98, 163 | 0 | 0 |
  | `docs/testing.md` | 1199, 1199, 1200, 1200 | 0 | 0 |
  | `docs/roadmap.md` | 245, 246, 246, 248 | 0 | 1, see the finding |

- **`docs/decisions.jsonl`:** only the branch changed it, and its 1330 rows are unchanged.
- **`docs/testing.md`:** it holds the branch's four rewritten lines and the new `dev` row for `lint-staged.integration.test.ts`.
- **`DETAILS.md` and `docs/capabilities.md`:** these were the only conflicts, all on the generated symbol count of `scripts/gate`. The merged value, 98 symbols in 4 files, fits both sides: 89 at the base, plus 2 from the branch and 7 from `dev`. This is arithmetic only. `pnpm bkit:graph:check` was not run.
- **The deliberate line in § Cloud builds** (`.claude/commands/manage.md:625`): it is the same in all five copies. It now asks only about a foreign commit that the run-start answer does not allow, which matches § Opening round, step 9, § Push, step 2 and the **Authority** rule.

**Finding (cosmetic, does not block):** `docs/roadmap.md:26-27` holds two `_(refreshed …)_` lines, `2026-12-30T16:12:17Z` from the branch and `2026-12-30T15:30:14Z` from `dev`. The file merges with `merge=union`, which keeps both. The same doubling is on `dev` in earlier commits (`39b19d9b1` has four). The next roadmap refresh writes one line again (`roadmap.ts:163`), so no hand edit is needed.

## Blocking Deferrals

None

## Test Coverage Review

The scan was not repeated, by the manager's order. `deferred-sweep-1.md` holds its 9 hits. Since that report, the only test files that changed on the branch are `lint-staged.integration.test.ts` and `dogfood-templates.test.ts`. Both came from `dev` and are identical to it.

## Exempt Deferrals

None new. `bkit ledgers triage` was not run, because it can write rows and this run may write none. The list in `deferred-sweep-1.md` stands, and so does its open question to the owner on the debug approval of a guard fix.

## Lazy Deferrals

None. `1376-edge-case-one-question-two-edits` and `1376-edge-case-undo-after-owner-reversal` are both delivered by `679dd1844`, so neither needs the ledger row that `deferred-sweep-1.md` asked for. `docs/deferrals.jsonl` holds no row for either key.

## Handover Notes

None
