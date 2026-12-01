# Supplemental repair 1 result

> [!CAUTION]
> **Purpose:** Record the plan correction, its checks and its open local delivery.
> **Rules:** Preserve historical workflow evidence. Distinguish verified plan changes from unimplemented acceptance tests.

## Outcome

The revised canonical plan addresses all four supplied findings. No finding is accepted. Three implementation tasks own sixteen red-first tests and the adapted lock/refusal preservation coverage. The pinned base remains `224c20accf62f32de6f867963cce3fba5ce95aa7`; the original build remains read-only at `23e46b6944b3d46e4e563baeba87108b67c50ca9`.

<!-- prettier-ignore -->
| Finding | Plan repair |
| --- | --- |
| Proposed preservation tests did not exist, and the real lock fixture used an unbound legacy row. | Task 2 creates the new compatibility fixture and adapts the actual lock test with a producer-created capture, verified runner entry and retained null/lock assertions. Separate legacy coverage proves no runner entry. The test matrix includes this preservation coverage without inventing a red. |
| Sorted nested reports can change plain-base case order. | Task 2 restores the pinned pre-feature enumeration contract and specifies a root/nested fixture with literal `some`, 2/1/1/0 numeric results and the full ordered case array. The oracle comes from the pinned pre-feature CLI, not held-to-held comparison. |
| Latest-row lookup cannot identify the intended failure when one journal reuses a log path. | Task 2 produces both genuine failures in the same journal and active boundary at the same normalized path. Existing CLI inputs must select one proven candidate or return unknown without a selected denominator, cases or rerun. Both original outcomes and captures remain intact. |
| Shared outputs can be cleared before a waiting child acquires its lock. | Task 1 assigns exclusive execution paths before any output initialization, seals only its own completed generation through row publication, and then publishes compatibility views. Two overlapping executed runs and a queue-only contender exercise distinct cases; the contender cannot alter another generation or publish a formal result. |

## Independent review

<!-- prettier-ignore -->
| Report | Exact result | Disposition |
| --- | --- | --- |
| `plan-repair-1-review-1.md` | PASS, 0 failures, no redesign | All four corrections verified. |
| `plan-repair-1-review-2.md` | CONCERNS, 1 failure, no redesign | Resume test ownership moved to the task that introduces its behavior. |
| `plan-repair-1-scope-check.md` | CONCERNS, 1 failure, no redesign | Bound-capture lock/refusal coverage added to the matrix. |
| `plan-repair-1-review-2-recheck.md` | PASS, 0 failures, no redesign | Prior finding resolved. |
| `plan-repair-1-scope-recheck.md` | PASS, 0 failures, no redesign | Prior finding resolved; all four repairs retained. |

## Check outcomes

<!-- prettier-ignore -->
| Check | Exit | Evidence |
| --- | --- | --- |
| Initial repair static plan-check | 0 | Four tasks, sixteen tests; zero structural/existence findings. This precedes the review correction. |
| Corrected repair static plan-check | 0 | Three tasks, sixteen tests (5/7/4); zero structural/existence findings. Ledger references checked. |
| Promoted, formatted canonical static plan-check | 0 | Three tasks, sixteen tests; zero structural/existence findings. |
| Initial canonical Prettier check | 1 | Formatting warning on the canonical file. |
| Canonical Prettier write and recheck | 0 | All matched files use Prettier code style. |
| Canonical versus reviewed draft | 0 | Canonical bytes equal the configured formatter's output for the independently reviewed draft. |
| `pnpm bkit:text:ceiling check` | 0 | `[bkit:text:ceiling] ok — prompts 81157, workflows 57160` |
| `git diff --check` | 0 | No whitespace errors. |
| `1052-plan-repair-order` isolated reader probe | 0 | Both readers return two failures; pinned order is root then nested, held order is nested then root. See `plan-repair-1-order-evidence.json`. This is a reader-level probe, not a full CLI compatibility test. |

The reader probe's load admissions at 07:30:13Z, 07:31:23Z and 07:33:00Z returned 75 before queue entry at one-minute loads 15.96337890625, 29.60595703125 and 43.50732421875. No test executed during those admissions. The same run entered FIFO at 07:37:39Z (load 9.27685546875), re-entered at 07:39:04Z (7.6787109375), 07:40:16Z (6.68505859375) and 07:41:40Z (8.61767578125); each queue wait returned 75 without executing the probe. It re-entered at 07:43:11Z (6.91748046875) with a 600-second queue-wait window, retained its place and eventually executed once with exit 0. Only the queue-wait window changed; no test timeout or assertion changed. The probe created fixtures only under this plan worktree's `tmp/`; it read the two compiled report readers without writing to the held build.

Static plan parsing, formatting, symbol checks and ledger-reference checks are not test-suite executions and ran without occupying a test slot. No implementation unit, integration, end-to-end or live test suite ran in this correction. The planned acceptance tests remain implementation work.

## Local delivery

This is separately attributable repair `1052-plan-repair-1`, not a resumed or newly closed engine run. The old status, review, summary, local-close and telemetry rows remain unchanged. Promotion archived the preceding canonical plan at `docs/plans/202611/archive/20261127T074932Z-1052-gate-evidence-plan-plan.md`. The machine-readable repair receipt records commit identity and artifact hashes.

Publish remains false. Delivery stays open for the manager's fresh independent check. No remote action, main-checkout edit, push, pull request, landing, owner attestation, new ledger row or implementation change was performed. No host permission refusal occurred during this repair.

Removes: unsupported fixture assumptions, held-to-held compatibility claims, latest-row attribution for ambiguous reused paths, and shared-output ownership gaps before capture.
