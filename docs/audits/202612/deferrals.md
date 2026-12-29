<!-- bkit:anchor
baseSha: dcc1dd47cf6ae698c7a3c526f539be8720cf377d
baseRef: dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->
<!-- bkit:start -->

<!-- bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh -->

<!-- Note: @bkit-audit-generate filled this template. This report lives at `docs/audits/202612/deferrals.md`. NEVER overwrite an earlier report. The report is stamped with a `bkit:anchor` block that records the audited commit (`baseSha`) and branch (`baseRef`). NEVER write or edit that block by hand. -->

# Deferrals Triage

> [!CAUTION]
> **Purpose:** A verdict on every open deferral: already done, superseded, tracked, parked, or in-scope work that should have been finished.
>
> **Rules:**
>
> - NEVER append or edit a ledger line. Write each correction and close row in `Expected` only.
> - Leave `ts` out of every row in this report. The writer mints it when it appends the row (`.bkit/jsonl.md` § Write Idiom).
> - A winning row whose `ts` is in the future outranks every correction. Name its `key` rather than inventing a later `ts`.

## Universal Instructions

### Context

Deferred work adds rows to `docs/deferrals.jsonl`, and nothing reads them again. Rows drift in three ways: the work is silently done (it landed, but the row is still not `CLOSED`), superseded (its surface was rewritten or removed), or genuinely deferred and untracked (real work with no tracker issue). The failure this audit targets is an open row whose work the code has already finished, or a real deferral that nothing carries. Examples: a row left at `RESOLVED` or `SUPERSEDED` because only `CLOSED` counts as done, or a deferral whose only record is a comment on a closed issue. The register holds deliberate debt only (the prudent and deliberate quadrant).

**Applies when:** `docs/deferrals.jsonl` exists, or a workflow writes `kind: "deferral"`. **If** neither holds → write one `N/A` row with its evidence, and never report the surface as "clean".

**Cadence:** Run once per ship cycle, and at least once a month when no cycle ships. Run an extra pass after a release, or after another audit records deferred items (e.g., `bkit-audit-app-performance`).

**Anchor Standards:**

- Technical debt, principal, and interest, and the Technical Debt Quadrant (e.g., Martin Fowler).
- Hotspot analysis, churn against code health (e.g., CodeScene).
- Review of deferred problem records on a schedule and on release: activate, keep deferred, or close (e.g., ITIL-aligned known-error monitoring).
- `.bkit/jsonl.md` § Deferral Reason — `reason` enum and the four `unjustified` tests, at the installed bkit version.

### Scope

- Fold `docs/deferrals.jsonl` last-row-wins. A row is open when its winning row has `status != "CLOSED"`.
- Check the winning row for data defects in `ts`, `status` and `reason`, and put the row to append in `Expected`.
- Verify every open row against source before any verdict.
- Re-test each `reason`, and each `KEEP` trigger.
- Measure the carrying cost: 90-day churn, and the related rows in `docs/failures.jsonl` and `.bkit/friction.jsonl`.
- Check the tracker issues that rows point at.
- Find the deferrals that exist only as comments on closed issues.
- Adjudicate `unjustified` with the four tests, and report the row without appending it.
- Track the trend: open count, inflow, outflow, age, rows missing `severity` or `reason`, and rows verified / rows open.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why | Where it belongs |
| --- | --- | --- |
| Reckless and inadvertent debt | It is not in this register | `bkit-audit-slop`, `bkit-audit-architecture`, `bkit-audit-dead-code` |
| Known bugs | They belong in the failure ledger | `bkit-audit-failures` |
| Closing rows the code already finished; locator fixes; `TRIAGED` when an issue already exists | These are ledger writes. The utility reads every winning row that is not `CLOSED` | `@bkit-utility-update-deferrals` |
| Doing the deferred work; opening tracker issues | The audit only reports | A plan made from this report |

### Verdicts

Give each verified row one verdict.

- **DONE:** the work already landed. `Expected` = the `CLOSED` row with the same `key`. Cite `file:line`.
- **SUPERSEDED:** the row no longer applies (its surface moved, was rewritten or removed, or is N/A). `Expected` = the `CLOSED` row and the reason.
- **TRACKED:** the work is genuinely deferred, and an open issue already covers it. `Expected` = the issue to point the row at, or the acceptance criteria to extend.
- **NEEDS ISSUE:** the work is genuinely deferred, real and untracked. `Expected` = the issue to open.
- **KEEP:** the work is genuinely deferred, correctly parked, and not yet worth an issue (a tripwire or a contingent item). `Expected` = no action, and the trigger.
- **SMALL:** the work is small enough for the next cycle. This run does not do it.
- **ACCEPTED:** the row is still true, and the work is deliberately never to be done. `Expected` = who decides, and the `CLOSED` row to append once they sign off. Record the verdict without waiting for the sign-off.
- **UNJUSTIFIED:** all four tests hold. `Expected` = a row with the same `key`, `reason: "unjustified"`, the failed test named in `description`, and `status: "TRIAGED"`. Later rows carry `reason` word for word. The work goes back in scope through a plan.
- **OTHER:** it fits no other verdict. Say what it is, why, and where it goes. **If** the same `OTHER` shows up on 2 runs → propose a new verdict in `Process Improvements`.

**Close evidence:** DONE is the verdict most likely to be wrong, and a plausible commit message is not evidence. Give each DONE or SUPERSEDED a positive reason: a commit, a deleted file or a new owner module.

Set UNJUSTIFIED when all four tests hold (`.bkit/jsonl.md` § Deferral Reason):

1. `remediation` names specific files and a bounded edit, not a new architecture.
2. The surface is inside files the cycle already touched.
3. No external blocker exists: no missing decision, credential, upstream fix or confirmation.
4. `reason` is `scope-declared`, and the row is the only place the work was called out of scope. Test 4 carries the most weight.

When you repair a missing or illegal `reason`, use one of the first four enum values, never `unjustified`. Set `unjustified` in Step 9 only.

**KEEP needs a trigger:** Each KEEP row names its trigger, such as "before launch", "when N users" or a dependency version.

- **If** the row has no trigger, **or** its trigger has fired → give it another verdict.
- **If** the row is on its third KEEP in a row → give it NEEDS ISSUE or ACCEPTED.

**Cluster:** Group the open rows by package and `category`.

- **If** a group holds 3 or more rows → propose one `own-cycle` issue for the group in `Expected`, not one per row.

### Pre-Flight / Dependencies

#### Core

- [x] **Permissions:** every blocked call is recorded. Probes: `git --version` (2.56.0), `jq --version` (1.8.2), `direnv version` (2.38.2), `direnv exec . gh issue list --limit 1` (gh 2.102.0, returned an issue), `bkit repo info --allow-detached` (exit 0), one WebFetch (martinfowler.com). None was blocked. The GitHub MCP server is down (HTTP 401, `AUTH_HEADER_REJECTED`) before the run; this is a connection failure, not a permission block.
- [x] **Ledger:** `git show HEAD:docs/deferrals.jsonl` (853 lines) and `git show HEAD:.bkit/jsonl.md` (bkit 6.3.0).
- [x] **Git History:** full history (`git rev-parse --is-shallow-repository` → `false`); `git log 2e4c12ff7..HEAD` and 90-day churn per surface.
- [x] **Web:** WebFetch of Fowler, CodeScene and the known-error page (see `Standards Coverage`).

#### Conditional

- [x] **Language Server:** typed (TypeScript). Serena MCP did not connect (`CONNECT_TIMEOUT`), and no `tsserver` session is available to this agent. Fallback: `git grep` at `HEAD` plus line-range reads. No close in this report rests on a caller set.
- [x] **Tracker:** GitHub issues. GitHub MCP is down (401). Fallback: `direnv exec . gh issue view|list` (read-only), plus `bkit issues comment --post` for the parent comment.
- [x] **Run Stats:** `.bkit/stats.jsonl` has `outcome` rows; the inflow field is `ledgers.deferrals.added` (Project Instructions § Run Stats).

### 🔒 Gate 1: Prerequisites Check

- [x] **Gaps named:** Serena and GitHub MCP gaps name their fallbacks here and in `Not Checked`.
- [x] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

### Probe Steps

- [x] **Step 1 — Previous Run:** **Done when:** `Previous Run` holds the closure rate, or the run is marked baseline.
- [x] **Step 2 — Closures:** Re-verify at `HEAD` every DONE and SUPERSEDED row from the previous report. Record each one that no longer holds as a finding, with what changed. **Done when:** `Closures` holds every row, each failure and the failure rate, or the run is marked baseline.
- [x] **Step 3 — Fold:** Fold the ledger last-row-wins per `key`, not per line. The ledger is append-only (`.gitattributes` `merge=union`), so editing a line leaves the stale copy beside its replacement.
  - The row with the highest numeric `ts` wins (`.bkit/jsonl.md` § Updating a Row).
  - **If** a `key` has a non-numeric `ts` → the last line in the file is the latest.
  - A row is open when its winning row has `status != "CLOSED"`. That includes `TRIAGED`, `RESOLVED`, `BLOCKED`, `SUPERSEDED`, `CANCELLED`, free text after the word, a missing `status` and any value outside the enum, because a word that looks finished does not mean done.
  - Order the open rows `CRITICAL` first, then `HIGH`, then oldest `ts`.
  - Compare `severity` case-insensitively.
  - **If** a row has no `severity` → assign one with its verdict.
  - Compare each of these figures with the previous report:
    - The open count.
    - Inflow: the sum of `deferralsAdded` on `outcome` rows in `.bkit/stats.jsonl` since the previous run, where the field exists.
    - Outflow: the rows that became `CLOSED` since the previous run.
    - An age histogram by `ts`.
    - The share of open rows missing `severity` or `reason`.
  - Record rows verified / rows open on every run, because a large open set may get only a partial pass.
  - Record the fold's limits: it cannot see a deferral with no `key`, or one recorded only in a PR description.

  **Done when:** `Trend` holds the counts, the histogram, inflow, outflow, the missing-field share, verified / open and those limits, or `N/A` is recorded → **STOP**.

- [x] **Step 4 — Defects:** Check the winning row of each `key`, without appending. `Expected` = the row the writer appends: a copy of the latest row with only the defective field changed, the same `key`, and a `ts` minted at append, never a literal and never in the future.

