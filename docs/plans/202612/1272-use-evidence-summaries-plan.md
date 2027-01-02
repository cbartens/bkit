# Evidence summaries in the diagnosis report Implementation Plan

## Context

The failure diagnosis agent is told to keep a running record of every hypothesis with a separate `Reason` entry, which a host can read as a request for private reasoning (#1272). A consumer reported two stops with `[reasoning_extraction]`. The trigger is not confirmed: this change removes the likely wording and does not claim to have reproduced the refusal.

## Narrative

The failure diagnosis agent delivers a concise, checkable diagnosis: observed symptoms, checks performed, redacted evidence, results, uncertainty and the recommended fix. Material negative results stay, so the next agent does not repeat failed attempts.

## Success Criteria

- The diagnosis prompt asks for each cause checked, the check, its evidence and its result. It names no ReAct block, no "Reason" entry and no running record.
- Refuted and inconclusive checks stay in the report, so the next round does not repeat them.
- The verdict lines, the `NORMAL` / `SOAK` routing, the hand-off to remediation and the resume checks work as before, and the gates still reject an incomplete report.
- The installed copies for all hosts match the source.
- A known lint failure and an inconclusive failure each give a complete report from the revised agent, started on its own, with host and version recorded.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A cause is dismissed without a test because a ledger row settles it | Recorded with that row's key as the evidence |
| A check gives no clear result | Recorded as `INCONCLUSIVE`, with what is still unknown |
| A fix resembles an earlier reverted attempt | Justified with new evidence in the renamed section, as today |
| A run resumes with a report in the old shape | Refused: `bkit steps finish` requires `## Causes Checked`, so the agent is asked once more for the new shape. The rule `bkit migrations` allows no fallback to `## Hypotheses` |
| The host still stops the agent after the change | Record it on this issue with host, version and the redacted error, and leave the issue open |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The diagnosis prompt asks for checks and evidence, and an example of the old pattern is refused | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 1 |
| Short explanations of a decision or verdict are allowed | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 1 |

## Out of Scope

- The four other agents named under Evidence.
- Turning off or weakening any host safeguard.
- A live run of the whole Build or Debug workflow around the agent.

The four agents are `bkit-design-review-1`, `bkit-design-review-2`, `bkit-design-spike` and `bkit-design-brainstorm-ideate-2`.

## Breaking Changes & Naming Review

- The report section `Hypotheses` becomes `Causes Checked`, and each `Hypothesis {N}` block becomes a `Cause {N}` block with `Check`, `Evidence` and `Result`.
- **Removes:** the report section `Hypotheses` with its ReAct blocks and `Reason` entries.

**Sensitive-file changes:**

- `.bkit/core/engine/audits/repo/agent-wording.test.ts`: gets a new scan that refuses the old wording in agent prompts, with one refused and one allowed example. Nothing that the check refuses today becomes allowed.
- `scripts/gate/bkit-text-ceiling.json`: only if the prompt word total shrinks, `pnpm bkit:text:ceiling lower --worktree` records the smaller total. It tightens the check and never raises a ceiling.

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Assumed: the wording is the cause.** `[check this first]` The refusal has not been reproduced in bkit. The new wording is better either way, because it asks for facts the next agent can check. **If** the host still stops the agent → the issue stays open with that evidence.
- **Assumed: the section is renamed, not only reworded.** Only the prompt itself, its index row and the copies rendered or synced from them use the name `Hypotheses`. No workflow step or other prompt reads it. `bkit steps finish` takes the required sections from the prompt's template, so it refuses a report that still has `## Hypotheses`.
- **Decided by the owner (29 December 2026): the live check starts only the diagnosis agent**, not the whole Build and Debug workflows, which need a remote at their first step: option A of https://github.com/cbartens/bkit/issues/1272#issuecomment-8202342566. **If** `bkit steps finish` needs a remote → a plain folder next to the scratch project stands in for one.
- **Q11 — May this build go ahead with the plan in this issue?** (asked 29 December 2026, unanswered) → the owner answers.
  - A) Approve the plan and the protected edit to `agent-wording.test.ts`.
  - B) Approve the plan without the check, so nothing stops the old wording from coming back.
  - C) Hold this issue.
  - Recommended: A, step 4 (goal: Runs finish unattended).
  - Default if unanswered: the plan is prepared and the build waits at the approval.

## Alternative Approaches & Recommendations

