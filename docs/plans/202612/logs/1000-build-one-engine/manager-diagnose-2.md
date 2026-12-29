Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: the conflict is pinned to one hunk in each of two files. A scratch copy of the resolved merge passes the no-flag `instructions.ts` check, the three clause test files and `tsc --noEmit`, so no soak loop is needed.

## CI Run

NOT CHECKED: this is a local Step 2 Worktree Setup failure (a rebase onto local `dev`), and no CI run is involved.

## Prior Attempts Reviewed

None for this failure. No `Repeat tests` were supplied. Episode 1 (`manager-diagnose-1.md`) diagnosed a different failure: startup and resume picking different runs. That is unrelated to this rebase conflict. The only earlier attempt on this conflict is the engine's own automatic `bkit branches rebase`. It refused `.bkit/instructions.md` by design and aborted (decision `467-refused-rebase-aborted-in-command`). The remediation below does not re-run it.

## Prior Knowledge

- 799-ship-step4-merges-origin-dev-locally-never-server-side-or-rebase: Ship integrates `dev` with a local `bkit branches sync --merge`, never a rebase — applied as the precedent and the engine command for route (b).
- ship-initial-target-resolution-belongs-to-branches-sync: `--target` pins a supplied ref before fetching — applied by passing the full `dev` SHA `d9257a7265c4eef407f9e925eef334d73577b77b`, so the merge never drifts to `origin/dev`.
- 467-refused-rebase-aborted-in-command: `branches rebase` aborts a refused rebase itself — applied: the refusal is designed behaviour, not an engine bug.
- de-17-bar-169-tiered-rebase-conflict-auto-recovery: mechanical conflicts self-heal, and judgement conflicts go to review — applied: `.bkit/instructions.md` is a hand-authored store and correctly needs a hand resolution.
- renumbering-a-workflow-leaves-instructions-md-local-entries-stale: `pnpm instructions:sync` refreshes a reworded local entry but leaves a deleted line as a finding — applied: the hand resolution has to drop the deleted pause lines from the bkit-build local-entries block itself.
- instructions-store-clause-text-and-local-entries-need-hand-edits: the store's text has to move with the workflow line — applied: the `**Plan:**` local entry takes `dev`'s `bkit.workflows.plan.tasks` wording, matching the merged `bkit-build.md`.
- 1028-word-ceiling-remerge-of-a-squash-landed-raise-is-an-accepted-limit: a merge can count a landed ceiling raise twice — applied as a verification item (`scripts/gate/bkit-text-ceiling.json` merges cleanly, but `dev` `53e495d82` raised a limit).
- Reverted-commit scan: `git log dev --since=2026-09-01 -i --grep=revert` on `.bkit/instructions.md`, `worktrees.ts` and `branches.ts` found `ca85faeab` and `df4f13746`. Neither concerns rebase or merge handling, so no scar matches. The repository is not shallow.
- Web research not triggered: the failure is local, and the git behaviour it depends on (git 2.56.0) was probed directly in scratch repos.

## Related Issues

NOT CHECKED: no tracker calls in this diagnosis. Q117 is the manager's record and was not found in local logs (`git grep -F Q117 -- docs/plans/202612/` printed nothing).

## Failures

1. `bkit worktrees setup --workflow=build --fid=1000-build-one-engine --month=202612 --detect` exited 3. Its resume rebase (`git rebase --rebase-merges dev`, `worktrees.ts:2373`) stopped at commit 14/40, `ac8cc432f`.
2. `bkit branches rebase` auto-resolved `.bkit/version`, `DETAILS.md` and `docs/capabilities.md` (twice, at two stops). It then refused `.bkit/instructions.md` and aborted. The branch is back at `dfe930a0c`: 38 ahead of local `dev` `d9257a726` (37 commits plus the merge `832fe6d3e`) and 49 behind. Merge base: `fec1fc31e`.

Relationship: one cause. Both sides edited the same high-churn files. Under a rebase, every branch commit touching them replays against the new `dev` and can stop there. `.bkit/instructions.md` is the one stop the engine is not allowed to settle.

## Root Cause

**Proximate cause.** In the bkit-build local-entries block of `.bkit/instructions.md` (the `#### bkit-build` text block), both sides edited neighbouring lines:

