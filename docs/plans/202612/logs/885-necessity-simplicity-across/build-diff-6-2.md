diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
index 56065703f..92984f52a 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
@@ -79,7 +79,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
index b3b774f4d..7f2c5abd3 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
@@ -83,7 +83,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index d457edbbd..da2a4997a 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -234,7 +234,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
-   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop.
+   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; never cut safeguard, test or observability; `Default if unanswered: the issue as written`, headless or at stop.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
@@ -276,7 +276,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
+   - Unanswered at stop → `Assumed, not confirmed` (the option text of its `Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 0cd795307..99f2d7055 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -235,7 +235,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
-   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop.
+   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; never cut safeguard, test or observability; `Default if unanswered: the issue as written`, headless or at stop.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
@@ -277,7 +277,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
+   - Unanswered at stop → `Assumed, not confirmed` (the option text of its `Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
diff --git a/.bkit/cloud.md b/.bkit/cloud.md
index 59cdc2e8c..e865ab607 100644
--- a/.bkit/cloud.md
+++ b/.bkit/cloud.md
@@ -32,7 +32,7 @@ Every agent works with any wired tracker (GitHub, Linear or Jira), and the envir
 
 **Unified file — one agent per run:** Claude, OpenCode and Codex share one `bkit-cloud.yml`. A `context` job resolves the phase once and its `Select agent job` step reads `bkit.cloud.agent` from `package.json`. Only the job that names the recorded agent starts, and only when its `BKIT_` credential is set: the claude job on `BKIT_ANTHROPIC_API_KEY` or the federation variables, the opencode job on one provider `BKIT_` key, and the codex job on `BKIT_OPENAI_API_KEY`. A credential set for another agent is ignored, and the log names it. Cursor is separate: it has no GitHub Action and uses its native triggers.
 
-**Manual dispatch (Claude, OpenCode or Codex):** GitHub → **Actions** → **bkit-cloud** → **Run workflow**, then pick `phase` (`ship` / `debug` / `design` / `plan` / `build`) and `issue`. Use it on demand, or as a smoke test, for `design` / `plan` / `build`. `ship` / `debug` normally fire from CI. A dispatched `design` runs headless (`runtimeHeadless` = true on a GitHub runner): Grill asks nothing, records each recommended answer as `Assumed, not confirmed`, and records the draft acceptance scenario as not reviewed by a human. A dispatched `/bkit-auto` orchestrator hands off to the matching phase skill, which takes its brief from the GitHub issue through the MCP.
+**Manual dispatch (Claude, OpenCode or Codex):** GitHub → **Actions** → **bkit-cloud** → **Run workflow**, then pick `phase` (`ship` / `debug` / `design` / `plan` / `build`) and `issue`. Use it on demand, or as a smoke test, for `design` / `plan` / `build`. `ship` / `debug` normally fire from CI. A dispatched `design` runs headless (`runtimeHeadless` = true on a GitHub runner): Grill asks nothing, records each unanswered question's `Default if unanswered` option text as `Assumed, not confirmed` (the smaller-change `Q1` as the issue as written), and records the draft acceptance scenario as not reviewed by a human. A dispatched `/bkit-auto` orchestrator hands off to the matching phase skill, which takes its brief from the GitHub issue through the MCP.
 
 ### Reactive comment handlers (`claude.yml` + `opencode.yml`) — separately managed, not bkit
 
diff --git a/.bkit/core/.bkit/cloud.md b/.bkit/core/.bkit/cloud.md
index 192cf7353..12c3739e1 100644
--- a/.bkit/core/.bkit/cloud.md
+++ b/.bkit/core/.bkit/cloud.md
@@ -32,7 +32,7 @@ Every agent works with any wired tracker (GitHub, Linear or Jira), and the envir
 
 **Unified file — one agent per run:** Claude, OpenCode and Codex share one `bkit-cloud.yml`. A `context` job resolves the phase once and its `Select agent job` step reads `bkit.cloud.agent` from `package.json`. Only the job that names the recorded agent starts, and only when its `BKIT_` credential is set: the claude job on `BKIT_ANTHROPIC_API_KEY` or the federation variables, the opencode job on one provider `BKIT_` key, and the codex job on `BKIT_OPENAI_API_KEY`. A credential set for another agent is ignored, and the log names it. Cursor is separate: it has no GitHub Action and uses its native triggers.
 
-**Manual dispatch (Claude, OpenCode or Codex):** GitHub → **Actions** → **bkit-cloud** → **Run workflow**, then pick `phase` (`ship` / `debug` / `design` / `plan` / `build`) and `issue`. Use it on demand, or as a smoke test, for `design` / `plan` / `build`. `ship` / `debug` normally fire from CI. A dispatched `design` runs headless (`runtimeHeadless` = true on a GitHub runner): Grill asks nothing, records each recommended answer as `Assumed, not confirmed`, and records the draft acceptance scenario as not reviewed by a human. A dispatched `/bkit-auto` orchestrator hands off to the matching phase skill, which takes its brief from the GitHub issue through the MCP.
+**Manual dispatch (Claude, OpenCode or Codex):** GitHub → **Actions** → **bkit-cloud** → **Run workflow**, then pick `phase` (`ship` / `debug` / `design` / `plan` / `build`) and `issue`. Use it on demand, or as a smoke test, for `design` / `plan` / `build`. `ship` / `debug` normally fire from CI. A dispatched `design` runs headless (`runtimeHeadless` = true on a GitHub runner): Grill asks nothing, records each unanswered question's `Default if unanswered` option text as `Assumed, not confirmed` (the smaller-change `Q1` as the issue as written), and records the draft acceptance scenario as not reviewed by a human. A dispatched `/bkit-auto` orchestrator hands off to the matching phase skill, which takes its brief from the GitHub issue through the MCP.
 
 ### Reactive comment handlers (`claude.yml` + `opencode.yml`) — separately managed, not bkit
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index bc8c40f4e..af55ecd45 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -937,7 +937,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | --- | --- | --- | --- | --- |
 | 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktree.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed` with its `Default if unanswered`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each question's `Default if unanswered` as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
+| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, never offering or recommending a cut of a safeguard, test or observability part, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed` as the option text its `Default if unanswered` names; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each question's `Default if unanswered` as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
 | 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md` | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
 | 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
 | 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium); sibling-blind. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
diff --git a/.bkit/core/engine/audits/workflows/question-option-format.test.ts b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
index ce4019355..5efa98d29 100644
--- a/.bkit/core/engine/audits/workflows/question-option-format.test.ts
+++ b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
@@ -831,6 +831,17 @@ describe("question option format: the design questions in the shared shape", ()
     expect(bullet).toMatch(/Default if unanswered:[^\n]*issue as written/);
   });
 
+  it("the Grill's smaller-change question never offers a cut of a safeguard, test or observability part", () => {
+    const text = grill();
+    const start = text.indexOf("a smaller change than the issue as written");
+    expect(start, "no smaller-change bullet in Step 3").toBeGreaterThanOrEqual(0);
+    const end = text.indexOf("For each question:", start);
+    const bullet = text.slice(start, end);
+    expect(bullet).toMatch(/safeguard/i);
+    expect(bullet).toMatch(/\btest\b/i);
+    expect(bullet).toMatch(/observability/i);
+  });
+
   it("the Grill records an unanswered question with its Default if unanswered", () => {
     const lines = grill().split("\n");
     const stop = lines.find((l) => /Unanswered at stop/.test(l));
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b5a1f1e68..8eed193f7 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -3427,6 +3427,25 @@ describe("bkit decisions record --from-grill", () => {
     expect(answerRows(status)).toEqual([]);
   });
 
+  it("--from-grill refuses an assumed answer that only repeats the default's option letter", async () => {
+    for (const answer of ["the design assumes A", "A", "the design assumes the issue as written"]) {
+      const { root, logs } = checkout();
+      const status = seedStatus(logs);
+      const line = `- Q2 Storage: ${answer}`;
+      const grill = grillFile(logs, ["- Q3 Format: CSV", line]);
+      process.env.BKIT_RUNTIME = "LOCAL";
+      const r = await run(
+        ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
+        root,
+      );
+      expect(r.code, answer).toBe(2);
+      const text = `${JSON.stringify(r.json)}${r.err}`;
+      expect(text).toContain(line);
+      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+      expect(answerRows(status)).toEqual([]);
+    }
+  });
+
   it("splits each assumed line at the first colon, so the answer keeps its own", async () => {
     const { root, logs } = checkout();
     const status = seedStatus(logs);
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 0b4d9cae8..0c86def04 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -413,6 +413,12 @@ function assumedGrillLines(file: string, text: string): Array<[number, string, s
         EXIT.USAGE,
         `${file}: "${l}" is not "- Q{n} {title}: {answer}" under "Assumed, not confirmed"`,
       );
+    const answer = m[3]!.trim();
+    if (/^[A-Z]$/.test(answer) || /^the design assumes\b/i.test(answer))
+      throw new CommandError(
+        EXIT.USAGE,
+        `${file}: "${l}" names an option letter or repeats the default's wording; write the option's own text under "Assumed, not confirmed"`,
+      );
     return [Number(m[1]), m[2]!, m[3]!];
   });
 }
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index af21c5547..f71467047 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -196,7 +196,7 @@ _No tracker connected, skip step._
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
-   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop.
+   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; never cut safeguard, test or observability; `Default if unanswered: the issue as written`, headless or at stop.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
@@ -238,7 +238,7 @@ _No tracker connected, skip step._
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
+   - Unanswered at stop → `Assumed, not confirmed` (the option text of its `Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
diff --git a/.bkit/core/engine/tools/instructions-coverage.test.ts b/.bkit/core/engine/tools/instructions-coverage.test.ts
index 41d337d3c..b7e02c7ac 100644
--- a/.bkit/core/engine/tools/instructions-coverage.test.ts
+++ b/.bkit/core/engine/tools/instructions-coverage.test.ts
@@ -472,6 +472,27 @@ describe("smallest-change review lines and the build challenger", () => {
     expect(section!).toMatch(/even unobserved, keeps its `severity`/);
   });
 
+  it("every smallest-change line that offers a smaller option keeps safeguards, tests and observability", () => {
+    const lines = STORE.split("\n").filter((l) => l.startsWith("[smallest-change]"));
+    expect(lines.length).toBeGreaterThanOrEqual(4);
+    for (const line of lines) {
+      const head = line.slice(0, 80);
+      expect(line, `${head}: no safeguard exemption`).toMatch(/safeguard/i);
+      expect(line, `${head}: no test exemption`).toMatch(/\btest\b/i);
+      expect(line, `${head}: no observability exemption`).toMatch(/observability/i);
+    }
+  });
+
+  it("the challenger LOW clause keeps a finding with no input at its severity", () => {
+    const section = STORE.split(/^### /m).find((sec) =>
+      sec.startsWith("challenge-low-no-real-path\n"),
+    );
+    expect(section, "no challenge-low-no-real-path clause").toBeDefined();
+    expect(section!).toMatch(/committed secret|secret/i);
+    expect(section!).toMatch(/install script/i);
+    expect(section!).toMatch(/no input/i);
+  });
+
   it("the challenger LOW clause counts a shipped entry point as a real path", () => {
     const section = STORE.split(/^### /m).find((sec) =>
       sec.startsWith("challenge-low-no-real-path\n"),
diff --git a/.bkit/core/prompts/bkit-build-challenge-1.md b/.bkit/core/prompts/bkit-build-challenge-1.md
index d814c0051..a18bbdad7 100644
--- a/.bkit/core/prompts/bkit-build-challenge-1.md
+++ b/.bkit/core/prompts/bkit-build-challenge-1.md
@@ -81,7 +81,7 @@ autoCompactWindow: 300000
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.bkit/core/prompts/bkit-build-challenge-2.md b/.bkit/core/prompts/bkit-build-challenge-2.md
index 83f0abd62..0ea67f3e2 100644
--- a/.bkit/core/prompts/bkit-build-challenge-2.md
+++ b/.bkit/core/prompts/bkit-build-challenge-2.md
@@ -85,7 +85,7 @@ autoCompactWindow: 300000
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index f32dc3125..b732fdd16 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -274,7 +274,7 @@ description: "Design Feature — Autonomous design phase"
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
-   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop.
+   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; never cut safeguard, test or observability; `Default if unanswered: the issue as written`, headless or at stop.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
@@ -316,7 +316,7 @@ description: "Design Feature — Autonomous design phase"
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
+   - Unanswered at stop → `Assumed, not confirmed` (the option text of its `Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 36a46855c..ed48f8bf4 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -3981,7 +3981,7 @@ A crash or data loss that can happen by accident is always `in`.
 - carriers: prompt `bkit-build-challenge-*`
 
 ```text
-Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
 ```
 
 ### challenge-every-finding
@@ -11301,7 +11301,7 @@ Its `Draft Acceptance Scenario` is the starting draft for step 4.
 Ask only what they leave open, or what the issue text has changed since.
 Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
 Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
-[smallest-change] **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop.
+[smallest-change] **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; never cut safeguard, test or observability; `Default if unanswered: the issue as written`, headless or at stop.
 For each question:
 Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
 Narrate `design grill: turn {k} of {GRILL_TURNS}` → record the wait → end turn → wait for answers:
@@ -11325,7 +11325,7 @@ The `## Grill decisions — the owner's answers in this run, the newest text` he
 The line `Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.`
 The `### Settled`, `### Assumed, not confirmed` and `### Open` headings, with one `- Q{n} {title}: {answer}` line per question.
 The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
-Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
+Unanswered at stop → `Assumed, not confirmed` (the option text of its `Default if unanswered`).
 "don't know" → `Open`.
 Empty section → `None.`
 **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
diff --git a/.bkit/version b/.bkit/version
index 8d0586b72..70b4c9145 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -14,11 +14,11 @@
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
     ".claude/commands/bkit-build.md": "d7227bf41d17c5bacb4949a8cc77495e5b4497ea12a978d90eaec1b96c17160e",
     ".claude/commands/bkit-debug.md": "d80a842f3e31414a917d958f50b565e5e3a2868fe576417ecd86072f63c48e26",
-    ".claude/commands/bkit-design.md": "67c49ed547b696ae5b7de9964587f4065e3c465a7fb2916ec23b4658821cd069",
+    ".claude/commands/bkit-design.md": "6eae7c7cc840ca0ff702471f5b50bed31353630176a2d23f263768829a429105",
     ".claude/commands/bkit-plan.md": "01e3682214590f2b3a11ffd6848fc23fe168d294ea69308fddf53aa747d71c77",
     ".claude/commands/bkit-ship.md": "136bf14567d7625191169eed8326fb7a668db1fabd438e5781870e605bd081c5",
-    ".claude/agents/bkit-build-challenge-1.md": "26d828a07249a71836e741fdca765a5cdaae71cdfab9707265280c98221e2cdf",
-    ".claude/agents/bkit-build-challenge-2.md": "df7aeb9ba48c1b86ad934af30189228126a0cc30f3ee95ac297c9ac0cf74a492",
+    ".claude/agents/bkit-build-challenge-1.md": "d1a47d127a9af29663860d2012f826092a5fd9390f6fcaa49625a0dfb25cc2e8",
+    ".claude/agents/bkit-build-challenge-2.md": "8b1698a1f30d4102d7f362675f59a1027598ed0179f95c52ec00580a7eaa928e",
     ".claude/agents/bkit-build-install-skills.md": "0bcdaca32c88e4ec2c86b7e7a1060909ad1d7ba63b19dbf8d4b60abf4f95f30a",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "83b31d84391f14184c26dc050688773106313622b2d3b1a002a40dedf2018108",
     ".claude/agents/bkit-build-plan-verify.md": "36b688ea32e304beeffc80ac6b7ebc0e711249c58568eb87447f1e222cbd26b3",
@@ -46,11 +46,11 @@
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
     ".cursor/commands/bkit-build.md": "0fbc1192cbc4722581cb53003f7bd87badb7855837e48b01db1c5a6adac32c9c",
     ".cursor/commands/bkit-debug.md": "993223c81d825280427cd0623c30745474ff32072d09d4ef4c53cdd942b880d3",
-    ".cursor/commands/bkit-design.md": "173317204c6753b2422aeba9b846de73d4eb0879d017475ef6fbb1f3cfe2065e",
+    ".cursor/commands/bkit-design.md": "a3ed77eef16a1827ab9628471ab886fab915796d80ab88d68efefac021fb50b8",
     ".cursor/commands/bkit-plan.md": "845067ed3da87d6885f58e1d1669516dd855cda2bb558728ae6dfbbeb57eab26",
     ".cursor/commands/bkit-ship.md": "915bcbe510d4c9b925f3da98d52821eb0e91e78c3fc1514f2569d534f62b2117",
-    ".cursor/agents/bkit-build-challenge-1.md": "ac812ec56f8a6d6c3a42f4a81600ebd076de471593a8214d20b43469287cd43e",
-    ".cursor/agents/bkit-build-challenge-2.md": "c67fc6019c4b86e5d08346cc619061ed56f449e451db9d6742b8b9a5188d2178",
+    ".cursor/agents/bkit-build-challenge-1.md": "bfffa04bacc63229f96ec1ce10111cf3af8cba2565874da4aafa9836fb78c7f0",
+    ".cursor/agents/bkit-build-challenge-2.md": "28b3de1fb1ae1b85beaac02f2c6aed62ce112aabdd199a9a7b36d6f47e150725",
     ".cursor/agents/bkit-build-install-skills.md": "46e7baaa75b53f22a3332a025657f62494234db13c577b147ba031533be8072d",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "ff0e5c2e390b6cbb79ebbd7d932d88c97f892dd30439dcd2fbda156b21d89738",
     ".cursor/agents/bkit-build-plan-verify.md": "4f76e18f390d650c1ea625c576ae11b1bb596b6e303edd09d587caaa3c3c1b7a",
@@ -75,8 +75,8 @@
     ".cursor/agents/bkit-ship-update-docs.md": "6c4ba1f79d015a14f1579689e0761b96905d2df76138ce4bc3dd153143713981",
     ".cursor/agents/bkit-utility-compress-markdown.md": "7f2196d027f5bfe596645e008d19ae635129e3aad81ec5557e1afd020096dc20",
     ".cursor/agents/bkit-utility-update-documentation.md": "ede412b023a12be57583f3db4654b7ef220aaf3a818e1dc233b685feabe38ba9",
-    ".opencode/agents/bkit-build-challenge-1.md": "3d2bb0d1ca1fac8a05042e069226cafeb4fefd29967201bc9bf0424f351ac85a",
-    ".opencode/agents/bkit-build-challenge-2.md": "9025327609bb6f5b0af2f3409eea3d546ea77cfb5695f5c70a0d954ba215df9e",
+    ".opencode/agents/bkit-build-challenge-1.md": "464ad6e49ad46a4d79f3fa28492753a6f12906851962da154d9779dfb8b566df",
+    ".opencode/agents/bkit-build-challenge-2.md": "2ede74a39edeb644e499169f09baf5720aafa43ff13af97f756bffa537cabe69",
     ".opencode/agents/bkit-build-install-skills.md": "fa981cebbfa1f6ccb0b7621a627a92632a4afa3a0c0e1e716746b41f8017d8cc",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "1e6e8f6d1b45faf9265597cf0d25c7a59c758d0a43872923adcf43964ea1e691",
     ".opencode/agents/bkit-build-plan-verify.md": "acdd1e9a6ddc7f81a153caeca7e0ba4cb5cf497d127aa7fdb7d2eb767aced441",
@@ -104,7 +104,7 @@
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
     ".opencode/commands/bkit-build.md": "9037875d88e1d920326409f89fbe20f29f3d2d1da1e5145977f7bad91c7737a5",
     ".opencode/commands/bkit-debug.md": "32de055a7d2a1cf756b54ec03ee0597e5c99918b184545e0bb18dd30a1dcb220",
-    ".opencode/commands/bkit-design.md": "aa05ae6744884dc0ca0557626e59a4f6b5d5b83659106c1560ed01cea3871637",
+    ".opencode/commands/bkit-design.md": "0502307853684a354488efaa05b97e2a398b027ec47acfa25f5064acad501beb",
     ".opencode/commands/bkit-plan.md": "38ca1bf352463ab73a12ceead7f17f55667868859eaeae55404ca0539f272e05",
     ".opencode/commands/bkit-ship.md": "728ad8be173bffc37f1c2377d365d8d0b0d7adbd392c074637721e297b9fc3e2",
     ".claude/agents/bkit-design-spike.md": "896cf09edb0e966a0996bff7b5d009a76fd74003aa81a1416e9a0077506d72ff",
@@ -114,8 +114,8 @@
     ".cursor/agents/bkit-build-plan-current.md": "8c7519f52766e9554dca41d13086da8d35df84adeffe1895fb12cc54d35d65c7",
     ".opencode/agents/bkit-build-plan-current.md": "7f6bb8a0bb9d96a3fc277371764a13e4f44fd6e9440a0e6b152b65e654d8e86a",
     "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
-    ".codex/agents/bkit-build-challenge-1.toml": "0ddc8e556fbc5a22714d1c3f9e9a74b8d996d5b42477b9b67d9d804e7bc9ea12",
-    ".codex/agents/bkit-build-challenge-2.toml": "6dbf78ab06a3f091d41c74e99fcbd3c9d559a6d2cd0ba242f5cd3ff0a951bed5",
+    ".codex/agents/bkit-build-challenge-1.toml": "2050ac9822b1430f9fac2e7575d68c240b8bd681ccd03ab3b2f18372fb9b4636",
+    ".codex/agents/bkit-build-challenge-2.toml": "942ba5ab792379e595e4150a838f9043ecd4e95e2a2eb0c9e326c24cf2a84f38",
     ".codex/agents/bkit-build-install-skills.toml": "1f03083fb7ad535146abe9fa831f527ece3c318ee44906760eb9c6fbfff83505",
     ".codex/agents/bkit-build-plan-current.toml": "c15f5339b2ae4ea067a0f65b906b22aadf6877b339ab158ff9f934f17600e7b3",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "e9966aaf12a581948a7d16e4d105bb512cde88a177e4c94a76b4a3f81320266d",
@@ -204,14 +204,14 @@
     "docs/templates/bkit-audit-prompts.md": "6a4e3ca69508aac3324c09613a833581100ea362ff41d6b110331ca15830d2b6",
     ".bkit/templates.md": "855e5d9e487f023c551476991f83824e131910bd8c7b5a28ab9fdd023f352efa",
     "docs/templates/bkit-audit-adoption.md": "bf5f6e52c54caadec42097931f4bfa636561ea0dc1ed4882b55deafdfe0f8db5",
-    ".bkit/cloud.md": "a30f3cba0fb2a73a4122063aef515b5e6a3fecb550abcb047ed8f8fecc6b162a",
+    ".bkit/cloud.md": "44e6db146647302d7e23a2297191226b013d9c5952b774d07fd813522db4e98b",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "ddd54fb5039ead3690f3c55b5d3967804ca22c5fe96a4f44ed720c27dc36002c",
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
     ".bkit/prompts.md": "e2e4b3d3ac9253d461d484a9edaef72a13de1424a0d4434834683ce0dab37d2e",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "c81764be7f868b459afe8fa01767a424c15961579d5a113236daba0dec039a35",
+    ".bkit/workflows.md": "ab1e9f1f3015cd067f6cf72132209e7728cfde3e835c3e4e07cebd8915816591",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 36a886834..3676f4748 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -937,7 +937,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | --- | --- | --- | --- | --- |
 | 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktree.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed` with its `Default if unanswered`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each question's `Default if unanswered` as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
+| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn, never offering or recommending a cut of a safeguard, test or observability part, defaulting to the issue as written, headless runs and stops included. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed` as the option text its `Default if unanswered` names; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each question's `Default if unanswered` as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
 | 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md` | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
 | 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
 | 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium); sibling-blind. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
diff --git a/.claude/agents/bkit-build-challenge-1.md b/.claude/agents/bkit-build-challenge-1.md
index 487e63431..5bb1fd133 100644
--- a/.claude/agents/bkit-build-challenge-1.md
+++ b/.claude/agents/bkit-build-challenge-1.md
@@ -82,7 +82,7 @@ autoCompactWindow: 300000
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.claude/agents/bkit-build-challenge-2.md b/.claude/agents/bkit-build-challenge-2.md
index a1b7f3b6c..ce0f74caa 100644
--- a/.claude/agents/bkit-build-challenge-2.md
+++ b/.claude/agents/bkit-build-challenge-2.md
@@ -86,7 +86,7 @@ autoCompactWindow: 300000
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index df675a4bf..18db19b43 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -231,7 +231,7 @@ description: "Design Feature — Autonomous design phase"
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
-   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop.
+   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; never cut safeguard, test or observability; `Default if unanswered: the issue as written`, headless or at stop.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
@@ -273,7 +273,7 @@ description: "Design Feature — Autonomous design phase"
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
+   - Unanswered at stop → `Assumed, not confirmed` (the option text of its `Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
diff --git a/.codex/agents/bkit-build-challenge-1.toml b/.codex/agents/bkit-build-challenge-1.toml
index 1624ee57e..24a2121d9 100644
--- a/.codex/agents/bkit-build-challenge-1.toml
+++ b/.codex/agents/bkit-build-challenge-1.toml
@@ -69,7 +69,7 @@ developer_instructions = """
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.codex/agents/bkit-build-challenge-2.toml b/.codex/agents/bkit-build-challenge-2.toml
index 25543a3d3..46c749578 100644
--- a/.codex/agents/bkit-build-challenge-2.toml
+++ b/.codex/agents/bkit-build-challenge-2.toml
@@ -73,7 +73,7 @@ developer_instructions = """
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.cursor/agents/bkit-build-challenge-1.md b/.cursor/agents/bkit-build-challenge-1.md
index 56ed06ed9..4a9da91f9 100644
--- a/.cursor/agents/bkit-build-challenge-1.md
+++ b/.cursor/agents/bkit-build-challenge-1.md
@@ -79,7 +79,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.cursor/agents/bkit-build-challenge-2.md b/.cursor/agents/bkit-build-challenge-2.md
index c7e8892bb..f9671bbcd 100644
--- a/.cursor/agents/bkit-build-challenge-2.md
+++ b/.cursor/agents/bkit-build-challenge-2.md
@@ -83,7 +83,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index c0fbdc02b..53b68c085 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -230,7 +230,7 @@ Design Feature — Autonomous design phase
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
-   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop.
+   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; never cut safeguard, test or observability; `Default if unanswered: the issue as written`, headless or at stop.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
@@ -272,7 +272,7 @@ Design Feature — Autonomous design phase
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
+   - Unanswered at stop → `Assumed, not confirmed` (the option text of its `Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
diff --git a/.opencode/agents/bkit-build-challenge-1.md b/.opencode/agents/bkit-build-challenge-1.md
index 493727b9f..a39ec3e86 100644
--- a/.opencode/agents/bkit-build-challenge-1.md
+++ b/.opencode/agents/bkit-build-challenge-1.md
@@ -80,7 +80,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.opencode/agents/bkit-build-challenge-2.md b/.opencode/agents/bkit-build-challenge-2.md
index 7c8c25134..4e7d383ca 100644
--- a/.opencode/agents/bkit-build-challenge-2.md
+++ b/.opencode/agents/bkit-build-challenge-2.md
@@ -84,7 +84,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
-   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
+   - Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included. No input (committed secret or personal data, install script, gate, permission or policy configuration change) keeps `severity` whether or not code reaches it.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 9d01d7939..43bad0117 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -234,7 +234,7 @@ $ARGUMENTS
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
-   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop.
+   - **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; never cut safeguard, test or observability; `Default if unanswered: the issue as written`, headless or at stop.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
@@ -276,7 +276,7 @@ $ARGUMENTS
    - The `### Draft Acceptance Scenario` heading, with the draft's four parts as `####` sub-headings.
 
    Fill the sections:
-   - Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`).
+   - Unanswered at stop → `Assumed, not confirmed` (the option text of its `Default if unanswered`).
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 20a8f2a88..b2f52e8d7 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -302,6 +302,9 @@ function assumedGrillLines(file, text) {
         const m = /^- Q([1-9][0-9]*) (.+?): (.+)$/.exec(l);
         if (m === null)
             throw new CommandError(EXIT.USAGE, `${file}: "${l}" is not "- Q{n} {title}: {answer}" under "Assumed, not confirmed"`);
+        const answer = m[3].trim();
+        if (/^[A-Z]$/.test(answer) || /^the design assumes\b/i.test(answer))
+            throw new CommandError(EXIT.USAGE, `${file}: "${l}" names an option letter or repeats the default's wording; write the option's own text under "Assumed, not confirmed"`);
         return [Number(m[1]), m[2], m[3]];
     });
 }
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 91eabcb7b..698fe2e6e 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,10 +1,10 @@
 {
   "prompts": {
-    "ceiling": 79782,
-    "reason": "885 group 5: smaller-change questions default to the work as written and keep safeguards; converter takes a smaller fix only as a suggestion; LOW rule counts callers of shipped exports"
+    "ceiling": 79828,
+    "reason": "885 Task 21 fix: LOW rule restores personal data, gate/permission/policy config changes and whether-or-not-reached, as DONE WHEN requires"
   },
   "workflows": {
-    "ceiling": 56701,
-    "reason": "885 group 4: challenge fixes - safeguard exemption and no-design rule in plan review and plan generate (tasks 14-15)"
+    "ceiling": 56712,
+    "reason": "885 group 6: headless grill records the assumed option's text; smaller-change question keeps safeguards, tests and logging; LOW rule keeps no-input findings at full severity"
   }
 }
