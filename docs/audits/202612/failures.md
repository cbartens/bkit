<!-- bkit:anchor
baseSha: dcc1dd47cf6ae698c7a3c526f539be8720cf377d
baseRef: dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->
<!-- bkit:start -->

<!-- bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh -->

<!-- Note: @bkit-audit-generate filled this report at `docs/audits/202612/failures.md`. The report is stamped with a `bkit:anchor` block that records the audited commit (`baseSha`) and branch (`baseRef`). NEVER write or edit that block by hand. -->

# Failures Triage

> [!CAUTION]
> **Purpose:** A verdict on every open failure: reachable, already fixed, mis-framed, unconfirmed, or a repeat of a known defect.
>
> **Rules:**
>
> - NEVER append or edit a ledger line.
> - Write close, correction, regression, triage and knowledge rows in `Expected` only.
> - Never write `ts` in this report, because it is minted at append (`.bkit/jsonl.md` § Write Idiom).
> - Give a security row (`category: "security"`, or an auth, secrets or data-exposure hole) its key, verdict and severity only.
> - Keep a security row's `file:line` in the ledger row.
> - **If** the repo is public → report a security row through a draft repository security advisory, not this report.

## Universal Instructions

### Context

`docs/failures.jsonl` logs discovered bugs (`.bkit/jsonl.md` § Ledgers & Writers). Rows are appended at discovery and never re-validated. They drift in four ways:

- Silently fixed: the bug is fixed, and the row is not `CLOSED`.
- Mis-framed: the bug is not reachable, or its path moved.
- Understated: the row is one instance of a systemic defect.
- Untracked: the bug is reachable, and no issue carries it.

Row text that says the bug was found by reading and must be confirmed later is a hypothesis, not an established bug, and nothing forces the confirmation. The failure this audit targets is an open row for a bug the code has already fixed, or a live bug the row understates or never confirmed.

**Applies when:** `docs/failures.jsonl` exists, **or** agents append `kind: "failure"`. **If** neither holds → write one `N/A` row with its evidence, and never report the surface as "clean".

**Cadence:** Run once per ship cycle, and at least once a month when no cycle ships. Run an extra pass when a new `CRITICAL` row lands (its age target is 7 days), or after an incident on production or preview.

**Anchor Standards:**

- Problem management and the known-error database (e.g., ITIL 4; record the edition). The deferred and known-error review it describes (e.g., ITIL-aligned known-error monitoring).
- Postmortem action items (e.g., Google SRE Workbook, Postmortem Culture).
- Bug triage and resolution states, including an incomplete state for an unanswered reproduction request (e.g., Mozilla defect severity guide, Bugzilla triage).
- Age targets, set by this procedure: 7 days for `CRITICAL`, 30 days for `HIGH`, from the winning row's `firstTs` (`ts` when absent). No published standard.

### Scope

- Fold `docs/failures.jsonl` last-row-wins. A row is open when its winning row has `status != "CLOSED"`.
- Measure each row's age against its target.
- Check whether a CI gate on open `CRITICAL` failures is installed, and whether it reads this ledger.
- Verify every open row against source, including hypotheses, mis-framing and understatement.
- Check incident follow-ups, and whether each incident has a postmortem with a preventing action.
- Find recurrences and regressions.
- Check that each known error has a workaround on record.
- Count root-cause classes, and name the top class as a gate candidate.
- Route security rows without exploit detail.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why | Where it belongs |
| --- | --- | --- |
| Deliberate deferred work | It is in the deferral register | `bkit-audit-deferrals` |
| Exploit reproduction; auth and exposure as an attack sweep | The security sweep reads the ledger row | `bkit-audit-security` |
| Flake diagnosis in depth | The flake sweep covers it | `bkit-audit-flakes` |
| Log volume, alert rules, drain coverage | The log sweep covers it | `bkit-audit-logs` |
| Closing rows the code already finished; locator fixes; `TRIAGED` when an issue already exists | These are ledger writes. For `category: "testing"`, the utility closes a row only on a landed deterministic fix, never on a recent green run | `@bkit-utility-update-failures` |
| Opening issues; writing the failing test or the postmortem | The audit only reports | A plan made from this report |

### Verdicts

Give each verified row one verdict.

- **CONFIRMED:** the bug is real and reachable. It was reproduced, or its path was read end to end with a cited `file:line`. **If** the row is a security row → keep the citation out of the report. Record the reach: the flow, the roles that hit it, and live event counts when an error tracker is available. **If** no issue carries it → `Expected` names the issue to open. A bug that cannot be reproduced is not fixed on the row's word alone. The failing test is the next step, named in `Expected`, not written here.
- **FIXED:** the bug is already resolved. `Expected` = the `CLOSED` row with the same `key`, with the `references` that closed it, and the test that would fail if the bug returned. A fix with no such test is not FIXED: `Expected` = a `TRIAGED` row whose follow-up is the missing test.
- **MIS-FRAMED:** the row is wrong. The bug is not reachable, its component or path moved, or it is one instance of a systemic defect. `Expected` = the corrected row, or the `CLOSED` row with the close reason.
- **TRACKED:** the bug is real, and an open issue covers it. `Expected` = the issue to point the row at.
- **UNCONFIRMED:** the row is a hypothesis, not yet reproduced or read end to end. `Expected` = the probe or failing test that settles it. **If** it is still unsettled on its third run → `CLOSED` as not reproducible, and say so.
- **DUPLICATE:** the row is the same defect as another row under a different `key`. `Expected` = the canonical key, and the `CLOSED` row for this one.
- **OTHER:** it fits no other verdict. Say what it is, why, and where it goes. **If** the same `OTHER` shows up on 2 runs → propose a new verdict in `Process Improvements`.

**Close evidence:** FIXED and MIS-FRAMED are the verdicts most likely to hide a live bug, and language-server under-reporting biases the run toward them. Either verdict needs a positive reason: a fix commit, a deleted file or a changed guard. **If** the error tracker shows events on the matching issue after the fix commit → the bug is not fixed.

Row text awaiting confirmation is UNCONFIRMED until the bug is reproduced or read end to end.

### Pre-Flight / Dependencies

#### Core

- [x] **Permissions:** every blocked call is recorded. Probes: `gh run list --limit 1` (ok), `gh issue view 345` (ok), `WebFetch` on the SRE Workbook (ok), `bkit ledgers query --ledger=failures` (ok). The bkit guardrails hook held two `jq` reads once (text in `Not Checked`); neither was retried, and the engine query `bkit ledgers query` replaced them.
- [x] **Ledger:** `docs/failures.jsonl` at `HEAD` (working copy equal to `HEAD`, `git diff --quiet HEAD -- docs/failures.jsonl`), folded by `bkit ledgers query --ledger=failures --limit=2000 --json` (bkit 6.3.0): 371 lines, 371 keys, coverage `clean`, snapshot `009c86dbd8dc9a79`. `.bkit/jsonl.md` § Who Wrote It read at `HEAD`.
- [x] **Git History:** git 2.56.0, `git rev-parse --is-shallow-repository` = `false`. 589 commits since the previous report's `baseSha` `2e4c12ff7`.
- [x] **Web:** `WebFetch`. SRE Workbook and PeopleCert ITIL pages read 2026-12-21. The Mozilla BMO page returned an Anubis bot block, so its version is unread (`Not Checked`).

#### Conditional

- [x] **Language Server:** Serena did not connect (connect timeout). Fallback: text search (`git grep ... HEAD --`, `git show HEAD:{path} | sed -n`). Reach claims that need a caller chain stay hypotheses (`Not Checked`).
- [x] **Error Tracker:** Not applicable. bkit ships a CLI with no production or preview event stream; `.agents/context.md` below `bkit:end` holds only `github` and `tavily` blocks (template `Project Instructions`).
- [x] **Tracker:** The GitHub MCP server rejected its token (HTTP 401). Fallback: `gh` 2.102.0 (`gh issue view {N} --json state,title,url`) for every issue read.
- [x] **CI Config:** `.github/workflows/bkit-ci.yml` can fail the build. No step reads `docs/failures.jsonl` (Step 3).

### 🔒 Gate 1: Prerequisites Check

- [x] **Gaps named:** every missing item names its fallback and its `Not Checked` entry.
- [x] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

### Probe Steps

- [x] **Step 1 — Previous Run:** **Done when:** `Previous Run` holds the closure rate, or the run is marked baseline.
- [x] **Step 2 — Closures:** Re-verify at `HEAD` every FIXED and MIS-FRAMED row from the previous report. Each one that no longer holds is a finding, with what changed. **Done when:** `Closures` holds every row, each failure and the failure rate, or the run is marked baseline.
- [x] **Step 3 — Fold:** Fold the ledger last-row-wins per `key`, not per line. The ledger is append-only (`.gitattributes` `merge=union`), so editing a line leaves the stale copy beside its replacement. The highest numeric `ts` wins (`.bkit/jsonl.md` § Updating a Row).
  - **If** a `key`'s `ts` is not a number → the last line in the file is the latest.
  - Open means every winning row with `status != "CLOSED"`, including `TRIAGED` (diagnosed is not fixed), `RESOLVED`, `FIXED`, `SUPERSEDED`, and rows with no `status`. A word that looks finished does not make a row done.
  - **If** a `RESOLVED` or `FIXED` row is really done → put a `CLOSED` row in `Expected`, with the `references` that closed it.
  - Do not skip a row because its word looks finished.
  - Order the rows `CRITICAL`, then `HIGH`, then oldest `ts`.
  - Compare `severity` case-insensitively.
  - **If** a row has no `severity` → assign one with its verdict.
  - Measure age from the row's first `ts`, and list every `CRITICAL` older than 7 days and every `HIGH` older than 30 days.
  - Report whether a CI check is installed that goes red while any `CRITICAL` row has `status != "CLOSED"`. A green check beside such a row is a finding, because the gate is not reading the ledger.
  - **If** the check is absent → record that in `Checked`.
  - A large open set may get a partial pass, so record rows verified / rows open.
  - **If** a winning row has a future `ts` that would outrank a close → name its `key`.
  - Do not invent a later `ts`.

  **Done when:** `Trend` holds the open counts, the age-target breaches, the gate result, and verified / open, or holds `N/A`, then **STOP**.

- [x] **Step 4 — Source:** Give no verdict before this step. Under-reporting biases the run toward closing a live bug.

<!-- prettier-ignore -->
| Row claims | Check with |
| --- | --- |
| "`X` in `path` is broken" and the path looks stale | Language server, symbol lookup, at its current path. Settles MIS-FRAMED without a manual hunt |
| "Reachable from the API" or from a caller | Language server, references. A caller chain, not an assumption. No callers is a hint, not proof |
| "One instance of a systemic defect" | Text search for the literal signature, repo-wide. An understated row is a pattern question |
| A type or interop failure in one file | Language-server diagnostics for that file, not a full typecheck |
| A ledger, migration, workflow, SQL, config, or string literal | Text search. A language server reads one language |
| FIXED, or the reach of CONFIRMED | Error tracker and platform logs. Events after the fix commit mean not fixed. Counts and flows are the reach |

Pace the reference queries. Re-run an empty or surprisingly low result before giving a close verdict, because a partial answer looks the same as a real one. Packages and files outside the project graph, and mock-factory keys, are invisible to the language server, so use text search for them.

Incident rows (seen on production or preview, not in review) need their follow-ups checked. The remediation usually names more than the code fix: a regression test, a monitor, an alert or a doc change. Check that each one landed. **If** the fix landed **and** the test or monitor did not → the row is not FIXED. `Expected` names each missing follow-up and the issue to open.

Each incident needs a written postmortem, with at least one action that prevents or detects a repeat, an owner, and a tracking issue at top priority. A user-affecting outage needs at least one top-priority bug. A missing postmortem, or a postmortem with only mitigation items, is a finding, and `Expected` = the issue to open. **Done when:** every row verified this pass has its evidence and the tool on its finding. `Incidents` lists the follow-ups and postmortem gaps, or says `none`. Unverified rows stay counted in `Trend`, and are not passed.

