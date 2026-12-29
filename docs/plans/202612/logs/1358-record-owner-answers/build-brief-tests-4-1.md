# Brief: group 4 — Challenge round 2 findings (tests)

Plan: Record Owner Answers from the Manager Chat with No Allow Prompt Implementation Plan

## Why and what

### Context

Remove bkit's own Allow prompt, host permission ask rows and guard refusals for `bkit decisions apply --by=owner` across all hosts so an owner answer given in the manager chat, a worker chat or a terminal is recorded straight away. Keep `.agents/rules.md` § Manager Rules `Owner's answers` unchanged, and show the owner's words beside each recorded answer so any mistake is immediately visible.

**Related Issues:**

- `#1358 — Record owner answers from the manager chat with no Allow prompt (open) — https://github.com/cbartens/bkit/issues/1358`
- `#1234 — Let the owner answer from any chat through the host's Allow prompt (closed) — https://github.com/cbartens/bkit/issues/1234`
- `#1303 — Show owner-answer commands only in the guard's standard form (open; stays open, built after #1358) — https://github.com/cbartens/bkit/issues/1303`
- `#1300 — A manager's answer can only be recorded as headless or owner (open; stays as it is) — https://github.com/cbartens/bkit/issues/1300`
- `#1073 — Prepare and install /bkit-manage across all five hosts (open; not yet landed, so Task 3 edits the five manage prompts directly) — https://github.com/cbartens/bkit/issues/1073`
- `#1359 — Tell operator messages apart from agent messages on every host (open; out of scope here) — https://github.com/cbartens/bkit/issues/1359`
- `#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries (prerequisite on shared guard files) — https://github.com/cbartens/bkit/issues/1290`
- `#1360 — Let the manager approve edits that carry out an owner decision (open; aligned, not combined; builds after #1358 and #1335) — https://github.com/cbartens/bkit/issues/1360`

---

### Narrative

The owner answers a question in the manager chat, a worker chat or a terminal, and the agent records it straight away, on every host. bkit no longer shows an Allow prompt for it and no longer refuses it. The agent then shows the owner's words beside what was recorded, so a wrong entry is easy to spot.

**Today:** after the owner types an answer, the agent runs `bkit decisions apply --by=owner`, and bkit makes the host ask the owner to allow that command. [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) added this so that the owner could answer from any chat instead of only a worker chat or a terminal. The tap replaced a refusal.

**Why remove it:**

- The owner has already decided when the prompt appears, so it asks for the same approval twice. Project goal `Runs finish unattended` counts every stop that is not a decision as a defect.
- The prompt is hard to check. The owner types `Q156 B.1`, and the prompt shows `--answer=Q1=B --fix-task=Q1=10`.
- While it is open, it can hold the manager chat, worker reports included (`manage` prompts, § Host tools, **Prompts**).

**What replaces it:** the existing rule `Owner's answers` (`.agents/rules.md` § Manager Rules), which stays as written, and a line in the chat that shows the owner's words beside the recorded answer.

**Decided by the owner on 26 December 2026:** "Remove the prompt and bkit's own refusals, so you answer in the manager chat with no tap", "Keep the rule that a worker's message is never your answer" and "Show your words beside what was recorded, so you can spot a mistake."

### Success Criteria

