# Diagnostic and base comparison results

The [preceding receipt](outside-review-evidence-completeness.md) records the original red regressions and intermediate commit `e6e7a45534c868ca7c8c3912916bb3d0f95aff94`. This entry supersedes its result contract. The published formal gate row and base decision reader match the contracts on `e3c00b1fd6a8688b16db2fea436860091373533a`.

## Counts and identity

The base comparison counts the cases in its available reports. Its `failing` and `undetermined` fields remain numeric. The separate `diagnostic.formalFailures` reads the formal receipt's count and preserves null when it was unknown. The diagnostic checks the full saved list of failing names and the count against the available cases. It uses the tested commit from either supported form of the local receipt.

<!-- prettier-ignore -->
| Compiled CLI fixture | Base failing count | Diagnostic formal count | Diagnostic verdict | Files rerun |
| --- | --- | --- | --- | --- |
| Both original files present | 2 | 2 | PASS | 2 |
| One original report missing | 1 | 2 | unknown | 0 |
| Two counted occurrences with the same saved name and only one distinct case in the reports | 2 | 2 | unknown | 0 |
| A copy added to a report of one recorded failure | 2 | 1 | PASS | 1 |
| Checkout-relative raw log and failed-case XML on unchanged source | 1 | 1 | PASS | 1 |
| Local row with optional source omitted | 1 | 1 | PASS | 1 |
| Missing tested commit | 1 | 1 | unknown | 0 |
| Tracked source edited after the formal gate | 1 | 1 | unknown | 0 |

The optional diagnostic emits the same top-level base result as the base-only command. Receipt labels are unique. When two formal occurrences share a label, a later pair of identical reports cannot establish whether one distinct original was lost. The diagnostic leaves that comparison unknown. The integration fixture replaces a report containing a different failure message with a copy to verify this limit.

The source check recognizes the receipt's newly created raw data log and the individual XML files whose failed cases reconcile to the receipt. They must be regular, non-executable files absent from the tested tree. Hashes observed during diagnosis check that those files remain stable through the comparison. Unrelated siblings, including XML inside the reports directory, remain in the source comparison.

## Verification

The CLI rebuilt in `.worktrees/1052-helper-timers-build`. On 2026-11-27, the FIFO admitted `1052-review2-contract` at 15:20:31 AEST with a one-minute load of 2.84. It exited 0 at 15:22:21. All eleven compiled CLI comparisons passed. Six affected suites passed all 483 tests, including the existing decision-reader suite. The static gate passed with zero new or worsened findings. The text ceiling check passed at 77,966 prompt words and 57,687 workflow words.

The original closing journal retains blob `963124021f22587f9ec488286b6c48cafe2b0d6d`. The original full-suite and planned-test receipts still refer to the held build at `70a8500d15fa56cd1454841ccdb7b05949ed4bf8`.
