# Brief: group 6 — Planned tests the build took over (tests)

Plan: Plan and Design Reviews on Shared Findings Implementation Plan

## Why and what

### Context

This plan covers **Suggested Plan P-2** (**WS-7**, **WS-8**, **WS-9**, **WS-11**) from `docs/plans/202612/883-validate-findings-make-design.md` for `#1238`.

- **Workstreams covered:** WS-7 (plan and design review engine integration), WS-8 (plan and design review and update prompts), WS-9 (plan and design workflows), WS-11 (plan and design docs, indexes, ceilings and release checks).
- **Workstream dependencies:** Prerequisite **P-1** (WS-1, WS-2, WS-3, WS-4, WS-5, WS-6, WS-10 — shared findings leaf module `review-findings.ts`, `bkit review open`/`check` verbs, `finding-check` status rows, build challenge integration) is already landed on `origin/dev` (`620a97b7f`, `#1237`).
- **Scope note:** Parent design sections belonging to P-1 are context only, not backlog for this plan. Per the 15 December 2026 issue comment, verification also checks that a quieter second review is justified by confirming a real omission is covered while an intentional exclusion is preserved, with zero dropped valid findings or unnecessary scope expansions.

**Related Issues:**

- #883 — Validate findings and make review converge (open) — https://github.com/cbartens/bkit/issues/883
- #1156 — Update step: engine judges whether each review finding was applied (open) — https://github.com/cbartens/bkit/issues/1156
- #785 — Review findings: add a confidence level next to severity (open) — https://github.com/cbartens/bkit/issues/785
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1196 — Friction report: 26 entries from bkit 6.3.0 (open) — https://github.com/cbartens/bkit/issues/1196
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (open) — https://github.com/cbartens/bkit/issues/1164
- #1094 — Manage: v6.4 milestone (open) — https://github.com/cbartens/bkit/issues/1094
- #1092 — Manage: Future Releases milestone (open) — https://github.com/cbartens/bkit/issues/1092

---

### Narrative

Three review steps report findings in one shared format: the build challenge, plan review (with its scope check) and design review. For each finding the next step and the owner see what it is, its severity, how sure the reviewer is and on what basis, the evidence, and whether it is confirmed, rejected with a reason, or still needs checking. When a serious finding rests only on a guess, the orchestrator tries to reproduce it before a fix is planned; a build challenge re-review looks at the code changed since round 1 plus the findings still open, so rounds end, and a check that never ran never counts as a pass.

### Success Criteria

1. The build challenge, plan review (both reviewers and the scope check) and design review write findings with severity, confidence, evidence and location, and the engine gives each finding a stable id and its status; build challenge findings keep the in-goal mark of #1177. Reports written before the change still read, with a missing confidence counted as unmarked.
2. No distinct finding is lost when reports are merged, when a Decision Pause accepts a finding, or when plan review round 2 overwrites its round-1 files; every finding still open carries over to the next round.
3. Before a fix is planned, the orchestrator checks each High or Critical finding (plan and design: each `CRITICAL` item) whose reviewer only suspects it, running a reproducing test or command first. A disproved finding is not built and its reason is kept where the owner sees it; one still unsettled after the last challenge round stops the run, attended or headless, once the safe routine checks finish, and the run goes on only when a human grants more rounds (Q2, D34).
4. A build challenge round 2 reviews the code changed since round 1 plus the open findings, widens to the file of any earlier finding whose evidence a later change touched, and marks each finding new or came back; that split is printed for #1192.
5. A missing report, a finding never checked, or a spent round budget never yields a PASS.

### Out of Scope

