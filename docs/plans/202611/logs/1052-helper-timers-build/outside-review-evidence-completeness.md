# Formal gate evidence comparison

The second outside-review round started from `e3c00b1fd6a8688b16db2fea436860091373533a` in `.worktrees/1052-helper-timers-build` on 2026-11-27. Times below are AEST. The original full-suite and planned-test receipts belong to `70a8500d15fa56cd1454841ccdb7b05949ed4bf8`.

## Reproduction

At 14:55:33 the named FIFO run `1052-review2-before` replayed the three findings through the compiled CLI in an isolated Git fixture. The formal gate exited 1 with two failed cases in two XML files. After one report was removed, diagnosis ran the surviving file, returned PASS and reported only one failure. A newly generated checkout-relative `evidence/gate.log` made an unchanged source appear changed. Removing only the optional `source` discriminator from a local receipt made its tested commit appear unverified. The reproduction exited 0 at 14:55:39. Three targeted Vitest regressions then failed on their respective assertions in `1052-review2-red`, 14:58:24–14:58:27, exit 1.

## Acceptance criteria

A missing or substituted report must leave both formal failures undetermined. Complete reports must allow distinct matching reruns to pass. A byte-identical report copy contributes once to diagnosis while both occurrences remain in the formal count. A checkout-relative raw log and XML reports may be recognized as gate outputs only when their receipt and tested tree establish their identity. A real source edit, an unrelated sibling file, or a missing tested snapshot must leave the comparison unknown.

## Revised results

The rebuilt CLI reported two formal failures, two undetermined and zero reruns after one of the two reports was removed. With both reports present it ran both files and returned diagnostic PASS. With a byte-identical report copy it kept the formal count of two and ran the file once. Two same-name originals in one report compared with a single passing case stayed unknown. The wrong-class case also stayed unknown.

The checkout-relative log and reports verified on an unchanged checkout. An unrelated file in the directory, an overwritten pre-existing file and a new source file selected as the log each prevented a passing comparison. A schema-valid local row with its tested commit and no source discriminator verified. Removing the tested commit or editing a tracked source file yielded unknown and zero reruns. All ten compiled CLI comparisons checked that the status ledger, formal log and available XML reports retained their bytes.

All gates below ran in `.worktrees/1052-helper-timers-build` on November 27. Exit 75 during FIFO admission reserved the same name for the next submission. No tests ran on those admissions.

<!-- prettier-ignore -->
| FIFO run | Physical start–exit (AEST) | Exit | Observed result |
| --- | --- | --- | --- |
| `1052-review2-focused` | 15:08:57–15:09:38 | 0 | All 349 focused tests passed. Four queue admissions exited 75 before the run. |
| `1052-review2-cli` | 15:09:59–15:10:10 | 0 | All ten compiled CLI comparisons and 134 decision tests passed. |
| `1052-review2-static` | 15:10:30–15:10:32 | 1 | The test linter rejected a conditional in a new regression. The two assertions now run in sequence. |
| `1052-review2-static-final` | 15:11:08–15:11:43 | 1 | The revised regression passed. The static gate flagged two read errors that lacked a diagnostic message. |
| `1052-review2-confirmed` | 15:13:04–15:15:04 | 0 | The static gate passed with zero added or worsened findings, all ten compiled CLI comparisons passed, and all 483 tests passed across six files. |

The CLI rebuilt successfully. The text ceiling check passed at 77,966 prompt words and 57,687 workflow words. The original closing journal still has Git blob `963124021f22587f9ec488286b6c48cafe2b0d6d`.
