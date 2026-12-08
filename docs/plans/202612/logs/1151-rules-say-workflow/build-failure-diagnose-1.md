Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: the cause is pinned to the gate's base choice, and a re-run of `bkit ci slop --base=e3a11e71f` on the unchanged tree passes with 0 added findings.

## CI Run

NOT CHECKED: this failure is from the local gate `pnpm bkit:gate:static-unit-integration` (run-tests attempt 1, log `/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1151-rules-say-workflow/run-tests-1.log`). No remote CI run was requested, because the local evidence is enough.

## Prior Attempts Reviewed

None

## Prior Knowledge

- kn-32-slop-delta-scans-head-live-tree-against-a-clean-ba: `bkit ci slop` reports phantom `added` findings when its base and head trees differ in ways the change did not cause. Applied as the same class of failure. The mechanism here is on the base side (a stale `origin/dev`), not the head side (gitignored build output), so its fix (ignore globs) does not apply. See Hypothesis 3.
- Scar tissue: no reverted commits touch `.bkit/core/engine/commands/ci/ci.ts`, `.bkit/core/engine/commands/workflow/feature-base.ts` or the flagged test file. The search works: a repo-wide `--grep=revert` returns hits such as `73e6b09b3`. `a6dbcd3c5 fix(960-build-diffs-count): measure a feature's diff from where its own work starts, not from origin/dev` fixed the same stale-`origin/dev` class for build diff counts through `featureBase()`. `bkit ci slop` was never moved onto `featureBase()`.
- NOT CHECKED: web research was not needed. The cause is internal base selection, confirmed by a local re-run, so nothing external was searched.

## Related Issues

- #1148 — Local build quality check uses stale origin/dev as its base (OPEN) — https://github.com/cbartens/bkit/issues/1148
- #653 — Feature: Pre-push slop scan uses the same base as CI (CLOSED) — https://github.com/cbartens/bkit/issues/653

## Failures

One red stage: `pnpm bkit:slop:delta` (`bkit ci slop`) inside `bkit:gate:static`. Log lines 62-65:

```
[bkit-ci] base c177c65f7bd63ade2c6134b84b71551b15bd8f18 (c177c65f7bd63ade2c6134b84b71551b15bd8f18) vs working tree
[bkit-ci] added 5, resolved 4, worsened 0; net findings 1, net score 2.00
[bkit-ci] Net-new / worsened findings:
[bkit-ci]   added     .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176  structure.pass-through-wrappers  Found 1 pass-through wrapper
```

Typecheck, lint, Prettier, the table check and Vale all passed before it. Vale gave 3 warnings and 0 errors. The unit, bats, awake and integration stages never ran, because `bkit:gate:static` exited first, so their state is unknown. The four `ELIFECYCLE` lines are the same exit code passed up through the nested pnpm scripts, not separate failures.

## Root Cause

The finding is not caused by #1151. The mismatch between the gate's base and the branch's real starting point causes it.

- **Proximate cause:** `resolveBaseRef` (`.bkit/core/engine/commands/ci/ci.ts:105-115`) took `git merge-base HEAD origin/dev` = `c177c65f7`, because `bkit tests run` passed no `--base` and no `SLOP_BASE_REF`. `origin/dev` is 58 commits behind local `dev` at this branch's feature base `e3a11e71f`. One of those unpushed `dev` commits, `5baecce2e` (2026-12-01, `test(repo): guard tests and scripts against whole node_modules symlinks`), created `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts`. Its line 176, `isWholeNodeModulesLiteral`, is a one-line pass-through wrapper. Against `e3a11e71f` the same tree gives `added 0, resolved 0, worsened 0; net findings 0` (Hypothesis 2).
- **Design fragility:** the engine has two base resolvers. `featureBase()` (`.bkit/core/engine/commands/workflow/feature-base.ts:15`) handles a local `dev` that is ahead of `origin/dev`, and `bkit tests run --changed-since=feature-base` uses it. `resolveBaseRef` in `ci.ts` checks only `origin/dev` and `origin/main`. The build's gate calls (`bkit tests run`, `bkit tests changed`) hand neither the feature base nor the run-start commit to the slop gate. Open bug #1148 records this.
- **Contributing factors:** local `dev` is pushed in batches, so `origin/dev` stays stale for days. The run's own `status.jsonl` already records the correct base (`"baseCheck":{..."base":"e3a11e71f186d844e6fe08da2bb98715837e610a"...}`, status.jsonl line 350), but the slop gate does not read it.

