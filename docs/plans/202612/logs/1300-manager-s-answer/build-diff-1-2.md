diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 1b579e0dc..94d1fbf49 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -96,7 +96,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -246,7 +246,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
+   "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
@@ -381,7 +381,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 3fe6f3f66..79a1af93b 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -97,7 +97,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -247,7 +247,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
+   "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
@@ -382,7 +382,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
diff --git a/.bkit/cli.md b/.bkit/cli.md
index eb9da5e96..486ab3e99 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -177,7 +177,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
-| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
+| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted or carried-forward tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 48ad003f4..a881fa91c 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -177,7 +177,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
-| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
+| `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
 | `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted or carried-forward tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
diff --git a/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts b/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
index bd2145043..b4af56f73 100644
--- a/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
@@ -895,7 +895,7 @@ describe("10. unattended loops and used-up limits take their recommendation (Dec
   it("a headless tests-loop Stop reaches the handover", () => {
     const text = pause();
     const take = text.slice(
-      text.indexOf("decisions apply --by=headless"),
+      text.indexOf("decisions apply --by=worker"),
       text.indexOf("4. Ask the owner in this session"),
     );
     expect(take.length, "step 3 takes the recommendations").toBeGreaterThan(0);
diff --git a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
index 3e2596b20..01c2998a9 100644
--- a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
+++ b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
@@ -163,32 +163,32 @@ describe("every ask point records the choice it takes without asking", () => {
     "design.grill": { file: "bkit-design.md", line: /decisions record .*--from-grill=/ },
     "build.plan": {
       file: "bkit-build.md",
-      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
     },
     "build.verify": {
       file: "bkit-build.md",
-      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
     },
     "build.holistic": {
       file: "bkit-build.md",
-      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
     },
     "build.challenge": {
       file: "bkit-build.md",
-      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
     },
     "build.tests": {
       file: "bkit-build.md",
-      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+      line: /decisions apply --by=worker .*--point=\{PAUSE_POINT\}/,
     },
     "debug.fix": { file: "bkit-debug.md", line: FIX_POINT_LINE },
     "debug.soak": { file: "bkit-debug.md", line: SOAK_POINT_LINE },
     "ship.merge": null,
   };
 
-  it("bkit-build.md passes its ask point to decisions apply --by=headless", () => {
+  it("bkit-build.md passes its ask point to decisions apply --by=worker", () => {
     const apply = lines("bkit-build.md").filter((l) =>
-      /"\{BKIT\}" decisions apply --by=headless --file=/.test(l),
+      /"\{BKIT\}" decisions apply --by=worker --file=/.test(l),
     );
     expect(apply.length).toBeGreaterThan(0);
     for (const l of apply) expect(l).toContain("--point={PAUSE_POINT}");
diff --git a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
index ef3c39743..cc0a5550b 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -501,7 +501,7 @@ describe("choices taken without the owner reach the summary (headless, built CLI
     startRun("build");
     write(`${LOG_REL}/build-decision-1-1.md`, DECISION_MD);
     runLine(`"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md`);
-    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=headless'));
+    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=worker'));
   }
 
   beforeEach(() => {
@@ -586,7 +586,7 @@ process.exit(1);
     expect(build).toContain("build.challenge");
     expect(build).toContain("Task 3 [src/a.ts:10]");
     expect(build).toContain("taken as A) Accept");
-    expect(build).toContain("(headless, GITHUB_ACTION)");
+    expect(build).toContain("(worker, headless, GITHUB_ACTION)");
     expect(summaryOf("build")).not.toContain("- Assumed, not confirmed:");
 
     runLine(lineStarting(wfFile("bkit-debug.md"), '"{BKIT}" workflows summary'));
@@ -697,7 +697,7 @@ process.exit(1);
       ]),
     );
     runLine(`"{BKIT}" decisions counts --decision=${rel("build-decision-1-1.md")}`);
-    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=headless'));
+    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=worker'));
     write(
       rel("design-grill-1.md"),
       [
@@ -767,7 +767,7 @@ process.exit(1);
         q: 1,
         answer:
           "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-11-30)",
-        by: "headless",
+        by: "worker",
         assumed: true,
         runtime: "GITHUB_ACTION",
         point: "build.challenge",
diff --git a/.bkit/core/engine/checks/tips/index.test.ts b/.bkit/core/engine/checks/tips/index.test.ts
index de6b4a468..b8f17241d 100644
--- a/.bkit/core/engine/checks/tips/index.test.ts
+++ b/.bkit/core/engine/checks/tips/index.test.ts
@@ -374,7 +374,7 @@ describe("tipsText pending plan reviews", () => {
           file,
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]
diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index 313022a8e..7b7e2d9b0 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -18,6 +18,7 @@ import {
   ghUnavailable,
   isManagedRun,
   lockStatusFile,
+  managedRunFor,
   outboxRoot,
   parseFlags,
   readAncestry,
@@ -1536,3 +1537,57 @@ describe("isManagedRun", () => {
     expect(isManagedRun(root)).toBe(true);
   });
 });
+
+describe("managedRunFor", () => {
+  const dirs: string[] = [];
+  afterEach(() => {
+    for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
+  });
+
+  const makeGitRepo = () => {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-run-for-")));
+    dirs.push(root);
+    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
+    return root;
+  };
+  const marker = (root: string, run: string, text: string) => {
+    const dir = path.join(outboxRoot(root)!, "manage", run);
+    fs.mkdirSync(dir, { recursive: true });
+    fs.writeFileSync(path.join(dir, "active"), text);
+    return dir;
+  };
+
+  it("managedRunFor matches a marker line naming the FID or its issue number", () => {
+    const root = makeGitRepo();
+    expect(managedRunFor(root, "7-x")).toBeNull();
+    const byFid = marker(root, "1", "3-other\n7-x\n");
+    const byNumber = marker(root, "2", "12\n9\n");
+    expect(managedRunFor(root, "7-x")).toBe(byFid);
+    expect(managedRunFor(root, "9-y")).toBe(byNumber);
+    // A line that merely starts with the number, or a longer number, is no match.
+    expect(managedRunFor(root, "1-z")).toBeNull();
+    expect(managedRunFor(root, "70-x")).toBeNull();
+    // A run folder with no marker file matches nothing.
+    fs.mkdirSync(path.join(outboxRoot(root)!, "manage", "3"), { recursive: true });
+    expect(managedRunFor(root, "3-other")).toBe(byFid);
+    expect(managedRunFor(root, "4-none")).toBeNull();
+  });
+
+  it("managedRunFor finds the marker from a linked worktree", () => {
+    const root = makeGitRepo();
+    spawnSync(
+      "git",
+      ["-c", "user.email=t@t", "-c", "user.name=t", "commit", "-q", "--allow-empty", "-m", "i"],
+      { cwd: root },
+    );
+    const linked = path.join(root, ".worktrees", "7-x");
+    const added = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/7-x", linked], {
+      cwd: root,
+      encoding: "utf-8",
+    });
+    expect(added.status, added.stderr).toBe(0);
+    const dir = marker(root, "1", "7-x\n");
+    expect(managedRunFor(linked, "7-x")).toBe(dir);
+    expect(managedRunFor(linked, "8-y")).toBeNull();
+  });
+});
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index 68b52d331..5d784d419 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -1248,6 +1248,35 @@ export function isManagedRun(cwd: string): boolean {
   return false;
 }
 
+/**
+ * The run folder `<outboxRoot>/manage/{N}` whose `active` marker has a line equal to `fid`
+ * or to its leading issue number, else null. An unreadable marker matches nothing.
+ */
+export function managedRunFor(cwd: string, fid: string): string | null {
+  const outbox = outboxRoot(cwd);
+  if (outbox === null) return null;
+  const dir = path.join(outbox, "manage");
+  const number = /^\d+/.exec(fid)?.[0];
+  let parents: string[];
+  try {
+    parents = fs.readdirSync(dir).sort();
+  } catch {
+    return null;
+  }
+  for (const parent of parents) {
+    let text: string;
+    try {
+      text = fs.readFileSync(path.join(dir, parent, "active"), "utf-8");
+    } catch {
+      continue;
+    }
+    const lines = text.split(/\r?\n/).map((l) => l.trim());
+    if (lines.includes(fid) || (number !== undefined && lines.includes(number)))
+      return path.join(dir, parent);
+  }
+  return null;
+}
+
 /** An outbox path as a committed record names it: relative to the main checkout, never a home path. */
 export function outboxRel(cwd: string, file: string): string {
   const root = outboxRoot(cwd);
diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 6f48bd4ba..6a27c41a4 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -3032,7 +3032,7 @@ describe("bkit challenge merge — shared findings integration", () => {
         file: unprovenDec,
         q: 1,
         answer: "A",
-        by: "headless",
+        by: "worker",
       },
     ];
     write(`${LOG}/status.jsonl`, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 0292e3deb..8df9ea3a5 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -755,7 +755,7 @@ describe("bkit counters grant", () => {
       file: pause,
       q: 1,
       answer: "Stop — recommended; applied without asking (LOCAL)",
-      by: "headless",
+      by: "worker",
       assumed: false,
     };
     // Only the automatic Stop: nobody agreed, so nothing is granted.
@@ -2051,6 +2051,38 @@ describe("bkit counters progress without strategy fields", () => {
   });
 });
 
+describe("continuedByOwner — loop re-run rows", () => {
+  it("a Try again with why rerun does not count as the owner continuing", () => {
+    const pause = "build-decision-1-1.md";
+    const rows = (answer: Record<string, unknown>) => [
+      started("build", "2026-10-01T00:00:00Z"),
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:01:00Z",
+        file: pause,
+        loop: { title: "Verify", options: ["Try again", "Stop"], recommended: "Stop" },
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        file: pause,
+        q: 1,
+        answer: "Try again — the gate re-runs",
+        ...answer,
+      },
+    ];
+    expect(
+      continuedByOwner(log(rows({ by: "owner", why: "rerun" })), "build", "build.verify"),
+    ).toBe(false);
+    expect(
+      continuedByOwner(log(rows({ by: "manager", why: "rerun" })), "build", "build.verify"),
+    ).toBe(false);
+    expect(continuedByOwner(log(rows({ by: "owner" })), "build", "build.verify")).toBe(true);
+  });
+});
+
 describe("continuedByOwner — build.challenge UNSETTLED", () => {
   const writeUnsettled = (rows: object[], question = "UNSETTLED") => {
     const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-unsettled-"));
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 4571349b1..5dc2391f8 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -561,6 +561,7 @@ export function continuedByOwner(
             path.basename(String(r.file)) === pause &&
             Number(r.q) === 1 &&
             (r.by === "owner" || r.by === "manager") &&
+            r.why !== "rerun" &&
             /^Try again\b/.test(String(r.answer)),
         );
     }
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b5556e1b2..70e62e4ac 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -14,13 +14,7 @@ import {
   EXIT_HARD_BLOCKERS,
 } from "./decisions";
 import { EXIT_ROW_REFUSED } from "./ledgers";
-import {
-  decisionHeader,
-  decisionItems,
-  openDecision,
-  parseDecisionItems,
-  pauseStatus,
-} from "./open-decision";
+import { decisionHeader, decisionItems, openDecision, parseDecisionItems } from "./open-decision";
 
 vi.mock("node:fs", { spy: true });
 
@@ -186,212 +180,10 @@ function bareCountsRow(logs: string, file: string) {
   );
 }
 
-const readFileOrNull = (f: string) => (fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : null);
-
 /** The text of a decision file and its engine file, read as the pause the engine reads. */
 const pauseItems = (out: string) =>
   decisionItems((f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : null), out);
 
-describe("bkit decisions apply --by=rerun", () => {
-  const rerun = (root: string, out: string) =>
-    run(["decisions", "apply", "--by=rerun", `--file=${out}`], root);
-
-  it("records the re-run under Q1 and closes the file", async () => {
-    const { root, logs } = checkout();
-    const status = path.join(logs, "status.jsonl");
-    const verify = (at: string) => ({
-      type: "step-done",
-      workflow: "build",
-      step: "build-plan-verify",
-      status: "DONE",
-      at,
-      group: 1,
-      failures: 4,
-    });
-    fs.writeFileSync(
-      status,
-      [
-        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
-        verify("2026-10-01T00:10:00Z"),
-        verify("2026-10-01T00:20:00Z"),
-      ]
-        .map((x) => JSON.stringify(x))
-        .join("\n") + "\n",
-    );
-    const out = orchestratorPause(logs, [], 2, false);
-    fs.writeFileSync(
-      path.join(root, "base.json"),
-      JSON.stringify({
-        verdict: "none",
-        reason: null,
-        base: "abc",
-        source: "local",
-        failing: 4,
-        baseRed: 0,
-        adopt: false,
-      }),
-    );
-    const counted = await run(
-      [
-        "decisions",
-        "counts",
-        `--decision=${out}`,
-        "--loop=verify",
-        `--file=${status}`,
-        "--group=1",
-        "--attempt=2",
-        "--max=2",
-        `--base-check=${path.join(root, "base.json")}`,
-      ],
-      root,
-    );
-    expect(counted.code).toBe(0);
-    expect(statusRows(out).find((x) => x.type === "decision-counts")).toMatchObject({
-      gate: "FAIL",
-    });
-    const r = await rerun(root, out);
-    expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ status: "DECIDED" });
-    const rows = statusRows(out);
-    expect(JSON.stringify(rows)).not.toMatch(/Status:/);
-    const answer = rows.find((x) => x.type === "decision-answer");
-    expect(answer).toMatchObject({ q: 1, by: "rerun" });
-    expect(String(answer?.answer)).toMatch(
-      /^Try again — the owner resumed the run, so the gate runs again first \(\d{4}-\d{2}-\d{2}\)$/,
-    );
-    expect(rows.indexOf(answer!)).toBeGreaterThan(
-      rows.findIndex((x) => x.type === "decision-counts"),
-    );
-  });
-
-  it("records the re-run as a Q1 row and the pause reads DECIDED", async () => {
-    const { root, logs } = checkout();
-    const out = orchestratorPause(logs, [], 2, false);
-    countsRow(logs, out, {
-      title: "Verify",
-      question: "another fix round?",
-      options: ["Try again", "Stop"],
-      recommended: "Try again",
-      reason: "the last round made progress",
-    });
-    const before = fs.readFileSync(out, "utf-8");
-    const r = await rerun(root, out);
-    expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ status: "DECIDED" });
-    expect(fs.readFileSync(out, "utf-8")).toBe(before);
-    expect(fs.existsSync(engineOf(out))).toBe(false);
-    const answer = statusRows(out).find((x) => x.type === "decision-answer");
-    expect(answer).toMatchObject({ q: 1, by: "rerun" });
-    expect(String(answer?.answer)).toMatch(/^Try again — /);
-    const q1 = pauseItems(out).find((i) => i.n === 1)!;
-    expect(q1.options).toContain(String(q1.decision).split(" — ")[0]);
-    expect(pauseStatus(readFileOrNull, out)).toBe("DECIDED");
-  });
-
-  it("refuses a file without Gate: FAIL or not OPEN", async () => {
-    const { root, logs } = checkout();
-    const plain = await compose(root, logs, [ITEMS[1]]);
-    const before = fs.readFileSync(plain.out, "utf-8");
-    const noGate = await rerun(root, plain.out);
-    expect(noGate.code).toBe(2);
-    expect(noGate.err).toContain("Gate: FAIL");
-    expect(noGate.err).not.toContain("--by must be headless or owner");
-    expect(fs.readFileSync(plain.out, "utf-8")).toBe(before);
-
-    const gated = await compose(root, logs, [ITEMS[1]], "--header=Gate=FAIL");
-    const closed = fs.readFileSync(gated.out, "utf-8").replace("Status: OPEN", "Status: DECIDED");
-    fs.writeFileSync(gated.out, closed);
-    const notOpen = await rerun(root, gated.out);
-    expect(notOpen.code).toBe(2);
-    expect(notOpen.err).toContain("DECIDED");
-    expect(notOpen.err).not.toContain("--by must be headless or owner");
-    expect(fs.readFileSync(gated.out, "utf-8")).toBe(closed);
-  });
-
-  it("refuses a Gate: FAIL file whose Q1 is an item, not the loop question", async () => {
-    const { root, logs } = checkout();
-    const { out } = await compose(root, logs, [BLOCKER], "--header=Gate=FAIL");
-    const before = fs.readFileSync(out, "utf-8");
-    const r = await rerun(root, out);
-    expect(r.code).toBe(2);
-    expect(r.err).toContain("Q1");
-    expect(fs.readFileSync(out, "utf-8")).toBe(before);
-    expect(fs.readFileSync(out, "utf-8")).toMatch(/^Status: OPEN$/m);
-    expect(statusRows(out).some((x) => x.by === "rerun")).toBe(false);
-  });
-
-  it("refuses a loop file with an undecided item question", async () => {
-    const { root, logs } = checkout();
-    const status = path.join(logs, "status.jsonl");
-    const verify = (at: string) => ({
-      type: "step-done",
-      workflow: "build",
-      step: "build-plan-verify",
-      status: "DONE",
-      at,
-      group: 1,
-      failures: 4,
-    });
-    fs.writeFileSync(
-      status,
-      [
-        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
-        verify("2026-10-01T00:10:00Z"),
-        verify("2026-10-01T00:20:00Z"),
-      ]
-        .map((x) => JSON.stringify(x))
-        .join("\n") + "\n",
-    );
-    const out = orchestratorPause(logs, ["Task 5 [src/c.ts:1]"], 2, false);
-    fs.writeFileSync(
-      path.join(root, "base.json"),
-      JSON.stringify({
-        verdict: "none",
-        reason: null,
-        base: "abc",
-        source: "local",
-        failing: 4,
-        baseRed: 0,
-        adopt: false,
-      }),
-    );
-    await run(
-      [
-        "decisions",
-        "counts",
-        `--decision=${out}`,
-        "--loop=verify",
-        `--file=${status}`,
-        "--group=1",
-        "--attempt=2",
-        "--max=2",
-        `--base-check=${path.join(root, "base.json")}`,
-      ],
-      root,
-    );
-    const before = fs.readFileSync(out, "utf-8");
-    const r = await rerun(root, out);
-    expect(r.code).toBe(2);
-    expect(r.err).toContain("Q2");
-    expect(fs.readFileSync(out, "utf-8")).toBe(before);
-    expect(statusRows(out).some((x) => x.type === "decision-counts")).toBe(true);
-    expect(statusRows(out).some((x) => x.by === "rerun")).toBe(false);
-  });
-
-  it("refuses a file whose only Gate: FAIL line is in an item body", async () => {
-    const { root, logs } = checkout();
-    const smuggled = { ...ITEMS[1], question: "Fix it?\nGate: FAIL" };
-    const { out } = await compose(root, logs, [smuggled]);
-    const before = fs.readFileSync(out, "utf-8");
-    const r = await rerun(root, out);
-    expect(r.code).toBe(2);
-    expect(r.err).toContain("Gate: FAIL");
-    expect(r.err).not.toContain("--by must be headless or owner");
-    expect(fs.readFileSync(out, "utf-8")).toBe(before);
-    expect(fs.readFileSync(out, "utf-8")).toMatch(/^Status: OPEN$/m);
-  });
-});
-
 describe("bkit decisions skip", () => {
   /** A settled verify pause: the loop question and two gap items, each answer as given. */
   const pause = (o: { headers?: string[]; loop?: string; answers?: [string, string] }) =>
@@ -522,7 +314,7 @@ describe("bkit decisions skip", () => {
         })}\n`,
       );
     answer("Accept (assumed) — the caller caps it (no owner, LOCAL, 2026-11-17)", {
-      by: "headless",
+      by: "worker",
       assumed: true,
     });
     const settled = await run(["decisions", "skip", `--file=${file}`], root);
@@ -546,7 +338,7 @@ describe("bkit decisions skip", () => {
   });
 });
 
-describe("bkit decisions apply --by=headless", () => {
+describe("bkit decisions apply --by=worker", () => {
   it("an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question", async () => {
     const { root, logs } = checkout();
     const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
@@ -559,7 +351,7 @@ describe("bkit decisions apply --by=headless", () => {
     );
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const applied = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(applied.code, applied.err).toBe(0);
@@ -572,7 +364,7 @@ describe("bkit decisions apply --by=headless", () => {
     });
     expect(pauseItems(out)[0]).toMatchObject({
       decision: expect.stringMatching(/^Accept \(assumed\)/),
-      by: "headless",
+      by: "worker",
     });
     expect(fs.readFileSync(out, "utf-8")).toBe(before);
     expect(statusRows(out).filter((row) => row.type === "decision-answer")).toHaveLength(1);
@@ -586,7 +378,7 @@ describe("bkit decisions apply --by=headless", () => {
     const { out } = await composeCounted(root, logs, ITEMS);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(0);
@@ -612,7 +404,7 @@ describe("bkit decisions apply --by=headless", () => {
     const { out } = await composeCounted(root, logs, [ITEMS[0], BLOCKER]);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
@@ -636,7 +428,7 @@ describe("bkit decisions apply --by=headless", () => {
     expect(checked.code).toBe(0);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
@@ -644,7 +436,7 @@ describe("bkit decisions apply --by=headless", () => {
     expect(statusRows(out).some((x) => x.q === 2)).toBe(false);
   });
 
-  it("apply --by=headless leaves a Recommended: none item for the owner", async () => {
+  it("apply --by=worker leaves a Recommended: none item for the owner", async () => {
     const { root, logs } = checkout();
     const out = path.join(logs, "build-decision-1-1.md");
     fs.writeFileSync(
@@ -663,7 +455,7 @@ describe("bkit decisions apply --by=headless", () => {
     bareCountsRow(logs, out);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
@@ -687,7 +479,7 @@ describe("bkit decisions apply --by=headless", () => {
     const { out } = await composeCounted(wt, logs, [ITEMS[0]]);
     delete process.env.BKIT_RUNTIME;
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       wt,
     );
     expect(r.code).toBe(0);
@@ -695,6 +487,65 @@ describe("bkit decisions apply --by=headless", () => {
   });
 });
 
+describe("bkit decisions apply --by=worker", () => {
+  const apply = (root: string, out: string, by = "worker") =>
+    run(["decisions", "apply", `--by=${by}`, `--file=${out}`, "--point=build.verify"], root);
+
+  it("apply --by=worker records by worker with why ask:false at an ask:false point", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await apply(root, out);
+    expect(r.code, r.err).toBe(0);
+    const answers = statusRows(out).filter((x) => x.type === "decision-answer");
+    expect(answers).toHaveLength(1);
+    expect(answers[0]).toMatchObject({ q: 1, by: "worker", why: "ask:false", runtime: "LOCAL" });
+  });
+
+  it("apply --by=worker records why headless in a headless run", async () => {
+    const { root, logs } = checkout();
+    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+    const r = await apply(root, out);
+    expect(r.code, r.err).toBe(0);
+    const answers = statusRows(out).filter((x) => x.type === "decision-answer");
+    expect(answers).toHaveLength(1);
+    expect(answers[0]).toMatchObject({
+      by: "worker",
+      why: "headless",
+      runtime: "GITHUB_ACTION",
+    });
+  });
+
+  it("apply --by=worker refuses an ask:true point in an attended run", async () => {
+    const { root, logs } = checkout();
+    fs.writeFileSync(
+      path.join(root, "package.json"),
+      JSON.stringify({ name: "x", bkit: { workflows: { build: { verify: { ask: true } } } } }),
+    );
+    const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await apply(root, out);
+    expect(r.code).toBe(2);
+    expect(r.err).toContain("build.verify");
+    expect(r.err).toContain("asks the owner");
+    expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
+  });
+
+  it.each(["headless", "rerun"])(
+    "apply refuses a retired --by value and names owner, manager and worker",
+    async (by) => {
+      const { root, logs } = checkout();
+      const { out } = await composeCounted(root, logs, [ITEMS[0]!]);
+      process.env.BKIT_RUNTIME = "LOCAL";
+      const r = await apply(root, out, by);
+      expect(r.code).toBe(2);
+      expect(r.err).toContain("--by must be owner, manager or worker");
+      expect(statusRows(out).filter((x) => x.type === "decision-answer")).toEqual([]);
+    },
+  );
+});
+
 describe("parseDecisionItems", () => {
   it("parseDecisionItems keeps the bare option name, dropping the letter", () => {
     const text = [
@@ -933,7 +784,7 @@ describe("applyRecommendations", () => {
     expect(r.rows[0]).toMatchObject({
       type: "decision-answer",
       q: 1,
-      by: "headless",
+      by: "worker",
       assumed: true,
       runtime: "LOCAL",
     });
@@ -987,10 +838,7 @@ describe("bkit decisions apply --by=owner and pending", () => {
       { ...ITEMS[0], title: "Task 6 [src/d.ts:4]" },
     ]);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
-    await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
-      root,
-    );
+    await run(["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"], root);
     return { root, out };
   }
   const pending = (root: string, ...extra: string[]) =>
@@ -2442,7 +2290,7 @@ describe("bkit decisions counts", () => {
   });
 });
 
-describe("bkit decisions apply --by=headless", () => {
+describe("bkit decisions apply --by=worker", () => {
   it("appends an assumed Accept row per question and leaves the decision file unchanged", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
@@ -2450,7 +2298,7 @@ describe("bkit decisions apply --by=headless", () => {
     const before = fs.readFileSync(out, "utf-8");
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(0);
@@ -2460,7 +2308,7 @@ describe("bkit decisions apply --by=headless", () => {
     const answers = rows.filter((x) => x.type === "decision-answer");
     expect(answers.map((x) => x.q)).toEqual([1, 2]);
     for (const a of answers) {
-      expect(a).toMatchObject({ by: "headless", assumed: true });
+      expect(a).toMatchObject({ by: "worker", assumed: true });
       expect(String(a.answer)).toMatch(
         /Accept \(assumed\) — the caller already caps it \(headless, GITHUB_ACTION, /,
       );
@@ -2498,7 +2346,7 @@ describe("bkit decisions apply --by=owner and pending", () => {
         q: 1,
         answer:
           "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-10-28)",
-        by: "headless",
+        by: "worker",
         assumed: true,
       })}\n`,
     );
@@ -2547,10 +2395,7 @@ describe("bkit decisions apply --by=owner and pending", () => {
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1);
     seedStatus(logs);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
-    await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
-      root,
-    );
+    await run(["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"], root);
     return { root, logs, out };
   };
   const owner = (root: string, out: string, ...extra: string[]) =>
@@ -2610,18 +2455,18 @@ describe("bkit decisions apply --by=owner and pending", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
           root,
         )
       ).code,
     ).toBe(0);
     const headless = answerRows(out).find((x) => x.q === 2)!;
-    expect(headless).toMatchObject({ by: "headless" });
+    expect(headless).toMatchObject({ by: "worker" });
     const r = await lone(root, out, "--fix-task=Q2=31");
     expect(r.code).toBe(0);
     const last = answerRows(out).at(-1)!;
-    expect(last).toMatchObject({ q: 2, by: "headless", fixTask: 31, answer: headless.answer });
-    expect(pauseItems(out).find((i) => i.n === 2)).toMatchObject({ by: "headless", fixTask: 31 });
+    expect(last).toMatchObject({ q: 2, by: "worker", fixTask: 31, answer: headless.answer });
+    expect(pauseItems(out).find((i) => i.n === 2)).toMatchObject({ by: "worker", fixTask: 31 });
     const before = answerRows(out).length;
     const refused = await lone(root, out, "--fix-task=Q1=32");
     expect(refused.code).toBe(2);
@@ -2636,7 +2481,7 @@ describe("bkit decisions apply --by=owner and pending", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
           root,
         )
       ).code,
