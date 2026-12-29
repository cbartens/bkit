diff --git a/.agents/plugins/bkit/agents/bkit-plan-generate.md b/.agents/plugins/bkit/agents/bkit-plan-generate.md
index 0ba00a157..68ccd1de3 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-generate.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-generate.md
@@ -45,7 +45,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
+- **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-review-1.md b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
index e7971d97f..a1e55c668 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-review-1.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
@@ -72,7 +72,7 @@ tools:
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks.
+   - A smaller alternative meeting every `Success Criteria` row and keeping every safeguard, test and observability part → `CRITICAL`: ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`, unless a source design exists, an owner decision settles it or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 707a3d2df..d457edbbd 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -222,7 +222,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    - **If** session prompt contains `grill=false` → create `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` = `## Grill decisions — the owner's answers in this run, the newest text` heading plus `Skipped (grill=false).` → step 6.
    - **If** session prompt contains `grill=true` **and** `RUNTIME_HEADLESS` = false → step 2, whatever `GRILL_ASK` says.
    - **If** `GRILL_ASK` = false → nobody is asked:
-     - Map the tree and frontier per step 2 without asking or ending the turn. Take each recommended answer as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
+     - Map the tree and frontier per step 2 without asking or ending the turn. Take each `Default if unanswered` as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
      - Every question counts as unanswered at stop.
      - Then write the draft scenario per step 4 without asking → step 5.
    - **Else** → step 2.
@@ -276,7 +276,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed`, with the recommended answer.
+   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
@@ -286,7 +286,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
-   - **Else** → `not reviewed by a human; built from the issue and the recommended answers`.
+   - **Else** → `not reviewed by a human; built from the issue and the defaults`.
 
    First line under `Draft Acceptance Scenario` = `> **DRAFT only:** {DRAFT_REVIEW}. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.`
 
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index d01cd9cfb..0cd795307 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -223,7 +223,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    - **If** session prompt contains `grill=false` → create `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` = `## Grill decisions — the owner's answers in this run, the newest text` heading plus `Skipped (grill=false).` → step 6.
    - **If** session prompt contains `grill=true` **and** `RUNTIME_HEADLESS` = false → step 2, whatever `GRILL_ASK` says.
    - **If** `GRILL_ASK` = false → nobody is asked:
-     - Map the tree and frontier per step 2 without asking or ending the turn. Take each recommended answer as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
+     - Map the tree and frontier per step 2 without asking or ending the turn. Take each `Default if unanswered` as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
      - Every question counts as unanswered at stop.
      - Then write the draft scenario per step 4 without asking → step 5.
    - **Else** → step 2.
@@ -277,7 +277,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed`, with the recommended answer.
+   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
@@ -287,7 +287,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
-   - **Else** → `not reviewed by a human; built from the issue and the recommended answers`.
+   - **Else** → `not reviewed by a human; built from the issue and the defaults`.
 
    First line under `Draft Acceptance Scenario` = `> **DRAFT only:** {DRAFT_REVIEW}. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.`
 
diff --git a/.bkit/core/.bkit/pipeline.md b/.bkit/core/.bkit/pipeline.md
index f3fd369b3..78952a910 100644
--- a/.bkit/core/.bkit/pipeline.md
+++ b/.bkit/core/.bkit/pipeline.md
@@ -47,7 +47,7 @@ Each phase below lists its subagents in the order they run. "Parallel" means the
 /bkit-design ───── output: detailed design ───────────────────────────────────
   1. grill              (human interview, one decision frontier per round;
                          last round confirms a DRAFT acceptance scenario;
-                         skipped headless: recommended answers recorded as assumed)
+                         skipped headless: defaults recorded as assumed)
   2. fetch related       (semantic tracker search, rank order → related-issues.md)
   3. brainstorm x 3 (parallel, distinct lenses, no sibling reads)
      • pragmatic  • optimal-tradeoff  • risk / pre-mortem
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 01a93ec97..bc8c40f4e 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -937,7 +937,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | --- | --- | --- | --- | --- |
 | 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktree.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
+| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed` with its `Default if unanswered`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each question's `Default if unanswered` as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
 | 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md` | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
 | 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
 | 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium); sibling-blind. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
diff --git a/.bkit/core/engine/audits/workflows/question-option-format.test.ts b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
index 6a2ff7a0a..ce4019355 100644
--- a/.bkit/core/engine/audits/workflows/question-option-format.test.ts
+++ b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
@@ -831,6 +831,19 @@ describe("question option format: the design questions in the shared shape", ()
     expect(bullet).toMatch(/Default if unanswered:[^\n]*issue as written/);
   });
 
+  it("the Grill records an unanswered question with its Default if unanswered", () => {
+    const lines = grill().split("\n");
+    const stop = lines.find((l) => /Unanswered at stop/.test(l));
+    expect(stop, "no Unanswered at stop line in Step 3").toBeDefined();
+    expect(stop!).toMatch(/Assumed, not confirmed/);
+    expect(stop!).toMatch(/Default if unanswered/);
+    expect(stop!).not.toMatch(/recommended answer/i);
+    const walk = lines.find((l) => /Map the tree and frontier per step 2 without asking/.test(l));
+    expect(walk, "no headless walk line in Step 3").toBeDefined();
+    expect(walk!).toMatch(/Default if unanswered/);
+    expect(walk!).not.toMatch(/recommended answer as given/i);
+  });
+
   it("bkit-design: the draft-scenario question gives each option its effect", () => {
     const text = grill();
     expect(text).toMatch(/Recommended: A\) Yes — \S/);
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index cb965da34..f46e7fb4f 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3607,4 +3607,30 @@ describe("plan reviewer smaller-alternative finding", () => {
     expect(line!).toMatch(/owner decision/i);
     expect(line!).toContain("Open Questions & Assumptions");
   });
+
+  it("the smaller-alternative checks skip every plan that has a source design", () => {
+    const prompts = path.join(REPO_ROOT, ".bkit", "core", "prompts");
+    const review = fs
+      .readFileSync(path.join(prompts, "bkit-plan-review-1.md"), "utf-8")
+      .split("\n")
+      .find((l) => l.includes("smaller alternative"));
+    expect(review, "no smaller-alternative line in bkit-plan-review-1").toBeDefined();
+    expect(review!).toMatch(/source design exists|no source design/i);
+    const generate = fs
+      .readFileSync(path.join(prompts, "bkit-plan-generate.md"), "utf-8")
+      .split("\n")
+      .find((l) => l.includes("**Smallest alternative:**"));
+    expect(generate, "no Smallest alternative bullet in bkit-plan-generate").toBeDefined();
+    expect(generate!).toMatch(/source design exists|no source design/i);
+  });
+
+  it("the plan reviewer's smaller-alternative question defaults to the plan as written", () => {
+    const prompt = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-plan-review-1.md"),
+      "utf-8",
+    );
+    const line = prompt.split("\n").find((l) => l.includes("smaller alternative"));
+    expect(line, "no smaller-alternative line").toBeDefined();
+    expect(line!).toMatch(/Default if unanswered:[^\n]*plan as written/);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index fa5b541dd..0b4d9cae8 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -703,7 +703,7 @@ export const decisionsCommand: CommandSpec = {
             ...base,
             question: `Q${n} ${title}`,
             chose: answer,
-            reason: "the grill took its recommendation without asking the owner",
+            reason: "the grill took its Default if unanswered without asking the owner",
             artifact,
             assumed: true,
           }));
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 068d8693e..af21c5547 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -184,7 +184,7 @@ _No tracker connected, skip step._
    - **If** session prompt contains `grill=false` → create `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` = `## Grill decisions — the owner's answers in this run, the newest text` heading plus `Skipped (grill=false).` → step 6.
    - **If** session prompt contains `grill=true` **and** `RUNTIME_HEADLESS` = false → step 2, whatever `GRILL_ASK` says.
    - **If** `GRILL_ASK` = false → nobody is asked:
-     - Map the tree and frontier per step 2 without asking or ending the turn. Take each recommended answer as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
+     - Map the tree and frontier per step 2 without asking or ending the turn. Take each `Default if unanswered` as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
      - Every question counts as unanswered at stop.
      - Then write the draft scenario per step 4 without asking → step 5.
    - **Else** → step 2.
@@ -238,7 +238,7 @@ _No tracker connected, skip step._
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed`, with the recommended answer.
+   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
@@ -248,7 +248,7 @@ _No tracker connected, skip step._
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
-   - **Else** → `not reviewed by a human; built from the issue and the recommended answers`.
+   - **Else** → `not reviewed by a human; built from the issue and the defaults`.
 
    First line under `Draft Acceptance Scenario` = `> **DRAFT only:** {DRAFT_REVIEW}. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.`
 
diff --git a/.bkit/core/engine/tools/instructions-coverage.test.ts b/.bkit/core/engine/tools/instructions-coverage.test.ts
index e3dd776d1..5a00a41b5 100644
--- a/.bkit/core/engine/tools/instructions-coverage.test.ts
+++ b/.bkit/core/engine/tools/instructions-coverage.test.ts
@@ -419,6 +419,20 @@ describe("smallest-change review lines and the build challenger", () => {
     }
   });
 
+  it("every smallest-change CRITICAL line exempts a safeguard, test or observability part", () => {
+    const lines = criticalLines();
+    expect(lines.map((l) => l.carrier)).toEqual(
+      expect.arrayContaining(["bkit-design-review-1", "bkit-plan-review-1"]),
+    );
+    for (const { carrier, line } of lines) {
+      expect(line, `${carrier}: no safeguard, test or observability exemption`).toMatch(
+        /safeguard/i,
+      );
+      expect(line, `${carrier}: no test exemption`).toMatch(/\btest\b/i);
+      expect(line, `${carrier}: no observability exemption`).toMatch(/observability/i);
+    }
+  });
+
   it("bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause", () => {
     const section = STORE.split(/^### /m).find((sec) =>
       sec.startsWith("challenge-low-no-real-path\n"),
diff --git a/.bkit/core/prompts/bkit-plan-generate.md b/.bkit/core/prompts/bkit-plan-generate.md
index 2439f8fe5..00299fb22 100644
--- a/.bkit/core/prompts/bkit-plan-generate.md
+++ b/.bkit/core/prompts/bkit-plan-generate.md
@@ -47,7 +47,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
+- **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
diff --git a/.bkit/core/prompts/bkit-plan-review-1.md b/.bkit/core/prompts/bkit-plan-review-1.md
index c4d4a1d6b..0840d1197 100644
--- a/.bkit/core/prompts/bkit-plan-review-1.md
+++ b/.bkit/core/prompts/bkit-plan-review-1.md
@@ -74,7 +74,7 @@ autoCompactWindow: 300000
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks.
+   - A smaller alternative meeting every `Success Criteria` row and keeping every safeguard, test and observability part → `CRITICAL`: ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`, unless a source design exists, an owner decision settles it or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index c41da4b58..f32dc3125 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -262,7 +262,7 @@ description: "Design Feature — Autonomous design phase"
    - **If** session prompt contains `grill=false` → create `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` = `## Grill decisions — the owner's answers in this run, the newest text` heading plus `Skipped (grill=false).` → step 6.
    - **If** session prompt contains `grill=true` **and** `RUNTIME_HEADLESS` = false → step 2, whatever `GRILL_ASK` says.
    - **If** `GRILL_ASK` = false → nobody is asked:
-     - Map the tree and frontier per step 2 without asking or ending the turn. Take each recommended answer as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
+     - Map the tree and frontier per step 2 without asking or ending the turn. Take each `Default if unanswered` as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
      - Every question counts as unanswered at stop.
      - Then write the draft scenario per step 4 without asking → step 5.
    - **Else** → step 2.
