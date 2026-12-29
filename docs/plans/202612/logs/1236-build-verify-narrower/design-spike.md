Verdict: CONCERNS

<!-- verdict:end -->

# Design Spike

## Claims

Claims restate the review's PoC Approach and Unknowns & Blockers, ordered by blast radius. Local prerequisite observations do not settle the broader claims.

1. **BLOCKED — Retained coverage remains complete and truthful through resume, changed plans, multiple fixes, missing reports and every host render.** Production report consumption, task ticking, baseline selection and both narrower review types depend on this. It needs the future reporting contract and implementation; a read-only single-file probe cannot exercise those consumers.
2. **BLOCKED — Narrower post-fix verification preserves confirmed-defect coverage and uses fewer total tokens through completion than paired full verification on the required real cases.** Independent post-fix qualification depends on this. It requires the separately coordinated Opus 5.5 high comparison, independent delivered-behavior assessment and full expansion costs.
3. **BLOCKED — Narrower post-challenge verification preserves confirmed-defect coverage and reduces completion tokens, with demonstrated gate-first routing.** Independent holistic qualification depends on this. It requires its own controlled comparison and separately delivered routing prerequisite.
4. **BLOCKED — The chosen usage source measures all main requests, subagents, retries, cache categories and expansion exactly enough to compare completion totals.** Both cost qualifications and subsequent cost attribution depend on this. The local documentation probe confirms a known estimate, not a verified exact usage source.
5. **BLOCKED — The required real case corpus can be replayed at original snapshots with equivalent evidence, independent outcome checks and isolation from later fixes and adjudication.** Real-case coverage, including earlier-criterion failures, clean controls, previously missed cross-group regressions and stale documentation, depends on this. Local records and commit objects are available for the cited candidate; complete reconstruction and isolation were not exercised.

## Method

All commands ran from the repository root of the design worktree on branch `feat/1236-build-verify-narrower`, using Node.js `v24.22.0`. The three single-file probes read repository files and, for replay prerequisites, query local Git objects. They make no service or model requests.

- Claims 1 and 3: `node docs/plans/202612/logs/1236-build-verify-narrower/spike/contracts.mjs` reads the current Step 10 invocation order. The first extraction did not match its emoji-bearing headings; the corrected probe checks that boundaries exist before printing. This checks current prerequisites only; it neither implements retained coverage nor executes routing.
- Claims 2 and 3: comparison not run. The assignment excludes model trials, paid calls, substitute-model estimates and provider changes. No trial output exists.
- Claim 4: `node docs/plans/202612/logs/1236-build-verify-narrower/spike/usage.mjs` extracts the documented usage limitation. Host sessions and usage reconciliation were not accessed.
- Claim 5: `node docs/plans/202612/logs/1236-build-verify-narrower/spike/replay.mjs` checks the named historical report, prior clean report, challenge reports, decision, group verification and status records; queries both cited revisions with `git cat-file -t`; and extracts the matching status artifact's revision. It does not replay behavior, create isolated arms or certify all required case categories.

No dependency installation or build output was needed. Probe programs remain only in `spike/`; the supplied report is the only output outside that directory.

## Evidence

### Claims 1 and 3 — current prerequisites

Initial contracts probe, exit code 0 (extraction incomplete; not accepted as evidence of ordering):

```text
Step 10 lines: 0--1
Retained-coverage validation across resume, plan changes, rounds and host renders: not exercised
```

Corrected contracts probe, exit code 0:

```text
Step 10 lines: 988-1099
.bkit/core/workflows/bkit-build.md:1003:    **Subagent:** Invoke `@bkit-build-plan-verify` using `Agent` tool:
.bkit/core/workflows/bkit-build.md:1012: 4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
.bkit/core/workflows/bkit-build.md:1018:    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
.bkit/core/workflows/bkit-build.md:1062:    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
.bkit/core/workflows/bkit-build.md:1090: - [ ] Subagent invoked (`@bkit-build-plan-verify`, holistic, no inline work)
.bkit/core/workflows/bkit-build.md:1092: - [ ] Holistic gate run and recorded on every round
Retained-coverage validation across resume, plan changes, rounds and host renders: not exercised
```

### Claims 2 and 3 — comparative outcomes

Not run: no comparative model calls or delivered-behavior trials were authorized for this spike. There are no measured misses, completion tokens, savings or qualification results.

### Claim 4 — usage prerequisites

Usage probe, exit code 0:

```text
docs/observability.md:408: Claude logs subagent `output` ~12x low → `outputEst` (chars / 4).
Exact host usage reconciliation: not exercised; host sessions and paid trial excluded
```

### Claim 5 — historical replay prerequisites

Replay probe, exit code 0:

```text
build-plan-verify-holistic-1-3.md: present
build-plan-verify-holistic-1-2.md: present
build-challenge-1.md: present
build-challenge-2.md: present
build-decision-1-1.md: present
build-plan-verify-6-1.md: present
status.jsonl: present
Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17
Loosened: none
78e87a5fa: exit=0 type=commit
5a530d0e3: exit=0 type=commit
{"step":"build-plan-verify-holistic","parentSha":"5a530d0e3976c9cb4f07823c2cfcd05cc54a29d9","verdict":"CONCERNS","failures":3,"artifacts":["docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-holistic-1-3.md"]}
Replay isolation, independent outcome checks and complete category coverage: not exercised
```

## Design Impact

None

## Unsettled

- Claim 1 needs an explicit retained-coverage contract and future implementation exercised across all named lifecycle paths and hosts. Until then, trial observations cannot tick tasks or satisfy production whole-feature PASS. Risk: omitted obligations or misleading fresh-coverage claims.
- Claim 2 needs separate trial coordination at the specified model and effort, registered real cases, independent arms, delivered-behavior adjudication and complete completion costs. Risk: an unseen defect or expansion expense could invalidate the proposed benefit. Keep post-fix verification full.
- Claim 3 needs its own qualifying comparison and demonstrated gate-first routing. The current source ordering is captured above; this spike does not implement or test the separate routing work. Risk: semantic regressions or wasted reviews after mechanical failures. Keep post-challenge verification full.
- Claim 4 needs validation of a chosen exact usage source for every required usage category, with retries and full fallback included. The documented character-based estimate cannot establish that validation. Risk: apparent savings from incomplete measurement; missing usage remains inconclusive.
- Claim 5 needs original plan/evidence snapshots, explicit visible-history boundaries, isolated arms, independent behavior/document checks, registered repeat counts and all required real case categories. Available report files and commit objects alone do not establish replay readiness. Risk: hindsight contamination or an unrepresentative corpus.

## Verdict Reasoning

CONCERNS: each substantive claim remains BLOCKED; none is DISPROVEN. Three local single-file probes captured existing prerequisites and limitations without executing the separately coordinated trial or implementing the design. No result establishes coverage equivalence, token savings, exact accounting, complete replay readiness or safe retained coverage. Both production review types remain full, with existing safeguards retained.