<!-- prettier-ignore -->
| Field | Defect | Expected row |
| --- | --- | --- |
| `ts` | Not numeric Unix milliseconds: a string, seconds, or missing. The fold order is then undefined | The same row with a fresh `ts` |
| `status` | Outside `OPEN` / `TRIAGED` / `CLOSED` (`RESOLVED`, `BLOCKED`, `SUPERSEDED`, free text) | `TRIAGED` where the row records analysis, otherwise `OPEN`, with the old word kept in `description`. `CLOSED` comes only from a verdict |
| `reason` | Missing, or outside `scope-declared` / `hard-blocked` / `needs-decision` / `own-cycle` / `low-severity` / `out-of-goal` / `unjustified` | One of the first four values that the row's text supports, with the old text kept in `description`. Never `unjustified`, `low-severity` only on a `LOW` row, and `out-of-goal` only from `build-challenge` |

**If** a winning row has a future `ts` → name its `key` in a finding for the owner, and propose no correction row. **Done when:** `Defects` holds the count of each defect and each `Expected` row, or `none`.

- [x] **Step 5 — Source:** Give no verdict before this step. Claims of outstanding work are as unreliable as claims of done work.

<!-- prettier-ignore -->
| Row claims | Check with |
| --- | --- |
| "`X` should be extracted, renamed, or consolidated" | Language server symbol lookup: does it exist, and at what path now? A symbol that moved is SUPERSEDED |
| "Every caller of `Y` still does Z" | Language server references, then read the callers. This is DONE evidence |
| "The guard is missing at N sites" | Text search for the literal signature. Counting sites is a pattern question |
| Migrations, workflows, SQL, docs, or other ledgers | Text search. A language server reads one language |

Pace the reference queries. Re-run an empty or surprisingly low result before giving a close verdict, because a partial answer looks the same as a real one. **Done when:** every row verified this pass has its evidence and the tool on its finding. Unverified rows stay counted in `Trend`, and are not passed.

- [x] **Step 6 — Reasons:** `reason` records why the row was deferred, and each value implies a check. Re-test the enum value that Step 4 assigned in the same way. UNJUSTIFIED replaces a value only when Step 9's four tests hold.

<!-- prettier-ignore -->
| `reason` | Check |
| --- | --- |
| `hard-blocked` | Is the blocker the row names still there? |
| `needs-decision` | Was the decision made since? Search `docs/decisions.jsonl` |
| `own-cycle` | Does a plan or an issue for it exist? |
| `low-severity` | Is it still `LOW`? The four tests never make it `unjustified` |
| `out-of-goal` | Is the finding still outside the plan's goal, and does the row come from `build-challenge`? The four tests never make it `unjustified` |
| `scope-declared` | Does the cited doc section exist, and does it predate the row? |

A lifted blocker is the highest-yield finding, so flag it on the verdict. Apply the KEEP trigger rule. **Done when:** every verified row's reason and every KEEP trigger has a result on its finding.

- [x] **Step 7 — Cost:** Severity measures how bad the gap is, not what it costs to carry. For each row still open after Step 6, measure churn: the commits touching its surface in the last 90 days (e.g., `git log --since=90.days --oneline -- <path>`). Find the related rows in `docs/failures.jsonl` and `.bkit/friction.jsonl` on the same symbol or path. **If** churn is high **and** related failures exist → raise the severity. **If** the risk is already a failure row → treat it as a live bug: pair the failure `key`, raise the severity, and name `bkit-audit-failures` for the bug triage. **Done when:** `Cost` holds one row per surviving open row, with its churn, related keys and severity change.
- [x] **Step 8 — Pointers:** (a) For each TRACKED row, check that the open issue's acceptance criteria include the deferred scope, and that the issue is not stale and has not been `Low` across 3 or more `bkit-audit-issues` passes. **If** either check fails → say which fix applies: extend the criteria, or give the verdict NEEDS ISSUE. (b) For each row that points at a closed issue, read what closed it. **If** the scope landed → DONE. **If** the scope was dropped → NEEDS ISSUE. (c) For each issue closed since the previous report, read its closing comments for deferred items. **If** a deferred item has no row keyed to it → `Expected` = the row to append. **Done when:** `Pointers` lists the issue checks and the comment-only deferrals, or `none`.
- [x] **Step 9 — Classify:** Give every row, as Step 5 left it, one verdict. Adjudicate `unjustified` here, and only here. Cluster the rows before naming issues. Put every `needs-decision` row and every ACCEPTED row in `Decisions`, with who decides. This run does not append rows, open issues or do the work.

<!-- prettier-ignore -->
| Finding | Expected |
| --- | --- |
| DONE | The `CLOSED` row, with the `file:line` evidence |
| SUPERSEDED | The `CLOSED` row, with the reason |
| TRACKED | The issue to point the row at, or the criteria to extend |
| NEEDS ISSUE | The issue to open. One per cluster of 3 or more |
| KEEP | No action. Its trigger, re-checked next run |
| SMALL | The next cycle's work. This run does not do it |
| ACCEPTED | Who decides, then the `CLOSED` row to append once signed off |
| UNJUSTIFIED | The same-`key` row (`reason`, failed test, `TRIAGED`), and the work routed back in scope |
| `needs-decision` | Who decides, under `Decisions` |
| Risk already a failure row | The failure `key`. Triage at `bkit-audit-failures` |
| Deferral with no row | The row to append |
| Data defect | The correction row, or the future-`ts` key for the owner |
| OTHER | Where it goes |

**Done when:** every verified row has one verdict, and `Decisions` lists each `needs-decision` and ACCEPTED row with who decides, or `none`.

- [x] **Step 10 — Standards:** Confirm the current version of each anchor standard, and read what changed since the previous report's version. Give `Standards Coverage` one row per practice (principal and interest, the debt quadrant, hotspots, review triggers for deferred records) and one per `reason` value, each marked checked (naming the step), not applicable (saying why) or finding. Mark each recommended practice the project does not apply as adopt (with a proposed step), reject (saying why) or not applicable. **Done when:** no row is empty.
- [x] **Step 11 — Anything Else:** (a) Give a one-line verdict on each change since the previous report's commit that touches deferrals: the schema and writers in `.bkit/jsonl.md`, the design, plan, build and ship steps that write rows, the ship deferral check `@bkit-ship-deferred-sweep`, and the issues that rows point at. (b) In a bounded pass of about 30 minutes, note what a senior EM owning a technical-debt register would flag that no step asks about. Read what happened since the previous run (incidents, `bkit-audit-logs` sweeps, new `docs/failures.jsonl` rows, vendor status incidents), and ask what no step would catch. **Done when:** `Beyond the Steps` holds both passes, or says `none`. **If** one class of issue is seen on 2 runs → propose a step for it in `Process Improvements`.

### 🔒 Gate 2: Probes Check

- [x] **Steps complete:** every step is `[x]`. Step 5 covered 83 of 590 open rows, and Step 8(c) read 16 of 44 keyword hits; both limits are in `Not Checked`.
- [x] **Evidence:** every finding cites evidence someone can check again, and the tool that produced it.
- [x] **Read-only:** no ledger line, code or config changed.
- [x] **Rows proposed only:** every correction and close row is marked `Expected`.
- [x] **Positive close:** every `DONE` and `SUPERSEDED` cites a positive reason, never an empty query.
- [x] **Gate 2 — Verified:** every item above holds.

## Findings

<!-- prettier-ignore -->
| Severity | Use |
| --- | --- |
| `CRITICAL` | The deferred gap is data loss, a security hole, or a broken workflow with no workaround. The risk already shows as a `CRITICAL` failure |
| `HIGH` | A blocker has lifted on work that still does real damage. A deferral is paired with a failure row. Unjustified in-scope work has a workaround |
| `MEDIUM` | A data defect (`ts`, `status`, `reason`). A KEEP whose trigger has fired. Real work with no issue. A reason that no longer holds |
| `LOW` | A KEEP with no trigger. A missing `severity`. Locator drift. A superseded surface that changes no result |

Within a severity, list the oldest `firstTs` first, using `ts` where `firstTs` is absent. A finding keeps its severity when it becomes a ledger row or an issue. A row's severity is its ledger `severity`, or the one its verdict assigned.

