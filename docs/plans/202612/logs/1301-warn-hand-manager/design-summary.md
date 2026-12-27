Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Design Summary

## Verdict

CONCERNS

- design-spike: unsettled claims remain
- design-apply-review CONCERNS
- 5 deferral(s) from this run remain open

## Decisions Taken Without You

- design.questions Will you log in to the Cursor command line so that its counter can be tested?: settled as A) Leave Cursor on the notes count for now. The trial can follow at any time, and a pass only removes Cursor's name from the list of hosts that count from the notes. — The spike found that Cursor has to use the notes count until its summary marker is proven, so the design is the same whether or not the owner logs in now.; evidence docs/plans/202612/logs/1301-warn-hand-manager/design-spike.md:346 (worker, settled, LOCAL). Decided by step 3. Answer after close to override. (`docs/plans/202612/logs/1301-warn-hand-manager/design-settled-1.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 1 | - |
| design-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-input-1.md` |
| design-grill | - | - | 2 | `docs/plans/202612/logs/1301-warn-hand-manager/design-grill-1.md`, `docs/plans/202612/logs/1301-warn-hand-manager/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1301-warn-hand-manager/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1301-warn-hand-manager/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-review-1.md`, `docs/plans/202612/logs/1301-warn-hand-manager/design-review-2.md` |
| design-spike | FAIL | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-spike.md` |
| design-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-v2-reviewed.md` |
| design-organise | PASS | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-v3-organised.md` |

## Resolved Findings

None

## Reassessed Findings