@@ -2658,7 +2503,7 @@ describe("bkit decisions apply --by=owner and pending", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
           root,
         )
       ).code,
@@ -2666,7 +2511,7 @@ describe("bkit decisions apply --by=owner and pending", () => {
     const r = await lone(root, out, "--fix-task=Q2=31");
     expect(r.code, r.err).toBe(0);
     expect(r.err).not.toContain("missing required flag --by");
-    expect(answerRows(out).at(-1)).toMatchObject({ q: 2, by: "headless", fixTask: 31 });
+    expect(answerRows(out).at(-1)).toMatchObject({ q: 2, by: "worker", fixTask: 31 });
   });
 
   it("a lone --fix-task with --by is refused, naming the lone form", async () => {
@@ -2676,7 +2521,7 @@ describe("bkit decisions apply --by=owner and pending", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
           root,
         )
       ).code,
@@ -2709,12 +2554,12 @@ describe("bkit decisions apply --by=owner and pending", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
           root,
         )
       ).code,
     ).toBe(0);
-    expect(answerRows(out).find((x) => x.q === 2)).toMatchObject({ by: "headless" });
+    expect(answerRows(out).find((x) => x.q === 2)).toMatchObject({ by: "worker" });
     const before = answerRows(out).length;
     const r = await lone(root, out, "--answer=Q2=B", "--fix-task=Q2=31");
     const text = `${r.err}${JSON.stringify(r.json)}`;
@@ -2798,7 +2643,7 @@ describe("bkit decisions apply --by=owner and pending", () => {
   });
 });
 
