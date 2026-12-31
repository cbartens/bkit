Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1316-build-takeover-gaps-plan.md
Group: 3
Verify attempt: 1

The build stopped before the group's first verification, so no verification report exists for attempt 1. The build's own comparison of the old and the new reader found the fault: https://github.com/cbartens/bkit/issues/1316#issuecomment-8220253080

**Q1 — Task 12:** May the plan check stop at a code block that is never closed, instead of trying to read past it? The new code reads each part of the input on its own. It accepts a plan that lost a criterion when a comment quotes an earlier input and never closes the quote, and it refuses a good plan when the quote is closed. Taking the code out changes what the three planned tests of Tasks 10 and 12 expect. Full question: https://github.com/cbartens/bkit/issues/1316#issuecomment-8220285818
A) Fix now — the new code comes out, the check stops with the line number, and the three tests keep their inputs and expect that message
B) Try another rule — the code stays and gets a rule about the order of the parts, which nobody has built or tried
C) Accept — the code stays as it is, and both faults are known limits
Recommended: A) Fix now — step 1: it needs the least code and never passes a plan that lost a criterion in these cases
Default if unanswered: the run waits for you; taken as A when nobody can be asked

Owner (2026-12-30):

> Q72 A