<!-- prettier-ignore -->
| ID | Severity | Title | Verdict | Location | Evidence | Expected | Key |
| --- | --- | --- | --- | --- | --- | --- | --- |
| deferrals-1 | HIGH | Cloud workflow already starts exactly one agent job | DONE | `docs/deferrals.jsonl:114` | Rows / surfaces: `397-dual-agent-same-run-double-ship-when-both-secrets-set`; `.bkit/templates/.github/workflows/bkit-cloud.yml:227-275`. `git show HEAD:.bkit/templates/.github/workflows/bkit-cloud.yml` (Read): the "Select agent job" step starts one job from `bkit.cloud.agent`. Added in 8638b680a (2026-11-09, #719/#893) per `git log -S` | CLOSED row, same `key`, description cites `bkit-cloud.yml:227-275` and 8638b680a | new |
| deferrals-2 | MEDIUM | `firstTs: 0` on a winning row, re-raised: open since the 2026-11-02 baseline (49 days, 2 runs) | Data defect | `docs/deferrals.jsonl:115` | Rows / surfaces: `384-mode-3-bookkeeping-e2e-deferred-to-341-live-run`. `jq` fold of `git show HEAD:docs/deferrals.jsonl`: `firstTs` = 0, the only such row. Baseline `docs/audits/202611/deferrals.md` deferrals-14 raised it; #809 "Find how firstTs: 0 reached the deferrals ledger; refuse it" (https://github.com/cbartens/bkit/issues/809) is OPEN (`gh issue view 809`) | No row from this audit: `firstTs` is engine-kept (`.bkit/jsonl.md` § Compaction). The fix is #809; the owner decides whether the row's `firstTs` is re-seeded from its first `git log -S` commit | new |
| deferrals-3 | MEDIUM | Tracker reads no longer depend on an MCP CLI bridge | SUPERSEDED | `docs/deferrals.jsonl:799` | Rows / surfaces: `shell-native-mcp-cli-bridge-real-exit-codes`. `git show HEAD:.bkit/core/engine/commands/workflow/tracker.ts` lines 1-9: bkit verbs read and write GitHub through `gh`, Linear through GraphQL and Jira through Rovo MCP over HTTP, and print `tracker: {done: false, …}` on failure so the workflow falls back to MCP. Added in 02ac6ab14 (2026-10-24, #676) | CLOSED row, reason: superseded by the engine tracker client (`tracker.ts:1-9`, 02ac6ab14) | new |
| deferrals-4 | MEDIUM | Tracker read path now has a non-MCP primary | SUPERSEDED | `docs/deferrals.jsonl:800` | Rows / surfaces: `tracker-read-path-corroboration-outside-mcp-private-repo`. Same `tracker.ts:1-9` evidence: the primary read is `gh`, not `search_issues`, so a silent MCP zero is no longer the only read. Knowledge row `380-list-issues-not-search-issues-zero-is-inconclusive` in `docs/knowledge.jsonl` (`git show HEAD:` + `jq`) also covers the MCP fallback | CLOSED row, reason: superseded by 02ac6ab14; the `needs-decision` is moot | new |
| deferrals-5 | MEDIUM | Run boundary already keys on the workflow's own last run | DONE | `docs/deferrals.jsonl:102` | Rows / surfaces: `58-status-jsonl-run-boundary-keys-on-last-run-overall`; `.bkit/core/engine/commands/workflow/workflows.ts:3204`. `git show HEAD:…/workflows.ts` (Read): `lastRun(fold(readStatusEvents(file)), workflow)`. Commit 00e258265 (2026-11-02); #815 CLOSED (`gh issue view 815`) | CLOSED row, same `key`, citing `workflows.ts:3204` and 00e258265 | new |
| deferrals-6 | MEDIUM | Five live-verification deferrals lost their carrier when #810 closed with no rationale | NEEDS ISSUE | `docs/deferrals.jsonl:132` | Rows / surfaces: `341-live-run-verification-mode-1-and-mode-3`, `384-mode-3-bookkeeping-e2e-deferred-to-341-live-run`, `650-debug-dev-ci-live-round-trip`, `719-codex-cloud-session-start-guard`, `719-linear-jira-router-live-read`. `gh issue view 810`: #810 "Run the live verification pass for five parked deferrals" (https://github.com/cbartens/bkit/issues/810) CLOSED NOT_PLANNED 2026-12-03 by the owner, with no closing comment; no `docs/decisions.jsonl` row names #810 (`git grep 810`) | One own-cycle issue for the five live checks, or the owner accepts and the five rows close. Goes to `Decisions` | new |
| deferrals-7 | MEDIUM | OpenCode Bash grants are no longer generated | SUPERSEDED | `docs/deferrals.jsonl:758` | Rows / surfaces: `381-opencode-bash-grants-never-revoked`; locator `.bkit/src/bkit-modules.ts` no longer exists. `git show HEAD:.bkit/core/engine/install/modules/opencode.ts` lines 356-362: `injectOpencodeDerivedAllows` injects MCP `server_*` allows only. Generation removed in d4266aee5 (2026-11-17, #803); `.bkit/core/engine/commands/install/uninstall.ts:803` logs a review line for legacy grants | CLOSED row, reason: generation removed in d4266aee5; `bkit check` / `upgrade` list old grants | new |
| deferrals-8 | MEDIUM | OpenCode now has a guard plugin, so both gates are expressible there | DONE | `docs/deferrals.jsonl:215` | Rows / surfaces: `opencode-has-no-script-hook-so-two-gates-are-inexpressible-there`; `.bkit/core/.opencode/plugin/bkit-guardrails.js:6,79-91,142`. `git show HEAD:` (Read): `classifyShell` tiers, a `tier === "edit"` hold (line 142) and `guardFetch` host matching through `curlWgetHostAllowed` (lines 79-91). The shell guard landed on every host in bf5e0a51e (2026-11-17) | CLOSED row, same `key`, citing `bkit-guardrails.js:79-91,142` and bf5e0a51e | new |
| deferrals-9 | MEDIUM | Harvest prune no longer destroys a fold loser | SUPERSEDED | `docs/deferrals.jsonl:73` | Rows / surfaces: `699-friction-key-truncation-class-fix`; `scripts/harvest/ledgers.ts:16-17`. Read at `HEAD`: the prune is gated on content, never on key identity, since a290911a7 (2026-10-23). A residual key collision affects reads only | CLOSED row, reason: a290911a7 content-gated prune | new |
| deferrals-10 | MEDIUM | "Publish dev" advice is still unowned, re-raised: open after 2 runs (first raised 2026-11-16, 35 days) | NEEDS ISSUE | `docs/deferrals.jsonl:176` | Rows / surfaces: `849-publish-dev-advice-stays-with-842`; `.bkit/core/engine/commands/workflow/worktrees.ts:394`. `git grep` at `HEAD`: `worktrees.ts:394` still says "Publish ${DEV} separately (git push origin ${DEV})". Previous report deferrals-3 gave NEEDS ISSUE; no issue since (`gh issue list` title search "publish dev") | One issue to reword the advice in `unpushedDevCause`, `inheritedDevRefusal` and the base-branch refusal | new |
| deferrals-11 | MEDIUM | Repair of already-marked consumer comments still undecided, re-raised: open after 2 runs (first raised 2026-11-16, 35 days) | NEEDS ISSUE | `docs/deferrals.jsonl:196` | Rows / surfaces: `918-repair-already-marked-consumer-comments`. `docs/decisions.jsonl` (`git show HEAD:` + `grep 918-`): five `918-*` decisions, none on the repair choice A/B/C. Previous report deferrals-4 | Owner picks A/B/C (`Decisions`); then one issue for B or C, or a CLOSED row for A | new |
| deferrals-12 | MEDIUM | Plan and audit template fill-in wording has no carrier | NEEDS ISSUE | `docs/deferrals.jsonl:206` | Rows / surfaces: `887-plan-audit-template-instructions`. Row text: #887 criteria cover project-doc starters only; #887 CLOSED. Previous run gave KEEP with no trigger, so the KEEP rule moves it on | One issue to align `.bkit/core/docs/templates/` wording with § Doc Templates | new |
| deferrals-13 | MEDIUM | Guard cut that fails open is the accepted design | SUPERSEDED | `docs/deferrals.jsonl:481` | Rows / surfaces: `967-review-deny-parse-cut-fails-open`; `.bkit/core/hooks/guardrails-cmd.js:186`. ACTIVE decision `1143-guard-stops-accidents-not-deliberate-bypass` (2026-12-05) in `docs/decisions.jsonl`: a 256 KiB command is a deliberate bypass, outside the guard's job. Related open failure `shell-edit-analysis-limit-skips-later-writes-so-ledger-write-not-denied` is a different trigger (target-count limit) | CLOSED row, reason: decision `1143-guard-stops-accidents-not-deliberate-bypass` | new |
| deferrals-14 | MEDIUM | Shell edits of source files have no carrier | NEEDS ISSUE | `docs/deferrals.jsonl:318` | Rows / surfaces: `958-agents-edit-source-files-through-the-shell`. Row: #958 declared it out of scope; no open issue title matches "shell edit", "sed -i" or "edit tool" (`gh issue list --state all --limit 2000 --json` + `jq`). The advisory exists since e4377aad7 (2026-11-13), and the row cites ~2,700 calls in 30 days | One issue: measure the rate since the advisory, then decide a check under `Checks over instructions` | new |
| deferrals-15 | MEDIUM | Takeover interruption can lose its return path; no decision | NEEDS ISSUE | `docs/deferrals.jsonl:404` | Rows / surfaces: `1038-pending-takeover-interruption`; `.bkit/core/workflows/bkit-build.md:696`. `git grep` at `HEAD`: § Pending takeovers still at `bkit-build.md:696`; no decision row names it (`grep 1038-` on `docs/decisions.jsonl`); #1038 CLOSED | One issue with the decision inside; owner decides (`Decisions`) | new |
| deferrals-16 | MEDIUM | Soak budget already resets per run | DONE | `docs/deferrals.jsonl:539` | Rows / surfaces: `1138-debug-fix-soak-budget-reset-via-979`; `.bkit/core/workflows/bkit-debug.md:98`. Read at `HEAD`: counts are "within the active run; each new run starts fresh". Commit 6f95cb3af (2026-12-15); #979 CLOSED COMPLETED | CLOSED row, same `key`, citing `bkit-debug.md:98` and 6f95cb3af | new |
| deferrals-17 | MEDIUM | Shared finding format landed with #883 | DONE | `docs/deferrals.jsonl:535` | Rows / surfaces: `1177-oos-883-part-a-shared-finding-format`. #883 CLOSED COMPLETED 2026-12-19 (`gh issue view 883`); sub-issue #1238 landed in d32046c35; confidence fields in `bkit-build-challenge-1.md`, `bkit-build-challenge-2.md` and data-schema `reviewFindings` (`git grep`) | CLOSED row, same `key`, citing d32046c35 | new |
| deferrals-18 | MEDIUM | Issue comments reach agents with no author, so issue text can pose as the owner | NEEDS ISSUE | `docs/deferrals.jsonl:528` | Rows / surfaces: `885-…-bkit-plan-generate-md-50-dd221170`, `885-…-bkit-build-plan-convert-md-73-2446c87d`, `1178-plans-carry-issue-challenge-security-nongoal-exempt`; `.bkit/core/engine/commands/workflow/issues.ts:77,144`. `git show HEAD:…/issues.ts`: `IssueComment {body, createdAt?}` (line 77) and `issueText` joins comments with no author (line 144). Decision `1178-plans-carry-issue-task-5-security-nongoal-accepted` accepted it unbuilt only | One own-cycle issue for the 3-row cluster; owner decides the 1178 A/B choice (`Decisions`) | new |
| deferrals-19 | MEDIUM | Run-facts temp copies are now cleaned and hosts named | DONE | `docs/deferrals.jsonl:580` | Rows / surfaces: `1208-…-run-facts-ts-682-df0d208b`; `.bkit/core/engine/commands/workflow/run-facts.ts:1478-1482`, `.bkit/core/engine/shared/chats.ts:321,381`. Read at `HEAD`: only named hosts open (b182d581d, 2026-12-13); `trackTempDir` / `armSignals` / `removeTempDir` remove copies (e3c589b8d, 2026-12-15) | CLOSED row, same `key`, citing both commits | new |
| deferrals-20 | MEDIUM | A plan-only fix that cuts failures still counts as stuck | NEEDS ISSUE | `docs/deferrals.jsonl:627` | Rows / surfaces: `1216-…-counters-ts-514-ef41d8cb`; `.bkit/core/engine/commands/workflow/counters.ts:788`. `git show HEAD:…/counters.ts`: the progress diff uses `SOURCE_PATHS` with no plan file. #1216 CLOSED; #1192 and #1290 bodies do not name it (`gh issue view`, grep) | One issue with deferrals-36 | new |
| deferrals-21 | MEDIUM | One-time owner passes dropped by owner decision | SUPERSEDED | `docs/deferrals.jsonl:663` | Rows / surfaces: `1153-one-time-owner-passes-and-engine-check`. `gh issue view 1164`: #1164 CLOSED NOT_PLANNED 2026-12-18 by owner decision; the rationale says #1151/#1153/#1155 cover it | CLOSED row, reason: #1164 closed by owner decision 2026-12-18 | new |
| deferrals-22 | MEDIUM | Manager prompt already uses the engine escalate cap | DONE | `docs/deferrals.jsonl:649` | Rows / surfaces: `1188-manager-prompt-update-on-260`. `gh` read of #260 comment 7898705274 (2026-12-21): uses `bkit counters escalate` and lists #1188 under "Already Retired on dev" | CLOSED row, same `key`, citing the comment | new |
| deferrals-23 | MEDIUM | Stats split readers lack shape guards | NEEDS ISSUE | `docs/deferrals.jsonl:655` | Rows / surfaces: `952-…-analysis-ts-158-88e0d2a5`, `952-…-analysis-ts-791-acc500b2`; `.bkit/core/engine/commands/analysis.ts:158-167,949,978`. Read at `HEAD`: `Record` at 158-167; `computeBuildTimeSplit` (949) and `computeTestsLockBusy` (978) have no shape guards; `mergeSpans` (`.bkit/core/engine/commands/workflow/time-split.ts:103`) destructures `([a,b])`. No open issue title matches "stats split", "time split" or "shape guard" (`gh issue list --state all --limit 2000 --json` + `jq`) | One issue for both rows | new |
| deferrals-24 | MEDIUM | #793 criteria keep the incomplete related-deferrals fold | TRACKED | `docs/deferrals.jsonl:686` | Rows / surfaces: `1156-oos-fetch-context-deferrals-fold-incomplete`; `.bkit/core/workflows/bkit-plan.md:335-337`. `gh issue view 793`: #793 "Search current ledger rows by keyword and move plan and ship readers" (https://github.com/cbartens/bkit/issues/793) OPEN; its criteria say related-deferrals "still contain every row they contain today" | Extend #793's criteria to fold related deferrals by `key`, then point the row at #793 | new |
| deferrals-25 | MEDIUM | Four rows lack the pointer to the open issue that carries them | TRACKED | `docs/deferrals.jsonl:726` | Rows / surfaces: `1041-…-rotate-gh-token-sh-146-1c2f3c17`, `1041-…-rotate-gh-token-sh-77-409b2d18`, `985-…-rotate-gh-token-sh-77-bbf286da`, `1121-…-doctor-ts-216-508b7b93`. `gh issue view`: #1291 "Token rotation script runs sibling repo code and writes tracked .env" (https://github.com/cbartens/bkit/issues/1291) and #1285 "Windows: doctor and preflight can run a which.exe planted in the repo" (https://github.com/cbartens/bkit/issues/1285), both OPEN; rows' `references` do not name them | TRIAGED rows, same `key`, `references` + `#1291` (three rows) / `#1285` (one row) | new |
| deferrals-26 | MEDIUM | Antigravity GitHub setup advice writes the token unprotected | SMALL | `docs/deferrals.jsonl:763` | Rows / surfaces: `1041-…-github-ts-104-d527f2be`; `.bkit/core/engine/checks/after/github.ts:104`. Read at `HEAD`: the `tracker-setup-github` action has no `chmod 600` step and no `${BKIT_GH_TOKEN:?}` guard against an empty `Bearer` header | Next cycle's work; one bounded edit to the advisory text | new |
| deferrals-27 | MEDIUM | A disabled bkit plugin passes the drift check | NEEDS ISSUE | `docs/deferrals.jsonl:764` | Rows / surfaces: `1041-…-files-ts-284-ff211c03`; `.bkit/core/engine/checks/before/files.ts:279-285`. Read at `HEAD`: `JSON_DRIFT_PATHS` includes `.agents/plugins/bkit/plugin.json`, checked by deep containment, so an added `"disabled": true` is not drift. A debugging edit left in is an honest mistake, so the threat-model downgrade does not apply | One issue; owner decides whether `disabled` is checked (`Decisions`) | new |
| deferrals-28 | LOW | Two rows cite engine paths under `.bkit/src/` that no longer exist | Locator drift | `docs/deferrals.jsonl:101` | Rows / surfaces: `384-required-status-checks-on-dev-via-bkit-protect-main` (`.bkit/src/commands/setup/setup.ts`), `384-merge-queue-unavailable-private-non-enterprise` (`.bkit/src/commands/workflow/runs.ts:1368`). `git cat-file -e HEAD:<path>` fails for both; engine sources moved to `.bkit/core/engine/` (Project Instructions § Step 5) | Locator rows, same `key`, citing the `.bkit/core/engine/` paths | new |
| deferrals-29 | LOW | Six audit-lens rows describe the retired lens orchestrator | SUPERSEDED | `docs/deferrals.jsonl:44` | Rows / surfaces: `402-api-contract-lens-still-deferred`, `402-caching-correctness-half-uncovered`, `402-rate-limiting-lens-still-deferred`, `402-audit-token-skill-seed-set-authoring`, `402-second-correlation-rule-derived-divergence-candidate`, `402-severity-class-matrix-subclass-axis-at-18-lenses`. `git ls-tree HEAD .bkit/core/workflows/` has no `bkit-audit.md`; `git ls-tree HEAD .bkit/core/prompts/` has no lens prompt; audits run from 35 `.bkit/core/docs/templates/bkit-audit-*.md` templates | CLOSED rows, reason: lens orchestrator replaced by audit templates; a wanted lens returns as a template request | new |
| deferrals-30 | LOW | #442 step-skipping predicates: feature closed not planned | ACCEPTED | `docs/deferrals.jsonl:55` | Rows / surfaces: `442-design-ideate-lens-predicates`, `442-plan-complexity-check-predicate`. `gh issue view 442`: CLOSED NOT_PLANNED 2026-10-07 | Owner confirms; CLOSED rows citing the #442 close | new |
| deferrals-31 | LOW | Five rows carry `type: "debt"`, outside `issue` / `feature` | Data defect | `docs/deferrals.jsonl:145` | Rows / surfaces: `546-friction-stats-stay-separate`, `546-fts5-until-measured-ranking-gap`, `546-issues-jsonl-feature-rows-join-brain`, `546-retire-brain-stubs-and-legacy-ledger-alias`, `546-transcript-recall-outside-brain`. `jq` fold at `HEAD`; `.bkit/jsonl.md` § Per-Kind Fields lists `issue` / `feature` | Same rows with `type` set to `issue`, old word kept in `description` | new |
| deferrals-32 | LOW | Four rows have no `type` and no `category` | Data defect | `docs/deferrals.jsonl:151` | Rows / surfaces: `787-no-after-edit-checks`, `787-no-new-shell-blocking`, `787-no-prompt-workflow-header-pointers`, `787-no-repo-only-rule-edits`. `jq` fold at `HEAD` | Same rows with `type` and `category` filled from their text | new |
| deferrals-33 | LOW | `cp`/`mv` into a folder is half resolved, and the locator points past end of file | SMALL | `docs/deferrals.jsonl:158` | Rows / surfaces: `787-show-authoring-rules-challenge-low-bkit-core-hooks-guardrails-shell-js-730`; `.bkit/core/hooks/guardrails-shell.js:117-133`. Read at `HEAD`: `addWriterWrites` resolves `dest/basename(src)` for an existing folder (d790a31e5, 2026-12-05), but still adds the folder itself (line 122) and skips a not-yet-existing `dest/`. The file has 486 lines; the row cites line 730 | Locator row citing `guardrails-shell.js:117`; the rest is next cycle's work | new |
| deferrals-34 | LOW | Four #836 non-goals outlived the re-scope to #1208 | ACCEPTED | `docs/deferrals.jsonl:553` | Rows / surfaces: `836-billing-expansion`, `836-historical-rewrites`, `836-mandatory-launcher`, `836-retrospective-scans`. `gh issue view 836`: CLOSED NOT_PLANNED 2026-12-10, replaced by #1208 (CLOSED COMPLETED) | Owner confirms; CLOSED rows citing the re-scope | new |
| deferrals-35 | LOW | Owner pass for direct-chat `decisions apply` pointed at dropped #1164 | SUPERSEDED | `docs/deferrals.jsonl:635` | Rows / surfaces: `909-owner-pass-for-direct-chat-decisions-apply`. `gh issue view 1164`: CLOSED NOT_PLANNED 2026-12-18 by owner decision | CLOSED row, reason: #1164 owner decision | new |
| deferrals-36 | LOW | `readPlan` resolves a plan path with no traversal or symlink check | NEEDS ISSUE | `docs/deferrals.jsonl:630` | Rows / surfaces: `1216-…-steps-ts-2133-6dcd2a78`; `.bkit/core/engine/commands/workflow/tasks.ts:68-69`. Read at `HEAD`: `path.resolve` with no containment check. LOW under the threat model (planted symlink) | Same issue as deferrals-20 | new |
| deferrals-37 | LOW | #1170 left Cursor's rules auto-load unchecked, with no row | Deferral with no row | `docs/deferrals.jsonl:853` | Rows / surfaces: no row exists. Line 853 is the ledger's last line at `HEAD`, after which the row would go. The deferral is on #1170 "Load the rules file through each host instead of a read reminder" (https://github.com/cbartens/bkit/issues/1170). `gh issue list --state closed --json comments`: "Left open, not part of this decision: Cursor's auto-load behaviour was never checked" | Row to append: key `1170-cursor-rules-auto-load-unchecked`, `reason` `hard-blocked` (Cursor docs redirect), `severity` LOW, `references` #1170 | new |

**If** the run finds nothing → write one row: `None`.

## Report

### Summary

- **Audited:** `docs/deferrals.jsonl` at `dcc1dd47c` (`dev`), bkit 6.3.0. The fold has 590 open rows: HIGH 2, MEDIUM 63, LOW 525.
- **Findings:** 37 in total: CRITICAL 0 · HIGH 1 · MEDIUM 26 · LOW 10.
- **Coverage:** 83 of 590 open rows verified (14.1%). That covers every HIGH and MEDIUM row (65) and 18 LOW rows. The other 507 LOW rows got only a mechanical locator check (see `Checked`).
- **Verdicts on the 83 verified rows:**

<!-- prettier-ignore -->
| Verdict | Rows |
| --- | --- |
| DONE | 7 |
| SUPERSEDED | 13 |
| TRACKED | 31 (25 with the pointer present, 4 missing the pointer, 1 with a criteria gap, 1 LOW) |
| NEEDS ISSUE | 18 |
| SMALL | 2 |
| KEEP | 6 |
| ACCEPTED | 6 |
| UNJUSTIFIED | 0 |
| OTHER | 0 |

- **Defects and comment-only deferrals:** data defects are on 10 rows (1 MEDIUM, 9 LOW). One deferral exists only as a comment on a closed issue (#1170).
- **Headline:** the ledger grew 2.5 times since the previous run: 235 to 590 open rows. Inflow was 548 and outflow 166. LOW `low-severity` and `scope-declared` rows make up 89% of the open set.

### Previous Run

- **Previous report:** `docs/audits/202611/deferrals-20261116T065554Z.md`. Its `bkit:anchor` `baseSha` is `2e4c12ff7` (2026-11-16, bkit 6.1.1). It was run 1 of #968 and covered only rows first recorded since v6.1.1: 126 findings (MEDIUM 5, LOW 121) on 126 of 235 open rows.
- **Closure rate:** 58 of its 126 finding keys are now `CLOSED` (46.0%). 68 are still open: OPEN 27, TRIAGED 7, no status 34. Method: `jq` join of the previous Findings `Location` keys with the `HEAD` fold.
- **Its MEDIUM findings:**
  - Closed: deferrals-1 (`719-…-preflight-tracker-sh-189`), deferrals-2 (`842-sync-with-origin-dev`) and deferrals-5 (`787-…-write-ts-256`).
  - Still open: deferrals-3 (`849-publish-dev-advice-stays-with-842`) and deferrals-4 (`918-repair-already-marked-consumer-comments`).
- **Re-raised (open after 2 runs):**
  - Oldest: the baseline report (`docs/audits/202611/deferrals.md`, `baseSha` `67a6e07e1`, 2026-11-02) raised deferrals-14, the `firstTs: 0` defect. It is still present after 49 days, and this run re-raises it as deferrals-2.
  - The previous deferrals-3 and deferrals-4 are 35 days old. This run re-raises them as deferrals-10 and deferrals-11.
- **LOW carry-overs:** 66 of the previous report's LOW findings are still open. They were not re-verified one by one (see `Not Checked`).

### Closures

The previous report gave DONE to 5 rows and SUPERSEDED to 15. All 20 rows are `CLOSED` in the `HEAD` fold (`jq` on `git show HEAD:docs/deferrals.jsonl`, joined on the `Location` key).

Re-verified at `HEAD` with `git grep` and Read:

<!-- prettier-ignore -->
| Previous ID | Key | Still holds | Evidence at `HEAD` |
| --- | --- | --- | --- |
| deferrals-2 | `842-sync-with-origin-dev` | Yes | No `*842*` branch (`git branch -a --list`); the closing row cites 259c7fc55 (PR 896) |
 | `docs/deferrals.jsonl:115` | Rows / surfaces: . | deferrals-10 | `891-runner-less-tests-need-one-junit-case-per-test-name` | Yes | `docs/testing.md:502` (Node case names), `.bkit/core/.bkit/workflows.md:1942` (literal names) |
 | `docs/deferrals.jsonl:176` | Rows / surfaces: . | deferrals-20 | `864-…-project-docs-ts-230` | Yes | `.bkit/core/engine/install/project-docs.ts:357` reads a backticked, linked or bare path |
 | `docs/deferrals.jsonl:627` | Rows / surfaces: . | deferrals-57 | `787-…-cursor-hooks-bkit-guardrails-cjs-84` | Yes | `.bkit/core/.cursor/hooks/bkit-guardrails.cjs:119-121` returns the shell-edit advisory as `agent_message`. The separate fetch-ask branch is gone since bf5e0a51e |
 | `docs/deferrals.jsonl:` | Rows / surfaces: . | deferrals-98 | `887-project-docs-move-864` | Yes | `.bkit/core/engine/checks/after/tools.ts:653` `id: "project-docs-missing"` |
 | `docs/deferrals.jsonl:` | Rows / surfaces: . | 15 SUPERSEDED | deferrals-9, -18, -21, -23, -24, -48, -67, -71, -76, -79, -87, -95, -96, -97, -111 | Yes | The previous report marked 13 as duplicates and 2 (-48, -111) as moved surfaces. All 15 are `CLOSED`, so no stale copy re-opened them |

Failure rate: 0 of 20.

### Trend

<!-- prettier-ignore -->
| Figure | Previous (`2e4c12ff7`, 2026-11-16) | This run (`dcc1dd47c`, 2026-12-21) |
| --- | --- | --- |
| Ledger lines / keys | 383 / 332 | 853 / 853 (compacted, one line per key) |
| Open rows | 235 (OPEN 108, TRIAGED 23, no status 104) | 590 (OPEN 489, TRIAGED 44, no status 57) |
| Open by severity | HIGH 1, MEDIUM 25, LOW 209 | HIGH 2, MEDIUM 63, LOW 525 |
| Inflow | 171 over 81 `outcome` rows | 548 over 139 `outcome` rows since the previous report (all 139 carry `ledgers.deferrals.added`) |
| Outflow | 47 | 166 keys became `CLOSED`: 65 of the 235 previously open, plus 101 keys added and closed in the window |
| New keys since previous | n/a | 521 (420 still open) |
| Age `<7d` / `7-29` / `30-89` / `90-179` / `>=180` days | 120 / 59 / 17 / 38 / 1 | 142 / 200 / 206 / 41 / 0, plus 1 row with `firstTs` 0 |
| Missing `severity` / `reason` | 0% / 0% | 0% / 0% |
| Verified / open | 126 / 235 (53.6%) | 83 / 590 (14.1%) |

- **Open by `reason`:** `low-severity` 311, `scope-declared` 211, `own-cycle` 28, `needs-decision` 16, `out-of-goal` 13, `hard-blocked` 11, `unjustified` 0.
- **Method:**
  - The fold is the Project Instructions § Step 3 `jq` command on `git show HEAD:docs/deferrals.jsonl`.
  - Ages use `firstTs // ts` against 2026-12-21.
  - Inflow uses `git show HEAD:.bkit/stats.jsonl` `outcome` rows with `ts` after the previous `baseSha` commit time.
  - The previous fold is the same command on `git show 2e4c12ff7:docs/deferrals.jsonl`.
- **Limits:**
  - The fold cannot see a deferral with no `key`, or one recorded only in a PR description or an issue comment.
  - The ledger is compacted to one line per key, so the file no longer shows the superseded lines of a key. Only `git log -p` shows them.
  - The previous report's histogram may have used `ts`, not `firstTs`, so the `>=180` bucket is not strictly comparable.

### Defects

<!-- prettier-ignore -->
| Check | Count | Rows | Expected |
| --- | --- | --- | --- |
| `ts` not numeric, in seconds or missing | 0 | none | none |
| `ts` in the future | 0 | none | none |
| `status` outside `OPEN` / `TRIAGED` / `CLOSED` | 0 | 57 rows have no `status`, which the deferral schema allows and the fold reads as open | none |
| `reason` missing or outside the enum | 0 | none | none |
| `low-severity` on a non-LOW row | 0 | none | none |
| `out-of-goal` not from `build-challenge` | 0 | `1208-…-run-facts-ts-682-df0d208b` won with a `plan-apply-review` row, but its text says "Out-of-goal MEDIUM build challenge finding", so the origin is the challenge | none |
| `firstTs` = 0 | 1 | `384-mode-3-bookkeeping-e2e-deferred-to-341-live-run` | deferrals-2 |
| `type` outside `issue` / `feature` | 5 | `546-*` rows with `type: "debt"` | deferrals-31 |
| `type` and `category` missing | 4 | `787-no-*` rows | deferrals-32 |

### Cost

This table has one row for each verified row that is still open after Step 6, meaning every verdict except DONE and SUPERSEDED.

- **Churn:** `git log --since=90.days --oneline HEAD -- <path>`, run on the first repo path the row names.
- **Failures column:** the number of open `docs/failures.jsonl` winners that name the same file. Source: `bkit ledgers query --ledger=failures --json`, 2 pages, `coverage` clean, 371 winners, 105 open.
- **`.bkit/friction.jsonl`:** not joined (see `Not Checked`).
- **Severity change:** none. No related failure row is the same defect. The two closest pairs are below the table.

<!-- prettier-ignore -->
| Key | Surface | Churn (90d) | Open failures on the same file |
| --- | --- | --- | --- |
| `1198-cursor-hooks-sessionstop-event-unknown` | `.bkit/shared/.cursor/hooks.json` | 3 | 0 |
| `384-mode-3-bookkeeping-e2e-deferred-to-341-live-run` | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 29 | 0 |
| `uniform-pr-based-phase-close-all-runtimes` | no path in row | - | - |
| `341-live-run-verification-mode-1-and-mode-3` | no path in row | - | - |
| `384-required-status-checks-on-dev-via-bkit-protect-main` | `.bkit/src/commands/setup/setup.ts` (removed) | - | - |
| `363-main-branch-trigger-excluded-reversal` | `.bkit/comparison.md` | 55 | 0 |
| `650-debug-dev-ci-live-round-trip` | `.bkit/core/workflows/bkit-debug.md` | 106 | 1 |
| `719-codex-cloud-session-start-guard` | `.bkit/cloud.md` | 81 | 0 |
| `719-linear-jira-router-live-read` | `.bkit/cloud.md` | 81 | 0 |
| `conditional-lens-vocabulary-alignment-across-workflow-and-audit` | no path in row | - | - |
| `per-workflow-rollback-path-for-shipped-bkit-workflow-changes` | `docs/deployments.md` | 129 | 0 |
| `397-ship-lane-reconciler-for-depth-1-queue-eviction` | no path in row | - | - |
| `653-pre-push-lint-typecheck-scope-vs-ci-whole-repo` | `.bkit/core/.bkit/templates.md` | 140 | 0 |
| `724-host-hook-catches-raw-test-runners` | no path in row | - | - |
| `849-publish-dev-advice-stays-with-842` | no path in row | - | - |
| `918-repair-already-marked-consumer-comments` | no path in row | - | - |
| `887-plan-audit-template-instructions` | `.bkit/instructions.md` | 247 | 5 |
| `958-agents-edit-source-files-through-the-shell` | no path in row | - | - |
| `958-orchestrator-held-values-move-to-engine` | no path in row | - | - |
| `952-harvest-schedule-and-token-medians` | no path in row | - | - |
| `952-idle-time-non-claude-hosts` | no path in row | - | - |
| `980-ordinary-reproduction-proof-split` | no path in row | - | - |
| `1013-test-quality-hardening-post-1013` | `.bkit/core/engine/commands/workflow/tests.ts` | 62 | 6 |
| `1038-pending-takeover-interruption` | `.bkit/core/workflows/bkit-build.md` | 141 | 3 |
| `1143-manager-due-item-and-verdict-on-guard-retries` | no path in row | - | - |
| `1143-claude-default-mode-manual-not-flagged` | `.bkit/core/engine/checks/after/host-permissions.ts` | 2 | 0 |
| `1143-cursor-grok-config-permission-mode-check` | `.bkit/core/engine/checks/after/host-permissions.ts` | 2 | 0 |
| `1153-managed-run-guard-tier-permission-verb-and-stale-active-diagnostics` | no path in row | - | - |
| `1153-manager-answer-command-and-attribution-readers` | `docs/observability.md` | 91 | 0 |
| `1153-wire-managed-run-ask-flows-into-phase-workflows` | no path in row | - | - |
| `1153-runtime-typescript-ask-policy-registry` | no path in row | - | - |
| `1156-oos-build-fix-loop-update-check` | no path in row | - | - |
| `1156-oos-fetch-context-deferrals-fold-incomplete` | no path in row | - | - |
| `1168-shrink-agent-read-reference-docs` | no path in row | - | - |
| `1178-plans-carry-issue-challenge-security-nongoal-exempt` | `.bkit/instructions.md` | 247 | 5 |
| `883-oos-orchestrator-context-budget` | no path in row | - | - |
| `883-oos-update-steps-applied-check` | no path in row | - | - |
| `885-…-bkit-plan-generate-md-50-dd221170` | `.bkit/core/prompts/bkit-plan-generate.md` | 66 | 0 |
| `885-…-bkit-build-plan-convert-md-73-2446c87d` | `.bkit/core/prompts/bkit-build-plan-convert.md` | 45 | 1 |
| `1188-fix-loop-tier-raising-1192` | `.bkit/core/.bkit/prompts.md` | 181 | 0 |
| `1198-cursor-live-context-size-source` | no path in row | - | - |
| `1216-…-counters-ts-514-ef41d8cb` | `.bkit/core/engine/commands/workflow/counters.ts` | 26 | 0 |
| `1216-…-steps-ts-2133-6dcd2a78` | `.bkit/core/engine/commands/workflow/steps.ts` | 52 | 3 |
| `1225-raw-gate-calls-skip-load-check` | no path in row | - | - |
| `952-…-analysis-ts-158-88e0d2a5` | `.bkit/core/engine/commands/analysis.ts` | 15 | 0 |
| `952-…-analysis-ts-791-acc500b2` | `.bkit/core/engine/commands/analysis.ts` | 15 | 0 |
| `688-oos-1283-context-parity-gate` | no path in row | - | - |
| `688-oos-cursor-token-counts` | `.bkit/core/.bkit/providers.md` | 128 | 0 |
| `1121-…-doctor-ts-216-508b7b93` | `.bkit/core/engine/commands/install/doctor.ts` | 15 | 0 |
| `1041-codex-antigravity-tracker-mcp-install` | `.bkit/shared/.mcp.json` | 4 | 0 |
| `1041-…-github-ts-104-d527f2be` | `.bkit/core/engine/checks/after/github.ts` | 19 | 0 |
| `1041-…-files-ts-284-ff211c03` | `.bkit/core/engine/checks/before/files.ts` | 8 | 0 |
| `1041-…-rotate-gh-token-sh-146-1c2f3c17` | `scripts/secrets/bkit-rotate-gh-token.sh` | 1 | 0 |
| `1041-…-rotate-gh-token-sh-77-409b2d18` | `scripts/secrets/bkit-rotate-gh-token.sh` | 1 | 0 |
| `985-…-rotate-gh-token-sh-77-bbf286da` | `scripts/secrets/bkit-rotate-gh-token.sh` | 1 | 0 |
| `787-…-guardrails-shell-js-730` | `.bkit/core/hooks/guardrails-shell.js` | 15 | 1 |
| `836-run-cost`, `836-billing-expansion`, `836-historical-rewrites`, `836-mandatory-launcher`, `836-retrospective-scans` | no path in rows | - | - |
| `442-design-ideate-lens-predicates`, `442-plan-complexity-check-predicate` | no path in rows | - | - |

The two closest pairs, both judged different defects:

- `885-…-convert-md-73-2446c87d` and failure `build-plan-convert-drops-owner-accepted-condition`: the deferral is about comment authors, and the failure is about a dropped condition.
- `787-…-guardrails-shell-js-730` and failure `shell-edit-analysis-limit-skips-later-writes-so-ledger-write-not-denied`: the deferral is about folder targets, and the failure is about the target-count cut.

### Pointers

**(a) TRACKED rows:** each carrier was read with `direnv exec . gh issue view <N> --json state,title,body`.

<!-- prettier-ignore -->
| Rows | Carrier | Criteria cover the scope | Fix |
| --- | --- | --- | --- |
| `1198-cursor-hooks-sessionstop-event-unknown` | #1289 "Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop" (https://github.com/cbartens/bkit/issues/1289), OPEN | Yes; `.bkit/shared/.cursor/hooks.json:7` still has `"sessionStop"` | none |
| `per-workflow-rollback-…`, `384-required-status-checks-…` | #813, OPEN | Yes | none |
| `397-ship-lane-reconciler-…` | #821 / #397, OPEN | Yes | none |
| `conditional-lens-vocabulary-…` | #817 "Map the step-skipped and audit coverage vocabularies to one set" (https://github.com/cbartens/bkit/issues/817), OPEN | Yes | none |
| `653-pre-push-…` | #818, OPEN | Yes | none |
| `724-host-hook-…`, `1225-raw-gate-calls-skip-load-check` | #822, OPEN | Yes | none |
| `1013-test-quality-hardening-post-1013` | #1025, OPEN | Yes | none |
| `952-idle-time-non-claude-hosts` | #1046, OPEN | Yes | none |
| `952-harvest-schedule-and-token-medians` | #1012 "Project goals audit" (https://github.com/cbartens/bkit/issues/1012), OPEN | Yes, its finding T1 names the stale harvest | none |
| `883-oos-orchestrator-context-budget` / `883-oos-update-steps-applied-check` | #1196 / #1156, OPEN | Yes | none |
| `1156-oos-build-fix-loop-update-check` | #1000 / #1013, OPEN | Yes | none |
| `1168-shrink-agent-read-reference-docs` | #1163, OPEN | Yes | none |
| `980-ordinary-reproduction-proof-split` | #927, OPEN | Yes | none |
| `1188-fix-loop-tier-raising-1192` | #1192, OPEN | Yes (its body defines `stuck` / `worse` tier raising) | none |
| `1143-manager-due-item-…`, `1153-manager-answer-…`, `1153-managed-run-guard-tier-…`, `1153-wire-managed-run-…` | #260 / #1073, OPEN | Yes | none |
| `958-orchestrator-held-values-move-to-engine` | #910, OPEN | Yes | none |
| `688-oos-1283-context-parity-gate` | #1283, OPEN | Yes | none |
| `1143-claude-default-mode-manual-not-flagged` | #1282 "Ship aligned smooth-run host settings across all five hosts" (https://github.com/cbartens/bkit/issues/1282), OPEN | Yes; its body names `"manual"` | none |
| `1143-cursor-grok-config-permission-mode-check` | #1143, OPEN (plan Q1) | Yes | none |
| `836-run-cost` | #526 "Telemetry: record per-workflow OpenCode cost in stats.jsonl" (https://github.com/cbartens/bkit/issues/526), OPEN | Yes | none |
| `1156-oos-fetch-context-deferrals-fold-incomplete` | #793, OPEN | **No** | Extend the criteria (deferrals-24) |
| 4 rotate-token / doctor rows | #1291 / #1285, OPEN | Yes | Point the rows at the issue (deferrals-25) |

**KEEP rows:** each trigger was re-checked.

- `363-main-branch-trigger-excluded-reversal`: the trigger is a bkit dev-to-main promotion workflow. Not fired: `.bkit/templates/.github/workflows/` holds only `bkit-ci`, `bkit-cloud`, `bkit-health`, `bkit-renovate` and `bkit-trivy`.
- `uniform-pr-based-phase-close-all-runtimes`: the trigger is "a second D1-class incident". Not fired: `docs/knowledge.jsonl` holds only `kn-30-…-d1-oidc-boot-failur`. This is the row's second KEEP; the baseline gave the first (`docs/audits/202611/deferrals.md:412`).
- `1198-cursor-live-context-size-source` and `688-oos-cursor-token-counts`: blocked on #690 "Determine context window and compaction options by host", which is OPEN.
- `1041-codex-antigravity-tracker-mcp-install`: blocked on #1282, which is OPEN.
- `1153-runtime-typescript-ask-policy-registry`: the trigger is a production caller in #260 WS-5/WS-7. #260 is OPEN, and #1164 is closed.

**(b) Rows that point at closed issues:** rows whose `references` name a NOT_PLANNED issue were read against the close.

<!-- prettier-ignore -->
| Closed issue | Close | Rows | Result |
| --- | --- | --- | --- |
| #810 | NOT_PLANNED 2026-12-03, no comment | 5 live-verification rows | Scope dropped → NEEDS ISSUE (deferrals-6) |
| #1164 | NOT_PLANNED 2026-12-18, owner rationale | `1153-one-time-owner-passes-and-engine-check`, `909-owner-pass-for-direct-chat-decisions-apply` | SUPERSEDED (deferrals-21, -35). `1153-runtime-typescript-ask-policy-registry` stays KEEP on #260 |
| #836 | NOT_PLANNED 2026-12-10, replaced by #1208 | 5 `836-*` rows | 4 ACCEPTED (deferrals-34), 1 TRACKED (#526) |
| #442 | NOT_PLANNED 2026-10-07 | 2 `442-*` rows | ACCEPTED (deferrals-30) |
| #403, #405, #83, #207 | NOT_PLANNED | 5 `402-*` rows | SUPERSEDED with the lens orchestrator (deferrals-29) |
| #1120 | NOT_PLANNED 2026-12-18, the launcher landed | `1120-…-launch-ts-45`, `1120-…-launch-ts-67` (LOW) | Not verified this run |
| #445 | NOT_PLANNED, "Done in #885" | `885-oos-trial-reviewer-synthesis-writers-reuse` (LOW) | Not verified this run |

Rows keyed to closed issues in total: 475 open rows are keyed to a CLOSED originating issue, 100 to an OPEN one, and 15 have no number. Source: `jq` join of key prefixes with `gh issue list --state all --limit 2000 --json number,state`.

**(c) Comment-only deferrals:** 220 issues were closed on or after 2026-11-16. Source: `gh issue list --state closed --search "closed:>=2026-11-16" --limit 300 --json number,title,stateReason,comments`.

- A keyword scan of their comments (defer, follow-up issue, out of scope, left open, not done, still to do, remaining work, separate issue) hit 124 issues.
- 44 of those have no deferral row keyed to their number. I read the matching comment text for 16 of the 44.

<!-- prettier-ignore -->
| Issue | Deferred item | Row |
| --- | --- | --- |
| #1170 | "Cursor's auto-load behaviour was never checked" | none → deferrals-37 |
| #1061 | `bkit tests red` re-record by a code step | carried by #1062 (CLOSED COMPLETED) |
| #1016 | stub-field test | moot: "With the JSON path gone there are no named result fields left" |
| #1270 | installed copy refresh | landed in aa5734e4d (mirror refresh) |
| #990 | Task 5 holistic pause rounds | routed to #965 (CLOSED COMPLETED); the row `951-…-bkit-build-md-165` is closed |
| #1020 | Part 1 status default | landed in 5d908d631 per its later comment |

The other 10 comments read either quoted the Build Summary line "open deferral" or were run logs, with no deferred item.

### Decisions

<!-- prettier-ignore -->
| Rows | Question | Options | Recommended | Who decides |
| --- | --- | --- | --- | --- |
| 5 live-verification rows (deferrals-6) | #810 closed NOT_PLANNED with no recorded reason. Run the five live checks, or accept them? | A) open one own-cycle issue for the five live checks<br>B) accept; close the five rows citing the #810 close | B. Decision order step 2: the owner's close of #810 is the earlier decision and stands. Record its reason in `docs/decisions.jsonl` | Owner |
| `918-repair-already-marked-consumer-comments` (deferrals-11) | How should the comments already marked be repaired? | A) the owner removes the first line by hand once<br>B) ship a `bkit issues` check that lists them<br>C) both | A. Decision order step 5: fewest moving parts for about 20 comments, and the #918 guard already stops new ones | Owner |
| `1178-plans-carry-issue-challenge-security-nongoal-exempt` (deferrals-18) | Does a security non-goal copied word for word stay an Exempt row? | A) keep #1178's rule (copy every item as Exempt)<br>B) make it an open question that keeps the control in scope | B. Decision order step 1: A lets any commenter waive a `docs/security.md` control, which loosens security. This overturns the earlier acceptance `1178-plans-carry-issue-task-5-security-nongoal-accepted` | Owner |
| `1038-pending-takeover-interruption` (deferrals-15) | Should the takeover rows record the return group? | A) one issue to record the caller, the remaining rewrite and the return group<br>B) accept the established fallback | B. Decision order step 2: the milestone manager kept the fallback (row text) | Owner |
| `1041-…-files-ts-284-ff211c03` (deferrals-27) | Should drift checking treat `"disabled": true` in `plugin.json` as drift? | A) yes, flag it in `bkit check`<br>B) accept it as consumer-owned | A. Decision order step 6, goal `Checks over instructions`: a silently disabled guard plugin should fail a check | Owner |
| `958-agents-edit-source-files-through-the-shell` (deferrals-14) | Should shell edits stay advisory or get a check? | A) measure the rate since e4377aad7, then add a check<br>B) keep the advisory only | A. Decision order step 6, goal `Checks over instructions` | Owner |
| `uniform-pr-based-phase-close-all-runtimes` | none (KEEP with a trigger) | - | - | - |
| 4 `836-*` non-goals (deferrals-34) | Confirm that they are never to be done | A) close them as accepted<br>B) file one issue for them | A. Decision order step 2: the #836 re-scope is the owner's decision | Owner |
| 2 `442-*` rows (deferrals-30) | Confirm that they are never to be done | A) close them as accepted<br>B) file one issue for them | A. Decision order step 2: #442 was closed NOT_PLANNED | Owner |

