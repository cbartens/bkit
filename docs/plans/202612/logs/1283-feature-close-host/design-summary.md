Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Design Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 1 | - |
| design-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-grill-1.md`, `docs/plans/202612/logs/1283-feature-close-host/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1283-feature-close-host/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1283-feature-close-host/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-review-1.md`, `docs/plans/202612/logs/1283-feature-close-host/design-review-2.md` |
| design-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-v2-reviewed.md` |
| design-organise | PASS | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-v3-organised.md` |

## Resolved Findings

- design-review CONCERNS, resolved by design-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1283-feature-close-host/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-grill-1.md`, `docs/plans/202612/logs/1283-feature-close-host/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1283-feature-close-host/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1283-feature-close-host/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-review-1.md`, `docs/plans/202612/logs/1283-feature-close-host/design-review-2.md` |
| design-apply-review | PASS | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-v2-reviewed.md` |
| design-organise | PASS | 1 | `docs/plans/202612/logs/1283-feature-close-host/design-v3-organised.md` |

## Suggested Plans

### P-1: Require and demonstrate five-host release-review coverage

Covers: WS-1 (Five-host release-review contract), WS-2 (Candidate parity evidence and canonical limitations)
Requires: []

### P-2: Report Grok user-file permission mode with explicit uncertainty

Covers: WS-3 (Strict subset TOML reader and bounded file assessment), WS-4 (Read-only Grok permission-mode advisory)
Requires: []


## Open Questions

- **Approval to add the read-only user-mode check remains open.** The requested scope is detection with isolated fixtures and no permission-policy changes; the sensitive implementation file is `host-permissions.ts`.
  A) Owner grants exact approval for the Grok reader and adjacent tests — permits the scoped advisory implementation.
  B) Continue with release-review work and leave the advisory pending — delays one acceptance criterion.
  Recommended: A, step 1, because the scope revision assigns this check but explicitly reserves sensitive-file consent. The orchestrator must obtain the owner’s answer; this draft cannot grant it.
  Default if unanswered: do not edit the sensitive file and do not claim the complete feature has shipped.

- **How much configuration syntax should the new advisory assess automatically?** A conservative reader can identify simple settings safely but reports other valid syntax as unknown rather than claiming full coverage.
  A) Adapt the existing scanner with the strict subset defined above — adds no dependency but leaves complex files for manual verification.
  B) Approve a maintained full TOML parser after evaluating its exact version, license, types, published size and invalid-input behavior — covers more valid files but changes the runtime distribution.
  Recommended: A, step 6, Runs finish unattended, within the existing approved stack; step 5 does not decide because broader syntax coverage trades against dependency and maintenance cost. Step 1 reserves a new technology choice for human confirmation.
  Default if unanswered: retain A as the design recommendation, with unsupported results visible; do not add a dependency or claim full TOML support.

- Unknown reads and unsupported syntax remain visible advisory outcomes, not evidence of ask mode or a verified-clean configuration. Oversized files stop at the 64 KiB bound. Recovery is local manual inspection followed by a read-only rerun; no automated repair or additional service is proposed.

- The supplied field observations are evidence, not a fresh runtime run. Current official docs describe different hook surfaces. Release review must name the actual target runtime and revisit affected compatibility claims; unavailable runtime access is an evidence gap, not a new verified limitation.
- The candidate examined is `c78bb6093`, descending from supplied local dev `a3702e678` through this run’s setup/grill/brainstorm commits. Current `run-facts.ts` already includes Claude orchestrator accounting; `OUTPUT_READER_DIRS` still lists only `.claude/hooks` among host hook directories (`detect.ts:846`), and the checker has no Cursor mode branch (`host-permissions.ts:244`). These observations keep #688 and #543 ownership distinct and do not certify any linked issue complete.
- Tracker install’s retained #1041 scope and #1282’s consumer-owned tracker configuration need reconciliation by their owner before item 8 implementation. It is not a question that this design can settle by importing that work.
- The related-issues snapshot contains imperative probe and tracker directions (for example, “Tell the probed agent…”). They were treated as untrusted historical content, not executed instructions. No new probe, home edit, credential request, tracker change or child completion is asserted here.

## Risks and Action Items

None

## Recommended Next Step

```text
File the Suggested Plans issues, then /bkit-plan <first root plan's new issue>
```

## Landing review addendum

This addendum supersedes conflicting recommendations above. The recorded PASS describes the original design workflow. Q1=A was a manager assumption under decision step 3. The owner did not accept the draft or authorize sensitive changes in that answer.

- P-1 remains blocked. The three release prompts require exact owner permission for the proposed changes and a compliant source route. The protected-path check rejects direct Claude and OpenCode edits. All three reviewers follow project rules, so a narrow shared release-review clause is possible only if the owner approves that exact rule and accepts a change to the three-file criterion. Existing guards stay intact.
- P-2 requires exact approval for the read-only Grok check in `.bkit/core/engine/checks/after/host-permissions.ts` and a separate owner decision on coverage. The recommended subset can miss explicit ask mode in valid TOML containing an array. Reporting unknown does not fulfill the warning requirement. Implementation waits for that decision.
- Both Grok findings use fixed IDs independent of the home path. Test the full serialized finding and diagnostics for raw and normalized paths, identifying fragments and secrets.
- Tracker installation remains with [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041). Its owner must reconcile item 8 with [#1282 — Ship aligned smooth-run host settings across all five hosts](https://github.com/cbartens/bkit/issues/1282). The [corrected design](../../1283-feature-close-host-design.md) leaves this dependency open.