- The branch deleted the Step 9 pause lines (`**If** exit 1 **or** \`VERIFY_FIXED\` = 0:` through the `HOLISTIC_FIXED` `Go to **Decision Pause**.`). The deletion came from `d66e69f4d` (41+/98-) and the other carrier edits in `415836003` and `4fd706939`. The merged `bkit-build.md` holds neither line (`VERIFY_FIXED=0 HOLISTIC_FIXED=0`).
- `dev` `9324981b4` renamed the key on the very next line, `**Plan:** … (\`bkit.workflows.tasks\`)` → `(\`bkit.workflows.plan.tasks\`)`.

Each line was changed by only one side, but the changes touch, so git reports a content conflict. `branches rebase` settles only ledgers, lockfiles, registers, embed docs, the install record and the feature's own plan files. It refuses this file by design.

**Design fragility.** On every resume, `worktrees setup` rebases the whole branch (`git rebase --rebase-merges`, `worktrees.ts:2373`). A long build (37 commits) that touches `.bkit/instructions.md`, `.bkit/version`, `DETAILS.md`, `docs/capabilities.md` and `docs/testing.md` then replays each of its 4 commits that touch them against a `dev` that changed the same files 49 commits later. A second fragility was found by probe (Hypothesis 4): once the branch holds a merge of `dev`, the resume rebase leaves it alone only while `dev` stays at that merge's tip. If `dev` moves, the rebase redoes the merge and its hand resolution is lost.

**Contributing factors.** `dev` `9324981b4` (settings layout move) touched 19 of the files this branch also edits. `b5a6d778a`, `3ff2092bc` and `abf000cb2` grew the store (+64, +3, +46 lines) but merge cleanly. On the merge route, the only conflict they cause is in `docs/testing.md`: `9324981b4` renamed `workflows.worktree.copy` → `workflows.worktrees.copy` in the `settings.test.ts` row, next to two rows the branch reworded.

## Rot Signals

reliability

- reliability — `worktrees.ts:2373` runs `git rebase --rebase-merges {onto}` on every resume. With a hand-resolved `dev` merge on the branch, any later `dev` commit makes the rebase redo that merge and stop on the same conflict again. Probe 3: `Could not apply bcf5c56... onto # M2` after an empty `D3` landed on `dev`.

## Recommended Remediation

**Chosen route: (b), one merge of local `dev` into `feat/1000-build-one-engine`, run through the engine's `bkit branches sync --merge --target`.** Decided at Decision order step 3, with step 2 as a pointer. Step 2: decision `799-ship-step4-merges-origin-dev-locally-never-server-side-or-rebase` makes a local `branches sync --merge` the integration route, and this branch already carries a hand `dev` merge (`832fe6d3e`, 2026-12-21 17:48). That merge was followed a minute later by a clean `worktree-setup` commit `4ac056bb3`, with no rebase entry in the branch reflog. Step 3: the repo code settles it. `branches.ts:2385` `mergeDev` (policy `full`) auto-resolves `.bkit/version`, `DETAILS.md` and `docs/capabilities.md`, leaves the rest for a hand fix (exit 24), commits the merge on a re-run and then runs `pnpm bkit:generate`. Probe 1 shows that once the branch holds a merge of the current `dev`, setup's resume rebase (`git rebase --rebase-merges dev`) leaves HEAD where it is and exits 0. Step 5 also favours (b): one stop with two hand hunks. Route (a) needs up to 4 replay stops, three separate intermediate resolutions of `.bkit/instructions.md`, two of `docs/testing.md`, and hand resolution of the three generated files, because `branches rebase` aborts as soon as it meets `.bkit/instructions.md`. None of route (a)'s intermediate states can be checked, and the build squash-lands, so they add no value.

**Conflicting files under route (b)** (`git merge-tree --write-tree --name-only dev HEAD` → tree `41d6d2efd4e25fe443d4bf1e12a22aae346bd07e`, exit 1):

<!-- prettier-ignore -->
| File | Hunks | Who resolves |
| --- | --- | --- |
| `.bkit/version` | 5 | engine (`record`) |
| `DETAILS.md` | 2 | engine (`embed`) |
| `docs/capabilities.md` | 5 | engine (`register`, then rebuilt) |
| `.bkit/instructions.md` | 1 (merged-file lines 11064-11077) | `@bkit-ship-conflict-resolve` |
| `docs/testing.md` | 1 (merged-file lines 1012-1020) | `@bkit-ship-conflict-resolve` |

**Ordered fix steps** (all in `/Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine`; no rebase, no push):

