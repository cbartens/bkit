# Brief: group 2 — Preserve failure evidence and integrate its consumers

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
- Group 2: Preserve failure evidence and integrate its consumers — this group
  - TASK 3: Add one separately recorded failed-file diagnostic comparison — open
  - TASK 4: Connect helper timing and bounded diagnosis to the build workflow — open
  - TASK 5: Document the proven states and hand the active timer rule to the manager — open

## The work

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add one separately recorded failed-file diagnostic comparison
  - **READ:** `docs/testing.md`: preserve formal gate results and real local test boundaries.
  - **READ:** `docs/security.md`: treat JUnit paths and messages as untrusted input.
  - **READ:** `docs/observability.md`: preserve original evidence generations and diagnostic correlation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: extend the existing base check with an explicit optional unchanged-checkout failed-file comparison, once per unique resolvable file, using the existing one-file runner and safe path resolver.
  - **READ:** `.bkit/core/engine/commands/workflow/junit.ts`: reuse report parsing and `runTestFile`, and retain raw assertion and error detail.
  - **READ:** `.bkit/core/engine/commands/lib.ts`: retain terminal wrapper status classification.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: use small recorded reports and benign one-file runner fixtures.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: prove diagnostic success cannot rewrite the original gate's failure.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate the optional diagnosis flag and evidence output contract through existing tooling.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Each failed file runs at most once in the optional comparison with separate logs and results, unresolved or absent evidence is unknown, the original failed gate remains failed, the existing base verdict remains available, and all six listed tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison runs each unchanged failed file once` fails on duplicate failure cases launching duplicate file runs or unrelated passing files being run.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison retains original reports beside its own outcomes` fails on diagnostic output replacing the original red log or report bytes.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison keeps missing reports setup failures and unresolved paths unknown` fails on incomplete evidence being reported as a passing comparison.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic assertion messages cannot establish a process timeout or machine-load cause` fails on an assertion containing timeout wording or an isolated pass receiving a proven causal classification.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison preserves a verified lock wait without a test verdict` fails on a lock give-up being converted into a failing test or a passing comparison.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a passing diagnostic leaves the original gate failed and its counts unchanged` fails on diagnostic success writing a passing formal test-run or clearing the original failure count.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Connect helper timing and bounded diagnosis to the build workflow
  - **READ:** `docs/architecture.md`: preserve the host, command and template responsibilities.
  - **READ:** `docs/testing.md`: keep mandatory pre-verdict checks and workflow-owned verification.
  - **READ:** `.bkit/core/.bkit/workflows.md`: use current workflow contracts and local gate ownership.
  - **READ:** `.bkit/core/.bkit/prompts.md`: use the current specialist contracts.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: initialize and consume progress observations at helper waits only when the host has a fallback limit, retain expiry and retry limits, and request the bounded diagnostic comparison in the existing red-gate Decision Pause.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: bind checks to the supplied helper identity, keep required checks before the final verdict, and end work after finalization.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: retain required local checks, return a no-fix result through the workflow, and assign repeat formal-gate decisions to their workflow owner.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: assert the rule's actual ownership and ordering with negative controls.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update the build row and explain optional timer consumption and diagnostic evidence.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update the implementation and remediation rows with finalization ownership.
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** A configured timer uses the engine's remaining charged budget, an unconfigured build keeps its existing wait mechanism, every required local check precedes final verdict, helpers finish with no extra gate after verdict, workflow group and holistic gates still execute, and all three listed tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `configured helper fallback consumes exact wait accounting and preserves unverified expiry` fails on the caller starting an unconditional fallback or crediting an unverified waiter.
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `build helpers complete required checks before finalizing and stop after verdict` fails on a final verdict preceding mandatory checks or allowing a further confirming gate.
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing` fails on a no-change helper launching a repeated whole gate or a diagnostic pass bypassing the normal Decision Pause.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Document the proven states and hand the active timer rule to the manager
  - **READ:** `docs/technology.md`: keep fixtures within the supported runtime and runner.
  - **READ:** `docs/deployments.md`: preserve formal gates and compile generated output together.
  - **READ:** `.bkit/core/engine/commands/workflow/locks.test.ts`: retain the recorded 30 ms publication-lock fixture and inspect its exact failed behavior.
  - **READ:** `.bkit/core/engine/commands/workflow/tracker.test.ts`: distinguish elapsed-budget, expected-success and cache/receipt assertions.
  - **READ:** `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`: preserve lock-order messages and current elapsed limits.
  - **READ:** `docs/plans/202611/logs/1052-helper-timers-build/build-input-1.md`: report each original and later incident with its actual evidence.
  - **UPDATE:** `docs/testing.md`: document controlled-clock accounting, real benign contention, retained gate evidence and bounded diagnostic comparisons.
  - **UPDATE:** `docs/observability.md`: document exact helper correlation, uncertain observations, charged elapsed time and separate diagnostic results.
  - **UPDATE:** `docs/data-schema.md`: document private helper snapshots and their lifecycle.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** The task log accounts for all thirteen evidence rows above, shows the deterministic reproduction or unresolved evidence for each, preserves the original 30, 200, 1,000, 1,500 and 2,000 ms contracts, gives any requested deadline proposal to the manager before an edit, and records delivery and application state of the exact manager operating-rule handoff. The build report names any surviving uncertainty.
  - **TEST FIRST:** n/a — documentation and incident evidence analysis, with behavior covered by Tasks 1–4 and the existing unchanged deadline assertions.

<!-- bkit:task 5 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Add optional helper progress accounting to the tests command — `.bkit/core/engine/commands/workflow/tests-jump.ts`, `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/commands/workflow/tests.test.ts`, `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`, `.bkit/core/.bkit/cli.md`

Reuse Inventory rows left out: 2; Architecture entries left out: 0 — read them in docs/plans/202611/1052-helper-timers-build-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Own [Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) in one sidebar chat. Run /bkit-build #1052 publish=false under tmp/v63/briefs/codex-1052.md. Start with the original five recorded cases and the later Codex observations on the issue. Distinguish a confirmed job waiting for the machine-wide test lock, a live runner, a failed assertion and a timed-out process. Do not presume load caused an assertion just because it passed elsewhere. No stress testing on the shared host. Use small deterministic benign fixtures, controlled clocks and disposable children where applicable. Do not loosen test deadlines or bypass formal gates. The shared main checkout has many staged changes owned by another chat. Before the pre-worktree commit, prove it would exclude that staged index. If that cannot be guaranteed, wait or report the exact risk before touching it; the manager can arrange an isolated checkout. Other worktrees are owned by other chats. The current quiet test window belongs to the reviewer-recovery build, so do the issue evidence, normal lightweight Step 1 startup and static analysis now. Hold heavy setup and tests for a manager release. Recheck the 40 GB free-disk minimum before creating the worktree. Checkpoint and compact in this same issue chat. Fresh independent reviewers are internal subagents. The manager handles final landing and archive.
