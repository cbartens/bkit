Verdict: FAIL

<!-- verdict:end -->

# Design Spike

## Claims

Ordered by blast radius. Sources: `design-review-1.md` § PoC Approach and § Unknowns & Blockers, applied to `design-v1-draft.md`.

1. **C1 — GitHub applies the arriving job's `cancel-in-progress`, not the running job's.** When a job arrives in a job-level group with `cancel-in-progress: true` while a job of the same group runs with `false`, the running job is cancelled; when the arriving job has `false`, the running job keeps running whatever its own value was. Rests on it: D5, D8, Q6 safety (a running ship is never cancelled), Components 2 (`cancel-in-progress: ${{ needs.context.outputs.cancel == 'true' }}`). Review Unknown 1. `BLOCKED`
2. **C2 — The lane-verb table, checked in its stated order, gives every ship `cancel=true` and gives `cancel=true` only when it can tell no ship for the issue is in progress.** Rests on it: Components 3 (the five-row table), D5, D6 (fail closed), D8 (ships replace, never wait). Review PoC part 1, bullet 3; CRITICAL 3. `DISPROVEN`
3. **C3 — The probe call `gh run list --workflow bkit-cloud.yml --status in_progress --json databaseId,displayTitle`, with no `--limit`, returns every matching run.** Rests on it: Components 3 probe bullet ("The probe is one call"), D6, Trade-offs "Probe-driven cancel flag". Review PoC part 1 ("a full `--limit` page"); CRITICAL 3. `DISPROVEN`
4. **C4 — A run shows `in_progress` from the start of its `context` job until its agent job ends, and a run waiting on a workflow-level group does not.** Rests on it: Components 3 "Why `in_progress` is enough", Risks "The check is check-then-act". Review Unknown 4. `BLOCKED`
5. **C5 — A job skipped by `if:` neither evaluates nor joins its job-level concurrency group.** Rests on it: Components 2 (one byte-identical block on `run`, `opencode` and `codex`, two of which are always skipped). Review Unknown 2; CRITICAL 2. `BLOCKED`
6. **C6 — A job whose job-level group equals its own run's workflow-level group runs normally and is not cancelled as a deadlock.** Rests on it: Data Model job-level fallback `bkit-run-{run_id}`, Components 2 fallback, lane-verb rows 1 and 2. Review Unknown 3; CRITICAL 1. `BLOCKED`
7. **C7 — With the design's per-file ignore in `.github/actionlint.yaml`, actionlint 1.7.12 passes the filled `bkit-cloud.yml` carrying `queue: max`, and still fails the same key in any other workflow file.** Rests on it: D9, Data Model `.github/actionlint.yaml` row, Components 7 (verification), the consumer CI's actionlint step. Review PoC part 1, bullets 1-2; Unknown 6. `SETTLED`
8. **C8 — GitHub documents that group names are case-insensitive, that `queue: max` holds up to 100 pending runs in FIFO order and cancels the overflow, and that `queue: max` with `cancel-in-progress: true` is a validation error.** Rests on it: D2, D3 (lower-casing), D10, Success Criteria 1, Risks "GitHub runtime facts ... unproven". Review Unknown 5. `SETTLED`

## Method

All probes live in `docs/plans/202612/logs/397-bkit-cloud-concurrency/spike/`. They ran on the local macOS machine (node v24.22.0, actionlint 1.7.12 from Homebrew, gh 2.102.0) on 2026-12-17. GitHub calls were read-only.