1. Manager or worker: confirm local `dev` is still `d9257a7265c4eef407f9e925eef334d73577b77b` (`git rev-parse dev`) and that no rebase or merge is in progress. Then start the merge:
   ```bash
   node_modules/.bin/bkit branches sync --merge --fid=1000-build-one-engine --file=docs/plans/202612/logs/1000-build-one-engine/status.jsonl --target=d9257a7265c4eef407f9e925eef334d73577b77b --sentinel=docs/plans/202612/logs/1000-build-one-engine/.rebase-failed
   ```
   Expected: exit 24, `outcome: pending`, `pending: [".bkit/instructions.md", "docs/testing.md"]`, `resolved` = version/DETAILS/capabilities. It first commits the uncommitted run files (`status.jsonl`, `build-error.md`, `rebase-resolve-log.md`, this report) as `chore(1000-build-one-engine): carry uncommitted work before merging …`. It needs `git fetch origin dev` to succeed (exit on fetch failure → retry). Any other exit → the merge was aborted → Failure Path.
2. Subagent `@bkit-ship-conflict-resolve`, invoked as in ship Step 4 sub-step 2. Its Read list should be `build-input-2.md`, the plan and `status.jsonl` in place of `ship-input-{RUN}.md`. Its Context must state that each conflicted line was changed by one side only, so both hunks fit its `Non-overlapping … edits` class and not `same line edited on both sides`. Without that context, step 7 of the prompt can classify these as refused, because deleting lines is not in its "additive" wording. Exact resolutions:
   - `.bkit/instructions.md`: replace the whole hunk with `dev`'s single `**Plan:** … (\`bkit.workflows.plan.tasks\`). One group runs per Steps 7-9 pass. …` line, the hunk's `dev`-side line 11074. Drop the nine `VERIFY_FIXED` / `HOLISTIC_FIXED` pause lines: the branch deleted them, and the merged `bkit-build.md` has none. The `**Plan:**` line matches the merged `bkit-build.md` source line word for word, apart from the list marker.
   - `docs/testing.md`: keep the branch's (`HEAD`) three rows, and in the first row (`settings.test.ts` …) apply `dev`'s one change, `` `workflows.worktree.copy` `` → `` `workflows.worktrees.copy` ``. Row check: `dev` changed only row 1, and the branch changed only rows 2 and 3.
   - `git add .bkit/instructions.md docs/testing.md`.
   - Before re-running the resolver, run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (no flags; it writes nothing). It must exit 0 with no output. The rules require this before any `instructions:sync --write`, and `bkit:generate` runs one.
   - Re-run the prompt's resolver block (`branches sync --merge --target="d9257a7265c4eef407f9e925eef334d73577b77b" --file=… --sentinel=…`) until it prints `MERGE_COMPLETE`. That commits the merge and runs `pnpm bkit:generate`.
   - Run its verify gate `pnpm bkit:gate:install-static-unit-build` (exit 81 → wait, re-run).
3. Manager: run the Verification Commands below. The clause tests and `bkit check` are not part of the subagent's gate.
4. Worker: re-run Step 2 sub-step 2 (`"{BKIT}" worktrees setup --workflow=build --fid=1000-build-one-engine --month=202612 --detect`) right away, while `git rev-parse dev` still prints `d9257a726…`. Expected: exit 0, HEAD unchanged by the resume rebase. **If** `dev` has moved → repeat step 1 with the new `dev` SHA as `--target` before re-running setup. Only the new delta merges, and otherwise setup redoes the merge and stops again (Hypothesis 4).
5. Worker: continue at Step 2 sub-step 3. Step 3's `branches sync --merge-docs` finds nothing behind, because `origin/dev` is an ancestor of `dev`.

**Generated files to regenerate after the resolution.** `pnpm bkit:generate` (`package.json`) rebuilds all of them, and step 2's resolver re-run calls it automatically after the merge commit:

<!-- prettier-ignore -->
| Generated output | Command inside `bkit:generate` |
| --- | --- |
| `dist/**` | `pnpm build` (`tsc && chmod +x dist/cli.js`) |
| `.bkit/cli.md`, `.bkit/core/.bkit/cli.md` | `pnpm cli:sync` |
| `.bkit/instructions.md` generated `- carriers:` lines and local-entry line numbers | `pnpm instructions:sync`. The scratch probe's no-flag check was clean, so expect no change. |
| Rendered mirrors: `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/` (skills, plugins), `.bkit/workflows.md`, `.bkit/prompts.md`, `.bkit/providers.md`, `.bkit/README.md`, `docs/templates/`, and the install record `.bkit/version` | `pnpm bkit upgrade` |
| `.bkit/core/engine/render/__snapshots__/*.txt` (e.g. `bkit-build.none.txt`) | `vitest run .bkit/core/engine/render -u` |
| `docs/capabilities.md` (and the `DETAILS.md` block that embeds it) | `pnpm bkit:graph:refresh` (graphify is installed at `/Users/christian/.local/bin/graphify`), plus the engine's `rebuildRegisters` |

**Q117 fix 3: a plan revision is enough. No code or test change is needed.** The merge brings in all of `9324981b4` cleanly: the `bkit.workflows.tasks` → `bkit.workflows.plan.tasks` rename, the `BKIT_LAYOUT_MOVES` upgrade migration in `install/modules/core.ts`, `bkit-build.md` and its mirrors and snapshot, and `workflow-shape.test.ts`. In the merged tree, `bkit-build.md`, `.claude/commands/bkit-build.md`, `bkit-build.none.txt` and `workflow-shape.test.ts` each hold zero old-key and 9/9/9/2 new-key hits. Old-key hits in the merged tree match `dev` file for file, except one: `.bkit/instructions.md` has 7 against `dev`'s 6. The extra hit is the conflict hunk's `HEAD` line, which the resolution above removes. The branch's engine diff (`git diff fec1fc31e HEAD -- '.bkit/core/engine/**/*.ts'`) adds no line that reads a settings key (0 matches for settings or task-cap names; the control search for `loop` found 168), so nothing on the branch reads the old key after the merge. The plan revision: `docs/plans/202612/1000-build-one-engine-plan.md:28` `**Plan caps (\`bkit.workflows.tasks\`):**` → `bkit.workflows.plan.tasks`. The same merge also moves `workflows.worktree` → `workflows.worktrees`, which the `docs/testing.md` resolution covers.

## Out-of-Scope Recommendations

- `.bkit/core/engine/commands/workflow/worktrees.ts:2373`: when HEAD already contains `onto`, or the branch carries a `dev` merge, skip the resume rebase or keep the branch's merges, so a later `dev` commit does not redo a hand-resolved merge (Hypothesis 4). Not a work target of this build.
- `.bkit/core/prompts/bkit-ship-conflict-resolve.md:86-96`: the `Allowed resolutions` list says "additive". A hunk where one side deletes lines and the other rewords a neighbouring line is mechanical, but the prompt can refuse it. Name "each line changed by one side only (checked against the merge base)" as allowed. Out of scope here.
- `docs/failures.jsonl`: the caller should record the `worktrees.ts:2373` redo-merge fragility with `bkit ledgers append`. This diagnosis wrote no ledger row.

## Blast Radius

- Branch history: one merge commit, a carry commit and generated-output commits are added, and no commits are rewritten. Compatible. The build squash-lands, and the run journal's commit references stay valid because nothing is rebased.
- Step 2 resume rebase (`worktrees.ts:2373`): compatible while `dev` stays at the merge target (Probe 1, exit 0, HEAD unchanged). It breaks again if `dev` moves first (Probe 3). This is handled by fix step 4's re-merge rule.
- Step 3 `branches sync --merge-docs`: compatible (basePath A, nothing behind).
- Generated surfaces (`dist/`, mirrors, snapshots, `docs/capabilities.md`, `DETAILS.md`, `.bkit/version`, `.bkit/cli.md`): regenerated by `bkit:generate`. Compatible once `bkit check` and `bkit:graph:check` pass.
- `.bkit/version` re-pin with the merge: routine. The owner's standing rule allows it to be committed with a `dev` merge.
- `scripts/gate/bkit-text-ceiling.json` (a gate file): merges cleanly and is not edited by this fix. **If** `pnpm bkit:text:ceiling check` fails after the merge → any `update` that raises a limit is the owner's to run. `lower` is the engine route for a conflict on the ceiling record.
- No sensitive file is hand-edited by this fix. `.agents/rules.md` and the guardrail hooks change only through `dev`'s own already-landed commits, which merge cleanly.

## Suggested Tests

