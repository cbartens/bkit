Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1316-build-takeover-gaps-plan.md
Group: 2
Verify attempt: 6

The seven gaps stand in `build-plan-verify-2-6.md`. They are not repaired one by one: with "Q67 A" the owner chose to replace the hand-written Markdown reader of the plan check with the parser `marked` ([Q67](https://github.com/cbartens/bkit/issues/1316#issuecomment-8214780884)).

- Tasks 8 and 13: the new reader closes five of the six gaps of Task 8 and both forms of the exceptions from "Q63 A", which no longer apply.
- Task 8, bare lines that the plan turns into bullets: stays refused, and the plan now names it as a known limit. The owner saw this limit in the table of Q67.
- Task 6: both gate scripts skip an entry in the report folder that is not a file, because Task 6 promises that what passes and what fails does not change.
