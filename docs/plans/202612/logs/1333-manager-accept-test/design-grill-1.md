## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- Q1 Scope: A) Both ways — reviewer check that the original failure showed the same behaviour and the replacement's assertions are at least as strong, plus isolated pre-fix/candidate re-run proof (settled by manager, step 2: owner's #260 comment 7896410825).
- Q2 Who runs the re-run proof: A) Build runs the re-run proof automatically at Step 15 in every run (managed, standalone, headless); a proven test is no longer marked unproven. Answered by the owner in manager chat (`"Q182 A"`, comment `8107987114`) with four owner-confirmed constraints (comment `8108195567`):
  1. `red-replayed` requires both the engine's mechanical floor (loaded + failed on isolated pre-fix, passed on candidate; reject `red-not-loaded`, `missing`, `no-report`, `lint`; matching current test blob/SHA) AND the shared independent reviewer confirming the captured replay failure exercised the task's `fails on` behaviour rather than a setup/runtime crash.
  2. Replay targets the original task's `build-group-start` commit (`groupStartSha`), including for later takeover tasks, with no standalone opt-out flag — skip cleanly to `unproven` when the test file is missing, `bkit:test:file` is undeclared, no safe pre-fix commit exists, or a shared local stack makes isolation unsafe.
  3. Preserve the original red state/failure, test diff, pre-fix SHA, captured replay failure, and reviewer verdict side by side without rewriting the original red row, and do not re-ask at `/bkit-ship`.
  4. Keep the post-replay authority split: verified `red-replayed` clears in every run; remaining history-only equivalence goes to `by: manager` (engine-verified) in managed runs and keeps the owner pause in standalone runs; waivers, weakened assertions, setup-only failures, and unwritten tests stay owner-only (`TEST EXCEPTION`) in every run.
- Q3 How a proven test is recorded: A) New red state (`red-replayed`) counted as proven, with an evidence row in `status.jsonl` (original red, diff, pre-fix SHA, failing assertion and message, pass on finished code, reviewer verdict). No `TEST EXCEPTION` line; original red row never rewritten; `/bkit-ship` reads the row; waivers stay owner-only `TEST EXCEPTION`s (settled by manager, step 1: B loosens a guard).
- Q4 Draft acceptance scenario: A) Yes — accept the draft as the design's starting point (settled by manager, step 2: matches owner Q182 A + all 4 constraints in comment `8108195567`, plus settled Q1 A and Q3 A).

### Assumed, not confirmed

None.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** reviewed in the design interview. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

When a build ends with a planned test that was rewritten or could not be proved red in history, the build automatically replays the current test against the task's isolated pre-fix code and has an independent reviewer check the captured failure so genuinely proven tests clear without stopping the run. If replay cannot run or does not prove the test, a managed run's manager can still close a history-only equivalence gap when an independent reviewer confirms the original failure showed the same behaviour and the replacement's assertions are at least as strong. Only true waivers, weakened coverage, setup-only failures, or unproven tests stop for the owner.

#### Success Criteria

1. At Step 15 of every build (managed, standalone, headless), any `unproven` planned test is automatically replayed against the original task's isolated `build-group-start` commit (`groupStartSha`) and candidate; when the engine's mechanical floor passes and the shared independent reviewer confirms the replay failure exercised the task's `fails on` behaviour, the engine records `red-replayed` with a side-by-side evidence row and clears the test without rewriting the original red row.
2. When a test remains `unproven` after Step 15, a managed run can close a history-only gap (`by: manager`) only when the engine verifies an independent reviewer verdict confirming the original failure showed the same behaviour, replacement assertions are at least as strong, and the current test passes; standalone runs keep the owner pause.
3. The engine refuses any `red-replayed` or `by: manager` test-exception closure that lacks matching verified evidence for the current test blob/SHA; waivers, weakened assertions, setup-only failures, and unwritten tests remain owner-only (`TEST EXCEPTION`) in every run.
4. `/bkit-ship` reads verified `red-replayed` and engine-verified `by: manager` evidence rows and does not re-ask the owner for already verified tests.
5. In a build with multiple exceptions (some provable, some not), provable items close automatically or via `by: manager` and only remaining unprovable/waiver items pause for the owner while independent work continues.

#### Key Edge Cases

- Unrelated original failure (e.g. missing DB column): original failure does not prove intent, and a replay failure that is also a setup/runtime crash is rejected by the reviewer; only a replay failing on the intended `fails on` behaviour clears as `red-replayed`.
- Unsafe or impossible replay (missing test file, `bkit:test:file` undeclared, no safe `groupStartSha`, or shared local stack): replay skips cleanly with no opt-out flag and leaves the test `unproven` for Path 1 or owner review.
- Later takeover task: replay targets the original task's `groupStartSha`, not `dev`.
- Weakened or dropped assertion in replacement test: rejected by reviewer; stays owner-only `TEST EXCEPTION`.
- Mixed batch (provable + unprovable exceptions in one audit): provable ones clear; only unprovable ones surface to the owner.

#### Process Sketch

- WHEN Step 15 finds `unproven` planned tests → THEN the engine replays each eligible test on isolated `groupStartSha` and candidate, captures the evidence packet, and invokes the independent reviewer.
- WHEN replay loads and fails on `groupStartSha`, passes on candidate, and the reviewer confirms the failure exercised the task's `fails on` behaviour → THEN the engine records `red-replayed` (preserving the original red row) and clears the test in every run.
- WHEN replay skips safely or does not prove the test → THEN the test stays `unproven` and enters the post-replay check.
- WHEN the shared reviewer confirms the original failure showed the same behaviour and the replacement is at least as strong (and current test passes) → THEN in a managed run the manager closes it with engine-verified `by: manager`; in standalone runs it pauses for the owner.
- WHEN a test is a waiver, weakened assertion, setup-only failure, or unproven → THEN it stays owner-only (`TEST EXCEPTION`), and `/bkit-ship` re-asks only for unverified items.