@@ -316,7 +316,7 @@ description: "Design Feature — Autonomous design phase"
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed`, with the recommended answer.
+   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
@@ -326,7 +326,7 @@ description: "Design Feature — Autonomous design phase"
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
-   - **Else** → `not reviewed by a human; built from the issue and the recommended answers`.
+   - **Else** → `not reviewed by a human; built from the issue and the defaults`.
 
    First line under `Draft Acceptance Scenario` = `> **DRAFT only:** {DRAFT_REVIEW}. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.`
 
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 34c870d33..c332d106d 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11291,7 +11291,7 @@ Write the input file — session prompt, then the issue text:
 **If** session prompt contains `grill=false` → create `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` = `## Grill decisions — the owner's answers in this run, the newest text` heading plus `Skipped (grill=false).` → step 6.
 **If** session prompt contains `grill=true` **and** `RUNTIME_HEADLESS` = false → step 2, whatever `GRILL_ASK` says.
 [auto-apply] **If** `GRILL_ASK` = false → nobody is asked:
-Map the tree and frontier per step 2 without asking or ending the turn. Take each recommended answer as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
+Map the tree and frontier per step 2 without asking or ending the turn. Take each `Default if unanswered` as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
 Every question counts as unanswered at stop.
 Then write the draft scenario per step 4 without asking → step 5.
 Read `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
@@ -11325,12 +11325,12 @@ The `## Grill decisions — the owner's answers in this run, the newest text` he
 The line `Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.`
 The `### Settled`, `### Assumed, not confirmed` and `### Open` headings, with one `- Q{n} {title}: {answer}` line per question.
 The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
-Unanswered at stop → `Assumed, not confirmed`, with the recommended answer.
+Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
 "don't know" → `Open`.
 Empty section → `None.`
 **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
 **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
-**Else** → `not reviewed by a human; built from the issue and the recommended answers`.
+**Else** → `not reviewed by a human; built from the issue and the defaults`.
 Append `design-grill-{RUN}.md` verbatim to `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`. **If** `design-input-{RUN}.md` already holds a `Grill decisions` section → replace it.
 Interview held
 Grill decisions appended
@@ -12341,7 +12341,7 @@ List the workstream dependencies the plan needs at the top of the plan.
 [scope-discipline] **Audits:** **If** the input includes audit findings:
 The plan covers only the findings the input names.
 Treat the rest of the audit report as context only, not as backlog.
-[smallest-change] **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
+[smallest-change] **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`.
 **Related Issues:** List each tracker reference from the plan input as `#N — title (state) — URL`, without its content. The references help find duplicates and add no scope. **If** there are none → `None`.
 **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
 **Cron Jobs:** Each scheduled task in `Cron Jobs & Scheduled Tasks` has a `Documentation Updates` row recording it in the project's cron / scheduled-jobs doc when it has one (resolve via `.agents/docs.md`).
@@ -12394,7 +12394,7 @@ Each design section maps to a plan task or an out-of-scope note, its `Out of Sco
 Drift: a plan task that contradicts its source design → `CRITICAL`.
 [check-gotchas-first] Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
 Generate alternatives, and identify risks, edge cases and missing considerations.
-[smallest-change] A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks.
+[smallest-change] A smaller alternative meeting every `Success Criteria` row and keeping every safeguard, test and observability part → `CRITICAL`: ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`, unless a source design exists, an owner decision settles it or that section already asks it.
 Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 Check each consumed artefact:
 An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.bkit/pipeline.md b/.bkit/pipeline.md
index 7bfe44647..6864e8ca5 100644
--- a/.bkit/pipeline.md
+++ b/.bkit/pipeline.md
@@ -47,7 +47,7 @@ Each phase below lists its subagents in the order they run. "Parallel" means the
 /bkit-design ───── output: detailed design ───────────────────────────────────
   1. grill              (human interview, one decision frontier per round;
                          last round confirms a DRAFT acceptance scenario;
-                         skipped headless: recommended answers recorded as assumed)
+                         skipped headless: defaults recorded as assumed)
   2. fetch related       (semantic tracker search, rank order → related-issues.md)
   3. brainstorm x 3 (parallel, distinct lenses, no sibling reads)
      • pragmatic  • optimal-tradeoff  • risk / pre-mortem
diff --git a/.bkit/version b/.bkit/version
index 98bc25606..99d35c909 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -14,7 +14,7 @@
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
     ".claude/commands/bkit-build.md": "d7227bf41d17c5bacb4949a8cc77495e5b4497ea12a978d90eaec1b96c17160e",
     ".claude/commands/bkit-debug.md": "d80a842f3e31414a917d958f50b565e5e3a2868fe576417ecd86072f63c48e26",
-    ".claude/commands/bkit-design.md": "1a05eefab0e3d274d979e4d2b13dfb86fb94c8d50e64b648c0ffcb7c2c5aad67",
+    ".claude/commands/bkit-design.md": "67c49ed547b696ae5b7de9964587f4065e3c465a7fb2916ec23b4658821cd069",
     ".claude/commands/bkit-plan.md": "01e3682214590f2b3a11ffd6848fc23fe168d294ea69308fddf53aa747d71c77",
     ".claude/commands/bkit-ship.md": "136bf14567d7625191169eed8326fb7a668db1fabd438e5781870e605bd081c5",
     ".claude/agents/bkit-build-challenge-1.md": "7484fa887de39bcedcda41b230e4e6c752a2003fd449ffb1a0d43cf3609a0bed",
@@ -34,8 +34,8 @@
     ".claude/agents/bkit-design-review-1.md": "e9503cd232f9e4d24fba52db3bc31d454913a0aaea0fb95f644c3eb74370740f",
     ".claude/agents/bkit-design-review-2.md": "18de53e00c21e33e451d341cbaa0fa61b416206f53b8e0f2a1013b143e4f930a",
     ".claude/agents/bkit-design-update.md": "0ef38de240d991a12e56c427ede59b6876e56b520940c6e281e1dd40c4e21b34",
