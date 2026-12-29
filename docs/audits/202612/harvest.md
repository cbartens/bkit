<!-- bkit:anchor
baseSha: 6bd9ac0ca4a84385334b64f7930636ce67e23dfa
baseRef: dev
bkitVersion: 6.4.0
bkitLatest: 6.3.0
-->
<!-- Note: Report at `docs/audits/202612/harvest.md`. Template = GitHub issue #343 body (no `docs/templates/bkit-audit-harvest.md` exists). `@bkit-audit-generate` procedure mirrored. Never overwrite. -->

# Consumer Harvesting

> [!CAUTION]
> **Purpose:** Judge one harvest cycle — every repo's stats copied, friction and `chat` / `run` rows moved, deferral and failure counts only, prune unable to delete a row the store did not keep, run check and report written.
>
> **Rules:**
>
> - This run may execute `pnpm harvest` (bkit repo only; `scripts/harvest/`, not shipped). It prunes `.bkit/friction.jsonl` and the `chat` / `run` rows of `.bkit/stats.jsonl` in bkit and every listed repo, and writes `harvest/`. It never commits. This run does not commit either.
> - Do not edit product code, config, or docs other than the report. Snapshots go outside the repo.
> - Contract: `scripts/harvest/ledgers.ts` (ledger step) and `scripts/harvest/bkit-harvest.mjs` (scan, run check, report), `.bkit/jsonl.md` § Friction Is a Drained Queue, `docs/observability.md` § Harvest. The code wins over this issue when they differ.
> - Repos are bkit itself plus `harvest/consumers.md`, one absolute repo root per line. Destination is `harvest/` at the bkit repo root, not under `.bkit/`.
> - `harvest/` is gitignored, local-only and not backed up by bkit (maintainer's choice, decision `683-repo-stats-local-harvest-unshipped`). After a prune it is the only copy of the pruned rows. `git status` never reports it.
> - Use dense phrasing. Every claim cites a command, a count, or `file:line`.
> - Read this issue once at the start.

## Instructions

### Context & Goals

Each repo's `.bkit/*.jsonl` holds only its own workflow rows; `bkit stats` reports them into the repo's `.bkit/stats.md`. Cross-repo data lives only in `harvest/`. One `pnpm harvest` run: (1) ledger step — copies `.bkit/stats.jsonl` and `.bkit/friction.jsonl` of bkit and every listed repo into `harvest/`, prunes every friction row and every `chat` / `run` row from the repos, counts `docs/deferrals.jsonl` and `docs/failures.jsonl` from envelope metadata (prose never leaves the repo); (2) scan — chats and run logs → `chat` / `run` rows in `harvest/stats.jsonl`; (3) run check — `outcome` rows against `run` rows on `run.parentSha`; (4) `harvest/stats.md`.

Target failure: **a row removed from a repo that the store does not hold**, or **a close-time row (`outcome` / `compliance` / `counter`) removed or rewritten in a repo**.

Identity is not a safe prune key. `fold` collapses rows that share an identity, including keys truncated into a collision. The prune gate is byte-for-byte content. A fold loser stays in the repo and is reported. Malformed lines are never pruned. Close-time rows in `stats.jsonl` are never pruned, and the file is not rewritten when it holds no `chat` / `run` rows.

**Applies when:** `harvest/consumers.md` exists, or `harvest/` holds a store file. Neither → one `N/A` row and stop.

**Cadence:** before a friction-triage pass, and ahead of a release. Extra pass after a repo is added or the harvest contract changes.

**Anchor standards:** record the revision read.

- `.bkit/jsonl.md` § Friction Is a Drained Queue, § Identity / Dedup, at the installed version.
- `scripts/harvest/ledgers.ts` header invariants.

### Scope

- One harvest against bkit and every repo in `harvest/consumers.md`.
- Copy, move, and count-only behaviour against the constants in `scripts/harvest/ledgers.ts`.
- Idempotency of a second ledger step.
- Run check and `harvest/stats.md` written.
- Each repo's pruned, uncommitted `.bkit/friction.jsonl` / `.bkit/stats.jsonl`, named for the caller. Nothing committed here.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why | Where it belongs |
| --- | --- | --- |
| Triage of friction rows | Separate audit | #99 |
| Fixing key truncation, `fold()` on unknown kinds, slug derivation, persisted count-only totals | Product changes | A plan from this report |
| Committing or backing up `harvest/` | Gitignored, local-only store; no bkit-managed backup by decision | The maintainer |
| Committing repo `friction.jsonl` / `stats.jsonl` prunes | Caller commits | The human |
| Editing repo ledgers by hand | Harvest is the only remover of friction and `chat` / `run` rows | `pnpm harvest` |
| Chat / run scan accuracy | Separate concern; the script's own tests cover it | `pnpm test:harvest` |

### 🚨 Pre-Flight / Dependencies 🚨

#### Core

- [x] **Contract:** `scripts/harvest/ledgers.ts` and `.bkit/jsonl.md` § Friction Is a Drained Queue. Fallback: stop.
- [x] **Consumers:** `harvest/consumers.md`. Missing → `pnpm harvest` refuses (exit 2); one `N/A` row and stop.
- [x] **Dest:** `harvest/` exists or can be created by the command. Fallback: name it in `Not Checked` and do not prune.
- [x] **Runner:** `pnpm harvest` runs the source under `tsx`; no `dist/` build needed. `tsx` missing → stop.
- [x] **Snapshot:** before Step 3, copy the store and every repo's `.bkit/friction.jsonl` / `.bkit/stats.jsonl` (bkit included) to a directory outside the repo, with a sha256 per file. Record the path. Step 5 byte checks and any recovery read it. Fallback: stop; do not prune without a snapshot.
- [x] **Prior report:** newest `docs/audits/**/harvest*.md`. None → baseline.

#### Conditional

- [x] **Repos on disk:** each path in `harvest/consumers.md` is a checkout. Missing path → that repo `Not Checked`, continue the others.

### 🔒 Gate 1: Prerequisites Check

**CRITICAL AI AGENT INSTRUCTION:** 🛑 CHECKPOINT. Verify and check `[x]` all applicable boxes above. **DO NOT stop for user permission.** Once saved, immediately proceed to `Probe Steps`.

- [x] **Gaps named:** every missing item names its fallback and `Not Checked` entry.
- [x] **Gate 1 - Verified:** All Core items checked. All applicable Conditional items checked.

### Probe Steps

- [x] **Step 1 — Previous Run:** Record `git rev-parse HEAD`. Read the newest prior report. Count findings still open. Open after 2 runs → re-raise with age. **Done when:** closure rate in `Previous Run`, or run marked baseline.
- [x] **Step 2 — Contract:** Read `HARVEST_COPY_FILES`, `HARVEST_PRUNE_KINDS`, `HARVEST_COUNT_FILES`, `CONSUMERS_FILE`, `HARVEST_DEST_DIR`. Expected: copy `stats.jsonl` and `friction.jsonl`; prune every `friction.jsonl` row and only `chat` / `run` rows of `stats.jsonl`; count `docs/deferrals.jsonl` and `docs/failures.jsonl`; list file `harvest/consumers.md`; dest `harvest/`. A mismatch with `.bkit/jsonl.md` is a finding. **Done when:** the five constants are in `Contract`, or the mismatch is a finding.
- [x] **Step 3 — Harvest:** Before running, predict per repo the prune, retained, and store counts from the snapshot, applying the content-gate rule in `scripts/harvest/ledgers.ts`. Then from the bkit repo root, `pnpm harvest`. Record per repo: copied, pruned, retained, count-only totals, errors, timeouts; then the scan's appended `chat` / `run` rows, the run check mismatch count, and that `harvest/stats.md` was written. Prediction and result differ → finding. A repo that stalls is continued, not fatal. **Done when:** `Run` holds predicted and actual counts and the command's exit status.
- [x] **Step 4 — Idempotency:** Run `pnpm harvest` a second time without other writes. Expected for the ledger step: no new distinct identities from the repos, no further prunes of rows already stored, retained fold-losers still in the repo. Scan appends from chats still open are expected and not a finding. Compare every row pruned in run 1 against the store after run 2 by content, not count. Run 2 prunes anything → finding; stop; no third run. **Done when:** `Idempotency` holds both runs' identity and prune counts, and the content compare.
- [x] **Step 5 — Prune Safety:** Confirm in source, then against this run's log and the snapshot: prune only after that exact row is fsynced and read back; gate is content, not identity; malformed lines remain in the repo; every close-time row in each repo's `stats.jsonl` is byte-identical to the snapshot, and a `stats.jsonl` with no `chat` / `run` rows is byte-identical as a file; the store was not deleted and rebuilt; every store row has a numeric `ts` and a known `kind`. **Done when:** each invariant is pass or a finding in `Safety`.
- [x] **Step 6 — Pending Commits:** Name each repo's pruned, uncommitted `.bkit/friction.jsonl` / `.bkit/stats.jsonl` for the caller to commit. Record that `harvest/` is the only copy of the pruned rows (by decision; not a finding). Do not commit. **Done when:** `Durability` lists the repos and files.
- [x] **Step 7 — Known Loss Modes:** Re-check, do not assume fixed. (1) Friction `key` truncation collapsing two rows to one identity — fold loser must stay in the repo. (2) Unknown `kind` folding onto one identity. (3) `consumerPathToSlug` / `resolveRepoSlug` stamping a missing `repo` from a local path that is not `owner/repo`; a written `repo` that is not `owner/repo` (folder name, leading `@`) is a source-data finding, not stamped. (4) Count-only totals computed and dropped. (5) Harvest reading only hot files, so a future archive shard would be invisible. **Done when:** each mode is pass, still open, or `N/A`, with evidence.
- [x] **Step 8 — Repos:** bkit and every line in `harvest/consumers.md` appear in the run, or are named missing. A repo with no `.bkit/stats.jsonl` is recorded as absent, not invented. **Done when:** `Consumers` is one row per repo.
- [x] **Step 9 — Anything Else:** (a) Commits since the previous report touching `scripts/harvest/`, `.bkit/core/engine/ledgers/telemetry.ts` identity/`fold`, or the `harvest/` entry in `.gitignore` → one-line verdict. (b) Bounded ~30 min: what a harvest bug could still delete. Class seen on 2 runs → propose a step. **Done when:** `Beyond the Steps` holds both passes, or `none`.

### 🔒 Gate 2: Probes Check

**CRITICAL AI AGENT INSTRUCTION:** 🛑 CHECKPOINT. Verify and check `[x]` all boxes below. **DO NOT stop for user permission.** Once saved, immediately proceed to `Findings`.

- [x] **Steps complete:** every step `[x]`, or an explicit skip with evidence.
- [x] **Evidence:** every finding cites a command, a count, or `file:line`.
- [x] **No commit:** this run did not commit in the bkit repo or any other repo.
- [x] **Gate 2 - Verified:** Every checkbox above independently verified and checked off.

## Findings

<!-- prettier-ignore -->
| Severity | Use |
| --- | --- |
| `CRITICAL` | A repo row was pruned and is not in `harvest/`. A close-time row was removed or rewritten in a repo |
| `HIGH` | Fold or slug collision still drops a distinct friction |
| `MEDIUM` | Count-only totals dropped. Unknown-kind rows collapsed. A listed repo was skipped. A written `repo` not in `owner/repo` form |
| `LOW` | Log wording |

Scale per `.bkit/jsonl.md` § Severity. Number `harvest-{n}`.

<!-- prettier-ignore -->
| ID | Severity | Location | Evidence | Expected |
| --- | --- | --- | --- | --- |
| harvest-1 | HIGH | `scripts/harvest/ledgers.ts` `runHarvest` (`fs.writeFileSync(destPath, distinctLines …)`) | The whole store is rewritten in place on every run with a plain `writeFileSync`, before the fsync. The repo prune in the same file uses temp file + rename. The store is the only copy of pruned rows (2,386 friction rows, 21.9 MB of `stats.jsonl`), so a crash or a full disk during the write truncates it. Part of October's `harvest-2`, still open after 82 days. Not observed. | Write the store to a temp file, fsync it, then rename it over the old one. |
| harvest-2 | MEDIUM | `scripts/harvest/ledgers.ts` `pruneConsumerFile`; `.bkit/core/engine/ledgers/status.ts:1472-1476` | `bkit ledgers append` holds `<file>.bkit-lock` while it writes. The prune does not take that lock (`git grep -n "ock" -- scripts/harvest/ledgers.ts` → no hit). A row appended between the prune's read and its rename is lost from the repo and was never copied. The window is milliseconds, but three builds and a manager append friction while a harvest runs. Not observed. | Hold the ledger's `.bkit-lock` around the prune's read, write and rename. |
| harvest-3 | MEDIUM | `scripts/harvest/bkit-harvest.mjs` `logLedgers`; `harvest/stats.md` | Count-only totals are printed and then dropped: 2,296 deferrals (bkit 1,039, consumer A 1,063, consumer B 194) and 1,643 failures (bkit 424, consumer A 848, consumer B 371). `harvest/stats.md` has no line for them. October's `harvest-5`, second run open. | Write the per-repo counts into `harvest/stats.md`, or stop counting them. |
| harvest-4 | MEDIUM | Consumer A rows with a bare `repo` name in `harvest/friction.jsonl` (77 rows) and `harvest/stats.jsonl` (183 rows) | The same repo is stored under two spellings, so readers count one friction twice: 59 open entries carry the bare name and 52 of them have a twin under `owner/repo`. October's `harvest-6`, second run open. No new bare rows after 2026-10-22 in the friction store, or after 2026-08-30 in the stats store. | Map the bare name to `owner/repo` when the store is read, or close the bare twins. The friction audit of this date closes them. |
| harvest-9 | MEDIUM | `scripts/harvest/bkit-harvest.mjs:1771-1783` `scanRuns` | When one workflow run has two log copies that differ, each scan compares both copies with the newest stored row, so it stores the other copy again every time. The two copies take turns as the newest row, and `harvest/stats.md` reports whichever was stored last, which can be the older, shorter one. Five runs do this today: 11 of 1,043 `run` rows are repeats, and one run is stored 10 times. New. | Compare with every stored version of the run, and prefer the copy with the most log rows. |
| harvest-5 | LOW | Consumer A `.bkit/stats.jsonl` line 120 | One line is not valid JSON. The harvest keeps it and does not copy it, as designed. | Repair or remove the line in that repo. |
| harvest-6 | LOW | `.bkit/core/engine/ledgers/telemetry.ts` `identity()` | The `switch` still has no `default`, so rows with an unknown `kind` would share one `undefined` identity in every reader. No stored row has an unknown kind today (0 of 12,321), and `bkit ledgers append` refuses them. October's `harvest-4`, now latent. | Return a distinct identity for an unknown kind. |
| harvest-7 | LOW | `scripts/harvest/ledgers.ts` `HARVEST_COPY_FILES` | Only the live files are read, so rows in a future `.bkit/archive/` shard would be missed. No repo has that folder. October's `harvest-10`, still latent. | Read the shard set `foldFrom` reads, once shards exist. |
| harvest-8 | LOW | `scripts/harvest/ledgers.ts` log lines | A listed path that ends in `/` prints a double slash. October's `harvest-9`. | Join with `path.join` in the log lines. |

Empty and clean → one row `None`.

## Report

### Summary

- **Findings:** 9. `CRITICAL` 0, `HIGH` 1, `MEDIUM` 4, `LOW` 4.
- **Repos harvested:** 3 of 3 (bkit, consumer A, consumer B).
- **Rows lost:** 0. Every row removed from a repo is in the store by content after both runs.
- **Run check:** 118 mismatches after the second run: 110 outcome only, 8 run only.
- **Series:** pruned 54 (2026-10-08) → 1,510 (2026-12-29, first run of the day) → 687 (this run) → 1 (second run). Retained 24 → 1. Friction identities 210 → 565.
- **Second run:** the friction step changed nothing it had already stored. The chat scan stored some runs again → `harvest-9`.

### Previous Run

- **Audited commit:** `6bd9ac0ca4a84385334b64f7930636ce67e23dfa`. Newest prior report: `docs/audits/202610/harvest.md` (HEAD `289797aac`). An unaudited harvest ran earlier today ([Consumer harvesting](https://github.com/cbartens/bkit/issues/343#issuecomment-8178872816)).
- **Closure rate:** 4 of 10 October findings are closed, 2 are partly closed, 2 are open and 2 are latent. The oldest open one is 82 days old.

<!-- prettier-ignore -->
| October finding | Now | Evidence |
| --- | --- | --- |
| `harvest-1` second run lost 8 rows | Closed | The store is deduplicated by content only; this run lost 0 rows (`Idempotency`) |
| `harvest-2` store rewritten to fold winners, not atomic | Half closed | Every distinct row is kept; the write is still not atomic → `harvest-1` |
| `harvest-3` store uncommitted | Closed by decision | `683-repo-stats-local-harvest-unshipped` makes the store local-only |
| `harvest-4` unknown kinds share one identity | Latent | → `harvest-6` |
| `harvest-5` count-only totals dropped | Open | → `harvest-3` |
| `harvest-6` two spellings of one repo | Open | → `harvest-4` |
| `harvest-7` no merge rule for `harvest/` | Closed | `harvest/` is gitignored (`.gitignore:131`) |
| `harvest-8` unused timeout | Closed | `HARVEST_TIMEOUT_MS` is gone (`grep` over `scripts/harvest/*.ts` → no hit) |
| `harvest-9` log wording | Mostly closed | Only the double slash remains → `harvest-8` |
| `harvest-10` archive shards not read | Latent | → `harvest-7` |

### Contract

<!-- prettier-ignore -->
| Constant | Value | Verdict |
| --- | --- | --- |
| `HARVEST_COPY_FILES` | `stats.jsonl`, `friction.jsonl` | match |
| `HARVEST_PRUNE_KINDS` | `friction.jsonl`: all rows. `stats.jsonl`: `chat`, `run` | match |
| `HARVEST_COUNT_FILES` | `deferrals.jsonl`, `failures.jsonl` under `docs/` | match |
| `CONSUMERS_FILE` | `harvest/consumers.md` | match |
| `HARVEST_DEST_DIR` | `harvest` | match |

- `.bkit/jsonl.md` § Friction Is a Drained Queue (installed 6.4.0) names the same files, kinds and gates. No mismatch.

### Run

Snapshot before the run, with one sha256 per file: `/private/tmp/claude-501/s/344925769212/scratchpad/audit-pre/`. It is a temporary folder. The prediction read the snapshot and applied `normalize` and `stampRepo` from the source.

<!-- prettier-ignore -->
| File | Repo | Rows | Malformed | Predicted prune | Actual prune | Predicted retained | Actual retained |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `friction.jsonl` | bkit | 684 | 0 | 684 | 684 | 0 | 0 |
| `friction.jsonl` | Consumer A | 3 | 0 | 3 | 3 | 0 | 0 |
| `friction.jsonl` | Consumer B | 0 | 0 | 0 | 0 | 0 | 0 |
| `stats.jsonl` | bkit | 1,156 | 0 | 0 | 0 | 0 | 0 |
| `stats.jsonl` | Consumer A | 1,496 | 1 | 0 | 0 | 1 | 1 |
| `stats.jsonl` | Consumer B | 331 | 0 | 0 | 0 | 0 | 0 |

<!-- prettier-ignore -->
| Store | Before | Predicted | Actual |
| --- | --- | --- | --- |
| `friction.jsonl` rows / identities | 2,372 / 556 | 2,386 / 565 | 2,386 / 565 |
| `stats.jsonl` rows / identities after the ledger step | 9,997 (9,931 distinct) / 8,225 | 9,935 / 8,229 | 9,935 / 8,229 |

- The first number for `stats.jsonl` falls because the scan of the earlier run had appended 66 exact copies, which the ledger step removes.
- **Count-only:** 2,296 deferrals (bkit 1,039, consumer A 1,063, consumer B 194) and 1,643 failures (bkit 424, consumer A 848, consumer B 371).
- **Scan:** the first run took 5 min 13 s and appended 114 chat rows and 20 run rows; the second took 4 min 30 s and appended 9 and 11.
- **Errors and timeouts:** none.

### Idempotency

<!-- prettier-ignore -->
| Check | Predicted | Actual |
| --- | --- | --- |
| Friction rows pruned | 1 (written by a live workflow at 23:12, after the first drain) | 1 |
| Friction store | earlier content plus 1 line | 2,386 → 2,387 rows; the first 2,386 lines are byte-identical |
| Statistics store after the ledger step | unchanged | sha256 unchanged |
| Repo `stats.jsonl` files | unchanged | byte-identical |
| Rows from before the first run that are in neither place | 0 | 0 |

- The second run is idempotent for the ledger step.
- **Chat scan of the second run:** it appended 20 rows, all for chats and runs already stored. Most had grown since the first run. Five `run` rows equal an older stored version except for `ts` → `harvest-9`.

### Safety

<!-- prettier-ignore -->
| Invariant | Verdict | Evidence |
| --- | --- | --- |
| Prune only after the row is fsynced and read back | pass | `runHarvest` calls `fsyncFile`, re-reads the store, then prunes against that set |
| The gate is content, not identity | pass | `pruneConsumerFile` tests `durable.rows.has(canonicalRow(…))` |
| Malformed lines stay | pass | Consumer A's line 120 is still in its file |
| Close-time rows are unchanged | pass | `cmp` against the snapshot after the ledger step: all three `.bkit/stats.jsonl` files are byte-identical |
| The store was not rebuilt | pass | 0 of the earlier store rows are missing from either store file |
| Every store row has a numeric `ts` and a known `kind` | pass | 0 non-numeric, 0 unknown |
| No row is lost to a concurrent writer | not guaranteed | → `harvest-2` |

### Durability

- `harvest/` is the only copy of the pruned rows, by decision.
- Pruned files: bkit `.bkit/friction.jsonl` and consumer A `.bkit/friction.jsonl`. The caller committed both on the local `dev` branches straight after the content check, because an uncommitted drain blocks other landings in a shared checkout. Neither is pushed. The audit itself made no commit.
- **Rows can come back:** bkit's own `.gitattributes` sets `merge=union` on `.bkit/friction.jsonl`, so a branch cut before a drain restores the drained rows when it lands. That is a recorded choice in the file's comment: a returned row is stored again without a copy, which costs less than a merge conflict on every landing. This is not a finding. Three build branches still carry 263 to 356 old rows and one carries 685.

### Consumers

<!-- prettier-ignore -->
| Repo | On disk | `stats.jsonl` | `friction.jsonl` before → after | In both runs |
| --- | --- | --- | --- | --- |
| bkit | yes, `dev` | 1,156 rows | 684 → 0 | yes |
| Consumer A | yes, `dev` | 1,496 rows + 1 malformed | 3 → 0 | yes |
| Consumer B | yes, on a feature branch | 331 rows | 0 → 0 | yes |

A fourth repo with a friction file is left out at the owner's request.

### Checked

<!-- prettier-ignore -->
| Known loss mode | Verdict | Evidence |
| --- | --- | --- |
| 1. Truncated friction keys collide | pass | Longest key 87 characters. Two keys are exactly 68 long, each a single event. 56 keys carry rows from different steps. 19 are counters the engine writes. The other 37 were read by summary, and each is a recurrence or a status update of one friction |
| 2. Unknown `kind` | latent | → `harvest-6` |
| 3. Repo name taken from a local path | pass; source data open | No "falling back to path-derived slug" line. Bare names in old rows → `harvest-4` |
| 4. Count-only totals dropped | open | → `harvest-3` |
| 5. Archive shards not read | latent | → `harvest-7` |

- **Run check causes:** nearly all outcome-only rows are from July and August 2026 (109 of 115 by a raw join on `run.parentSha`). The oldest stored `run` row is from 2026-10-23, so their run logs were never in the form the scan reads. They will stay in the list for good.

### Not Checked

- Accuracy of the chat scan: out of scope, covered by `pnpm test:harvest`.
- A crash during the store rewrite and a write during the prune: read in source, not provoked.
- Consumer A's malformed line was not repaired, because the audit does not edit ledgers.

### Beyond the Steps

- **(a) Commits since the previous report:** 26 touch `scripts/harvest/`. The ones that change the contract: `a290911a7` moved the harvest out of the shipped package and made it drain `chat` / `run` rows, `49a6fbcdb` compares rows in the current schema, `516c530b9` moved the store and the list out of Git. The rest change the chat scan and the report. `identity()` still has no `default`.
- **(b) What could still delete a row:** the two gaps in `harvest-1` and `harvest-2`. Nothing else in the ledger step removes a line.

### Process Improvements

- **Universal:** none.
- **Template:** let the caller commit the drained files right after the content check of Step 5, not at the end. The scan took five minutes in this run and up to 18 earlier the same day, and an uncommitted drain blocks landings for all of it.
- **Template:** in Step 4, say that the ledger step is the part under test. A repeat of the full command also repeats the whole chat scan.

### 🔒 Gate 3: Report Check

**CRITICAL AI AGENT INSTRUCTION:** 🛑 CHECKPOINT. Verify and check `[x]` all boxes below. **DO NOT stop for user permission.** Once saved, STOP.

- [x] **No placeholders:** Findings table and every `Report` section have no `PENDING`.
- [x] **Summary:** names count per severity, repos harvested, run check mismatch count.
- [x] **Series:** prune count, retained count, and identity count beside the previous report, or marked baseline.
- [x] **Writes:** the report, plus `harvest/` and repo `friction.jsonl` / `stats.jsonl` only as `pnpm harvest` left them, plus the snapshot outside the repo. No commit. No product edit.
- [x] **Process Improvements:** proposed step changes only. `none` if empty.
- [x] **Gate 3 - Verified:** Every checkbox above independently verified and checked off.