## Rot Signals

reliability, architecture

- reliability: a feature branch's local gate goes red on code it never touched whenever local `dev` is ahead of `origin/dev`. Evidence: base `c177c65f7` vs feature base `e3a11e71f`, 58 commits apart.
- architecture: two separate base resolvers. `resolveBaseRef` in `.bkit/core/engine/commands/ci/ci.ts:105` knows only `origin/dev`, and `featureBase` in `.bkit/core/engine/commands/workflow/feature-base.ts:15` knows local `dev`. They disagree on the same branch.

## Recommended Remediation

1. Change none of this branch's files. #1151's diff adds 0 slop findings against its feature base. Editing `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176` here would pull an unrelated `dev` file into #1151 (`Scope discipline`). It would also break the gate's own instruction `ONLY fix net-new, NEVER the baseline` (log line 67), because that wrapper is baseline for this feature.
2. Re-run the failed gate with the feature base pinned, so the slop gate compares against where #1151's work starts. Export `SLOP_BASE_REF=e3a11e71f186d844e6fe08da2bb98715837e610a` in the environment of the `bkit tests run ... --workflow=build` call that re-runs `pnpm bkit:gate:static-unit-integration`. `slop()` reads it at `ci.ts:282`, and the gate inherits the caller's environment. This is the same manual workaround #1148 records for managed builds.
3. Because static failed first, the re-run is the first time this attempt runs unit, bats, awake and integration. Judge their results on their own.

## Out-of-Scope Recommendations