All items below are declared out of scope by the parent design (`docs/plans/202612/883-validate-findings-make-design.md` § Out of Scope) or covered by prerequisite P-1 (`#1237`), with existing deferral rows in `docs/deferrals.jsonl`.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Checking that `bkit-plan-update` and `bkit-design-update` applied every finding id | `Exempt`: this plan defines `P`/`D` finding ids and skips `rejected` items; judging whether updates applied the rest is a separate issue (D9). | `#1156` (existing deferral `883-oos-update-steps-applied-check`) |
| Audit, build verify, and ship deferred sweep reports | `Exempt`: parent design Q8 restricts the shared finding format to build challenge, plan review (with scope check), and design review. | Future phase (existing deferral `883-oos-shared-finding-format-audit-verify-sweep`) |
| Checking `OPTIONAL` (plan/design) or `MEDIUM`/`LOW` (build) findings before apply/build | `Exempt`: parent design Q2/Q9 and D5 restrict orchestrator checks to `possible` `CRITICAL` items in plan and design reviews. | Future phase (existing deferral `883-oos-validate-medium-findings`) |
| Measured comparative trial of review quality before vs after, and review health stats | `Exempt`: owner dropped the comparative trial (Q5, `883-decide-review-practices-without-comparative-trial`). | `#43` / future phase (existing deferrals `883-oos-measure-check-quality`, `883-oos-review-health-stats`) |
| SARIF writer, seeding `bkit:test:file`, and merging duplicate location matchers | `Exempt`: reports stay Markdown with in-repo readers; existing advisories and P-1 matchers suffice. | Future phase (existing deferrals `883-oos-sarif-writer`, `883-oos-seed-test-file-script`, `883-oos-merge-location-matchers`) |
| Plan review round limit above 2 or design review second round | `Exempt`: parent design keeps plan review bounded at 2 rounds (`plan-review-fail-gets-one-bounded-re-review`) and design review at 1 round (D12). | Parent design § Out of Scope |

### Sensitive-file changes

**Sensitive-file changes:** None — no CI workflow, hook, guard, permission file, secret config, or `scripts/gate/bkit-text-ceiling.json` is edited by agents (any word-ceiling raise required by the new prompt/workflow wording is run by the owner at a terminal per D24).

## Where it fits

- Group 1: Shared section-item findings engine, steps finish, review open and verdict floor — done
  - TASK 1: Add plan and design section-item parsing, merging, `OPTIONAL` snapshot support, caller widening, and section verdict flooring to `review-findings.ts` and `challenge.ts` — done
  - TASK 2: Wire `bkit steps finish` for `plan-review` and `design-review` to validate item shape, type `Step.reviewFindings`, write snapshots, and sync `cli.md` — done
  - TASK 3: Extend `bkit review open` and `bkit review check` for plan/design snapshots, rejected/unsettled rendering, no code diff outside `build-challenge`, and `cli.md` sync — done
  - TASK 4: Wire the `reviewVerdict` floor into all `plan-review` and `design-review` verdict readers (`summary-findings.ts`, `summary.ts`, `status.ts`) — done
- Group 2: Plan and design prompts, workflows, documentation, mirrors, ceilings and dogfood verification — done
  - TASK 5: Update plan and design review and update prompts through `.bkit/instructions.md` § Clauses and sync (WS-8) — done
  - TASK 6: Update `bkit-plan.md` and `bkit-design.md` for `possible` `CRITICAL` checks, Spike check recording, resume-safe validation, and round-2 open-list carry-over (WS-9) — done
  - TASK 7: Update docs, indexes, mirrors, `dist/` build, capability graph, word-ceiling check, and dogfood verification (WS-11) — done
- Group 3: Challenge round 1 findings — done
  - TASK 8: Quoted inline-code field markers in finding titles or Evidence sub-lines corrupt Location/Confidence/Prior parsing and reject valid or legacy reports — done
  - TASK 9: `status route` feeds all historical rejected checks into `checkStaleEvidence`, letting a superseded stale rejection discard a fresh re-check and floor PASS to CONCERNS — done
  - TASK 10: `deriveFindingStatuses` excludes stale current-round checks from `checksUsed`, causing `review open` `needsValidation` to emit over-budget findings that crash `review check` with exit 25 — done
  - TASK 11: Double-quoted `{FINDING_KEY}`, `{CHECK_WHY}` and `{CHECK_RUN}` in `bkit-plan.md` and `bkit-design.md` `review check` commands execute embedded backticks or `$(...)` and echo expanded `$VAR` secrets unscrubbed — done
  - TASK 12: `extractSectionTitle` drops the next sentence when punctuation follows a bold lead, collapsing distinct findings into one key and dropping the second CRITICAL finding — done
- Group 4: Challenge round 1 findings — done
  - TASK 13: `status route` re-scans raw file-order `activeRunRows` instead of using folded `last`, evaluating the wrong round or a non-DONE row's `reviewFindings` on union-merged logs — done
  - TASK 14: `parseSectionFindings` keeps trailing punctuation on Prior ids and leaves unbalanced backticks in non-`path:line` Location values — done
  - TASK 15: `parseSectionFindings` and `steps finish` persist raw absolute local paths and unscrubbed secrets from plan and design reports into committed `status.jsonl` (`reviewFindings`) and `review-open` artifacts — done
  - TASK 16: `reviewRowAssessment` skips `checkStaleEvidence`, letting a stale or empty-SHA `rejected` check clear a `possible` `CRITICAL` finding to `PASS` in `bkit workflows summary` — done