-describe("bkit decisions apply --by=headless", () => {
+describe("bkit decisions apply --by=worker", () => {
   it("exits non-zero on a decision file with no readable question", async () => {
     const { root, logs } = checkout();
     const out = path.join(logs, "build-decision-1-1.md");
@@ -2806,7 +2651,7 @@ describe("bkit decisions apply --by=headless", () => {
     bareCountsRow(logs, out);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(6);
@@ -2816,7 +2661,7 @@ describe("bkit decisions apply --by=headless", () => {
   });
 });
 
-describe("bkit decisions apply --by=headless", () => {
+describe("bkit decisions apply --by=worker", () => {
   it("exits 6 on a loop pause whose own questions decisions check refuses", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Gap 1"], 2, false);
@@ -2830,7 +2675,7 @@ describe("bkit decisions apply --by=headless", () => {
     });
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(6);
@@ -2875,7 +2720,7 @@ describe("bkit decisions answers", () => {
         1,
         "Accept (assumed) \u2014 the caller caps it (headless, LOCAL, 2026-11-17)",
         {
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ),
@@ -2885,7 +2730,7 @@ describe("bkit decisions answers", () => {
         2,
         "Accept (assumed) \u2014 the caller caps it (headless, LOCAL, 2026-11-17)",
         {
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ),
@@ -2901,7 +2746,7 @@ describe("bkit decisions answers", () => {
     expect(r.json.items[0]).toMatchObject({
       q: 1,
       title: "Task 3 [src/a.ts:10]",
-      by: "headless",
+      by: "worker",
       assumed: true,
     });
     expect(r.json.items[1]).toMatchObject({
@@ -3020,7 +2865,7 @@ describe("a pause file and its decision-counts row", () => {
       expect(read.json.items[0]).toMatchObject({ q: 1, answer: null, by: null });
       process.env.BKIT_RUNTIME = "LOCAL";
       const applied = await run(
-        ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+        ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
         root,
       );
       expect(applied.code).toBe(EXIT_BAD_DECISION);
@@ -3050,14 +2895,14 @@ describe("a pause file and its decision-counts row", () => {
       expect(String(before.json.problem)).toContain("decision-counts");
       process.env.BKIT_RUNTIME = "LOCAL";
       const early = await run(
-        ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+        ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
         root,
       );
       expect(early.code).toBe(EXIT_BAD_DECISION);
       expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
       expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
       const applied = await run(
-        ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+        ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
         root,
       );
       expect(applied.code).toBe(EXIT_HARD_BLOCKERS);
@@ -3121,7 +2966,7 @@ describe("a pause file and its decision-counts row", () => {
     expect(String(checked.json.problem)).toContain('"Ask the owner"');
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_BAD_DECISION);
@@ -3163,7 +3008,7 @@ describe("a pause file and its decision-counts row", () => {
     expect(checked.code).toBe(EXIT_BAD_DECISION);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_BAD_DECISION);
@@ -3191,7 +3036,7 @@ describe("a pause file and its decision-counts row", () => {
     });
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(0);
@@ -3216,7 +3061,6 @@ describe("a pause file and its decision-counts row", () => {
       "--by=owner --reject",
       (root: string) => ["--by=owner", "--reject", "--q=1", `--reason-file=${reasonFile(root)}`],
     ],
-    ["--by=rerun", (_root: string) => ["--by=rerun"]],
   ])(
     "apply %s on a file decisions check refuses writes no row and exits 6",
     async (_form, flags) => {
@@ -3276,19 +3120,6 @@ describe("a pause file and its decision-counts row", () => {
     },
   );
 
-  it("apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6", async () => {
-    const { root, logs } = checkout();
-    markedRun(logs);
-    const file = orchestratorPause(logs, [], 2, false);
-    countsRow(logs, file, loopFor(true));
-    const checked = await run(["decisions", "check", `--file=${file}`], root);
-    expect(checked.code).toBe(EXIT_BAD_DECISION);
-    const r = await run(["decisions", "apply", "--by=rerun", `--file=${file}`], root);
-    expect(r.code).toBe(EXIT_BAD_DECISION);
-    expect(r.json.problem).toBe(checked.json.problem);
-    expect(answers(file)).toEqual([]);
-  });
-
   it("apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6", async () => {
     const { root, logs } = checkout();
     markedRun(logs);
@@ -3310,24 +3141,6 @@ describe("a pause file and its decision-counts row", () => {
     expect(answers(file)).toEqual([]);
   });
 
-  it("apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6", async () => {
-    const { root, logs } = checkout();
-    markedRun(logs);
-    const file = orchestratorPause(logs, [], 2, false);
-    countsRow(logs, file, loopFor(false));
-    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
-    fs.writeFileSync(
-      file,
-      fs
-        .readFileSync(file, "utf-8")
-        .replace("From: verify\n", "From: verify\nSource changed: false\n"),
-    );
-    const r = await run(["decisions", "apply", "--by=rerun", `--file=${file}`], root);
-    expect(r.code).toBe(EXIT_BAD_DECISION);
-    expect(String(r.json.problem)).toContain('"Source changed:"');
-    expect(answers(file)).toEqual([]);
-  });
-
   it("apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED", async () => {
     const { root, logs } = checkout();
     markedRun(logs);
@@ -4320,6 +4133,19 @@ describe("bkit decisions record --from-grill", () => {
     expect(String(rows[0]!.artifact)).toContain("design-grill-1.md");
   });
 
+  it("record writes by worker on every row", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const grill = grillFile(logs, ["- Q2 Retention: 30 days", "- Q3 Format: CSV"]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(answerRows(status).map((x) => x.by)).toEqual(["worker", "worker"]);
+  });
+
   it("writes nothing and exits 0 for None.", async () => {
     const { root, logs } = checkout();
     const status = seedStatus(logs);
@@ -4429,13 +4255,13 @@ describe("bkit decisions record --from-grill", () => {
   });
 });
 
-describe("bkit decisions apply --by=headless", () => {
+describe("bkit decisions apply --by=worker", () => {
   it("writes one auto-decision row per item it settles", async () => {
     const { root, logs } = checkout();
     const { out } = await composeCounted(root, logs, ITEMS);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code, r.err).toBe(0);
@@ -4459,7 +4285,7 @@ describe("bkit decisions apply --by=headless", () => {
     });
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code, r.err).toBe(0);
@@ -4474,7 +4300,7 @@ describe("bkit decisions apply --by=headless", () => {
     const { out } = await composeCounted(root, logs, [ITEMS[0]!, BLOCKER]);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
@@ -4489,7 +4315,7 @@ describe("bkit decisions apply --by=headless", () => {
     const status = path.join(logs, "status.jsonl");
     const statusBefore = fs.readFileSync(status, "utf-8");
     process.env.BKIT_RUNTIME = "LOCAL";
-    const r = await run(["decisions", "apply", "--by=headless", `--file=${out}`], root);
+    const r = await run(["decisions", "apply", "--by=worker", `--file=${out}`], root);
     expect(r.code).toBe(2);
     expect(`${JSON.stringify(r.json)}${r.err}`).toContain("--point");
     expect(fs.readFileSync(status, "utf-8")).toBe(statusBefore);
@@ -4502,7 +4328,7 @@ describe("bkit decisions apply --by=headless", () => {
     const statusBefore = fs.readFileSync(status, "utf-8");
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=debug.fix"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=debug.fix"],
       root,
     );
     expect(r.code).toBe(2);
@@ -4519,7 +4345,7 @@ describe("bkit decisions apply --by=headless", () => {
     const before = fs.readFileSync(out, "utf-8");
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(3);
@@ -4586,7 +4412,7 @@ describe("decision provenance on new pauses", () => {
     const { out: headerOut } = await compose(header.root, header.logs, ITEMS);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const headerApplied = await run(
-      ["decisions", "apply", "--by=headless", `--file=${headerOut}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${headerOut}`, "--point=build.verify"],
       header.root,
     );
     expect(headerApplied.code, headerApplied.err).toBe(0);
@@ -4601,7 +4427,7 @@ describe("decision provenance on new pauses", () => {
     expect(countsRowsOf(rowsOut)).toHaveLength(1);
     expect((await run(["decisions", "check", `--file=${rowsOut}`], rows.root)).code).toBe(0);
     const rowsApplied = await run(
-      ["decisions", "apply", "--by=headless", `--file=${rowsOut}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${rowsOut}`, "--point=build.verify"],
       rows.root,
     );
     expect(rowsApplied.code, rowsApplied.err).toBe(0);
@@ -4623,7 +4449,7 @@ describe("decision provenance on new pauses", () => {
     expect((await register(root, file)).code).toBe(0);
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const applied = await run(
-      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
       root,
     );
     expect(applied.code, applied.err).toBe(0);
@@ -4718,7 +4544,7 @@ describe("decision provenance on new pauses", () => {
     expect((await register(root, file)).code).toBe(0);
     process.env.BKIT_RUNTIME = "LOCAL";
     const r = await run(
-      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
       root,
     );
     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
@@ -4795,12 +4621,12 @@ describe("a pause whose loop took an automatic Stop", () => {
     fs.writeFileSync(status, rows.map((x) => JSON.stringify(x)).join("\n") + "\n");
     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const applied = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(applied.code, applied.err).toBe(0);
     const automatic = statusRows(out).find((r) => r.type === "decision-answer");
-    expect(automatic).toMatchObject({ q: 1, by: "headless" });
+    expect(automatic).toMatchObject({ q: 1, by: "worker" });
     expect(String(automatic?.answer)).toMatch(/^Stop — recommended; applied without asking/);
     return { root, logs, out };
   }
@@ -4822,7 +4648,7 @@ describe("a pause whose loop took an automatic Stop", () => {
     expect(answers.code).toBe(0);
     expect(answers.json.status).not.toBe("OPEN");
     expect(String(answers.json.items[0].answer)).toMatch(/^Stop/);
-    expect(answers.json.items[0]).toMatchObject({ q: 1, by: "headless" });
+    expect(answers.json.items[0]).toMatchObject({ q: 1, by: "worker" });
     expect(openDecision(logs, root, "build", 1)).toMatchObject({ status: "DECIDED" });
   });
 
@@ -4839,16 +4665,16 @@ describe("a pause whose loop took an automatic Stop", () => {
     expect(String(answers.items[0].answer)).toMatch(/^Try again/);
     const rows = statusRows(out).filter((r) => r.type === "decision-answer");
     expect(rows).toHaveLength(2);
-    expect(rows[0]).toMatchObject({ q: 1, by: "headless" });
+    expect(rows[0]).toMatchObject({ q: 1, by: "worker" });
     expect(String(rows[0]!.answer)).toMatch(/^Stop — recommended; applied without asking/);
     expect(rows[1]).toMatchObject({ q: 1, by: "owner" });
   });
 
-  it("a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again", async () => {
+  it("a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again", async () => {
     const { root, out } = await stoppedPause();
     process.env.BKIT_RUNTIME = "LOCAL";
     const again = await run(
-      ["decisions", "apply", "--by=headless", `--file=${out}`, "--point=build.verify"],
+      ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
       root,
     );
     expect(again.code, again.err).toBe(4);
@@ -5182,6 +5008,48 @@ describe("bkit decisions route", () => {
     ["Task 3 gap", "Accept (assumed) — headless"],
   ];
 
+  /** An OPEN gate-only holistic pause with no takeover group: `route --rerun` answers it Try again. */
+  const redGatePause = () =>
+    pauseText({
+      from: "holistic",
+      headers: ["Status: OPEN", "Gate: FAIL"],
+      loop: "B",
+      items: [],
+    })
+      .replace("Status: DECIDED\n", "Status: OPEN\n")
+      .replace("Status: OPEN\nGate", "Gate")
+      .replace(/Decision: B\n/, "");
+  const rawAnswers = (status: string) =>
+    fs
+      .readFileSync(status, "utf-8")
+      .split("\n")
+      .filter((l) => l.includes('"type":"decision-answer"'));
+
+  it("route --rerun records Try again by owner with why rerun", async () => {
+    const f = fixture({ pause: redGatePause() });
+    const r = await f.route("--rerun");
+    expect(r.code, r.err).toBe(0);
+    const lines = rawAnswers(f.status);
+    expect(lines).toHaveLength(1);
+    expect(lines[0]).toContain('"by":"owner"');
+    expect(lines[0]).toContain('"why":"rerun"');
+    expect(lines[0]).not.toContain('"by":"rerun"');
+  });
+
+  it("route --rerun in a bound managed run records Try again by manager with why rerun", async () => {
+    const f = fixture({ pause: redGatePause() });
+    const run1 = path.join(f.root, ".git", "bkit-outbox", "manage", "1");
+    fs.mkdirSync(run1, { recursive: true });
+    fs.writeFileSync(path.join(run1, "active"), "7-x\n");
+    const r = await f.route("--rerun");
+    expect(r.code, r.err).toBe(0);
+    const lines = rawAnswers(f.status);
+    expect(lines).toHaveLength(1);
+    expect(lines[0]).toContain('"by":"manager"');
+    expect(lines[0]).toContain('"why":"rerun"');
+    expect(lines[0]).not.toContain('"by":"owner"');
+  });
+
   it("decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once", async () => {
     const cases: Array<{
       name: string;
@@ -6428,7 +6296,7 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
     question: "UNSETTLED" | "CHECK_HARM";
     from: "summary" | "challenge";
     items: Array<{ title: string; body: string; options: string[] }>;
-    answers: Array<{ q: number; by: "owner" | "headless"; answer: string }>;
+    answers: Array<{ q: number; by: "owner" | "worker"; answer: string }>;
   }) {
     const { root, logs } = checkout();
     const sha = spawnSync(
@@ -6523,7 +6391,7 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
     root: string,
     status: string,
     file: string,
-    answers: Array<{ q: number; by: "owner" | "headless"; answer: string }>,
+    answers: Array<{ q: number; by: "owner" | "worker"; answer: string }>,
   ) {
     const counted = await run(["decisions", "counts", `--decision=${file}`], root);
     expect(counted.code, counted.err).toBe(0);
@@ -6626,8 +6494,8 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
       answers: [],
     });
     await countAndAnswer(headlessTry.root, headlessTry.status, headlessTry.file, [
-      { q: 1, by: "headless", answer: "Try again — grant more challenge rounds" },
-      { q: 2, by: "headless", answer: "Try again — grant more challenge rounds" },
+      { q: 1, by: "worker", answer: "Try again — grant more challenge rounds" },
+      { q: 2, by: "worker", answer: "Try again — grant more challenge rounds" },
     ]);
     const headlessRes = await run(
       ["decisions", "route", `--file=${headlessTry.file}`],
@@ -6754,7 +6622,7 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
       answers: [],
     });
     await countAndAnswer(headlessHarm.root, headlessHarm.status, headlessHarm.file, [
-      { q: 1, by: "headless", answer: "Run check — run the command" },
+      { q: 1, by: "worker", answer: "Run check — run the command" },
     ]);
     const routeRes = await run(
       ["decisions", "route", `--file=${headlessHarm.file}`],
@@ -6910,8 +6778,8 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
       ].join("\n"),
     );
     await countAndAnswer(root, status, routedPause, [
-      { q: 1, by: "headless", answer: "Try again — grant more challenge rounds" },
-      { q: 2, by: "headless", answer: "Try again — grant more challenge rounds" },
+      { q: 1, by: "worker", answer: "Try again — grant more challenge rounds" },
+      { q: 2, by: "worker", answer: "Try again — grant more challenge rounds" },
     ]);
 
     const r = await run(["decisions", "route", `--file=${routedPause}`], root);
@@ -6926,6 +6794,8 @@ describe("decisions route — UNSETTLED and CHECK_HARM", () => {
 
 describe("From: plan Decision Pause routing and deferral", () => {
   function planReviewPause() {
+    // A headless run takes the recommendation at `build.plan`, whatever the attended default asks.
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
     const { root, logs } = checkout();
     const out = path.join(logs, "build-decision-1-1.md");
     fs.writeFileSync(
@@ -6953,7 +6823,7 @@ describe("From: plan Decision Pause routing and deferral", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${out}`],
+          ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${out}`],
           root,
         )
       ).code,
@@ -6976,7 +6846,7 @@ describe("From: plan Decision Pause routing and deferral", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${out}`],
+          ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${out}`],
           root,
         )
       ).code,
@@ -7034,7 +6904,7 @@ describe("From: plan Decision Pause routing and deferral", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${firstOut}`],
+          ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${firstOut}`],
           root,
         )
       ).code,
@@ -7134,7 +7004,7 @@ describe("From: plan Decision Pause routing and deferral", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${out}`],
+          ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${out}`],
           root,
         )
       ).code,
@@ -7209,7 +7079,7 @@ describe("From: plan Decision Pause routing and deferral", () => {
       expect(
         (
           await run(
-            ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${out}`],
+            ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${out}`],
             root,
           )
         ).code,
@@ -7261,7 +7131,7 @@ describe("From: plan Decision Pause routing and deferral", () => {
     expect(
       (
         await run(
-          ["decisions", "apply", "--by=headless", "--point=build.challenge", `--file=${out}`],
+          ["decisions", "apply", "--by=worker", "--point=build.challenge", `--file=${out}`],
           root,
         )
       ).code,
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 281b187d5..dec5d4e3f 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -22,7 +22,7 @@
 // The old layout is still read: one `Options: A) {A} / B) {B}` line in place of the option lines,
 // and `No recommendation — {why}` in place of `Recommended: none — {why}`.
 //
-// `apply --by=headless` takes each recommendation when nobody can or should be asked: an
+// `apply --by=worker` takes each recommendation when nobody can or should be asked: an
 // `Accept` is written `Accept (assumed)` and the pause reads `ASSUMED`. It never writes a
 // `docs/decisions.jsonl` row or a `TEST EXCEPTION`: only the owner's words do. Ship lists the
 // assumed items with `pending`; the owner confirms each (`apply --by=owner --confirm`, which
@@ -43,7 +43,14 @@ import {
 } from "../../ledgers/status.js";
 import { queryLedger } from "../../ledgers/telemetry.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
-import { CommandError, EXIT, git, type CommandSpec, type RunContext } from "../lib.js";
+import {
+  CommandError,
+  EXIT,
+  git,
+  managedRunFor,
+  type CommandSpec,
+  type RunContext,
+} from "../lib.js";
 import {
   askPoint,
   askSetting,
@@ -102,7 +109,7 @@ import {
   type SettlePoint,
 } from "../../shared/settings.js";
 
-/** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
+/** Exit code: `apply --by=worker` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
 
 /** The option list as it is written: `A) {A} / B) {B}`. */
@@ -409,7 +416,7 @@ const answerRow = (
   extra: Record<string, unknown> = {},
 ) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
 
-/** `--by=rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
+/** `route --rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
 function answerRerun(file: string, cwd: string): void {
   const name = path.basename(file);
   const header = decisionFileHeader(readIf, file);
@@ -434,12 +441,13 @@ function answerRerun(file: string, cwd: string): void {
     cwd,
     1,
     `Try again — the owner resumed the run, so the gate runs again first (${today()})`,
-    "rerun",
+    managedRunFor(cwd, path.basename(path.dirname(file))) === null ? "owner" : "manager",
+    { why: "rerun" },
   );
 }
 
-/** A headless `decision-answer` row before `appendRow` adds its workflow, time and file. */
-export type HeadlessAnswer = Pick<
+/** A worker's `decision-answer` row before `appendRow` adds its workflow, time and file. */
+export type WorkerAnswer = Pick<
   DecisionAnswerRow,
   "type" | "q" | "answer" | "by" | "assumed" | "runtime" | "step" | "goal"
 >;
@@ -454,14 +462,14 @@ export function applyRecommendations(
   runtime: string,
   why: "ask:false" | "headless",
 ): {
-  rows: HeadlessAnswer[];
+  rows: WorkerAnswer[];
   applied: number[];
   hardBlockers: number[];
   loop: string | null;
 } {
   const loopItem = loopItemOf(items, hasLoop);
   const loop = loopItem?.decision?.split(" — ")[0] ?? loopItem?.recommended ?? null;
-  const rows: HeadlessAnswer[] = [];
+  const rows: WorkerAnswer[] = [];
   const hardBlockers: number[] = [];
   for (const it of items) {
     if (it.decision !== null) continue;
@@ -478,7 +486,7 @@ export function applyRecommendations(
       answer: assumed
         ? `Accept (assumed) — ${it.reason} (${why}, ${runtime}, ${today()})`
         : `${it.recommended} — recommended; applied without asking (${runtime})`,
-      by: "headless",
+      by: "worker",
       assumed,
       runtime,
       ...(it.step === null ? {} : { step: it.step }),
@@ -1230,6 +1238,7 @@ export const decisionsCommand: CommandSpec = {
           workflow,
           at: statusTimestamp(),
           point,
+          by: "worker",
           why: isSettle ? "settled" : runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
           runtime,
         };
@@ -1298,19 +1307,19 @@ export const decisionsCommand: CommandSpec = {
     },
     apply: {
       summary:
-        "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
+        "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
       use: "workflow",
       flags: [
         { name: "file", type: "string", required: true, help: "the decision file" },
         {
           name: "by",
           type: "string",
-          help: "headless | owner | rerun; leave it off only for a lone --fix-task",
+          help: "owner | worker; leave it off only for a lone --fix-task",
         },
         {
           name: "point",
           type: "string",
-          help: "--by=headless: the build ask point the pause belongs to, e.g. build.verify (required)",
+          help: "--by=worker: the build ask point the pause belongs to, e.g. build.verify (required)",
         },
         { name: "q", type: "string", help: "--by=owner --confirm / --reject: the question number" },
         { name: "confirm", type: "boolean", help: "--by=owner: confirm the assumed Accept" },
@@ -1340,20 +1349,20 @@ export const decisionsCommand: CommandSpec = {
       ],
       output: {
         status: "the pause's Status after the call: OPEN | ASSUMED | DECIDED",
-        applied: "--by=headless: question numbers settled on their recommendation",
-        hardBlockers: "--by=headless: question numbers with no recommendation, left for the owner",
-        loop: "--by=headless: the loop answer (Try again | Decide | Stop), or null",
-        fixNow: "--by=headless: question numbers settled as Fix now",
-        recorded: "--by=headless: the number of decision-answer rows appended",
+        applied: "--by=worker: question numbers settled on their recommendation",
+        hardBlockers: "--by=worker: question numbers with no recommendation, left for the owner",
+        loop: "--by=worker: the loop answer (Try again | Decide | Stop), or null",
+        fixNow: "--by=worker: question numbers settled as Fix now",
+        recorded: "--by=worker: the number of decision-answer rows appended",
         decisionKey: "--by=owner --confirm: key of the decision row written",
         problem:
-          "why nothing was applied: the `decisions check` problem (no decision-counts row, no readable question, or a broken item rule); --by=owner and --by=rerun pass an old file, read as written",
+          "why nothing was applied: the `decisions check` problem (no decision-counts row, no readable question, or a broken item rule); --by=owner passes an old file, read as written",
       },
       exitCodes: {
         [EXIT_NO_STATUS]:
           "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
         [EXIT_HARD_BLOCKERS]:
-          "--by=headless: hard blockers remain (headless → Failure Path; a session asks them); --by=owner --confirm: the decisions.jsonl append failed",
+          "--by=worker: hard blockers remain (headless → Failure Path; a session asks them); --by=owner --confirm: the decisions.jsonl append failed",
         [EXIT_BAD_DECISION]:
           "nothing applied, as `problem` says: the file fails `decisions check`; no row written",
         [EXIT_ROW_REFUSED]: "--by=owner --confirm: decisions.jsonl refused the decision row",
@@ -1363,15 +1372,22 @@ export const decisionsCommand: CommandSpec = {
         const pause = pauseOf(file);
         const by = ctx.flags.by === undefined ? undefined : String(ctx.flags.by);
         const statusNow = () => pauseStatus(readIf, file);
-        if (by === "headless") {
+        if (by === "worker") {
           if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
-            throw new CommandError(EXIT.USAGE, "--by=headless needs --point (a build.* point)");
+            throw new CommandError(EXIT.USAGE, "--by=worker needs --point (a build.* point)");
           const point = askPoint(ctx.flags.point);
           if (!point.startsWith("build."))
             throw new CommandError(EXIT.USAGE, `--point must be a build. point, not ${point}`);
           const statusFile = path.join(path.dirname(file), "status.jsonl");
           if (!fs.existsSync(statusFile))
             throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
+          const asks = (frozenAskSetting(statusFile, "build", point) ?? askSetting(ctx.cwd, point))
+            .ask;
+          if (asks && !headlessRun(ctx.cwd))
+            throw new CommandError(
+              EXIT.USAGE,
+              `${point} asks the owner in an attended run, so a worker cannot answer it; ask the owner`,
+            );
           const refused = pauseProblem(readIf, file);
           if (refused !== null) {
             ctx.emit({
@@ -1386,6 +1402,7 @@ export const decisionsCommand: CommandSpec = {
             return EXIT_BAD_DECISION;
           }
           const runtime = classifyAt(ctx.cwd);
+          const why = headlessRun(ctx.cwd) ? "headless" : "ask:false";
           // A live session resuming a stopped loop asks the stopped question instead of stopping again.
           if (
             !headlessRun(ctx.cwd) &&
@@ -1407,9 +1424,8 @@ export const decisionsCommand: CommandSpec = {
             pause.items,
             undecidedBesidesLoop(readIf, file).hasLoop,
             runtime,
-            runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
+            why,
           );
-          const why = runtime === "GITHUB_ACTION" ? "headless" : "ask:false";
           for (const row of r.rows) {
             const it = pause.items.find((i) => i.n === row.q)!;
             const at = it.recommended === null ? -1 : it.options.indexOf(it.recommended);
@@ -1464,10 +1480,10 @@ export const decisionsCommand: CommandSpec = {
           if (!loneFixTask)
             throw new CommandError(
               EXIT.USAGE,
-              "--by must be headless, owner or rerun; leave it off only for a lone --fix-task",
+              "--by must be owner, manager or worker; leave it off only for a lone --fix-task",
             );
-        } else if (by !== "owner" && by !== "rerun") {
-          throw new CommandError(EXIT.USAGE, "--by must be headless, owner or rerun");
+        } else if (by !== "owner") {
+          throw new CommandError(EXIT.USAGE, "--by must be owner, manager or worker");
         } else if (by === "owner" && loneFixTask) {
           throw new CommandError(
             EXIT.USAGE,
@@ -1482,11 +1498,6 @@ export const decisionsCommand: CommandSpec = {
           ctx.log(`${path.basename(file)}: ${refused}`);
           return EXIT_BAD_DECISION;
         }
-        if (by === "rerun") {
-          answerRerun(file, ctx.cwd);
-          ctx.emit({ status: statusNow() });
-          return EXIT.OK;
-        }
         if (answers.length > 0) {
           if (
             ctx.flags.confirm === true ||
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 5170ec012..f9fbb9327 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -3,7 +3,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
 import {
   decisionHeader,
@@ -11,6 +11,7 @@ import {
   gateRerun,
   hasOwnerPlanReview,
   isPauseSettled,
+  loopAutoStopped,
   openDecision,
   optionAnswer,
   parseDecisionItems,
@@ -213,7 +214,7 @@ describe("decision file readers", () => {
       countsRow(),
       answerRow(2, "Accept (assumed) — cosmetic (no owner, LOCAL, 2026-11-17)", {
         assumed: true,
-        by: "headless",
+        by: "worker",
       }),
       answerRow(2, "Fix now — the owner chose a fix"),
     ]);
@@ -226,7 +227,7 @@ describe("decision file readers", () => {
     const { read, rel } = rowDir(orchestratorFile(), [
       countsRow(),
       answerRow(2, "Accept — recommended; applied without asking (GITHUB_ACTION)", {
-        by: "headless",
+        by: "worker",
       }),
       answerRow(2, "Fix now — the owner chose a fix"),
     ]);
@@ -530,6 +531,42 @@ describe("decision rows", () => {
     answer: "Fix now — the owner's choice",
   });
 
+  it("an automatic Stop by worker stays automatic in a live session", () => {
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    try {
+      const stopLoop = {
+        ...LOOP_QUESTION,
+        options: ["Try again", "Stop"],
+        recommended: "Stop",
+      };
+      const { read, rel } = rowDir(
+        pause({
+          headers: [
+            "Question: VERIFY_GAPS",
+            "Status: OPEN",
+            "From: verify",
+            "Group: 1",
+            "Gate: FAIL",
+          ],
+          loop: null,
+          answer: null,
+        }),
+        [
+          startRow(true),
+          countsRow({ loop: stopLoop }),
+          answerRow(1, "Stop — recommended; applied without asking (LOCAL)", {
+            by: "worker",
+            assumed: false,
+          }),
+        ],
+      );
+      expect(loopAutoStopped(read, rel)).toBe(true);
+      expect(decisionItems(read, rel).find((i) => i.n === 1)!.decision).toBeNull();
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
   it("a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row", () => {
     const before = rowDir(inFlight, [startRow(false)]);
     const open = openDecision(before.logDir, before.tree, "build", 1);
@@ -540,7 +577,7 @@ describe("decision rows", () => {
     });
     const after = rowDir(inFlight, [
       startRow(false),
-      answerRow(1, "Try again — the gate re-runs", { by: "rerun" }),
+      answerRow(1, "Try again — the gate re-runs", { by: "owner", why: "rerun" }),
     ]);
     expect(decisionItems(after.read, after.rel).find((i) => i.n === 2)!.decision).toBe(
       "Fix now — the owner's choice",
@@ -1075,7 +1112,7 @@ describe("hasOwnerPlanReview", () => {
 
     fs.writeFileSync(
       path.join(logDir, "status.jsonl"),
-      [startRow(true), planCountsRow(), answerRow(1, "A", { by: "headless", assumed: true })]
+      [startRow(true), planCountsRow(), answerRow(1, "A", { by: "worker", assumed: true })]
         .map((r) => JSON.stringify(r))
         .join("\n") + "\n",
     );
@@ -1090,7 +1127,7 @@ describe("hasOwnerPlanReview", () => {
     const buildDir = rowDir(PLAN_REVIEW_FILE, [
       startRow(true),
       planCountsRow(),
-      answerRow(1, "A", { by: "headless", assumed: true }),
+      answerRow(1, "A", { by: "worker", assumed: true }),
       answerRow(1, "A", { workflow: "build", by: "owner", assumed: false }),
     ]);
     expect(hasOwnerPlanReview(buildDir.read, "logs/status.jsonl", [buildDir.rel])).toBe(true);
@@ -1098,7 +1135,7 @@ describe("hasOwnerPlanReview", () => {
     const shipDir = rowDir(PLAN_REVIEW_FILE, [
       startRow(true),
       planCountsRow(),
-      answerRow(1, "A", { by: "headless", assumed: true }),
+      answerRow(1, "A", { by: "worker", assumed: true }),
       answerRow(1, "A", { workflow: "ship", by: "owner", assumed: false }),
     ]);
     expect(hasOwnerPlanReview(shipDir.read, "logs/status.jsonl", [shipDir.rel])).toBe(true);
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 7cde54b63..51b87c0d4 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -281,11 +281,11 @@ interface Folded {
 const lastOf = <T>(rows: StatusRow[], type: string): T | null =>
   (rows.filter((r) => r.type === type).at(-1) as T | undefined) ?? null;
 
-/** A loop question's automatic `Stop` row: Q1 answered `Stop` by a headless apply. */
+/** A loop question's automatic `Stop` row: Q1 answered `Stop` by a worker apply. */
 const isAutomaticStop = (r: StatusRow): boolean =>
   r.type === "decision-answer" &&
   Number(r.q) === 1 &&
-  r.by === "headless" &&
+  r.by === "worker" &&
   /^Stop — recommended; applied without asking/.test(String(r.answer));
 
 /** Whether the pause's loop question already holds an automatic `Stop` row. */
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 53e86e1f0..26c2bc546 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -418,7 +418,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -466,7 +466,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:03:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -494,7 +494,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -532,7 +532,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -572,7 +572,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -589,7 +589,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -827,7 +827,7 @@ describe("plan review summary and unreviewed listing", () => {
           at: "2026-12-15T00:02:00Z",
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ]),
@@ -859,7 +859,7 @@ describe("plan review summary and unreviewed listing", () => {
         file: newerRel,
         q: 1,
         answer: "A",
-        by: "headless",
+        by: "worker",
         assumed: true,
       },
     ];
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 4acf23ce4..aa9a4620a 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -492,7 +492,7 @@ function canonicalPathWithAncestor(p: string): { real: string; ancestor: string
   return { real: path.join(realHead, ...tail), ancestor };
 }
 
-function activeRoots(root: string): string[] {
+export function activeRoots(root: string): string[] {
   const primary = safeRealpath(root);
   const seen = new Set<string>([primary]);
   const out = [primary];
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index feee2ea8f..987f5436b 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -830,7 +830,7 @@ describe("buildSummary", () => {
         },
       ],
     });
-    const answer = (by: string) => ({
+    const answer = (by: string, why?: string) => ({
       type: "decision-answer",
       workflow: "build",
       at: at(),
@@ -838,6 +838,7 @@ describe("buildSummary", () => {
       q: 1,
       answer: "Try again — the owner resumed the run, so the gate runs again first (2026-11-19)",
       by,
+      ...(why === undefined ? {} : { why }),
     });
     const run = (rows: SummaryInput["rows"], decisionFile: string) => {
       const started = {
@@ -862,7 +863,7 @@ describe("buildSummary", () => {
     const resolvedOf = (s: ReturnType<typeof buildSummary>) =>
       s.markdown.split("## Resolved Findings")[1]?.split("## ")[0] ?? "";
 
-    function retry(from: "verify" | "holistic", by: "owner" | "headless") {
+    function retry(from: "verify" | "holistic", by: "owner" | "worker" | "manager") {
       const grouped = from === "verify";
       const group = grouped ? { group: 2 } : {};
       const gate = grouped ? "build-group-gate" : "build-holistic-gate";
@@ -879,7 +880,7 @@ describe("buildSummary", () => {
             by === "owner"
               ? "Try again — the owner's choice (owner, 2026-11-19)"
               : "Try again — recommended; applied without asking (GITHUB_ACTION)",
-          ...(by === "headless" ? { assumed: false, runtime: "GITHUB_ACTION" } : {}),
+          ...(by === "worker" ? { assumed: false, runtime: "GITHUB_ACTION" } : {}),
         },
         recorded: step("build-decision", undefined, { artifacts: [DEC], route: "retry" }),
         green: step(gate, "PASS", { ...group, attempt: 3 }),
@@ -888,27 +889,83 @@ describe("buildSummary", () => {
       return { file, rows, gate, label: grouped ? `${fixer} (group 2)` : fixer };
     }
 
-    it.each([
-      ["owner", []],
-      ["headless", ["build-plan-tests", "build-tests-red"]],
-    ] as const)(
-      "a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly",
-      (by, pendingTakeovers) => {
-        for (const from of ["verify", "holistic"] as const) {
-          minute = 0;
-          const { rows, file, label, gate } = retry(from, by);
-          const { red, fixer, counts, answer, recorded, green, tests } = rows;
-          const takeovers = pendingTakeovers.map((name) =>
-            step(name, "PASS", { group: 4, at: recorded.at }),
-          );
-          const s = run([red, fixer, counts, answer, recorded, ...takeovers, green, tests], file);
-          expect(resolvedOf(s)).toContain(
-            `${label} FAIL, resolved by ${gate} on the gate re-run (\`${DEC}\`)`,
-          );
-          expect(s.verdict).not.toBe("FAIL");
-        }
-      },
-    );
+    const gateOnlyTryAgain = (
+      by: "owner" | "worker" | "manager",
+      pendingTakeovers: readonly string[],
+    ) =>
+      (["verify", "holistic"] as const).map((from) => {
+        minute = 0;
+        const { rows, file, label, gate } = retry(from, by);
+        const { red, fixer, counts, answer, recorded, green, tests } = rows;
+        const takeovers = pendingTakeovers.map((name) =>
+          step(name, "PASS", { group: 4, at: recorded.at }),
+        );
+        const s = run([red, fixer, counts, answer, recorded, ...takeovers, green, tests], file);
+        return {
+          resolved: resolvedOf(s),
+          expected: `${label} FAIL, resolved by ${gate} on the gate re-run (\`${DEC}\`)`,
+          verdict: s.verdict,
+        };
+      });
+    it("a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly", () => {
+      const outcomes = gateOnlyTryAgain("owner", []);
+      expect(outcomes.map((o) => o.resolved.includes(o.expected))).toEqual([true, true]);
+      expect(outcomes.map((o) => o.verdict)).not.toContain("FAIL");
+    });
+
+    it("a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly", () => {
+      const outcomes = gateOnlyTryAgain("worker", ["build-plan-tests", "build-tests-red"]);
+      expect(outcomes.map((o) => o.resolved.includes(o.expected))).toEqual([true, true]);
+      expect(outcomes.map((o) => o.verdict)).not.toContain("FAIL");
+    });
+
+    it("a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly", () => {
+      const outcomes = gateOnlyTryAgain("manager", []);
+      expect(outcomes.map((o) => o.resolved.includes(o.expected))).toEqual([true, true]);
+      expect(outcomes.map((o) => o.verdict)).not.toContain("FAIL");
+    });
+
+    it("a gate re-run answered by owner with why rerun resolves the failed gate", () => {
+      minute = 0;
+      const pause = decision("holistic");
+      const s = run(
+        [
+          step("build-plan-verify-holistic", "PASS", { failures: 0 }),
+          step("build-holistic-gate", "FAIL"),
+          step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
+          ...pause.rows,
+          answer("owner", "rerun"),
+          step("build-holistic-gate", "PASS"),
+          step("build-run-tests", "PASS", { failures: 0 }),
+        ],
+        pause.file,
+      );
+      expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
+      expect(resolvedOf(s)).toContain(
+        `build-plan-gaps-remediate-holistic FAIL, resolved by build-holistic-gate on the gate re-run (\`${DEC}\`)`,
+      );
+    });
+
+    it("a gate re-run answered by manager with why rerun resolves the failed gate", () => {
+      minute = 0;
+      const pause = decision("holistic");
+      const s = run(
+        [
+          step("build-plan-verify-holistic", "PASS", { failures: 0 }),
+          step("build-holistic-gate", "FAIL"),
+          step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
+          ...pause.rows,
+          answer("manager", "rerun"),
+          step("build-holistic-gate", "PASS"),
+          step("build-run-tests", "PASS", { failures: 0 }),
+        ],
+        pause.file,
+      );
+      expect(s.reasons).not.toContain("build-plan-gaps-remediate-holistic FAIL");
+      expect(resolvedOf(s)).toContain(
+        `build-plan-gaps-remediate-holistic FAIL, resolved by build-holistic-gate on the gate re-run (\`${DEC}\`)`,
+      );
+    });
 
     it("keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt", () => {
       minute = 0;
@@ -1001,7 +1058,7 @@ describe("buildSummary", () => {
             strategy: "STANDARD",
           }),
           ...pause.rows,
-          answer("rerun"),
+          answer("owner", "rerun"),
           step("build-holistic-gate", "PASS"),
           step("build-run-tests", "PASS", { failures: 0 }),
         ],
@@ -1022,7 +1079,7 @@ describe("buildSummary", () => {
         step("build-group-gate", "FAIL", { group: 1 }),
         step("build-plan-gaps-remediate", "FAIL", { group: 1, strategy: "STANDARD" }),
         ...pause.rows,
-        answer("rerun"),
+        answer("owner", "rerun"),
         step("build-group-gate", "PASS", { group: 1 }),
       ];
       const s = run([...groupRows(), step("build-run-tests", "PASS", { failures: 0 })], pause.file);
@@ -1056,7 +1113,7 @@ describe("buildSummary", () => {
             step("build-holistic-gate", "FAIL"),
             step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
             ...pause.rows,
-            answer("rerun"),
+            answer("owner", "rerun"),
             step("build-holistic-gate", "PASS"),
           ],
           pause.file,
@@ -1081,7 +1138,12 @@ describe("buildSummary", () => {
       const otherLoop = decision("verify", 1);
       stays(
         run(
-          [...fixRound(), ...otherLoop.rows, answer("rerun"), step("build-holistic-gate", "PASS")],
+          [
+            ...fixRound(),
+            ...otherLoop.rows,
+            answer("owner", "rerun"),
+            step("build-holistic-gate", "PASS"),
+          ],
           otherLoop.file,
         ),
       );
@@ -1097,7 +1159,7 @@ describe("buildSummary", () => {
             [
               ...fixRound(),
               ...pause.rows,
-              answer("rerun"),
+              answer("owner", "rerun"),
               step("build-holistic-gate", last.verdict, last.extra),
             ],
             pause.file,
@@ -1113,7 +1175,7 @@ describe("buildSummary", () => {
             step("build-plan-verify-holistic", "PASS", { failures: 0 }),
             step("build-holistic-gate", "FAIL"),
             ...early.rows,
-            answer("rerun"),
+            answer("owner", "rerun"),
             step("build-plan-gaps-remediate-holistic", "FAIL", { artifacts: [FIX_LOG] }),
             step("build-holistic-gate", "PASS"),
           ],
@@ -1132,7 +1194,7 @@ describe("buildSummary", () => {
         ...pause.rows,
       ];
       const stillRed = run(
-        [...head(), answer("rerun"), step("build-holistic-gate", "FAIL")],
+        [...head(), answer("owner", "rerun"), step("build-holistic-gate", "FAIL")],
         pause.file,
       );
       expect(stillRed.reasons).toContain("build-plan-gaps-remediate-holistic FAIL");
@@ -1155,7 +1217,12 @@ describe("buildSummary", () => {
       ];
       const own = decision("verify", 1);
       const otherGate = run(
-        [...head(), ...own.rows, answer("rerun"), step("build-group-gate", "PASS", { group: 2 })],
+        [
+          ...head(),
+          ...own.rows,
+          answer("owner", "rerun"),
+          step("build-group-gate", "PASS", { group: 2 }),
+        ],
         own.file,
       );
       expect(otherGate.reasons).toContain("build-plan-gaps-remediate (group 1) FAIL");
@@ -1164,7 +1231,12 @@ describe("buildSummary", () => {
       minute = 0;
       const other = decision("verify", 2);
       const otherPause = run(
-        [...head(), ...other.rows, answer("rerun"), step("build-group-gate", "PASS", { group: 1 })],
+        [
+          ...head(),
+          ...other.rows,
+          answer("owner", "rerun"),
+          step("build-group-gate", "PASS", { group: 1 }),
+        ],
         other.file,
       );
       expect(otherPause.reasons).toContain("build-plan-gaps-remediate (group 1) FAIL");
@@ -2713,7 +2785,7 @@ describe("buildSummary", () => {
     file: DEC,
     q,
     answer: "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-11-30)",
-    by: "headless",
+    by: "worker",
     assumed: true,
     runtime: "GITHUB_ACTION",
     point: "build.challenge",
@@ -2758,10 +2830,34 @@ describe("buildSummary", () => {
     expect(section).toContain("Task 3 [src/a.ts:10]");
     expect(section).toContain("taken as A) Accept");
     expect(section).toContain("the caller already caps it");
-    expect(section).toContain("(headless, GITHUB_ACTION)");
+    expect(section).toContain("(worker, headless, GITHUB_ACTION)");
     expect(section).toContain(`(\`${DEC}\`)`);
   });
 
+  it("a choice line names who decided before how", () => {
+    const section = sectionOf(
+      buildSummary(
+        input({ rows: [buildRow(1, { by: "worker", why: "ask:false", runtime: "LOCAL" })] }),
+      ).markdown,
+    );
+    expect(section).toContain("(worker, ask:false, LOCAL)");
+  });
+
+  it("a manager answer in a managed run reaches the build summary", () => {
+    const row = buildRow(2, {
+      by: "manager",
+      why: "managed-run",
+      runtime: "LOCAL",
+      answer: "Fix now — the manager chose a fix (manager, 2026-12-25)",
+      assumed: false,
+      chose: "B) Fix now",
+      reason: "a secret reaches the log",
+    });
+    const section = sectionOf(buildSummary(input({ rows: [row] })).markdown);
+    expect(section).toContain("build.challenge");
+    expect(section).toContain("(manager, managed-run, LOCAL)");
+  });
+
   it("marks a build row that needs confirmation", () => {
     const section = sectionOf(buildSummary(input({ rows: [buildRow(1)] })).markdown);
     expect(section).toContain("Needs your confirmation: ship asks.");
@@ -3152,6 +3248,31 @@ describe("buildSummary", () => {
       expect(line).toContain("state unknown (");
     });
 
+    it("a manager Accept is listed as assumed, not confirmed by you, at ship", () => {
+      const managerAccept = buildRow(1, {
+        by: "manager",
+        why: "managed-run",
+        runtime: "LOCAL",
+        answer: "Accept (assumed) — the manager accepted it (manager, 2026-12-25)",
+        assumed: true,
+      });
+      const section = sectionOf(
+        buildSummary(
+          shipInput({
+            featureRows: [managerAccept],
+            decisionFiles: [DEC],
+            read: files([counts]),
+          }),
+        ).markdown,
+      );
+      const line = section
+        .split("\n")
+        .filter((l) => l.includes("Task 3 [src/a.ts:10]"))
+        .join("\n");
+      expect(line).toContain("(manager, managed-run");
+      expect(line).not.toContain("Confirmed by you");
+    });
+
     it("ship renders state unknown for a rolled-up build row whose decision file is gone", () => {
       const gone = `${LOG}/build-decision-9-9.md`;
       const s = buildSummary(
@@ -3227,7 +3348,7 @@ describe("buildSummary", () => {
           planReviewed: false,
           rows: [decisionStepRow],
           decisionFiles: [PLAN_DEC],
-          read: planStatusReader({ by: "headless", assumed: true }),
+          read: planStatusReader({ by: "worker", assumed: true }),
         }),
       );
       expect(s.verdict).toBe("CONCERNS");
@@ -3293,7 +3414,7 @@ describe("buildSummary", () => {
           file: PLAN_DEC,
           q: 1,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
         {
@@ -3338,7 +3459,7 @@ describe("buildSummary", () => {
         file: PLAN_DEC,
         q: 1,
         answer: "Accept (assumed)",
-        by: "headless",
+        by: "worker",
         assumed: true,
         runtime: "GITHUB_ACTION",
         point: "build.plan",
@@ -3433,7 +3554,7 @@ describe("buildSummary", () => {
           file: PLAN_DEC,
           q: 2,
           answer: "A",
-          by: "headless",
+          by: "worker",
           assumed: true,
         },
       ];
@@ -3463,7 +3584,7 @@ describe("buildSummary", () => {
         file: PLAN_DEC,
         q: 1,
         answer: "Accept (assumed)",
-        by: "headless",
+        by: "worker",
         assumed: true,
         runtime: "GITHUB_ACTION",
         point: "build.plan",
@@ -3539,7 +3660,7 @@ describe("buildSummary", () => {
         file: PLAN_DEC,
         q: 1,
         answer: "Accept (assumed)",
-        by: "headless",
+        by: "worker",
         assumed: true,
         runtime: "GITHUB_ACTION",
         point: "build.plan",
@@ -3609,7 +3730,7 @@ describe("buildSummary", () => {
         file: PLAN_DEC,
         q: 1,
         answer: "Accept (assumed)",
-        by: "headless",
+        by: "worker",
         assumed: true,
         runtime: "GITHUB_ACTION",
         point: "build.plan",
@@ -3678,7 +3799,7 @@ describe("buildSummary", () => {
         file: PLAN_DEC,
         q: 1,
         answer: "Accept (assumed)",
-        by: "headless",
+        by: "worker",
         assumed: true,
         runtime: "GITHUB_ACTION",
         point: "build.plan",
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 3fcf4d3e9..6fb45da5d 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -267,7 +267,7 @@ function gateRerunPause(
     return undefined;
   const pause = rows.find((r, i) => {
     if (i <= index || i >= last.index) return false;
-    if (r.type !== "decision-answer" || r.by !== "rerun" || r.q !== 1) return false;
+    if (r.type !== "decision-answer" || r.why !== "rerun" || r.q !== 1) return false;
     if (typeof r.file !== "string" || read(r.file) === null) return false;
     const header = decisionFileHeader(read, r.file);
     return (
@@ -308,7 +308,8 @@ function gateRerunPause(
       .filter((r) => r.file === file && r.workflow === "build");
     const answer = events.filter((r) => r.type === "decision-answer" && r.q === 1).at(-1);
     if (
-      (answer?.by !== "owner" && answer?.by !== "headless") ||
+      (answer?.by !== "owner" && answer?.by !== "worker" && answer?.by !== "manager") ||
+      answer.why === "rerun" ||
       typeof answer.answer !== "string" ||
       answer.answer.split(" — ")[0] !== "Try again"
     )
@@ -512,7 +513,8 @@ function choiceLine(
   const artifact = str(row.artifact) ?? str(row.file);
   const tail = artifact === undefined ? "" : ` (\`${artifact}\`)`;
   const decided = decidedBy(row);
-  const who = `(${str(row.why) ?? "unknown"}, ${str(row.runtime) ?? "unknown"})`;
+  const writer = str(row.by);
+  const who = `(${writer === undefined ? "" : `${writer}, `}${str(row.why) ?? "unknown"}, ${str(row.runtime) ?? "unknown"})`;
   const note = decided === "" ? "" : ` Decided by ${decided}.`;
   const question = String(row.question);
   const numbered =
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 625eaae34..cd625ee9d 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -248,7 +248,7 @@ describe("bkit tasks tick", () => {
         { type: "decision-counts", workflow: "build", at: "2026-11-01T00:00:00Z", file: decision },
         answer(1, "Accept — minor"),
         answer(2, "Fix now — add a test", { fixTask: 2 }),
-        answer(3, "Accept (assumed) — headless", { assumed: true, by: "headless" }),
+        answer(3, "Accept (assumed) — headless", { assumed: true, by: "worker" }),
       ]
         .map((row) => JSON.stringify(row))
         .join("\n") + "\n",
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index a56de2bb8..f22e39121 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -722,7 +722,14 @@ describe("plan review reminders real-CLI integration", () => {
     write(
       cwd,
       statusFile,
-      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
+      jsonl([
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: at(),
+          limits: { "build.plan": { ask: false, max: 1 } },
+        },
+      ]),
     );
     write(cwd, decisionFile, planReviewPauseMarkdown());
 
@@ -732,7 +739,7 @@ describe("plan review reminders real-CLI integration", () => {
     const applied = runCliJson(cwd, home, [
       "decisions",
       "apply",
-      "--by=headless",
+      "--by=worker",
       "--point=build.plan",
       `--file=${decisionFile}`,
     ]);
@@ -865,7 +872,14 @@ describe("plan review reminders real-CLI integration", () => {
     write(
       wtAbs,
       statusFile,
-      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
+      jsonl([
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: at(),
+          limits: { "build.plan": { ask: false, max: 1 } },
+        },
+      ]),
     );
     write(wtAbs, decisionFile, planReviewPauseMarkdown());
 
@@ -875,7 +889,7 @@ describe("plan review reminders real-CLI integration", () => {
     const applied = runCliJson(wtAbs, home, [
       "decisions",
       "apply",
-      "--by=headless",
+      "--by=worker",
       "--point=build.plan",
       `--file=${decisionFile}`,
     ]);
@@ -927,7 +941,14 @@ describe("plan review reminders real-CLI integration", () => {
     write(
       wtAbs,
       statusFile,
-      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
+      jsonl([
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: at(),
+          limits: { "build.plan": { ask: false, max: 1 } },
+        },
+      ]),
     );
     write(wtAbs, decisionFile, planReviewPauseMarkdown());
 
@@ -937,7 +958,7 @@ describe("plan review reminders real-CLI integration", () => {
     const applied = runCliJson(wtAbs, home, [
       "decisions",
       "apply",
-      "--by=headless",
+      "--by=worker",
       "--point=build.plan",
       `--file=${decisionFile}`,
     ]);
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 0577b0dbf..aeb99a667 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -7095,7 +7095,7 @@ describe("bkit workflows summary", () => {
     };
     const assumedRow = answer("build", "2020-01-01T00:05:00Z", {
       answer: "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-10-28)",
-      by: "headless",
+      by: "worker",
       assumed: true,
     });
     const shipRow = answer("ship", "2020-01-01T00:11:00Z", {
@@ -7434,7 +7434,7 @@ describe("bkit workflows summary", () => {
           file: `${SREL}/build-decision-1-1.md`,
           q: 1,
           answer: "Fix now — recommended; applied without asking (LOCAL)",
-          by: "headless",
+          by: "worker",
         }),
         { type: "workflow-started", workflow: "debug", at: "2020-01-03T00:00:00Z" },
         choice("debug", "2020-01-03T00:01:00Z", "debug.fix"),
@@ -7641,7 +7641,7 @@ describe("bkit workflows close — build.planReviewed", () => {
     vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
     vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
 
-    const assumedCwd = closablePlanReview({ by: "headless", assumed: true });
+    const assumedCwd = closablePlanReview({ by: "worker", assumed: true });
     expect((await run(assumedCwd, wf("close", "build"))).code).toBe(0);
     const assumedOutcome = rows(path.join(assumedCwd, ".bkit/stats.jsonl")).find(
       (x) => x.kind === "outcome",
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index 932b87497..045297529 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -2377,6 +2377,76 @@ describe("migrateLedgerSchema (via runBkitDocs)", () => {
   });
 });
 
+describe("migrateDecisionAnswerBy (via runBkitDocs)", () => {
+  const LOG = path.join("docs", "plans", "202612", "logs", "1300-x", "status.jsonl");
+  const OLD_HEADLESS =
+    '{"workflow":"build","at":"2026-12-01T13:42:29Z","file":"docs/plans/202612/logs/1300-x/build-decision-1-2.md","type":"decision-answer","q":1,"answer":"Try again","by":"headless","assumed":false,"runtime":"LOCAL"}\n';
+  const OLD_RERUN =
+    '{"workflow":"build","at":"2026-12-01T13:50:00Z","file":"docs/plans/202612/logs/1300-x/build-decision-1-3.md","type":"decision-answer","q":1,"answer":"Try again","by":"rerun"}\n';
+  const run = (dryRun = false): ModuleContext => {
+    const ctx = makeCtx({ dryRun });
+    runBkitDocs(ctx.dryRun, ctx.tokens, ctx.ws, ctx.logPrefix);
+    return ctx;
+  };
+  const paths = (ctx: ModuleContext): string[] => ctx.ws.writes.map((w) => path.normalize(w.path));
+  const seed = (root: string): string => {
+    const file = path.join(root, LOG);
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.writeFileSync(file, OLD_HEADLESS + OLD_RERUN, "utf-8");
+    return file;
+  };
+
+  it("migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes", () => {
+    const file = seed(tmpDir);
+    const dry = run(true);
+    expect(fs.readFileSync(file, "utf-8")).toBe(OLD_HEADLESS + OLD_RERUN);
+    expect(paths(dry)).toContain(LOG);
+    const ctx = run();
+    const rows = fs
+      .readFileSync(file, "utf-8")
+      .trim()
+      .split("\n")
+      .map((l) => JSON.parse(l) as Record<string, unknown>);
+    expect(rows[0]).toMatchObject({ by: "worker" });
+    expect(rows[1]).toMatchObject({ by: "owner", why: "rerun" });
+    expect(paths(ctx)).toContain(LOG);
+    const once = fs.readFileSync(file, "utf-8");
+    expect(paths(run())).not.toContain(LOG);
+    expect(fs.readFileSync(file, "utf-8")).toBe(once);
+  });
+
+  it("migrateDecisionAnswerBy rewrites the status logs of a linked worktree", () => {
+    const git = (args: string[], cwd = tmpDir): void => {
+      const res = spawnSync("git", args, { cwd, encoding: "utf-8" });
+      expect(res.status, res.stderr).toBe(0);
+    };
+    git(["init", "-q", "-b", "main"]);
+    git([
+      "-c",
+      "user.email=t@t",
+      "-c",
+      "user.name=t",
+      "commit",
+      "-q",
+      "--allow-empty",
+      "-m",
+      "init",
+    ]);
+    const linked = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-linked-"));
+    fs.rmSync(linked, { recursive: true, force: true });
+    try {
+      git(["worktree", "add", "-q", "-b", "other", linked]);
+      const linkedFile = seed(linked);
+      run();
+      expect(fs.readFileSync(linkedFile, "utf-8")).not.toContain('"by":"headless"');
+      expect(fs.readFileSync(linkedFile, "utf-8")).not.toContain('"by":"rerun"');
+      expect(fs.readFileSync(linkedFile, "utf-8")).toContain('"by":"worker"');
+    } finally {
+      fs.rmSync(linked, { recursive: true, force: true });
+    }
+  });
+});
+
 describe("migrateRetiredLite (via runBkitDocs)", () => {
   const OLD = path.join(".agents", "shortcuts.md");
   const LITE = path.join(".bkit", "lite.md");
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index 3cd2427f2..111bbfd2b 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -63,7 +63,8 @@ import {
   BKIT_LINT_FILE_SCRIPT,
   BKIT_TEST_FILE_SCRIPT,
 } from "../manifest.js";
-import { migrateLedgers } from "../../ledgers/migrate.js";
+import { migrateLedgers, migrateStatusLogs } from "../../ledgers/migrate.js";
+import { activeRoots } from "../../commands/workflow/plans.js";
 import type { ModuleContext } from "./index.js";
 
 export function listMdFiles(dir: string, prefix?: string): string[] {
@@ -354,6 +355,7 @@ export function runBkitDocs(
   migrateRetiredLite(dryRun, ws, logPrefix);
   migrateRetiredDevLock(dryRun, ws, logPrefix);
   migrateLedgerSchema(dryRun, ws, logPrefix);
+  migrateDecisionAnswerBy(dryRun, ws, logPrefix);
   migrateJiraKeyName(dryRun, logPrefix);
   migrateModelOverrideAgentNames(dryRun, ws, logPrefix);
   migrateTemplateNotes(dryRun, ws, logPrefix);
@@ -542,6 +544,29 @@ export function migrateLedgerSchema(dryRun: boolean, ws: WriteSet, logPrefix: st
   }
 }
 
+// Migration (installs up to 6.3.x, `docs/migrations.md`): `decision-answer` rows in run
+// status logs carry `by` as who decided. `headless` becomes `worker`; `rerun` becomes
+// `owner` with `why: "rerun"`. This checkout's logs are recorded in the write set; the
+// logs of every other live worktree are rewritten and logged without being recorded.
+export function migrateDecisionAnswerBy(dryRun: boolean, ws: WriteSet, logPrefix: string): void {
+  const report = (where: string, file: string, rewritten: number, dropped: number): void => {
+    const copies = dropped > 0 ? `, ${dropped} old copy(ies) dropped` : "";
+    console.log(
+      `${logPrefix} ${dryRun ? "[dry-run] " : ""}core: ${where}${file} — ${rewritten} decision-answer row(s) renamed${copies}`,
+    );
+  };
+  const here = fs.realpathSync(process.cwd());
+  for (const { file, rewritten, dropped } of migrateStatusLogs(process.cwd(), dryRun)) {
+    ws.writes.push({ path: file, action: "update" });
+    report("", file, rewritten, dropped);
+  }
+  for (const root of activeRoots(process.cwd())) {
+    if (root === here) continue;
+    for (const { file, rewritten, dropped } of migrateStatusLogs(root, dryRun))
+      report(`${root}${path.sep}`, file, rewritten, dropped);
+  }
+}
+
 // ---------------------------------------------------------------------------
 // Source-rendered host outputs — agents (.agents/prompts source) and commands
 // (.bkit/workflows source). Extracted from the host module functions so BOTH
diff --git a/.bkit/core/engine/install/version-file.test.ts b/.bkit/core/engine/install/version-file.test.ts
index 83488ea72..19eee7782 100644
--- a/.bkit/core/engine/install/version-file.test.ts
+++ b/.bkit/core/engine/install/version-file.test.ts
@@ -211,6 +211,21 @@ describe("mergeCanonicalHashes — ledgers are never hashed", () => {
   });
 });
 
+describe("mergeCanonicalHashes — status logs", () => {
+  it("mergeCanonicalHashes keeps status logs out of canonicalHashes", () => {
+    const log = "docs/plans/202612/logs/1300-x/status.jsonl";
+    fs.mkdirSync(path.join(tmpDir, path.dirname(log)), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, log), "{}\n", "utf-8");
+    fs.writeFileSync(path.join(tmpDir, "live.md"), "live", "utf-8");
+    const { canonicalHashes } = mergeCanonicalHashes(
+      tmpDir,
+      { [log]: "old", "live.md": "old" },
+      { [log]: "new", "fresh.md": "fresh" },
+    );
+    expect(canonicalHashes).toEqual({ "live.md": "old", "fresh.md": "fresh" });
+  });
+});
+
 describe("mergeCanonicalHashes — fresh overwrites, absent paths are pruned", () => {
   it("drops an entry whose path is no longer on disk, and counts it", () => {
     fs.writeFileSync(path.join(tmpDir, "live.md"), "live", "utf-8");
diff --git a/.bkit/core/engine/install/version-file.ts b/.bkit/core/engine/install/version-file.ts
index f60039637..1dd253139 100644
--- a/.bkit/core/engine/install/version-file.ts
+++ b/.bkit/core/engine/install/version-file.ts
@@ -16,7 +16,7 @@ import * as path from "node:path";
 import * as crypto from "node:crypto";
 import { parseJson } from "../shared/json.js";
 import { getTemplatesRoot, templateRelPath } from "../shared/package-roots.js";
-import { isSchemaLedger } from "../ledgers/migrate.js";
+import { isSchemaLedger, isStatusLog } from "../ledgers/migrate.js";
 
 // ---------------------------------------------------------------------------
 // Schema types
@@ -188,6 +188,7 @@ export function mergeCanonicalHashes(
       isRemoving(relPath) ||
       isTemplateSetPath(relPath) ||
       isSchemaLedger(relPath) ||
+      isStatusLog(relPath) ||
       isAgentsPath(relPath)
     ) {
       pruned++;
@@ -195,10 +196,12 @@ export function mergeCanonicalHashes(
     }
     canonicalHashes[relPath] = hash;
   }
-  // A ledger is append-only data a migration may rewrite, never a managed file.
+  // A ledger or run status log is append-only data a migration may rewrite, never a managed file.
   // `.agents/*` files are block-merged doctrine the owner writes below `bkit:end`; no entry is kept.
   const kept = Object.fromEntries(
-    Object.entries(fresh).filter(([p]) => !isSchemaLedger(p) && !isAgentsPath(p)),
+    Object.entries(fresh).filter(
+      ([p]) => !isSchemaLedger(p) && !isStatusLog(p) && !isAgentsPath(p),
+    ),
   );
   return { canonicalHashes: { ...canonicalHashes, ...kept }, pruned };
 }
diff --git a/.bkit/core/engine/ledgers/migrate.test.ts b/.bkit/core/engine/ledgers/migrate.test.ts
index 2aa3fdaf0..1967d12ef 100644
--- a/.bkit/core/engine/ledgers/migrate.test.ts
+++ b/.bkit/core/engine/ledgers/migrate.test.ts
@@ -4,7 +4,13 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 
-import { isSchemaLedger, migrateLedgerText, migrateLedgers, SCHEMA_LEDGERS } from "./migrate.js";
+import {
+  isSchemaLedger,
+  migrateLedgerText,
+  migrateLedgers,
+  migrateStatusAnswerText,
+  SCHEMA_LEDGERS,
+} from "./migrate.js";
 import { ledgerOperationsFile } from "./status.js";
 import { normalize } from "./telemetry.js";
 
@@ -154,3 +160,47 @@ describe("isSchemaLedger", () => {
     expect(isSchemaLedger(".bkit/status.jsonl")).toBe(false);
   });
 });
+
+describe("migrateStatusAnswerText", () => {
+  const base = {
+    workflow: "build",
+    at: "2026-12-01T13:42:29Z",
+    file: "docs/plans/202611/logs/1019-x/build-decision-1-2.md",
+    type: "decision-answer",
+    q: 1,
+  };
+  const headless = {
+    ...base,
+    answer: "Try again",
+    by: "headless",
+    assumed: false,
+    runtime: "LOCAL",
+  };
+  const rerun = { ...base, answer: "Try again — the owner resumed the run", by: "rerun" };
+  const parse = (text: string): Array<Record<string, unknown>> =>
+    text
+      .trim()
+      .split("\n")
+      .map((l) => JSON.parse(l) as Record<string, unknown>);
+
+  it("migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun", () => {
+    const result = migrateStatusAnswerText(`${line(headless)}\n${line(rerun)}\n`);
+    expect(result.rewritten).toBe(2);
+    const rows = parse(result.text);
+    expect(rows[0]).toMatchObject({ type: "decision-answer", by: "worker", answer: "Try again" });
+    expect(rows[1]).toMatchObject({ type: "decision-answer", by: "owner", why: "rerun" });
+    expect(rows.map((r) => r["by"])).toEqual(["worker", "owner"]);
+  });
+
+  it("migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row", () => {
+    const other = `${line({ workflow: "build", type: "owner-answer", by: "headless" })}`;
+    const ship = `${line({ ...base, by: "ship" })}`;
+    const worker = `${line({ ...headless, by: "worker" })}`;
+    const unchanged = `{not json\n${other}\n${ship}\n${worker}\n`;
+    expect(migrateStatusAnswerText(unchanged).text).toBe(unchanged);
+    expect(migrateStatusAnswerText(unchanged).rewritten).toBe(0);
+    const withOld = migrateStatusAnswerText(`${worker}\n${line(headless)}\n`);
+    expect(withOld.text).toBe(`${worker}\n`);
+    expect(withOld.dropped).toBe(1);
+  });
+});
diff --git a/.bkit/core/engine/ledgers/migrate.ts b/.bkit/core/engine/ledgers/migrate.ts
index 3d598230e..2d5be0686 100644
--- a/.bkit/core/engine/ledgers/migrate.ts
+++ b/.bkit/core/engine/ledgers/migrate.ts
@@ -102,3 +102,96 @@ export function migrateLedgers(
   }
   return out;
 }
+
+const STATUS_LOG = /^docs\/plans\/[^/]+\/logs\/[^/]+\/status\.jsonl$/;
+
+/** True for a run's `docs/plans/{month}/logs/{FID}/status.jsonl`: append-only data a migration may rewrite. */
+export const isStatusLog = (relPath: string): boolean =>
+  STATUS_LOG.test(relPath.split(path.sep).join("/"));
+
+/**
+ * `text` with every `decision-answer` row's old `by` rewritten: `headless` becomes
+ * `worker`; `rerun` becomes `owner` with `why: "rerun"`. Any other line stays byte for
+ * byte. An old row whose rewrite is already a line of `text` is dropped and counted in
+ * `dropped`: it is that row's copy from an unmigrated branch.
+ */
+export function migrateStatusAnswerText(text: string): {
+  text: string;
+  rewritten: number;
+  dropped: number;
+} {
+  let rewritten = 0;
+  let dropped = 0;
+  const rewrite = (row: Record<string, unknown>): string | undefined => {
+    if (row["type"] !== "decision-answer") return undefined;
+    if (row["by"] === "headless") return JSON.stringify({ ...row, by: "worker" });
+    if (row["by"] === "rerun") return JSON.stringify({ ...row, by: "owner", why: "rerun" });
+    return undefined;
+  };
+  const raw = text.split("\n");
+  const bodies = raw.map((line) => line.replace(/\r$/, ""));
+  const present = new Set(bodies);
+  const lines = raw.flatMap((line, i) => {
+    const body = bodies[i] ?? "";
+    if (body.trim() === "") return [line];
+    const row = rowOf(body);
+    const next = row === undefined ? undefined : rewrite(row);
+    if (next === undefined) return [line];
+    if (present.has(next)) {
+      dropped++;
+      return [];
+    }
+    rewritten++;
+    return [next + line.slice(body.length)];
+  });
+  return { text: lines.join("\n"), rewritten, dropped };
+}
+
+/**
+ * Rewrite (or drop, as {@link migrateStatusAnswerText} does) the old `decision-answer`
+ * `by` values of every run status log under `root`; with `dryRun`, only count them.
+ * Returns the files changed, by checkout-relative path. Writes via temp file + rename.
+ */
+export function migrateStatusLogs(
+  root: string,
+  dryRun: boolean,
+): Array<{ file: string; rewritten: number; dropped: number }> {
+  const out: Array<{ file: string; rewritten: number; dropped: number }> = [];
+  const plans = path.join(root, "docs", "plans");
+  const dirs = (dir: string): string[] => {
+    try {
+      return fs
+        .readdirSync(dir, { withFileTypes: true })
+        .filter((d) => d.isDirectory())
+        .map((d) => d.name)
+        .sort();
+    } catch {
+      return [];
+    }
+  };
+  for (const month of dirs(plans)) {
+    for (const fid of dirs(path.join(plans, month, "logs"))) {
+      const file = path.join("docs", "plans", month, "logs", fid, "status.jsonl");
+      const abs = path.join(root, file);
+      if (!fs.lstatSync(abs, { throwIfNoEntry: false })?.isFile()) continue;
+      const migrate = () => {
+        const { text, rewritten, dropped } = migrateStatusAnswerText(fs.readFileSync(abs, "utf-8"));
+        if (rewritten + dropped === 0) return undefined;
+        if (!dryRun) {
+          const pending = pendingLedgerIntentsFor(root, file);
+          if (pending.length > 0)
+            throw new Error(
+              `${file} has ledger operation(s) with bytes but no receipt (${pending.map((p) => p.operation).join(", ")}); replay them before migrating`,
+            );
+          const tmp = `${abs}.bkit-migrate.tmp`;
+          fs.writeFileSync(tmp, text, "utf-8");
+          fs.renameSync(tmp, abs);
+        }
+        return { file, rewritten, dropped };
+      };
+      const done = dryRun ? migrate() : withTargetLock(abs, migrate);
+      if (done !== undefined) out.push(done);
+    }
+  }
+  return out;
+}
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 4cc6844e1..24e27d687 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -950,7 +950,7 @@ export type DecisionAnswerRow = {
   goal?: string;
 } & Record<string, unknown>;
 
-/** One choice made without asking the owner, appended by `decisions record`; it has no decision file, `q`, `answer` or `by`. */
+/** One choice made without asking the owner, appended by `decisions record` and `decisions apply --by=worker`; it has no decision file, `q` or `answer`. */
 export type DecisionRecordRow = {
   type: "decision-answer";
   workflow: string;
@@ -959,7 +959,9 @@ export type DecisionRecordRow = {
   question: string;
   chose: string;
   reason: string;
-  /** `"headless"`, `"ask:false"`, or `"settled"` for a settle-point row. */
+  /** Who decided: `"worker"` for a row `decisions record` writes, `"manager"` for a managed run's answer. */
+  by?: string;
+  /** How it was decided: `"headless"`, `"ask:false"`, `"settled"` for a settle-point row, or `"managed-run"`. */
   why: string;
   runtime: string;
   artifact?: string;
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 13ad39e6d..8d793d278 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -84,7 +84,7 @@ description: "Build Feature — Autonomous implementation"
 
 _No tracker connected, skip step._
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -234,7 +234,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
+   "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
@@ -369,7 +369,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 8a1764466..83210ca71 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -110,7 +110,7 @@ description: "Build Feature — Autonomous implementation"
 
 <!-- bkit:tracker true end -->
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -262,7 +262,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
+   "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
@@ -397,7 +397,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 617856714..6a2a39253 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -398,3 +398,4 @@
 {"schema":3,"ts":1798115488705,"kind":"friction","key":"manage/pre-worktree-commit-sweeps-parallel-worker-files","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-watch"},"references":["https://github.com/cbartens/bkit/issues/1094","https://github.com/cbartens/bkit/issues/1073","https://github.com/cbartens/bkit/issues/1300"],"category":"workflow-gap","scope":"bkit-repo","severity":"MEDIUM","summary":"A plan's Step 2 pre-worktree commit in the shared main checkout commits another managed-run worker's in-flight ledger and status rows","description":"In the #1094 managed run on 24 Dec 2026, the #1073 /bkit-plan Step 2 commit 97f1bc8c8 took docs/decisions.jsonl and the #1300 status.jsonl that the #1300 plan answers round (Step 8 sub-step 8, which works in the main checkout) was writing at the same moment. The rows were right, but they landed under the #1073 subject and outside the #1300 round's own commit.","source":"orchestrator","status":"OPEN","remediation":"Have the pre-worktree commit skip files under another FID's docs/plans/*/logs/{FID}/ and ledger rows written by another live invocation, or take a short checkout-wide lock for main-checkout commits in a managed run."}
 {"schema":3,"ts":1798116510894,"kind":"friction","key":"manage/worktree-build-runs-main-checkout-agent-prompts","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-watch"},"references":["https://github.com/cbartens/bkit/issues/1094","https://github.com/cbartens/bkit/issues/1127"],"category":"workflow-gap","scope":"bkit-repo","severity":"LOW","summary":"A build in a worktree launches agents from the main checkout's agent files, so it runs dev's prompts, not the feature's own changed prompts","description":"In the #1094 managed run on 24 Dec 2026, the #1127 build's Step 6 @bkit-build-install-skills ran dev's prompt (0 mentions of '## Skills by Group'), not the worktree's changed prompt (1 mention), because the Claude CLI host loads .claude/agents from the session's main checkout. The build's own briefs therefore carried no skill paths. This is expected for bkit's own repo (the feature ships after landing), but it means a build never dogfoods its own prompt changes.","source":"orchestrator","status":"OPEN","remediation":"Accept as is (the dogfood run covers it), or name it in docs/testing.md so builds of prompt changes do not expect their own agents to use the new text."}
 {"schema":3,"ts":1798120577757,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":33,"lastConfirmed":1798120577757}
+{"schema":3,"ts":1798126268308,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1798126268308}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 96d5bac03..c95d2bbce 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11224,7 +11224,7 @@ No-progress holistic round routed
 [workflow-pushes] **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
 [workflow-pushes] **Else** → push the record, but NEVER onto a branch with an open PR:
 Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
+Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
 Hard blockers asked in a session, or sent to the Failure Path when headless
 Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 Resolve the repo, the branch and how far the branch is behind `dev`:
diff --git a/.bkit/version b/.bkit/version
index 6021fe9b3..72eebd7ac 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "8a58cdd2723e4453510ea39181b92c979ad6198cc547fe62726800007e2f0c42",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "ae2f3894a6778452ef6116110296763ec6ab0b3e9f1afbe005a50604fd141e98",
+    ".claude/commands/bkit-build.md": "7c723c244b8b2e78ec307ccb14c81254c8fef944972adf8d23cc9d1e9544a8a3",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "7f87f4a34a256805bfe4a2ac7f6ac7ad2dcb8cc63862a9da96d5227094c284f6",
+    ".cursor/commands/bkit-build.md": "2f37f0e9453476ff506bc48e5e219be2c3d811cc937742cef2b06935285c284c",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "b4eb094e297d3eaa4af9e925b9b3fb72282214dd1e4bc632aeceb85ac91c34d9",
+    ".opencode/commands/bkit-build.md": "87cdc38073ced2361500120f5ebe4d2d5d184a6565c65611977c3b85b0f9e06c",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "054bdffd5e5063d4d63080919138d5f9f01260280e77558f5635869a96723bdd",
+    ".bkit/cli.md": "f4688e73c0ab336ab6362e27f91d8f0f7f47acdc1663eead37349b449ec340f7",
     ".claude/agents/bkit-build-plan-tests.md": "2e16cd4ef44b3aafc53ac4dd2cf4ab77ea8318343ee8239dc196da1c930e0254",
     ".cursor/agents/bkit-build-plan-tests.md": "3794d3adb751f8b0a6629be5f4eef317980abc2ae8f51f8a81d54abaa9f6d2a2",
     ".opencode/agents/bkit-build-plan-tests.md": "d422864b27b85d938438aea5c25407391f62a017469f08fbaad6c843d5720034",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 61759ed04..c3d98a1a0 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -93,7 +93,7 @@ description: "Build Feature — Autonomous implementation"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -243,7 +243,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
+   "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
@@ -378,7 +378,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index ae31536ea..2e0c65c01 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -92,7 +92,7 @@ Build Feature — Autonomous implementation
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -242,7 +242,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
+   "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
@@ -377,7 +377,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 59602c892..9b91b29d8 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -96,7 +96,7 @@ $ARGUMENTS
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -246,7 +246,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
    - **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
+   "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
@@ -381,7 +381,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 9e8e668c7..b436d4345 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -984,6 +984,37 @@ export function isManagedRun(cwd) {
     }
     return false;
 }
+/**
+ * The run folder `<outboxRoot>/manage/{N}` whose `active` marker has a line equal to `fid`
+ * or to its leading issue number, else null. An unreadable marker matches nothing.
+ */
+export function managedRunFor(cwd, fid) {
+    const outbox = outboxRoot(cwd);
+    if (outbox === null)
+        return null;
+    const dir = path.join(outbox, "manage");
+    const number = /^\d+/.exec(fid)?.[0];
+    let parents;
+    try {
+        parents = fs.readdirSync(dir).sort();
+    }
+    catch {
+        return null;
+    }
+    for (const parent of parents) {
+        let text;
+        try {
+            text = fs.readFileSync(path.join(dir, parent, "active"), "utf-8");
+        }
+        catch {
+            continue;
+        }
+        const lines = text.split(/\r?\n/).map((l) => l.trim());
+        if (lines.includes(fid) || (number !== undefined && lines.includes(number)))
+            return path.join(dir, parent);
+    }
+    return null;
+}
 /** An outbox path as a committed record names it: relative to the main checkout, never a home path. */
 export function outboxRel(cwd, file) {
     const root = outboxRoot(cwd);
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 4f4fa4eb5..d58450983 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -375,6 +375,7 @@ export function continuedByOwner(file, workflow, point, pauseFile) {
                 path.basename(String(r.file)) === pause &&
                 Number(r.q) === 1 &&
                 (r.by === "owner" || r.by === "manager") &&
+                r.why !== "rerun" &&
                 /^Try again\b/.test(String(r.answer)));
         }
     }
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index f9a642dae..e6cb92204 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -22,7 +22,7 @@
 // The old layout is still read: one `Options: A) {A} / B) {B}` line in place of the option lines,
 // and `No recommendation — {why}` in place of `Recommended: none — {why}`.
 //
-// `apply --by=headless` takes each recommendation when nobody can or should be asked: an
+// `apply --by=worker` takes each recommendation when nobody can or should be asked: an
 // `Accept` is written `Accept (assumed)` and the pause reads `ASSUMED`. It never writes a
 // `docs/decisions.jsonl` row or a `TEST EXCEPTION`: only the owner's words do. Ship lists the
 // assumed items with `pending`; the owner confirms each (`apply --by=owner --confirm`, which
@@ -33,7 +33,7 @@ import * as path from "node:path";
 import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
 import { queryLedger } from "../../ledgers/telemetry.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
-import { CommandError, EXIT, git } from "../lib.js";
+import { CommandError, EXIT, git, managedRunFor, } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
@@ -42,7 +42,7 @@ import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
 import { readBkitConfig, SETTLE_POINTS, } from "../../shared/settings.js";
-/** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
+/** Exit code: `apply --by=worker` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
 /** The option list as it is written: `A) {A} / B) {B}`. */
 const letteredOptions = (options) => options.map((o, i) => `${letterAt(i)}) ${o}`).join(" / ");
@@ -281,7 +281,7 @@ function earlierUsedUpPause(decision, title, decisionText) {
 }
 /** One `decision-answer` row for question `q` of the decision file. */
 const answerRow = (file, cwd, q, answer, by, extra = {}) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
-/** `--by=rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
+/** `route --rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
 function answerRerun(file, cwd) {
     const name = path.basename(file);
     const header = decisionFileHeader(readIf, file);
@@ -295,7 +295,7 @@ function answerRerun(file, cwd) {
         throw new CommandError(EXIT.USAGE, `${name}: Q1 is not the loop question (no decision-counts loop), so a re-run cannot answer it; undecided: ${undecided.join(", ") || "none"}`);
     if (undecided.length > 0)
         throw new CommandError(EXIT.USAGE, `${name} has undecided questions besides the loop question: ${undecided.join(", ")}`);
-    answerRow(file, cwd, 1, `Try again — the owner resumed the run, so the gate runs again first (${today()})`, "rerun");
+    answerRow(file, cwd, 1, `Try again — the owner resumed the run, so the gate runs again first (${today()})`, managedRunFor(cwd, path.basename(path.dirname(file))) === null ? "owner" : "manager", { why: "rerun" });
 }
 /**
  * Each undecided item's recommendation as a `decision-answer` row; hard blockers left for the
@@ -323,7 +323,7 @@ export function applyRecommendations(items, hasLoop, runtime, why) {
             answer: assumed
                 ? `Accept (assumed) — ${it.reason} (${why}, ${runtime}, ${today()})`
                 : `${it.recommended} — recommended; applied without asking (${runtime})`,
-            by: "headless",
+            by: "worker",
             assumed,
             runtime,
             ...(it.step === null ? {} : { step: it.step }),
@@ -964,6 +964,7 @@ export const decisionsCommand = {
                     workflow,
                     at: statusTimestamp(),
                     point,
+                    by: "worker",
                     why: isSettle ? "settled" : runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
                     runtime,
                 };
@@ -1025,19 +1026,19 @@ export const decisionsCommand = {
             },
         },
         apply: {
-            summary: "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
+            summary: "Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=worker takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it.",
             use: "workflow",
             flags: [
                 { name: "file", type: "string", required: true, help: "the decision file" },
                 {
                     name: "by",
                     type: "string",
-                    help: "headless | owner | rerun; leave it off only for a lone --fix-task",
+                    help: "owner | worker; leave it off only for a lone --fix-task",
                 },
                 {
                     name: "point",
                     type: "string",
-                    help: "--by=headless: the build ask point the pause belongs to, e.g. build.verify (required)",
+                    help: "--by=worker: the build ask point the pause belongs to, e.g. build.verify (required)",
                 },
                 { name: "q", type: "string", help: "--by=owner --confirm / --reject: the question number" },
                 { name: "confirm", type: "boolean", help: "--by=owner: confirm the assumed Accept" },
@@ -1067,17 +1068,17 @@ export const decisionsCommand = {
             ],
             output: {
                 status: "the pause's Status after the call: OPEN | ASSUMED | DECIDED",
-                applied: "--by=headless: question numbers settled on their recommendation",
-                hardBlockers: "--by=headless: question numbers with no recommendation, left for the owner",
-                loop: "--by=headless: the loop answer (Try again | Decide | Stop), or null",
-                fixNow: "--by=headless: question numbers settled as Fix now",
-                recorded: "--by=headless: the number of decision-answer rows appended",
+                applied: "--by=worker: question numbers settled on their recommendation",
+                hardBlockers: "--by=worker: question numbers with no recommendation, left for the owner",
+                loop: "--by=worker: the loop answer (Try again | Decide | Stop), or null",
+                fixNow: "--by=worker: question numbers settled as Fix now",
+                recorded: "--by=worker: the number of decision-answer rows appended",
                 decisionKey: "--by=owner --confirm: key of the decision row written",
-                problem: "why nothing was applied: the `decisions check` problem (no decision-counts row, no readable question, or a broken item rule); --by=owner and --by=rerun pass an old file, read as written",
+                problem: "why nothing was applied: the `decisions check` problem (no decision-counts row, no readable question, or a broken item rule); --by=owner passes an old file, read as written",
             },
             exitCodes: {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
-                [EXIT_HARD_BLOCKERS]: "--by=headless: hard blockers remain (headless → Failure Path; a session asks them); --by=owner --confirm: the decisions.jsonl append failed",
+                [EXIT_HARD_BLOCKERS]: "--by=worker: hard blockers remain (headless → Failure Path; a session asks them); --by=owner --confirm: the decisions.jsonl append failed",
                 [EXIT_BAD_DECISION]: "nothing applied, as `problem` says: the file fails `decisions check`; no row written",
                 [EXIT_ROW_REFUSED]: "--by=owner --confirm: decisions.jsonl refused the decision row",
             },
@@ -1086,15 +1087,19 @@ export const decisionsCommand = {
                 const pause = pauseOf(file);
                 const by = ctx.flags.by === undefined ? undefined : String(ctx.flags.by);
                 const statusNow = () => pauseStatus(readIf, file);
-                if (by === "headless") {
+                if (by === "worker") {
                     if (typeof ctx.flags.point !== "string" || ctx.flags.point === "")
-                        throw new CommandError(EXIT.USAGE, "--by=headless needs --point (a build.* point)");
+                        throw new CommandError(EXIT.USAGE, "--by=worker needs --point (a build.* point)");
                     const point = askPoint(ctx.flags.point);
                     if (!point.startsWith("build."))
                         throw new CommandError(EXIT.USAGE, `--point must be a build. point, not ${point}`);
                     const statusFile = path.join(path.dirname(file), "status.jsonl");
                     if (!fs.existsSync(statusFile))
                         throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
+                    const asks = (frozenAskSetting(statusFile, "build", point) ?? askSetting(ctx.cwd, point))
+                        .ask;
+                    if (asks && !headlessRun(ctx.cwd))
+                        throw new CommandError(EXIT.USAGE, `${point} asks the owner in an attended run, so a worker cannot answer it; ask the owner`);
                     const refused = pauseProblem(readIf, file);
                     if (refused !== null) {
                         ctx.emit({
@@ -1109,6 +1114,7 @@ export const decisionsCommand = {
                         return EXIT_BAD_DECISION;
                     }
                     const runtime = classifyAt(ctx.cwd);
+                    const why = headlessRun(ctx.cwd) ? "headless" : "ask:false";
                     // A live session resuming a stopped loop asks the stopped question instead of stopping again.
                     if (!headlessRun(ctx.cwd) &&
                         pause.items.find((i) => i.n === 1)?.decision === null &&
@@ -1124,8 +1130,7 @@ export const decisionsCommand = {
                         ctx.log("hard blockers need the owner: Q1 (its loop already took an automatic Stop)");
                         return EXIT_HARD_BLOCKERS;
                     }
-                    const r = applyRecommendations(pause.items, undecidedBesidesLoop(readIf, file).hasLoop, runtime, runtime === "GITHUB_ACTION" ? "headless" : "ask:false");
-                    const why = runtime === "GITHUB_ACTION" ? "headless" : "ask:false";
+                    const r = applyRecommendations(pause.items, undecidedBesidesLoop(readIf, file).hasLoop, runtime, why);
                     for (const row of r.rows) {
                         const it = pause.items.find((i) => i.n === row.q);
                         const at = it.recommended === null ? -1 : it.options.indexOf(it.recommended);
@@ -1170,10 +1175,10 @@ export const decisionsCommand = {
                             : "--answer needs --by=owner");
                     }
                     if (!loneFixTask)
-                        throw new CommandError(EXIT.USAGE, "--by must be headless, owner or rerun; leave it off only for a lone --fix-task");
+                        throw new CommandError(EXIT.USAGE, "--by must be owner, manager or worker; leave it off only for a lone --fix-task");
                 }
-                else if (by !== "owner" && by !== "rerun") {
-                    throw new CommandError(EXIT.USAGE, "--by must be headless, owner or rerun");
+                else if (by !== "owner") {
+                    throw new CommandError(EXIT.USAGE, "--by must be owner, manager or worker");
                 }
                 else if (by === "owner" && loneFixTask) {
                     throw new CommandError(EXIT.USAGE, "--fix-task alone takes no --by: it adds the task to a recorded Fix now and keeps who answered it");
@@ -1186,11 +1191,6 @@ export const decisionsCommand = {
                     ctx.log(`${path.basename(file)}: ${refused}`);
                     return EXIT_BAD_DECISION;
                 }
-                if (by === "rerun") {
-                    answerRerun(file, ctx.cwd);
-                    ctx.emit({ status: statusNow() });
-                    return EXIT.OK;
-                }
                 if (answers.length > 0) {
                     if (ctx.flags.confirm === true ||
                         ctx.flags.reject === true ||
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index d28ef9edb..58827c8c7 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -194,10 +194,10 @@ const isOldLayout = (read, rel, header, rows) => "Status" in header &&
     startedBeforeMarker(read, rel);
 /** The last row of a type, in file order. */
 const lastOf = (rows, type) => rows.filter((r) => r.type === type).at(-1) ?? null;
-/** A loop question's automatic `Stop` row: Q1 answered `Stop` by a headless apply. */
+/** A loop question's automatic `Stop` row: Q1 answered `Stop` by a worker apply. */
 const isAutomaticStop = (r) => r.type === "decision-answer" &&
     Number(r.q) === 1 &&
-    r.by === "headless" &&
+    r.by === "worker" &&
     /^Stop — recommended; applied without asking/.test(String(r.answer));
 /** Whether the pause's loop question already holds an automatic `Stop` row. */
 export function loopAutoStopped(read, rel) {
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 35ddfcd7d..df7b28d86 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -399,7 +399,7 @@ function canonicalPathWithAncestor(p) {
     }
     return { real: path.join(realHead, ...tail), ancestor };
 }
-function activeRoots(root) {
+export function activeRoots(root) {
     const primary = safeRealpath(root);
     const seen = new Set([primary]);
     const out = [primary];
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 74081c3d8..57b218c7d 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -156,7 +156,7 @@ function gateRerunPause(rows, groups, index, sub, rule, read) {
     const pause = rows.find((r, i) => {
         if (i <= index || i >= last.index)
             return false;
-        if (r.type !== "decision-answer" || r.by !== "rerun" || r.q !== 1)
+        if (r.type !== "decision-answer" || r.why !== "rerun" || r.q !== 1)
             return false;
         if (typeof r.file !== "string" || read(r.file) === null)
             return false;
@@ -195,7 +195,8 @@ function gateRerunPause(rows, groups, index, sub, rule, read) {
             .slice(0, decision)
             .filter((r) => r.file === file && r.workflow === "build");
         const answer = events.filter((r) => r.type === "decision-answer" && r.q === 1).at(-1);
-        if ((answer?.by !== "owner" && answer?.by !== "headless") ||
+        if ((answer?.by !== "owner" && answer?.by !== "worker" && answer?.by !== "manager") ||
+            answer.why === "rerun" ||
             typeof answer.answer !== "string" ||
             answer.answer.split(" — ")[0] !== "Try again")
             continue;
@@ -372,7 +373,8 @@ function choiceLine(row, workflow, read, planReview) {
     const artifact = str(row.artifact) ?? str(row.file);
     const tail = artifact === undefined ? "" : ` (\`${artifact}\`)`;
     const decided = decidedBy(row);
-    const who = `(${str(row.why) ?? "unknown"}, ${str(row.runtime) ?? "unknown"})`;
+    const writer = str(row.by);
+    const who = `(${writer === undefined ? "" : `${writer}, `}${str(row.why) ?? "unknown"}, ${str(row.runtime) ?? "unknown"})`;
     const note = decided === "" ? "" : ` Decided by ${decided}.`;
     const question = String(row.question);
     const numbered = typeof row.q === "number" && !/^Q\d+\b/.test(question) ? `Q${row.q} — ${question}` : question;
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index cea532501..a6cd6f38c 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -21,7 +21,8 @@ import { ASK_POINTS, AUTO_COMPACT_WINDOW_MAX, AUTO_COMPACT_WINDOW_MIN, CONFIG_DE
 import { CI_SCRIPT_UNITS } from "../../checks/after/ci-yml.js";
 import { getCoreRoot, getSharedRoot, getBkitDocsRoot, getTemplatesRoot, TEMPLATE_COPIES_DIR, } from "../../shared/package-roots.js";
 import { getInstallManifest, BKIT_GATE_SCRIPTS, BKIT_OPTIONAL_GATES, BKIT_PUSH_GATES, BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT, } from "../manifest.js";
-import { migrateLedgers } from "../../ledgers/migrate.js";
+import { migrateLedgers, migrateStatusLogs } from "../../ledgers/migrate.js";
+import { activeRoots } from "../../commands/workflow/plans.js";
 export function listMdFiles(dir, prefix) {
     if (!fs.existsSync(dir))
         return [];
@@ -258,6 +259,7 @@ export function runBkitDocs(dryRun, tokens, ws, logPrefix) {
     migrateRetiredLite(dryRun, ws, logPrefix);
     migrateRetiredDevLock(dryRun, ws, logPrefix);
     migrateLedgerSchema(dryRun, ws, logPrefix);
+    migrateDecisionAnswerBy(dryRun, ws, logPrefix);
     migrateJiraKeyName(dryRun, logPrefix);
     migrateModelOverrideAgentNames(dryRun, ws, logPrefix);
     migrateTemplateNotes(dryRun, ws, logPrefix);
@@ -433,6 +435,27 @@ export function migrateLedgerSchema(dryRun, ws, logPrefix) {
         console.log(`${logPrefix} ${dryRun ? "[dry-run] " : ""}core: ${file} — ${rewritten} row(s) rewritten to schema 2${copies}`);
     }
 }
+// Migration (installs up to 6.3.x, `docs/migrations.md`): `decision-answer` rows in run
+// status logs carry `by` as who decided. `headless` becomes `worker`; `rerun` becomes
+// `owner` with `why: "rerun"`. This checkout's logs are recorded in the write set; the
+// logs of every other live worktree are rewritten and logged without being recorded.
+export function migrateDecisionAnswerBy(dryRun, ws, logPrefix) {
+    const report = (where, file, rewritten, dropped) => {
+        const copies = dropped > 0 ? `, ${dropped} old copy(ies) dropped` : "";
+        console.log(`${logPrefix} ${dryRun ? "[dry-run] " : ""}core: ${where}${file} — ${rewritten} decision-answer row(s) renamed${copies}`);
+    };
+    const here = fs.realpathSync(process.cwd());
+    for (const { file, rewritten, dropped } of migrateStatusLogs(process.cwd(), dryRun)) {
+        ws.writes.push({ path: file, action: "update" });
+        report("", file, rewritten, dropped);
+    }
+    for (const root of activeRoots(process.cwd())) {
+        if (root === here)
+            continue;
+        for (const { file, rewritten, dropped } of migrateStatusLogs(root, dryRun))
+            report(`${root}${path.sep}`, file, rewritten, dropped);
+    }
+}
 // ---------------------------------------------------------------------------
 // Source-rendered host outputs — agents (.agents/prompts source) and commands
 // (.bkit/workflows source). Extracted from the host module functions so BOTH
diff --git a/dist/install/version-file.js b/dist/install/version-file.js
index 94cf06eb0..03748cdc3 100644
--- a/dist/install/version-file.js
+++ b/dist/install/version-file.js
@@ -15,7 +15,7 @@ import * as path from "node:path";
 import * as crypto from "node:crypto";
 import { parseJson } from "../shared/json.js";
 import { getTemplatesRoot, templateRelPath } from "../shared/package-roots.js";
-import { isSchemaLedger } from "../ledgers/migrate.js";
+import { isSchemaLedger, isStatusLog } from "../ledgers/migrate.js";
 // ---------------------------------------------------------------------------
 // Parse
 // ---------------------------------------------------------------------------
@@ -135,15 +135,16 @@ export function mergeCanonicalHashes(cwd, existing, fresh, removing = []) {
             isRemoving(relPath) ||
             isTemplateSetPath(relPath) ||
             isSchemaLedger(relPath) ||
+            isStatusLog(relPath) ||
             isAgentsPath(relPath)) {
             pruned++;
             continue;
         }
         canonicalHashes[relPath] = hash;
     }
-    // A ledger is append-only data a migration may rewrite, never a managed file.
+    // A ledger or run status log is append-only data a migration may rewrite, never a managed file.
     // `.agents/*` files are block-merged doctrine the owner writes below `bkit:end`; no entry is kept.
-    const kept = Object.fromEntries(Object.entries(fresh).filter(([p]) => !isSchemaLedger(p) && !isAgentsPath(p)));
+    const kept = Object.fromEntries(Object.entries(fresh).filter(([p]) => !isSchemaLedger(p) && !isStatusLog(p) && !isAgentsPath(p)));
     return { canonicalHashes: { ...canonicalHashes, ...kept }, pruned };
 }
 /** True when `relPath` is under `.agents/`, whose files carry no recorded hash. */
diff --git a/dist/ledgers/migrate.js b/dist/ledgers/migrate.js
index 6215ff150..1773bc4c0 100644
--- a/dist/ledgers/migrate.js
+++ b/dist/ledgers/migrate.js
@@ -90,3 +90,91 @@ export function migrateLedgers(root, dryRun) {
     }
     return out;
 }
+const STATUS_LOG = /^docs\/plans\/[^/]+\/logs\/[^/]+\/status\.jsonl$/;
+/** True for a run's `docs/plans/{month}/logs/{FID}/status.jsonl`: append-only data a migration may rewrite. */
+export const isStatusLog = (relPath) => STATUS_LOG.test(relPath.split(path.sep).join("/"));
+/**
+ * `text` with every `decision-answer` row's old `by` rewritten: `headless` becomes
+ * `worker`; `rerun` becomes `owner` with `why: "rerun"`. Any other line stays byte for
+ * byte. An old row whose rewrite is already a line of `text` is dropped and counted in
+ * `dropped`: it is that row's copy from an unmigrated branch.
+ */
+export function migrateStatusAnswerText(text) {
+    let rewritten = 0;
+    let dropped = 0;
+    const rewrite = (row) => {
+        if (row["type"] !== "decision-answer")
+            return undefined;
+        if (row["by"] === "headless")
+            return JSON.stringify({ ...row, by: "worker" });
+        if (row["by"] === "rerun")
+            return JSON.stringify({ ...row, by: "owner", why: "rerun" });
+        return undefined;
+    };
+    const raw = text.split("\n");
+    const bodies = raw.map((line) => line.replace(/\r$/, ""));
+    const present = new Set(bodies);
+    const lines = raw.flatMap((line, i) => {
+        const body = bodies[i] ?? "";
+        if (body.trim() === "")
+            return [line];
+        const row = rowOf(body);
+        const next = row === undefined ? undefined : rewrite(row);
+        if (next === undefined)
+            return [line];
+        if (present.has(next)) {
+            dropped++;
+            return [];
+        }
+        rewritten++;
+        return [next + line.slice(body.length)];
+    });
+    return { text: lines.join("\n"), rewritten, dropped };
+}
+/**
+ * Rewrite (or drop, as {@link migrateStatusAnswerText} does) the old `decision-answer`
+ * `by` values of every run status log under `root`; with `dryRun`, only count them.
+ * Returns the files changed, by checkout-relative path. Writes via temp file + rename.
+ */
+export function migrateStatusLogs(root, dryRun) {
+    const out = [];
+    const plans = path.join(root, "docs", "plans");
+    const dirs = (dir) => {
+        try {
+            return fs
+                .readdirSync(dir, { withFileTypes: true })
+                .filter((d) => d.isDirectory())
+                .map((d) => d.name)
+                .sort();
+        }
+        catch {
+            return [];
+        }
+    };
+    for (const month of dirs(plans)) {
+        for (const fid of dirs(path.join(plans, month, "logs"))) {
+            const file = path.join("docs", "plans", month, "logs", fid, "status.jsonl");
+            const abs = path.join(root, file);
+            if (!fs.lstatSync(abs, { throwIfNoEntry: false })?.isFile())
+                continue;
+            const migrate = () => {
+                const { text, rewritten, dropped } = migrateStatusAnswerText(fs.readFileSync(abs, "utf-8"));
+                if (rewritten + dropped === 0)
+                    return undefined;
+                if (!dryRun) {
+                    const pending = pendingLedgerIntentsFor(root, file);
+                    if (pending.length > 0)
+                        throw new Error(`${file} has ledger operation(s) with bytes but no receipt (${pending.map((p) => p.operation).join(", ")}); replay them before migrating`);
+                    const tmp = `${abs}.bkit-migrate.tmp`;
+                    fs.writeFileSync(tmp, text, "utf-8");
+                    fs.renameSync(tmp, abs);
+                }
+                return { file, rewritten, dropped };
+            };
+            const done = dryRun ? migrate() : withTargetLock(abs, migrate);
+            if (done !== undefined)
+                out.push(done);
+        }
+    }
+    return out;
+}
diff --git a/docs/migrations.md b/docs/migrations.md
index f1f84f4b3..508dd2b22 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -35,6 +35,7 @@
 | Min-push list pruned to what bkit does not write | `.bkit/core/engine/install/modules/core.ts` (`pruneMinPushPaths`, `MIN_PUSH_FLOOR_ENTRIES`, called by `seedCorePackageJsonScripts` after `migrateBkitLayout`) | `package.json` `bkit.testing.minPushPaths` → minus `docs/plans/**`, `docs/*.jsonl`, `.bkit/*.jsonl` and any entry also in `bkit.testing.ciSkipPaths`, because `bkit ci min-push` always allows what bkit writes (ship's `pr` bookkeeping allow-list, `docs/plans/**`) and `ciSkipPaths`. Other entries keep their order; a list the prune cannot shorten, or a missing or non-array key, is left alone. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Verify limit lowered to 2 | `.bkit/core/engine/install/modules/core.ts` (`lowerVerifyMaxAttempts`, called by `seedCorePackageJsonScripts` after `pruneMinPushPaths`) | `package.json` `bkit.workflows.build.verify.maxAttempts` above 2 → 2, once, on the upgrade from an install whose recorded `.bkit/version` is missing or older than the release that ships this (6.1.x), because the holistic check now has one non-resetting allowance per run and every build limit is 2. A value of 2 or less, or a missing key, is left alone, and a value above 2 set after that upgrade is kept. | up to 6.1.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Ledger rows moved to `schema: 2` | `.bkit/core/engine/ledgers/migrate.ts` (`migrateLedgers`, `migrateLedgerText`); `.bkit/core/engine/install/modules/core.ts` (`migrateLedgerSchema`, called by `runBkitDocs`); `.bkit/core/engine/install/version-file.ts` (`isSchemaLedger` keeps ledgers out of `canonicalHashes`) | Every line without `schema` in `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `.bkit/issues.jsonl`, `docs/{decisions,deferrals,failures,knowledge}.jsonl` → rewritten in place through `normalize()` (`.bkit/jsonl.md` § Versioning: `bkitVersion` → `bkit.version`, `workflow` / `step` / `subagent` / `model` → `by.*`, `parentSha` → `run.parentSha`, stats run fields into their blocks). A `schema` line, a malformed line or a non-object line stays byte-for-byte; an old line whose rewrite the file already holds (a union merge of a pre-migration branch) is dropped; written via temp file + rename. Each rewritten ledger is a recorded write, so `bkit check` fails until upgrade runs. Readers still `normalize()`: a union merge can bring an old line back. | up to 5.5.x | `.bkit/core/engine/ledgers/migrate.test.ts`; `.bkit/core/engine/install/modules/core.integration.test.ts` |
+| Old `decision-answer` `by` values renamed | `.bkit/core/engine/ledgers/migrate.ts` (`migrateStatusLogs`, `migrateStatusAnswerText`); `.bkit/core/engine/install/modules/core.ts` (`migrateDecisionAnswerBy`, called by `runBkitDocs` after `migrateLedgerSchema`); `.bkit/core/engine/install/version-file.ts` (`isStatusLog` keeps run status logs out of `canonicalHashes`) | `decision-answer` rows in `docs/plans/*/logs/*/status.jsonl` of this checkout and of every other live worktree (`activeRoots`): `by: "headless"` → `by: "worker"`; `by: "rerun"` → `by: "owner"` with `why: "rerun"`. Any other line stays byte-for-byte; an old row whose rewrite the file already holds is dropped; written via temp file + rename. This checkout's rewrites are recorded writes; other worktrees' are rewritten and logged only. | up to 6.3.x | `.bkit/core/engine/ledgers/migrate.test.ts`; `.bkit/core/engine/install/version-file.test.ts`; `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Jira key renamed to `BKIT_JIRA_API_KEY` | `.bkit/core/engine/install/modules/core.ts` (`migrateJiraKeyName`, called by `runBkitDocs`) | `.bkit/.env` lines naming `BKIT_JIRA_API_TOKEN` (assignment and comments) → `BKIT_JIRA_API_KEY`, value kept. A file already assigning `BKIT_JIRA_API_KEY` is left alone. Logged only, never a recorded write: a recorded write gets a `canonicalHashes` entry, and a secrets file is never hashed, so `bkit check` does not flag the old name. The `.mcp.json` / `.cursor/mcp.json` / `opencode.json` tracker entries are bkit-owned and re-render with the new name. | up to 5.5.x | `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | Template note moved inside the managed block | `.bkit/core/engine/install/template-notes.ts` (`migrateTemplateNotes`, `RETIRED_TEMPLATE_NOTE_HASHES`, called by `runBkitDocs`) | `docs/templates/bkit-*.md` with a `<!-- Note: … -->` line above `<!-- bkit:start -->` whose sha256 matches a note wording a bkit template carried there → that line removed, with the blank line after it, because the note now opens the managed block, where upgrade refreshes it. When nothing else is left above the block, every blank line there goes too. Every other line above the block stays, and a leading byte-order mark stays. A note that matches no shipped wording is kept; when it names `docs/audits/{YYYYMM}`, `docs/plans/{YYYYMM}` or `@bkit-`, install, upgrade and `bkit check` each print one line naming the file. A file with CRLF line endings throughout is left as it is. Recorded in ws, so `bkit check` fails until upgrade runs. | 5.0.0-6.0.x | `.bkit/core/engine/install/template-notes.test.ts`; `.bkit/core/engine/install/modules/core.integration.test.ts` |
 | CI run lookups read only the CI workflow | `.bkit/core/engine/install/context-ci-workflow.ts` (`migrateContextCiWorkflow`, `scopeCiRunLookups`, called by `runBkitDocs`) | `.agents/context.md` below `<!-- bkit:end -->`: each line byte-identical to the shipped `RUN_JSON=$(gh run list --branch "$(git branch --show-current)" --limit 1 \` (`bkit-github.md` `context=ci`) or its `RUN_ID=` twin (`bkit-playwright.md` / `bkit-maestro.md` `context=e2e`) → `CI_WORKFLOW="${CI_WORKFLOW:-<file>}"` above it and `--workflow "$CI_WORKFLOW"` in it, where `<file>` is `bkit.testing.ciWorkflow` (default `bkit-ci.yml`). Without it the block reads the newest run of any workflow, so a later passing workflow hides a failed CI run. A lookup naming a workflow on either line is left alone. An edited lookup, or a `ciWorkflow` that is not a plain file name, is left alone, and install, upgrade and `bkit check` print one line asking for `--workflow` by hand. CR line endings kept. Recorded as an update; the canonical hash covers the managed block only. | up to 6.0.x | `.bkit/core/engine/install/context-ci-workflow.test.ts`; `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/audits/templates/context-templates.test.ts` |