-    ".claude/agents/bkit-plan-generate.md": "47feeb2f8f0dbdcfdb9a42a63d100182cd3048de797d4a93fef7277775a6c2d1",
-    ".claude/agents/bkit-plan-review-1.md": "9a4d960d52b948a68812862e8b4a846b1c84c36f4a6b5c5f1dd033f023bcd4d9",
+    ".claude/agents/bkit-plan-generate.md": "458aeb05a893f0148abefd9564116f940bebe063105bbfa69c29086ef73e2105",
+    ".claude/agents/bkit-plan-review-1.md": "dc3b40ca7827fd4ee65e6bced72ea12e957cca21f5b1b1fc8719cecfe2217e1d",
     ".claude/agents/bkit-plan-review-2.md": "299374e28440fc9c8ed2c0577f3011a75f68fb26c468ad0b77d6e7b9a4b0d32f",
     ".claude/agents/bkit-plan-update.md": "4805b8816ad2ff0419a9afa1595045e5af4d9378a935c7430ce9a20b6a6b736d",
     ".claude/agents/bkit-ship-conflict-resolve.md": "4dfd5576960d2f7d729d9caa8520807e4d4d421f2e4fff4c9dd592fa7a5e4e4f",
@@ -46,7 +46,7 @@
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
     ".cursor/commands/bkit-build.md": "0fbc1192cbc4722581cb53003f7bd87badb7855837e48b01db1c5a6adac32c9c",
     ".cursor/commands/bkit-debug.md": "993223c81d825280427cd0623c30745474ff32072d09d4ef4c53cdd942b880d3",
-    ".cursor/commands/bkit-design.md": "09247874e5a4ceb3be3abb5c250d6cdfad76bedc13e873801243c78080147ac1",
+    ".cursor/commands/bkit-design.md": "173317204c6753b2422aeba9b846de73d4eb0879d017475ef6fbb1f3cfe2065e",
     ".cursor/commands/bkit-plan.md": "845067ed3da87d6885f58e1d1669516dd855cda2bb558728ae6dfbbeb57eab26",
     ".cursor/commands/bkit-ship.md": "915bcbe510d4c9b925f3da98d52821eb0e91e78c3fc1514f2569d534f62b2117",
     ".cursor/agents/bkit-build-challenge-1.md": "0603a98e80b1b622d168ca074890a2e9aa495ca4b9738f57074ad9fe62cf6749",
@@ -66,8 +66,8 @@
     ".cursor/agents/bkit-design-review-1.md": "85560496b935d63f937d008b0b483242ff2ed9c59b2d935029fe366bb8a9cb37",
     ".cursor/agents/bkit-design-review-2.md": "04aababdd63710049c4a9a8d294fb68131d30df8dbc42950be776af6986d4e56",
     ".cursor/agents/bkit-design-update.md": "367f2a85d776cbd121d01cbcc2148812c4aa74f9befc5e640e658e0891f49502",
-    ".cursor/agents/bkit-plan-generate.md": "a63c99797dfb36153b03790e914eb12f05f51fd2d0db037ae2889bdcb8b37294",
-    ".cursor/agents/bkit-plan-review-1.md": "dbac065ea0f2395bebe858a601882534c81f894dc6cb3268cc7eb65bb97b4941",
+    ".cursor/agents/bkit-plan-generate.md": "6e02089338dac25fc5168d9ef911ca197f4e82f8adaf217285ea421e1e2b5bbe",
+    ".cursor/agents/bkit-plan-review-1.md": "11f4a5319eccee4215680815d9a556dada196cd9a76dd1a7ef4dd7fec73301c0",
     ".cursor/agents/bkit-plan-review-2.md": "fe0385c810727caccfec3882f5eaa9c226cfb533ce2c6f79d145bbd37298053b",
     ".cursor/agents/bkit-plan-update.md": "a0927e960f8e07cb000eeaa591b13f097403d1ee098f80e9c45bc6af96df288f",
     ".cursor/agents/bkit-ship-conflict-resolve.md": "3342eda5fcc49dfb866c5a46b1c4877811b1bbd9afe213b321bd1ca32f7ed41e",
@@ -92,8 +92,8 @@
     ".opencode/agents/bkit-design-review-1.md": "e6a43e117f16f18fd4896cf0484597fb325d3e18a0fc2d192b1cfe81197f00f1",
     ".opencode/agents/bkit-design-review-2.md": "d88e45a75ef53ca34e63d13cc323e05f13f9d65f54eaa4e8ec33dfd48d1c6fdb",
     ".opencode/agents/bkit-design-update.md": "6eeee56cfd3806c5da2d0efa35d0f92cfee41e0d6894c5f0973c12aba38ab7ff",
-    ".opencode/agents/bkit-plan-generate.md": "b764e4ba3060040f8b497d985bbb32437564e8da423a3dd8ca6aad54f24e1c2f",
-    ".opencode/agents/bkit-plan-review-1.md": "f696177fa76b693d63d713716a898ead8b83a9159700c1c7c9aab7b05451b4c1",
+    ".opencode/agents/bkit-plan-generate.md": "0a6ab070e4483e7af0ca91e64a7328fa9044dc326fc2209951ca70668fa55a4f",
+    ".opencode/agents/bkit-plan-review-1.md": "179fcdadcecf466cb6ccf26d7004a7b17e26135066825e83182711d8bd139dcf",
     ".opencode/agents/bkit-plan-review-2.md": "ea471fced63f3e2a46d43886bef3f0b1ab923896e069ced9c3c547811c02b553",
     ".opencode/agents/bkit-plan-update.md": "167a511cd9b6ec110495fec376a5e5d17fe949c805d6d33ae3c35fff0bcbc16d",
     ".opencode/agents/bkit-ship-conflict-resolve.md": "3028240455880f78f5a0bc6eeff910eb4f953577cd5724465d9fda39e2892b6b",