1. **C1.** No probe ran. Settling it needs a GitHub-hosted run: a throwaway repository with a workflow whose job-level group is shared by two dispatches with different `cancel-in-progress` values. Creating a repository and running Actions there is outside the spike directory, and settled grill Q4 assigns live runs to the owner. The docs check in `c8-docs.sh` printed every `cancel-in-progress` line of the concurrency page to see whether the docs settle it.
2. **C2.** `c2-lane-table.mjs` encodes the design's Components 3 table literally, rows in the stated order, and runs six cases: a ship with the probe OK, failing and unreadable; a debug with a ship on the page; a debug with `gh` failing; a debug with a full page of 20 non-ship runs where the issue's ship is the 21st (oldest) in-progress run. It checks P1 (every ship gets `cancel=true`, D8) and P2 (no `cancel=true` while a ship for the issue is in progress, D6). Command: `cd docs/plans/202612/logs/397-bkit-cloud-concurrency/spike && node c2-lane-table.mjs`.
3. **C3.** `c3-gh-page.sh` prints the `--limit` help line, then counts rows from `gh run list --workflow <file> --json databaseId` without `--limit` and with `--limit 200`, for `bkit-cloud.yml` and `bkit-ci.yml`, plus `bkit-ci.yml --status completed` without `--limit`. No run was in progress (`gh run list --status in_progress ... -L 50` returned `[]`), so the page size is measured on completed runs. Command: `cd docs/plans/202612/logs/397-bkit-cloud-concurrency/spike && sh c3-gh-page.sh`.
4. **C4.** No probe ran. Settling it needs a live multi-job run to poll with `gh run list`. The read-only check `gh run list --status in_progress --json databaseId,workflowName,status,displayTitle -L 50` returned `[]`, so no run was available to observe. Starting one would spend CI minutes outside the spike's scope.
5. **C5.** No probe ran. Needs a GitHub-hosted run (see C1). The docs grep in `c8-docs.sh` searched both pages for `skipped`.
6. **C6.** No probe ran. Needs a GitHub-hosted run (see C1). The docs grep in `c8-docs.sh` searched both pages for `deadlock`.
7. **C7.** `c7-actionlint.sh` fills the template as the test does (`{{CLOUD_RUNNER}}` to `ubuntu-latest`, `{{NODE_VERSION}}` to `22`), swaps the workflow-level `cancel-in-progress` line for the design's `cancel-in-progress: false` plus `queue: max`, writes the design's exact ignore entry, and lints these layouts in `spike/c7-work/`: (f) unmodified filled file alone in a directory; (a) queued file alone, as the test at `workflow-templates.integration.test.ts:694-703` lays it out; (b) `.github/workflows/` plus `.github/actionlint.yaml`, no `.git`; (c1-c3) the same with `git init` and a second workflow `other.yml` carrying the same `queue: max`; (d) the file alone with `-config-file`; (d2) layout (b) with `-config-file`. Command: `sh docs/plans/202612/logs/397-bkit-cloud-concurrency/spike/c7-actionlint.sh` from the worktree root.
8. **C8.** `c8-docs.sh` fetches the live markdown of the GitHub concurrency page and the workflow-syntax page from `https://docs.github.com/api/article/body?pathname=...` into `spike/c8-work/` and greps them. A follow-up grep searched both for `fifo|first-in`. Command: `sh docs/plans/202612/logs/397-bkit-cloud-concurrency/spike/c8-docs.sh` from the worktree root.

The work directories `spike/c7-work/` (including its nested `.git`) and `spike/c8-work/` were deleted after capture. No dependency was installed.

## Evidence

**C1.** No runtime output. The concurrency page's only general `cancel-in-progress` rule (from `c8-docs.sh`):

```
13:To also cancel any currently running job or workflow in the same concurrency group, specify `cancel-in-progress: true`. To conditionally cancel currently running jobs or workflows in the same concurrency group, you can specify `cancel-in-progress` as an expression with any of the allowed expression contexts.
```

No line on either page says which run's value applies when the arriving and running values differ.

**C2.** `node c2-lane-table.mjs`:

```
ship, probe ok, nothing in flight -> row 5 lane=bkit-issue-363 cancel=true | P1(ship=>cancel)=ok P2(no cancel over in-flight ship)=ok
ship, gh run list fails -> row 3 lane=bkit-issue-363 cancel=false | P1(ship=>cancel)=VIOLATED P2(no cancel over in-flight ship)=ok
ship, gh output unreadable -> row 3 lane=bkit-issue-363 cancel=false | P1(ship=>cancel)=VIOLATED P2(no cancel over in-flight ship)=ok
debug, ship in flight on page -> row 4 lane=bkit-issue-363 cancel=false | P1(ship=>cancel)=ok P2(no cancel over in-flight ship)=ok
debug, gh fails -> row 3 lane=bkit-issue-363 cancel=false | P1(ship=>cancel)=ok P2(no cancel over in-flight ship)=ok
debug, full page of 20, ship for 363 is run #21 (off page) -> row 5 lane=bkit-issue-363 cancel=true | P1(ship=>cancel)=ok P2(no cancel over in-flight ship)=VIOLATED
violations=3
exit=1
```

**C3.** `sh c3-gh-page.sh`:

```
gh: gh version 2.102.0 (2026-09-30)
help line:   -L, --limit int         Maximum number of runs to fetch (default 20)
bkit-cloud.yml: no --limit -> 20 rows (exit 0); --limit 200 -> 129 rows (exit 0)
bkit-ci.yml: no --limit -> 20 rows (exit 0); --limit 200 -> 200 rows (exit 0)
bkit-ci.yml --status completed, no --limit -> 20 rows (exit 0)
exit=0
```

**C4.** `gh run list --status in_progress --json databaseId,workflowName,status,displayTitle -L 50`:

```
[]
exit=0
```

