Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1399-cloud-code-push-plan.md
Group: 2
Verify attempt: 2

**Q1 — Task 6 — .bkit/templates/scripts/ci/bkit-test-awake.mjs — Sensitive files:** May the wrapper that runs the checks stop leftover processes after a Ctrl-C at a terminal in this way? A recorded process whose parent has ended gets one `SIGTERM`, except when it is in the terminal's group, its parent was a program and not a shell, and the rule had not sent that parent a `SIGTERM`; then the wrapper only waits. A second small `ps` call, for the recorded processes only, tells whether a process is a shell. The same bytes go into `scripts/ci/bkit-test-awake.mjs`. The owner's accepted list names both files, but not this rule.
A) Accept — the owner approves this change to the two files, and the build moves on
B) Fix now — the rule is changed or taken out as the owner says, in one more fix round
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

The manager's earlier texts on this rule (2026-12-30). They are not the owner's, and they answer the design questions before this one, not Q1:

> The decision is the manager's: `Decision order` step 6, it works on every system with the fewest parts. The files are the ones the owner approved with "Q20 A". No owner question.

> The decision is the manager's: `Decision order` step 1 rules out B, because it changes an existing assertion. Step 6 puts A before C: a Ctrl-C ends at once and no cleanup is cut off. The files are the ones the owner approved with "Q20 A". No owner question. Record it in the plan as a manager decision, never as the owner's.

The manager of run #1147 wrote the first text in answer to https://github.com/cbartens/bkit/issues/1399#issuecomment-8204486661 and the second, which corrects the rule to the one in Q1, in answer to https://github.com/cbartens/bkit/issues/1399#issuecomment-8205509772. The owner's words "Q19 A, Q20 A" and their link: https://github.com/cbartens/bkit/issues/1399#issuecomment-8201310371.

`bkit decisions apply --by=manager` could not record a manager's answer on this machine: "no active managed run lists 1399-cloud-code-push". The list of active runs is on the owner's computer.

Q1 was posted for the owner on 30 December 2026: https://github.com/cbartens/bkit/issues/1399#issuecomment-8206987966.

Owner (2026-12-30):

> Q35 A

The owner typed it in the manager's chat on the owner's computer, in answer to https://github.com/cbartens/bkit/issues/1399#issuecomment-8207577156, which replaced the question above. The manager recorded it here as Q1 = B: the rule is changed to the simpler one, in one more fix round.