@@ -104,7 +104,7 @@
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
     ".opencode/commands/bkit-build.md": "9037875d88e1d920326409f89fbe20f29f3d2d1da1e5145977f7bad91c7737a5",
     ".opencode/commands/bkit-debug.md": "32de055a7d2a1cf756b54ec03ee0597e5c99918b184545e0bb18dd30a1dcb220",
-    ".opencode/commands/bkit-design.md": "def0cf6833c56636ffc3ab8c15ec411f881b11bab15a08d188445701104e34fb",
+    ".opencode/commands/bkit-design.md": "aa05ae6744884dc0ca0557626e59a4f6b5d5b83659106c1560ed01cea3871637",
     ".opencode/commands/bkit-plan.md": "38ca1bf352463ab73a12ceead7f17f55667868859eaeae55404ca0539f272e05",
     ".opencode/commands/bkit-ship.md": "728ad8be173bffc37f1c2377d365d8d0b0d7adbd392c074637721e297b9fc3e2",
     ".claude/agents/bkit-design-spike.md": "896cf09edb0e966a0996bff7b5d009a76fd74003aa81a1416e9a0077506d72ff",
@@ -133,8 +133,8 @@
     ".codex/agents/bkit-design-review-2.toml": "ca57c38d3bef6eaa6a7aef113a2bc8978de7c38ab1d40528e94502fa34bf99a2",
     ".codex/agents/bkit-design-spike.toml": "9b66b786be2ffaadf15040a11ab4476e4af90cc9f14c436e3216c05baf8f92c9",
     ".codex/agents/bkit-design-update.toml": "de792ce0ae1b3e396a766d3fc0f5085fb8182917c0b63b3a95ee2a9a3b2248ad",
-    ".codex/agents/bkit-plan-generate.toml": "06d09ef826bc32a97956d688d66de12f77ad784aca73ef1ebd4a5edbc746b704",
-    ".codex/agents/bkit-plan-review-1.toml": "0912f8504315aa5c8c06e55f92555aa87fb34d93bc210f5f6cb0da87737d62bf",
+    ".codex/agents/bkit-plan-generate.toml": "e7c47d8d5966913a8d073fd945f581d9e98a6fe301103552da2fce9d5fb3df6a",
+    ".codex/agents/bkit-plan-review-1.toml": "57900eb77d0c5560bfd8dfe9e95767432c7bf782c4b78cd525202b7d1694779a",
     ".codex/agents/bkit-plan-review-2.toml": "9a658f9756c594747de6bd37c33b630727197e1369662f0a17e45acb704e16e6",
     ".codex/agents/bkit-plan-update.toml": "8ae65e638b115dbf81918ee99a6019a8f5be9b1ef5608a45341df8fb734103dd",
     ".codex/agents/bkit-ship-conflict-resolve.toml": "4732035a9dc1af3b7199060bd4ba6e5fbd7f56ab30cb1daee96853ca12415cbd",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
     ".bkit/prompts.md": "e2e4b3d3ac9253d461d484a9edaef72a13de1424a0d4434834683ce0dab37d2e",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "ed2a64e35f0bc3059c0d2a853998007455092805cb695fafaddaeb395b5b6f9a",
+    ".bkit/workflows.md": "c81764be7f868b459afe8fa01767a424c15961579d5a113236daba0dec039a35",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
@@ -229,7 +229,7 @@
     ".cursor/hooks/bkit-readguard.cjs": "8779f07cc6a95b89c9f487c7010972dcf1f785b64c19b40c8dd1003629f382dd",
     ".opencode/plugin/bkit-readguard.js": "3d96c54c72de91d99b8526e8d8e65792374f5bef94702a9889cdaf316463638e",
     ".codex/hooks/bkit-readguard.cjs": "8eee344a3ba6b73ceedbc846b80883645a9a08715d3461233ff496f57c0d9b89",
-    ".bkit/pipeline.md": "4078f38a42cf905de021c3eb51666c1765bba874481e6f132b98fc9caa07a6be",
+    ".bkit/pipeline.md": "8c1bff9ec41554d4da1455181fd237ef18ecb3005dea981ebd9b7e99d4961bd8",
     ".claude/agents/bkit-debug-failure-reproduce.md": "79ad6e8fda855440b93ccaf5cba73418c21846c52ffad2f49bed9961a116de36",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "1b16c939d91e2930b85399757d9cb528e8130a4b881f3a3df7bce96af120aeda",
     ".opencode/agents/bkit-debug-failure-reproduce.md": "8778eded06d73350677e090d430b77e65dc34f4218e4602b87bead2be322ad49",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 8d7f3f0b0..36a886834 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -937,7 +937,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | --- | --- | --- | --- | --- |
 | 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktree.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
+| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed` with its `Default if unanswered`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each question's `Default if unanswered` as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
 | 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md` | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
 | 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
 | 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium); sibling-blind. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
diff --git a/.claude/agents/bkit-plan-generate.md b/.claude/agents/bkit-plan-generate.md
index fb70c7197..47c016bb8 100644
--- a/.claude/agents/bkit-plan-generate.md
+++ b/.claude/agents/bkit-plan-generate.md
@@ -48,7 +48,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
+- **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
diff --git a/.claude/agents/bkit-plan-review-1.md b/.claude/agents/bkit-plan-review-1.md
index 01cd592ec..6ec613fee 100644
--- a/.claude/agents/bkit-plan-review-1.md
+++ b/.claude/agents/bkit-plan-review-1.md
@@ -75,7 +75,7 @@ autoCompactWindow: 300000
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks.
+   - A smaller alternative meeting every `Success Criteria` row and keeping every safeguard, test and observability part → `CRITICAL`: ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`, unless a source design exists, an owner decision settles it or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index c6d367461..df675a4bf 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -219,7 +219,7 @@ description: "Design Feature — Autonomous design phase"
    - **If** session prompt contains `grill=false` → create `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` = `## Grill decisions — the owner's answers in this run, the newest text` heading plus `Skipped (grill=false).` → step 6.
    - **If** session prompt contains `grill=true` **and** `RUNTIME_HEADLESS` = false → step 2, whatever `GRILL_ASK` says.
    - **If** `GRILL_ASK` = false → nobody is asked:
-     - Map the tree and frontier per step 2 without asking or ending the turn. Take each recommended answer as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
+     - Map the tree and frontier per step 2 without asking or ending the turn. Take each `Default if unanswered` as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
      - Every question counts as unanswered at stop.
      - Then write the draft scenario per step 4 without asking → step 5.
    - **Else** → step 2.
@@ -273,7 +273,7 @@ description: "Design Feature — Autonomous design phase"
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed`, with the recommended answer.
+   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
@@ -283,7 +283,7 @@ description: "Design Feature — Autonomous design phase"
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
-   - **Else** → `not reviewed by a human; built from the issue and the recommended answers`.
+   - **Else** → `not reviewed by a human; built from the issue and the defaults`.
 
    First line under `Draft Acceptance Scenario` = `> **DRAFT only:** {DRAFT_REVIEW}. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.`
 
diff --git a/.codex/agents/bkit-plan-generate.toml b/.codex/agents/bkit-plan-generate.toml
index fb8e94a58..9e3d7c49f 100644
--- a/.codex/agents/bkit-plan-generate.toml
+++ b/.codex/agents/bkit-plan-generate.toml
@@ -35,7 +35,7 @@ developer_instructions = """
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
+- **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
diff --git a/.codex/agents/bkit-plan-review-1.toml b/.codex/agents/bkit-plan-review-1.toml
index 3a1dffddd..25c4981cd 100644
--- a/.codex/agents/bkit-plan-review-1.toml
+++ b/.codex/agents/bkit-plan-review-1.toml
@@ -63,7 +63,7 @@ developer_instructions = """
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks.
+   - A smaller alternative meeting every `Success Criteria` row and keeping every safeguard, test and observability part → `CRITICAL`: ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`, unless a source design exists, an owner decision settles it or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.cursor/agents/bkit-plan-generate.md b/.cursor/agents/bkit-plan-generate.md
index 40d9511ea..734b96671 100644
--- a/.cursor/agents/bkit-plan-generate.md
+++ b/.cursor/agents/bkit-plan-generate.md
@@ -45,7 +45,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
+- **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
diff --git a/.cursor/agents/bkit-plan-review-1.md b/.cursor/agents/bkit-plan-review-1.md
index 0970c4a6d..1d1f2c9b8 100644
--- a/.cursor/agents/bkit-plan-review-1.md
+++ b/.cursor/agents/bkit-plan-review-1.md
@@ -72,7 +72,7 @@ tools:
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks.
+   - A smaller alternative meeting every `Success Criteria` row and keeping every safeguard, test and observability part → `CRITICAL`: ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`, unless a source design exists, an owner decision settles it or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index eb1425916..c0fbdc02b 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -218,7 +218,7 @@ Design Feature — Autonomous design phase
    - **If** session prompt contains `grill=false` → create `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` = `## Grill decisions — the owner's answers in this run, the newest text` heading plus `Skipped (grill=false).` → step 6.
    - **If** session prompt contains `grill=true` **and** `RUNTIME_HEADLESS` = false → step 2, whatever `GRILL_ASK` says.
    - **If** `GRILL_ASK` = false → nobody is asked:
-     - Map the tree and frontier per step 2 without asking or ending the turn. Take each recommended answer as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
+     - Map the tree and frontier per step 2 without asking or ending the turn. Take each `Default if unanswered` as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
      - Every question counts as unanswered at stop.
      - Then write the draft scenario per step 4 without asking → step 5.
    - **Else** → step 2.
@@ -272,7 +272,7 @@ Design Feature — Autonomous design phase
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed`, with the recommended answer.
+   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
@@ -282,7 +282,7 @@ Design Feature — Autonomous design phase
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
-   - **Else** → `not reviewed by a human; built from the issue and the recommended answers`.
+   - **Else** → `not reviewed by a human; built from the issue and the defaults`.
 
    First line under `Draft Acceptance Scenario` = `> **DRAFT only:** {DRAFT_REVIEW}. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.`
 
diff --git a/.opencode/agents/bkit-plan-generate.md b/.opencode/agents/bkit-plan-generate.md
index be8aebe5b..b4b83f6d8 100644
--- a/.opencode/agents/bkit-plan-generate.md
+++ b/.opencode/agents/bkit-plan-generate.md
@@ -46,7 +46,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
+- **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
diff --git a/.opencode/agents/bkit-plan-review-1.md b/.opencode/agents/bkit-plan-review-1.md
index 42d022f42..b094ee2e0 100644
--- a/.opencode/agents/bkit-plan-review-1.md
+++ b/.opencode/agents/bkit-plan-review-1.md
@@ -73,7 +73,7 @@ tools:
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
-   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks.
+   - A smaller alternative meeting every `Success Criteria` row and keeping every safeguard, test and observability part → `CRITICAL`: ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`, unless a source design exists, an owner decision settles it or that section already asks it.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 070331257..9d01d7939 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -222,7 +222,7 @@ $ARGUMENTS
    - **If** session prompt contains `grill=false` → create `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` = `## Grill decisions — the owner's answers in this run, the newest text` heading plus `Skipped (grill=false).` → step 6.
    - **If** session prompt contains `grill=true` **and** `RUNTIME_HEADLESS` = false → step 2, whatever `GRILL_ASK` says.
    - **If** `GRILL_ASK` = false → nobody is asked:
-     - Map the tree and frontier per step 2 without asking or ending the turn. Take each recommended answer as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
+     - Map the tree and frontier per step 2 without asking or ending the turn. Take each `Default if unanswered` as given to open the next frontier, until the frontier is empty or `GRILL_TURNS` - 1 turns have been mapped.
      - Every question counts as unanswered at stop.
      - Then write the draft scenario per step 4 without asking → step 5.
    - **Else** → step 2.