- Group 5: Challenge round 2 findings — done
  - TASK 17: A build-challenge finding whose title quotes code in backticks reaches `bkit-build.md` Step 11's double-quoted `review check`, so the shell runs the quoted text as a command, `--key` no longer matches and the validate arm stops; a `--why` or `--run` quoting a command runs it too — done
  - TASK 18: A build-challenge finding title with backticks or `$(...)` runs as a shell command when `bkit-build.md` Step 11 records its check, because that command still double-quotes `{FINDING_KEY}`, `{CHECK_WHY}`, `{CHECK_RUN}` and `{EVIDENCE_FILE}` — done
  - TASK 19: On a Linux login where `XDG_SESSION_CLASS=user`, `steps finish` rewrites every `user` in plan and design finding titles and locations to `<XDG_SESSION_CLASS>`, so `review open` hands the validator a path that does not exist and the same report gets different finding keys on different machines — done
  - TASK 20: A code span that ends in a backslash in a finding's Evidence or title makes `maskInlineCode` blank everything up to the next backtick, so a backticked `**Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:**`.bkit/core/engine/commands/workflow/review-findings.ts:201` · **Round:** 2 — done
  - TASK 21: A plan or design review check that cites a file with `$` in its name (a `$param` route file) records a mangled `--evidence-file`, so the rejection never goes stale and keeps clearing a `possible` CRITICAL finding after the real file changes — done
- Group 6: Planned tests the build took over — this group
  - TASK 22: Take over `bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings` from TASK 6 — open
  - TASK 23: Take over `bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts` from TASK 6 — open

## The work

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** Take over `bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings` from TASK 6
  - **DEPENDS ON:** 21
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings` fails until TASK 21's code exists: build-plan-tasks in group 5 changed the recorded planned test from TASK 6 at blob 9dac5f099ccb49f3cf0b0da9481d566131e567a7

<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** Take over `bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts` from TASK 6
  - **DEPENDS ON:** 21
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts` fails until TASK 21's code exists: build-plan-tasks in group 5 changed the recorded planned test from TASK 6 at blob 9dac5f099ccb49f3cf0b0da9481d566131e567a7

<!-- bkit:task 23 end -->

### Earlier tasks this group depends on

- TASK 21 (group 5, done): A plan or design review check that cites a file with `$` in its name (a `$param` route file) records a mangled `--evidence-file`, so the rejection never goes stale and keeps clearing a `possible` CRITICAL finding after the real file changes

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Five plan and design review prompts carry the shared confidence/evidence/list-item clauses (with `Prior` in plan review only, `None` preserved, no status written, and no `Failures` count rule added to design review) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-plan-update` and `bkit-design-update` read the `bkit review open` artifact, skip rejected findings while recording their reasons without triggering `Verdict: FAIL`, and surface unsettled `CRITICAL` findings at Gate 1 / `Risks & Open Questions` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-plan.md` binds `RUNTIME_HEADLESS` in Step 2, passes round-1 `plan-review-open.md` into round 2, routes round-2 `FAIL` without checks, and validates `possible` `CRITICAL` items in Step 6 (surviving resume and refreshing `plan-review-open.md` per apply round) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| `bkit-design.md` binds `RUNTIME_HEADLESS` in Step 2 and Step 8 records spike results from committed `design-spike.md` via `review check` (surviving resume without stale-evidence failure) before validating remaining `possible` `CRITICAL` findings ahead of `bkit-design-update` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| Rendered `bkit-plan.md` and `bkit-design.md` preserve the `review open`/`check` flows identically across all five supported hosts (Claude, Cursor, Codex, Antigravity, OpenCode) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |
| plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| Take over bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings from TASK 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| Take over bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts from TASK 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 23 |

### Planned tests taken over from earlier tasks

- TASK 22 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings` — taken over from TASK 6; rewrite that test case so it fails until this task's code exists
- TASK 23 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts` — taken over from TASK 6; rewrite that test case so it fails until this task's code exists
