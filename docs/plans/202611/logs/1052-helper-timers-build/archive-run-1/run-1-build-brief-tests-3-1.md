# Brief: group 3 — Challenge round 1 findings (tests)

Plan: Helper timers and build gates under machine load Implementation Plan

## Why and what

### Context & Goals

A helper's fallback budget excludes intervals verified to be waiting for its own tests lock. Final helper reports end the helper's work. Gate failures retain their original result while one bounded failed-file comparison supplies additional evidence. A passing comparison alone leaves the cause unresolved.

The build uses the manager-approved committed local `dev` base `e2cc5298b`, its existing worktree and `publish=false`. The manager owns landing, archive and the operating rule for its 20-minute fallback timer. The ordinary shared test slot has been released. Check load below 10 before each suite or gate, and preserve the repository's lock rules. Use isolated lock caches, controlled clocks, benign recorded reports and disposable children. The implementation performs no host stress test.

[Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) supplies the incident scope. The newest session instructions in `docs/plans/202611/logs/1052-helper-timers-build/build-input-1.md` take precedence over proposed fixes in the older description.

## Where it fits

- Group 1: Observe and account the exact helper wait — done
  - TASK 1: Extend the authoritative queue reader with structured live-wait evidence — done
  - TASK 2: Add optional helper progress accounting to the tests command — done
- Group 2: Preserve failure evidence and integrate its consumers — done
  - TASK 3: Add one separately recorded failed-file diagnostic comparison — done
  - TASK 4: Connect helper timing and bounded diagnosis to the build workflow — done
  - TASK 5: Document the proven states and hand the active timer rule to the manager — done
- Group 3: Challenge round 1 findings — this group
  - TASK 6: A same-name test from another class can turn missing diagnostic evidence into PASS — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** A same-name test from another class can turn missing diagnostic evidence into PASS
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:172` · **Round:** 1
  - **DONE WHEN:** Diagnostic success requires an unambiguous match to each original failed case using its name and available class/file identity. A different class or file cannot supply that match; absent or ambiguous original cases remain unknown. Preserve the original gate result and evidence.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison does not substitute a same-name case from another class` fails when the original report contains failed `SuiteA` / `works` in `tests/a.test.ts`, but an exit-zero diagnostic report contains only passed `SuiteB` / `works` in the same file: the current predicate returns PASS instead of unknown.
<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Unchanged diagnostic files run once with separate evidence, missing evidence stays unknown and assertion text cannot alone classify a process timeout. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | TASK 3 |
| diagnostic comparison does not substitute a same-name case from another class | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 6 |

## Deviations

Own [Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) in one sidebar chat. Run /bkit-build #1052 publish=false under tmp/v63/briefs/codex-1052.md. Start with the original five recorded cases and the later Codex observations on the issue. Distinguish a confirmed job waiting for the machine-wide test lock, a live runner, a failed assertion and a timed-out process. Do not presume load caused an assertion just because it passed elsewhere. No stress testing on the shared host. Use small deterministic benign fixtures, controlled clocks and disposable children where applicable. Do not loosen test deadlines or bypass formal gates. The shared main checkout has many staged changes owned by another chat. Before the pre-worktree commit, prove it would exclude that staged index. If that cannot be guaranteed, wait or report the exact risk before touching it; the manager can arrange an isolated checkout. Other worktrees are owned by other chats. The current quiet test window belongs to the reviewer-recovery build, so do the issue evidence, normal lightweight Step 1 startup and static analysis now. Hold heavy setup and tests for a manager release. Recheck the 40 GB free-disk minimum before creating the worktree. Checkpoint and compact in this same issue chat. Fresh independent reviewers are internal subagents. The manager handles final landing and archive.
