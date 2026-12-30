Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Decisions Taken Without You

- `793-search-is-terms-on-ledgers-query`. Decided by step 4, goal: Same job, same steps.
- `793-no-search-index-measured`. Decided by step 7.
- `793-search-matches-every-version-writes-current-row`. Decided by step 6.
- `793-plan-search-adds-rows-naming-issue-or-files`. Decided by step 7.
- `793-plan-ledger-searches-run-in-fetch-context`. Decided by step 6.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/793-search-ledger-rows/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/793-search-ledger-rows/related-deferrals.md`, `docs/plans/202612/logs/793-search-ledger-rows/related-failures.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-related-issues.md` |
| plan-review | CONCERNS | 8 | 1 | `docs/plans/202612/logs/793-search-ledger-rows/plan-review-1.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-review-2.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/793-search-ledger-rows/plan-v2-reviewed.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/793-search-ledger-rows/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/793-search-ledger-rows/related-deferrals.md`, `docs/plans/202612/logs/793-search-ledger-rows/related-failures.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/793-search-ledger-rows/plan-review-1.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-review-2.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/793-search-ledger-rows/plan-v2-reviewed.md`, `docs/plans/202612/logs/793-search-ledger-rows/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

The narrative and the criteria are the issue's `Outcome` and `Success criteria`, word for word. They are newer than the parent design's, which describe the merged file and all fourteen workstreams. The issue's last two criteria share one item here.

### Narrative

Keyword search over the current rows of the four ledgers, with no runtime beyond Node. The plan and ship related-context readers use it, so reviewers get the rows that match the work, not whole ledgers.

### Success Criteria

1. One command searches the current rows of any of the four ledgers by words, filtered by kind, and returns the strongest matches with a notice when it cut the list.
2. `related-knowledge.md` and `related-decisions.md` hold only the rows that match the plan's query, not every active row, and each says when it was cut.
3. `related-deferrals.md`, `related-failures.md` and `ship-pending-items.md` are written through the same search and still contain every row they contain today.
4. Open deferrals on the surfaces the plan touches, or naming its issue, reach `related-deferrals.md`. The [#1156 — Update step: engine judges whether each review finding was applied](https://github.com/cbartens/bkit/issues/1156) plan run got `None.` while three such rows were open (`883-oos-update-steps-applied-check`, `1156-oos-build-fix-loop-update-check`, `1156-oos-owner-answer-rounds-engine-verdict`); a test on a fixture ledger covers it (deferral `1156-oos-fetch-context-deferrals-fold-incomplete`).
5. Search time on this repo's ledgers (about 2,300 keys) is measured and recorded, with whether an index is needed. Needs no runtime beyond Node.

### Process Sketch

- **WHEN** an agent runs `bkit ledgers query --ledger=decisions --terms="lock timeout"` **→ THEN** it gets the 40 strongest current rows, strongest first, and a notice with the total when more matched.
- **WHEN** a key matches only through an older version **→ THEN** its current row is returned, once.
- **WHEN** `/bkit-plan` reaches Step 4 **→ THEN** one set of search words fills all four related files, and Step 5 saves no ledger file.
- **WHEN** an open deferral names the plan's issue, or a file the plan's tasks change or a folder above it **→ THEN** it is in `related-deferrals.md`, whatever the search words were.
- **WHEN** `/bkit-ship` writes `ship-pending-items.md` **→ THEN** it holds each deferral of the feature once, as its current row.
- **IF** a ledger line cannot be read **→ THEN** the command reports its line number and still returns the other rows.
- **IF** nothing matches **→ THEN** the file says `None.`

### Concrete Example

**Setup:** An agent runs `/bkit-plan` for issue #1156. The plan's tasks change `.bkit/core/workflows/bkit-plan.md`. The search words are the six compound words of the real run. Three open deferrals name #1156, and no row holds two of the words.

**Steps:**

1. Step 4 runs the deferral search with the words and the plan draft → the engine reads the issue number from the feature id and the changed files from the plan's tasks.
2. No row matches by words → the file lists the open rows that name the issue or a changed file, one line each with key, status and summary, issue rows first.
3. A reviewer reads `related-deferrals.md` → it sees all three rows, and opens one in full by searching the ledger for its key. The row with the highest `ts` is the current one.

**Outcome:** The three deferrals the real run missed are in front of the reviewers.

### Edge Cases

The design's Key Edge Cases cover the merge, links, brain update and context loading. None is in the scope of WS-9, and the issue lists none.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| More than 40 rows match by words | The 40 strongest are kept, and the notice gives the total and says the rest was not read. |
| The 40 rows exceed 50 KB | The existing artifact cut applies with its own notice, as today. |
| A key's older version matches and its current row is `SUPERSEDED`, with `--status=ACTIVE` | The key is left out. No older version is returned. |
| A row matches by words and also names the plan's issue | It appears once, whole. |
| The word matches exceed 50 KB and other rows name the issue or files | The word matches are cut. The list of naming rows is added after the cut, so it stays complete. |
| Rows that name the issue or files exceed 200 lines or 50 KB | Issue rows come first, the list is cut, and a notice gives the total. |
| A row names only a folder above a changed file | It is listed, after the rows that name the file itself. |
| The feature id is from Linear or Jira, such as `eng-123-slug` | Rows that name `ENG-123`, in either case, count as naming the issue. |
| The plan draft holds a format error | The tasks that can be read still supply their files. |
| `--plan` names a missing file, or is given without `--fid` | Exit 2 with the reason. No artifact is written, and the clamp log is not emptied. |
| `--terms` holds no word | `ledgers query` exits 2. `ledger-scan` finds no word match, as today. |
| The ledger file is missing | `ledger-scan` writes `None.`; `ledgers query` reports coverage `missing`, as today. |
| A ledger line is malformed: not valid JSON, or not a JSON object | It is reported by line number and never written to the artifact. |
| A ledger row has a bad timestamp or no key | It is reported by line number. It is still searched and written, as `ledgers query` returns it today. |
| The ledger grew between two pages of one search | The old cursor is refused, as today. |
| A run passed Step 4 before the upgrade and resumes at Step 5 | The related file is missing, and Step 5 says so in the reviewer's Context. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** [check this first] the ledger name is the kind filter, because each of the four ledgers holds one kind of row → if one call must search several ledgers at once, `ledgers query` needs a list of ledgers and a mixed ranking.
- **Assumption:** [check this first] the plan draft at Step 4 names its changed files in task blocks the engine can read → if not, only rows naming the issue are added. All 43 replayed drafts had readable tasks, 3 of them with format errors elsewhere.
- **Assumption:** the other builds of run #1147 land first and leave Steps 4 and 5 of `/bkit-plan` as they are → if they change those steps, Task 4 needs a fresh read of both.
- **Q1 — Match older versions of a row:** Should a search also find an entry through words that only an older version of it holds? An earlier recorded decision says the search reads current rows only, and holds unless a measurement shows a gap. The replay of 43 recent plans shows one: 13 matches would vanish from the files even with today's tie order. → The owner or the manager confirms.
  - A) Match every version, and return only the current row — keeps every row the files hold today; a few results show no search word in the text returned.
  - B) Match current rows only — follows the recorded decision as written and saves a few lines of code; drops those matches, against criterion 3.
  - Recommended: A) Match every version, and return only the current row — `Decision order` step 6: more reliable, at the same speed. It refines `546-brain-design-15` and is recorded as `793-search-matches-every-version-writes-current-row`.
  - Default if unanswered: the plan assumes A
