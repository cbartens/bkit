Verdict: PASS
Spike: true

<!-- verdict:end -->

# Design Review

Lens: Buildability — prior art, stack feasibility, library fit, integration risk.

## Prior Art Search

The repository already owns all five capability surfaces. Its `Reuse & Prior Art` choices correctly extend them. No replacement framework or new service is justified. Decision order step 3 decides from the current sources; step 4 supports the evaluation approach without establishing its outcome. Engine paths below are relative to `.bkit/core/engine/`; unqualified `context.ts`, `status.ts` and `steps.ts` refer to `commands/workflow/`.

<!-- prettier-ignore -->
| Capability | Existing solution, maturity and adoption | Fit, remaining gap and recommendation |
| --- | --- | --- |
| Select applicable evidence and complete changes | `commands/workflow/context.ts` owns `writeDiffArtifact` and `briefText`; `commands/workflow/status.ts` and `ledgers/status.ts` own run history. These are production workflow surfaces with adjacent tests and entries in `docs/capabilities.md`. | `EXTEND-EXISTING`. Reuse identity, task parsing, history and Git execution. Add repeat-review eligibility and explicit evidence chains. Existing diff output can truncate and excludes `docs/plans/**`, so its output alone cannot establish complete changes or an unchanged plan. |
| Review gaps, fixes and wider effects | `.bkit/core/prompts/bkit-build-plan-verify.md` already handles group and holistic review, test-first evidence, decisions and integration gaps. Build Steps 8 and 10 invoke it. | `EXTEND-EXISTING`. This covers the review role and safeguards; the remaining work is scope selection, retained coverage and automatic expansion. Native [Claude subagents](https://code.claude.com/docs/en/sub-agents) already supply isolated contexts. A new reviewer role adds no required capability. |
| Preserve truthful reports and routing | `steps.ts:2258` consumes `Tasks` through `preparePlanTick`; `status.ts:625` restores missing verification evidence. The shared verifier defines the current all-group check and report header. | `EXTEND-EXISTING`. Retain the existing report and routing machinery. Fresh/retained coverage validation is a real extension, not something current task ticking already proves. The draft explicitly prevents observational trial reports from satisfying production PASS. |
| Reduce initial holistic logs | Build Step 10 supplies task, verification, remediation and decision globs. Existing context generation and Markdown evidence are already used in every build. | `EXTEND-EXISTING`. Replace eligible initial globs with exact applicable paths. Keep underlying files available. Git provides [diff](https://git-scm.com/docs/git-diff) and [ancestry](https://git-scm.com/docs/git-merge-base) primitives; semantic impact and active decision applicability still need judgment. |
| Compare completion cost and delivered outcomes | `docs/observability.md` § Harvest, `scripts/harvest/bkit-harvest.mjs`, and existing run reports already record review rounds and host usage. | `ADAPT`. Reuse existing artifacts and readers, with independently recorded case/arm attribution. Harvest output estimates cannot establish exact output usage. [Anthropic's evaluation guidance](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) supports isolated real cases and independent outcome checks; it supplies no evidence that this candidate saves tokens. |

Searches covered names, near-miss helpers, workflow strings, report consumers and the capability register. The TypeScript language server was tried first, but could not extract symbols through the assigned worktree path; subsequent checks used scoped text search in that tree. Ecosystem searches included Node/Git built-in diff and ancestry, native scoped subagents, Markdown/JSON validation, and 2026 review evaluation and token-measurement practices. Generic schema/evaluation frameworks do not outrank the existing parsers and reports and would conflict with the no-extra-tooling boundary.

## Stack Feasibility

Buildable with the approved Node.js 24+, TypeScript, Git, Markdown and JSONL stack (`package.json`, `.nvmrc`, `docs/technology.md` §§ Stack and Not used). No application server, database, package split or external service is needed. Deterministic selection belongs in the current CLI; impact assessment remains in the verifier.

The current design-only result is feasible now. Production narrowing remains conditional on the reporting contract, measured coverage/cost and separate approval. Post-challenge adoption also needs the separately delivered gate-first route: current Build Step 10 invokes the verifier before its mechanical gate. The fixed Opus 5.5 high setting is present in the verifier source, but availability and exact usage capture for a later trial were not exercised. No provider change or paid call was made.

## Library / API Evaluation

No new dependency is proposed. Existing engine code and payload are MIT-licensed (`LICENSE.md`); extending them adds ordinary compiled code and Markdown, with no new runtime package, browser bundle or service image. Node and Git are established external prerequisites. Node's [license file](https://github.com/nodejs/node/blob/v24.x/LICENSE) includes its bundled component notices; Git uses its existing [GPLv2 license](https://github.com/git/git/blob/master/COPYING). The design changes neither distribution boundary.

TypeScript and `@types/node` provide engine and runtime types. Markdown evidence needs explicit runtime parsing and semantic validation; keeping header names does not make retained coverage automatically valid. Existing Git helpers use argument arrays (`commands/lib.ts:1055`, `context.ts:889`), so no new shell wrapper is needed. Git ancestry and diff APIs were confirmed in official documentation. Native host subagents are reused under the existing provider account terms; their own requests still consume usage, as the [host documentation](https://code.claude.com/docs/en/costs) explains. Dependency size changes and measured token savings cannot be quantified before implementation and the authorized comparison.

## Integration Risk

This is one published package, not a monorepo (`docs/architecture.md` § Package boundaries). The future change touches context selection, status history, report consumption, task ticking, group/holistic remediation, resume and Decision Pause, plus the shared verifier/workflow sources and five host renders. A mistaken evidence boundary could affect every consumer build, so the report contract is the highest integration risk.

The draft contains the necessary boundary: validate fresh plus retained evidence before activation, retain current production semantics until then, and trace every reader. `steps.ts:2263` currently trusts the parsed task list for tick preparation; it has no existing retained-evidence proof. Test scope and semantic review scope must remain separate. `ledgers/status.ts:1081` also treats `CONCERNS` with zero failures as clean, which does not alone prove complete group coverage.

The first full reviews serve criterion 1; selectors, impact review and log trimming serve criterion 2; paired cases and adjudication serve criterion 3; independent qualification and routing prerequisites serve criterion 4; weekly attribution serves criterion 5. No unrelated component or unreachable-case addition was identified. The design does not create a need for a migration or a new schema service.

## PoC Approach

After separate trial coordination, reconstruct the required real cases at frozen revisions with the original plans, logs and decisions. Verify that both arms can access equivalent evidence but cannot access later fixes or adjudication. Run independent full and candidate reviews at the recorded fixed model and effort, alternating order. Follow each arm's repairs, expansion and required checks to the same registered completion condition. Independently inspect delivered behavior and documentation. Record confirmed misses, unnecessary findings, rounds and complete usage, separating adjudication overhead. Include a clean control, earlier-criterion break, cross-group regression and stale-documentation case. Exercise missing history and invalid baselines as fallback cases. Keep production verification full and declare either result inconclusive when evidence is incomplete. No proof was executed in this review.

## Unknowns & Blockers

- Only executed, separately authorized real-case comparisons can establish whether either narrower scope preserves coverage and reduces completion tokens. This requires the later fixed-model trial, not a substitute model estimate or an automatic paid spike now.
- The later trial needs a verified usage source covering main requests, subagents, retries, cache categories and expansion. Existing harvest estimates are insufficient when exact counts are unavailable; the draft correctly makes missing usage inconclusive.
- Replay readiness requires reconstructable original evidence, independent outcome checks and isolation from later fixes. The cited historical report is a candidate, not a completed reconstruction.
- Before production activation, exercise retained-coverage validation through resume, changed plans, multiple fix rounds, missing reports and all host renders. The reporting decision and post-challenge routing prerequisite remain separate dependencies.

## Verdict Reasoning

PASS applies to buildability of this design, not to effectiveness or rollout. Decision order step 1 preserves design-only scope, current safeguards and separate trial authorization. Step 2 retains the recorded manager assumptions and existing full-review recovery decision. Step 3 finds reusable production modules and an approved stack that can implement the proposal without extra infrastructure. Step 4 supports the comparison method, while its unknown outcome remains empirical. There is no blocking feasibility or reuse caveat; the optional items make known integration traps explicit. Spike is true because coverage and completion-cost claims require execution, deferred to the separately coordinated trial.

## CRITICAL

None

## OPTIONAL

- **Name the usage-source limitation before trial scheduling.** Add the known harvest estimate and the required validation of the chosen host usage source to the trial-readiness checklist; retain the existing inconclusive result when complete counts cannot be obtained.
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` § Data Model and Risks & Open Questions
  **Confidence:** likely
  **Evidence:** `docs/observability.md:408` describes estimated Claude subagent output; `scripts/harvest/bkit-harvest.mjs:690` computes `outputEst` from characters. The draft already refuses inferred token values, so this clarifies a known dependency rather than requiring new telemetry. Decision order step 3 decides.

- **Distinguish coverage eligibility from the existing clean-round predicate.** State that a candidate baseline needs validated complete coverage, even if a current helper classifies its verdict as clean; identify baseline selection as a future extension rather than relying on a current `cleanBase` field.
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` § Architecture and Decisions
  **Confidence:** likely
  **Evidence:** `ledgers/status.ts:1081` accepts zero-gap `CONCERNS`; Build Step 10 sub-step 6 permits continuation for a group-count concern; `commands/workflow/status.test.ts:1227` explicitly expects no `cleanBase` field. The draft's full evidence-chain and coverage-union requirements already prevent unsupported reuse. Decision order step 3 qualifies the step-2 pointer `951-holistic-base-last-clean-check` where its named CLI output no longer exists.

- **Include history visibility and repeat counts in the registered protocol.** Specify what historical Git objects and report files each replay can see, and fix the number of repeated runs before measurement so hindsight or selective reruns cannot change the comparison.
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` § Components / Flows
  **Confidence:** possible
  **Evidence:** The draft requires independent contexts and frozen findings but leaves physical replay isolation and repetition details for later coordination. [Anthropic's evaluation guidance](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) identifies shared history contamination and run-to-run variation. Decision order step 4 supports this protocol detail without authorizing extra runs now.

## OUT OF SCOPE

Executing or funding the comparison, switching providers/models, implementing gate-first routing, changing production report semantics, and adopting either narrower scope remain outside this review. No code, installs, trials, commits or design edits were made.