- **Smallest approach: drop only the `#### Reason` block and reword the record-every-hypothesis step.** It leaves out the rename and the new scan, and gives up any guard against the wording returning. Not taken: the issue asks for both, and the scan wins at step 4 (goal: Checks over instructions).
- **Put the scan in a new source module so the allowed-example test can fail on its absence.** Not taken: it adds a file that only one test reads, and step 6 (fewer moving parts) favours the existing test file. The allowed-example test also reads the real diagnosis prompt, so it fails before the prompt changes.
- **Scan the installed copies too.** Not taken: `bkit check` already refuses a copy that differs from its source (step 1, `Improve over duplicate`; goal: One home per fact).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None |
| Security | `docs/security.md` | yes | `docs/security.md` § Untrusted Content & Prompt Injection, § Word ceiling update | covered | None: the prompt's header contract lines stay as they are |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Which tier does a behaviour need?, § Test first, § Key test files | covered | Task 1 updates the `agent-wording.test.ts` row |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Refuse a request for a running record of reasoning in agent prompts | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | Text search of `.bkit/core/prompts` for `ReAct`, `running record`, `private reasoning`, record-every-hypothesis wording and reason headings; `docs/capabilities.md` and `docs/testing.md` text search for wording checks; read the test file in full. Current practice (from memory): a repo-scan unit test, as this file already is | `agent-wording.test.ts` — covers prompt scanning (`mdIn`, `findHits`), misses this pattern | EXTEND | Add the pattern, one refused and one allowed example, and two tests |
| Report causes checked with check, evidence and result | `.bkit/core/prompts/bkit-debug-failure-diagnose.md` | `git grep -n -i -E 'hypothes\|ReAct' -- .bkit/core .bkit/instructions.md`; read the prompt in full | The `Hypotheses` section — covers check, evidence and result, adds a `Reason` entry and a running record | EXTEND | Rename the section, drop `Reason` and reword the step that fills it |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Evidence summaries in the diagnosis report

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Replace the hypothesis record with a list of causes checked
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: rename the report section `Hypotheses` to `Causes Checked`, still the last section, with one `Cause {N}` block per cause holding `Check`, `Evidence` and `Result` and no `Reason` entry. `Check` takes the test, command, file read or diff inspection, or a dismissal without a test; `Evidence` takes the quoted and redacted lines, or the key of the ledger row that settles a dismissal; `Result` stays `CONFIRMED`, `REFUTED` or `INCONCLUSIVE`, the last with what is still unknown. Reword the step that records every hypothesis to ask for one entry per cause checked, keeping its shared append and refuted-remain sentences and keeping inconclusive checks too. Point the three steps that name `Hypotheses` at `Causes Checked`. The new wording names only facts a reader can check, and the header, verdict, `Mode` and remediation text stay as they are
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: scan the agent prompts for the old pattern, with one refused and one allowed example. The pattern is the word `ReAct` (case-sensitive), a heading that is exactly `Reason`, and an instruction to record every hypothesis or keep a running record; the `Mode Reasoning` and `Verdict Reasoning` headings pass. The allowed-example test also runs the scan over the real diagnosis prompt. Every existing pattern and exemption stays as it is
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-debug-failure-diagnose` row
  - **UPDATE:** `.bkit/instructions.md`: sync the reworded steps with `pnpm instructions:sync`, after the report-only run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` shows only the expected changes; edit by hand an entry whose line was removed
  - **UPDATE:** `docs/testing.md`: the `agent-wording.test.ts` row under § Key test files names the new scan
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: **If** the prompt word total shrinks → `pnpm bkit:text:ceiling lower --worktree`; **If** it grows past the ceiling → leave the file, stop and report the exact old and new counts
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only and § Before You Save
  - **DONE WHEN:** no agent prompt matches the old pattern, `pnpm tsx .bkit/core/engine/cli.ts upgrade` has rendered every host copy, `bkit check` reports no drift, `pnpm bkit:text:ceiling check` exits 0, and `agent-wording.test.ts`, `instructions.test.ts` and `workflow-shape.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `agent prompts ask for checks and evidence, not a running record of reasoning` fails on the ReAct block, the `Reason` heading and the record-every-hypothesis step being found in `bkit-debug-failure-diagnose.md`
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `a short explanation of a verdict is allowed` fails on the diagnosis prompt, which keeps its one-line `Mode Reasoning` explanation, still being refused for its old blocks

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Check the revised agent on two real failures
  - **READ:** `.bkit/core/workflows/bkit-build.md`: § Step 13, how it calls the agent and reads its report
  - **READ:** `.bkit/core/workflows/bkit-debug.md`: § Step 6, how it calls the agent and reads its report
  - **DEPENDS ON:** 1
  - **DONE WHEN:** in a scratch project outside this repo, installed from this branch's packed tarball (`npm pack --ignore-scripts`) where `bkit install`, `bkit upgrade` and `bkit check` pass, a headless Claude Code session starts only the diagnosis agent, once per failure: a small lint failure with the instructions of Build § Step 13, and an inconclusive failure with the instructions of Debug § Step 6. Each report is complete, `bkit steps finish` accepts it, and a comment on #1272 records the host, its version, both results and what the check does not cover, with logs and errors redacted, kept apart from the static checks. The limits are those of the owner's answer (option A of https://github.com/cbartens/bkit/issues/1272#issuecomment-8202342566). **If** the host still stops the agent → that comment carries the redacted error and the issue stays open
  - **TEST FIRST:** n/a — `@live` tier only: a live check against the host

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->
