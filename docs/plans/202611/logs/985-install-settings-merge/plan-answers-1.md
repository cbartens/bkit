## Owner answers

The owner answered on 19 December 2026, relayed word for word by the manager: "985 as per your recommendations".

- **Q3 — How does bkit take back a bkit hook that a release removes outright?**
  - Answer: A) Add a third row shape for a hook command: the row names the file, the event and the exact command, and the prune strips that hook from its group with the moved-hook rule's group filter (an emptied group is dropped, a person's hooks stay). This adds one runbook task.
  - Decision: 985-hook-command-retired-row-shape (supersedes 787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted)
- **Q1 — Does the moved-hook cleanup become list rows?**
  - Answer: A) Keep the rule inside the one mechanism, and report what it strips through the same `retired-settings-entry` advisory and output lines.
  - Decision: 985-moved-hook-rule-kept-with-shared-reporting
- **Sensitive-file changes**
  - Answer: approved for `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/commands/install/upgrade.ts` and their `dist/` rebuilds.
  - Decision: none

The owner answered the three new Task 4 assumptions on 19 December 2026, relayed by the manager. He quoted each point and replied "ok" to each.

- **A hook row someone adds is accepted only if it names a `bkit-*` hook file.**
  - Answer: ok
  - Decision: none
- **A hook command has to match exactly, with no "looks similar" warning.**
  - Answer: ok
  - Decision: none
- **Task 4 tests only the function. Add the full upgrade test to Task 4, which brings the plan to 22 tests.**
  - Answer: ok. Add one Task 4 `TEST FIRST` integration test that registers a stand-in hook-command row and runs a real upgrade against a temporary consumer. It checks that the retired `bkit-*` hook is stripped from its group, that an emptied group is dropped, that the person's own hooks stay, and that the `retired-settings-entry` output names it. The assumption that the first release registering a real row adds this test is removed.
  - Decision: none

The owner accepted the rest of the plan on 19 December 2026, relayed by the manager.

- **Accept the rest of both plans, #985's Acceptance Scenario and Breaking Changes, and #1041 as a whole?**
  - Answer: Accept both
  - Decision: none
