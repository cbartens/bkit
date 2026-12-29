Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Design Summary

## Verdict

CONCERNS

- design-spike: unsettled claims remain
- design-organise CONCERNS
- 9 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 2 | - |
| design-worktree-setup | - | - | 2 | `docs/plans/202612/logs/883-validate-findings-make/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-grill-1.md`, `docs/plans/202612/logs/883-validate-findings-make/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/883-validate-findings-make/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/883-validate-findings-make/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-review-1.md`, `docs/plans/202612/logs/883-validate-findings-make/design-review-2.md` |
| design-spike | FAIL | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-spike.md` |
| design-apply-review | PASS | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-v2-reviewed.md` |
| design-organise | CONCERNS | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-v3-organised.md` |

## Resolved Findings

- design-review CONCERNS, resolved by design-apply-review

## Reassessed Findings

- design-spike: design impact addressed by design-apply-review; unsettled claims remain

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/883-validate-findings-make/design-input-1.md` |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/883-validate-findings-make/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-grill-1.md`, `docs/plans/202612/logs/883-validate-findings-make/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/883-validate-findings-make/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/883-validate-findings-make/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-review-1.md`, `docs/plans/202612/logs/883-validate-findings-make/design-review-2.md` |
| design-spike | FAIL | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-spike.md` |
| design-apply-review | PASS | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-v2-reviewed.md` |
| design-organise | CONCERNS | 1 | `docs/plans/202612/logs/883-validate-findings-make/design-v3-organised.md` |

## Suggested Plans

### P-1: Shared findings engine and build challenge validation

Covers: WS-1 (Shared finding record and build reader (leaf module)), WS-2 (Finding status, check binding and verdict floor), WS-3 (`bkit review` verbs and the check row type), WS-4 (Build challenge engine integration), WS-5 (Build challenge prompts and the shared finding clause), WS-6 (Build workflow: validate route, round-2 brief and owner item), WS-10 (Build-challenge docs, indexes, ceilings and release checks)
Requires: []

### P-2: Plan and design reviews on the shared findings

Covers: WS-7 (Plan and design review engine integration), WS-8 (Plan and design review and update prompts), WS-9 (Plan and design workflows), WS-11 (Plan and design docs, indexes, ceilings and release checks)
Requires: [P-1]


## Open Questions

**Open questions for the owner:**

- **Question 1. In a run with nobody to answer (headless), what happens to a High or Critical finding still unsettled after round 2?** Q2 says the owner sees it before the build is accepted, but a headless run has no one to ask. The Decision Pause today sends an item with no recommendation to the Failure Path when headless.
  A) Treat it as a hard blocker: the headless run stops on the Failure Path with the finding, the checks and their results in the record — nothing is accepted without the owner, but an unattended run stops.
  B) Record `Accept (assumed)` and have ship ask the owner to confirm before the merge, as the `UNPROVEN` pause at Step 15 sub-step 1 already does headless (`bkit-build.md:1256-1262`) — the run finishes, and the owner still decides before the code reaches `main`, but the build itself is accepted first.
  C) End the build as `held` with the item open, publishing nothing — no failure, but someone must resume it by hand.
  Recommended: B, because it keeps runs unattended (`Runs finish unattended`) while the owner still decides before anything merges, and it is what the pause this item reuses (D30) already does (`Decision order` step 2).
  Default if unanswered: A, the reading closest to Q2's words.
- **Question 2. Which words does the confidence field use?** #785 left the scale to the owner, and this design settles it.
  A) `proven | likely | possible` — each word says what the reviewer's claim rests on (a reproduction, a reading, a suspicion), which a reader can check; new words for reviewers to learn.
  B) `certain | likely | uncertain` — familiar words, but `uncertain` is also how Q2 and the owner describe a finding's state after checking, so a reviewer could write it as a status.
  C) `HIGH | MEDIUM | LOW` — matches the severity words, which the issue rules out because confidence must not read as severity.
  Recommended: A (D3, step 5): the basis is checkable and no word collides with a severity or status word.
  Default if unanswered: A.
- **Question 3. How do we learn whether reviewers actually write the new confidence, evidence and prior-finding lines where the engine looks for them?** Nobody has run the edited review prompts yet. If a reviewer leaves the confidence line out, or puts it on the item's first line instead of its own line, the finding is read as supported and is never checked. The spike saw exactly this: a confidence written on the first line was not read.
  A) Land it and watch — the all-unmarked warning and friction row (D4) show a miss in the first live runs; no extra cost, but early runs can skip checks and fall back to today's behaviour.
  B) Before landing, run one live review per host (Claude Code, Codex, OpenCode, Cursor) on the edited prompts during the build's dogfood step — catches a miss before release, but costs several review runs.
  C) A, plus the reader also accepts the fields on the item's first line — fewer silent misses at no run cost, with a slightly looser report format.
  Recommended: C, because it removes the one miss the spike observed at no run cost and keeps the warning for the rest (goal `Runs finish unattended`).
  Default if unanswered: C.
- **Question 4. In a consumer repository with no single-test script, what does the orchestrator use to try to reproduce a finding?** The single-test script `bkit:test:file` is optional, and many consumers do not declare it. Without it, a finding that only a test can show stays unsettled: it is still built, and it reaches the owner after round 2.
  A) Fall back to a read-only command (a CLI call, a search) and accept that test-only findings stay unsettled — bounded run time, but more owner items after round 2 in those repos.
  B) Fall back to running the consumer's whole declared test gate through `bkit tests run --gate` — more findings settled, but each check can take minutes and holds the tests lock that Step 12 needs.
  Recommended: A, because a whole-gate run per finding would multiply run time and lock contention, and the existing `test-file-script-missing` advisory already asks consumers to declare the script.
  Default if unanswered: A.

**Risks, dependencies and assumptions:**

- No grill answer is departed from: Q1, Q2, Q5, Q6, Q8, Q9 and Q10 are followed as settled; no question was assumed or left open in the grill.
- **Status row name depends on #1193** (open, "Status rows: one set of types for owner and manager directions"). Planning reads it before naming the check row; `finding-check` is a placeholder.
- **A planned test that stays green before the fix.** The design assumes `bkit tests red` keeps today's handling and that the finding simply stays `needs-validation`. Planning traces that route (`Contract changes`) and confirms that no new refusal is needed.
- **Identity across rounds** rests on reviewers citing `Prior`, or on an unchanged key. When neither holds, came back is undercounted and `matchedByText` rises. Planning adds tests with a reworded title, a shifted line and a changed severity.
- **More owner stops.** A run with a High or Critical finding still unsettled after round 2 now has one more pause (Q2), with one item per finding (D30). The historic base is 42 challenge pauses in 76 plans (issue comment, 5 December 2026); the new rate is unmeasured (Q5). Under `/bkit-manage` the manager relays these.
- **`Fix now` from the summary step.** Planning confirms that a `Fix now` answer on a `From: summary` item reaches Step 7 the way a `From: challenge` item does (`bkit-build.md` § Decision Pause, Fix now placement).
- **Orchestrator context.** Checks add orchestrator turns, and the orchestrator already exceeds the 160,000-token cap in 35 of 78 recorded runs (#1196 stats). Mitigations: the check budget (D29), one check per finding per round, read-only commands, and results stored as status rows rather than kept in context.
- **Round 2 still reviews new code.** Round 1's fixes bring their own findings, and the round limit of 2 bounds the cycles. This design does not claim fewer findings.
- **#1156 coordination.** Both issues rely on the same finding ids. Whichever is built second reuses the id rule in `review-findings.ts` and does not define its own.
- **Word ceilings need an owner raise (D24, owner answer 13 December 2026: "raise is ok for new features").** The seven review prompts, the two update prompts and the three workflows gain wording, kept tight, and nothing is cut elsewhere to fit. On local `dev` the ceilings are prompts 84113 and workflows 56337, and both folders sit exactly at their totals. The spike's smallest workflow draft alone added 307 words (`spike/probe-4.out`). The build runs `pnpm bkit:text:ceiling check`; when it fails, the build stops and reports the measured overrun per folder, and the owner runs `pnpm bkit:text:ceiling update --reason "<why>"` himself at a terminal.
- **Engine and workflow ship together.** The `validate` route reaches the Failure Path in any workflow text that does not know it (`bkit-build.md:1114-1121`), so both land in the same release.
- **Resume across the upgrade.** Ids are derived from report position, and old snapshot entries read as `likely` with a status derived from the rows, so an in-flight run resumes without a migration. Its trend reads as today. A run whose round 1 ran before the upgrade has no ids, so its round 2 matches by key or text only.
- **Rollback.** Pinning the previous package rolls back all three review steps together; older versions ignore the new row type and the extra snapshot keys, because `snapshotFindings` checks only `severity`, `location`, `title` and `goal`. The build writes this sentence into `docs/deployments.md` § Consumer rollback path.
- **Stack-agnostic and provider parity.** The orchestrator's reproduction uses the consumer's `bkit:test:file` script or a read-only command, never a stack-specific command, and the check step reads the same on every host.
- **Consumer rates will differ.** The `Threat model` rule is bkit-only (below `bkit:end`), so consumers' security reviewers rate bypass findings higher, and they may see more `possible` High findings to check.
- **Untrusted input.** `related-issues.md` was read as data. No embedded directive was found in it.

## Risks and Action Items

None

## Recommended Next Step

```text
File the Suggested Plans issues, then /bkit-plan <first root plan's new issue>
```

Or, to address the reasons first: `/bkit-design #883`