- **Q2 — Knowledge rows that name the plan's files:** Should the reviewers' knowledge file also list lessons that name a file the plan changes, or a folder above it, when the search words miss them? With words alone, the file is empty for 22 of 43 recent plans, and today reviewers get every lesson. Criterion 2 says the file holds "only the rows that match the plan's query". → The owner or the manager confirms that "the plan's query" covers the plan's files.
  - A) List them too, one line each — a median of 31 rows and 7 KB more, and past lessons still reach the reviewers; stretches criterion 2, because these rows match no search word.
  - B) Search words only — the smallest file, and criterion 2 as written; half of all plans are reviewed with no lessons at all.
  - Recommended: A) List them too, one line each — `Decision order` step 4, goal `Quality code out`: a reviewer who sees no lesson cannot flag a repeated mistake.
  - Default if unanswered: the plan assumes A
- **Q3 — The ship sweep of unfinished work:** Before a merge, one ship agent checks for unfinished work and is told to read the whole deferrals ledger, 1.6 MB. Should this change give it only the rows of the run? The issue asks the question but has no criterion for it. → The owner decides, because it widens the scope.
  - A) Leave it, and file a follow-up — this change stays at the five files the issue names; each ship keeps the long read until then.
  - B) Change it here — saves the read now; adds a prompt and workflow change to the step that can block a merge.
  - Recommended: A) Leave it, and file a follow-up — `Decision order` step 9, `Scope discipline`: no success criterion covers it. The engine already picks the run's rows in `bkit ledgers triage`, so the follow-up is small. The deferral row `793-oos-ship-sweep-reads-whole-deferrals` holds the item until that issue is filed.
  - Default if unanswered: the plan assumes A

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #793
```

Or, to address the reasons first: `/bkit-plan #793`
