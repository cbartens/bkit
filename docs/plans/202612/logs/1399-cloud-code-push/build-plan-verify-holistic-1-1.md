Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (the plan's own two groups; the issue's TASKS 3, 4 and 5 are out of scope)

## Integration Gaps

0

## Previously Attempted

None for the holistic check. The last group reports, `build-plan-verify-1-1.md` and `build-plan-verify-2-3.md`, are both `PASS`.

## Notes

All seven tasks are satisfied, and the two groups work together. All checks ran on Linux, on Claude on the web, as `root`, without the `setpriv` prefix unless named.

**The two groups together.** Group 2 rewrote the wrapper that group 1's start script and package scripts run under, so I cancelled both together on a pseudo-terminal, once per case. No run left a process behind or went on to the next command in the chain.

<!-- prettier-ignore -->
| Command under `bkit-test-awake.mjs` | Ctrl-C | `kill -TERM` |
| --- | --- | --- |
| `bkit-test-powers.mjs sleep` | 130 after 0.01 s | 143 after 0.01 s |
| `--shell` chain with `bkit-test-powers.mjs sleep` | 130 after 0.07 s | 143 after 0.06 s |
| `--shell` chain with a background job, then the start script | 130 after 5.08 s | 143 after 0.06 s |
| `--shell` chain, a background job started below the start script | 130 after 5.08 s | 143 after 0.12 s |

- TASK 2's slow `ps` check still holds on the final wrapper: `a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants` passes with a `ps` that takes 350 ms longer.
- Both copies of the wrapper and of its test are identical. The 6.4.0 fixture and the `v6.2.0` text have the two hashes in `SHIPPED_AWAKE_HASHES`.

**Tests run for this report, all exit 0:**

- `pnpm bkit:test:awake`: 60 tests, 59 passed, 1 skipped (macOS only).
- The 8 files under `commands` with permission tests: 1354 passed, 1 skipped. `build-plan-verify-1-1.md` names that skip as an existing `skipIf` for `root`.
- `machine-lock.integration.test.ts`: 118 passed. `husky-pre-push.integration.test.ts`: 156 passed, with the stand-in `rm` first on `PATH`. So the 20 failures measured before the build are gone.
- `guardrails-tiers`, `package-json`, `ledger-integrity`, `dogfood-templates`, `core.integration` and `test-file-script.integration`: 410 passed. `bkit-gate-changed.test.mjs`: 25 passed.
- Locked folder first on `PATH`, with the `setpriv` prefix: `start` and `end`, exit 0.
- `bkit:check:dist`, `bkit:slop:delta` (0 findings), `bkit:text:ceiling check`, `bkit:lint:prose` (0 errors) and Prettier on the changed scripts and docs pass.

**The two late additions fit the code:**

- The sentence in `.bkit/core/.bkit/templates.md` matches `cancelShell`. The installed copy differs only in its managed marker line. The template tests pass (620 in 6 files).
- `.bkit/version` changed by one line, the new hash of `.bkit/templates.md`. I logged no gap: it is the mechanical result of the sentence that the manager ordered, and it changes no check.
- The deferral row `1399-cloud-code-push-ctrl-c-rare-leftovers` is `OPEN`, `LOW` and `low-severity`. By that row, the landing review found nothing above LOW, so TASK 7's condition for taking the wrapper back does not apply. The review itself was not among my inputs.

**Approvals:**

- `build-decision-1-1.md` (owner, `Accept`) covers group 1, and `build-decision-1-2.md` (owner, `Fix now`, "Q35 A") covers the Ctrl-C rule. `approvedSensitive` prints `null` for both. For the first, the command compares its list with the plan's current list, which has since gained TASKS 6 and 7. The second is not a plan review.
- TASK 6's small corrections (folder lookup, `readTable`, process group) are approved only by the manager. As in the group reports, that is no gap, because they make the accepted behaviour true.

**Not proven by this report:**

- The run from the packed package used group 1's wrapper, and group 2 changed the wrapper after it. The upgrade code did not change since, its integration tests pass with the final wrapper, and a dry run of `npm pack` lists the wrapper, `core.js` and `templates.md`. I may not install, so I did not repeat it. Proposal: repeat the packed run once before landing, as `.agents/rules.md` § Repo Authoring (`Packed package check`) asks.
- Relied on from earlier reports, on unchanged code: the guard test with a forced CPU clock (TASK 1), the hook tests with a stand-in `direnv` (TASK 3), and the 20 or more runs of each Ctrl-C case (TASK 7).
- Nothing was run on macOS. No whole push has used the new test start yet; the plan leaves that to the run's last push.

**Outside the tasks:** the knowledge row `third-copy-fixture-of-a-shipped-script-trips-duplicate-signature-slop` still advises an `ignores` entry in `slop-scan.config.json`. The build solved it by naming the fixture `.mjs.txt`. Proposal: update that row.

**Test-first audit:** no new report was supplied for this step. The latest, `build-tests-green-2-3.md`, has 0 gaps and 0 unproven. Its taken-over tests are described in `build-plan-verify-2-3.md`.

## Identified Gaps Log

None