- No new test is needed for this unstick. The existing clause tests (`instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`) and the no-flag check cover the resolution. The negative control in Hypothesis 5 shows the check fails on the unresolved store.
- Out of scope, for the `worktrees.ts` follow-up: an integration test that builds a feature branch with a resolved `dev` merge, advances `dev` by one commit and runs `worktrees setup` on resume. Assert that it does not stop on the already-resolved conflict.

## Verification Commands

```bash
cd /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
git merge-base --is-ancestor d9257a7265c4eef407f9e925eef334d73577b77b HEAD && git rev-list --count HEAD..dev   # must print 0
git diff --name-only --diff-filter=U                                                                           # must print nothing
git grep -n -E '^(<<<<<<<|=======|>>>>>>>)( |$)' -- .bkit/instructions.md docs/testing.md                       # must print nothing
pnpm exec tsx .bkit/core/engine/tools/instructions.ts                                                          # no flags: exit 0, no output
TMPDIR=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/ pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts
pnpm typecheck
pnpm bkit check
pnpm bkit:graph:check
pnpm bkit:text:ceiling check
git status --porcelain                                                                                         # clean after bkit:generate committed its output
git grep -c -F 'workflows.tasks' HEAD -- . ':!docs/plans/**'; git grep -c -F 'workflows.tasks' dev -- . ':!docs/plans/**'   # per-file counts equal
```

Then re-run Step 2 sub-step 2 and require exit 0 with `git rev-parse HEAD` unchanged by the resume rebase.

## Hypotheses

### Hypothesis 1: The refusal is designed behaviour: both sides edited neighbouring lines of the hand-authored store.

#### Reason

`branches rebase` refused `.bkit/instructions.md` as "not an append-only ledger, a recognised lockfile, a generated register, a doc embedding one, the install record or a plan file of this feature's own branch". The store is hand-authored.

#### Act

`git merge-tree --write-tree --name-only dev HEAD`, then read the conflict hunk in tree `41d6d2ef…`. Counted the pause and plan lines in `bkit-build.md` and `.bkit/instructions.md` on the base `fec1fc31e`, on `dev`, on `HEAD` and on the merged tree.

#### Observe

```text
11064: <<<<<<< dev
11065: **If** exit 1 **or** `VERIFY_FIXED` = 0:
...
11074: **Plan:** ... per group (`bkit.workflows.plan.tasks`). One group runs per Steps 7-9 pass. ...
11075: =======
11076: **Plan:** ... per group (`bkit.workflows.tasks`). One group runs per Steps 7-9 pass. ...
11077: >>>>>>> HEAD
fec1fc31e: VERIFY_FIXED=1 HOLISTIC_FIXED=1 planLine=0
dev: VERIFY_FIXED=1 HOLISTIC_FIXED=1 planLine=1
HEAD: VERIFY_FIXED=0 HOLISTIC_FIXED=0 planLine=0
41d6d2efd: VERIFY_FIXED=0 HOLISTIC_FIXED=0 planLine=1
```

#### Result

CONFIRMED — the branch deleted the pause lines, and `dev` reworded the next line. Neither edit overlaps the other, but they touch, and the resolver correctly refuses a hand-authored store.

### Hypothesis 2: Route (a), a hand rebase, is smaller than one merge.

#### Reason

The manager offered a hand `git rebase dev` with per-commit conflict resolution.

#### Act

Counted the branch commits that touch each conflicting file, and read the earlier rebase log.

#### Observe

```text
.bkit/instructions.md: 3 branch commits
.bkit/version: 4 branch commits
DETAILS.md: 2 branch commits
docs/capabilities.md: 3 branch commits
docs/testing.md: 2 branch commits
union of commits touching any:
       4
Rebasing (14/40)... error: could not apply ac8cc432f... chore(1000-build-one-engine): plan-execute group 1 attempt 1
```

#### Result

REFUTED — route (a) has up to 4 stops and three intermediate store resolutions that cannot be checked, plus hand-resolved generated files. Route (b) has one stop with two hand hunks.

### Hypothesis 3: After a merge of the current `dev`, setup's resume rebase (`git rebase --rebase-merges dev`) does nothing.

#### Reason

`worktrees.ts:2373` always rebases on resume. A merge only helps if that rebase keeps it. The `--detect` flag is runtime-worktree detection (`worktrees.ts:1967-1969`), not a behind check, so the rebase is the only behind check.

#### Act

