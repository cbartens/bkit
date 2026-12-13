# Design Brainstorm & Ideas

Lens: Pragmatic — existing code, minimal new infrastructure, fastest to ship.

Ground truth read for this lens (as of branch `feat/883-validate-findings-make`):

- `.bkit/core/engine/commands/workflow/challenge.ts` already parses the build challenge task blocks (`parseFindings`, `Finding`: severity, goal, class, fixable, location, title, doneWhen, tests), merges them on `findingKey` = `location|severity|normalizedTitle` (`mergeFindings`, so the same-line loss from the 6 December comment is already fixed for merging), and snapshots each round's findings on the `build-challenge` `step-done` row as `challengeFindings` (`snapshotFindings`, written from `steps.ts:1706`). `roundTrend` already compares round 1 with round N from that snapshot.
- `mergeFindings` still drops every finding at an accepted **location** (`accepted.has(f.location)`), which is the draft scenario's first edge case.
- Plan review, scope check and design review write free-text bullets under `## CRITICAL` / `## OPTIONAL` / `## OUT OF SCOPE`; the engine reads only their header (`Verdict`, `Failures`, `Redesign`) via `steps.ts` (`REVIEW_AGENTS`, `<!-- verdict:end -->`).
- Plan review has one bounded re-review (`counters route --name=REVIEW_ROUND --max=2`, decision `plan-review-fail-gets-one-bounded-re-review`), and round 2 overwrites the round-1 files. Design review runs once (`--attempt=1`).
- Build challenge round 2 re-reads the whole run diff (`context diff --reset-log`, `bkit-build.md:1087`); `bkit context diff --base=<sha>` already exists (`context.ts:1506-1569`).
- No `Confidence` field exists anywhere in `.bkit/core` today.

## Approach A — Extend the challenge finding contract into one shared engine module ⭐ Recommended

Lift the parse, key and merge code out of `challenge.ts` into one shared findings module, add `**Confidence:**` and an `**Evidence:**` line to the existing meta-line shape, have all five review prompts (plan review 1/2, scope check, design review 1/2) plus both build challenge prompts write that shape, and keep cross-round state in the existing step-row snapshot. Decided at `Decision order` step 6, goal `Engine over agents` (with `Checks over instructions`): A and B tie on usability and speed at step 5, and only A puts identity, carry-over, "came back" marking and the no-PASS rule in a command instead of in prompt text.

What it is, concretely:

- **Contract (one meta line + one evidence line):** `**Severity:**` (the step's own scale: build `CRITICAL|HIGH|MEDIUM|LOW`; plan and design keep their section as the severity, so `CRITICAL|OPTIONAL|OUT OF SCOPE`) · `**Confidence:** certain|likely|uncertain` (words chosen so they never read as a severity) · `**Location:**` · `**Goal:** in|out|unnamed-attacker` (kept from #1177) · optional `**Prior:** {id}` in a re-review; plus `- **EVIDENCE:**` (the reproducing command, test or quoted line). Reviewers never write a status.
- **Status is engine-owned:** `open` → `needs-validation` (engine-derived: in-goal HIGH/CRITICAL, or plan/design CRITICAL, with `uncertain`) → `confirmed` | `rejected` (reason required) | still `uncertain`. The orchestrator records its check with one new verb (shape: `bkit findings resolve --id --status --reason --evidence`) as a status row; `challenge merge` and the plan/design apply steps read it.
- **Validation (owner Q9):** `challenge merge` holds `needs-validation` findings out of the plan and routes `validate`; the orchestrator runs the finding's TEST FIRST test or a reproducing command first, then judges, records, and re-runs the merge. A check that could cause the suspected harm routes the existing Decision Pause first (owner Q2).
- **Carry-over and convergence:** the `challengeFindings` snapshot generalises to every review step's `step-done` row (plan review gains a snapshot, so its overwritten round-1 file loses nothing). Round 2 reads `context diff --base={round-1 commit}` plus an engine-written open-findings list; the engine marks each round-2 finding `new` or `came-back` (via `**Prior:**`, falling back to file + normalised title) and exposes the split in the merge output for #1192. Any prior `confirmed`/`rejected` finding whose file changed since round 1 goes back to `open` and its file is added to the round-2 diff (the explicit widen).
- **No false PASS:** a run whose reports are missing, whose diff is `partial`, or that still holds an `uncertain` in-goal HIGH/CRITICAL finding cannot finish its review step as `PASS`; at the round limit the held finding goes to the owner after the safe routine checks of Steps 12+ (decision `883-finish-safe-checks-before-owner-review`).
- **Accepted-location fix:** the pause's accept list keys on the finding key, not the bare location.

- **Complexity:** MEDIUM.
- **Extensibility:** audit, build verify and ship sweep (left out by owner Q8) can adopt the same module later by writing the same meta line; #882 and #956 can feed findings in through the same parser. #785's vocabulary lives in one constant.
- **Risk:** identity across rounds. Lines move after fixes and reviewers re-word titles, so a returning finding can read as `new` (inflating #1192's "came back" signal the other way) or two different findings can collapse. `**Prior:**` plus the file + title fallback reduces, not removes, this; it needs a test on renamed titles and shifted lines.
- **Maintenance:** one parser for seven prompts; every field change is a `Contract changes` sweep across `.bkit/core/workflows/`, `.bkit/core/prompts/` and the resume and remediation paths. Prompt word ceilings must absorb two new fields per finding. Old reports without `Confidence` read as `likely` (no validation, today's behaviour), so no migration (`bkit migrations` rule).
- **Reuse vs new:** reuses `parseFindings`, `mergeFindings`, `findingKey`, `snapshotFindings`, `roundTrend`/`loopTrend`, the step-row snapshot, the header reader in `steps.ts`, `context diff --base`, Decision Pause and the deferral writer. Net-new: one module extracted from `challenge.ts`, one `resolve` verb and its status row type, the `validate` merge route, the `new`/`came-back` mark, the per-file widen check, and the meta-line text in seven prompts.

## Approach B — One shared prompt clause; engine changes in the build challenge only

Define the finding shape once as a shared clause in `.bkit/instructions.md` § Clauses rendered into all seven review prompts, extend only `challenge.ts` (confidence parse, `validate` route, `new`/`came-back`, round-2 `--base` diff), and give plan and design review a header count (`Uncertain: <n>`) that the existing header reader routes on.

- **Complexity:** LOW-MEDIUM.
- **Extensibility:** adding a step means rendering the clause into its prompt; the plan/design findings themselves stay unparsed, so later engine checks on them (identity, carry-over) need Approach A's parser anyway.
- **Risk:** plan and design findings follow the format only as far as the reviewer complies. Plan round 2 still overwrites round 1, so "no finding is lost" (Success Criterion 2) holds there only by the orchestrator passing the round-1 file along by hand; a missing evidence line in a plan review is never caught.
- **Maintenance:** lowest engine surface; the clause is kept in step by `instructions:sync`. Format drift in plan/design is found only by reading reports.
- **Reuse vs new:** reuses the shared-clause sync, the header reader, everything in `challenge.ts`. Net-new: one clause, one header field in five prompts, the build-only engine changes of Approach A.

## Approach C — A per-run findings ledger every review step writes

Add a new `docs/plans/{YYYYMM}/logs/{FID}/findings.jsonl` that a new `bkit findings` noun (`ingest`, `resolve`, `carry`, `list`) fills from each review report; `challenge merge`, the plan/design apply steps, round-2 briefs and the owner pause all read finding identity, status history and evidence from it.

- **Complexity:** HIGH.
- **Extensibility:** best of the three: any later reviewer, scanner (#956) or audit appends rows, and a later evaluation (#43) can read one file.
- **Risk:** a second home for facts the `challengeFindings` snapshot and `docs/deferrals.jsonl` already hold, so the two drift; decision `1177-challenge-round-trend-pause` rejected exactly this ("a second home for the same counts"). It also needs resume, union-merge and harvest handling for a new ledger.
- **Maintenance:** highest: a ledger schema in `.bkit/jsonl.md`, a writer set, resume logic and tests for a new file kind.
- **Reuse vs new:** reuses the parsers and the trend judge; net-new: the ledger, the noun with four verbs, and the readers that switch to it.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Approach A: one shared findings module extracted from `challenge.ts`, used by all seven review prompts. | B (shared clause, build-only engine); C (per-run findings ledger). | Step 6, goal `Engine over agents` (then `Checks over instructions`): A and B tie at step 5, but only A makes identity, carry-over and the no-PASS rule a command. C is dropped at step 2 (below). |
| Cross-round finding state stays on the review steps' `step-done` rows, generalising `challengeFindings`. | A new findings ledger (C); round-suffixed report files. | Step 2: decision `1177-challenge-round-trend-pause` chose the step-row snapshot and rejected a second home for the same counts; `One home per fact`. |
| Confidence is a separate field with its own words, `certain\|likely\|uncertain`; final names stay #785's open choice within this design. | `high\|medium\|low`; folding confidence into severity. | Step 1: the issue forbids conflating confidence with severity, and `high\|medium\|low` reuses the severity words. Exact wording left open with this recommendation (step 7). |
| Reviewers write confidence and evidence only; status (`open`, `needs-validation`, `confirmed`, `rejected` with reason) is set by the engine and the orchestrator's recorded check. | Reviewers write the status themselves. | Step 2: owner Q9 (the orchestrator checks); step 6, `Engine over agents`: deriving `needs-validation` has one right answer. Keeps reviewer independence. |
| A report without `Confidence` reads as `likely`: no validation, today's behaviour. No migration. | A migration adding the field; refusing old reports. | Step 3: `.agents/rules.md` § Repo Authoring `bkit migrations` (an optional field read by no exact-shape reader needs none). |
| The orchestrator validates an uncertain in-goal HIGH/CRITICAL finding (plan/design: uncertain CRITICAL) by running its TEST FIRST test or a reproducing command first; a check that could cause the harm pauses first. | A new validator agent; a universal extra reviewer. | Step 2: owner Q9 and Q2 (9 December 2026); the issue rules out a universal extra reviewer. |
| Round-2 identity: the reviewer's `**Prior:** {id}` mark, with an engine fallback on file + normalised title. | The current `findingKey` (includes severity and line); reviewer judgement only. | Step 5: `findingKey` breaks when a re-rated or moved finding returns; the fallback keeps the split deterministic when the mark is missing. Main risk named under A. |
| Round 2 reviews `context diff --base={round-1 commit}` plus the open findings, and widens per file when a prior confirmed or rejected finding's file changed since round 1. | Re-review the whole run diff each round (today); widen only on reviewer request. | Step 3: `bkit context diff --base` exists (`context.ts:1513`); step 5: fewer tokens per round, and the widen rule has one right answer. |
| The accept list of a Decision Pause keys on the finding key, not the bare location. | Keep `accepted.has(f.location)`. | Step 1: dropping a distinct finding at an accepted location is incorrect against Success Criterion 2 ("no finding is lost"). |
| An uncertain in-goal HIGH/CRITICAL at the round limit stays open and reaches the owner, with the routine check results, before the build is accepted; the limit stays at 2. | Ask the owner right after round 2; raise `maxAttempts`. | Step 2: decision `883-finish-safe-checks-before-owner-review` and the owner's 6 and 9 December decisions on `bkit.workflows.build.challenge.maxAttempts` = 2. |
| The `new` / `came-back` split is printed by `challenge merge` and stored in the snapshot for #1192. | Leave the trend on raw counts. | Step 2: owner Q6 (A). |
| Audit, build verify and ship deferred sweep keep their formats. | Bring them into the contract now. | Step 2: owner Q8 (A); `Scope discipline`. |
| No measured trial; the design claims no measured improvement. | A comparative trial. | Step 2: owner Q5 and decision `883-decide-review-practices-without-comparative-trial`. |