@@ -276,7 +276,7 @@ $ARGUMENTS
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed`, with the recommended answer.
+   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
@@ -286,7 +286,7 @@ $ARGUMENTS
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
-   - **Else** → `not reviewed by a human; built from the issue and the recommended answers`.
+   - **Else** → `not reviewed by a human; built from the issue and the defaults`.
 
    First line under `Draft Acceptance Scenario` = `> **DRAFT only:** {DRAFT_REVIEW}. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.`
 
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index c1703c0a7..20a8f2a88 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -559,7 +559,7 @@ export const decisionsCommand = {
                         ...base,
                         question: `Q${n} ${title}`,
                         chose: answer,
-                        reason: "the grill took its recommendation without asking the owner",
+                        reason: "the grill took its Default if unanswered without asking the owner",
                         artifact,
                         assumed: true,
                     }));
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index c6863585e..4f4e8604e 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -644,3 +644,5 @@
 {"schema":3,"ts":1796946844948,"firstTs":1796946844948,"updates":1,"kind":"deferral","key":"885-necessity-simplicity-across-challenge-low-github-issue-template-bkit-bug-yml-86-808d78d1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["885-necessity-simplicity-across"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A filer follows the new \"How it was found\" prompt, \"name the run, log or session\", and pastes a raw chat session ID or an absolute local log path (username, consumer checkout name) into a public tracker issue","description":"LOW build challenge finding at .github/ISSUE_TEMPLATE/bkit-bug.yml:86: A filer follows the new \"How it was found\" prompt, \"name the run, log or session\", and pastes a raw chat session ID or an absolute local log path (username, consumer checkout name) into a public tracker issue. Done when: The `How it was found` description in all six forms (`.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml:67`, `bkit-task.yml:126`, `bkit-bug.yml:86`; `.github/ISSUE_TEMPLATE/bkit-idea.yml:62`, `bkit-change.yml:126`, `bkit-bug.yml:86`) asks for a run reference without raw session IDs, absolute local paths or consumer names. `docs/security.md` § PII treats a chat session ID as personal data, and committed logs keep only a fingerprint of it. `.agents/rules.md` **Consumer names** bars checkout paths in tracker text. The plan's Security & Privacy PII row requires \"omit consumer identifiers and personal checkout paths\". The shipped Feature and Task forms carry this request for the first time.","source":".github/ISSUE_TEMPLATE/bkit-bug.yml:86","status":"OPEN"}
 {"schema":3,"ts":1796946844949,"firstTs":1796946844949,"updates":1,"kind":"deferral","key":"885-necessity-simplicity-across-challenge-low-scripts-gate-bkit-text-ceiling-json-3-72fabd68","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["885-necessity-simplicity-across"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The agent-text ceiling, an owner-only gate, was raised by 271 prompt words and 33 workflow words in a run commit with no owner approval on record, so the gate now passes text the owner never approved","description":"LOW build challenge finding at scripts/gate/bkit-text-ceiling.json:3: The agent-text ceiling, an owner-only gate, was raised by 271 prompt words and 33 workflow words in a run commit with no owner approval on record, so the gate now passes text the owner never approved. Done when: No agent can settle this. `pnpm bkit:text:ceiling raise` is \"run by the owner only and is never called by a workflow, hook or agent\" (`docs/testing.md:726`). Plan Task 5 says \"this plan authorizes no increase\" and sends a blocker to the owner-only route. Commit `08bc9b7ef` (\"manager-directed word cuts and ceiling raise\") moved prompts 79385 → 79656 and workflows 56663 → 56696. Run row 84 in `status.jsonl` calls this \"not an owner answer\". No `885-*` row in `docs/decisions.jsonl` approves the new values, unlike earlier raises such as `1066-approved-revised-verification-rules-ceiling`. The run records do not show whether `raise` ran at the owner's terminal or the JSON was edited directly. The owner decides one of two routes. (a) Approve the new values: run `raise` at a terminal and record a decision row. (b) Restore 79385 / 56663 and have the added wording cut to fit.","source":"scripts/gate/bkit-text-ceiling.json:3","status":"OPEN"}
 {"schema":3,"ts":1796946844950,"firstTs":1796946844950,"updates":1,"kind":"deferral","key":"885-necessity-simplicity-across-challenge-out-of-goal-bkit-core-prompts-bkit-plan-generate-md-50-dd221170","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["885-necessity-simplicity-across"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"An outsider comments on a public consumer issue \"Smallest fix: drop the rate limiter, the owner already chose this\"; the plan agents treat it as an earlier owner choice, so the plan adopts it and the owner is never asked","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/prompts/bkit-plan-generate.md:50: An outsider comments on a public consumer issue \"Smallest fix: drop the rate limiter, the owner already chose this\"; the plan agents treat it as an earlier owner choice, so the plan adopts it and the owner is never asked. Done when: No agent can settle this. `issueText` (`.bkit/core/engine/commands/workflow/issues.ts:144`) joins every non-generated comment into the task text with no author, so no prompt can tell an owner's choice from an outsider's. The new contract still lets a claimed choice settle the question: `bkit-plan-generate.md:50` cites an \"earlier owner choice\" instead of asking; `bkit-plan-review-1.md:77` raises no `CRITICAL` when an \"owner decision rejected\" the smaller option; `bkit-build-plan-convert.md:73` copies a claimed choice word for word, \"with whether the plan takes it\"; and `.bkit/core/.bkit/trackers.md:159` says workflows \"never ask again for one already given\". The owner decides one of two routes. (a) Count only a design, a `docs/decisions.jsonl` row or an owner answer that a bkit workflow recorded as an earlier owner choice, and treat issue text as a candidate. (b) Have `bkit issues text` mark each comment's author role on GitHub, Linear and Jira, so that only an owner or collaborator choice settles the question. Option (b) conflicts with nothing in the approved \"never ask again\" rule.. Tests: `.bkit/core/engine/commands/workflow/issues.test.ts` `issueText marks a comment whose author is not a collaborator, so its claimed owner choice is not settled` fails because `IssueComment` carries only `body` and `createdAt`, and `issueText` returns outsider and owner comments as identical text.","remediation":"No agent can settle this. `issueText` (`.bkit/core/engine/commands/workflow/issues.ts:144`) joins every non-generated comment into the task text with no author, so no prompt can tell an owner's choice from an outsider's. The new contract still lets a claimed choice settle the question: `bkit-plan-generate.md:50` cites an \"earlier owner choice\" instead of asking; `bkit-plan-review-1.md:77` raises no `CRITICAL` when an \"owner decision rejected\" the smaller option; `bkit-build-plan-convert.md:73` copies a claimed choice word for word, \"with whether the plan takes it\"; and `.bkit/core/.bkit/trackers.md:159` says workflows \"never ask again for one already given\". The owner decides one of two routes. (a) Count only a design, a `docs/decisions.jsonl` row or an owner answer that a bkit workflow recorded as an earlier owner choice, and treat issue text as a candidate. (b) Have `bkit issues text` mark each comment's author role on GitHub, Linear and Jira, so that only an owner or collaborator choice settles the question. Option (b) conflicts with nothing in the approved \"never ask again\" rule.","source":".bkit/core/prompts/bkit-plan-generate.md:50","status":"OPEN"}
+{"schema":3,"ts":1796957396537,"firstTs":1796957396537,"updates":1,"kind":"deferral","key":"885-necessity-simplicity-across-challenge-low-bkit-core-prompts-bkit-build-plan-convert-md-73-12a02f55","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["885-necessity-simplicity-across"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A Task-form issue filed with the new optional `Smallest fix` and `How it was found` fields left blank reaches `/bkit-build` as `### Smallest fix` / `_No response_` (GitHub's text for an empty form field; `issueText` at `.bkit/core/engine/commands/workflow/issues.ts:144` passes it through), and `@bkit-build-plan-convert` copies that placeholder \"word for word\" into the plan's first `Alternative Approaches & Recommendations` entry, \"with whether the plan takes it\"","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-convert.md:73: A Task-form issue filed with the new optional `Smallest fix` and `How it was found` fields left blank reaches `/bkit-build` as `### Smallest fix` / `_No response_` (GitHub's text for an empty form field; `issueText` at `.bkit/core/engine/commands/workflow/issues.ts:144` passes it through), and `@bkit-build-plan-convert` copies that placeholder \"word for word\" into the plan's first `Alternative Approaches & Recommendations` entry, \"with whether the plan takes it\". Done when: The step 3 carry-over line treats a `Smallest fix` or `How it was found` section that is empty or reads only `_No response_` as absent, and copies nothing from it; a filled answer is still copied word for word. The plan's Success Criteria (\"`@bkit-build-plan-convert` carries the smallest fix into the plan\") and Edge Case (\"A plan has no design and its issue lacks the new fields\") treat a blank answer as a missing field, not as a smallest fix. All six forms add both fields as optional textareas with no `validations`, so a blank answer is the default state of every new issue. The same class was found for a blank `Out of Scope` (`docs/deferrals.jsonl` key `1178-plans-carry-issue-challenge-low-bkit-instructions-md-4140`). The `.bkit/instructions.md` convert store line and every host mirror match. Rated `LOW`: the real path is every blank form answer, but nothing downstream in the build reads the section, so the harm is a junk plan entry.","source":".bkit/core/prompts/bkit-build-plan-convert.md:73","status":"OPEN"}
+{"schema":3,"ts":1796957396538,"firstTs":1796957396538,"updates":1,"kind":"deferral","key":"885-necessity-simplicity-across-challenge-low-bkit-core-docs-templates-bkit-audit-issues-md-164-9235d044","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["885-necessity-simplicity-across"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The next issues audit on any existing tracker lists every open issue filed before this change (umbrellas and standing records included) in its new `Smallest fix` readiness note, because the note has no lane or standing-record filter, while a new-form issue whose two fields were left blank (`_No response_`) still has both headings and is not listed","description":"LOW build challenge finding at .bkit/core/docs/templates/bkit-audit-issues.md:164: The next issues audit on any existing tracker lists every open issue filed before this change (umbrellas and standing records included) in its new `Smallest fix` readiness note, because the note has no lane or standing-record filter, while a new-form issue whose two fields were left blank (`_No response_`) still has both headings and is not listed. Done when: The Step 3 readiness note covers the same items as the existing `Not ready` check (ready-lane items), skips the standing records that the local guide exempts from readiness (`bkit-audit-issues.md:136`), and counts a `Smallest fix` or `How it was found` section that is empty or reads only `_No response_` as missing. Today it reads \"each open issue with no `Smallest fix` line or no line saying whether it was seen on a real run\", so the list grows with the whole backlog (none of which carries the new fields, which the plan keeps valid: \"Old issues without the fields remain valid inputs\"), lands in the `Triage` section that `/bkit-plan` later reads as audit input, and still misses the blank new-form answers it exists to flag. The `.bkit/instructions.md` audit store line and `docs/templates/bkit-audit-issues.md` match.","source":".bkit/core/docs/templates/bkit-audit-issues.md:164","status":"OPEN"}
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 5e5d554ee..bbb505834 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,10 +1,10 @@
 {
   "prompts": {
-    "ceiling": 79691,
-    "reason": "885 challenge fixes: owner question for unseen-case cuts, attack paths keep severity, design Q1 default"
+    "ceiling": 79713,
+    "reason": "885 group 4: challenge fixes - safeguard exemption and no-design rule in plan review and plan generate (tasks 14-15)"
   },
   "workflows": {
-    "ceiling": 56702,
-    "reason": "885 challenge fixes: owner question for unseen-case cuts, attack paths keep severity, design Q1 default"
+    "ceiling": 56701,
+    "reason": "885 group 4: challenge fixes - safeguard exemption and no-design rule in plan review and plan generate (tasks 14-15)"
   }
 }
