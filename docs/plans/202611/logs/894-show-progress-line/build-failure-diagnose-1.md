Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: the cause is localised to one wrong node in the saved local graph, it was reproduced in a scratch clone, and the fix was tested there.

## CI Run

None. `gh run list --branch feat/894-show-progress-line --limit 5` returned `[]`. The failing run was local: `/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/894-show-progress-line/run-tests-1.log`.

## Prior Attempts Reviewed

None

## Prior Knowledge

- `bkit-graph-check-stale-graphify-out-cache-after-merge` (knowledge, ACTIVE): `pnpm bkit:graph:check reports false DRIFT when the saved, gitignored docs/graphify-out/graph.json has a gap; pnpm bkit:graph:refresh replaces it` — applied as the fix. New here: the saved graph was correct before the run, and the incremental update itself damaged it.
- `graph-check-in-tree-incremental-cache-drift` (failures, TRIAGED, #1328): five earlier builds had false drift in the in-place check, two of them with the same `scripts/harvest` numbers (178 vs 177 symbols, `|20|` / `|19|` vs `|8|` / `|8|`) — applied as the matching incident. Its root cause field is empty; `Root Cause` below fills it for the harvest signature.
- `graph-check-and-check-at-disagree-on-mutual-imports` (failures, OPEN): same symptom, different edges — checked and refuted as the cause here (Cause 4).
- `gate-changed-test-leaks-outer-report-dir-into-nested-gate` (failures, OPEN): explains the extra names in the run row's `failedTests` (Cause 5).
- `graphify-register-blocks-pushes-to-dev` (decisions): pushes and CI judge the register with `check-at` in a clean checkout — applied as the reason to trust `check-at` over the in-place check.
- Reverts: a search for commits whose message starts with `revert` on `docs/capabilities.md`, `DETAILS.md`, `scripts/graphify` and `scripts/harvest` found none. The clone is not shallow.
- Web research: NOT CHECKED: web research not run — the local reproduction settles the cause; no upstream graphify report was searched for.

## Related Issues

- #1328 — Diagnose the unsettled test and tooling failures, keeping their output (OPEN) — https://github.com/cbartens/bkit/issues/1328 (lists `graph-check-in-tree-incremental-cache-drift`)

## Failures

One real failure: stage `graph` of `bkit:gate:changed` (`pnpm bkit:graph:check`), last line `[bkit:gate:changed] failed: graph`.

- All tests passed: Vitest `9578 passed | 3 skipped (9581)` and `4191 passed (4191)`; node `pass 49`, `fail 0`.
- The `test-run` row says `failures: 10` and names other stages (`format`, `instructions`, `mirror`, `named`, `slop`, `tables`, `types`). Those do not describe this gate: they come from report files of other processes (Cause 5).

## Root Cause

**The committed `docs/capabilities.md` is correct. The saved local graph in `docs/graphify-out/` (gitignored) is wrong.**

- **Proximate cause:** `check` runs `graphify update .` on the saved graph when one exists (`scripts/graphify/bkit-graphify.sh`, case `check`). That update merged two nodes. In a clean build, the file node `scripts_harvest_bkit_harvest` has `source_file` = `scripts/harvest/bkit-harvest.mjs`, and a separate node stands for the test's import `./bkit-harvest.mjs?five-host-fold` (`scripts/harvest/bkit-harvest.test.mjs:3721`). After the update, the separate node is gone and the file node carries the import's label and `source_file` = `scripts/harvest/bkit-harvest.mjs?five-host-fold`.
- **How that gives the diff:** the register groups by `source_file`. One node fewer gives 177 symbols instead of 178. 163 of the script's 423 outgoing edges now belong to a file name that does not exist, so `harvest` → `commands` falls from 20 to 8 and `harvest` → `shared` from 19 to 8. The script counts as two files, so each downstream count rises by one.
- **Trigger:** the saved graph was built on 1 January at `9e65bf44e`. Since then a merge of `dev` brought `894d6a062`, which changes `scripts/harvest/bkit-harvest.mjs` but not its test. The branch itself changes nothing in `scripts/harvest`. Replaying only `894d6a062` on a correct graph gives the same drift.
- **Why the cloud machine passed:** not proven, its graph was not available. It fits a saved graph built after `894d6a062`, or a clean build.
- **Design fragility:** the in-place check can answer differently from `check-at` for the same commit, and it reports its own damage as drift in the tracked file.
- **Not pinned:** the line inside graphify 0.9.127 that merges the nodes.

## Rot Signals

reliability

- `reliability`: on `ee396a012`, `check` exits 1 (`DRIFT`) and `check-at HEAD` exits 0 (`matches a rebuild at ee396a012`); the ledger holds earlier incidents of the same kind.

## Recommended Remediation

No tracked file needs a change. Do not edit `docs/capabilities.md` or `DETAILS.md`.

1. In the worktree, with nothing staged, run `pnpm bkit:graph:refresh`. It builds in a clean checkout and replaces the saved `graph.json` and `manifest.json`. It does not read the damaged graph, so it cannot commit a wrong chart.
2. Run `git diff --exit-code -- docs/capabilities.md DETAILS.md`. Expect exit 0. **If** either file changed → stop and report; do not commit it.
3. Run `pnpm bkit:graph:check`. Expect `docs/capabilities.md matches a rebuild at ...` and exit 0.
4. Record in the remediation log that the fix is local state only, then re-run Step 12.

Steps 1 to 3 were tested in a scratch clone at `ee396a012`: refresh exit 0, no tracked file changed, the next check exit 0.

`Decision order`: step 3 drops committing the locally rebuilt chart, because `check-at` shows it is wrong. Skipping the graph stage is dropped at step 1 (`No gate weakened`). Changing the check script is a separate proposal (`Scope discipline`).

## Out-of-Scope Recommendations

- `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh`: when `check` finds drift after an incremental update, rebuild from scratch once and judge that result, so a damaged saved graph cannot fail a correct commit. Real drift would still fail. It is a gate script, so it needs the owner's approval. Belongs to #1328.
- `scripts/harvest/bkit-harvest.test.mjs:3721`: the `?five-host-fold` import is what the update trips over. Another way to load a fresh copy would remove this trigger only, not the other edge losses.
- `scripts/gate/bkit-gate-changed.test.mjs`: nested gate runs still write into the outer report folder (open row `gate-changed-test-leaks-outer-report-dir-into-nested-gate`), which makes the run row's failure list wrong.
- `docs/failures.jsonl`: update `graph-check-in-tree-incremental-cache-drift` with the root cause above. Not written here, because this step may write only its own report.

## Blast Radius

Localised. Only gitignored files under this worktree's `docs/graphify-out/` change. Push and CI build in a clean checkout and never read them. Nine other worktrees with a saved graph were read: none has the wrong node today. The drift can return here if a later merge changes `scripts/harvest/bkit-harvest.mjs` again; the same refresh clears it.

## Suggested Tests

None for this branch. With the out-of-scope check change: a case in `tests/shell/bkit-graphify-refresh.bats` where `a.test.mjs` imports `./a.mjs?fresh`, the graph is built, only `a.mjs` changes, and `check` must still pass on a correct register; plus a case where real drift still fails.

## Verification Commands

```bash
pnpm bkit:graph:refresh
git diff --exit-code -- docs/capabilities.md DETAILS.md
pnpm bkit:graph:check
bash scripts/graphify/bkit-graphify.sh check-at HEAD
```

Then re-run Step 12 (`bkit:gate:changed`) through the workflow.

## Causes Checked

### Cause 1: The committed `docs/capabilities.md` is wrong

#### Check

`bash scripts/graphify/bkit-graphify.sh check-at HEAD` in the worktree: a full build in a clean checkout of `ee396a012`.

#### Evidence

```text
  AST cache: 0/594 files served from cache (0%); 594 to extract
[graph] docs/capabilities.md matches a rebuild at ee396a012.
```

Exit 0. Only log files differ between the tested commit `f33afdd13` and `ee396a012`.

#### Result

REFUTED — a clean build of the commit produces the committed file.

### Cause 2: The incremental update of the saved local graph produces the drift

#### Check

In a scratch clone: `check` at `9e65bf44e` (the commit the saved graph was built from, by file times and reflog), then checkout of `ee396a012` and `check` again. Compared the nodes and edges of the worktree's graph, the replayed graph and a clean graph.

#### Evidence

```text
[graph] docs/capabilities.md matches a rebuild at 9e65bf44e.
[graphify watch] Incremental: re-extracting 62 of 594 scanned files that changed since the last build.
[graphify watch] Rebuilt: 10818 nodes, 29853 edges, 294 communities
[graph] DRIFT: docs/capabilities.md is not what this tree produces (diff above).
```

The counts equal those in `run-tests-1.md`, and the replayed graph has the same nodes and edges as the worktree's graph. File node in each graph:

```text
incremental: {'id': 'scripts_harvest_bkit_harvest', 'label': './bkit-harvest.mjs?five-host-fold', 'source_file': 'scripts/harvest/bkit-harvest.mjs?five-host-fold'}
clean:       {'id': 'scripts_harvest_bkit_harvest', 'label': 'bkit-harvest.mjs', 'source_file': 'scripts/harvest/bkit-harvest.mjs'}
```

After `refresh` in the clone, `git status --short` was empty and `check` printed `[graph] docs/capabilities.md matches a rebuild at ee396a012.`

#### Result

CONFIRMED — the same sequence reproduces the same graph, and a fresh graph clears it.

### Cause 3: This branch's own code triggers the drift

#### Check

`git diff --name-only da492575e ee396a012 -- scripts/harvest`, then a replay in the scratch clone of `check` at the parent of `894d6a062` (a `dev` commit) and at `894d6a062`.

#### Evidence

The diff lists no file. The replay:

```text
[graph] docs/capabilities.md matches a rebuild at 17dbeff0b.
[graphify watch] Incremental: re-extracting 15 of 589 scanned files that changed since the last build.
[graph] DRIFT: docs/capabilities.md is not what this tree produces (diff above).
-    nscripts_harvest["harvest<br/>178 symbols · 4 files"]
+    nscripts_harvest["harvest<br/>177 symbols · 4 files"]
```

#### Result

REFUTED — one `dev` commit, without this branch's code, is enough.

### Cause 4: The open bug about two files that import each other

#### Check

Read the row `graph-check-and-check-at-disagree-on-mutual-imports` and compared its edge (`steps.ts` to `status.ts`) with the graph comparison.

#### Evidence

Seven edges are missing from the local graph. All are `indirect_call` edges from `planned-test-lock.integration.test.ts` and `review.integration.test.ts` to `bkit_core_engine_commands_workflow_runs_test_env`. None joins `steps.ts` and `status.ts`.

#### Result

REFUTED — that edge is present. The seven lost edges are test code, which the diagrams leave out; why the update drops them was not checked.

### Cause 5: The other stages named in the run row also failed

#### Check

Read the gate's stage output and the process ids in the report file names under `run-tests-1.log.reports`.

#### Evidence

```text
[bkit:gate:changed] failed: graph
```

Of the reports that carry this gate's process id (60418), only `stage-graph-60418.xml` holds a failure. The others come from ids 95770, 96806, 97749, 98510, 99225 and 99978. Ledger row: `gate-changed-test-leaks-outer-report-dir-into-nested-gate`.

#### Result

REFUTED — only the `graph` stage failed. That the other reports come from the gate's own tests is inferred from that row, not replayed.

### Cause 6: A different graphify release

#### Check

`graphify --version` against `GRAPHIFY_SPEC` in `scripts/graphify/bkit-graphify.sh`.

#### Evidence

`graphify 0.9.127` installed; `GRAPHIFY_SPEC="graphifyy[sql]==0.9.127"`.

#### Result

REFUTED — the releases match, and the same release gives the right chart in a clean build.