**C5.** The `deadlock / skipped` grep found no line about concurrency on either page. The concurrency page returned no match at all (`== concurrency: deadlock / skipped` followed directly by `== syntax: case`); the workflow-syntax hits are about branch filtering, schedules, caches, `needs` chains, `if:` and outputs (lines 154, 361, 424, 470, 1107, 1264, 1318, 1928).

**C6.** Same grep: no line on either page contains `deadlock`.

**C7.** `sh c7-actionlint.sh`:

```
workflow-level block lines changed:
101c101,102
<   cancel-in-progress: ${{ github.event.workflow_run.head_branch != 'dev' }}
---
>   cancel-in-progress: false
>   queue: max
== f baseline, no queue, test layout
$ actionlint -no-color bkit-cloud.yml
exit=0
== a queue, test layout, no config
$ actionlint -no-color bkit-cloud.yml
bkit-cloud.yml:102:3: unexpected key "queue" for "concurrency" section. expected one of "cancel-in-progress", "group" [syntax-check]
    |
102 |   queue: max
    |   ^~~~~~
exit=1
== b queue, repo layout + config, no .git
$ actionlint -no-color .github/workflows/bkit-cloud.yml
.github/workflows/bkit-cloud.yml:102:3: unexpected key "queue" for "concurrency" section. expected one of "cancel-in-progress", "group" [syntax-check]
    |
102 |   queue: max
    |   ^~~~~~
exit=1
== c1 queue, repo layout + config + .git, bkit-cloud.yml only
$ actionlint -no-color .github/workflows/bkit-cloud.yml
exit=0
== c2 same repo, other.yml with the same key
$ actionlint -no-color .github/workflows/other.yml
.github/workflows/other.yml:6:3: unexpected key "queue" for "concurrency" section. expected one of "cancel-in-progress", "group" [syntax-check]
  |
6 |   queue: max
  |   ^~~~~~
exit=1
== c3 same repo, no args (all workflows)
$ actionlint -no-color
.github/workflows/other.yml:6:3: unexpected key "queue" for "concurrency" section. expected one of "cancel-in-progress", "group" [syntax-check]
  |
6 |   queue: max
  |   ^~~~~~
exit=1
== d queue, test layout, -config-file
$ actionlint -no-color -config-file actionlint.yaml bkit-cloud.yml
bkit-cloud.yml:102:3: unexpected key "queue" for "concurrency" section. expected one of "cancel-in-progress", "group" [syntax-check]
    |
102 |   queue: max
    |   ^~~~~~
exit=1
== d2 queue, repo layout, no .git, -config-file
$ actionlint -no-color -config-file .github/actionlint.yaml .github/workflows/bkit-cloud.yml
exit=0
script-exit=0
```

**C8.** `sh c8-docs.sh` (concurrency page; the workflow-syntax page carries the same sentences at lines 945-953 and 1753-1761):

```
concurrency page http=200 bytes=9849
workflow-syntax page http=200 bytes=237931
== concurrency: case
24:> * The concurrency group name is case insensitive. For example, `prod` and `Prod` will be treated as the same concurrency group.
== concurrency: queue
11:This means that there can be at most one running job or workflow in a concurrency group at any time. When a concurrent job or workflow is queued, if another job or workflow using the same concurrency group in the repository is in progress, the queued job or workflow will be `pending`. By default, any existing `pending` job or workflow in the same concurrency group will be canceled and the new queued job or workflow will take its place.
15:To allow more than one `pending` job or workflow run to wait in the same concurrency group, use the optional `queue` property. The `queue` property accepts the following values:
17:* `single` (default): At most one job or workflow run can be `pending` in the concurrency group. When a new job or workflow run is queued, any existing `pending` job or workflow run in the same group is canceled and replaced.
18:* `max`: Up to 100 jobs or workflow runs can be `pending` in the concurrency group. When the queue is full, any additional jobs or workflow runs are canceled.
20:The combination of `queue: max` and `cancel-in-progress: true` is not allowed and will result in a workflow validation error.
```

Follow-up `grep -n -i 'fifo\|first-in'`:

```
c8-work/concurrency.md:25:> * Jobs or workflow runs in the same concurrency group are processed in first-in-first-out (FIFO) order according to the time each one started waiting on the concurrency group, not the time each workflow was dispatched. Since the actual start time of a job or run may vary, ordering is not guaranteed.
exit=0
```

## Design Impact

