## Session Prompt — this run's, newer than everything below

/bkit-design #1333 publish=false

## Issue description — oldest

### Narrative

Accepting a test exception is owner-only today: `workflow:build.test-exception` is a Group 4 `owner` point (`.bkit/core/.bkit/workflows.md:1139`). So every build that ends with a test it could not prove red first stops and waits for the owner, even when the corrected test plainly guards the same behaviour.

In the v6.4 managed run that wait was the largest single cause of idle time found so far ([#1332 comment 7911571304](https://github.com/cbartens/bkit/issues/1332#issuecomment-7911571304)). Test exceptions sit behind 1,114 min, 30% of the long idle gaps in the 7 measured builds:

- #688 waited 450 min overnight for the owner to confirm one test edit.
- #985 waited 92 min on the question "Do you accept all seven test exceptions?", then 572 min overnight for the owner to run the commands that record the seven answers.

The owner has already set out the behaviour he wants in [#260 comment 7896410825](https://github.com/cbartens/bkit/issues/260#issuecomment-7896410825) (2026-12-20): the manager closes a history-only gap when it can prove the behaviour, and a human decides only an actual waiver. This task carries that into the build workflow and the engine.

### Success Criteria

- The manager closes a test-exception gap itself, recorded with `by: manager`, when the original failure showed the same behaviour, the replacement's assertions are at least as strong, and the current test passes.
- Otherwise the manager runs the corrected test against an isolated pre-fix version and against the candidate. It closes the gap only when the intended assertion fails first and passes afterwards.
- The engine checks the evidence before it accepts a `by: manager` answer, per the `Checks over instructions` goal. A sentence telling the manager to verify is not enough.
- The record keeps the original failure and the replacement side by side: what changed in the test and which assertion failed. The original record is never rewritten, and ship does not ask again for evidence already verified.
- A waiver, weaker coverage, a changed requirement, or a case that still cannot show the defect stays with the owner. A setup failure alone does not count as showing the defect.
- Independent work continues while an owner decision is pending.

### Edge Cases

- The original test failed for an unrelated reason (a missing database column, as in the #260 case), so its failure proves nothing about the intended behaviour.
- The replacement test drops or weakens an assertion.
- No safe isolated pre-fix version can be built.
- Several exceptions in one build, some provable and some not (#985 had seven).
- Runs with no manager (owner in session, or headless): the owner rule applies as it does today.

### Derived Test Matrix

<!-- prettier-ignore -->
| Case | Expected |
| --- | --- |
| Original failure shows the same behaviour, assertions equal or stronger, current test passes | Manager closes it, `by: manager` |
| Original failure unrelated; corrected test fails on pre-fix and passes on candidate | Manager closes it after the red/green proof |
| Corrected test cannot be made to fail on pre-fix | Stays with the owner |
| Replacement weakens an assertion | Stays with the owner |
| `by: manager` answer without verified evidence | Engine refuses it |
| Two cases in one audit, one provable and one not | Closes the first, asks only about the second |

### Tasks

1. Design how the engine verifies the evidence for a `by: manager` test-exception answer, and where the red-on-pre-fix proof runs.
2. Change the `workflow:build.test-exception` point so a manager may answer it on verified evidence, keeping the owner for waivers.
3. Update `.bkit/core/workflows/bkit-build.md` § Decision Pause and the `TEST EXCEPTION` clauses to match.
4. Add the regression check from #260 comment 7896410825: the two cases in one audit.

### Open Questions & Assumptions

- Changing who may answer a Group 4 point changes a human sign-off gate, so the design needs the owner's approval before build. The owner's comment on #260 sets the direction, but it is not yet an approved design.
- Whether the same rule should apply to `/bkit-debug`'s test exceptions.
- Depends on #1300, which adds the command that records `by: manager`.

### Breaking Changes & Naming

none expected; `by: manager` is already a settled value (#1193).

### Out of Scope

- Other owner-only points.
- Recording owner waits correctly (the sibling bug under #1331).

### Smallest fix

Let the manager close a history-only gap when the engine can verify that the original failure and the passing replacement test the same behaviour; everything else stays with the owner.

### How it was found

The idle-gap first pass on #1332, 2026-12-21, and the owner requirement on #260 dated 2026-12-20.

### References

- [#1331 — Feature: Raise weekly issue throughput of managed runs](https://github.com/cbartens/bkit/issues/1331) (parent)
- [#260 comment 7896410825](https://github.com/cbartens/bkit/issues/260#issuecomment-7896410825): the owner's requirement
- [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300)
- [#1211 — Unattended runs wait on open questions instead of failing](https://github.com/cbartens/bkit/issues/1211)
- `.bkit/core/.bkit/workflows.md:1139`: the `workflow:build.test-exception` point

## Issue comment — posted 2026-12-23T02:34:42.000Z

The automated workflow and its acceptance criteria are now tracked in [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. Existing links to prompt revisions and discussion still work.

## Issue comment — posted 2026-12-27T00:10:39.000Z

**Moved from v7 to v6.4 at the owner's request, 27 December 2026.** Only the milestone changed.

- **Why now:** waiting for the owner to accept test exceptions was behind 1,114 min, 30% of the long idle gaps in seven measured builds. It is cause 4 in the [ranked list of interruptions](https://github.com/cbartens/bkit/issues/1341#issuecomment-8107085427) on [#1341 — Feature: Reduce interruptions in managed runs across hosts](https://github.com/cbartens/bkit/issues/1341). That list was written before this move and still shows v7.
- **Nothing blocks it.** [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300), which this issue depends on, has landed.
- **Next step:** `/bkit-design`. The design needs the owner's approval before the build, because it changes who may sign off a test exception.

## Issue comment — posted 2026-12-27T00:55:01.000Z

Answered: A Run the re-run proof automatically at Step 15 in every run, by owner, 2026-12-27 00:58 UTC

[#1333 — Let the manager accept test exceptions it can prove](https://github.com/cbartens/bkit/issues/1333)

### Q182 — Who runs the re-run proof for rewritten tests? (Design grill turn 1, Q2)

**Background:** During the `/bkit-design` grill for `#1333`, two of three questions are already settled (`Q1 A` both ways — reviewer check + re-run proof — per `Decision order` step 2 and your `#260` comment `7896410825`; `Q3 A` new `red-replayed` state and evidence row instead of loosening `TEST EXCEPTION` per `Decision order` step 1). Question 2 asks whether the automated re-run proof runs in **every** build or **only in managed runs**.

**Why only you can decide:** Option A widens behaviour for standalone owner-in-session and headless builds beyond the issue's stated edge case ("no manager: owner rule as today"), which is a scope change (`Decision order` step 1, Group 4).

**What each answer unblocks:** Unblocks resuming `/bkit-design #1333` to finish the design, then plan and build. Meanwhile, all other unblocked `v6.4` builds run in parallel.

**Options:**
- **A)** Build runs the re-run proof automatically at Step 15 in every run (managed, owner-in-session, and headless); a proven test is no longer marked unproven. *(Recommended — `Decision order` step 5 and Project Goal `Engine over agents`: one engine path handles proof for all runs instead of splitting managed vs unmanaged behaviour, at the cost of running the replay check in standalone runs too.)*
- **B)** Only in managed runs: the manager triggers the proof at the pause and records `by: manager`, keeping standalone runs unchanged ("no manager: owner rule as today").
- **C)** Discuss in a side chat before deciding:

```text
Help me decide on this question comment. Check the codebase, relevant evidence and best practices. Evaluate the options independently, challenge assumptions and consider alternatives beyond those listed. Recommend the best approach and explain why. Discuss it with me before posting your recommendation as a new comment on the issue. Do not implement anything.
```

## Issue comment — posted 2026-12-27T01:06:18.000Z

### Follow-up design constraints for Q182 A (owner-confirmed)

Confirming **Option A** on [Q182](https://github.com/cbartens/bkit/issues/1333#issuecomment-8107987114) (Step 15 runs the isolated pre-fix replay proof automatically in every run: managed, standalone, and headless), with four constraints for `/bkit-design` on [#1333 — Let the manager accept test exceptions it can prove](https://github.com/cbartens/bkit/issues/1333):

1. **Mechanical floor + reviewer intent check before `red-replayed` clears a test** (`Decision order` step 1 & step 6: `Quality code out` over `Fewer tokens`; `Stack-agnostic`; `Engine over agents`; `Checks over instructions`):
   - **Engine (deterministic):** run the isolated pre-fix replay, require the named test to actually load and fail (reject `red-not-loaded`, `missing`, `no-report`, `lint`) and pass on the candidate, capture the JUnit failure `message` + `detail`, pre-fix SHA, and test diff into one evidence packet, and refuse to record `red-replayed` unless both the engine replay receipt and the reviewer verdict match the current test blob/SHA.
   - **Reviewer (judgement — only invoked when `unproven` is non-empty, 0 tokens on clean builds):** reuse the same independent reviewer planned for Path 1 (history equivalence) to verify that the captured replay failure exercised the task's `fails on` behaviour rather than an unrelated setup/runtime crash (such as the missing-column case in [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260#issuecomment-7896410825)).
2. **Pre-fix target and safe skips (no opt-out flag)** (`No speculative scope` / `Decision order` step 1 & step 5):
   - Target the **original task's** `build-group-start` commit (`groupStartSha`) — including for later takeover tasks — rather than blindly replaying against `dev`.
   - Add no standalone opt-out flag; skip replay cleanly and leave the test `unproven` whenever the test file is missing, `bkit:test:file` is undeclared, no safe pre-fix commit exists, or isolated replay is unsafe against a shared local stack.
3. **Side-by-side record preserved:** `red-replayed` records the original red state/failure, the test diff, the pre-fix SHA, the captured replay failure, and the reviewer verdict without rewriting the original red row, and `/bkit-ship` does not ask again for evidence already verified.
4. **Post-replay authority boundary stays intact:**
   - Verified `red-replayed` → cleared in **every** run (managed, standalone, headless).
   - Still `unproven` after Step 15, but original red + assertions proven equivalent by reviewer → manager closes with `by: manager` (engine-verified evidence) in managed runs; standalone runs keep the owner pause as today.
   - Actual waiver, weakened assertion, setup-only failure, or unwritten test → remains **owner-only** (`TEST EXCEPTION`) in every run.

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
