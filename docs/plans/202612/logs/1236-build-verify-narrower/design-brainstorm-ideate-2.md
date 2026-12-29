# Design Brainstorm & Ideas

Lens: Optimal trade-off — best long-term shape, legacy constraints set aside.

## Approach A — Reuse verified evidence and follow the fix's effects ⭐ Recommended

Treat a repeat review as a check of what changed and what that change can invalidate, carrying forward earlier evidence only where its basis still holds.

**Recommendation:** Decision order step 7 leaves the empirical choice open and recommends this approach for trial. It serves **Quality code out** through explicit impact review and full fallback, then **Fewer tokens** through evidence reuse. Neither approach has demonstrated a coverage advantage or lower completion cost yet. Step 3 fixes the adoption boundary: the supplied issue and draft acceptance scenario require comparative evidence before narrowing either review type.

- **Complexity:** MEDIUM.
- **Extensibility:** Start with the previous unresolved gaps, the exact remediation diff and their planned checks. Follow affected callers, shared contracts, tests and documentation into earlier groups even when those files did not change. Carry forward an earlier satisfied criterion only when the current change leaves its evidence valid. Newly discovered gaps join the existing gap loop. The first group review and first whole-feature review retain full scope.
- **Risk:** A reviewer can overlook a dependency and incorrectly preserve an earlier result. Missing prior evidence, an incomplete diff, an invalid baseline, uncertain impact or a discovered effect beyond the bounded review requires immediate full review. Require that result before passing and include both reviews' cost. A passing mechanical gate alone cannot establish semantic coverage.
- **Maintenance:** One verification role keeps the existing gap and verdict rules. Repeat inputs contain the relevant prior report, current fix evidence, affected task criteria and applicable decision records. Earlier logs remain available by reference for expansion. Avoid a durable dependency graph or a second summary store: semantic impact needs judgement, and another maintained map would become another correctness dependency.
- **Friction vs ideal:** The current verifier checks every supplied task and every holistic group, and Step 10 supplies the full feature diff plus broad historical log globs. Future implementation would touch `.bkit/core/prompts/bkit-build-plan-verify.md`, `.bkit/core/workflows/bkit-build.md`, their catalogs, generated host renders and affected contract checks. The existing `Tasks` header means tasks actually judged satisfied; inherited evidence must be described honestly in `Notes`, and any future task-ticking treatment needs explicit contract tracing. `Groups Verified` cannot claim every group was freshly reviewed. This brainstorm proposes no new header, gap format or verdict. Full review remains the route until those semantics are resolved and measured.

For post-challenge review, the bounded work includes every newly added fix group and the earlier contracts, shared state and documentation its changes can affect. Trim log inputs by relevance to those questions, preserving unresolved or accepted decisions and retrievable source evidence. Activation requires the separately owned mechanical-gate-first routing prerequisite. An unavailable prerequisite retains full holistic review.

## Approach B — Screen every criterion, then investigate affected criteria

Begin each repeat review with the plan's complete criterion and documentation checklist, classify which earlier evidence the fix could invalidate, then inspect only the affected implementation and supporting logs.

- **Complexity:** MEDIUM.
- **Extensibility:** Every criterion remains visible as the feature grows. A newly added group or shared contract can make an earlier criterion relevant even when the previous gap report did not mention it. The same screening method works for group re-checks and, separately, post-challenge review.
- **Risk:** Screening can become a shallow checklist that misses real dependencies, or gradually become another full review. Uncertain classifications trigger the same mandatory full fallback as Approach A. The presence of every task title does not prove its behaviour was assessed.
- **Maintenance:** A single verification role avoids another helper or persistent graph, but reads the complete criterion list on each round. Broad plans incur repeated input and classification costs. It may catch forgotten earlier requirements more reliably than gap-led discovery; only the trial can establish that benefit.
- **Friction vs ideal:** The same prompt, workflow, catalog, render and contract surfaces change as in A. Current briefs and the plan supply the checklist, so no new index or tooling is needed. Full-source verification becomes selective implementation inspection. Task-ticking and holistic group-count semantics still require the same explicit treatment. Compared with A, this approach preserves broader orientation at the cost of larger repeat inputs.