- **C2 invalidates the order of the Components 3 table and the claim in D8 and Components 3 that "Ships get `cancel=true` under the same rule".**
  - With the probe-failure row above the "Otherwise (ships included)" row, a ship whose `gh run list` fails or returns unreadable output gets `cancel=false`. It then waits in the lane's single pending slot while it holds `bkit-ship-global`. That is the dropped-ship path D8 rejects.
  - The evidence supports deciding phase `ship` first: `cancel=true`, with no probe. `bkit-ship-global` already rules out a second ship in flight, so the probe has nothing to protect.
  - The same run shows that a non-ship run gets `cancel=true` when the issue's ship sits beyond the probe's page. D6's "fail closed covers every error" does not reach that path. A row that answers `cancel=false` on a full page is needed (see C3).
- **C3 invalidates the probe call as written in Components 3.**
  - `gh` returns 20 rows when `--limit` is not given, newest first. This repo already has 129 `bkit-cloud.yml` runs in total.
  - With more than 20 `bkit-cloud.yml` runs in progress, a long-running ship drops off the page and the verb answers `cancel=true`: the Q6 hazard.
  - The evidence supports passing an explicit `--limit` and treating a page that comes back exactly full as "cannot tell", so `cancel=false`.
- **Not invalidating, but load-bearing for the build (C7).** The design's "probed clean" statement for the ignore holds only when actionlint can place the file under a repository root.
  - That needs either a `.git` directory (c1) or `-config-file` with the `.github/workflows/` path (d2).
  - The current test at `workflow-templates.integration.test.ts:694-703` writes the file alone into a temp directory. That layout fails with the ignore present (a, d).
  - The test must lay out `.github/workflows/bkit-cloud.yml` beside `.github/actionlint.yaml` and either `git init` or pass `-config-file`.
- **Not invalidating (C8).** The docs say "ordering is not guaranteed" for FIFO. Process Sketch "all wait in arrival order" and Success Criteria 1 "each runs in turn" should not promise strict arrival order.

## Unsettled

- **C1 (arriving vs running `cancel-in-progress`).**
  - Needs a GitHub-hosted run in a throwaway repository, run by the owner (Q4). Dispatch A with job-level `cancel=true`, then B with `cancel=false` on the same group, then C with `cancel=true`, and read the result with `gh run view`.
  - Risk: if GitHub uses the running job's value, D8 gives every ship `cancel=true`, so the next run for an issue would cancel its running ship between merge and bookkeeping. This is the worst case in the design, and no build test can reach it.
- **C4 (`in_progress` window).**
  - Needs a read-only `gh run list --status in_progress` poll during a live multi-job run, plus one poll while a run waits on a workflow-level group. No run was in progress during the spike.
  - Risk: if a ship run shows another status between its `context` job and its agent job, the probe misses it and a newer run for the issue cancels the ship.
- **C5 (skipped job and its group).**
  - Needs a GitHub-hosted run with two `if:`-skipped jobs that carry the same job-level group as the selected job.
  - Risk: a skipped sibling takes the selected job's pending slot or cancels it. CRITICAL 2's per-job keying (`needs.context.outputs.<agent> == 'true' && lane || per-job fallback`) removes the dependency on this answer.
- **C6 (job group equal to its own run's workflow group).**
  - Needs a GitHub-hosted run whose job-level group renders to the same string as its workflow-level group.
  - Risk: a dispatched non-ship run whose lane falls back to `bkit-run-{run_id}` (no issue id, verb missing in an older lockfile bkit, verb error) is cancelled or never starts. CRITICAL 1's distinct job-level prefix (for example `bkit-job-{run_id}`) removes the dependency on this answer.

## Verdict Reasoning

The verdict is `FAIL`, because two claims are `DISPROVEN`.

- **C2.** The lane table, run as written, gives a ship `cancel=false` when its probe fails (two `VIOLATED` P1 rows). It also gives a non-ship run `cancel=true` while the issue's ship is in progress beyond the probe's page (one `VIOLATED` P2 row).
- **C3.** The probe call without `--limit` returns 20 rows: `Maximum number of runs to fetch (default 20)`, measured 20 against 129 and 200.

Both failures sit in the lane verb's decision rule and its one `gh` call. The fixes stay inside the design's own mechanism (decide ships first; explicit `--limit` with a full page meaning "cannot tell"), so the workflow-level line and the job-level lane are not invalidated. Two claims are `SETTLED`:

- **C7.** The per-file actionlint ignore works, provided the file sits under a repository root.
- **C8.** The docs facts hold as the review quoted them, with the added "ordering is not guaranteed" caveat.

Four claims stay `BLOCKED` because only a GitHub-hosted run settles them, and Q4 gives that run to the owner: C1, C4, C5 and C6. C1 is the highest-risk unknown in the design. C5 and C6 stop mattering once CRITICAL 2 and CRITICAL 1 are applied.