- `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/commands/workflow/tests-changed.ts`, `.bkit/core/engine/commands/ci/ci.ts`: fix #1148 so the build's gate calls pass a branch-local base as `SLOP_BASE_REF`. Note for that build: the latest `workflow-started` `parentSha` on this run is `1420d1476`, a later commit than the feature base `e3a11e71f`. A run-start base would hide slop that an earlier build run of the same feature added, so `featureBase()` may be the safer source.
- `.bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176`: the pass-through wrapper `isWholeNodeModulesLiteral` came from `dev` commit `5baecce2e`. It will likely fail the slop gate on the next `dev` push whose base resolves to `origin/dev` (Hypothesis 4, not run). Fix it in place on `dev`, outside #1151.
- `docs/failures.jsonl`: the caller should log the item above (and #1148 if it has no row yet) with `bkit ledgers append`. The caller limited this agent's writes to this diagnosis file, so no row was appended.

## Blast Radius

Localised

## Suggested Tests

- None for #1151. Its diff is not involved.
- For the #1148 fix, outside this branch: in a repo where local `dev` is N commits ahead of `origin/dev` and the feature branch is cut from local `dev`, check that `bkit tests run --file=... --workflow=build` runs `bkit ci slop` against the feature base (not `merge-base HEAD origin/dev`). Also check that a finding added only in the unpushed `dev` range does not fail the feature's gate.

## Verification Commands

```bash
cd "/Users/christian/Documents/GitHub/bkit/.worktrees/1151-rules-say-workflow"
pnpm exec bkit ci slop --base=e3a11e71f186d844e6fe08da2bb98715837e610a   # expect: added 0 ... passed: true
SLOP_BASE_REF=e3a11e71f186d844e6fe08da2bb98715837e610a pnpm bkit:gate:static-unit-integration   # or the same env on the workflow's `bkit tests run` re-run
```

## Hypotheses

### Hypothesis 1: #1151's changes introduced the `structure.pass-through-wrappers` finding

#### Reason

The gate reports the finding as `added`, which reads as "this change added it".

#### Act

`git diff --stat e3a11e71f..HEAD -- .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts`; `git diff --stat HEAD -- <same file>`; `git cat-file -e c177c65f7:<same file>`; `git log c177c65f7..e3a11e71f -- <same file>`.

#### Observe

Both diffs print nothing for the file. `file absent at c177`. The only commit touching it in the range: `5baecce2e 2026-12-01 test(repo): guard tests and scripts against whole node_modules symlinks`, which is on local `dev` (`e3a1 on local dev`) and before this branch's feature base. Line 176 is `function isWholeNodeModulesLiteral(expr: string): boolean {`, a one-line wrapper around a regex `.test`.

#### Result

REFUTED — the file came from `dev` commit `5baecce2e`, which sits between the gate's base and this branch's feature base; #1151 never touches it.

### Hypothesis 2: the slop gate compared against a stale `origin/dev` merge-base, so unpushed local `dev` work counted as this branch's change

#### Reason

The log names base `c177c65f7`, not the feature base `e3a11e71f`. `resolveBaseRef` (`.bkit/core/engine/commands/ci/ci.ts:105-115`) uses `--base`, else `$SLOP_BASE_REF`, else `git merge-base HEAD origin/dev`; it never looks at local `dev`.

#### Act

`git merge-base HEAD origin/dev`; `git merge-base HEAD dev`; `git log --oneline c177c65f7..e3a11e71f | wc -l`; then the probe `pnpm exec bkit ci slop --base=e3a11e71f` on the unchanged worktree.

#### Observe

```
c177c65f7bd63ade2c6134b84b71551b15bd8f18   (merge-base HEAD origin/dev)
e3a11e71f186d844e6fe08da2bb98715837e610a   (merge-base HEAD dev)
      58                                   (commits c177c65f7..e3a11e71f)
[bkit-ci] base e3a11e71f186d844e6fe08da2bb98715837e610a (e3a11e71f) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
```

#### Result

CONFIRMED — against the feature base the branch adds zero slop findings; the red gate is caused only by the 58 unpushed `dev` commits that the stale `origin/dev` base pulls into the comparison. Tracked as open #1148.

### Hypothesis 3: a head-side phantom (untracked or gitignored file in the live tree), as in kn-32

#### Reason

kn-32 records `bkit ci slop` reporting phantom `added` findings when the live tree holds files the clean base worktree lacks.

#### Act

`git status --short` and the commit history of the flagged path.

#### Observe

`git status --short` lists only `M docs/plans/202612/logs/1151-rules-say-workflow/status.jsonl` and this diagnosis file. The flagged path is tracked and committed in `5baecce2e`.

#### Result

REFUTED — the file is tracked and committed, so the mismatch is on the base side (stale `origin/dev`), not the head side.

### Hypothesis 4: the same finding is real slop on local `dev` and will fail `dev`'s own push gate

#### Reason

`5baecce2e` added the wrapper on `dev`; `origin/dev` still sits at `c177c65f7`, so a `dev` push whose pre-push base resolves to `origin/dev` (`.husky/pre-push:373-390`) would compare the same range.

#### Act

Untested: no `dev` checkout was created (the caller limits changes to the diagnosis file). Inferred from Hypothesis 2: base `c177c65f7` vs this tree gives +1, and this tree vs `e3a11e71f` gives 0.

#### Observe

```
[bkit-ci]   added     .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts:176  structure.pass-through-wrappers  Found 1 pass-through wrapper
```

#### Result

INCONCLUSIVE — very likely, since slop deltas are not strictly additive, but not run against `dev` tip `976b8071b`; whoever owns `5baecce2e` should check it before pushing `dev`.