## Approach C

None.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend A for the design; retain B as the comparison if impact discovery proves weak. | Declare A inherently safe; require a permanent dependency graph. | Step 7: neither coverage nor cost dominance is established. A has fewer maintained facts; B trades more recurring reads for broader orientation. A graph would add tooling beyond the supplied scope. Goals: Quality code out, then Fewer tokens. |
| Keep full production review until each review type independently qualifies. | Enable narrowing from prompt inspection or simulated savings. | Step 3: `design-input-1.md` requires real comparative evidence. An inconclusive group result does not qualify groups; a qualifying group result does not qualify holistic review. Preserve the draft's zero missed confirmed defects and fewer total tokens requirements. |
| Expand immediately and require the full result when impact is uncertain or wider than the bounded review. | Ask whether to expand; finish the narrow review and pass with a warning. | Preserve input Q1 as a manager assumption, not an owner answer. Step 6: Runs finish unattended, subordinate to Quality code out. Missing evidence cannot become a pass. |
| Design a separately coordinated, fixed-model paired trial. | Run paid trials now; change model or effort; estimate coverage with this design worker. | Steps 1 and 3: session authority is design only; every comparison uses Opus 5.5 high. Compare full and candidate scopes from identical real post-fix snapshots with equivalent available evidence and separate review contexts. Keep the candidate blind to the full report and alternate execution order. |
| Assess behaviour independently and follow each arm through completion. | Treat full-review agreement as ground truth; compare only the first review's tokens. | Step 3: supplied success criteria. Include a local correction, an earlier-criterion break, a clean fix, a cross-group regression and stale documentation, including real previously missed cases. Independently confirm defects, including ones both arms miss. Count missed confirmed defects, unnecessary repeat findings, extra rounds and all input/output tokens through completion, including screening and full fallbacks. Report each arm's cost and the comparison exercise's total spend separately. Missing cases or evidence are inconclusive. |
| Preserve first reviews, safeguards, gap logging, Decision Pause and all-host parity. | Skip holistic reviews between challenge rounds; weaken tests or reporting to reduce cost. | Steps 1–3: current contracts and input constraints. `related-decisions.md` rows `914-lock-checks-every-group-with-a-red`, `951-test-what-changed-full-suite-once` and `951-build-holistic-allowance-every-limit-2` remain strong pointers. Test-scope savings do not prove that semantic review can narrow. |
| Gate post-challenge adoption separately on measured coverage and the routing prerequisite. | Change mechanical routing here; infer readiness from a passing trial alone. | Step 3: `design-input-1.md` assigns gate-first routing separately. Current `.bkit/core/workflows/bkit-build.md` Step 10 invokes the verifier before the mechanical gate. This design cannot claim that prerequisite already exists. |
| Keep the draft acceptance scenario as the starting point and use weekly outcomes as follow-up evidence. | Call manager assumptions settled owner decisions; qualify narrowing from spend share alone. | Preserve Q2 and Q3 as manager assumptions. Step 3: supplied criteria require lower verification spend share without increased downstream challenge or test failures. Review missed defects and total build cost alongside that share so another stage's increased cost cannot create a misleading success. No acceptance-scenario departure proposed. |

Repository basis: `docs/architecture.md` §§ Containers and Package boundaries assigns judgement to agent roles and mechanics to the CLI; `docs/technology.md` §§ Stack and Conventions establishes shared Markdown sources and host rendering. `docs/security.md` § Untrusted Content & Prompt Injection continues to apply to every selected diff and log. These approaches require no provider switch, trial execution, new tooling, tracker issue or implementation during this design phase.