The other 11 open `needs-decision` rows were not verified this run (see `Not Checked`).

### Checked

- **Fold, trend and defects:** all 853 keys, with `jq` on `git show HEAD:docs/deferrals.jsonl`. The previous fold used `git show 2e4c12ff7:docs/deferrals.jsonl`. Inflow comes from `.bkit/stats.jsonl` at `HEAD`.
- **Source verification (Steps 5-6):**
  - All 65 open HIGH and MEDIUM rows and 18 LOW rows were checked with `git grep` / `git show HEAD:` line-range reads.
  - `docs/decisions.jsonl` and `docs/knowledge.jsonl` were searched for each `needs-decision` row.
  - Commit evidence comes from `git log -S` / `--diff-filter`.
- **Mechanical locator pass over LOW rows:**
  - 289 open LOW rows carry a `file:line` locator in `description`. They name 106 distinct files, and every file exists at `HEAD` (`git ls-tree -r --name-only HEAD`, corroborated by a known-missing control path).
  - One locator points past the end of its file: `787-…-guardrails-shell-js-730`, a 486-line file (deferrals-33).
  - Among the rows checked, the cited paths that no longer exist are `.bkit/src/…` (4 rows), `docs/hooks.md` (a Cursor URL fragment, not a repo path) and `docs/pending.md` (deleted in cba1b93e9).