In scratch repos under `/private/tmp/claude-501/s/146131903725/scratchpad/` with git 2.56.0, made Probe 1 (one `dev` merge) and Probe 2 (an older `dev` merge, more feature commits, then a merge of the current `dev`). Ran `git rebase --rebase-merges dev` in each. Also read the real branch reflog around `832fe6d3e`.

#### Observe

```text
--- rebase --rebase-merges dev
Rebasing (1/7)...Rebasing (7/7)Successfully rebased and updated refs/heads/feat.
exit 0
before bcf5c5683c7767a4fb660abcf425c2c483fcacc1
after bcf5c5683c7767a4fb660abcf425c2c483fcacc1
832fe6d3e feat/1000-build-one-engine@{2026-12-21 17:48:01 +1000}: merge dev: Merge made by the 'ort' strategy.
4ac056bb3 feat/1000-build-one-engine@{2026-12-21 17:49:01 +1000}: commit: chore(1000-build-one-engine): worktree-setup bkit [skip ci]
```

#### Result

CONFIRMED — HEAD is unchanged and the exit is 0. The real branch already went through setup once after a hand `dev` merge.

### Hypothesis 4: If `dev` moves after the merge, the resume rebase redoes the merge and stops again.

#### Reason

Parallel builds land on local `dev`, so `dev` can move between the merge and the Step 2 re-run.

#### Act

In Probe 2, added an empty commit `D3` to `dev` with `git commit-tree`, then ran `git rebase --rebase-merges dev`.

#### Observe

```text
exit nonzero
UU f.txt
Auto-merging f.txt
CONFLICT (content): Merge conflict in f.txt
Could not apply bcf5c56... onto # M2
moved: no
```

#### Result

CONFIRMED — the hand resolution is lost when `dev` moves. Fix step 4 re-runs setup immediately and re-merges the new `dev` tip if it moved. This is logged as the `reliability` rot signal.

### Hypothesis 5: The resolved merge passes the no-flag instructions check, the clause tests and the typecheck.

#### Reason

The proof the manager asked for: `instructions.ts` with no flags plus the clause tests that `docs/testing.md` names (`instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `docs/testing.md:1026-1028`).

#### Act

On HEAD: ran the no-flag check, and the tree stayed unchanged. In scratch, exported tree `41d6d2ef…`, took `dev`'s copies of the three generated files, applied the two hand resolutions above, and symlinked the worktree's `node_modules`. Ran the check, a negative control with the unresolved store, the three test files (`TMPDIR=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/`) and `tsc --noEmit -p .`.

#### Observe

```text
HEAD: exit 0 (0 lines of output); tree unchanged
resolved scratch: exit 0 (0 bytes of output)
neg exit 1
[bkit-instructions] .bkit/instructions.md bkit-build: local entry no longer in the file: <<<<<<< dev
 Test Files  3 passed (3)
      Tests  216 passed (216)
tsc --noEmit: exit 0
```

#### Result

CONFIRMED — the resolution is consistent with the merged sources. The scratch copy used `dev`'s generated files, not the engine's merged ones, so `bkit check`, `bkit:graph:check` and the full gate stay with the remediator.

### Hypothesis 6: After the merge, branch code still reads the old `bkit.workflows.tasks` key (Q117 fix 3).

#### Reason

`dev` `9324981b4` renamed the key, added a migration and touched 19 files this branch also edits.

#### Act

Ran a fixed-string `git grep -c -F 'workflows.tasks'` on `dev` and on the merged tree, after a known-hit check on HEAD, because the first `-E '\b'` search returned empty. Counted keys in the merged `bkit-build.md`, its mirror, its snapshot and `workflow-shape.test.ts`. Searched the branch's engine diff for added settings reads.

#### Observe

```text
dev:     .bkit/instructions.md:6  (other files equal)
merged:  .bkit/instructions.md:7  (other files equal)
.bkit/core/workflows/bkit-build.md old=0 new=9
.bkit/core/engine/audits/workflows/workflow-shape.test.ts old=0 new=2
settings-read '+' lines in branch engine diff: 0   (control: '+' lines mentioning loop: 168)
docs/plans/202612/1000-build-one-engine-plan.md:28:**Plan caps (`bkit.workflows.tasks`):** 5 tasks and 25 `TEST FIRST` tests per group; ...
```

#### Result

REFUTED — the only extra old-key line is the conflict hunk's `HEAD` side, which the resolution removes. Fix 3 needs only the plan revision of line 28.
