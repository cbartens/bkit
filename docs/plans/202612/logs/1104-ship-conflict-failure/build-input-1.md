## Session Prompt — this run's, newer than everything below

/bkit-build #1104 publish=false

## Issue description — oldest

### Failing test or CI run

none yet

### What happened

When `@bkit-ship-conflict-resolve` returns `Verdict: FAIL` in `/bkit-ship` Step 4 (a conflict it must not resolve by itself), the run goes to the Failure Path and no handover is written.

The handover depends on a marker file, `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed`. `bkit workflows fail` reports `handoverNeeded: true` only when that file exists, when `--max-exceeded` is passed, or when a debug run is in `SOAK` mode. On this path the file never exists:

1. Step 4 sub-step 1 runs `bkit branches sync --merge ... --sentinel=".../.rebase-failed"`. The command deletes the marker at its start and writes it only when the merge outcome is `refused`.
2. Conflicts that need the subagent come back as exit 24 with outcome `pending`. No marker is written.
3. The subagent re-runs `bkit branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}"` with no `--sentinel` flag, so a refusal during its run writes no marker either.
4. On `FAIL` the prompt says "Leave the `.rebase-failed` sentinel file in place", but there is no file to leave.
5. Step 4 sub-step 2.3 routes `Else` to "**Failure Path** (non-mechanical conflict → handover)". The Failure Path passes `--max-exceeded` only after a `counters route` exit 1, so `handoverNeeded` is `false` and `@bkit-debug-abort-handover` is not invoked.

### What should happen

A ship that stops on a conflict the subagent refused ends with `ship-handover.md`, as the route text in `bkit-ship.md` and `.bkit/core/.bkit/workflows.md` § Failure Path say.

### Steps to reproduce

1. Take a feature branch behind `origin/dev` with a conflict in a source file that `bkit-ship-conflict-resolve` classifies under `Refused resolutions`.
2. Run `/bkit-ship` on it. Step 4 sub-step 1 exits 24 and the subagent sets `Verdict: FAIL`.
3. Read the output of `bkit workflows fail`: `sentinels` is empty and `handoverNeeded` is `false`. No `ship-handover.md` exists in the logs folder.

A unit-level reproduction: call the merge path of `bkit branches sync --merge --sentinel=...` with a conflict that returns outcome `pending`, then `bkit workflows fail --token=...` without `--max-exceeded`, and assert `handoverNeeded`.

### How often

Every ship where the conflict subagent returns `FAIL`. A ship where the engine's first merge call refuses outright still writes the marker and gets its handover.

### Affected area

`/bkit-ship` Step 4 (Integrate) and the Failure Path handover.

### Evidence

Read from the code on `dev` at `c2da8b845`, not observed in a run:

- `.bkit/core/engine/commands/workflow/branches.ts:2693`: the marker is removed when `--merge` starts.
- `.bkit/core/engine/commands/workflow/branches.ts:2791-2795`: the marker is written only when `m.outcome === "refused"`.
- `.bkit/core/engine/commands/workflow/branches.ts:2435`: hand-resolve conflicts return outcome `pending`.
- `.bkit/core/engine/commands/workflow/workflows.ts:649-651`: `handoverNeeded` = token and (`--max-exceeded` or a sentinel existed or `SOAK`).
- `.bkit/core/workflows/bkit-ship.md:466`: the only call that passes `--sentinel`.
- `.bkit/core/prompts/bkit-ship-conflict-resolve.md:70`: the subagent's merge call has no `--sentinel`.
- `.bkit/core/prompts/bkit-ship-conflict-resolve.md:120` and `:137`: the prompt tells the agent to leave a file that does not exist.
- `.bkit/core/workflows/bkit-ship.md:485`: the route that promises a handover.

### References

- Found during #1078 — Review consolidate improve rules across subagent prompts (https://github.com/cbartens/bkit/issues/1078).
- `.bkit/core/.bkit/workflows.md` § Failure Path.