- **Closures:** all 20 previous DONE / SUPERSEDED keys are `CLOSED`, and 5 were re-verified in code.
- **Tracker:**
  - The state of every issue came from `gh issue list --state all --limit 2000 --json number,state,title,closedAt,stateReason`.
  - Carriers were read with `gh issue view`.
  - Comments came from the 220 issues closed since 2026-11-16.
- **Failure ledger join:** `bkit ledgers query --ledger=failures --json`, paged to `nextCursor: null`. `coverage.status` was clean; 371 winners, 105 open. No `audit-deferrals-*` key exists.
- **Writes:** this report, the template's `Project Instructions`, and one `docs/failures.jsonl` row for a guard false positive found during the run (`guardrails-jq-key-filter-held-as-private-key-read`, per rules § Discovered bugs).

### Not Checked

- **507 of the 525 open LOW rows were not verified against source.** They got only the mechanical locator pass. This includes 66 LOW carry-overs from the previous report, the two `1120-*` rows and `885-oos-trial-reviewer-synthesis-writers-reuse`.
- **11 of the 16 open `needs-decision` rows** were not checked against `docs/decisions.jsonl`.
- **Step 7 `.bkit/friction.jsonl` join:** not run. The related-row column covers `docs/failures.jsonl` only. 23 surviving rows name no repo path, so their churn is not measured.
- **Step 8(a) staleness:** not checked. "`Low` across 3 or more `bkit-audit-issues` passes" was not read from the `bkit-audit-issues` reports.
- **Step 8(c):** 28 of the 44 keyword hits with no keyed row were not read. The keyword scan can miss a deferral worded differently.
- **Step 11(a):** `@bkit-ship-deferred-sweep` and the design, plan and build deferral writers were not diffed against `2e4c12ff7`. Only `.bkit/core/.bkit/jsonl.md` was diffed.
- **Language server:** Serena MCP did not connect (`CONNECT_TIMEOUT`), and no `tsserver` session is available. Every symbol check used `git grep` text search. No close here depends on a full caller set.
- **GitHub MCP:** down before the run (HTTP 401 `AUTH_HEADER_REJECTED`). Tracker reads used `gh` instead.
- **ITIL source:** the ITIL known-error review practice was not read from an ITIL source. ITIL 4 practice guides are not public. The Wikipedia "Known error" page has no sentence on scheduled review.
- **Changed by another writer, audited at `HEAD` only** (`git status --short` before Gate 3):
  - `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md` (modified).
  - `docs/audits/202612/failures.md` (new; the parallel #345 failures audit).
  - `docs/failures.jsonl` may also receive rows from that audit.
  - `docs/templates/bkit-audit-failures.md` (modified by that audit's `Project Instructions` step).

### Standards Coverage

<!-- prettier-ignore -->
| Practice / value | Version read | Status | Where |
| --- | --- | --- | --- |
| Principal and interest (Fowler) | "TechnicalDebtQuadrant", martinfowler.com, published "14 October 2009", read 2026-12-21 (WebFetch) | checked | Step 7 measures interest as 90-day churn and related failures |
| Technical Debt Quadrant (Fowler) | same page; the text names "prudent-inadvertent debt", and the quadrant labels are only in the image | checked | Step 9: reckless and inadvertent rows stay out of scope; no row was found that belongs to another audit |
| Hotspots, churn against code health (CodeScene) | codescene.io/docs/guides/technical/hotspots.html, "CodeScene 1 Documentation", no version date shown; quote: "A Hotspot analysis helps you identify those modules where you spend most of your development time." Read 2026-12-21 | checked; adopt proposed | Step 7 has churn only, with no code-health score. Adopt: weight the churn column by the `bkit-audit-slop` / `architecture` findings on the same file (`Process Improvements`) |
| Review of deferred records on a schedule and on release (ITIL known errors) | Wikipedia "Known error", last edited 5 December 2026: "A known error is a software bug that has not been fixed, but has a known root cause." No review sentence on the page | finding | The scheduled review is this audit itself. Release-time review is `@bkit-ship-deferred-sweep`, not diffed this run (`Not Checked`) |
| `.bkit/jsonl.md` § Deferral Reason | bkit 6.3.0; last changed in 97a7f295b (2026-12-20) | checked | Changed since the previous report: `out-of-goal` was added as a challenge-only value, exempt from the four tests (`git diff 2e4c12ff7 HEAD -- .bkit/core/.bkit/jsonl.md`), and `@bkit-design-update` became a deferral writer |
| `scope-declared` | 6.3.0 | checked | Step 6 on the verified rows; deferrals-37 is a deferral with no row |
| `hard-blocked` | 6.3.0 | checked | 3 KEEP rows; blockers #690 and #1282 are still OPEN |
| `needs-decision` | 6.3.0 | checked (5 of 16) | `Decisions` |
| `own-cycle` | 6.3.0 | checked | `shell-native-…` SUPERSEDED; `uniform-pr-…` KEEP |
| `low-severity` | 6.3.0 | checked (mechanical) | 0 rows on a non-LOW severity |
| `out-of-goal` | 6.3.0 | checked | 13 open rows; all come from `build-challenge` |
| `unjustified` | 6.3.0 | checked | 0 rows. No verified `scope-declared` row met all four tests: each one cites a plan or design § Out of Scope that declared it first (test 4 fails) |

### Beyond the Steps

**(a) Changes since `2e4c12ff7` that touch deferrals:**

- `.bkit/core/.bkit/jsonl.md` gained `out-of-goal`, exempt from the four tests. The verdict: sound. The 13 open `out-of-goal` rows are all MEDIUM challenge findings, and all 13 got a verdict this run.
- 97a7f295b, d32046c35, 1c93c9723, 9c295b75e, 963ad9417, 995822521, 9a459e06a, 2c02fe0a5, 620a97b7f, b49b9400d, b182d581d and 236b4b60b also edited `jsonl.md` (`git log 2e4c12ff7..HEAD -- .bkit/core/.bkit/jsonl.md`). Only the § Deferral Reason and writer-table edits were read.
- #1157 gave LOW challenge deferral keys a title hash suffix (for example `-dd221170`). The verdict: sound. It ends the location-only key collisions that the previous report counted as 13 duplicates.
- #1039 and #1020: `--status=OPEN` now finds rows with no status, and an append defaults `status` to `OPEN`. The verdict: sound. 57 older rows still carry no status.
- The ledger is now compacted to one line per key (853 / 853). The verdict: sound for reads. History moved to git (see the `Trend` limits).
- b20ca3269 (the updater pass) skipped issue matching because the GitHub MCP server refused its token. The verdict: a gap. The utility has no `gh` fallback, although the engine's tracker client reads GitHub through `gh` (`tracker.ts:1-9`).
- dcc1dd47c: the owner closed `58-debug-run-tests-parentsha-advances-only-transitively` as moot and set `1198-cursor-hooks-sessionstop-event-unknown` to TRIAGED on #1289. The verdict: both hold at `HEAD`.

**(b) What a debt-register owner would flag:**

- **The register is filling faster than it drains.**
  - Inflow was 548 and outflow 166 in 35 days, and the open set went from 235 to 590.
  - `low-severity` challenge rows (311) and `scope-declared` mirrors (211) are 89% of it.
  - Verification fell from 53.6% to 14.1% of open rows. At this inflow, a full-pass audit cannot keep up, so most LOW rows go unread.
- **Deferrals outlive their issues:** 475 open rows are keyed to a CLOSED originating issue. Nothing re-homes a row when its issue closes.
- **A carrier closed with no reason dropped five MEDIUM rows:** #810 was closed NOT_PLANNED with no comment and no decision row, so the five live-verification deferrals lost their only carrier without a trace.
- **Updater depends on one tracker path:** the utility pass silently narrowed scope when MCP failed, and the next run cannot tell which rows it skipped.

### Suggested Issues

<!-- prettier-ignore -->
| # | Title | Findings | Severity | Next Step | Reason |
| --- | --- | --- | --- | --- | --- |
| 1 | Append the close, pointer, locator and correction rows this audit lists | deferrals-1, deferrals-3, deferrals-4, deferrals-5, deferrals-7, deferrals-8, deferrals-9, deferrals-13, deferrals-16, deferrals-17, deferrals-19, deferrals-21, deferrals-22, deferrals-25, deferrals-28, deferrals-29, deferrals-31, deferrals-32, deferrals-35, deferrals-37 | HIGH | /bkit-build | Every row is written out in `Expected`; `@bkit-utility-update-deferrals` can append them |
| 2 | Decide the five live-verification deferrals left without a carrier when #810 closed | deferrals-6 | MEDIUM | /bkit-design | The approach is an open owner choice (A/B in `Decisions`) |
| 3 | Find how `firstTs: 0` reached the deferrals ledger and refuse it (existing #809, no new issue) | deferrals-2 | MEDIUM | /bkit-debug | The cause of the zero is unknown |
| 4 | Reword the "publish dev" advice in the ship refusals | deferrals-10 | MEDIUM | /bkit-build | The three call sites and the wording to drop are named |
| 5 | Decide how to repair consumer comments already carrying the generated marker | deferrals-11 | MEDIUM | /bkit-design | The approach is an open owner choice (A/B/C) |
| 6 | Align the plan and audit template fill-in wording with § Doc Templates | deferrals-12 | MEDIUM | /bkit-plan | The scope is settled but not broken into tasks |
| 7 | Measure shell edits since the advisory and decide on a check | deferrals-14 | MEDIUM | /bkit-design | Whether to gate is an open choice that needs data |
| 8 | Decide whether takeover rows record their return group | deferrals-15 | MEDIUM | /bkit-design | The approach is an open owner choice |
| 9 | Give issue comments their author in agent input, and settle the security non-goal rule | deferrals-18 | MEDIUM | /bkit-design | The 1178 A/B choice is open |
| 10 | Count a plan-only fix that cuts failures as progress, and contain plan paths | deferrals-20, deferrals-36 | MEDIUM | /bkit-build | Both rows state their `Done when` |
| 11 | Add shape guards to the stats time-split readers | deferrals-23 | MEDIUM | /bkit-build | The functions and missing guards are named |
| 12 | Extend #793's criteria to fold related deferrals by key | deferrals-24 | MEDIUM | manual | The change is a tracker edit to an existing issue |
| 13 | Protect the GitHub token in the Antigravity setup advice | deferrals-26 | MEDIUM | /bkit-build | One bounded edit to the advisory text |
| 14 | Decide whether a disabled bkit plugin counts as drift | deferrals-27 | MEDIUM | /bkit-design | The approach is an open owner choice |
| 15 | Resolve a `cp` / `mv` folder destination to the file it writes | deferrals-33 | LOW | /bkit-build | The remaining `Done when` items are named |
| 16 | Close the accepted #836 and #442 rows once the owner confirms | deferrals-30, deferrals-34 | LOW | manual | The owner's sign-off comes first |

### Process Improvements

**Universal** (proposed template step changes; the template is untouched):

- **Step 8(b):** read every carrier closed NOT_PLANNED or closed with no comment, and list the rows that lose their carrier. Ask the owner for the reason when no decision row records one. This run found #810 only by joining keys.
- **Step 5 rotation:** when open rows exceed what one pass can verify, verify every MEDIUM+ row plus a LOW slice by key prefix, and record the slice in `Trend` so the next run continues from it. This run verified 14.1%.
- **Step 3 limits:** add "the ledger is compacted to one line per key, so per-line history needs `git log -p`" to the limits list.
- **Step 7:** weight churn by the code-health findings of other audits on the same file (CodeScene hotspot practice). Raw churn rates every row on a hot workflow file alike.
- **Step 11(a):** check that the ledger updater it names has a non-MCP tracker path. b20ca3269 skipped issue matching when MCP was down.

**Project** (edits applied below `<!-- bkit:end -->` in `docs/templates/bkit-audit-deferrals.md`):

- `Pre-Flight Tracker`: added the bulk issue-state map and the closed-since comments fetch with `gh`, plus the MCP-down fallback.
- `Step 3` / `Step 7`: added `bkit ledgers query --json` paging for the failure join, and `jq -f` filter files.
- `Permissions`: confirmed that `gh issue list|view` and `bkit ledgers query` ran without a prompt.

### 🔒 Gate 3: Report Check

- [x] **No placeholders:** no `PENDING` is left.
- [x] **Summary:** `Summary` gives the count per severity.
- [x] **Verdict counts:** `Summary` gives the count per verdict.
- [x] **Coverage:** `Summary` gives rows verified / rows open.
- [x] **Series:** the report shows `Trend` open count, inflow, and outflow beside the previous report's numbers, or marks the run as baseline.
- [x] **Writes:** this run changed this report, the template's `Project Instructions`, and one `docs/failures.jsonl` row for a bug found during the run (rules § Discovered bugs; see `Checked`).
- [x] **Throwaways removed:** none was created.
- [x] **Process Improvements:** `Universal` and `Project` are both filled.
- [x] **Suggested Issues:** every `MEDIUM`+ finding ID is in exactly one `Suggested Issues` row.
- [x] **Next Step:** every `Suggested Issues` row has a `Next Step`.
- [x] **Gate 3 — Verified:** every item above holds.

<!-- bkit:end -->