- `bkit decisions apply --by=owner` gets no prompt and no refusal from bkit on Claude Code, Codex, OpenCode, Cursor, Grok Build and Antigravity, in a direct chat, a workflow and a managed run.
- After each recorded owner answer, the chat shows the owner's words beside the recorded option and any fix task, for example `Q156 B.1 → Fix now, task 10`.
- The rule that a worker's message, a recommendation, silence or a tracker comment is never the owner's answer is unchanged.
- Every other guard verdict is unchanged, production commands included.
- A fresh install writes no owner-answer prompt row on any host, and `bkit check` does not report one as missing.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Checking who sent a message before an owner answer is recorded | Exempt — separate mechanism depending on what each host records | [#1359 — Tell operator messages apart from agent messages on every host](https://github.com/cbartens/bkit/issues/1359) |
| Which questions only the owner may answer (`.bkit/workflows.md` § Managed-run ask-point authority) | Exempt — authority classification is unchanged | `.bkit/workflows.md` § Managed-run ask-point authority |
| Prompts and refusals for any other command | Exempt — only the owner-answer prompt and refusals are removed | Existing guardrails tiers (`production`, `refuse-once`, hard deny) |

## Where it fits

- Group 1: Record owner answers without a prompt — done
  - TASK 1: Remove the owner-answer prompt and refusals from the guard — done
  - TASK 2: Stop writing the owner-answer rows into the hosts' permission files — gaps carried by TASK 6 — done
  - TASK 3: Show the owner's words beside what was recorded — done
  - TASK 4: Correct the docs and ledgers, then refresh the copies — done
  - TASK 5: Check it live on a scratch install — done
- Group 2: Narrow shell-permissions owner-answer test assertion (takeover) — done
  - TASK 6: Narrow the Codex assertion in `no generated permission file holds an owner-answer row` so it checks for owner-answer rows instead of the unrelated `bkit manage end` justification — done
- Group 3: Challenge round 1 findings — done
  - TASK 7: Ship Confirm Assumed Items runs `decisions answers` on bare `{FILE}` without `{WORKTREE_PATH}/` and outside per-entry scoping, crashing with exit 2 on non-persistent-cwd hosts — done
  - TASK 8: Build Decision Pause step 6 dropped `the owner` from `**If** answered`, risking fabricated `Owner:` lines on non-owner pauses or skipping the `Owner:` quote and `decisions answers` echo on `Fix now`-only owner pauses — done
  - TASK 9: Four non-Codex manage prompts leave `"{BKIT}"` undefined in `Owner answers` after removing its definition, causing literal placeholder execution or guesswork on `decisions apply` and `decisions answers` — done
- Group 4: Challenge round 2 findings — this group
  - TASK 10: Ship Confirm Assumed Items ends the turn in `Else` before echoing updated files on partial replies, dropping the owner-words verification line for already-recorded answers — open

### Skills to read

None.

## The work

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Ship Confirm Assumed Items ends the turn in `Else` before echoing updated files on partial replies, dropping the owner-words verification line for already-recorded answers
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-ship.md:424` · **Round:** 2
  - **DONE WHEN:** In `.bkit/core/workflows/bkit-ship.md` Confirm Assumed Items step 3 (plus all five rendered host mirrors, `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`, and `.bkit/instructions.md` if affected), any `Confirm` or `Reject` entry applied during a partial multi-entry reply (for example `1A, 2 yes`, where `"yes"` triggers `- **Else**`) is read back via `decisions answers --file="{WORKTREE_PATH}/{FILE}"` and echoed beside the owner's words before `- **Else**` records the wait and ends the turn (so already-written `docs/decisions.jsonl` confirmations and `status.jsonl` rejections are never skipped on the partial turn and omitted from the resumed turn), while still never running `decisions answers` on unapplied `Else` entries and keeping `.bkit/core/workflows/bkit-ship.md` within `pnpm bkit:text:ceiling check` (cross-checked against `.bkit/workflows.md`, `.bkit/cli.md`, `docs/testing.md`, and `docs/plans/202612/1358-record-owner-answers-plan.md` § Success Criteria)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship Confirm Assumed Items echoes updated files before ending turn on partial Else replies` fails on `.bkit/core/workflows/bkit-ship.md:424-426` placing `decisions answers` after `- **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.` with no instruction to echo updated entries before ending the turn
<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Build and ship show the owner's words beside each recorded answer | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| ship Confirm Assumed Items runs decisions answers against WORKTREE_PATH/FILE for each updated file | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| build Decision Pause guards the Owner quote and decisions answers echo on an owner answer | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| manage prompts do not reference an undefined BKIT placeholder in Owner answers | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| ship Confirm Assumed Items echoes updated files before ending turn on partial Else replies | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
