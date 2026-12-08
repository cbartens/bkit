## Session Prompt — this run's, newer than everything below

/bkit-build #1102 publish=false

Direct /bkit-build and full L scope are explicitly approved by the owner.
Product decisions: New entries across ALL 11 ledger kinds require a one-sentence summary with no hard character cap. Older rows remain readable. Cover ledgers.ts, roadmap and harvest writers (including the 2 writers outside the shared append path), the 4 ledger utilities, affected reads, and docs.
Off-limits files unless strictly required by a ledger callsite: steps.ts, tasks.ts, tests.ts, bkit-build.md, scripts/ci/bkit-test-awake.mjs.
Removes: missing/optional summary gaps across the 11 ledger kinds so --brief works on every ledger.

## Issue description — oldest

### Problem

`bkit ledgers query --brief` (added for #1024 — Ledger query: filter the knowledge ledger, do not print it all) lists each ledger row as its `key`, `status` and `summary`. An agent then opens a row in full only when its summary suggests it matters to the task. A row whose summary is missing, vague or out of date is therefore never opened: the agent cannot tell that it applies.

Today the summary is not written for that job:

- `.bkit/core/.bkit/jsonl.md` § Summary vs Description calls `summary` "a short title" and says to write `description` only when the text is one sentence. A row written that way lists as its key and status alone.
- `summary` is optional on `deferral`, `failure`, `friction` and `feature` rows (`.bkit/core/.bkit/jsonl.md` § Per-Kind Fields).
- `.bkit/core/.bkit/jsonl.md` § Updating a Row says to copy the prior row and change what changed. Nothing says to rewrite the summary when the description changes, so an old summary can outlive what the row now says.
- No update utility checks summaries.
- Only some reads use `--brief`: the "Check gotchas first" rule and four prompts that carry it. The other ledger reads still take whole rows, for example `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`, `bkit-audit-generate`, `bkit-utility-update-roadmap`, the four `bkit-utility-update-*` ledger prompts, the `.bkit/instructions.md` ledger clauses, and `bkit context ledger-scan` in `bkit-plan` and `bkit-ship`.

Current open or active rows in this repo, measured 2026-11-25:

<!-- prettier-ignore -->
| Ledger | Rows | No summary | Median summary length | Over 200 characters | Longest |
| --- | --- | --- | --- | --- | --- |
| `docs/knowledge.jsonl` | 139 | 0 | 107 | 19 | 356 |
| `docs/decisions.jsonl` | 761 | 0 | 133 | 141 | 547 |
| `docs/deferrals.jsonl` | 275 | 11 | 182 | 115 | 713 |
| `docs/failures.jsonl` | 125 | 0 | 105 | 1 | 205 |

### Outcome

Every ledger read lists the rows by summary first and opens only the ones that bear on the task. Every summary, in every ledger of every repo that uses bkit, says enough for an agent to make that call from the summary alone.

### Success criteria

- `.bkit/core/.bkit/jsonl.md` § Summary vs Description defines `summary` as what the row is about and when it applies, written so a reader can decide from it alone whether to open the row. It is required on every kind that has a `description`.
- `bkit ledgers append` refuses a row of those kinds that has no `summary`.
- `.bkit/core/.bkit/jsonl.md` § Updating a Row says to rewrite `summary` whenever the row's meaning changes.
- Every ledger read in prompts, workflows, `.bkit/instructions.md` clauses and engine readers lists with `--brief` and opens rows with `--key=`, or states in place why it needs whole rows.
- `bkit-utility-update-knowledge`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals` and `bkit-utility-update-failures` check the summary of every current row, and append a corrected row with the same `key` where the summary is missing, vague, too long or no longer matches the row.
- Those utilities have been run in every repo that uses bkit, this one included, so their ledgers are backfilled before the repo upgrades to the bkit release that switches its reads to `--brief`.

### Constraints and non-goals

- The fold stays as it is: the last row per `key` wins. A corrected summary is a new appended row with the same `key`, never an edit in place, and the `key` is never reworded.
- No other change to what the ledgers store.
- The same on every host. An agent without a shell still gets the listing from its caller.
- Backfill in other repos goes through bkit itself (the utilities, or a migration registered in `docs/migrations.md`), never by hand-editing their ledgers.
- Filtering the listing by search terms or file paths stays with #546 — Feature: Knowledge store ledger upgrade bkit brain.

### Decisions already made

Owner, 2026-11-25:

- Scope covers every ledger read, not only the knowledge ledger.
- The ledger update utilities check and fix summaries in all ledgers.
- The update utilities are run in every repo that uses bkit, to backfill and fix summaries before those repos upgrade and start reading with `--brief`.

### Open questions

- Which reads need whole rows? For example, the deferred sweep judges each deferral against the feature's diff (#840 — Ship deferred sweep: keep, slim, or drop after build verify?), and `bkit context ledger-scan` writes whole matching rows into an artifact file.
- Should `append` also cap the summary's length, and at what limit? 276 of this repo's current summaries are over 200 characters.
- Do `friction` and `feature` rows get a required `summary` too?
- What carries the backfill to repos the owner does not run by hand: a migration in `docs/migrations.md` that runs at `bkit upgrade`, or a check that warns until the utilities have been run?
- Order: a repo must be backfilled before its reads switch to `--brief`, or its rows with no summary go unseen. What enforces that order at upgrade?

### References

- `.bkit/core/.bkit/jsonl.md` § Read Idiom (brief listing), § Per-Kind Fields, § Summary vs Description, § Updating a Row
- `.bkit/core/engine/commands/workflow/ledgers.ts` `briefRow`
- `.agents/rules.md` § Check gotchas first
- `.bkit/instructions.md` ledger clauses
- #1024 — Ledger query: filter the knowledge ledger, do not print it all
- #546 — Feature: Knowledge store ledger upgrade bkit brain
- #840 — Ship deferred sweep: keep, slim, or drop after build verify?
- #1012 — Project Goals audit: where bkit falls short, and what to change
- `docs/migrations.md`

## Issue comment — posted 2026-11-25T06:07:15.000Z

**Moved to v6.3, with a smaller cut. The first piece is built.**

The owner left the timing to me on 2026-11-25 ("we might have to bring forward, your call"). I moved this issue from the v6.4 milestone to v6.3. The reasons, what is already done, and what I would cut are below.

**Why it belongs in v6.3**

v6.3 already ships the summary-first read for gotchas, from [#1024 — Ledger query: filter the knowledge ledger, do not print it all](https://github.com/cbartens/bkit/issues/1024). The doc that tells an agent how to write a summary, `.bkit/core/.bkit/jsonl.md` § Summary vs Description, still calls it "a short title" and says to leave it out when the text is one sentence. So in v6.3 a row is read by its summary and written as if nobody reads it. Shipping the read in one release and the writing rule in the next leaves one release where the two disagree.

**Built now: no row lists without text**

Commit `07a30efcf` on local `dev` (not pushed yet).

- `bkit ledgers query --brief` already ran on every ledger. The gap was a row with no `summary`: it listed as its key and status alone.
- Such a row now lists the first 200 characters of its `description` in the summary place, ending in `…` when cut. A blank summary counts as none. `--key=<key>` still prints the whole row.
- Checked on this repo with the built command: every current row of all four ledgers now lists with text.

<!-- prettier-ignore -->
| Ledger, current rows | Rows | Whole rows, characters | `--brief`, characters |
| --- | --- | --- | --- |
| `docs/knowledge.jsonl`, active | 139 | 271,778 | 31,935 |
| `docs/decisions.jsonl`, active | 763 | 1,138,330 | 174,803 |
| `docs/deferrals.jsonl`, open | 250 | 347,494 | 75,916 |
| `docs/failures.jsonl`, open | 108 | 128,234 | 24,274 |

The counts are of the command's JSON output. The installed copy `.bkit/jsonl.md` is not re-rendered yet, because the same render would write out another session's unfinished prompt edits.

**What that changes in this issue**

- **The backfill is no longer a condition for upgrading.** A repo that has rows with no summary still sees them in the list. Success criterion 6 can become "run the utilities when convenient" and stop gating a release.
- **Open questions 4 and 5 fall away.** No migration has to carry the backfill, and nothing has to enforce an order at upgrade.

**The cut I would make for v6.3**

1. Reword § Summary vs Description and § Updating a Row (criteria 1 and 3). Two doc sections.
2. `bkit ledgers append` refuses a `deferral` or `failure` row with no `summary` (criterion 2). § Per-Kind Fields already lists it as required on `knowledge` and `decision`. I would leave `friction` and `feature` optional for now (open question 3): the description fallback covers them, and no shipped prompt picks rows of either kind from a list today.
3. The four ledger update utilities check and fix summaries (criterion 5).
4. No hard length limit in `append` (open question 2). Give the limit as guidance in the doc and let the utilities shorten the long ones. A refusal would stop a run over wording.

**Criterion 4, every read: fewer reads can switch than the issue suggests**

A first pass over the ledger reads in the shipped prompts. This is a reading of each sentence, not a design.

<!-- prettier-ignore -->
| Read | Can it list with `--brief`? |
| --- | --- |
| `Check gotchas first` rule and its five prompt copies | Done in #1024. |
| `bkit-debug-failure-diagnose`, the knowledge read | Yes. It searches by symptom, then keeps the matches. |
| `bkit-plan-generate`, the decisions read | Already narrow: it reads one row with `--key`. |
| `bkit-utility-update-knowledge`, `-decisions`, `-deferrals`, `-failures` | No. They check every row, and under this issue also its summary. |
| `bkit-audit-generate`, open failures | No. The audit covers every open failure in full. |
| `bkit-ship-deferred-sweep`, deferrals | No. It judges each deferral of the feature against the diff. What it needs is a filter by feature, not a shorter row. |
| `bkit-utility-update-roadmap`, deferrals and failures | Not as it stands. It ranks by severity and category, which the brief list does not carry. |

So criterion 4 mostly comes out as "states in place why it needs whole rows", with one or two real switches. The larger saving left is a filter, which stays with [#546 — Knowledge store ledger upgrade: bkit brain](https://github.com/cbartens/bkit/issues/546): the brief list of active decisions is still 174,803 characters.

**Blocked for now**

Items 2 and 3 of the cut and the read switches edit prompts or `.bkit/instructions.md`. Another session has uncommitted edits in 36 prompts and in that file, so they wait until that work is committed. Item 1 touches only `.bkit/core/.bkit/jsonl.md` and is free to do. It is not done: it is this issue's main wording decision and is waiting for the owner's go-ahead.

## Issue comment — posted 2026-11-25T06:12:45.000Z

**The summary rule in the ledger doc is reworded, on the owner's go-ahead (2026-11-25).**

Commit `13b415980` on local `dev` (not pushed yet).

**What changed in `.bkit/core/.bkit/jsonl.md`**

- **§ Summary vs Description.** A `summary` is now one sentence that says what the row is about and when it applies. The section says why (a reader of the brief listing sees only that sentence), what to name in it (the thing affected, and the condition or symptom), and gives one example. The line that said to leave the summary out for one-sentence text is gone.
- **§ Updating a Row.** `summary` is in the table of fields that change after the first write: rewrite it when the row's cause, scope or fix changes.
- The three type comments in `.bkit/core/engine/ledgers/telemetry.ts` that called the field a "short title" say the same as the doc.

**Against the success criteria**

<!-- prettier-ignore -->
| Criterion | State |
| --- | --- |
| 1. § Summary vs Description defines `summary` so a reader can decide from it alone | Met for the definition. |
| 1. Required on every kind that has a `description` | Written as an instruction to the writer only. § Per-Kind Fields still marks it `summary?` on `friction`, `deferral`, `failure` and `feature`, because `bkit ledgers append` still accepts a row without one. The doc says so in place. |
| 3. § Updating a Row says to rewrite `summary` when the meaning changes | Met. |

**Not decided here**

- **A length limit.** The section says "one sentence" and names no number of characters. Open question 2 stands.
- **The refusal in `append`** (criterion 2) and which kinds it covers (open question 3).

**Still to do for this issue**

- Criterion 2, the refusal in `bkit ledgers append`.
- Criterion 4, the reads that can switch to `--brief`, and a stated reason on the ones that cannot.
- Criterion 5, the summary check in the four ledger update utilities.
- Re-render the installed copy `.bkit/jsonl.md`. It waits, like the three items above, on another session's uncommitted prompt edits.

**Checked**

- Unit tests: `ledger-integrity.test.ts`, `ledger-read-idiom.test.ts`, `telemetry.test.ts`, `instructions-sources.test.ts`, 369 passing.
- No behaviour changed, so nothing was run on a scratch install for this commit.

## Issue comment — posted 2026-11-27T03:13:46.000Z

**Owner decision, November 27, 2026.** Every ledger kind requires a summary on new writes. This includes failure, deferral, friction and feature rows, along with the other ledger kinds. Update machine-generated writers as well as agent-written rows so the requirement can be enforced at write time. Existing rows retain the description fallback that has already landed.

Decision key `1102-all-ledger-kinds-require-a-summary`. The length policy is a separate decision.

## Issue comment — posted 2026-11-27T04:08:05.000Z

Every new entry across all 11 ledger kinds will have a one-sentence summary with no character limit, and `--brief` will still list older entries that lack one.

The build worker will update the writers and write-time checks, the four ledger maintenance tools, and the instructions that tell readers when to open a full row.

An independent reviewer will check that machine-written and hand-written entries follow the rule, that a missing summary is refused on a new write, and that a long summary and an older entry can still be read.

## Issue comment — posted 2026-11-27T04:10:15.000Z

The owner approved the posted size-L scope on November 27, 2026. The manager selected `/bkit-build #1102 publish=false` as the next workflow. The existing summary field and `--brief` listing cover the data shape, and the change leaves the handoff between workflow steps intact. Build will use its own plan preparation and checks. If Plan Convert fails `bkit tests plan-check` twice, the manager will route the issue to `/bkit-plan`.

The approval is recorded under `1102-large-build-scope-approved`. [Approved scope](https://github.com/cbartens/bkit/issues/1102#issuecomment-7209547405)

## Issue comment — posted 2026-11-27T06:13:23.000Z

The direct-build worker has started its read-only preflight against the approved scope. It is tracing where each ledger kind is written and where readers still need full entries. The board now shows **In progress**. The earlier `next:design` label is still visible while the edit to `next:build` is pending. The workflow has not started implementation.

## Issue comment — posted 2026-11-27T06:20:51.000Z

Preflight covered all 11 kinds and found two writers outside the shared append path. The build worker also checked the approved exception for readers that need complete rows. Step 1 then stopped because the host denied a local bookkeeping write during `bkit repo info --fetch`. The run has no worktree, test result or implementation commit. The manager requested approval for one retry in the original build chat. Direct build remains the selected route.

## Issue comment — posted 2026-11-27T06:46:24.000Z

The owner approved the exact repository-check retry. The fetch succeeded, the worker verified its new session directory and Step 1 acquired the workflow lock. The tracker then presented the actual phase-start form for `feature` and `bkit:build`. The worker is waiting for that submission in its original chat. No implementation or tests have started.