- [x] **Step 5 — Recurrences:** A same-`key` append that records the defect being seen again is a recurrence (`.bkit/jsonl.md` § Updating a Row). Leave out appends that only change `status`. For `category: "testing"`, the flake count is the winning row's `updates`, status-only appends included. Rank the open rows by count. Then find regressions. For each row `CLOSED` since the previous report, look for a later row with the same `key`, a new row for the same defect under another `key`, or error-tracker events on the matching issue after the close. Each one gets `Expected` = the `OPEN` row to append. **Done when:** `Recurrences` ranks the open rows and lists the regressions, or says `none`.
- [x] **Step 6 — Classes:** (a) Known errors carry a workaround. For every `TRIAGED` or CONFIRMED row that agents keep hitting (2 or more recurrences in Step 5, or a parked row whose blocker is not in the winning row), check that `docs/knowledge.jsonl` has an `ACTIVE` row with the workaround. A missing one is a finding, and `Expected` = the knowledge row to append. (b) Count the open and recently closed rows by `category`, package and root-cause class. The top recurring class this run is a gate candidate; name it for `bkit-audit-gates`. **Done when:** `Classes` holds the workaround gaps, the counts and the gate candidate, or says `none`.
- [x] **Step 7 — Classify:** Give every row, as Step 4 left it, one verdict. This run does not append rows or open issues. A security row goes to `bkit-audit-security`, with only its key, verdict and severity in this report. A flaky test's diagnosis goes to `bkit-audit-flakes`. Older flake diagnoses may sit on tracker issues that predate that audit, so search those too.

<!-- prettier-ignore -->
| Finding | Expected |
| --- | --- |
| CONFIRMED | The issue to open if none carries it. The failing test is the next step |
| FIXED | The `CLOSED` row, with the `references` that closed it, and the regression test |
| Fix with no regression test, or an incident follow-up that did not land | The `TRIAGED` row, and the issue to open for each missing follow-up |
| Missing postmortem, or one with only mitigation items | The issue to open |
| MIS-FRAMED | The corrected row, or the `CLOSED` row with the close reason |
| TRACKED | The issue to point the row at |
| UNCONFIRMED | The probe or failing test. On its third run, the `CLOSED` row as not reproducible |
| DUPLICATE | The canonical key, and the `CLOSED` row for this one |
| Regression | The `OPEN` row to append |
| Known error with no workaround on record | The `docs/knowledge.jsonl` row to append |
| Top recurring root-cause class | Named for `bkit-audit-gates`, as a gate candidate |
| Security row | `bkit-audit-security`. Key, verdict, and severity only |
| Flaky test's diagnosis | `bkit-audit-flakes` |
| OTHER | Where it goes |

**Done when:** every verified row has one verdict, and the security rows in Findings carry no `file:line` and no exploit detail.

- [x] **Step 8 — Standards:** Confirm the current version of each anchor standard, and read what changed since the previous report's version. In `Standards Coverage`, give one row per practice (known-error records, proactive problem review, postmortem action items, triage resolution states, age targets), marked checked (with the step), not applicable (saying why) or finding. Mark each recommended practice the project does not apply as adopt (with a proposed step), reject (saying why) or not applicable. **Done when:** no row is empty.
- [x] **Step 9 — Anything Else:** (a) List everything changed since the previous report's commit that touches failures (the schema and writers in `.bkit/jsonl.md`, the steps and agents that append rows, the CI gate on open `CRITICAL` failures, the flake register `bkit-audit-flakes`, and error-tracker projects and alert rules), with a one-line verdict each. (b) In a bounded pass of about 30 minutes, note what a senior problem manager would flag that no step asks about. Read what happened since the previous run (incidents, `bkit-audit-logs` sweeps, vendor status incidents), and note what no step would catch. **Done when:** `Beyond the Steps` holds both passes, or says `none`. **If** one class of issue is seen on 2 runs → propose a step for it in `Process Improvements`.

### 🔒 Gate 2: Probes Check

- [x] **Steps complete:** every step is `[x]`, or skipped with evidence that its surface is absent.
- [x] **Evidence:** every finding cites evidence someone can check again, and the tool that produced it.
- [x] **Read-only:** no ledger line, code or config changed.
- [x] **Rows proposed only:** every close, correction, regression, triage and knowledge row is in `Expected` only.
- [x] **Security:** security rows carry key, verdict and severity only.
- [x] **No exploit detail:** no security row carries exploit detail.
- [x] **No location:** no security row carries a `file:line`.
- [x] **Gate 2 — Verified:** every item above holds.

## Findings

<!-- prettier-ignore -->
| Severity | Use |
| --- | --- |
| `CRITICAL` | A row records data loss, a security hole, or a broken workflow with no workaround, and is still open. That includes a row whose word looks finished. |
| `HIGH` | A row records real damage or a blocked path, with a workaround. A fix landed with no regression test. An incident's test or monitor did not land. A user-affecting outage has no preventing action. |
| `MEDIUM` | A row is mis-framed or understated. A defect recurred or regressed. A known error has no workaround on record. An age target is breached. A hypothesis is still open. |
| `LOW` | A key is duplicated. A path drifted without changing the reach. A row is missing `severity`. |

Within a severity, list the oldest `firstTs` first, using `ts` where `firstTs` is absent. A finding keeps its severity when it becomes a ledger row or an issue. A row's severity is its ledger `severity`, or the one its verdict assigned.

Shared cells, so each row stays short:

- **E-814:** The row's observations all predate commit `36ae66b6c` (2026-11-15, [#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814), closed). That commit replaced the load-scaled budget the test timed out under with fixed local limits: `vitest.timeout-budget.ts:13-16` sets 5 s unit / 30 s integration bases times `LOCAL_HANG_FACTOR` 6, and the file reads no machine load. The cited test still exists (`git grep -c -F "{title}" HEAD -- {file}` >= 1). The row's text records no observation after 2026-11-15. Not re-run (heavy machine load, by instruction).
- **X-814:** `CLOSED` row, same `key`. Reason: the load-scaled budget it timed out under was replaced by fixed local limits. `references`: `36ae66b6c`, `vitest.timeout-budget.ts`, `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts` (the test that fails if the budget changes back). A later timeout of the same test is a new row in the machine-load class.
- **E-LOAD:** Recorded after `36ae66b6c`, under a 1-minute load of 10 to 76 on a 10-core machine, and passed alone or on rerun with no code change (row text). The cited test exists at `HEAD` (`git grep -c -F`). Not reproduced (tests not run, by instruction).
- **X-LOAD:** Diagnosis goes to `bkit-audit-flakes` ([#481 — Flake triage](https://github.com/cbartens/bkit/issues/481)). Probe: rerun the named test at a load below 10, then inside a full gate, and keep the failure output. Still unsettled on its third run → `CLOSED` as not reproducible.
- **SEC:** Security row: key, verdict and severity only. Its detail and code location stay in the ledger row. `Location` names that row's line in `docs/failures.jsonl` at `HEAD`, not the code, because the report parser needs one `path:line`. Route: `bkit-audit-security`, through a draft repository security advisory, because the repository is public (`gh repo view --json visibility` = `PUBLIC`).

<!-- prettier-ignore -->
| ID | Severity | Title | Verdict | Location | Evidence | Expected | Key |
| --- | --- | --- | --- | --- | --- | --- | --- |
| failures-1 | HIGH | Secrets sync stores the router's key under a name no workflow reads | TRACKED | `scripts/secrets/bkit-secrets.config.mjs:56` | At `scripts/secrets/bkit-secrets.config.mjs:56`; `.github/workflows/bkit-cloud.yml:145`, `:762`. `git grep -n -w ANTHROPIC_API_KEY HEAD -- .github/workflows/`: every hit reads `secrets.BKIT_ANTHROPIC_API_KEY` (`:145`, `:762`) or is a comment. The config row at `:56` uses the unprefixed name, and its comment at `:55` names `claude.yml`, which no longer exists (`ls .github/workflows`). [#1311 — Secrets sync deletes the BKIT_ANTHROPIC_API_KEY repo secret](https://github.com/cbartens/bkit/issues/1311) is OPEN (`gh issue view`). Age 32 days, past the 30-day `HIGH` target. | Keep `TRIAGED` → [#1311 — Secrets sync deletes the BKIT_ANTHROPIC_API_KEY repo secret](https://github.com/cbartens/bkit/issues/1311). Fix per the row's remediation, with a test that fails when a config row names a secret that no workflow reads. | `cloud-router-prefixed-secrets-sync-mismatch` |
| failures-2 | MEDIUM | Journal still files no-FID calls under a stale local IN_PROGRESS run | MIS-FRAMED | `.bkit/core/engine/commands/lib.ts:577` | The `--fid` half is fixed: with `--fid` set, the scan skips other features' runs (`if (opts.fid !== undefined && fid !== opts.fid) continue`). A call without `--fid` still takes the single IN_PROGRESS `status.jsonl` in the local tree, so a local copy that is behind `origin/dev` still collects unrelated calls (`git show HEAD:.bkit/core/engine/commands/lib.ts`, lines 560-640). | Corrected `TRIAGED` row: drop the `--fid` fall-through cause and keep the stale-local-copy cause for calls without `--fid`. | `engine-journal-misattributes-calls-to-stale-run` |
| failures-3 | MEDIUM | steps.test.ts exit-8 case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/steps.test.ts:1177` | At `.bkit/core/engine/commands/workflow/steps.test.ts` "reports a failed commit with exit 8 without writing the row". E-814 | X-814 | `test-timeout-f400be5ac8da37ee` |
| failures-4 | MEDIUM | bkit-latest.test.ts null case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/shared/bkit-latest.test.ts:160` | At `.bkit/core/engine/shared/bkit-latest.test.ts` "is null when pnpm fails or prints something that is not a version". E-814 | X-814 | `test-timeout-a9b674d15883354c` |
| failures-5 | MEDIUM | Fence `bash -n` audit timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts:111` | At `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts` "every fence parses under bash -n". E-814 | X-814 | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts workflow shell fences > every fence parses under bash -n` |
| failures-6 | MEDIUM | ci slop SIGTERM cleanup case failed once with its output lost | UNCONFIRMED | `.bkit/core/engine/commands/ci/ci.test.ts:801` | At `.bkit/core/engine/commands/ci/ci.test.ts` "removes the base worktree when SIGTERM arrives mid-scan". The title exists at `HEAD` (`git grep -c -F` = 1). One observation (2026-11-04); the run was stopped before the assertion output printed; no recurrence recorded. Not re-run. | Probe: run the case alone and inside a full unit gate, and keep the assertion output. Still unsettled on its third run → `CLOSED` as not reproducible. | `ci-slop-sigterm-cleanup-failed-during-local-coverage` |
| failures-7 | MEDIUM | push-gate overlap case failed in a broad run with its output lost | UNCONFIRMED | `.bkit/core/engine/commands/ci/push-gate.test.ts:98` | The case is now an `it.each` titled "keeps the later $outcome when two full gates overlap on the same commit" (`:98`). It failed after 8616 ms on 2026-11-04 with no assertion output and passes alone (row). Not re-run. | Probe as failures-6, for this case. | `push-gate-overlap-later-failure-intermittent` |
| failures-8 | MEDIUM | OpenCode patch v2 hook case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts:666` | At `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "checks every Add / Update / Move-to / Delete target". E-814 | X-814 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts gateguard opencode plugin — multi-file patch tool > patch (v2 driver): checks every Add / Update / Move-to / Delete target` |
| failures-9 | MEDIUM | Fence `zsh -n` audit timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts:116` | At `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts` "every fence parses under zsh -n". E-814 | X-814 | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts workflow shell fences > every fence parses under zsh -n` |
| failures-10 | MEDIUM | push-gate older-proof case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/ci/push-gate.test.ts:153` | At `.bkit/core/engine/commands/ci/push-gate.test.ts` "blocks older proof after a later full failure". E-814 | X-814 | `.bkit/core/engine/commands/ci/push-gate.test.ts verified incremental push gates > blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success` |
| failures-11 | MEDIUM | push-gate malformed-receipt case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/ci/push-gate.test.ts:168` | At `.bkit/core/engine/commands/ci/push-gate.test.ts` "does not fall back through a malformed later success receipt". E-814 | X-814 | `.bkit/core/engine/commands/ci/push-gate.test.ts verified incremental push gates > does not fall back through a malformed later success receipt` |
| failures-12 | MEDIUM | fids.test.ts fidNamed case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/fids.test.ts:1047` | At `.bkit/core/engine/commands/workflow/fids.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/fids.test.ts bkit fids parse --prompt-file > fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder` |
| failures-13 | MEDIUM | roadmap.test.ts mirror case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/roadmap.test.ts:774` | At `.bkit/core/engine/commands/workflow/roadmap.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/roadmap.test.ts bkit roadmap mirror > appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows` |
| failures-14 | MEDIUM | steps.test.ts execute-step case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/steps.test.ts:3392` | At `.bkit/core/engine/commands/workflow/steps.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/steps.test.ts bkit steps finish — the tests step touches only tests, the code steps never touch a test > passes the execute step when every planned test file matches the row, and checks nothing without a row` |
| failures-15 | MEDIUM | workflows.test.ts handover fast-forward case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/workflows.test.ts:5269` | At `.bkit/core/engine/commands/workflow/workflows.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/workflows.test.ts bkit workflows handover > --push on dev hands the landed record back, so local dev fast-forwards onto it` |
| failures-16 | MEDIUM | workflows.test.ts handover stats-rows case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/workflows.test.ts:5341` | At `.bkit/core/engine/commands/workflow/workflows.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/workflows.test.ts bkit workflows handover > --push on dev never carries the stats script's chat and run rows, whatever their workflow` |
| failures-17 | MEDIUM | worktrees.test.ts shared-checkout record case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/worktrees.test.ts:518` | At `.bkit/core/engine/commands/workflow/worktrees.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/worktrees.test.ts bkit worktrees setup — debug in place on dev shares the checkout > in-place debug on dev writes the shared-checkout record` |
| failures-18 | MEDIUM | worktrees.test.ts stale-record case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/worktrees.test.ts:856` | At `.bkit/core/engine/commands/workflow/worktrees.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/worktrees.test.ts bkit worktrees setup — debug in place on dev shares the checkout > a stale record without a lock is replaced` |
| failures-19 | MEDIUM | Machine-lock release-history case returned exit 73, cause unknown | UNCONFIRMED | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:520` | At `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`. Re-raised: open since `failures-7` of the 2026-11-16 report, age 47 days. The row's later mechanism (partial FIFO reads) was repaired (row text); the exit-73 event is still unexplained, and no recurrence is recorded. Not re-run. | Second unsettled run. Probe: rerun the release-history case 20 times inside a full integration gate. Still unsettled next run → `CLOSED` as not reproducible. | `machine-lock-history-wait-returned-refusal` |
| failures-20 | MEDIUM | Managed-marker restamp case passed its 50100 ms budget under the old limits | MIS-FRAMED | `.bkit/core/engine/commands/install/upgrade.integration.test.ts:740` | Re-raised: open since `failures-8` of the 2026-11-16 report, age 47 days. E-814; this file's limits now go through `localLimit` (`:28`, `:431`). | X-814 | `upgrade-managed-marker-restamp-timeout-release-gate` |
| failures-21 | MEDIUM | `git hash-object --stdin` stall in a lib.test.ts fixture | UNCONFIRMED | `.bkit/core/engine/commands/lib.test.ts:810` | At `.bkit/core/engine/commands/lib.test.ts` (`repoWithBlob`). Re-raised: open since `failures-16` of the 2026-11-16 report, age 45 days. A five-minute stall, not a budget timeout; a targeted rerun passed (row). Not re-run. | Second unsettled run. Probe: run the output-limit cases inside a full unit gate with a child deadline on `git hash-object`. Still unsettled next run → `CLOSED` as not reproducible. | `lib-output-limit-fixture-git-stdin-stall` |
| failures-22 | MEDIUM | A waiting machine-lock run gave up before the holder finished | UNCONFIRMED | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:727` | At `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "a waiting run starts as soon as the holder finishes". Re-raised: open since `failures-23` of the 2026-11-16 report, age 41 days. The title exists at `HEAD`; one observation at load 16.5; no recurrence recorded. Not re-run. | Second unsettled run; X-LOAD. | `machine-lock-waiting-run-gave-up-before-holder-finished` |
| failures-23 | MEDIUM | Renovate never edits the template twins, so a non-lockfile update fails copy parity | MIS-FRAMED | `.github/renovate.json5:128` | Re-raised: open since `failures-4` of the 2026-11-16 report, age 37 days. `.bkit/templates/**` is still in `ignorePaths` (`:128`). The reach changed: `c177c65f7` (2026-11-30) set `automerge: false` on every group and holds routine PRs for approval, so nothing tries to automerge; no Renovate PR is open (`gh pr list --author app/renovate --state open`). | Corrected row: an approved non-lockfile Renovate PR needs a hand edit of its `.bkit/templates/` twin before copy parity passes. Drop "the automerge group cannot merge". | `audit-dependencies-every-non-lockfile-renovate-pr-fails-copy-parity` |
| failures-24 | MEDIUM | No written versioning policy for breaking changes in a minor release | CONFIRMED | `CHANGELOG.md:1` | At `CHANGELOG.md:1-6`; `.bkit/core/.bkit/install.md`. `git grep -i -E 'semver\|semantic version\|versioning policy\|minor release' HEAD -- .bkit/core/.bkit/install.md CHANGELOG.md` finds no policy, and `docs/decisions.jsonl` has no versioning row. No issue carries it. | Issue to open: owner decision between A (write the policy and point the changelog header at it) and B (a major bump for any BREAKING entry, checked by the pre-release check). | `minor-release-ships-breaking-changes-no-version-policy` |
| failures-25 | MEDIUM | The plan-test-first clause packs ten sentences into one bullet | CONFIRMED | `.bkit/instructions.md:4056` | At `.bkit/instructions.md:4056` (`### plan-test-first`). The clause body is one line of 10 sentences, with the later-task sentence inside it (`git show HEAD:.bkit/instructions.md`, line 4062). No issue carries it. | Issue to open: owner decision on multi-line clauses or un-sharing the sentence. | `plan-test-first-clause-many-instructions-one-bullet` |
| failures-26 | MEDIUM | README artwork labels below the 4.5:1 light-theme contrast target | UNCONFIRMED | `scripts/readme/readme-art.mjs:1` | At `scripts/readme/readme-art.mjs`. Not measured this run; the script changed after the row (`3fbc9f192`, 2026-12-07). | Probe: render the three graphics and measure the three labels against 4.5:1 (`docs/design.md`). | `readme-art-light-label-contrast` |
| failures-27 | MEDIUM | Build installs skills that no code-writing agent opens | TRACKED | `.bkit/core/workflows/bkit-build.md:675` | At `.bkit/core/workflows/bkit-build.md` § Step 6. [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127) is OPEN (`gh issue view`), and the row already references it. | Point the row at [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127) as `TRIAGED`. | `build-installs-skills-that-no-code-writing-agent-is-told-to-open` |
| failures-28 | MEDIUM | Vitest worker SIGSEGV on Node below 24.22.0 has no repo floor | OTHER: workaround applied on one machine, no guard in the repo | `package.json:44` | At `package.json` (`engines.node`); `.nvmrc`. The fix is a Node upgrade. This machine now runs `node --version` = v24.22.0, but `engines.node` is still `>=24` and `.nvmrc` is `24`, so nothing stops a local gate on an affected 24.x. [#1194 — Flaky tests: fix the ones that fail most often](https://github.com/cbartens/bkit/issues/1194) is CLOSED. No crash report could be read (`Not Checked`). | Keep `TRIAGED`. Follow-up: owner decision to raise `engines.node` to `>=24.22.0` (or add a preflight advisory), the guard that fails if the crash returns. | `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun` |
| failures-29 | MEDIUM | The commit-time formatter rewraps a hook source after the mirrors render | CONFIRMED | `.husky/pre-commit:16` | At `.husky/pre-commit:16`; `.prettierignore`. `pre-commit` runs `pnpm bkit:gate:format` (`:16`) and no mirror render or `bkit check`; the rendered mirrors (`.claude/`, `.cursor/`, `.codex/`, `.agents/plugins/bkit/`) are prettier-ignored, so a rewrap lands in the source only. | Issue to open. Failing test: a staged hook source with an over-long line leaves `bkit check` clean after the commit. | `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift` |
| failures-30 | MEDIUM | workflows.test.ts flush case runs out of time on git under load | UNCONFIRMED | `.bkit/core/engine/commands/workflow/workflows.test.ts:4594` | At `.bkit/core/engine/commands/workflow/workflows.test.ts` "--flush refused by dev twice for one FID publishes the second record through a PR". E-LOAD (2026-12-08, 30199 ms, 15-minute load 69). | X-LOAD | `workflows-test-flush-refused-twice-git-timeout-under-load` |
| failures-31 | MEDIUM | An empty label snapshot leaves the old phase and `next:*` labels on | CONFIRMED | `.bkit/core/engine/commands/workflow/issues.ts:236` | `transitionLabels` builds `remove` only from the passed snapshot (`have`, lines 236-262), so an empty snapshot removes nothing. The callers after a failed read were not traced (no language server). | Issue to open. Failing test: a phase start with an empty snapshot on an issue that holds `bkit:plan` and a `next:*` label still removes both (needs a fresh read or an explicit "unknown" snapshot). | `transition-labels-empty-snapshot-keeps-old-phase` |
| failures-32 | MEDIUM | A takeover group the plan adds is never pending | CONFIRMED | `.bkit/core/engine/commands/workflow/open-decision.ts:946` | `pendingTakeoverGroups` counts only tasks a `build-takeover` status row names (`:934`). Among engine sources, only `step-base.ts` writes that step (`git grep -l -F '"build-takeover"'`), and `checks/status-holes.ts:177` maps it to `steps finish` alone; no verb records a plan-added group. | Issue to open. Failing test: a plan-added takeover group with no `build-takeover` row is reported pending. | `build-plan-added-takeover-never-pending` |
| failures-33 | MEDIUM | A tests step never regenerates the capability graph | CONFIRMED | `.bkit/core/engine/commands/workflow/steps.ts:1966` | `bkit:generate` runs only at a code step's finish (`:1966`, messages at `:170`-`:215`). `bkit-build.md` names no graph refresh (`git grep -i -E 'capabilit\|graphify'` empty; the `steps.ts` hit corroborates the search). | Issue to open. Failing test: a tests-step finish that edits a test file leaves `bkit:graph:check` clean. | `build-takeover-tests-leave-capability-graph-stale` |
| failures-34 | MEDIUM | Verify has no route for a planned test whose own locator is wrong | CONFIRMED | `.bkit/core/workflows/bkit-build.md:925` | Step 9 sends work back to the tests step only when `VERIFY_LOOSENED` != `none` (`:918`, `:925`); every other fixable gap goes to the fixer, and `:925` itself states that "no code step may rewrite a planned test". | Issue to open. Failing test: a workflow-contract test that a not-green planned-test gap has a route to the tests step. | `build-verify-no-route-for-wrong-planned-test` |
| failures-35 | MEDIUM | Commits on local dev meet no full lint | CONFIRMED | `.husky/pre-commit:16` | At `.husky/pre-commit:16`, `:23`, `:29`. `pre-commit` runs the format gate (`:16`), a `dist` check for engine sources (`:23`) and a disk prune (`:29`), nothing else. | Issue to open; shares a root with failures-29 (the commit hook checks formatting only). | `local-dev-commits-skip-full-lint` |
| failures-36 | MEDIUM | `bkit upgrade` rewrites links inside committed plan logs | CONFIRMED | `.bkit/core/engine/install/project-docs.ts:731` | At `.bkit/core/engine/install/project-docs.ts:731`, `:1059-1067`. Reproduced in this checkout today: the working-tree diff of `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md` changes 6 lines from `docs/components.md#development-coordination` to `docs/areas.md#development-coordination` (`git diff -U0`). `LINK_SCAN_SKIP_DIRS` (`:731`) skips only `.git`, `node_modules`, `.bkit` and `.worktrees`, and `rewriteMapHref` rewrites a `blob/dev/` link because `dev` is not a pinned ref (`:1059-1065`). No issue carries it. | Issue to open. Failing test: `bkit upgrade` leaves a `docs/plans/**/logs/**` file byte-identical. | `upgrade-rewrites-frozen-plan-log-links` |
| failures-37 | MEDIUM | Security row | TRACKED | `docs/failures.jsonl:362` | SEC | SEC | `guard-decisions-apply-owner-variable-bypass` |
| failures-38 | MEDIUM | Plan convert can drop an owner-accepted condition unnoticed | CONFIRMED | `.bkit/core/engine/commands/workflow/tests.ts:4525` | At `.bkit/core/engine/commands/workflow/tests.ts:4525-4530`. `tests plan-check` takes only `--plan` (`:4525-4530`), so it cannot compare the converted plan with the conditions the owner accepted in the issue plan. The dropped-condition event itself is the row's account; this run did not re-read that plan. | Issue to open. Failing test: a converted plan that loses an accepted condition is refused. | `build-plan-convert-drops-owner-accepted-condition` |
| failures-39 | MEDIUM | plan-check accepts `›` test names that `tests red` never matches | CONFIRMED | `.bkit/core/engine/commands/workflow/tests.ts:1392` | At `.bkit/core/engine/commands/workflow/tests.ts:1392`, `:1546`. `isNamedCase` matches only an equal name or a `" {name}"` suffix (`:1392-1393`); `lastSegment` splits on `" > "` only (`:1546`); no engine file in `commands/workflow/` handles `›` (`git grep -l -F '›'` → one test file). | Issue to open. Failing test: plan-check refuses or normalises a `suite › test` name. Canonical key for failures-80. | `plan-check-accepts-unmatchable-suite-separator` |
| failures-40 | MEDIUM | A planned test under an extra `describe` never matches | CONFIRMED | `.bkit/core/engine/commands/workflow/tests.ts:1553` | At `.bkit/core/engine/commands/workflow/tests.ts:1553-1554`. `sameTestName` needs whole suite paths to match when both hold `" > "`, and `isNamedCase` needs the case to end with `" {planned}"`, which `outer > inner > test` does not for `outer > test`. | Issue to open, in the same change as failures-39. Failing test: `tests red` matches `outer > test` to `outer > inner > test`, or plan-check flags the gap. | `tests-red-nested-describe-never-matches-planned-name` |
| failures-41 | MEDIUM | Recurring known errors have no workaround on record | Known error with no workaround | `docs/knowledge.jsonl:174` | At `docs/knowledge.jsonl`. Errors that recur, or that agents meet in ordinary runs, with no ACTIVE knowledge row: `upgrade-rewrites-frozen-plan-log-links` (its diff sits uncommitted in this checkout today, and this run's caller took it for another agent's edit), `plan-check-accepts-unmatchable-suite-separator` with `tests-red-nested-describe-never-matches-planned-name`, and `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun` (6 appends). `bkit ledgers query --ledger=knowledge --limit=2000 --json` (174 rows, coverage `clean`), then `jq` `select(.status=="ACTIVE") \| select(tostring \| test(...; "i"))`: `components\.md\|areas\.md\|plan log\|frozen` → 3 rows, none about link rewrites (a status-hole detector and two Renovate rows); `›\|chevron\|suite separator\|nested describe` → 0; `SIGSEGV\|24\.22` → 0; the known-hit search `timeout` → 7. | Knowledge rows to append: (1) `bkit upgrade` rewrites `docs/components.md` links in plan logs; leave that diff out of commits. (2) Write TEST FIRST names with `" > "` and the exact `describe` path. (3) Run local gates on Node 24.22.0 or newer. | `new` |
| failures-42 | LOW | The block-locality quote mask ignores `#` comments | CONFIRMED | `.bkit/core/engine/audits/workflows/block-locality-audit.test.ts:181` | At `.bkit/core/engine/audits/workflows/block-locality-audit.test.ts:181-182`. `maskNonExpansions` blanks every `'[^']*'` span with no comment handling (lines 161-184). Open 116 days, 6 appends. | Issue to open. Failing test: a fence with `# don't` before an assignment keeps the assignment. | `block-locality-audit-quote-mask-pairs-comment-apostrophe-across-lines` |
| failures-43 | LOW | OpenCode patch hook cases timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts:666` | At `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` "checks every Add / Update / Move-to / Delete target". E-814 (last observation 2026-11-03; the row references [#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814)). | X-814 | `gateguard-opencode-patch-tests-flaky-under-full-audits-run` |
| failures-44 | LOW | The plan-update stub keeps the prior verdict header | CONFIRMED | `.bkit/core/prompts/bkit-plan-update.md:82` | At `.bkit/core/prompts/bkit-plan-update.md:82`; `.bkit/core/prompts/bkit-design-update.md:60`. Both `steps stub` calls lack `--strip-header`, which `bkit-design-organise.md:51` passes; the flag exists (`steps.ts:2515`, `:3088`). | Issue to open. Failing test: a stub from a headed v2 holds one header. | `plan-update-stub-keeps-prior-verdict-header` |
| failures-45 | LOW | The pnpm pack test hides Corepack's error | UNCONFIRMED | `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts:32` | stderr is still discarded (`stdio: ["ignore", "pipe", "ignore"]`, `:32`), so a failure stays undiagnosed. Seen 2026-10-22 (registry 503). Canonical key for failures-74. | Probe: surface stderr in the failure message, then classify the next failure. | `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts published tarball excludes test sources (pnpm pack)` |
| failures-46 | LOW | Shipped resolve-push-base standalone audit timed out under the old budget | MIS-FRAMED | `scripts/ci/lanes/bkit-resolve-push-base.test.mjs:80` | At `.bkit/core/engine/audits/templates/ci-scripts.test.ts` (shipped file `ci/lanes/bkit-resolve-push-base.test.mjs`). E-814 (8 appends, last 2026-11-03; the row references [#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814)). | X-814 | `ci-scripts-resolve-push-base-standalone-test-timeout-under-full-gate` |
| failures-47 | LOW | instructions.test.ts abort-handover case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/tools/instructions.test.ts:1474` | At `.bkit/core/engine/tools/instructions.test.ts` "stays inline in the abort handover prompt". E-814 (7 appends; the latest dated observation is the 830 build, before 2026-11-15). | X-814 | `instructions-retired-clause-timeout-under-full-gate` |
| failures-48 | LOW | instructions.test.ts corpus case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/tools/instructions.test.ts:379` | At `.bkit/core/engine/tools/instructions.test.ts` "has no findings". E-814 (7 appends, last 2026-11-03). | X-814 | `instructions-corpus-store-timeout-under-full-gate` |
| failures-49 | LOW | json-parse-owner audit timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/audits/repo/json-parse-owner.test.ts:93` | At `.bkit/core/engine/audits/repo/json-parse-owner.test.ts`. E-814 (last 2026-11-02). | X-814 | `json-parse-owner-audit-timeout-under-load` |
| failures-50 | LOW | worktrees.test.ts startSha case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/worktrees.test.ts:565` | At `.bkit/core/engine/commands/workflow/worktrees.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/worktrees.test.ts a new run of the same FID rewrites startSha` |
| failures-51 | LOW | worktrees.test.ts resume case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/worktrees.test.ts:575` | At `.bkit/core/engine/commands/workflow/worktrees.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/worktrees.test.ts a resume of the same FID reuses the record` |
| failures-52 | LOW | instructions.test.ts corpus scan timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/tools/instructions.test.ts:379` | At `.bkit/core/engine/tools/instructions.test.ts` "has no findings". E-814. Same test as failures-48. | X-814 | `.bkit/core/engine/tools/instructions.test.ts has no findings` |
| failures-53 | LOW | bkit-latest.test.ts null case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/shared/bkit-latest.test.ts:160` | At `.bkit/core/engine/shared/bkit-latest.test.ts`. E-814. Same test as failures-4. | X-814 | `bkit-latest-invalid-version-timeout-under-full-gate` |
| failures-54 | LOW | skills prune union case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/skills.test.ts:90` | At `.bkit/core/engine/commands/workflow/skills.test.ts`. E-814 | X-814 | `skills-prune-unlisted-union-timeout-under-full-gate` |
| failures-55 | LOW | skills prune literal-regex case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/skills.test.ts:116` | At `.bkit/core/engine/commands/workflow/skills.test.ts`. E-814 | X-814 | `skills-prune-literal-regex-timeout-under-full-gate` |
| failures-56 | LOW | skills prune unreadable-lock case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/skills.test.ts:131` | At `.bkit/core/engine/commands/workflow/skills.test.ts`. E-814 | X-814 | `skills-prune-unreadable-lock-timeout-under-full-gate` |
| failures-57 | LOW | skills prune failed-uninstall case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/skills.test.ts:139` | At `.bkit/core/engine/commands/workflow/skills.test.ts`. E-814 | X-814 | `skills-prune-failed-uninstall-timeout-under-full-gate` |
| failures-58 | LOW | skills prune missing-CLI case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/skills.test.ts:126` | At `.bkit/core/engine/commands/workflow/skills.test.ts`. E-814 | X-814 | `skills-prune-missing-cli-timeout-under-full-gate` |
| failures-59 | LOW | skills prune keep-bkit case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/skills.test.ts:172` | At `.bkit/core/engine/commands/workflow/skills.test.ts`. E-814 | X-814 | `skills-prune-keep-bkit-timeout-under-full-gate` |
| failures-60 | LOW | steps.test.ts worktree.copy case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/steps.test.ts:2663` | At `.bkit/core/engine/commands/workflow/steps.test.ts` "never stages a copied-in worktree.copy file". E-814 | X-814 | `.bkit/core/engine/commands/workflow/steps.test.ts bkit steps finish > --commit=auto never stages a copied-in worktree.copy file` |
| failures-61 | LOW | worktrees.test.ts debug-adopt case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/worktrees.test.ts:385` | At `.bkit/core/engine/commands/workflow/worktrees.test.ts`. E-814 | X-814 | `.bkit/core/engine/commands/workflow/worktrees.test.ts bkit worktrees setup — debug > adopts a requested debug branch without mutating conflicting worktrees` |
| failures-62 | LOW | instructions.test.ts sync scan timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/tools/instructions.test.ts:394` | At `.bkit/core/engine/tools/instructions.test.ts` "sync has nothing left to rewrite". E-814 | X-814 | `.bkit/core/engine/tools/instructions.test.ts sync has nothing left to rewrite` |
| failures-63 | LOW | OpenCode apply_patch v1 hook case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts:666` | At `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts`. E-814 | X-814 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts apply_patch (v1 driver): checks every Add / Update / Move-to / Delete target` |
| failures-64 | LOW | The orchestrator table's Role column credits orchestrators with their agents' work | CONFIRMED | `.bkit/core/.bkit/prompts.md:266` | At `.bkit/core/.bkit/prompts.md:266-269`. Re-raised: open since `failures-26` of the 2026-11-16 report, age 40 days. The Role text ("Synthesizes conflicting brainstorms" and two more) is still there (`git grep -c` = 3). Its tracking issue [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905) is CLOSED, so no open issue carries it. | Issue to open (LOW batch). | `prompts-orchestrator-table-role-names-agent-work` |
| failures-65 | LOW | The Renovate release-age gate never clears updates with no release date | CONFIRMED | `.github/renovate.json5:85` | Re-raised: open since `failures-35` of the 2026-11-16 report, age 37 days. [#328 — Dependency Dashboard](https://github.com/cbartens/bkit/issues/328) (updated 2026-12-20) lists lock file maintenance [#735 — chore(deps): Lock file maintenance](https://github.com/cbartens/bkit/issues/735) and the ubuntu digest [#898 — chore(deps): Update ubuntu:26.04 Docker digest to 6a06111](https://github.com/cbartens/bkit/issues/898) under pending updates (`gh issue view 328 --json body`). | Issue to open; the config is `bkit-audit-dependencies` territory. | `audit-dependencies-release-age-check-never-clears-for-updates-with-` |
| failures-66 | LOW | A detected Trivy update never reaches a PR | CONFIRMED | `.github/workflows/bkit-trivy.yml:64` | Re-raised: open since `failures-36` of the 2026-11-16 report, age 37 days. [#328 — Dependency Dashboard](https://github.com/cbartens/bkit/issues/328) now detects `trivy 0.75.0` → `0.77.0` and lists no PR or pending entry for it; the key's `0.76.2` is out of date. | Corrected summary (current version) and an issue to open. | `audit-dependencies-trivy-0-76-2-is-detected-on-the-dashboard-but-ne` |
| failures-67 | LOW | tests.test.ts proved-red case: child spawn ran out of time under the old budget | MIS-FRAMED | `.bkit/core/engine/commands/workflow/tests.test.ts:5102` | At `.bkit/core/engine/commands/workflow/tests.test.ts` "a test an earlier row of the group proved red". Re-raised: open since `failures-37` of the 2026-11-16 report, age 36 days. E-814 (2026-11-13; child deadlines derive from the test's budget). | X-814 | `workflow-tests-red-proved-row-spawnsync-etimedout-under-load` |
| failures-68 | LOW | test-file-script no-report case timed out under the old budget | MIS-FRAMED | `.bkit/core/engine/audits/repo/test-file-script.integration.test.ts:94` | At `.bkit/core/engine/audits/repo/test-file-script.integration.test.ts`. E-814 (2026-11-14). | X-814 | `test-file-script-node-no-report-worker-cancel-timeout-under-load` |
| failures-69 | LOW | bkit-test-awake SIGHUP cleanup sub-test flaked | UNCONFIRMED | `scripts/ci/bkit-test-awake.test.mjs:2631` | At `scripts/ci/bkit-test-awake.test.mjs` "direct cancellation waits for SIGHUP cleanup". `node:test` timing inside the script, outside the Vitest budget; one dated observation (2026-11-14, 3571 ms). Not re-run. | X-LOAD | `ci-scripts-awake-sighup-cleanup-subtest-load-flake` |
| failures-70 | LOW | Tracker comment-boundary case timed out at 52 s | FIXED | `.bkit/core/engine/commands/workflow/tracker.integration.test.ts:709` | `50146e288` (2026-11-15, "give each tracker comment-fault point its own test") split the single case into one case per boundary (`it.each` at `:699`); no recurrence is recorded after it. | `CLOSED` row, `references` `50146e288`; the per-boundary cases at `:699` are the regression guard. | `tracker-integration-comment-boundary-fault-timeout-under-load` |
| failures-71 | LOW | A capitalised NEVER on a rule that guards no invariant | MIS-FRAMED | `.bkit/core/prompts/bkit-debug-failure-remediate.md:32` | At `.bkit/instructions.md` § `build-blockers`; `.bkit/core/prompts/bkit-debug-failure-remediate.md:32`. `plan-out-of-scope` no longer carries `ONLY` (clause text at `.bkit/instructions.md:3998`); `build-blockers` still says `NEVER append to docs/deferrals.jsonl`, and the remediate prompt still says `NEVER defer`. | Corrected row naming only the two remaining capitals; the owner decision stays. | `shared-clause-capitals-outside-five-harms` |
| failures-72 | LOW | jsonl.md still tells subagents to set `by.model`, which an invocation append refuses | CONFIRMED | `.bkit/core/.bkit/jsonl.md:177` | At `.bkit/core/.bkit/jsonl.md:177`; `.bkit/core/engine/commands/workflow/ledgers.ts:1693`. The table row (`:171`) and `:183` now say an invocation fills `by.model`, but the bullet at `:177` still says `by.model` = your frontmatter `model:`; `withInvocationBy` still throws `conflict: by.{key}=... disagrees with invocation`. | Doc fix (LOW batch). | `jsonl-doc-subagent-by-model-conflicts-with-invocation` |
| failures-73 | LOW | husky pre-push prune and handover tests: git ETIMEDOUT under load | UNCONFIRMED | `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts:517` | At `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`; `.bkit/core/engine/commands/workflow/workflows.test.ts`. E-LOAD (2026-11-17, load about 15). | X-LOAD | `husky-pre-push.integration.test.ts + workflows.test.ts handover: spawnSync git ETIMEDOUT under load` |
| failures-74 | LOW | The pnpm pack test failed while other builds ran their gates | DUPLICATE | `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts:32` | At `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts`. Same test and the same error, `Command failed: pnpm pack --dry-run --json`, as failures-45. | Canonical key `.bkit/core/engine/audits/repo/release-workflow.integration.test.ts published tarball excludes test sources (pnpm pack)`; `CLOSED` row for this one. | `release-workflow-published-tarball-pnpm-pack-fails-under-parallel-gates` |
| failures-75 | LOW | The machine-lock lock-order refusal passes a 2000 ms wall-clock bound | UNCONFIRMED | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:461` | At `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "taking the tests lock while holding another named lock is refused". E-LOAD (2026-11-18, again 2026-12-01: `expected 2478 to be less than 2000`). | X-LOAD; the row's lasting fix (assert the refusal without a wall-clock bound) is the probe. | `machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load` |
| failures-76 | LOW | The child-deadline past-clock test passes its 8000 ms bound | UNCONFIRMED | `.bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts:134` | At `.bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts`. E-LOAD (2026-11-20, 9043 ms). | X-LOAD | `vitest-child-deadline-past-clock-test-timing-flaky-under-machine-load` |
| failures-77 | LOW | The second refused close test: git ETIMEDOUT under load | UNCONFIRMED | `.bkit/core/engine/commands/workflow/workflows.test.ts:5840` | At `.bkit/core/engine/commands/workflow/workflows.test.ts` "a second refused close for one FID reuses the open ship-close PR". E-LOAD (2026-11-24; again 2026-12-19 at load 32 to 76). | X-LOAD | `workflows-second-refused-close-reuses-pr-timeout` |
| failures-78 | LOW | The machine-lock jumped-run order test fails under load | UNCONFIRMED | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:2024` | At `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`. E-LOAD (2026-12-03). | X-LOAD | `machine-lock-jumped-run-keeps-front-order-flaky-under-machine-load` |
| failures-79 | LOW | In-tree graph check reports drift that a clean checkout does not | UNCONFIRMED | `scripts/graphify/bkit-graphify.sh:106` | At `scripts/graphify/bkit-graphify.sh`. graphify was not run this run; 3 appends. | Probe: `pnpm bkit:graph:check` in the tree against `bash scripts/graphify/bkit-graphify.sh check-at HEAD` on one commit. | `graph-check-in-tree-incremental-cache-drift` |
| failures-80 | LOW | `›` planned names never match nested Vitest names | DUPLICATE | `.bkit/core/engine/commands/workflow/tests.ts:1392` | The same defect as failures-39: `›` is never matched. | Canonical key `plan-check-accepts-unmatchable-suite-separator`; `CLOSED` row for this one. | `planned-test-name-chevron-never-matches-nested-vitest-case` |
| failures-81 | LOW | Gate-attempt commits added JUnit report folders to a plan log | UNCONFIRMED | `.gitignore:129` | At `.gitignore`. `.gitignore` has no `reports` or `junit` entry (`grep -n -E 'reports\|junit'` empty on a readable file), and no `*.reports/` file is tracked (`git ls-files`). The step that stages the folder is not traced. | Probe: find which `steps finish` or gate path stages `{log}.reports/`. | `build-gate-fix-commits-add-junit-report-folders-to-plan-logs` |
| failures-82 | LOW | Security row | CONFIRMED | `docs/failures.jsonl:236` | SEC | SEC | `shell-edit-analysis-limit-skips-later-writes-so-ledger-write-not-denied` |
| failures-83 | LOW | Security row | CONFIRMED | `docs/failures.jsonl:237` | SEC | SEC | `edit-tier-outside-check-before-live-and-ledger-patterns-from-worktree` |
| failures-84 | LOW | Security row | CONFIRMED | `docs/failures.jsonl:239` | SEC | SEC | `nested-repo-shell-write-to-outer-ledger-not-hard-denied` |
| failures-85 | LOW | A takeover cannot rename an earlier planned test | CONFIRMED | `.bkit/core/engine/commands/workflow/steps.ts:2087` | At `.bkit/core/engine/commands/workflow/steps.ts:2087`, `:2190`. Takeover matching uses `sameTestName` (`:2087`, `:2190`), so a renamed test is not a takeover. | LOW batch. | `takeover-cannot-rename-earlier-planned-test` |
| failures-86 | LOW | `instructions:sync` repeats wording in retired blocks | CONFIRMED | `.bkit/core/engine/tools/instructions-sources.ts:306` | `lines.splice(j + 1, 0, old)` runs with no check for a duplicate or for the current text (lines 295-312). | LOW batch; failing test in `instructions-sources.test.ts`. | `instructions-sync-retires-current-wording-and-duplicates` |
| failures-87 | LOW | Security row | CONFIRMED | `docs/failures.jsonl:241` | SEC | SEC | `claude-opencode-deny-misses-force-flag-after-two-short-flags` |
| failures-88 | LOW | The tracker header asserts non-empty LABELS, which blocks the label fallback | CONFIRMED | `.bkit/core/workflows/bkit-build.md:94` | At `.bkit/core/workflows/bkit-build.md:94`, `:101`. The Linear (`:94`) and Jira (`:101`) header lines still say ``Assert `{ISSUE_ID}` / ... / `{LABELS}` non-empty before tool calls``. | LOW batch; shares a root with failures-31 (an empty label snapshot). | `tracker-header-asserts-labels-nonempty-vs-null-fallback` |
| failures-89 | LOW | `bkit:generate` exited 1 at `steps finish` with its output lost | UNCONFIRMED | `.bkit/core/engine/commands/workflow/steps.ts:1966` | One observation (2026-12-09, load 25 to 47); output not captured. Probably the render-snapshot lock wait of failures-91; not proven. | Probe: keep `bkit:generate` stderr in its friction row; if it names the tests lock, mark this a DUPLICATE of failures-91. | `steps-finish-bkit-generate-exit-1-flaky` |
| failures-90 | LOW | guardrails-parity lexer case parsed empty output under load | UNCONFIRMED | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1748` | At `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`. E-LOAD (2026-12-09). | X-LOAD | `guardrails-parity-lexer-hard-deny-flaky-under-load` |
| failures-91 | LOW | `bkit:generate`'s render step gives up on the tests lock after 60 s | CONFIRMED | `package.json:67` | At `package.json` (`bkit:generate`); `.bkit/templates/scripts/ci/bkit-machine-lock.sh:64`, `:574`. `bkit:generate` runs `vitest run .bkit/core/engine/render -u` with no `LOCAL_STACK_LOCK_WAIT_S` (`jq -r '.scripts["bkit:generate"]'`), and the lock script waits 60 s without a TTY unless that variable is set (`:64`, `:574`). | LOW batch: pass a lock wait in `bkit:generate`. | `steps-finish-generate-render-snapshot-lock-wait-60s` |
| failures-92 | LOW | A harvest test-file run ended after 67 of 79 tests | UNCONFIRMED | `scripts/harvest/bkit-harvest.test.mjs:103` | At `scripts/harvest/bkit-harvest.test.mjs`. One observation; four reruns ran all 79 (row). | Probe: run the file under load and compare the reported count with 79. | `harvest-test-file-run-ends-early-after-67-tests` |
| failures-93 | LOW | shared-checkout push test ran out of time before its git call | UNCONFIRMED | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts:174` | At `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts`. E-LOAD (2026-12-13, load about 18). | X-LOAD | `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts the push of a debug run in place on dev sends only the run's commits > push from an ahead local dev lands only the run commits` |
| failures-94 | LOW | The machine-lock test reads the pid file before its bytes land | CONFIRMED | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:626` | At `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:626-628`. The poll waits only for `existsSync(pidFile)` (`:626`); `Number(readFileSync(...).trim())` (`:627`) can read an empty file as 0 and fail `toBeGreaterThan(0)` (`:628`). | LOW batch: poll for a positive pid instead. | `machine-lock-test-pidfile-exists-race` |
| failures-95 | LOW | The resumed-host session row records platform unknown under load | UNCONFIRMED | `.bkit/core/engine/commands/workflow/workflows.test.ts:486` | At `.bkit/core/engine/commands/workflow/workflows.test.ts`. E-LOAD (2026-12-17). | X-LOAD | `.bkit/core/engine/commands/workflow/workflows.test.ts bkit workflows start > start records the chat that runs the workflow > a run resumed in another host gets a second session row naming that host` |
| failures-96 | LOW | The bkit-test-awake queued-cancellation sub-test passes its 2500 ms limit | UNCONFIRMED | `scripts/ci/bkit-test-awake.test.mjs:2541` | At `scripts/ci/bkit-test-awake.test.mjs`. E-LOAD (2026-12-17, 2790 ms). | X-LOAD | `bkit-test-awake-queued-cancellation-2500ms-timeout-under-load` |
| failures-97 | LOW | worktrees integration remote-tip case gets a null worktree under load | UNCONFIRMED | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts:347` | At `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`. E-LOAD (2026-12-19, load about 30). | X-LOAD; the row's probe (put `err` in the expect message) first. | `worktrees-integration-remote-feature-tip-remotedeleted-null-under-load` |
| failures-98 | LOW | scrubSecrets still masks DBUS and SECURITYSESSIONID values | CONFIRMED | `.bkit/core/engine/commands/workflow/scrub-secrets.ts:10` | The session list names `XDG_SESSION_*`, `DESKTOP_SESSION`, `GDMSESSION`, `SESSION_MANAGER`, `TERM_SESSION_ID` and `ITERM_SESSION_ID` only. This over-masks; it leaks nothing. | LOW batch. | `scrub-secrets-session-vars-dbus-securitysessionid-still-masked` |
| failures-99 | LOW | reviewSectionText keeps the old inline-code pattern | CONFIRMED | `.bkit/core/engine/commands/workflow/review-findings.ts:322` | `reviewSectionText` uses `REVIEW_SPAN_OR_COMMENT` (`:339`), not `maskInlineCode` (`:203`). | LOW batch. | `review-section-text-old-inline-code-pattern-backslash` |
| failures-100 | LOW | 115 workflow-command tests: child spawn ETIMEDOUT at load 14 to 27 | UNCONFIRMED | `vitest.child-deadline.ts:30` | At `.bkit/core/engine/commands/workflow/workflows.test.ts` and three more; `vitest.child-deadline.ts`. E-LOAD (2026-12-19). | X-LOAD | `workflow-command-tests-child-spawn-etimedout-under-load` |
| failures-101 | LOW | Status route ignores accepted findings for plan and design reviews | MIS-FRAMED | `.bkit/core/engine/commands/workflow/status.ts:382` | `status route` calls `deriveFindingStatuses` without `acceptedKeys` (`:382-391`), unlike `review.ts:545-555`. The row itself says no plan or design Decision Pause exists, so no run reaches the difference. | `CLOSED` row: not reachable today. The shared accepted-set loader is optional cleanup, not a bug. | `plan-design-review-accepted-sets-ignored-by-status-route-and-summary` |
| failures-102 | LOW | gateguard-parity cold-start 1 s bound fails at load about 10 | UNCONFIRMED | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1376` | At `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`. E-LOAD (2026-12-19). | X-LOAD | `gateguard-parity-cold-start-1s-bound-flakes-under-load` |
| failures-103 | LOW | tests-base case: `git worktree unlock` ETIMEDOUT under load | UNCONFIRMED | `.bkit/core/engine/commands/workflow/tests-base.test.ts:274` | At `.bkit/core/engine/commands/workflow/tests-base.test.ts`. E-LOAD (2026-12-19, load about 19). | X-LOAD | `tests-base-one-proven-observation-spawnsync-git-etimedout-under-load` |
| failures-104 | LOW | A nested gate run exits 5 under load | UNCONFIRMED | `.bkit/core/engine/commands/workflow/tests.test.ts:202` | At `.bkit/core/engine/commands/workflow/tests.test.ts` (`SLOP_BASE_REF` case). E-LOAD (2026-12-19, load 20 to 30). | X-LOAD; first find what exit 5 means for the nested gate run. | `tests-test-slop-base-ref-gate-run-exits-5-under-load` |
| failures-105 | LOW | workflows.test.ts can leave `bkit-outbox/` in the checkout | UNCONFIRMED | `.gitignore:129` | At `.gitignore`. `.gitignore` has no `outbox` entry (`grep -n -i outbox` empty on a readable file); the test that writes the folder is not identified. | Probe: run the file under load and diff `git status`; then ignore the folder or fix its writer. | `workflows-test-leaks-bkit-outbox-into-cwd` |
| failures-106 | LOW | bkit-test-awake hard-timeout escalation left a TERM-ignoring child alive in CI | UNCONFIRMED | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2276` | At `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`. One CI observation (run 50476871148; attempt 2 passed). | X-LOAD (CI runner). | `awake-hard-timeout-escalation-term-ignoring-command-survives-ci` |

**If** the run finds nothing → write one row: `None`.

## Report

### Summary

- **Audited commit:** `dcc1dd47c` on `dev` (the `bkit:anchor` `baseSha`). Line numbers in `Evidence` were read at `HEAD` (`git show HEAD:{path}`).
- **Scope:** every open row, 105 of the 371 folded keys, plus one finding with no ledger row (failures-41).
- **Findings by severity:** CRITICAL 0 · HIGH 1 · MEDIUM 40 · LOW 65. Each finding keeps its ledger row's severity (`comm` of the report's `Key` and `Severity` columns against the fold: no difference).
- **Age-target breaches:** 1. The only open `HIGH` row, `cloud-router-prefixed-secrets-sync-mismatch` (failures-1), is 32 days old, past the 30-day target. It is tracked by [#1311 — Secrets sync deletes the BKIT_ANTHROPIC_API_KEY repo secret](https://github.com/cbartens/bkit/issues/1311), which is OPEN. No `CRITICAL` row is open.
- **Coverage:** 105 / 105 open rows verified, each by reading the code or config at `HEAD`. No test was run (heavy machine load, by instruction); see `Not Checked`.
- **Verdicts:** CONFIRMED 29 · FIXED 1 · MIS-FRAMED 40 · TRACKED 3 · UNCONFIRMED 29 · DUPLICATE 2 · OTHER 1, plus 1 known error with no workaround on record.
- **What matters most:**
  - 36 open rows describe test timeouts recorded before the 2026-11-15 change to fixed local test limits (`36ae66b6c`, [#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814)). They describe a budget that no longer exists, so each gets a `CLOSED` row in `Expected`. With the FIXED, DUPLICATE and unreachable rows, this report proposes 40 closes.
  - 12 confirmed `MEDIUM` bugs carry no issue. The live one: `bkit upgrade` rewrites links inside committed plan logs, and the uncommitted change in this checkout is that bug happening (failures-36).
  - The top recurring class is still tests failing a time limit under machine load: 19 open rows were first recorded after the fixed limits landed. Commit `a113a9c77` raised `bkit.workflows.maxLoadPerCore` from 1 to 3 today, which lets tests start at a higher load.
- **No CI check** goes red on an open `CRITICAL` row (Step 3). With no open `CRITICAL` row, nothing is green beside one.
- **Writes:** this report and the template's `Project Instructions` only. No ledger row was appended, by the template's own rule.

### Previous Run

- **Previous report:** `docs/audits/202611/failures-20261116T065554Z.md`, `baseSha` `2e4c12ff7` (2026-11-16). It covered 39 of 118 open rows and raised 39 findings (MEDIUM 6 · LOW 33). The report before it, `docs/audits/202611/failures.md` (`baseSha` `67a6e07e1`, 2026-11-02), is older.
- **Closure rate:** 30 of its 39 findings are now `CLOSED` (76.9%), by `bkit ledgers query --ledger=failures --key={key}` per finding.
- **Still open (9), re-raised after 2 runs with age from `firstTs`:**

<!-- prettier-ignore -->
| Previous ID | Key | Age (days) | This run |
| --- | --- | --- | --- |
| failures-4 | `audit-dependencies-every-non-lockfile-renovate-pr-fails-copy-parity` | 37 | failures-23 |
| failures-7 | `machine-lock-history-wait-returned-refusal` | 47 | failures-19 |
| failures-8 | `upgrade-managed-marker-restamp-timeout-release-gate` | 47 | failures-20 |
| failures-16 | `lib-output-limit-fixture-git-stdin-stall` | 45 | failures-21 |
| failures-23 | `machine-lock-waiting-run-gave-up-before-holder-finished` | 41 | failures-22 |
| failures-26 | `prompts-orchestrator-table-role-names-agent-work` | 40 | failures-64 |
| failures-35 | `audit-dependencies-release-age-check-never-clears-for-updates-with-` | 37 | failures-65 |
| failures-36 | `audit-dependencies-trivy-0-76-2-is-detected-on-the-dashboard-but-ne` | 37 | failures-66 |
| failures-37 | `workflow-tests-red-proved-row-spawnsync-etimedout-under-load` | 36 | failures-67 |

### Closures

All 13 FIXED and MIS-FRAMED rows of the previous report still hold at `HEAD`. Each `key`'s winning row is `CLOSED` (`bkit ledgers query --key=`), and the guard the close relied on is still in the code. Failure rate: 0 / 13.

<!-- prettier-ignore -->
| Previous ID | Key | Re-check at `HEAD` |
| --- | --- | --- |
| failures-2 | `audit-deterministic-bookkeeping-validation-rejection-hard-stop` | The `Failures` clause is still at `.bkit/core/workflows/bkit-plan.md:16` |
| failures-3 | `ship-failure-diagnose-invoked-without-strategy` | The ship Failure Diagnose and Remediate steps are still absent (`git grep` in `bkit-ship.md`, empty; the known hit `bkit-debug.md` returns) |
| failures-9 | `audit-deterministic-bookkeeping-ledger-read-fold-helpers` | `ledgers query` is in `ledgers.ts` (`:1058`) |
| failures-12 | `audit-deterministic-bookkeeping-agent-ci-handoff-state` | `bkit-build.md:37` still runs the handoff command |
| failures-13 | `audit-deterministic-bookkeeping-manual-audit-output-reconciliation` | `bkit-audit-generate.md:167` runs `bkit ledgers findings` |
| failures-14 | `audit-deterministic-bookkeeping-ledger-append-replay-receipts` | The `--operation` receipt is still in `ledgers.ts` (`:1020`) |
| failures-17 | `test-file-script-awake-nested-signal-json` | The atomic rename is still at `scripts/ci/bkit-test-awake.test.mjs:882-885` |
| failures-18 | `719-branches-rebase-continue-no-unmerged-paths` | `unmergedPaths` is still read before continuing (`branches.ts:159`, `:635`) |
| failures-19 | `719-select-agent-federation-only-untested` | Federation-only auth is still covered by tests (`git grep -l -i federation`: `workflow-templates.integration.test.ts`, `cloud-ctx-step.integration.test.ts`, `checks/after/auth.test.ts`) |
| failures-20 | `719-select-agent-opencode-branch-untested` | Same test files as failures-19 |
| failures-21 | `842-resume-rebase-branches-ts-conflict` | One event, not a bug; no later row for the same conflict |
| failures-24 | `ship-failure-diagnose-remediate-steps-reachable-only-on-resume` | Same as failures-3 |
| failures-32 | `audit-dependencies-renovate-pushes-to-open-pr-branches-every-day-ou` | `rebaseWhen: "never"` is in both copies (`git grep -c`: 1 each) |

### Trend

<!-- prettier-ignore -->
| Measure | This run | Previous report |
| --- | --- | --- |
| Ledger lines / keys at `HEAD` | 371 / 371 (compacted: one line per key) | 362 / 270 |
| Open rows (winning `status != "CLOSED"`) | 105: `OPEN` 97, `TRIAGED` 8, no `status` 0 | 118: `OPEN` 101, `TRIAGED` 17, no `status` 0 |
| Open by severity | CRITICAL 0 · HIGH 1 · MEDIUM 39 · LOW 65 | CRITICAL 0 · HIGH 4 · MEDIUM 69 · LOW 45 |
| Closed since the previous report | 114 | 57 |
| Rows first recorded since the previous report | 93, of which 54 are still open | 109 added |
| `CRITICAL` older than 7 days | 0 | 0 |
| `HIGH` older than 30 days | 1 (`cloud-router-prefixed-secrets-sync-mismatch`, 32 days) | 0 |
| Oldest open row | `block-locality-audit-quote-mask-pairs-comment-apostrophe-across-lines`, 116 days (`LOW`) | `github-mcp-search-issues-silently-returns-zero-private-repo`, 124 days (now `CLOSED`) |
| Gate on open `CRITICAL` failures | Absent | Absent |
| Future `ts` | None (latest open `ts` 1797822934486, 2026-12-21) | None |
| Missing `severity` | None | None |
| Rows verified / rows open | 105 / 105 | 39 / 118 |

Open rows by `category`: `testing` 60, `workflow` 9, `none` 6, `other` 5, `security` 5, `agentic` 4, `flaky-test` 3, `docs` 2, `infra` 2, `tooling` 2, and 1 each for `configuration`, `design`, `install`, `observability`, `test-failure`, `tests` and `workflow-friction`.

Fold: `bkit ledgers query --ledger=failures --limit=2000 --json` (bkit 6.3.0; 371 rows, coverage `clean`, `nextCursor` null), open = `status != "CLOSED"`.

### Incidents

None. No open row records a production or preview event; bkit is a CLI with no deployed service (`Pre-Flight` Error Tracker). No postmortem is due.

### Recurrences

Count = the winning row's `updates` (status-only appends included, as the template sets for `category: "testing"`). Some counts include an append by the 2026-12-21 updater pass (`b20ca3269`), which re-checked rows and did not see them again.

<!-- prettier-ignore -->
| Rank | Key | Count | Finding |
| --- | --- | --- | --- |
| 1 | `ci-scripts-resolve-push-base-standalone-test-timeout-under-full-gate` | 8 | failures-46 |
| 2 | `instructions-corpus-store-timeout-under-full-gate` | 7 | failures-48 |
| 3 | `instructions-retired-clause-timeout-under-full-gate` | 7 | failures-47 |
| 4 | `block-locality-audit-quote-mask-pairs-comment-apostrophe-across-lines` | 6 | failures-42 |
| 5 | `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun` | 6 | failures-28 |
| 6 | `gateguard-opencode-patch-tests-flaky-under-full-audits-run` | 4 | failures-43 |
| 7 | `guard-decisions-apply-owner-variable-bypass` | 4 | failures-37 |
| 8 | `json-parse-owner-audit-timeout-under-load` | 3 | failures-49 |
| 9 | `.bkit/core/engine/tools/instructions.test.ts has no findings` | 3 | failures-52 |
| 10 | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts workflow shell fences > every fence parses under bash -n` | 3 | failures-5 |

Previous report's top three: `tracker-new-comment-budget-shell-observation-flake` (10, now `CLOSED`), `block-locality-audit-quote-mask-pairs-comment-apostrophe-across-lines` (6, still 6) and `runs-wait-cli-found-flaky-under-full-gate` (6, now `CLOSED`). `instructions-corpus-store-timeout-under-full-gate` rose from 5 to 7 and `instructions-retired-clause-timeout-under-full-gate` from 4 to 7. Ranks 1-3, 6 and 8-10 are pre-[#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814) budget timeouts, MIS-FRAMED in this run.

Seen again in December: `workflows-second-refused-close-reuses-pr-timeout` (2026-11-24, again 2026-12-19) and `machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load` (2026-11-18, again 2026-12-01).

Regressions: none found. The compacted ledger holds one line per key, so a closed key with a later open row would show as open; no open row records an earlier close. A search for closed defects that came back under a new key was run only over the classes in `Classes` (see `Not Checked`). [#1194 — Flaky tests: fix the ones that fail most often](https://github.com/cbartens/bkit/issues/1194) (CLOSED 2026-12-08) closed three timeout rows. Rows of the same class recorded after it are new observations of a class, not a return of one defect.

### Classes

**(a) Known errors and their workaround.** One finding, failures-41: three known errors that agents meet in ordinary runs have no `ACTIVE` knowledge row (the plan-log link rewrite, the planned-test naming mismatch and the Node 24 worker crash). The load-timeout class has one `ACTIVE` row on full-parallelism timeouts (`timeout` search, 7 hits), so no new row is proposed for it.

**(b) Counts and the gate candidate.**

<!-- prettier-ignore -->
| Root-cause class | Open rows | Closed since the previous report | Findings |
| --- | --- | --- | --- |
| Test time limits and child deadlines under machine load | 62: 36 budget timeouts recorded before the fixed limits ([#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814), MIS-FRAMED), 7 other rows recorded before them (UNCONFIRMED), 19 first recorded after them (`firstTs` >= the `36ae66b6c` commit time) | 48 `testing` rows | failures-3 to 22, 30, 43, 45-63, 67-69, 73-78, 89, 90, 92, 93, 95-97, 100, 102-104, 106 |
| Planned-test name matching in `tests.ts` | 4 | 0 | failures-39, 40, 80, 85 |
| Build workflow routing gaps (takeover, graph, verify, plan convert) | 4 | not counted | failures-32, 33, 34, 38 |
| Guard coverage (`security`) | 5 | 6 | failures-37, 82, 83, 84, 87 |
| Commit hooks check formatting only | 2 | 0 | failures-29, 35 |
| Tracker label snapshot | 2 | 0 | failures-31, 88 |

Top recurring class: **tests that fail a wall-clock limit while the machine is busy.** It was the top class on the previous run too. Gate candidate for `bkit-audit-gates`: a check that fails a test asserting a fixed wall-clock bound (`toBeLessThan({ms})` on elapsed time, a fixed `deadline`) without the shared budget helper, so load-sensitive bounds cannot be added again. 19 rows first recorded after [#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814) show that the fixed limits alone did not end the class.

### Checked

- **Fold:** all 371 keys through the engine query; open, age, severity, future-`ts` and category counts (`Trend`).
- **Gate on open `CRITICAL`:** absent. `git grep -l failures.jsonl HEAD -- .github/workflows scripts/ci` is empty; the known hit `.bkit/core/engine/audits/repo/ledger-integrity.test.ts` reads the ledger but checks no `CRITICAL` status. The latest `bkit-ci` runs on `dev` succeeded (`gh run list --branch dev --limit 5`, run 50702878972 at `36fd28bc7`).
- **Budget change:** `vitest.timeout-budget.ts:13-23` at `HEAD` (fixed bases, factor 1 under CI, else 6) and its guard test `vitest-timeout-budget.test.ts`.
- **Issue states** (`gh issue view {N} --json state,title,url`): OPEN [#345 — Failures triage](https://github.com/cbartens/bkit/issues/345), [#374 — Coverage floor](https://github.com/cbartens/bkit/issues/374), [#481 — Flake triage](https://github.com/cbartens/bkit/issues/481), [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012), [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080), [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094), [#1127 — Build agents read matched skills by path; ship flags keepers](https://github.com/cbartens/bkit/issues/1127), [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234), [#1311 — Secrets sync deletes the BKIT_ANTHROPIC_API_KEY repo secret](https://github.com/cbartens/bkit/issues/1311); CLOSED [#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814), [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905), [#1052 — Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052), [#1113 — Rules: fix the wording and re-cut which prompts carry each rule](https://github.com/cbartens/bkit/issues/1113), [#1135 — Keep next:* labels across workflow closes and debuggable failures](https://github.com/cbartens/bkit/issues/1135), [#1194 — Flaky tests: fix the ones that fail most often](https://github.com/cbartens/bkit/issues/1194), [#1208 — Record each workflow's host, model and effort from one chat reader](https://github.com/cbartens/bkit/issues/1208).
- **Renovate:** `gh pr list --author app/renovate --state open` ([#735 — chore(deps): Lock file maintenance](https://github.com/cbartens/bkit/issues/735), [#898 — chore(deps): Update ubuntu:26.04 Docker digest to 6a06111](https://github.com/cbartens/bkit/issues/898) only) and the Dependency Dashboard [#328 — Dependency Dashboard](https://github.com/cbartens/bkit/issues/328) body.
- **Code at `HEAD`** for every CONFIRMED, FIXED and MIS-FRAMED row, at the `file:line` in `Evidence`.
- **Previous closures:** the 13 rows in `Closures`.
- **Knowledge:** 174 rows through `bkit ledgers query --ledger=knowledge` (coverage `clean`).

### Not Checked

- **Tests not run.** The machine was under heavy load (1-minute load 20 to 40), and the caller said not to run test suites. No UNCONFIRMED row was reproduced, and no MIS-FRAMED close was confirmed by a rerun. The `Expected` probes stand in for those runs.
- **Guard hold, recorded verbatim (3 calls, none retried):** `bkit guardrails: this command reads  .[-1].key, an env, secrets or private-key file, which may expose secrets.`, then the same advisory for `.rows[] | select(.key…` and for `[.rows[]|select(.key`, each ending `This call was held once so you see this advisory. Repeat the same call to proceed.` The hook reads the `jq` path `.key` as a key file. The engine query (`bkit ledgers query --key=`) replaced each call, so no data was lost. No narrow allow rule fits, because the hook is not a permission rule; see `Process Improvements`.
- **Language server:** Serena failed to connect (connect timeout). Caller chains were not traced, for example the callers of `transitionLabels` after a failed label read (failures-31). Text search stood in.
- **GitHub MCP:** HTTP 401 (token rejected). Every tracker read went through `gh`. No MCP tracker call was made.
- **Mozilla BMO** (`https://wiki.mozilla.org/BMO/UserGuide/BugStatuses`): blocked by an Anubis bot check ("Access Denied", error code `9e4edb5b6b850c41`). The triage-states standard's version is unread.
- **Crash reports:** `~/Library/Logs/DiagnosticReports` holds no `node-*` file. macOS rotates these reports, so the empty result is inconclusive for failures-28.
- **Ledger history:** the ledger is compacted (one line per key), so earlier appends and same-key reopenings since `2e4c12ff7` are not in the file. `git log -p -- docs/failures.jsonl` was not read.
- **Cross-key regressions:** the 114 rows closed since the previous report were not each searched for a return under a new key, beyond the classes in `Classes`.
- **Unmeasured:** README label contrast (failures-26), graph drift in-tree against `check-at` (failures-79), and the writers of `{log}.reports/` and `bkit-outbox/` (failures-81, 105).
- **Changed paths (from `git status --short`), audited at `HEAD` only:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`, changed by another writer. Its diff matches failures-36 exactly. `docs/audits/202612/deferrals.md`, written by the parallel deferrals audit ([#344 — Deferrals triage](https://github.com/cbartens/bkit/issues/344)). `docs/failures.jsonl` equalled `HEAD` when this run folded it (`git diff --quiet`). By the report gate another writer had appended 1 line to it (the parallel deferrals audit: `guardrails-jq-key-filter-held-as-private-key-read`, `LOW`, `OPEN`, the same guard hold this run met) and changed `docs/templates/bkit-audit-deferrals.md`; both were audited at `HEAD` only, and that row is not in this report.
- **Security rows:** their detail stays in the ledger and goes to `bkit-audit-security`; this report does not judge their exploitability.

### Standards Coverage

Anchor standards read 2026-12-21:

<!-- prettier-ignore -->
| Standard | Version seen verbatim | Previous report | Change read |
| --- | --- | --- | --- |
| Google SRE Workbook, Postmortem Culture | "Copyright © 2018" | Same | None |
| PeopleCert ITIL, problem management | "ITIL (Version 5)", "© 2026 PeopleCert" | Same | None |
| Mozilla BMO, bug statuses | Unread (Anubis block) | Read | Not Checked |

<!-- prettier-ignore -->
| Practice | Status | Where |
| --- | --- | --- |
| Known-error records (ITIL) | Finding | Step 6a, failures-41: three known errors have no workaround row |
| Proactive problem review (ITIL) | Checked | Step 6b: the top class is named a gate candidate for `bkit-audit-gates` |
| Postmortem action items (SRE: "Any resulting action items are filed as bugs in our centralized bug tracking system.") | Finding | Step 7: 12 CONFIRMED `MEDIUM` rows carry no issue; `Suggested Issues` lists them |
| Action-item priority (SRE: "All action items are assigned a priority level.") | Checked | Step 3: every open row has a `severity` |
| Prevent-type action items (SRE: "Each action item "theme" has Prevent/Mitigate action items that help avoid outage recurrence") | Checked | Step 7: each CONFIRMED `Expected` names a failing test that prevents a repeat |
| Triage resolution states (BMO) | Checked, standard unread | Step 7 verdicts; the BMO page was blocked |
| Age targets | Checked | Step 3: 1 `HIGH` breach |
| Closed tracking issue leaves its row open | Adopt | Proposed Step 4 check in `Process Improvements` (failures-64: [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905) closed, row still open) |

### Beyond the Steps

**(a) Changes since `2e4c12ff7` that touch failures (589 commits; `git rev-parse --is-shallow-repository` = `false`).**

<!-- prettier-ignore -->
| Surface | Commits | Verdict |
| --- | --- | --- |
| `.bkit/core/.bkit/jsonl.md` (schema, writers) | 28 | Invocation-filled `by` landed; the subagent `by.model` bullet at `:177` was not updated (failures-72) |
| `.bkit/core/engine/commands/workflow/ledgers.ts` | 18 | `query`, receipts and the invocation fill hold (Closures) |
| `.bkit/core/engine/audits/repo/ledger-integrity.test.ts` | 0 | Still no `CRITICAL` gate |
| `bkit-audit-flakes` template | 4 | `a0e0454ff` (2026-12-21) reconciles every failed run with `docs/failures.jsonl`; it should catch the load class on its next run |
| `bkit-audit-failures` template | 4 | Wording only |
| `bkit-utility-update-failures` agent | 19 | Its 2026-12-21 pass (`b20ca3269`) closed 40 rows. It keeps pre-[#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814) timeout rows open, because it closes a `testing` row only on a "landed deterministic fix" |
| `vitest.timeout-budget.ts` | 0 | [#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814) landed before the previous report |
| `.gitattributes` | 2 | `merge=union` on the ledger holds |
| `package.json` `bkit.workflows.maxLoadPerCore` | 1 (`a113a9c77`, today) | Raised from 1 to 3; three rows of `docs/decisions.jsonl` still record 1 as the default |
| CI gate on open `CRITICAL` | 0 | Absent |

**(b) What a problem manager would flag.**

- **A budget change is not a fix the updater recognises.** 36 rows stayed open for five weeks after [#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814) removed the budget they describe. The updater's close rule asks for a deterministic code fix, so a limit or policy change never closes a row.
- **Tracked rows lose their tracker.** failures-64 points at [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905), which closed with the row still open. No step checks the issue state of a `TRIAGED` row.
- **The plan-log rewrite reached this run.** The caller saw the diff as another agent's work. An agent that commits that diff changes a frozen log.
- **The load limit rose on the day the load class is largest.** `maxLoadPerCore` 3 lets tests start on a busier machine, while 19 open rows first recorded after [#814 — Local test limits only catch hangs; drop load-based scaling](https://github.com/cbartens/bkit/issues/814) failed at load 10 to 76. Whether this trade is wanted is an owner call; it is noted, not raised as a finding.
- **Parallel audits share one scratchpad.** The parallel deferrals audit overwrote this run's scratch files (`prev.tsv`, `q1.json`, `stub.md`); this run moved to a private subfolder.
- **The updater skipped issue matching** while the GitHub MCP was down, so `TRIAGED` pointers were not re-checked by it. This run read them with `gh`.

### Suggested Issues

<!-- prettier-ignore -->
| # | Title | Findings | Severity | Next Step | Reason |
| --- | --- | --- | --- | --- | --- |
| 1 | Stop the secrets sync from deleting the router's Anthropic key (continue [#1311 — Secrets sync deletes the BKIT_ANTHROPIC_API_KEY repo secret](https://github.com/cbartens/bkit/issues/1311); no new issue) | failures-1 | HIGH | `/bkit-build` | [#1311 — Secrets sync deletes the BKIT_ANTHROPIC_API_KEY repo secret](https://github.com/cbartens/bkit/issues/1311) is open and names the fix; the failing test is defined in `Expected` |
| 2 | Append the close, correction and pointer rows this report lists in `Expected` | failures-2, failures-3, failures-4, failures-5, failures-8, failures-9, failures-10, failures-11, failures-12, failures-13, failures-14, failures-15, failures-16, failures-17, failures-18, failures-20, failures-23, failures-27, failures-43, failures-46, failures-47, failures-48, failures-49, failures-50, failures-51, failures-52, failures-53, failures-54, failures-55, failures-56, failures-57, failures-58, failures-59, failures-60, failures-61, failures-62, failures-63, failures-67, failures-68, failures-70, failures-71, failures-74, failures-80, failures-101 | MEDIUM | `/bkit-build` | Every row to append is written out in `Expected`; `@bkit-utility-update-failures` can append them |
| 3 | Diagnose the unsettled test and tooling failures, keeping their output | failures-6, failures-7, failures-19, failures-21, failures-22, failures-30, failures-45, failures-69, failures-73, failures-75, failures-76, failures-77, failures-78, failures-79, failures-81, failures-89, failures-90, failures-92, failures-93, failures-95, failures-96, failures-97, failures-100, failures-102, failures-103, failures-104, failures-105, failures-106 | MEDIUM | `/bkit-debug` | The causes are unknown and no rerun was possible under this run's load |
| 4 | Measure the README artwork labels against 4.5:1 and fix any below it | failures-26 | MEDIUM | `/bkit-build` | The script, the labels and the target are named; only the measurement is missing |
| 5 | Write a versioning policy for breaking changes | failures-24 | MEDIUM | `/bkit-design` | The owner must choose between a written policy and a checked major bump |
| 6 | Split the plan-test-first clause into separate instructions | failures-25 | MEDIUM | `/bkit-design` | Multi-line clauses or un-sharing the sentence is an open choice |
| 7 | Set a Node floor that excludes the worker crash | failures-28 | MEDIUM | `/bkit-design` | An `engines` floor and a preflight advisory are both open options |
| 8 | Run the mirror check and the full lint before a local commit | failures-29, failures-35 | MEDIUM | `/bkit-design` | The trade-off between commit speed and checks is open |
| 9 | Treat an empty label snapshot as unknown and read labels again | failures-31, failures-88 | MEDIUM | `/bkit-build` | The defect and its failing test are clear |
| 10 | Close the build workflow's takeover, graph, verify and plan-convert gaps | failures-32, failures-33, failures-34, failures-38 | MEDIUM | `/bkit-plan` | Four settled fixes in one workflow need splitting into tasks |
| 11 | Stop `bkit upgrade` from rewriting links in plan logs | failures-36 | MEDIUM | `/bkit-build` | The skip-list fix and its failing test are clear |
| 12 | Match planned test names across separators, nested describes and renames | failures-39, failures-40, failures-85 | MEDIUM | `/bkit-build` | One matcher in `tests.ts` carries all three defects |
| 13 | Record the three missing workarounds in `docs/knowledge.jsonl` | failures-41 | MEDIUM | `/bkit-build` | The three rows are written in `Expected` |
| 14 | Route the guard-coverage rows to `bkit-audit-security` through a draft security advisory | failures-37, failures-82, failures-83, failures-84, failures-87 | MEDIUM | `manual` | The repository is public, so the detail belongs in a private advisory, not an issue |
| 15 | Fix the small confirmed engine, doc and dependency defects | failures-42, failures-44, failures-64, failures-65, failures-66, failures-72, failures-86, failures-91, failures-94, failures-98, failures-99 | LOW | `/bkit-build` | Each fix and its failing test are named in `Expected` |

### Process Improvements

**Universal** (proposed template step changes; the template above `bkit:end` is untouched):

- **Step 3:** name `bkit ledgers query --ledger=failures --limit=2000 --json` as the fold. The guardrails hook holds hand-written `jq` filters on `.key`, and the engine already folds last-row-wins.
- **Step 4 (new check):** for every `TRIAGED` or TRACKED row, read its issue's state. A closed issue beside an open row is a finding (failures-64: [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905) closed, row still open). Seen this run only, so no new step is proposed under Step 9's two-run rule.
- **Step 7, verdicts:** a row whose limit, budget or policy was changed (not its code) has no clear verdict. This run used MIS-FRAMED with a `CLOSED` row for 36 such rows. Proposal: name "superseded by a limit or policy change, with the commit" as a MIS-FRAMED close reason.
- **Step 6b / Step 9, class seen on 2 runs:** tests failing a wall-clock limit under machine load were the top class on both the previous run and this one. Proposed step: for that class, check whether the gate candidate was filed with `bkit-audit-gates`, and count rows first recorded after the class's last fix commit.
- **UNCONFIRMED, third run:** the run count of an UNCONFIRMED row is not stored. Proposal: the close or probe row's `references` carries each report path, so a later run can count runs from the ledger.
- **Shared scratchpad:** a parallel audit can overwrite scratch files. Proposal: Step 3 writes scratch files to a subfolder named after the template slug.
- **Security row location:** the template says a security row carries no `file:line`, but the report parser behind `bkit issues comment --post` (`.bkit/core/engine/commands/workflow/audit-report.ts:281-285`) refuses any `Location` that is not one `path:line`. This run pointed security rows at their ledger line. Proposal: the template names that convention, or the parser accepts a withheld location for security rows.
- **Location shape:** the `Findings` table needs exactly one `path:line` per row, and the template's column note does not say so. Proposal: state it beside the table, with the extra locations going in `Evidence`.

**Project** (edits applied below `<!-- bkit:end -->` in `docs/templates/bkit-audit-failures.md`):

- `Permissions`: the guardrails hold on `jq` filters naming `.key`, with the engine query as the route around it.
- `Step 3 — Fold`: the `jq` fold over `git show HEAD:docs/failures.jsonl` replaced by `bkit ledgers query` (with `</dev/null` in loops and `--key=` for one row).
- `Pre-Flight`: `gh` for tracker reads while the GitHub MCP is down; a private scratch subfolder.
- `Step 4`: the `git grep` fallback when Serena does not connect; the Renovate Dependency Dashboard read.
- `Step 8`: the Mozilla BMO page can be blocked by a bot check.
- `Findings` (new heading): one `path:line` per `Location`, and the ledger line for security rows.

### 🔒 Gate 3: Report Check

- [x] **No placeholders:** no `PENDING` is left.
- [x] **Summary:** `Summary` gives the count per severity.
- [x] **Age breaches:** `Summary` gives the age-target breach count.
- [x] **Coverage:** `Summary` gives rows verified / rows open.
- [x] **Series:** the report shows open count and the recurrence ranking beside the previous report's numbers, or marks the run as baseline.
- [x] **Writes:** this run changed only this report and the template's `Project Instructions`.
- [x] **Throwaways removed:** every throwaway worktree or remote target is removed.
- [x] **Process Improvements:** `Universal` and `Project` are both filled.
- [x] **Suggested Issues:** every `MEDIUM`+ finding ID is in exactly one `Suggested Issues` row.
- [x] **Next Step:** every `Suggested Issues` row has a `Next Step`.
- [x] **Gate 3 — Verified:** every item above holds.

<!-- bkit:end -->