- design-review CONCERNS, remaining findings assessed by design-apply-review
- design-spike: design impact addressed by design-apply-review; unsettled claims remain

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1301-warn-hand-manager/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-grill-1.md`, `docs/plans/202612/logs/1301-warn-hand-manager/design-input-1.md` |
| design-grill | - | 2 | `docs/plans/202612/logs/1301-warn-hand-manager/design-grill-1.md`, `docs/plans/202612/logs/1301-warn-hand-manager/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1301-warn-hand-manager/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1301-warn-hand-manager/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-review-1.md`, `docs/plans/202612/logs/1301-warn-hand-manager/design-review-2.md` |
| design-spike | FAIL | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-spike.md` |
| design-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-v2-reviewed.md` |
| design-organise | PASS | 1 | `docs/plans/202612/logs/1301-warn-hand-manager/design-v3-organised.md` |

## Suggested Plans

### P-1: Warn at 10 compactions and hand over at 15

Covers: WS-1 (Live compaction count reader), WS-2 (Settings for the mode and the limits), WS-3 (Verdict, owner message and command), WS-4 (Manager workflow and handover prompt), WS-5 (Docs, host checks and landing records)
Requires: []


## Open Questions

**Risks and assumptions:**

- **Acceptance scenario:** the owner skipped the question about the draft (Q11), so it is assumed, not confirmed. The plan's confirmation step has to cover it.
- **Major change:** ending "keep this chat for the whole run" changes how a managed run works. The owner chose it in Q2, and approves the wording with this design.
- **The fresh chat starts at 0:** a new chat has a new id, so its count starts at 0 and an old mark is ignored. The spike showed this on the four CLIs it could run (`design-spike.md` C6, C12).
- **Still untested:** the count from a live shell on Claude desktop, Codex desktop, the Antigravity App and the IDE. **If** one of them gives no chat id or cannot read its files → that host counts from the notes and says so.
- **Antigravity App:** each of its compactions covers far more work than the 300000-token window the limits were measured at, so 10 may come late there. The message says to hand over sooner.
- **Host formats change:** if a host renames its compaction record, a new chat's count stays 0. The command then counts from the notes and gives the reason, and the fix is in one reader. If the rename happens in the middle of a chat, the count stops rising and nobody is told.
- **The count is not proof:** 10 and 15 come from one run with slips, at a smaller window. The wave report collects the data to judge them again.
- **An interrupted stop:** the `Stopping:` line lets the manager finish it. **If** the manager's chat dies for good in the middle → `active` stays, and a new chat asks the owner before it takes the run.
- **A stalled stop:** the watchdog and the failure alert cover it while the manager's chat is alive. A host prompt that waits for the owner still holds the chat, as it does today.
- **Two managers:** `active` stops the second one. Two pastes in the same minute could still both find it missing. This is accepted, because the owner pastes the line by hand.
- **A host that gives no chat id:** the count comes from the notes, and one chat cannot be told from another. The `Restart` section therefore tells the fresh manager not to pass an old mark.
- **Slow checks:** a check took about 4 seconds on Codex and 7.65 seconds on OpenCode here, and grows with the number and size of saved chats. It runs only at set-up, after a compaction and before a worker starts, so this is accepted.
- **Cursor:** will the owner log in to the Cursor command line so that its counter can be tested? Settled: Cursor stays on the notes count for now, and nothing waits for a login.
  - **Step:** 3. Cursor has to use the notes count until its summary marker is proven, so the design is the same whether or not the owner logs in now.
  - **Evidence:** `docs/plans/202612/logs/1301-warn-hand-manager/design-spike.md:346`.
  - **Accepted risk:** if the manager forgets to note a compaction, the warning and the stop come late on Cursor.
  - **Later trial:** it can follow at any time. The owner runs the real Cursor CLI by its full path with `login`, because the plain `cursor-agent` command on this Mac now starts Grok Build. Then two summaries are tested in one chat. A pass only removes Cursor's name from the list of hosts that count from the notes. Deferral `1301-cursor-summary-marker-trial`.
  - An owner answer overrides it.

**Open questions:**

1. **How much of a handover should be published on the parent issue?** The parent issue is public. You chose a private file on this Mac plus a short comment (Q7). The issue that builds the handover (#1366) says to post the whole handover there. Your answer about closing the workers (Q14) did not mention this.
   - A) Private file and short comment, changed in this issue — #1366 is built exactly as written, and this issue then changes the file name and the step that posts. Until this issue lands, whole handovers are posted publicly. The file can only be read on this Mac.
   - B) Whole handover on the parent, as #1366 says — nothing to change, and you can read it on your phone or restart on another computer. Internal details of the run become public, and a host has already refused such a post once.
   - C) Private file and short comment, built into #1366 from the start — no whole handover is ever posted, and the step is written once. It means changing the text of an issue that is already marked ready.
   - **Recommended:** A — step 2: Q7 is your newest answer about posting, and #1366 stays as it is.
   - **Default if unanswered:** A.
2. **What should the new command be called?** It tells a chat how often it has been summarised, and whether that is too often. bkit has no `bkit manage` commands today. #1355 proposes the first one (`bkit manage watch`), is ready to build and is in the same release. #1352 is still deciding whether there should be a family. The name `bkit manage end` is already reserved, and every host's rules refuse it. Neither fact blocks option B.
   - A) `bkit context compactions` — sits with an existing group, and decides nothing for #1352. The group is mostly about context files, so the fit is loose.
   - B) `bkit manage compactions` — says who it is for, and fits if #1355 lands first. It starts or grows a family that is not yet decided.
   - **Recommended:** A — step 2: #1352 has not decided on a family, and A leaves that open.
   - **Default if unanswered:** A.
3. **How far should "carry on" raise the stop limit if the chat is already well past it?** You chose to raise the limit by 5, from 15 to 20. If you reply when the count is already 21, a limit of 20 would stop the chat again at once.
   - A) At least 5 more from where the chat is now — 15 becomes 20 as you chose, and a chat at 21 gets 26. A late reply allows a higher total.
   - B) Always the old limit plus 5 — keeps the total lower. A late "carry on" may do nothing, and you would have to name a number.
   - **Recommended:** A — step 1: under B, your instruction to carry on would not be carried out.
   - **Default if unanswered:** A.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-plan #1301
```

Or, to address the reasons first: `/bkit-design #1301`
