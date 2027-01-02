# Red evidence for one corrected planned test

Test: `.bkit/core/engine/commands/workflow/tests.test.ts` `progress counts new report lines but not the run journal`

The manager decided the correction (Q2 A): the command starts in a Git folder, and the folder without Git goes in only as `--checkout`. No expectation changed.

<!-- prettier-ignore -->
| Run | Where | Result |
| --- | --- | --- |
| Corrected test, as it is | isolated checkout of `fc3a8ce65` (planned tests, no code) | Fails at line 654, the same message as the first red record: the field `extendedMs` does not exist yet |
| Corrected test with the three `extendedMs` lines taken out, in that checkout only | the same checkout | Fails at the intended assertion, after the new report line: expected `chargedMs` 0 and `remainingMs` 1000, got 800 and 200, so the new report line was charged |
| Corrected test, as it is | the branch with the code | Passes (whole file: 339 of 340; the other one is `exit 5 when the artifact cannot be written; the verdict is still printed`, fixed on `dev` by `b817c2791`) |
