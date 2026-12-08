Verdict: PASS
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: `decision-answer` row in `.bkit/core/.bkit/workflows.md:315` rewritten from the writers (two shapes, writers, readers, skip) — mirror `.bkit/workflows.md` re-rendered by `upgrade`. Checks: `node dist/cli.js check` ok, `format:tables:check` 0/157, `bkit:lint:prose` 0 errors (3 existing warnings), `bkit:text:ceiling check` workflows 56689.

Source citations for each claim in the row (all `.bkit/core/engine/...`):

<!-- prettier-ignore -->
| Claim in the row | Source |
| --- | --- |
| Fields `file?`, `q?`, `answer?`, `by?` optional because the record shape has none | `ledgers/status.ts:564-579` (`DecisionAnswerRow`), `ledgers/status.ts:582-595` (`DecisionRecordRow`: "no decision file, `q`, `answer` or `by`") |
| Answer row carries `file`, `q`, `answer`, `by` | `commands/workflow/decisions.ts:276-283` (`answerRow`), `appendRow` adds `workflow`, `at`, `file` at `decisions.ts:263-273` |
| `by` is `owner`, `headless`, `rerun` or `ship` | `decisions.ts:318-327` (headless), `:876-882` (rerun), `:932-940` and `:995-1017` (owner), `:1124-1129` (ship) |
| Headless answer adds `assumed` and `runtime` | `decisions.ts:318-327` |
| `fixTask` for a `Fix now` | `decisions.ts:932-938`, `:971` |
| `rejected` with `reasonFile` for an owner rejection | `decisions.ts:1010-1017` |
| `pending --defer` writes `by` `ship` and `deferred` = `needs-decision` | `decisions.ts:1122-1129` |
| `apply --by=headless` row also carries `point`, `why`, `question`, `chose`, `reason`; names its file in `file`; no `artifact` | `decisions.ts:822-832` (spread of the answer row plus those fields, written by `appendRow`, no `artifact`) |
| `record` row: `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed`, `artifact` when given; no `file`, `q`, `answer`, `by` | `decisions.ts:685-692` (base: `type`, `workflow`, `at`, `point`, `why`, `runtime`), `:699-718` (`question`, `chose`, `reason`, `assumed`; `artifact` only `if (f.artifact !== undefined)` at `:717-718`; grill rows set `artifact` at `:693-707`), no `file` field anywhere in that block |
| Record is written by design `--from-grill` and debug Loop Question choices | `.bkit/core/workflows/bkit-design.md:322`, `.bkit/core/workflows/bkit-debug.md:158` |
| `bkit status row` refuses the type | `ledgers/status.ts:521-525` (`ENGINE_ROW_TYPES`) |
| Not folded; last row for a question wins | `commands/workflow/open-decision.ts:285` (fold of `decision-answer` rows), `:294-297` (reads `rejected`, `deferred`, `fixTask`) |
| Readers: decision-file fold | `open-decision.ts:180-183` |
| Readers: summary re-run and `Try again` checks | `commands/workflow/summary.ts:372` (`by` `rerun`, `q` 1), `:411` (`by` `owner` or `headless`, `Try again`) |
| Readers: choice list (rows with a `point`, `question`, `chose`) | `summary.ts:511-520` (`choiceRowsOf`), `:538-560` (`choiceLine` reads `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed`, `artifact` or `file`), `:872` (`## Decisions Taken Without You`, `None` when empty) |
| Readers: ship roll-up of earlier design, build and debug choice rows | `commands/workflow/workflows.ts:2265-2276` |
| Step minutes skip it | `commands/workflow/run-facts.ts:367-381` (`MARK_ROWS` holds `decision-answer`) |

Other rows this build changed, checked against the code. No change needed:

<!-- prettier-ignore -->
| Row | Result | Source |
| --- | --- | --- |
| `workflows.md:1021` Accept (assumed): listed under `## Decisions Taken Without You`, verdict CONCERNS | Correct | `summary.ts:775-783` (concern for assumed accepts), `:872` |
| `workflows.md:1048` Recorded and shown: `apply --by=headless --point=` and `record --point=`; section after `## Verdict` in all five summaries; ship lists earlier design, build and debug rows; only assumed accepts and assumed grill answers hold CONCERNS; `None` when empty | Correct | `decisions.ts:686-690`, `:822-832`; `summary.ts:30` (five workflows), `:785-800` (concerns, including ship's unconfirmed assumed items, which are assumed accepts), `:872`; `workflows.ts:2265-2276` |
| `workflows.md:1159` Confirm Assumed Items: lists unconfirmed items in `## Decisions Taken Without You` | Correct; no `Ship Completed with Assumed Items` heading exists in `summary.ts` | `summary.ts:855-871` (legacy lines for unconfirmed items), `:872` |
| `cli.md` `record` flags and `apply --point` | Correct | `decisions.ts:629-650` (`record` flags), `:731-` (`apply` flags incl. `point`) |
| `docs/testing.md` `owner-wait-rows.test.ts` row | File exists; row matches `ASK_POINTS` classification test | `audits/workflows/owner-wait-rows.test.ts:15`, `:120`, `:234` |
| `docs/testing.md` `ship-verdict.integration.test.ts` headless row | Test sets `BKIT_RUNTIME: "GITHUB_ACTION"` and runs `dist/cli.js` | `audits/workflows/ship-verdict.integration.test.ts:356`, `:535` |
| `docs/testing.md` `summary.test.ts` row | Section behaviour matches `summary.ts:511-560`, `:872` (not re-run) | `commands/workflow/summary.ts` |

Note: `upgrade` also modified `.bkit/version` (not edited by hand); the caller decides whether to keep it.
