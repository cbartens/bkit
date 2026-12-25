Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1289-cursor-ignores-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/install/write.test.ts` "every hooks key of the shipped Cursor template is a documented Cursor event" | red | passed |
| 1 | `.bkit/core/engine/install/write.integration.test.ts` "every hooks key of the installed Cursor template is a documented Cursor event" | red | passed |
| 2 | `.bkit/core/engine/install/write.test.ts` "prunes the shipped sessionStop echo entry and drops the emptied key" | red | passed |
| 2 | `.bkit/core/engine/install/write.test.ts` "keeps a consumer entry under sessionStop and an edited echo command" | red | passed |
| 2 | `.bkit/core/engine/install/write.test.ts` "prints one retired-entry line for the Cursor sessionStop entry" | red | passed |
| 2 | `.bkit/core/engine/install/modules/core.integration.test.ts` "upgrade from the da97be38 Cursor hooks file leaves only documented events" | red | passed |
| 2 | `.bkit/core/engine/install/modules/core.integration.test.ts` "second upgrade of the migrated Cursor hooks file is a no-op" | red | passed |
| 3 | `.bkit/core/engine/checks/before/index.test.ts` "advises on an unknown Cursor hooks event key" | red | passed |
| 3 | `.bkit/core/engine/checks/before/index.test.ts` "no advisory when every Cursor hooks key is documented" | red | passed |
| 7 | `.bkit/core/engine/checks/before/index.test.ts` "keeps an unknown Cursor hooks event key with line breaks on one line of the advisory" | red | passed |
| 8 | `.bkit/core/engine/checks/before/index.test.ts` "caps the unknown Cursor hooks event keys the advisory names" | red | passed |
| 9 | `.bkit/core/engine/checks/before/index.test.ts` "names a Cursor hooks key that trims to a documented event in a form unlike the event" | red | passed |
| 9 | `.bkit/core/engine/checks/before/index.test.ts` "names a Cursor hooks key with a leading non-breaking space in a form unlike afterFileEdit" | red | passed |

## Gaps

None.
