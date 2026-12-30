## Session Prompt — this run's, newer than everything below

/bkit-build #1272 publish=false

## Issue description — oldest

### Narrative

The failure diagnosis agent is told to keep a running record of every hypothesis with a separate "Reason" entry for each. A host can read that as a request for private reasoning and stop the agent. This issue changes the instructions and the report so that they ask for checks, evidence and results instead.

What triggered the reported refusal is not confirmed. This issue removes the wording that is the likely cause; it does not claim to have reproduced the refusal.

### Failing test or CI run

None yet in bkit. A consumer reported that Claude stopped `bkit-debug-failure-diagnose` with `[reasoning_extraction]` in two separate sessions after a lint failure. Build Step 13 could not finish, so the workflow could not proceed to remediation.

### What happened

The [diagnosis instructions](https://github.com/cbartens/bkit/blob/028a97089c9bfe87fbcfb2003ff0e20e8aab2b8e/.bkit/core/prompts/bkit-debug-failure-diagnose.md#L99-L110) require a running record of every hypothesis, including dismissed ones. The [report template](https://github.com/cbartens/bkit/blob/028a97089c9bfe87fbcfb2003ff0e20e8aab2b8e/.bkit/core/prompts/bkit-debug-failure-diagnose.md#L187-L205) asks for append-only ReAct blocks with a separate Reason entry for each hypothesis. That combination could be read as a request for private deliberation. The exact trigger of the host refusal remains unconfirmed.

[Build Step 13](https://github.com/cbartens/bkit/blob/028a97089c9bfe87fbcfb2003ff0e20e8aab2b8e/.bkit/core/workflows/bkit-build.md#L1240-L1267) and [Debug Step 6](https://github.com/cbartens/bkit/blob/028a97089c9bfe87fbcfb2003ff0e20e8aab2b8e/.bkit/core/workflows/bkit-debug.md#L602-L652) share the agent. Only Build has a reported refusal.

### What should happen

The agent should deliver a concise, checkable diagnosis using observed symptoms, checks performed, redacted evidence, results, uncertainty and the recommended fix. Keep material negative results so the next agent can avoid repeating failed attempts. Exclude private reasoning and a running thought transcript.

### Steps to reproduce

1. In a disposable project with bkit v6.3.0 on Claude, use a small deterministic lint failure in the Build test step.
2. Let Build invoke the installed diagnosis agent normally. Record whether it completes the report or the host stops the call. Keep the failure log and any visible error redacted.
3. Compare the generated instructions with the [released source](https://github.com/cbartens/bkit/blob/v6.3.0/.bkit/core/prompts/bkit-debug-failure-diagnose.md#L185-L203). Repeat with the revised prompt and verify the same report contract through Debug.

### Evidence

Static review on 17 December 2026 covered all 40 source agents at v6.3.0 and dev `028a9708`, plus the installed agent files for Claude, Codex, Cursor, OpenCode and the plugin. Only `bkit-debug-failure-diagnose` had this pattern, repeated in all five copies.

`bkit-design-review-1`, `bkit-design-review-2` and `bkit-design-spike` ask for a verdict explanation. `bkit-design-brainstorm-ideate-2` mentions first principles. None requests the same running record. Keep those agents outside the fix unless further evidence emerges.

### Success Criteria

- The diagnosis prompt asks for each cause checked, the check, its evidence and its result. It names no ReAct block, no "Reason" entry and no running record.
- Refuted and inconclusive checks stay in the report, so the next round does not repeat them.
- The verdict lines, the `NORMAL` / `SOAK` routing, the hand-off to remediation and the resume checks work as before, and the gates still reject an incomplete report.
- The installed copies for all hosts match the source.
- A known lint failure and an inconclusive failure each give a complete report through the revised agent, with host and version recorded.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A cause is dismissed without a test because a ledger row settles it | Recorded with that row's key as the evidence |
| A check gives no clear result | Recorded as `INCONCLUSIVE`, with what is still unknown |
| A fix resembles an earlier reverted attempt | Justified with new evidence in the renamed section, as today |
| A run resumes with a report in the old shape | Still valid: no engine check reads the section being renamed |
| The host still stops the agent after the change | Record it on this issue with host, version and the redacted error, and leave the issue open |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| The diagnosis prompt asks for checks and evidence, and an example of the old pattern is refused | unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |
| Short explanations of a decision or verdict are allowed | unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Evidence summaries in the diagnosis report
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Replace the hypothesis record with a list of causes checked
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: rename the report section `Hypotheses` to `Causes Checked`, with `Check`, `Evidence` and `Result` for each cause and no `Reason` entry; reword the step that records every hypothesis, and the three steps that point to `Hypotheses`
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: scan the agent prompts for the old pattern, with one refused and one allowed example
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-debug-failure-diagnose` row
  - **UPDATE:** `.bkit/instructions.md`: sync the reworded steps with `pnpm instructions:sync`, after the report-only run shows only the expected changes
  - **DONE WHEN:** no agent prompt matches the old pattern, `pnpm tsx .bkit/core/engine/cli.ts upgrade` has rendered every host copy, and `bkit check` reports no drift
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `agent prompts ask for checks and evidence, not a running record of reasoning` fails on the ReAct block in `bkit-debug-failure-diagnose.md`
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `a short explanation of a verdict is allowed` fails on the scan not existing
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Check the revised agent on two real failures
  - **READ:** `.bkit/core/workflows/bkit-build.md` § Step 13 and `.bkit/core/workflows/bkit-debug.md` § Step 6: how each one calls the agent and reads its report
  - **DEPENDS ON:** 1
  - **DONE WHEN:** in a scratch project on Claude, a small lint failure through Build and an inconclusive failure through Debug each end in a complete report that the next step accepts, and a comment on this issue records the host, its version and both results, kept apart from the static checks
  - **TEST FIRST:** n/a — live check against the host
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumed: the wording is the cause.** The refusal has not been reproduced in bkit. The new wording is better either way, because it asks for facts the next agent can check.
- **Assumed: the section is renamed, not only reworded.** Only the prompt itself and its index row use the name `Hypotheses`; no engine check, workflow step or other prompt reads it.

### Breaking Changes & Naming

- The report section `Hypotheses` becomes `Causes Checked`.

### Out of Scope

- The four other agents named under Evidence.
- Turning off or weakening any host safeguard.

## Issue comment — posted 2026-12-27T02:31:18.000Z

Ready to build (27 December 2026): the description now has task blocks, and `next:debug` became `next:build`.

- **TASK 1** replaces the running record of hypotheses with a list of causes checked, each with its check, evidence and result.
- **TASK 2** runs the revised agent on a known lint failure and on an inconclusive failure, and records the host and version.

The trigger of the reported refusal is still not confirmed. If the host stops the agent again after the change, this issue stays open with that evidence.

## Issue comment — posted 2026-12-29T15:05:32.000Z

**Q11 — May this build go ahead with the plan in this issue?** (managed run of milestone v7, 30 December 2026)

**What it does:** bkit's failure diagnosis agent must keep a running record of every theory, with a `Reason` entry for each. A host can read that as a request for private thoughts and stop the agent, which happened twice in a consumer's repo. The build changes the report to a list of causes checked, each with its check, evidence and result.

**Why you:** bkit asks the owner to approve every build plan, and one of the files is a check.

**What the yes covers:**

- The two tasks in the issue text, as they stand today.
- One protected edit: `.bkit/core/engine/audits/repo/agent-wording.test.ts` gets a new scan that refuses the old wording in agent prompts, with one refused and one allowed example. Nothing that the check refuses today becomes allowed.
- The matching index row, instruction list and installed copies for all hosts.

Not covered: a raise of the word limit. If the new wording needs one, I ask with the exact numbers.

**Task 2 uses some of your Claude allowance:** it runs the revised agent on two small failures in a throwaway project.

A) Approve the plan and that one protected edit.
B) Approve the plan without the check. Nothing then stops the old wording from coming back.
C) Hold this issue.

Recommended: A, step 4 (goal: Runs finish unattended): a stopped diagnosis agent stops the whole build, and the new check keeps the wording from returning.
Default if unanswered: the worker prepares the plan and waits at the approval.
